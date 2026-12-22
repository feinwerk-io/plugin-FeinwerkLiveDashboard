<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkLiveDashboard\Engine;

/**
 * Start of "today" in a website's time zone, as a Unix timestamp. Matomo allows manual offsets such as "UTC+5.5" that
 * PHP's DateTimeZone does not know; those are applied as fixed offsets. An unknown zone counts as UTC.
 */
final class LocalDay
{
    public static function startUtc(int $now, string $timezone): int
    {
        $offset = self::fixedOffset($timezone);
        if ($offset !== null) {
            $local = $now + $offset;
            return $local - self::mod($local, 86400) - $offset;
        }
        return self::local($now, $timezone)->setTime(0, 0)->getTimestamp();
    }

    /** The same time of day in the website's time zone a week earlier, also when the clocks changed in between. */
    public static function weekBefore(int $time, string $timezone): int
    {
        return self::fixedOffset($timezone) !== null
            ? $time - 7 * 86400
            : self::local($time, $timezone)->modify('-7 days')->getTimestamp();
    }

    /** The seconds east of UTC of a manual offset ("UTC+5.5"), null for anything else. */
    private static function fixedOffset(string $timezone): ?int
    {
        return preg_match('/^UTC([+-])(\d{1,2}(?:\.\d+)?)$/', $timezone, $m)
            ? (int) round(((float) $m[2]) * 3600) * ($m[1] === '-' ? -1 : 1)
            : null;
    }

    private static function local(int $time, string $timezone): \DateTimeImmutable
    {
        try {
            $zone = new \DateTimeZone($timezone === '' ? 'UTC' : $timezone);
        } catch (\Exception $e) {
            $zone = new \DateTimeZone('UTC');
        }
        return (new \DateTimeImmutable('@' . $time))->setTimezone($zone);
    }

    private static function mod(int $a, int $b): int
    {
        return (($a % $b) + $b) % $b;
    }
}
