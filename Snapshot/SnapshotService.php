<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkLiveDashboard\Snapshot;

use Piwik\Plugins\FeinwerkLiveDashboard\Data\QueryTimeout;
use Piwik\Plugins\FeinwerkLiveDashboard\Engine\Budget;
use Piwik\Plugins\FeinwerkLiveDashboard\Engine\Clock;
use Piwik\Plugins\FeinwerkLiveDashboard\Engine\DegradeController;
use Piwik\Plugins\FeinwerkLiveDashboard\Engine\DegradeState;
use Piwik\Plugins\FeinwerkLiveDashboard\Engine\DegradeStates;
use Piwik\Plugins\FeinwerkLiveDashboard\Engine\Limits;
use Piwik\Plugins\FeinwerkLiveDashboard\Engine\LocalDay;
use Piwik\Plugins\FeinwerkLiveDashboard\Engine\RunOutcome;
use Piwik\Plugins\FeinwerkLiveDashboard\Engine\Schedule;
use Piwik\Plugins\FeinwerkLiveDashboard\Engine\Tier;

/**
 * One shared snapshot per website, live view and tier, computed by whichever poll finds it stale and read by every
 * viewer. A poll reads the stored rows once and computes every stale tier in order (fast,
 * slow, today) under one shared budget and one slot of the instance-wide concurrency gate; a tier another request is
 * computing (single flight) is skipped. A full gate, a used-up budget or a statement timeout ends the computing, and the
 * poll answers with what is stored. The today tier counts from the website's local midnight: a row of an earlier day is
 * never served as today's, and it is computed at every degrade level.
 */
final class SnapshotService
{
    /** A key whose fast tier was computed within this time counts as active. */
    public const ACTIVE_SECONDS = 300;
    /** Live numbers or lists older than this many of their normal intervals are overdue (level 2 makes it three). */
    public const OVERDUE_INTERVALS = 5;
    /**
     * How long the last lists of today are served when they cannot be read again: older ones are no live numbers any more,
     * the lists of the last hour are fresher.
     */
    public const KEEP_LISTS_SECONDS = 7200;
    /** how much older than the new numbers a partial run may leave those of the live windows, whatever the intervals */
    private const KEEP_LIVE_SECONDS = 300;
    public const LOCK_MARGIN_SECONDS = 10;
    /** the most statements a tier runs between two budget checks, each up to the statement time limit */
    public const STATEMENTS_BETWEEN_CHECKS = 6;
    public const MAX_JITTER = 0.2;

    /** @var callable fn(): float in [0, 1] */
    private $random;

    public function __construct(
        private readonly SnapshotStore $store,
        private readonly Locks $locks,
        private readonly TierComputer $computer,
        private readonly Clock $clock,
        private readonly Limits $limits,
        ?callable $random = null
    ) {
        $this->random = $random ?? static fn (): float => mt_rand() / mt_getrandmax();
    }

    public function poll(int $idSite, int $viewId, string $timezone, bool $visitorLogEnabled, string $since): PollResult
    {
        $now = $this->clock->now();
        $dayStart = LocalDay::startUtc($now, $timezone);
        $stored = $this->store->readAll($idSite, $viewId);
        /** @var array<string, Snapshot> $snapshots */
        $snapshots = $stored['snapshots'];
        /** @var DegradeStates $states */
        $states = $stored['states'];
        $budget = new Budget($this->clock, $this->limits->budgetSeconds);
        $lag = new ReaderLag();
        $slot = null;
        $computedMs = [];
        /** @var array<string, DegradeState> $ownStates the new degrade state of each tier this poll computed */
        $ownStates = [];
        $fastRefused = false;

        try {
            foreach (Tier::ordered() as $tier) {
                $current = $snapshots[$tier->value] ?? null;
                if (!$this->isStale($tier, $current, $states, $now, $dayStart)) {
                    continue;
                }
                if ($tier === Tier::Fast && !$this->mayComputeFast($current, $now)) {
                    $fastRefused = true;
                    continue;
                }
                if ($ownStates !== [] && $budget->exhausted()) {
                    break;
                }

                $single = $this->locks->tryAcquire('s' . $idSite . 'v' . $viewId . $tier->value, $this->lockTtl());
                if ($single === null) {
                    continue; // another request computes this tier right now
                }
                $timedOut = false;
                try {
                    // another request may have computed the tier between the read above and the lock: its row is the
                    // newest (and the today tier goes on from its counting state)
                    $current = $this->store->read($idSite, $viewId, $tier);
                    if ($current !== null) {
                        $snapshots[$tier->value] = $current;
                    }
                    if (!$this->isStale($tier, $current, $states, $now, $dayStart)) {
                        continue;
                    }
                    $slot = $slot ?? $this->gateSlot();
                    if ($slot === null) {
                        break; // the instance computes enough already: serve what is stored
                    }
                    $ctx = new ComputeContext(
                        $idSite, $viewId, $now, $timezone, $states->level(), $this->limits, $budget, $visitorLogEnabled, $current->payload ?? [], $lag,
                        $states->get($tier)->level
                    );
                    [$snapshots[$tier->value], $state, $timedOut, $seconds] = $this->compute($tier, $ctx, $current, $states->get($tier));
                    $computedMs[$tier->value] = (int) round($seconds * 1000);
                    $states = $states->with($tier, $state);
                    $ownStates[$tier->value] = $state;
                } finally {
                    $single->release();
                }
                if ($timedOut) {
                    break; // a struggling database gets no further reads from this poll
                }
            }
        } finally {
            if ($slot !== null) {
                $slot->release();
            }
        }
        if ($ownStates !== []) {
            // other requests write the states of the tiers they computed meanwhile: only this poll's tiers are replaced
            $states = $this->store->readStates($idSite, $viewId);
            foreach ($ownStates as $tier => $state) {
                $states = $states->with(Tier::from($tier), $state);
            }
            $this->store->writeState($idSite, $viewId, $states, $now);
        }

        return $this->result($snapshots, $states, $now, $dayStart, $since, $computedMs, $fastRefused);
    }

    private function isStale(Tier $tier, ?Snapshot $snapshot, DegradeStates $states, int $now, int $dayStart): bool
    {
        if ($tier === Tier::Today && (!self::isOfDay($snapshot, $dayStart) || ($snapshot->payload['partial'] ?? false) === true)) {
            // no complete numbers of this local day yet (none, or a run that ran out of budget after the visits):
            // computed at every level, since the board has nothing to keep; an attempt of this day that failed (a timeout
            // keeps the old payload) waits its interval or backoff like any other
            return $snapshot === null || $snapshot->computedAt < $dayStart
                || $snapshot->computedAt + Schedule::interval($tier, $states, $this->limits) <= $now;
        }
        if (!Schedule::computes($tier, $states)) {
            return false;
        }
        return $snapshot === null || $snapshot->computedAt + Schedule::interval($tier, $states, $this->limits) <= $now;
    }

    /** A today row that counts from the local midnight of this day. */
    private static function isOfDay(?Snapshot $today, int $dayStart): bool
    {
        return $today !== null && is_int($today->payload['since'] ?? null) && $today->payload['since'] === $dayStart;
    }

    /** Beyond the cap of active keys, a key that is not active yet gets only the slow and today tiers. */
    private function mayComputeFast(?Snapshot $fast, int $now): bool
    {
        if ($fast !== null && $fast->computedAt >= $now - self::ACTIVE_SECONDS) {
            return true;
        }
        return $this->store->countActiveKeys($now - self::ACTIVE_SECONDS) < $this->limits->maxActiveKeys;
    }

    private function gateSlot(): ?LockHandle
    {
        for ($slot = 1; $slot <= $this->limits->maxConcurrent; $slot++) {
            $handle = $this->locks->tryAcquire('gate' . $slot, $this->lockTtl());
            if ($handle !== null) {
                return $handle;
            }
        }
        return null;
    }

    /**
     * Long enough for one poll's computations: the budget is checked only between reads, so the last check can start up
     * to six statements, each up to the statement time limit. A crashed request frees the key after it.
     */
    private function lockTtl(): int
    {
        return $this->limits->budgetSeconds + self::STATEMENTS_BETWEEN_CHECKS * $this->limits->statementSeconds + self::LOCK_MARGIN_SECONDS;
    }

    /**
     * @return array{0: Snapshot, 1: DegradeState, 2: bool, 3: float} the new snapshot, the tier's new degrade state, timed
     *     out, seconds taken
     */
    private function compute(Tier $tier, ComputeContext $ctx, ?Snapshot $current, DegradeState $state): array
    {
        $start = $this->clock->microtime();
        $old = $current->payload ?? [];
        try {
            $result = $this->computer->compute($tier, $ctx);
            // only a partial result keeps the keys it could not compute; a complete one (also level 3, counters only)
            // replaces the payload, so lists of an earlier run never look current
            $payload = $result->partial
                ? array_replace($this->kept($tier, $old, $result, $current->dataUntil ?? 0), $result->payload) : $result->payload;
            // how long the calculation took, for the board's technical info
            $ms = (int) round(($this->clock->microtime() - $start) * 1000);
            $snapshot = new Snapshot(
                $ctx->idSite, $ctx->viewId, $tier, $ctx->now, $result->dataUntil, array_replace($payload, ['partial' => $result->partial, 'ms' => $ms])
            );
            $outcome = new RunOutcome($tier, $this->clock->microtime() - $start, false, $result->capHit);
        } catch (QueryTimeout $e) {
            // the attempt counts as a computation (no retry at every poll); the data keeps its age
            $snapshot = new Snapshot($ctx->idSite, $ctx->viewId, $tier, $ctx->now, $current->dataUntil ?? 0, $old);
            $outcome = new RunOutcome($tier, $this->clock->microtime() - $start, true, false);
        }

        $this->store->write($snapshot);
        return [$snapshot, DegradeController::after($state, $outcome, $this->limits), $outcome->timedOut, $outcome->seconds];
    }

    /**
     * What a partial run may keep of the last one for the keys it left out. They are shown as current, so they come from a
     * complete run (a partial one may have kept older ones itself) whose numbers end at most a few intervals earlier, for
     * the live windows never more than KEEP_LIVE_SECONDS; anything older is missing, and shows as missing. The keys of another day are never kept: today's visits next to
     * yesterday's conversions would look like one day's numbers.
     */
    private function kept(Tier $tier, array $old, TierResult $result, int $oldUntil): array
    {
        if (array_key_exists('since', $result->payload) && ($old['since'] ?? null) !== $result->payload['since']) {
            return [];
        }
        $longest = match ($tier) {
            Tier::Fast => min(self::KEEP_LIVE_SECONDS, self::OVERDUE_INTERVALS * $this->limits->fastSeconds),
            Tier::Slow => min(self::KEEP_LIVE_SECONDS, self::OVERDUE_INTERVALS * $this->limits->slowSeconds),
            Tier::Today => self::OVERDUE_INTERVALS * $this->limits->todaySeconds,
        };
        if (($old['partial'] ?? false) !== true && $result->dataUntil - $oldUntil <= $longest) {
            return $old;
        }
        // these carry their own time: the state the totals are counted on from, and the lists of today
        return $tier === Tier::Today ? array_intersect_key($old, ['counted' => 0, 'lists' => 0, 'listsLeftOut' => 0]) : [];
    }

    /**
     * @param array<string, Snapshot> $snapshots
     * @param bool $fastRefused the fast tier is not computed for this key (beyond the cap of active keys): the viewer
     *                          polls at the slow tier's interval
     */
    private function result(
        array $snapshots,
        DegradeStates $states,
        int $now,
        int $dayStart,
        string $since,
        array $computedMs,
        bool $fastRefused
    ): PollResult {
        $payload = [];
        $ages = [];
        $stamps = [];
        $interval = null;
        foreach (Tier::ordered() as $tier) {
            $snapshot = $snapshots[$tier->value] ?? null;
            if ($tier === Tier::Today && !self::isOfDay($snapshot, $dayStart)) {
                // left out like a tier never computed (also in the version, so a viewer does not keep the old numbers)
                $snapshot = null;
            }
            if ($tier === Tier::Fast && $fastRefused) {
                // beyond the cap of active keys: what is stored is from the last time somebody watched, not from now
                $snapshot = null;
            }
            $payload[$tier->value] = $snapshot->payload ?? [];
            $oldLists = isset($payload[$tier->value]['lists']['end'])
                && $payload[$tier->value]['lists']['end'] < $now - self::KEEP_LISTS_SECONDS;
            if ($oldLists) {
                // decided here and not when the tier is computed, because on a busy database it rests altogether
                unset($payload[$tier->value]['lists']);
                $payload[$tier->value]['listsLeftOut'] = 'busy';
            }
            $ages[$tier->value] = $snapshot !== null && $snapshot->dataUntil > 0 ? max(0, $now - $snapshot->dataUntil) : null;
            // the end of the data, not the time of the last attempt: a timeout (no new data) keeps the version, so
            // viewers do not load the same payload again; the retry still waits for the tier's interval or backoff
            $stamps[] = ($snapshot->dataUntil ?? 0) . ($oldLists ? '-' : '');
            if (Schedule::computes($tier, $states)) {
                $seconds = Schedule::interval($tier === Tier::Fast && $fastRefused ? Tier::Slow : $tier, $states, $this->limits);
                $interval = $interval === null ? $seconds : min($interval, $seconds);
            }
        }

        $level = $states->level();
        $version = sha1(implode(',', $stamps) . '|' . $level);
        $random = max(0.0, min(1.0, (float) ($this->random)()));
        $nextPoll = (int) round(($interval ?? $this->limits->fastSeconds) * (1 + self::MAX_JITTER * $random));
        $notModified = $since !== '' && hash_equals($version, $since);
        $lag = (int) ($payload['fast']['lag'] ?? 0);

        return new PollResult(
            $notModified ? [] : $payload,
            $ages,
            $level,
            $lag,
            $version,
            $nextPoll,
            $notModified,
            $now,
            $computedMs,
            $this->overdue($ages, $lag)
        );
    }

    /**
     * The age of the oldest of the live numbers and lists that are older than a few of their intervals: timeouts, a full
     * gate or a long backoff left them behind. 0 while both are current. What the reader database lags behind is not
     * counted here, it is named by the lag; today's totals always show their own time.
     *
     * @param array<string, ?int> $ages
     */
    private function overdue(array $ages, int $lag): int
    {
        $overdue = 0;
        foreach ([[Tier::Fast, $this->limits->fastSeconds], [Tier::Slow, $this->limits->slowSeconds]] as [$tier, $interval]) {
            $age = $ages[$tier->value] ?? null;
            if ($age !== null && $age - $lag > self::OVERDUE_INTERVALS * $interval) {
                $overdue = max($overdue, $age);
            }
        }
        return $overdue;
    }
}
