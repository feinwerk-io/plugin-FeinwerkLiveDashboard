<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkLiveDashboard\Format;

use Piwik\Plugins\FeinwerkLiveDashboard\Engine\Windows;
use Piwik\Plugins\FeinwerkLiveDashboard\Panels\VisitAggregator;
use Piwik\Plugins\FeinwerkLiveDashboard\Snapshot\MatomoTierComputer;

/**
 * The answers of getLiveOverview, getLiveList and getLatestVisits: flat, raw numbers, ISO 8601 times (UTC), stable ids,
 * built from the snapshot after PayloadFormatter and Privacy (so the visits log and data rounding rules hold). A value
 * that is not computed yet is null, never 0; "complete" and "retryAfterSeconds" say so.
 */
final class LiveViews
{
    /**
     * the most rows one answer gives: the longest list the snapshot keeps (300 regions). The others keep up to 50
     * (pages, titles, campaigns, campaign sources, downloads, outlinks, site searches, events) or 100 (cities), and
     * every country, channel, device and goal.
     */
    public const LIST_ROWS = VisitAggregator::TOP_REGIONS;
    /** the most rows of the latest visits */
    public const LOG_ROWS = MatomoTierComputer::LIVE_LOG_ROWS;

    /**
     * list name => [tier, payload key, sampling factor key or null, windowed]. Lists of the fast tier cover the visitors
     * active now; the others the chosen time window.
     */
    public const LISTS = [
        'pagesNow' => ['fast', 'pagesNow.urls', 'k', false],
        'pageTitlesNow' => ['fast', 'pagesNow.titles', 'k', false],
        'topPages' => ['slow', 'topPages', 'kActions', true],
        'topTitles' => ['slow', 'topTitles', 'kActions', true],
        'countries' => ['slow', 'countries', 'kVisits', true],
        'regions' => ['slow', 'regions', 'kVisits', true],
        'cities' => ['slow', 'cities', 'kVisits', true],
        'channels' => ['slow', 'channels', 'kVisits', true],
        'campaigns' => ['slow', 'campaigns', 'kVisits', true],
        'campaignSources' => ['slow', 'campaignSources', 'kVisits', true],
        'devices' => ['slow', 'devices', 'kVisits', true],
        'goals' => ['slow', 'goals', null, true],
        'eventCategories' => ['slow', 'eventCategories', 'kActions', true],
        'eventActions' => ['slow', 'eventActions', 'kActions', true],
        'downloads' => ['slow', 'downloads', 'kActions', true],
        'outlinks' => ['slow', 'outlinks', 'kActions', true],
        'siteSearch' => ['slow', 'siteSearch', 'kActions', true],
    ];

    /** the window of the lists since the website's local midnight, beside the minutes */
    public const TODAY = MatomoTierComputer::TODAY;

    /** @return string[] */
    public static function listNames(): array
    {
        return array_keys(self::LISTS);
    }

    /** @return string[] the time windows in minutes, as text (API parameter values) */
    public static function windows(): array
    {
        return array_map('strval', Windows::LIST_MINUTES);
    }

    /** @return string[] the time windows of a list: the minutes, or today */
    public static function listWindows(): array
    {
        return [...self::windows(), self::TODAY];
    }

    public static function overview(array $tiers, int $minutes, LiveMeta $meta): array
    {
        $fast = (array) ($tiers['fast'] ?? []);
        $slow = (array) ($tiers['slow'] ?? []);
        $today = (array) ($tiers['today'] ?? []);
        $w = (string) $minutes;
        $inWindow = static fn (string $key) => isset($slow[$key]) && is_array($slow[$key]) && array_key_exists($w, $slow[$key])
            ? $slow[$key][$w]
            : null;

        $values = [
            'activeNow' => $fast['activeNow'] ?? null,
            'visits' => $inWindow('visits'),
            'pageviews' => $inWindow('pageviews'),
            'actions' => $inWindow('actions'),
            'conversions' => $inWindow('conversions'),
            'revenue' => $inWindow('revenue'),
            'orders' => $inWindow('orders'),
            'orderRevenue' => $inWindow('orderRevenue'),
        ];
        $todayValues = [
            'since' => isset($today['since']) ? self::iso((int) $today['since']) : null,
            'visits' => $today['visits'] ?? null,
            'visitsLastWeek' => $today['visitsLastWeek'] ?? null,
            'conversions' => $today['conversions'] ?? null,
            'revenue' => $today['revenue'] ?? null,
        ];
        // a finished run of today is complete even without a total that was too much to count (tried again once an hour):
        // asking again in a few seconds would not bring it
        $complete = !in_array(null, $values, true) && isset($today['visits']) && ($today['partial'] ?? false) !== true;
        // today is computed every 5 minutes: its own time, so it does not make the live numbers look old
        $todayValues['asOf'] = isset($meta->ages['today']) ? self::iso($meta->generatedAt - (int) $meta->ages['today']) : null;
        // visits, activeNow, conversions and revenue are counted exactly; pageviews and actions come from sampled rows
        $factor = max(1, (int) ($slow['kActions'] ?? 1));

        return [
            'idSite' => $meta->idSite,
            'lastMinutes' => $minutes,
            'activeNow' => $values['activeNow'],
            'activeNowMinutes' => $meta->activeMinutes,
        ] + array_slice($values, 1, null, true) + [
            'today' => $todayValues,
            'currency' => $meta->currency,
        ] + self::state($meta, ['fast', 'slow'], $factor, $complete);
    }

    /** @param string $window one of listWindows(); the lists of now have their own */
    public static function liveList(array $tiers, string $list, string $window, int $limit, LiveMeta $meta): array
    {
        [$tier, $key, $factorKey, $windowed] = self::LISTS[$list];
        $today = $windowed && $window === self::TODAY;
        if ($today) {
            $tier = 'today';
            $since = $tiers['today']['since'] ?? null;
            $leftOut = $tiers['today']['listsLeftOut'] ?? null;
            $payload = (array) ($tiers['today']['lists'] ?? []);
            $computed = $payload !== [];
            if (isset($payload['end'])) {
                // a busy database keeps the lists of an earlier run: their own time, not that of today's totals
                $meta = $meta->withAge('today', max(0, $meta->generatedAt - (int) $payload['end']));
            }
        } else {
            $payload = (array) ($tiers[$tier] ?? []);
            $computed = $tier === 'fast' ? array_key_exists('activeNow', $payload) : array_key_exists('visits', $payload);
        }

        $rows = self::path($payload, $key);
        if ($windowed && is_array($rows)) {
            $rows = $rows[$window] ?? null;
        }
        $available = true;
        $reason = null;
        if (isset($leftOut)) {
            $available = false;
            $reason = $leftOut === 'tooLarge' ? 'tooManyVisitsOrHitsToday' : 'reducedDetail';
        } elseif ($rows === null && $computed && $list === 'campaignSources') {
            // the snapshot reads campaign sources only while MarketingCampaignsReporting is active
            $available = false;
            $reason = 'needsMarketingCampaignsReporting';
        } elseif ($computed && self::leftOut($list, $payload)) {
            // a busy database: the stored run did not read this list (the level may have dropped since)
            $available = false;
            $reason = 'reducedDetail';
            $rows = null;
        }
        $rows = is_array($rows) ? array_values($rows) : null;
        $factor = $factorKey === null ? 1 : max(1, (int) ($payload[$factorKey] ?? 1));

        return [
            'idSite' => $meta->idSite,
            'list' => $list,
            'lastMinutes' => $today ? null : ($windowed ? (int) $window : $meta->activeMinutes),
            'since' => isset($since) ? self::iso((int) $since) : null,
            'available' => $available,
            'unavailableReason' => $reason,
            'rows' => $rows === null ? [] : self::rows($list, array_slice($rows, 0, $limit)),
            'totalRows' => $rows === null ? null : count($rows),
        ] + self::state($meta, [$tier], $factor, $rows !== null || !$available);
    }

    public static function latestVisits(array $tiers, int $limit, LiveMeta $meta): array
    {
        $fast = (array) ($tiers['fast'] ?? []);
        $visits = isset($fast['newestVisits']) && is_array($fast['newestVisits']) ? $fast['newestVisits'] : null;
        $hidden = $meta->visitsHiddenReason;
        if ($hidden === null && array_key_exists('activeNow', $fast) && self::leftOut('latestVisits', $fast)) {
            $hidden = 'reducedDetail';
        }

        $rows = [];
        foreach (array_slice($visits ?? [], 0, $limit) as $v) {
            $noPage = (bool) ($v['noPageView'] ?? false);
            $rows[] = [
                'time' => self::iso((int) $v['time']),
                'durationSeconds' => (int) ($v['duration'] ?? 0),
                'country' => (string) $v['country'],
                'countryLabel' => (string) $v['countryLabel'],
                'channelType' => (int) ($v['channelType'] ?? 0),
                'channelLabel' => (string) $v['channel'],
                'source' => (string) $v['source'],
                'deviceType' => (int) ($v['deviceType'] ?? -1),
                'deviceLabel' => (string) $v['device'],
                'pageUrl' => $noPage ? '' : (string) $v['page'],
                'pageTitle' => $noPage ? '' : (string) $v['title'],
                'noPageView' => $noPage,
                'actions' => (int) $v['actions'],
                'marks' => array_values(array_map('strval', (array) ($v['icons'] ?? []))),
            ];
        }

        return [
            'idSite' => $meta->idSite,
            'lastDays' => Windows::LOG_DAYS,
            'available' => $hidden === null,
            'unavailableReason' => $hidden,
            'rows' => $hidden === null ? $rows : [],
            // single visits from their own read of the newest visits, never sampled
        ] + self::state($meta, ['fast'], 1, $hidden !== null || $visits !== null);
    }

    /**
     * A computed tier that left the list out on purpose while the database was busy: a counters-only fast run has no
     * sampling factor k (and no lists of now, no latest visits), a slow run that read no cities and regions says
     * places false. Rows stored before the flag existed count as read.
     */
    private static function leftOut(string $list, array $payload): bool
    {
        if (in_array($list, ['pagesNow', 'pageTitlesNow', 'latestVisits'], true)) {
            return !array_key_exists('k', $payload);
        }
        if (in_array($list, ['cities', 'regions'], true)) {
            return ($payload['places'] ?? true) === false;
        }
        return false;
    }

    /** The state fields every answer ends with. */
    private static function state(LiveMeta $meta, array $tiers, int $factor, bool $complete): array
    {
        $ages = [];
        foreach ($tiers as $tier) {
            if (isset($meta->ages[$tier])) {
                $ages[] = (int) $meta->ages[$tier];
            }
        }
        $age = $ages === [] ? null : max($ages);

        return [
            'estimated' => $factor > 1,
            'samplingFactor' => $factor,
            'rounded' => $meta->rounded,
            'level' => $meta->level,
            'delayed' => $meta->lag > Windows::DELAY_SECONDS || $meta->overdue > 0,
            'stale' => $meta->lag > Windows::STALE_SECONDS,
            'asOf' => $age === null ? null : self::iso($meta->generatedAt - $age),
            'ageSeconds' => $age,
            'complete' => $complete,
            'retryAfterSeconds' => $complete ? null : $meta->nextPollSeconds,
        ];
    }

    private static function rows(string $list, array $rows): array
    {
        $out = [];
        foreach ($rows as $i => $row) {
            $rank = $i + 1;
            switch ($list) {
                case 'goals':
                    $out[] = ['rank' => $rank, 'id' => $row['id'], 'label' => $row['label'], 'count' => $row['conversions'], 'revenue' => $row['revenue']];
                    break;
                case 'regions':
                    $out[] = [
                        'rank' => $rank, 'id' => $row['country'] . '|' . $row['region'], 'label' => $row['region'], 'count' => $row['count'],
                        'country' => $row['country'],
                    ];
                    break;
                case 'cities':
                    // a place with coordinates but no city name is named by its country
                    $label = (string) $row['city'] !== '' ? $row['city'] : (string) ($row['countryLabel'] ?? $row['country']);
                    $out[] = [
                        'rank' => $rank, 'id' => $row['country'] . '|' . $row['region'] . '|' . $row['city'], 'label' => $label,
                        'count' => $row['count'], 'country' => $row['country'], 'region' => $row['region'], 'latitude' => $row['lat'],
                        'longitude' => $row['lon'],
                    ];
                    break;
                default:
                    $out[] = ['rank' => $rank, 'id' => $row['id'], 'label' => $row['label'], 'count' => $row['count']];
            }
        }
        return $out;
    }

    /** @return mixed the value at "a.b" or null */
    private static function path(array $payload, string $key)
    {
        $value = $payload;
        foreach (explode('.', $key) as $part) {
            if (!is_array($value) || !array_key_exists($part, $value)) {
                return null;
            }
            $value = $value[$part];
        }
        return $value;
    }

    private static function iso(int $timestamp): string
    {
        return gmdate('Y-m-d\TH:i:s\Z', $timestamp);
    }
}
