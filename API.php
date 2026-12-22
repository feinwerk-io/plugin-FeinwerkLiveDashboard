<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkLiveDashboard;

use Piwik\Common;
use Piwik\Container\StaticContainer;
use Piwik\Option;
use Piwik\Piwik;
use Piwik\Plugin\Manager as PluginManager;
use Piwik\Plugins\FeinwerkLiveDashboard\Feedback\PluginFeedback;
use Piwik\Plugins\FeinwerkLiveDashboard\Engine\Limits;
use Piwik\Plugins\FeinwerkLiveDashboard\Engine\Windows;
use Piwik\Plugins\FeinwerkLiveDashboard\Format\LiveLogIcons;
use Piwik\Plugins\FeinwerkLiveDashboard\Format\LiveMeta;
use Piwik\Plugins\FeinwerkLiveDashboard\Format\LiveViews;
use Piwik\Plugins\FeinwerkLiveDashboard\Format\MatomoLabeler;
use Piwik\Plugins\FeinwerkLiveDashboard\Format\PayloadFormatter;
use Piwik\Plugins\FeinwerkLiveDashboard\Format\Privacy;
use Piwik\Plugins\FeinwerkLiveDashboard\Format\VisitorLog;
use Piwik\Plugins\FeinwerkLiveDashboard\Input\BadRequest;
use Piwik\Plugins\FeinwerkLiveDashboard\Input\InvalidParameter;
use Piwik\Plugins\FeinwerkLiveDashboard\Input\Params;
use Piwik\Plugins\FeinwerkLiveDashboard\Snapshot\PollResult;
use Piwik\Plugins\FeinwerkLiveDashboard\Snapshot\SnapshotService;
use Piwik\Site;
use Piwik\Translation\Translator;
use Piwik\Version;

/**
 * Live data of a website from the shared snapshot: one primary key read per poll; every stale tier (fast, slow, today)
 * is computed in that poll under one shared time budget, by whichever request finds it stale first.
 *
 * @method static \Piwik\Plugins\FeinwerkLiveDashboard\API getInstance()
 */
class API extends \Piwik\Plugin\API
{
    /** The free plugin has only "All visits"; Pro adds live views with segments. */
    public const ALL_VISITS = 0;

    /** the votes of the feedback question (PluginFeedback::payload() accepts the same) */
    private const FEEDBACK_VOTES = ['up', 'down'];
    /** the largest website id the parameter check accepts (nine digits) */
    private const MAX_ID_SITE = 999999999;

    public function __construct(private readonly SnapshotService $service, private readonly Limits $limits)
    {
    }

    /**
     * The whole live snapshot of a website as the Live Dashboard polls it: every list for every time window in one
     * nested answer, with a version for cheap repeated polls. Use it to build a live display; for single questions
     * ("how many visitors right now?", "which pages?") getLiveOverview, getLiveList and getLatestVisits answer in a
     * flat shape from the same snapshot.
     *
     * @param int $idSite the website (view access needed)
     * @param int $view the live view: only 0 (all visits)
     * @param string $since the version of the previous answer, or empty (default): while the data is unchanged the
     *     answer has notModified true and an empty payload
     * @return array{payload: array, ages: array, level: int, version: string, nextPollSeconds: int, notModified: bool,
     *     lag: int, overdue: int, delayed: bool, stale: bool, generatedAt: int, computedMs: array, logIcons: array,
     *     latestVisitsHiddenReason: ?string, rounded: bool}
     *     - payload: three tiers. fast (every 10 seconds): activeNow (exact), pagesNow {urls, titles}, newestVisits
     *       (the ten newest visits of the last 7 days, only with the visits log on and without data rounding), k (sampling factor of pagesNow),
     *       lag; at level 3 only activeNow and lag. slow (every minute): maps of time window ("3", "10", "30", "60"
     *       minutes) to a value or a list: visits, pageviews, actions, conversions, revenue, orders, orderRevenue, channels, campaigns, campaignSources (with
     *       MarketingCampaignsReporting), countries, devices, regions, cities, topPages, topTitles, downloads, outlinks,
     *       siteSearch, eventCategories, eventActions, goals; visitSparkline and sparkline (new visits and hits per
     *       minute, last 60 minutes, oldest first), end (Unix time the minutes end), kVisits and kActions (sampling
     *       factors: visits stay exact, the other visit numbers and lists are estimates above 1), places
     *       (false while cities and regions are not read because the database is busy: their lists are then empty).
     *       today (every 5 minutes): since (Unix time of the local midnight), visits, visitsLastWeek (the visits of the
     *       same weekday last week up to the same time of day, on very busy websites a small part of them estimated;
     *       missing or null in the first half hour of the day, without raw data of that whole day and while the database
     *       is busy), conversions, revenue, lists (the lists since that midnight under the same names as in slow, as
     *       maps with the one time window "today", never sampled, with end, the Unix time they reach) or listsLeftOut
     *       instead: "tooLarge" (too much traffic today to read it all) or "busy" (the database). List rows: {id, label, count}; goals {id, label, conversions, revenue}; regions
     *       {country, region, count}; cities {country, countryLabel, region, city, lat, lon, count}; newestVisits
     *       {time (Unix), country, countryLabel, channel, channelType, source, device, deviceType, page, title,
     *       noPageView, actions, icons (mark keys), duration (seconds)}. A key that is missing was not computed yet.
     *     - ages: tier => seconds since the end of its data, null while never computed. today is null (and its payload
     *       empty) while there are no numbers of the website's current local day yet, for example just after midnight.
     *     - level: 0 full detail; 1 the lists sample from fewer rows; 2 and 3 the database is busy (less often, less detail;
     *       3 counters only).
     *     - version, notModified: pass version as since next time.
     *     - nextPollSeconds: when to poll again.
     *     - lag: seconds the reader database is behind; stale above 900. overdue: age in seconds of live numbers or lists a
     *       busy database left older than usual, else 0. delayed: lag above 30 or overdue above 0.
     *     - generatedAt: Unix time this answer was started, the time the ages count from; computedMs: tier =>
     *       milliseconds this call spent computing it.
     *     - logIcons: the marks of the latest visits {key, src, label}, in order.
     *     - latestVisitsHiddenReason: why newestVisits is left out: "visitsLogOff" (the visits log is off for the
     *       website or Matomo), "dataRounding" (Matomo rounds the website's numbers) or null.
     *     - rounded: Matomo's data rounding (privacy) is on for the website, every count is rounded.
     */
    public function getSnapshot($idSite, $view = self::ALL_VISITS, $since = '')
    {
        $idSite = self::site($idSite);
        // the free plugin has one live view; Pro adds views with segments
        self::oneOf('view', $view, [(string) self::ALL_VISITS]);
        [$result, $payload, $meta] = $this->read($idSite, trim((string) $since));

        return [
            'payload' => $payload,
            'ages' => $result->ages,
            'level' => $result->level,
            'version' => $result->version,
            'nextPollSeconds' => $result->nextPollSeconds,
            'notModified' => $result->notModified,
            'lag' => $result->lag,
            'overdue' => $result->overdue,
            'delayed' => $result->lag > Windows::DELAY_SECONDS || $result->overdue > 0,
            'stale' => $result->lag > Windows::STALE_SECONDS,
            'generatedAt' => $result->now,
            'computedMs' => $result->computedMs,
            'logIcons' => self::logIcons($idSite),
            'latestVisitsHiddenReason' => $meta->visitsHiddenReason,
            'rounded' => $meta->rounded,
        ];
    }

    /**
     * Key numbers of a website right now and in the last minutes: visitors active now, then visits, pageviews,
     * conversions and revenue of the chosen time window, and today's totals. Use it for questions like "how many
     * visitors are on the website right now?" or "how many orders in the last hour?". The numbers come from the live
     * snapshot the Live Dashboard shares (usually less than a minute old, see asOf), not from archived reports; for
     * whole days use Matomo's reports (VisitsSummary.get and others).
     *
     * @param int $idSite the website (view access needed)
     * @param int $lastMinutes the time window in minutes: 3, 10, 30 or 60 (default 30)
     * @return array{idSite: int, lastMinutes: int, activeNow: ?int, activeNowMinutes: int, visits: ?int, pageviews: ?int,
     *     actions: ?int, conversions: ?int, revenue: ?float, orders: ?int, orderRevenue: ?float, today: array{since: ?string,
     *     visits: ?int, visitsLastWeek: ?int, conversions: ?int, revenue: ?float, asOf: ?string}, currency: string,
     *     estimated: bool, samplingFactor: int, rounded: bool, level: int, delayed: bool, stale: bool, asOf: ?string, ageSeconds: ?int,
     *     complete: bool, retryAfterSeconds: ?int}
     *     - activeNow: visits with an action in the last activeNowMinutes minutes (Matomo's setting
     *       live_widget_visitor_count_last_minutes, default 3).
     *     - visits, pageviews, actions (every hit: pageviews, downloads, outlinks, events, site searches and more),
     *       conversions (goal conversions and ecommerce orders), revenue (all of their revenue), orders and orderRevenue
     *       (ecommerce orders only): of the visits and hits in the last lastMinutes minutes. Money in the website's
     *       currency (ISO 4217 code).
     *     - today: since the website's local midnight (since, ISO 8601 in UTC). Computed every 5 minutes, so it has its
     *       own asOf. conversions and revenue are null while a busy database cannot count them in time; they are tried
     *       again after an hour, complete stays true. visitsLastWeek: the visits of the same weekday last week up to the
     *       same time of day, to tell whether today is a good day (on very busy websites the visits under way at that time
     *       are estimated from a sample); null in the first half hour of the day, when the raw data does
     *       not hold that whole day (a new website, or old raw data is deleted) and while the database is busy.
     *     - estimated, samplingFactor: on very busy websites pageviews and actions are projected from every n-th row
     *       (samplingFactor n > 1), see the README section "Large instances"; activeNow, visits, conversions and
     *       revenue stay exact.
     *     - rounded: Matomo's data rounding (privacy) is on for the website, every count is rounded.
     *     - level: 0 full detail; 1 the lists sample from fewer rows; 2 and 3 the database is busy and the snapshot is
     *       computed less often and with less detail.
     *     - delayed: the reader database is more than 30 seconds behind, or a busy database left the live data older than
     *       usual (see asOf); stale: the reader database is more than 15 minutes behind.
     *     - asOf, ageSeconds: the end of the older of the live data used (ISO 8601, UTC) and its age in seconds.
     *     - A value not computed yet is null, never 0: then complete is false; ask again after retryAfterSeconds.
     */
    public function getLiveOverview($idSite, $lastMinutes = 30)
    {
        $idSite = self::site($idSite);
        $minutes = (int) self::oneOf('lastMinutes', $lastMinutes, LiveViews::windows());
        [, $payload, $meta] = $this->read($idSite, '');

        return LiveViews::overview($payload, $minutes, $meta);
    }

    /**
     * One ranked list of the live snapshot: pages, countries, channels, campaigns, devices, goals, events, downloads,
     * outlinks or site searches of the chosen time window, or the pages the visitors active now are on. Use it for
     * questions like "which pages are being viewed right now?", "where do the visitors of the last 10 minutes come
     * from?" or, on websites of moderate size, "which campaigns brought visits today?". Same snapshot and state fields
     * as getLiveOverview.
     *
     * @param int $idSite the website (view access needed)
     * @param string $list which list:
     *     pagesNow, pageTitlesNow (the last page of each visitor active now, by URL or by title; lastMinutes does not
     *     apply, the answer gives the minutes of "active now"); topPages, topTitles (pageviews by URL or title);
     *     countries (ISO country codes as id; "xx" unknown); regions (id "country|region", label Matomo's region code);
     *     cities (id "country|region|city", with latitude and longitude; only cities with at least 3 visits, the option
     *     city_min_visits); channels (id Matomo's referrer type: 1 direct entry, 2 search engine, 3 website, 6 campaign,
     *     7 social network, 8 AI assistant on newer Matomo versions, 0 unknown); campaigns (campaign names);
     *     campaignSources (needs the plugin MarketingCampaignsReporting); devices (id Matomo's device type: 0 desktop,
     *     1 smartphone, 2 tablet and further DevicesDetection types; -1 unknown); goals (id the goal id, count its
     *     conversions, with revenue); eventCategories, eventActions; downloads, outlinks (URLs); siteSearch (keywords)
     * @param int|string $lastMinutes the time window: the last 3, 10, 30 or 60 minutes (default 30), or "today" for
     *     everything since midnight in the website's time zone (calculated every 5 minutes, only while the website has at
     *     most 25,000 visits and 50,000 hits that day: half of the options visit_row_cap and action_row_cap)
     * @param int $limit how many rows, 1 to 300 (default 10)
     * @return array{idSite: int, list: string, lastMinutes: ?int, since: ?string, available: bool, unavailableReason: ?string,
     *     rows: array<int, array{rank: int, id: int|string, label: string, count: int|float}>, totalRows: ?int,
     *     estimated: bool, samplingFactor: int, rounded: bool, level: int, delayed: bool, stale: bool, asOf: ?string,
     *     ageSeconds: ?int, complete: bool, retryAfterSeconds: ?int}
     *     - lastMinutes, since: the time window in minutes; with "today" lastMinutes is null and since the local midnight
     *       the rows count from (ISO 8601, UTC), else since is null.
     *     - rows: ranked by count. count is visits for visitor lists (countries, regions, cities, channels, campaigns,
     *       campaignSources, devices, pagesNow, pageTitlesNow), hits for page, event, download, outlink and search
     *       lists, conversions for goals. id is stable across languages; label is the display text in the user's
     *       language (page URL or title, name; a city without a name gets its country's). id 0 in pagesNow: a visit
     *       whose last action was no page view; in pageTitlesNow also a page without a title; in topPages and
     *       topTitles hits without a URL or title.
     *     - totalRows: rows in the list before the limit; null while not computed. The snapshot keeps up to 300
     *       regions, 100 cities, 50 of every other list (pages, titles, campaigns, campaign sources, downloads,
     *       outlinks, site searches, events) and every country, channel, device and goal. Only limit cuts the rows;
     *       Matomo's filter_limit and filter_offset do not apply, and there is no offset (the lists change every minute).
     *     - available false with unavailableReason "needsMarketingCampaignsReporting": campaignSources without that
     *       plugin; "reducedDetail": the last calculation left the list out because the database was busy (cities and
     *       regions from level 2, pagesNow and pageTitlesNow at level 3, the lists of today when they
     *       could not be read yet that day or not for more than two hours; before that the last ones stay, see asOf);
     *       "tooManyVisitsOrHitsToday": too much traffic today for these lists, use a window in minutes or Matomo's
     *       reports (Actions.getPageUrls, Referrers.getCampaigns and others with date=today).
     */
    public function getLiveList($idSite, $list, $lastMinutes = 30, $limit = 10)
    {
        $idSite = self::site($idSite);
        $list = self::oneOf('list', $list, LiveViews::listNames());
        $window = self::oneOf('lastMinutes', $lastMinutes, LiveViews::listWindows());
        $limit = self::wholeNumber('limit', $limit, 1, LiveViews::LIST_ROWS);
        [, $payload, $meta] = $this->read($idSite, '');

        return LiveViews::liveList($payload, $list, $window, $limit, $meta);
    }

    /**
     * The ten newest visits, newest first: when, how long, from where, which channel and source, device, the last page
     * and the number of actions. Use it for "who was on the website last?"; a visit whose time is minutes ago or older
     * may be over (how many visitors are active now: getLiveOverview). Single visits follow Matomo's own rules: none
     * while the visits log is off for the website or Matomo, or while data rounding is on (then available is false with
     * the reason). No visitor ids or IP addresses.
     *
     * @param int $idSite the website (view access needed)
     * @param int $limit how many visits, 1 to 10 (default 10)
     * @return array{idSite: int, lastDays: int, available: bool, unavailableReason: ?string, rows: array<int, array{
     *     time: string, durationSeconds: int, country: string, countryLabel: string, channelType: int,
     *     channelLabel: string, source: string, deviceType: int, deviceLabel: string, pageUrl: string, pageTitle: string,
     *     noPageView: bool, actions: int, marks: string[]}>, estimated: bool, samplingFactor: int, rounded: bool,
     *     level: int, delayed: bool, stale: bool, asOf: ?string, ageSeconds: ?int, complete: bool,
     *     retryAfterSeconds: ?int}
     *     - lastDays: how far back the list may reach (7): no rows means no visit in these days.
     *     - time: the visit's last action (ISO 8601, UTC); durationSeconds: from its first to its last action.
     *     - country: ISO code ("xx" unknown); channelType and deviceType: Matomo's ids as in getLiveList (channels,
     *       devices); source: search engine, website or campaign name; pageUrl without the protocol.
     *     - noPageView: the last action was no page view (pageUrl and pageTitle empty).
     *     - marks: what the visit did: goal (a conversion), order, cart (an abandoned cart), returning (a returning
     *       visitor), plus keys of other plugins.
     *     - unavailableReason: "visitsLogOff", "dataRounding" or "reducedDetail" (the database was so busy that the last
     *       calculation counted visitors only). estimated is always false: the rows are single visits.
     *     - Only limit cuts the rows; Matomo's filter_limit and filter_offset do not apply.
     */
    public function getLatestVisits($idSite, $limit = LiveViews::LOG_ROWS)
    {
        $idSite = self::site($idSite);
        $limit = self::wholeNumber('limit', $limit, 1, LiveViews::LOG_ROWS);
        [, $payload, $meta] = $this->read($idSite, '');

        return LiveViews::latestVisits($payload, $limit, $meta);
    }

    /**
     * One thumbs vote under the board (Feinwerk feedback kit). The Matomo server sends it to Feinwerk, never the browser;
     * nothing about the user, the website or its visitors. Off with [FeinwerkLiveDashboard] feedback = 0.
     *
     * @param int $idSite the website the board shows (view access needed; not sent)
     * @param string $topic the question: only "board"
     * @param string $vote "up" or "down"
     * @return array{sent: bool} sent: false when switched off, in test mode, within 10 seconds of the same vote, when
     *     the server already sent 20 votes in the last minute, or when sending failed
     */
    public function sendFeedback(int $idSite, string $topic, string $vote): array
    {
        Piwik::checkUserIsNotAnonymous();
        Piwik::checkUserHasViewAccess($idSite);
        $topic = self::oneOf('topic', $topic, PluginFeedback::TOPICS);
        $vote = self::oneOf('vote', $vote, self::FEEDBACK_VOTES);
        if (!PluginFeedback::enabled()) {
            return ['sent' => false];
        }
        $payload = PluginFeedback::payload(
            $topic,
            $vote,
            (string) PluginManager::getInstance()->getLoadedPlugin(PluginFeedback::PLUGIN)->getVersion(),
            Version::VERSION,
            (string) ($_SERVER['HTTP_USER_AGENT'] ?? ''),
            (string) StaticContainer::get(Translator::class)->getCurrentLanguage()
        );
        // one vote per user and question in 10 seconds, at most PluginFeedback::SERVER_CAP a minute per server
        $key = PluginFeedback::throttleOption(Piwik::getCurrentUserLogin(), $payload['topic']);
        if (time() - (int) Option::get($key) < 10) {
            return ['sent' => false];
        }
        $server = PluginFeedback::countVote((string) Option::get(PluginFeedback::SERVER_OPTION), time());
        if ($server === null) {
            return ['sent' => false];
        }
        Option::set($key, (string) time());
        Option::set(PluginFeedback::SERVER_OPTION, $server);
        return ['sent' => (new PluginFeedback())->send($payload)];
    }

    /**
     * The website id, after the access check (access first, then the other parameters). Only a whole number passes: a
     * cast would take "1abc" or "1,2" for website 1.
     *
     * @param mixed $idSite
     */
    private static function site($idSite): int
    {
        Piwik::checkUserHasViewAccess(is_scalar($idSite) ? (int) trim((string) $idSite) : 0);
        return self::wholeNumber('idSite', $idSite, 1, self::MAX_ID_SITE);
    }

    /**
     * One poll of the shared snapshot, formatted and filtered by the privacy rules (visits log, data rounding): every
     * method answers from this, so none can bypass those rules.
     *
     * @return array{0: PollResult, 1: array, 2: LiveMeta}
     */
    private function read(int $idSite, string $since): array
    {
        $visitorLogEnabled = self::isVisitorLogEnabled($idSite);
        $rounding = self::rounding($idSite);
        $result = $this->service->poll($idSite, self::ALL_VISITS, (string) Site::getTimezoneFor($idSite), $visitorLogEnabled, $since);
        $payload = $result->notModified
            ? []
            : Privacy::apply(PayloadFormatter::format($result->payload, new MatomoLabeler($idSite)), $visitorLogEnabled, $rounding);
        $meta = new LiveMeta(
            $idSite,
            $result->ages,
            $result->level,
            $result->lag,
            $result->now,
            $result->nextPollSeconds,
            $rounding !== null,
            !$visitorLogEnabled ? 'visitsLogOff' : ($rounding !== null ? 'dataRounding' : null),
            $this->limits->activeMinutes,
            (string) Site::getCurrencyFor($idSite),
            $result->overdue
        );
        return [$result, $payload, $meta];
    }

    /**
     * @param mixed $value
     * @param string[] $allowed
     */
    private static function oneOf(string $name, $value, array $allowed): string
    {
        try {
            return Params::oneOf($name, $value, $allowed);
        } catch (InvalidParameter $e) {
            throw self::badRequest($e);
        }
    }

    /** @param mixed $value */
    private static function wholeNumber(string $name, $value, int $min, int $max): int
    {
        try {
            return Params::wholeNumber($name, $value, $min, $max);
        } catch (InvalidParameter $e) {
            throw self::badRequest($e);
        }
    }

    /**
     * The translated message naming parameter, value and what is allowed, with HTTP 400 for scripts and AI clients.
     * Matomo's own Ajax calls (force_api_session=1) keep HTTP 200: Matomo 5.0 to 6.0 replace the message of any error
     * status there with "Something went wrong".
     */
    private static function badRequest(InvalidParameter $e): \Exception
    {
        $message = $e->allowed !== []
            ? Piwik::translate('FeinwerkLiveDashboard_ErrorParameterNotAllowed', [$e->parameter, $e->value, implode(', ', $e->allowed)])
            : Piwik::translate('FeinwerkLiveDashboard_ErrorParameterRange', [$e->parameter, $e->value, (string) $e->min, (string) $e->max]);
        return Common::getRequestVar('force_api_session', 0, 'int') === 1 ? new \Exception($message, 0, $e) : new BadRequest($message, $e);
    }

    /** The places of the live log's icon column: Matomo's own icons, then those of other plugins (event). */
    private static function logIcons(int $idSite): array
    {
        $extra = [];
        try {
            Piwik::postEvent(LiveLogIcons::EVENT_ICONS, [&$extra, $idSite]);
        } catch (\Throwable $e) {
            $extra = [];
        }
        return LiveLogIcons::definitions((bool) Site::isEcommerceEnabledFor($idSite), [Piwik::class, 'translate'], $extra);
    }

    /** Visitor-level panels only while the website's visits log is on (Matomo's own rule for its real-time widget). */
    private static function isVisitorLogEnabled(int $idSite): bool
    {
        $live = 'Piwik\Plugins\Live\Live';
        return VisitorLog::enabled(
            PluginManager::getInstance()->isPluginActivated('Live'),
            static fn (): bool => class_exists($live) && method_exists($live, 'isVisitorLogEnabled') && $live::isVisitorLogEnabled($idSite)
        );
    }

    /** Matomo 5.14+ rounds counts when data rounding is on for the website (CNIL mode); 5.0 to 5.13 have no rounding. */
    private static function rounding(int $idSite): ?callable
    {
        $class = 'Piwik\Plugins\PrivacyManager\DataRounding';
        if (!class_exists($class) || !method_exists($class, 'isDataRoundingEnabledForAnySites') || !method_exists($class, 'roundCount')) {
            return null;
        }
        if (!$class::isDataRoundingEnabledForAnySites([$idSite])) {
            return null;
        }
        return static fn ($count): int => (int) $class::roundCount($count);
    }
}
