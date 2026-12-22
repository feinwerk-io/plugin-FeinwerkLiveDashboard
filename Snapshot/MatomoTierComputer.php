<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkLiveDashboard\Snapshot;

use Piwik\Piwik;
use Piwik\Plugins\FeinwerkLiveDashboard\Data\LogQueries;
use Piwik\Plugins\FeinwerkLiveDashboard\Format\LiveLogIcons;
use Piwik\Plugins\FeinwerkLiveDashboard\Data\LogReader;
use Piwik\Plugins\FeinwerkLiveDashboard\Data\QueryTimeout;
use Piwik\Plugins\FeinwerkLiveDashboard\Engine\LocalDay;
use Piwik\Plugins\FeinwerkLiveDashboard\Engine\Sampling;
use Piwik\Plugins\FeinwerkLiveDashboard\Engine\Schedule;
use Piwik\Plugins\FeinwerkLiveDashboard\Engine\Tier;
use Piwik\Plugins\FeinwerkLiveDashboard\Engine\Windows;
use Piwik\Plugins\FeinwerkLiveDashboard\Panels\ActionAggregator;
use Piwik\Plugins\FeinwerkLiveDashboard\Panels\ActionKinds;
use Piwik\Plugins\FeinwerkLiveDashboard\Panels\ConversionAggregator;
use Piwik\Plugins\FeinwerkLiveDashboard\Panels\TopList;
use Piwik\Plugins\FeinwerkLiveDashboard\Panels\VisitAggregator;

/**
 * Computes the tiers from the log tables: per tier one bounded index range read per log table, aggregated
 * in one PHP pass, plus batched log_action lookups for the top ids only (all ids for the type of a hit, up to a cap).
 * Before each read after the first, the budget is checked; when it ran out, the result is partial and the missing keys
 * keep their previous values.
 */
final class MatomoTierComputer implements TierComputer
{
    public const TOP = 50;
    public const LIVE_LOG_ROWS = 10;
    private const LOOKUP_CHUNK = 1000;
    /** the comparison with last week finds visits under way by their next last action: this long after the time compared */
    private const UNDER_WAY_SECONDS = 3600;
    /** no comparison this soon after midnight: visits of the evening that go on have no action of the new day yet */
    private const NO_COMPARISON_SECONDS = 1800;
    /** rows read for the visits under way; above that a sample */
    private const UNDER_WAY_ROWS = 2000;
    /** the window name of the lists since local midnight */
    public const TODAY = 'today';

    /** @var callable fn(): bool, MarketingCampaignsReporting is active (its column log_visit.campaign_source exists) */
    private $campaignSourceAvailable;

    public function __construct(private readonly LogReader $reader, private readonly LogQueries $queries, ?callable $campaignSourceAvailable = null)
    {
        $this->campaignSourceAvailable = $campaignSourceAvailable ?? static function (): bool {
            try {
                return \Piwik\Plugin\Manager::getInstance()->isPluginActivated('MarketingCampaignsReporting');
            } catch (\Throwable $e) {
                return false;
            }
        };
    }

    public function compute(Tier $tier, ComputeContext $ctx): TierResult
    {
        return match ($tier) {
            Tier::Fast => $this->fast($ctx),
            Tier::Slow => $this->slow($ctx),
            Tier::Today => $this->today($ctx),
        };
    }

    private function fast(ComputeContext $ctx): TierResult
    {
        $lag = $this->lag($ctx);
        $w = Windows::compute($ctx->now, $lag, $ctx->limits);
        $end = Windows::utc($w->end);
        $payload = ['lag' => $lag];

        if ($ctx->level >= 3) {
            // counters only: one index range without row lookups
            $payload['activeNow'] = $this->count($this->queries->countVisits($ctx->idSite, Windows::utc($w->activeFrom), $end));
            return new TierResult($payload, $w->end, false);
        }

        // the visitors and pages of now: the active window alone, so the sampling factor follows the rows they use
        $activeFrom = Windows::utc($w->activeFrom);
        $count = $this->count($this->queries->countVisits($ctx->idSite, $activeFrom, $end));
        $k = Sampling::factor($count, Schedule::effectiveCap($ctx->limits->visitRowCap, $ctx->level));
        $visits = new VisitAggregator($activeFrom, [], $k, false, $ctx->limits->cityMinVisits);
        $this->reader->each($this->queries->visitRows($ctx->idSite, $activeFrom, $end, $k, false), [$visits, 'add']);
        $v = $visits->result();
        // the live log (a visitor-level panel): only while the website's visits log is on; the newest visits, also when
        // they are over, so a quiet website shows something too (ten entries from the end of the index range)
        $newest = $ctx->visitorLogEnabled
            ? $this->reader->rows($this->queries->newestVisits($ctx->idSite, Windows::utc($w->logFrom), $end, self::LIVE_LOG_ROWS))
            : [];
        $names = $this->names(array_merge(
            array_column($v['pagesNowUrls'], 0),
            array_column($v['pagesNowTitles'], 0),
            array_column($newest, 'visit_exit_idaction_url'),
            array_column($newest, 'visit_exit_idaction_name')
        ));
        if ($ctx->visitorLogEnabled) {
            $flags = [];
            foreach ($newest as $r) {
                $flags[(int) $r['idvisit']] = LiveLogIcons::flags($r);
            }
            if ($flags !== []) {
                // other plugins add their places (LiveLogIcons); the idvisit itself never goes into the payload
                try {
                    Piwik::postEvent(LiveLogIcons::EVENT_FLAGS, [&$flags, $ctx->idSite, array_keys($flags)]);
                } catch (\Throwable $e) {
                    // a failing extension must not take the live log with it
                }
            }
            $payload['newestVisits'] = array_map(static fn (array $r): array => [
                (int) strtotime($r['visit_last_action_time'] . ' UTC'),
                (string) ($r['location_country'] ?? '') === '' ? VisitAggregator::UNKNOWN_COUNTRY : (string) $r['location_country'],
                (int) ($r['referer_type'] ?? 0),
                (string) ($r['referer_name'] ?? ''),
                isset($r['config_device_type']) ? (int) $r['config_device_type'] : VisitAggregator::UNKNOWN_DEVICE,
                (int) ($r['visit_exit_idaction_url'] ?? 0),
                $names[(int) ($r['visit_exit_idaction_url'] ?? 0)] ?? '',
                $names[(int) ($r['visit_exit_idaction_name'] ?? 0)] ?? '',
                (int) ($r['visit_total_actions'] ?? 0),
                array_values(array_unique(array_map('strval', (array) ($flags[(int) $r['idvisit']] ?? [])))),
                // how long the visit has lasted up to its last action (seconds)
                max(0, (int) strtotime($r['visit_last_action_time'] . ' UTC') - (int) strtotime(($r['visit_first_action_time'] ?? $r['visit_last_action_time']) . ' UTC')),
            ], $newest);
        }
        $payload += [
            // the count of the active window is exact; only the pages viewed now come from the sampled rows
            'activeNow' => $count,
            'pagesNow' => ['urls' => self::named($v['pagesNowUrls'], $names), 'titles' => self::named($v['pagesNowTitles'], $names)],
            'k' => $k,
        ];

        // the cap hit is judged by the full cap: halved from level 1 on, it would hold the level that halves it
        return new TierResult($payload, $w->end, $count > $ctx->limits->visitRowCap);
    }

    /**
     * The lists and key numbers of every list window (3, 10, 30, 60 minutes) from one read of the widest window. Each
     * value of the payload is a map window => value, so a partial result (budget ended) keeps whole keys.
     */
    private function slow(ComputeContext $ctx): TierResult
    {
        $lag = $this->lag($ctx);
        $w = Windows::compute($ctx->now, $lag, $ctx->limits);
        $from = Windows::utc($w->slowFrom);
        $end = Windows::utc($w->end);
        $froms = $w->listFroms();
        $level = $ctx->level;

        // the visits of every window exactly, from the index alone; the lists above the row cap from a sample
        $counts = $this->reader->rows($this->queries->countVisitWindows($ctx->idSite, $from, $end, $froms))[0] ?? [];
        $k = Sampling::factor((int) ($counts['n'] ?? 0), Schedule::effectiveCap($ctx->limits->visitRowCap, $level));
        $cities = $level < 2;
        $sources = (bool) ($this->campaignSourceAvailable)();
        $visits = new VisitAggregator(
            Windows::utc($w->activeFrom), $froms, $k, $cities, $ctx->limits->cityMinVisits, $w->end, max(Windows::LIST_MINUTES), $sources
        );
        $this->reader->each($this->queries->visitRows($ctx->idSite, $from, $end, $k, $cities, $sources), [$visits, 'add']);
        $v = $visits->result();
        $keys = ['visits', 'channels', 'campaigns', 'countries', 'devices', 'cities', 'regions'];
        $payload = self::pivot($v['windows'], $sources ? array_merge($keys, ['campaignSources']) : $keys);
        foreach (array_keys($payload['visits']) as $window) {
            $payload['visits'][$window] = (int) ($counts['w' . $window] ?? 0);
        }
        // the end of the minutes counted: the bars' time labels start from it (earlier while the reader is behind);
        // places false: cities and regions were not read (a busy database), their empty lists mean "not read"
        $payload += ['visitSparkline' => $v['visitSparkline'], 'kVisits' => $k, 'end' => $w->end, 'places' => $cities];
        // judged by the full caps: halved from level 1 on, they would hold the level that halves them
        $capHit = (int) ($counts['n'] ?? 0) > $ctx->limits->visitRowCap;

        if ($ctx->budget->exhausted()) {
            return new TierResult($payload, $w->end, $capHit, true);
        }
        $actionCount = $this->count($this->queries->countActions($ctx->idSite, $from, $end));
        $ka = Sampling::factor($actionCount, Schedule::effectiveCap($ctx->limits->actionRowCap, $level));
        $capHit = $capHit || $actionCount > $ctx->limits->actionRowCap;
        $actions = new ActionAggregator($froms, $w->end, $ka, max(Windows::LIST_MINUTES));
        $this->reader->each($this->queries->actionRows($ctx->idSite, $from, $end, $ka), [$actions, 'add']);
        $payload += $this->actionPanels($actions->result(), $ctx);
        $payload['kActions'] = $ka;

        if ($ctx->budget->exhausted()) {
            return new TierResult($payload, $w->end, $capHit, true);
        }
        $conversions = new ConversionAggregator($froms);
        $this->reader->each($this->queries->conversionGroups($ctx->idSite, $from, $end, $froms), [$conversions, 'addGroup']);
        $payload += self::pivot($conversions->result(), ['conversions', 'revenue', 'orders', 'orderRevenue', 'goals']);

        return new TierResult($payload, $w->end, $capHit);
    }

    /**
     * window => [key => value] as key => [window => value]
     *
     * @param array<string, array> $windows
     * @param string[] $keys
     */
    private static function pivot(array $windows, array $keys): array
    {
        $out = array_fill_keys($keys, []);
        foreach ($windows as $window => $values) {
            foreach ($keys as $key) {
                $out[$key][(string) $window] = $values[$key];
            }
        }
        return $out;
    }

    private function today(ComputeContext $ctx): TierResult
    {
        $since = LocalDay::startUtc($ctx->now, $ctx->timezone);
        $payload = [
            'since' => $since,
            // visits move their last action time forward: counted from midnight every time
            'visits' => $this->count($this->queries->countVisits($ctx->idSite, Windows::utc($since), Windows::utc($ctx->now))),
        ];
        if ($ctx->budget->exhausted()) {
            // a partial run keeps what it leaves out from the last one: that comparison was for an earlier time of day
            return new TierResult($payload + ['visitsLastWeek' => null], $ctx->now, false, true);
        }

        // the settled part of the day from the last run plus the minutes since (IncrementalCount); the counting state
        // changes only together with its value. IncrementalCount reads [a, b), the database ranges include their last
        // second (DATETIME): so up to b - 1
        $lag = $this->lag($ctx);
        $state = is_array($ctx->previous['counted']['conversions'] ?? null) ? $ctx->previous['counted']['conversions'] : null;
        $count = function (int $a, int $b) use ($ctx): array {
            $totals = $this->reader->rows($this->queries->conversionTotals($ctx->idSite, Windows::utc($a), Windows::utc($b - 1)))[0] ?? [];
            return ['conversions' => (int) ($totals['conversions'] ?? 0), 'revenue' => (float) ($totals['revenue'] ?? 0)];
        };
        if (!self::failedLately($state, $since, $ctx->now)) {
            try {
                [$sums, $state] = IncrementalCount::run($count, ['conversions' => 0, 'revenue' => 0.0], $state, $since, $ctx->now, $lag);
                $payload += ['conversions' => $sums['conversions'], 'revenue' => round($sums['revenue'], 2)];
            } catch (QueryTimeout $e) {
                if (IncrementalCount::isUpToDate($state, $since, $ctx->now, $lag)) {
                    throw $e; // only the last minutes were read: the database struggles, the whole run counts as timed out
                }
                // too many rows for one read, since midnight or since the last time somebody watched: these totals stay
                // out (not partial: the row is as complete as it gets), and the next try comes in an hour
                $state = ['failed' => $ctx->now];
            }
        }
        $payload['counted'] = ['conversions' => $state];

        // the comparison comes last and never costs another number: left out when it cannot be counted
        $state = is_array($ctx->previous['counted']['lastWeek'] ?? null) ? $ctx->previous['counted']['lastWeek'] : null;
        if ($ctx->level < 2 && !$ctx->budget->exhausted() && !self::failedLately($state, $since, $ctx->now)) {
            try {
                [$visits, $state] = $this->visitsLastWeek($ctx, $since, $lag, $state);
                if ($visits !== null) {
                    $payload['visitsLastWeek'] = $visits;
                }
            } catch (QueryTimeout $e) {
                $state = ['failed' => $ctx->now];
            }
        }
        $payload['counted']['lastWeek'] = $state;

        $state = is_array($ctx->previous['counted']['lists'] ?? null) ? $ctx->previous['counted']['lists'] : null;
        [$lists, $payload['counted']['lists']] = $this->todayLists($ctx, $since, $payload['visits'], $state);
        return new TierResult($payload + $lists, $ctx->now, false);
    }

    /**
     * The lists since local midnight, only while the day is small enough to read every row: at most half the rows the
     * lists of the last minutes may read, and that only every few minutes. Never a sample: a website too large for it has
     * the time windows and Matomo's own reports. They come last and go first: on a busy database, or when reading today
     * was slow, the totals above stay and the lists wait.
     *
     * @param array|null $state the state of the last run
     * @return array{0: array, 1: array|null} the payload keys (lists, or listsLeftOut with the reason 'tooLarge' or
     *     'busy') and the state to keep
     */
    private function todayLists(ComputeContext $ctx, int $since, int $visits, ?array $state): array
    {
        $hitCap = intdiv($ctx->limits->actionRowCap, 2);
        // a day only grows: known to be too large, it is not looked at again (a changed limit counts at once)
        $tooLarge = ['day' => $since, 'cap' => $hitCap];
        if ($visits > intdiv($ctx->limits->visitRowCap, 2) || $state == $tooLarge) {
            return [['listsLeftOut' => 'tooLarge'], $state == $tooLarge ? $state : null];
        }

        $lists = null;
        if (max($ctx->level, $ctx->ownLevel) === 0 && !$ctx->budget->exhausted() && !self::failedLately($state, $since, $ctx->now)) {
            try {
                $from = Windows::utc($since);
                if ($this->count($this->queries->countActionsUpTo($ctx->idSite, $from, Windows::utc($ctx->now), $hitCap)) > $hitCap) {
                    return [['listsLeftOut' => 'tooLarge'], $tooLarge];
                }
                $lists = $this->readTodayLists($ctx, $from);
                $state = null;
            } catch (QueryTimeout $e) {
                $state = ['failed' => $ctx->now];
            }
        }
        if ($lists === null && ($ctx->previous['since'] ?? null) === $since && isset($ctx->previous['lists'])) {
            // SnapshotService stops serving them when they get too old
            $lists = $ctx->previous['lists'];
        }
        return [$lists === null ? ['listsLeftOut' => 'busy'] : ['lists' => $lists], $state];
    }

    /** @return array|null the lists in the shape of the slow tier's, with one window; null when the budget ran out */
    private function readTodayLists(ComputeContext $ctx, string $from): ?array
    {
        $end = Windows::utc($ctx->now);
        $froms = [self::TODAY => $from];
        $sources = (bool) ($this->campaignSourceAvailable)();
        // nobody counts as active now here: the fast tier does that
        $visits = new VisitAggregator(Windows::utc($ctx->now + 1), $froms, 1, true, $ctx->limits->cityMinVisits, null, 0, $sources);
        $this->reader->each($this->queries->visitRows($ctx->idSite, $from, $end, 1, true, $sources), [$visits, 'add']);
        $keys = ['channels', 'campaigns', 'countries', 'devices', 'cities', 'regions'];
        // with a lagging reader database the lists end earlier, like those of the slow tier
        $dataEnd = Windows::compute($ctx->now, $this->lag($ctx), $ctx->limits)->end;
        $lists = ['end' => $dataEnd] + self::pivot($visits->result()['windows'], $sources ? [...$keys, 'campaignSources'] : $keys);
        if ($ctx->budget->exhausted()) {
            return null;
        }

        $actions = new ActionAggregator($froms, $ctx->now, 1, 0);
        $this->reader->each($this->queries->actionRows($ctx->idSite, $from, $end, 1), [$actions, 'add']);
        // the lists only: the board shows no number of hits for today
        $lists += array_diff_key($this->actionPanels($actions->result(), $ctx), ['actions' => 0, 'pageviews' => 0, 'sparkline' => 0]);
        if ($ctx->budget->exhausted()) {
            return null;
        }

        $conversions = new ConversionAggregator($froms);
        foreach ($this->reader->rows($this->queries->conversionsByGoal($ctx->idSite, $from, $end)) as $row) {
            $conversions->addGroup($row + ['w' => self::TODAY]);
        }
        return $lists + self::pivot($conversions->result(), ['orders', 'orderRevenue', 'goals']);
    }

    /**
     * What today's count of visits was a week ago at the same time of day. A visit counts from its last action, so the
     * visits that were under way at that time have to be added: today's count has them, but the rows of last week carry
     * their later last action by now, and without them today would always look a little better than it is. Right after
     * midnight that would also add visits of the evening before, which today's count does not have yet: no comparison in
     * the first half hour (after 30 minutes without an action Matomo starts a new visit).
     *
     * Visits of a week ago do not move any more: the count goes on from the last run and never starts at midnight again.
     *
     * @param array|null $state the state of the last run
     * @return array{0: int|null, 1: array|null} the visits, null in the first half hour of the day and when the raw data
     *     does not hold that whole day (a new website, or old raw data is deleted), and the state to keep
     */
    private function visitsLastWeek(ComputeContext $ctx, int $dayStart, int $lag, ?array $state): array
    {
        $day = LocalDay::weekBefore($dayStart, $ctx->timezone);
        // with a lagging reader database today's count ends earlier too
        $time = LocalDay::weekBefore(max($dayStart, $ctx->now - $lag), $ctx->timezone);
        if ($time - $day < self::NO_COMPARISON_SECONDS) {
            return [null, null];
        }
        if (($state['day'] ?? null) !== $day || ($state['until'] ?? 0) > $time) {
            $whole = $this->reader->scalar($this->queries->visitBefore($ctx->idSite, Windows::utc($day))) !== null;
            $state = ['day' => $day, 'whole' => $whole, 'until' => $day - 1, 'visits' => 0];
        }
        if (!$state['whole']) {
            return [null, $state];
        }
        if ($time > $state['until']) {
            $state['visits'] += $this->count($this->queries->countVisits($ctx->idSite, Windows::utc($state['until'] + 1), Windows::utc($time)));
            $state['until'] = $time;
        }

        $range = [$ctx->idSite, Windows::utc($time + 1), Windows::utc($time + self::UNDER_WAY_SECONDS)];
        $rows = $this->count($this->queries->countVisits(...$range));
        $k = Sampling::factor($rows, self::UNDER_WAY_ROWS);
        $underWay = $rows === 0 ? 0 : $k * $this->count($this->queries->countVisitsUnderWay(...[...$range, Windows::utc($time), $k]));
        return [$state['visits'] + $underWay, $state];
    }

    /** A count that ran into the time limit on this day less than an hour ago: not tried again yet. */
    private static function failedLately(?array $state, int $dayStart, int $now): bool
    {
        $failed = (int) ($state['failed'] ?? 0);
        return $failed >= $dayStart && $now - $failed < IncrementalCount::RECOUNT_SECONDS;
    }

    /**
     * Splits the hit counts of every window into pages, downloads, outlinks and site search by log_action.type, and names
     * the top ids. The widest window holds every id, so its maps decide which types are looked up.
     */
    private function actionPanels(array $a, ComputeContext $ctx): array
    {
        $widest = end($a['windows']) ?: [];
        $lookupIds = array_merge(
            array_column(TopList::top($widest['urls'] ?? [], $ctx->limits->typeLookupCap), 0),
            array_column(TopList::top($widest['searchNames'] ?? [], self::TOP * 4), 0)
        );
        $types = $this->types($lookupIds, $ctx);

        $lists = [];
        $counts = ['actions' => [], 'pageviews' => []];
        foreach ($a['windows'] as $window => $maps) {
            $window = (string) $window;
            $split = ActionKinds::split($maps['urls'], $types);
            $counts['actions'][$window] = $maps['actions'];
            $counts['pageviews'][$window] = array_sum($split['pages']);
            $lists['topPages'][$window] = TopList::top($split['pages'], self::TOP);
            $lists['topTitles'][$window] = TopList::top($maps['titles'], self::TOP);
            $lists['downloads'][$window] = TopList::top($split['downloads'], self::TOP);
            $lists['outlinks'][$window] = TopList::top($split['outlinks'], self::TOP);
            $lists['siteSearch'][$window] = TopList::top(ActionKinds::searches($maps['searchNames'], $types), self::TOP);
            $lists['eventCategories'][$window] = TopList::top($maps['eventCategories'], self::TOP);
            $lists['eventActions'][$window] = TopList::top($maps['eventActions'], self::TOP);
        }

        $ids = [];
        foreach ($lists as $byWindow) {
            foreach ($byWindow as $list) {
                $ids = array_merge($ids, array_column($list, 0));
            }
        }
        $names = $this->names($ids);
        foreach ($lists as $key => $byWindow) {
            foreach ($byWindow as $window => $list) {
                $lists[$key][$window] = self::named($list, $names);
            }
        }

        return $counts + $lists + ['sparkline' => $a['sparkline']];
    }

    /** @return array<int, int> idaction => type; stops early when the budget runs out (ids then count as pages) */
    private function types(array $ids, ComputeContext $ctx): array
    {
        $types = [];
        foreach (array_chunk(array_values(array_unique($ids)), self::LOOKUP_CHUNK) as $chunk) {
            if ($types !== [] && $ctx->budget->exhausted()) {
                break;
            }
            $query = $this->queries->actionTypes($chunk);
            if ($query === null) {
                continue;
            }
            foreach ($this->reader->rows($query) as $row) {
                $types[(int) $row['idaction']] = (int) $row['type'];
            }
        }
        return $types;
    }

    /** @return array<int, string> idaction => name */
    private function names(array $ids): array
    {
        $names = [];
        foreach (array_chunk(array_values(array_unique($ids)), self::LOOKUP_CHUNK) as $chunk) {
            $query = $this->queries->actionNames($chunk);
            if ($query === null) {
                continue;
            }
            foreach ($this->reader->rows($query) as $row) {
                $names[(int) $row['idaction']] = (string) $row['name'];
            }
        }
        return $names;
    }

    /**
     * @param array<int, array{0: int, 1: int}> $list [id, count]
     * @return array<int, array{0: int, 1: string, 2: int}> [id, name, count]; unknown ids (0, deleted) get ''
     */
    private static function named(array $list, array $names): array
    {
        return array_map(static fn (array $row): array => [(int) $row[0], $names[(int) $row[0]] ?? '', $row[1]], $list);
    }

    private function count(array $query): int
    {
        return (int) ($this->reader->scalar($query) ?? 0);
    }

    /** The reader lag of the poll: measured by the first tier that needs it, then shared. */
    private function lag(ComputeContext $ctx): int
    {
        return $ctx->lag->seconds(fn (): int => $this->reader->lagSeconds($ctx->now, $ctx->idSite));
    }
}
