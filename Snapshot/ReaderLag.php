<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkLiveDashboard\Snapshot;

/**
 * How far the reader database is behind, measured once per poll when the first tier needs it and shared by every tier
 * the poll computes.
 */
final class ReaderLag
{
    private ?int $seconds = null;

    /**
     * @param callable $measure fn(): int, the lag in seconds; may throw QueryTimeout (then the next tier measures again)
     */
    public function seconds(callable $measure): int
    {
        if ($this->seconds === null) {
            $this->seconds = max(0, (int) $measure());
        }
        return $this->seconds;
    }
}
