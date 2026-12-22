<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkLiveDashboard\Engine;

/**
 * Sampling above the row caps: a window with more rows than the cap is read as about every k-th row, chosen by the
 * primary key (LogQueries), and counts are scaled by k.
 */
final class Sampling
{
    public static function factor(int $count, int $cap): int
    {
        $cap = max(1, $cap);
        return $count <= $cap ? 1 : (int) ceil($count / $cap);
    }
}
