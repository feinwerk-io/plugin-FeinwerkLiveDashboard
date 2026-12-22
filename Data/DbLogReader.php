<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkLiveDashboard\Data;

use Piwik\Common;
use Piwik\Db;
use Piwik\Plugins\FeinwerkLiveDashboard\Engine\Limits;
use Piwik\Plugins\FeinwerkLiveDashboard\Engine\Windows;

/**
 * Log reads on Matomo's reader database when one is configured, each under the statement time limit.
 */
final class DbLogReader implements LogReader
{
    /** @var object|null the db adapter in use */
    private $db = null;
    private ?string $serverVersion = null;

    public function __construct(private readonly Limits $limits)
    {
    }

    public function scalar(array $query): ?string
    {
        $value = $this->run(static fn ($db, string $sql, array $bind) => $db->fetchOne($sql, $bind), $query);
        return $value === false || $value === null ? null : (string) $value;
    }

    public function rows(array $query): array
    {
        return $this->run(static fn ($db, string $sql, array $bind) => $db->fetchAll($sql, $bind), $query);
    }

    public function each(array $query, callable $row): void
    {
        $this->run(static function ($db, string $sql, array $bind) use ($row): void {
            $statement = $db->query($sql, $bind);
            while (($values = $statement->fetch(\PDO::FETCH_ASSOC)) !== false) {
                $row($values);
            }
        }, $query);
    }

    /**
     * The newest hit the reader has (end of the primary key), then the first hit after it on the primary (one seek on the
     * primary key): measured on the instance's hits, a quiet website does not look behind for the time since its last
     * visit. A longer lag is checked against the website's own newest visit.
     */
    public function lagSeconds(int $now, int $idSite): int
    {
        if (!$this->limits->useReader || !Db::hasReaderConfigured()) {
            return 0;
        }
        $queries = new LogQueries([Common::class, 'prefixTable']);
        $newest = $this->rows($queries->newestHit())[0] ?? [];
        $next = $queries->hitAfter((int) ($newest['idlink_va'] ?? 0));
        $missing = Db::get()->fetchOne($next['sql'], $next['bind']);
        $lag = self::lag($now, $newest['server_time'] ?? null, is_string($missing) ? $missing : null);
        // up to the delay the windows do not shift, so a short lag needs no closer look
        if ($lag <= Windows::DELAY_SECONDS) {
            return $lag;
        }
        // the reader first: a visit that arrives in between makes the lag look longer, never shorter
        $visit = $queries->newestVisit($idSite);
        $onReader = $this->scalar($visit);
        $onPrimary = Db::get()->fetchOne($visit['sql'], $visit['bind']);
        return self::capByWebsite($now, $lag, is_string($onPrimary) ? $onPrimary : null, $onReader);
    }

    /**
     * Caps the lag by the website's newest visit on the reader: 0 when it is the newest on the primary too, else the
     * reader has everything up to that visit. Hits tracked with an earlier time (a log import, app offline batches,
     * queued tracking) can make the reader's newest hit and the first one it misses both days old; the website's newest
     * visit is not moved by them. The lag of the hits stays the limit for a quiet website, whose visit before the newest
     * one may be hours old.
     *
     * @param ?string $primaryNewest visit_last_action_time of the website's newest visit on the primary, null when none
     * @param ?string $readerNewest the same on the reader, null when none
     */
    public static function capByWebsite(int $now, int $lag, ?string $primaryNewest, ?string $readerNewest): int
    {
        if ($primaryNewest === null || $primaryNewest === '') {
            return 0; // no visits: nothing the reader could miss
        }
        if ($readerNewest === null || $readerNewest === '') {
            return $lag;
        }
        $complete = (int) strtotime($readerNewest . ' UTC');
        return (int) strtotime($primaryNewest . ' UTC') <= $complete ? 0 : max(0, min($lag, $now - $complete));
    }

    /**
     * Seconds the reader is behind: since the first hit it does not have yet was tracked, 0 when it has every hit. A
     * hit's time is when it was tracked, never later than when it was stored, so both the first missing hit and the
     * reader's newest hit give an upper bound of the lag; the later of the two is the closer one. Hits tracked with an
     * earlier time (imported logs, queued or offline hits) can still make the lag look longer while they replicate.
     *
     * @param ?string $readerNewest server_time of the newest hit on the reader ('Y-m-d H:i:s', UTC), null when none
     * @param ?string $firstMissing server_time of the primary's first hit after it, null when there is none
     */
    public static function lag(int $now, ?string $readerNewest, ?string $firstMissing): int
    {
        if ($firstMissing === null || $firstMissing === '') {
            return 0;
        }
        $complete = (int) strtotime($firstMissing . ' UTC');
        if ($readerNewest !== null && $readerNewest !== '') {
            $complete = max($complete, (int) strtotime($readerNewest . ' UTC'));
        }
        return max(0, $now - $complete);
    }

    private function run(callable $call, array $query)
    {
        $db = $this->db();
        $sql = StatementTimeLimit::apply(StatementTimeLimit::tag($query['sql']), $this->limits->statementSeconds, $this->serverVersion($db));
        try {
            return $call($db, $sql, $query['bind']);
        } catch (\Exception $e) {
            if (StatementTimeLimit::isTimeoutError($e, $db)) {
                throw new QueryTimeout('FeinwerkLiveDashboard: a log read hit the time limit of ' . $this->limits->statementSeconds . ' s', 0, $e);
            }
            throw $e;
        }
    }

    private function db()
    {
        if ($this->db === null) {
            $this->db = $this->limits->useReader ? Db::getReader() : Db::get();
        }
        return $this->db;
    }

    private function serverVersion($db): string
    {
        if ($this->serverVersion === null) {
            $this->serverVersion = (string) $db->getServerVersion();
        }
        return $this->serverVersion;
    }
}
