<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkLiveDashboard\Format;

/**
 * Turns the language-neutral snapshot lists into rows {id, label, count} for one request. Keys that are not there (a
 * partial or empty tier) stay out; scalars and maps of numbers pass through. Every label is plain text: names Matomo's
 * tracker stored HTML-escaped (page URLs and titles, campaigns, events, cities) are decoded like
 * Common::unsanitizeInputValue(), so the UI renders all labels as text, never as HTML.
 */
final class PayloadFormatter
{
    /** key => kind of list; each value is a map list window => list */
    private const WINDOW_LISTS = [
        'channels' => 'referrer',
        'countries' => 'country',
        'devices' => 'device',
        'campaigns' => 'name',
        'campaignSources' => 'name',
        'topPages' => 'page',
        'topTitles' => 'page',
        'downloads' => 'named',
        'outlinks' => 'named',
        'siteSearch' => 'named',
        'eventCategories' => 'named',
        'eventActions' => 'named',
        'goals' => 'goal',
    ];

    public static function format(array $tiers, Labeler $labeler): array
    {
        // the today tier's counting state (Snapshot\IncrementalCount) is for its next run, not for the board
        unset($tiers['today']['counted']);
        if (isset($tiers['fast']['pagesNow']) && is_array($tiers['fast']['pagesNow'])) {
            foreach ($tiers['fast']['pagesNow'] as $part => $list) {
                $tiers['fast']['pagesNow'][$part] = self::rows((array) $list, 'page', $labeler);
            }
        }
        if (isset($tiers['fast']['newestVisits']) && is_array($tiers['fast']['newestVisits'])) {
            // labels for people, and Matomo's ids next to them for API clients (the same in every language)
            $tiers['fast']['newestVisits'] = array_map(static function (array $v) use ($labeler): array {
                // no last page (URL id 0): the last action was no page view; a page without a title still is one
                $noPage = (int) $v[5] === 0 || (string) $v[6] === '';
                return [
                    'time' => $v[0],
                    'country' => $v[1],
                    'countryLabel' => $labeler->country((string) $v[1]),
                    'channel' => $labeler->referrerType((int) $v[2]),
                    'channelType' => (int) $v[2],
                    'source' => self::text((string) $v[3]),
                    'device' => $labeler->deviceType((int) $v[4]),
                    'deviceType' => (int) $v[4],
                    'page' => $noPage ? $labeler->noPage() : self::text((string) $v[6]),
                    'title' => $noPage ? $labeler->noPage() : ((string) $v[7] === '' ? $labeler->unknown() : self::text((string) $v[7])),
                    'noPageView' => $noPage,
                    'actions' => $v[8],
                    'icons' => array_values(array_map('strval', (array) ($v[9] ?? []))),
                    'duration' => (int) ($v[10] ?? 0),
                ];
            }, $tiers['fast']['newestVisits']);
        }
        if (isset($tiers['slow']) && is_array($tiers['slow'])) {
            $tiers['slow'] = self::lists($tiers['slow'], $labeler);
        }
        if (isset($tiers['today']['lists']) && is_array($tiers['today']['lists'])) {
            $tiers['today']['lists'] = self::lists($tiers['today']['lists'], $labeler);
        }
        return $tiers;
    }

    /** The lists per time window: those of the slow tier, and in the same shape those since local midnight. */
    private static function lists(array $payload, Labeler $labeler): array
    {
        foreach (self::WINDOW_LISTS as $key => $kind) {
            if (isset($payload[$key]) && is_array($payload[$key])) {
                foreach ($payload[$key] as $window => $list) {
                    $payload[$key][$window] = self::rows((array) $list, $kind, $labeler);
                }
            }
        }
        if (isset($payload['regions']) && is_array($payload['regions'])) {
            foreach ($payload['regions'] as $window => $regions) {
                $payload['regions'][$window] = array_map(static fn (array $r): array => [
                    'country' => (string) $r[0],
                    'region' => self::text((string) $r[1]),
                    'count' => $r[2],
                ], (array) $regions);
            }
        }
        if (isset($payload['cities']) && is_array($payload['cities'])) {
            foreach ($payload['cities'] as $window => $cities) {
                $payload['cities'][$window] = array_map(static fn (array $c): array => [
                    'country' => $c[0],
                    'countryLabel' => $labeler->country((string) $c[0]),
                    'region' => self::text((string) $c[1]),
                    'city' => self::text((string) $c[2]),
                    'lat' => $c[3],
                    'lon' => $c[4],
                    'count' => $c[5],
                ], (array) $cities);
            }
        }
        return $payload;
    }

    /** A name as Matomo's tracker stored it (htmlspecialchars), as plain text. */
    private static function text(string $stored): string
    {
        return htmlspecialchars_decode($stored, ENT_QUOTES);
    }

    private static function rows(array $list, string $kind, Labeler $labeler): array
    {
        return array_map(static function (array $row) use ($kind, $labeler): array {
            if ($kind === 'goal') {
                // [idgoal, conversions, revenue]
                return ['id' => $row[0], 'label' => $labeler->goal((int) $row[0]), 'conversions' => $row[1], 'revenue' => $row[2]];
            }
            if ($kind === 'named' || $kind === 'page') {
                // [id, name, count]; in page lists id 0 is a visit whose last action was no page view
                $empty = $kind === 'page' && (int) $row[0] === 0 ? $labeler->noPage() : $labeler->unknown();
                return ['id' => $row[0], 'label' => (string) $row[1] === '' ? $empty : self::text((string) $row[1]), 'count' => $row[2]];
            }
            [$id, $count] = $row;
            switch ($kind) {
                case 'referrer':
                    $label = $labeler->referrerType((int) $id);
                    break;
                case 'country':
                    $label = $labeler->country((string) $id);
                    break;
                case 'device':
                    $label = $labeler->deviceType((int) $id);
                    break;
                default:
                    $label = (string) $id === '' ? $labeler->unknown() : self::text((string) $id);
            }
            return ['id' => $id, 'label' => $label, 'count' => $count];
        }, $list);
    }
}
