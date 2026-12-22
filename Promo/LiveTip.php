<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkLiveDashboard\Promo;

/**
 * The tip line under the board's own page. Somebody who watches a live page wants to notice when something stops, so the
 * free Feinwerk Sentinel comes first there, with a sentence of its own; once it is installed, the tips of the kit take
 * turns as everywhere else. The card in the dashboard widgets is not touched.
 */
final class LiveTip
{
    private const MESSAGE = 'sentinel';
    private const TEXT = 'FeinwerkLiveDashboard_LiveTipSentinel';

    /**
     * @param array<string, mixed>|null $line the kit's line for this user (PromoLine::current()), null when none is
     *     shown: every rule about who sees a tip stays the kit's
     * @param callable(string): bool $isInstalled
     * @param callable(string): string $translate
     * @return array<string, mixed>|null
     */
    public static function prefer(?array $line, callable $isInstalled, callable $translate, string $language, bool $demo): ?array
    {
        if ($line === null || !in_array(self::MESSAGE, PromoLine::candidates($isInstalled, false, $demo), true)) {
            return $line;
        }
        return ['text' => $translate(self::TEXT)] + PromoLine::variables(self::MESSAGE, $language, $translate, 'line', $demo);
    }
}
