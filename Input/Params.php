<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkLiveDashboard\Input;

/**
 * Strict checks of API parameters. Values are trimmed and then compared as text, so "abc" or "30abc" never pass as
 * a number the way a plain (int) cast would let them.
 */
final class Params
{
    /** the longest part of a wrong value repeated in an error message */
    private const SHOWN_LENGTH = 40;

    /**
     * @param mixed $value
     * @param string[] $allowed
     * @return string the allowed value
     */
    public static function oneOf(string $name, $value, array $allowed): string
    {
        $text = self::text($value);
        if ($text === null || !in_array($text, $allowed, true)) {
            throw new InvalidParameter($name, self::shown($value), array_values($allowed));
        }
        return $text;
    }

    /**
     * @param mixed $value
     */
    public static function wholeNumber(string $name, $value, int $min, int $max): int
    {
        $text = self::text($value);
        if ($text === null || preg_match('/^\d{1,9}$/', $text) !== 1 || (int) $text < $min || (int) $text > $max) {
            throw new InvalidParameter($name, self::shown($value), [], $min, $max);
        }
        return (int) $text;
    }

    /** @param mixed $value */
    private static function text($value): ?string
    {
        return is_scalar($value) ? trim((string) $value) : null;
    }

    /** @param mixed $value */
    private static function shown($value): string
    {
        if (!is_scalar($value)) {
            return gettype($value);
        }
        $text = trim((string) $value);
        return mb_strlen($text) > self::SHOWN_LENGTH ? mb_substr($text, 0, self::SHOWN_LENGTH) . '...' : $text;
    }
}
