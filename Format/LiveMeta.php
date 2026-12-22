<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkLiveDashboard\Format;

/**
 * What the AI-friendly answers (LiveViews) need besides the payload: the state of the snapshot and the website's
 * privacy and currency settings.
 */
final class LiveMeta
{
    /**
     * @param array<string, ?int> $ages tier => seconds since the end of its data, null while the tier was never computed
     * @param ?string $visitsHiddenReason why the latest visits are left out: 'visitsLogOff', 'dataRounding' or null
     */
    public function __construct(
        public readonly int $idSite,
        public readonly array $ages,
        public readonly int $level,
        public readonly int $lag,
        public readonly int $generatedAt,
        public readonly int $nextPollSeconds,
        public readonly bool $rounded,
        public readonly ?string $visitsHiddenReason,
        public readonly int $activeMinutes,
        public readonly string $currency,
        /** age in seconds of numbers a busy database left older than usual, else 0 (PollResult) */
        public readonly int $overdue = 0
    ) {
    }

    /** The same state with another age of one tier's data. */
    public function withAge(string $tier, int $age): self
    {
        return new self(
            $this->idSite, [$tier => $age] + $this->ages, $this->level, $this->lag, $this->generatedAt, $this->nextPollSeconds,
            $this->rounded, $this->visitsHiddenReason, $this->activeMinutes, $this->currency, $this->overdue
        );
    }
}
