<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkLiveDashboard\Engine;

/**
 * The three refresh tiers of a snapshot: fast (counters, pages viewed now), slow (the lists of the last
 * minutes), today (counters since local midnight, and the lists of a day small enough to read). Each tier is its own snapshot row and its own lock.
 */
enum Tier: string
{
    case Fast = 'fast';
    case Slow = 'slow';
    case Today = 'today';

    /** @return Tier[] in the order a poll looks for a stale tier */
    public static function ordered(): array
    {
        return [self::Fast, self::Slow, self::Today];
    }
}
