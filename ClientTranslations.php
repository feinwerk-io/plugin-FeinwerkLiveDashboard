<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkLiveDashboard;

/**
 * The translation keys the board's front end reads. Matomo puts every client-side key into each page it renders, for
 * every user, so the texts only the server uses (installer, promotions, settings, widget names, errors) stay out.
 * A unit test fails when the front end reads a key that is missing here.
 */
final class ClientTranslations
{
    /**
     * the modules of the pages that can show the board or its widgets: Matomo's main page, a dashboard, an embed; a new
     * page that hosts the board belongs here, or its texts show as raw keys
     */
    public const PAGE_MODULES = ['CoreHome', 'Dashboard', 'Widgetize'];

    /** keys without the "FeinwerkLiveDashboard_" prefix */
    public const KEYS = [
        'ActiveNow', 'ActiveNowHelp', 'AgeHours', 'AgeMinutes', 'AgeSeconds', 'AsOf', 'BarTitle', 'BarTitleRunning',
        'ByTitle', 'ByUrl', 'CampaignSources', 'Campaigns', 'Channels', 'Conversions', 'Countries', 'Delayed',
        'Devices', 'Downloads', 'DurationHours', 'DurationMinutes', 'DurationSeconds', 'Empty', 'EmptyCampaigns',
        'EmptyGoals', 'EmptyNow', 'Estimated', 'EstimatedHelp', 'EstimatedSample', 'Events', 'ExitFullScreen',
        'FeedbackNo', 'FeedbackQuestion_board', 'FeedbackThanks', 'FeedbackThanksDown', 'FeedbackThanksDownLink',
        'FeedbackYes', 'FullScreen', 'Goals', 'ListWindow', 'LiveLog', 'Loading', 'LogActions', 'LogCountry',
        'LogDevice', 'LogDuration', 'LogEmpty', 'LogHiddenRounding', 'LogHiddenVisitsLog', 'LogMarks', 'LogPage',
        'LogSource', 'LogTime', 'Map', 'MapHint', 'MapLegend', 'MapLegendCities', 'MapNoMap', 'MapNoRegions',
        'MapNotLoaded', 'MapRegionUnknown', 'MapVisits', 'MapWorld', 'MarkHint', 'MarkRemove', 'MarkSet', 'MarkSince',
        'MarkSinceOnly', 'Minutes', 'MinutesAgo', 'MoreActions', 'Offline', 'OfflineNumbers', 'OfflineRetry',
        'OpenReport', 'Orders', 'Outlinks', 'PageLabel', 'PagesNow', 'Pageviews', 'QuietBoard', 'QuietBoardCheck',
        'RankDown', 'RankNew', 'RankNewTitle', 'RankUp', 'ReducedDetail', 'Retry', 'Revenue', 'SegmentIgnored',
        'SegmentPro', 'SiteSearch', 'Stale', 'Support', 'SupportTitle', 'TechHelp', 'TechSample', 'TechSampleNone',
        'TechTime', 'TechTimes', 'Today', 'TodayHelp', 'TopPages', 'Updated', 'VersusLastWeek', 'VersusLastWeekHelp',
        'Visits', 'VisitsPerMinute', 'VisitsPerMinuteSummary', 'WindowMinutes', 'WindowNow',
    ];

    /**
     * The prefixed keys for a page of the given module, none for pages that never show the board (administration,
     * login and the like).
     *
     * @return string[]
     */
    public static function keysFor(string $module): array
    {
        // a request without a module renders Matomo's main page
        if ($module !== '' && !in_array($module, self::PAGE_MODULES, true)) {
            return [];
        }
        return array_map(static fn (string $key): string => 'FeinwerkLiveDashboard_' . $key, self::KEYS);
    }
}
