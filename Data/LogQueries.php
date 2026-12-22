<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkLiveDashboard\Data;

/**
 * The SQL of every log read. Each one is a range on an existing index: log_visit and log_conversion on
 * (idsite, visit_last_action_time) and (idsite, server_time), log_link_visit_action on (idsite, server_time) and, for the
 * reader lag, its newest rows by primary key, log_action by primary key. Columns are named (no SELECT *, no IP, visitor ID, user ID or order ID), times are bound (no NOW()),
 * and above a row cap every k-th row is read by primary key modulo, which the secondary index carries.
 *
 * @phpstan-type Query array{sql: string, bind: array}
 */
final class LogQueries
{
    private const VISIT_COLUMNS = 'idvisit, visit_last_action_time, visit_first_action_time, visit_exit_idaction_url, visit_exit_idaction_name,'
        . ' referer_type, referer_name, location_country, config_device_type';
    private const CITY_COLUMNS = ', location_region, location_city, ROUND(location_latitude, 2) AS lat, ROUND(location_longitude, 2) AS lon';
    private const ACTION_COLUMNS = 'idlink_va, server_time, idaction_url, idaction_name, idaction_event_category, idaction_event_action';

    /** @var callable fn(string $table): string */
    private $prefixTable;

    public function __construct(callable $prefixTable)
    {
        $this->prefixTable = $prefixTable;
    }

    public function countVisits(int $idSite, string $from, string $to): array
    {
        return $this->visitRange('SELECT COUNT(*) AS n', $idSite, $from, $to);
    }

    /** Whether the website has a visit before a time: the first entry of the index range (idsite, visit_last_action_time). */
    public function visitBefore(int $idSite, string $time): array
    {
        return [
            'sql' => 'SELECT 1 FROM ' . $this->table('log_visit') . ' WHERE idsite = ? AND visit_last_action_time < ? LIMIT 1',
            'bind' => [$idSite, $time],
        ];
    }

    /**
     * The visits of a range of last action times that had begun at a time before it. No index holds the first action
     * time, so this reads the rows of the range: about every k-th (the ids are in the index, the others are not read).
     */
    public function countVisitsUnderWay(int $idSite, string $from, string $to, string $begunBy, int $k): array
    {
        $query = $this->visitRange('SELECT COUNT(*) AS n', $idSite, $from, $to);
        $query['sql'] .= ' AND visit_first_action_time <= ?';
        $query['bind'][] = $begunBy;
        return self::sampled($query, 'idvisit', $k);
    }

    /**
     * The visits of a read (column n) and of each list window inside it (column "w" and the window name, for example
     * w3), in one statement. It uses only the columns of the index (idsite, visit_last_action_time), so it reads the
     * index range alone, no row, and the counts are exact however many rows the lists sample. A visit counts in every
     * window that holds its last action time.
     *
     * @param array<string|int, string> $windows window name (minutes) => first time it holds
     */
    public function countVisitWindows(int $idSite, string $from, string $to, array $windows): array
    {
        $select = 'SELECT COUNT(*) AS n';
        $bind = [];
        foreach ($windows as $name => $start) {
            $select .= ', SUM(CASE WHEN visit_last_action_time >= ? THEN 1 ELSE 0 END) AS w' . (int) $name;
            $bind[] = (string) $start;
        }
        $query = $this->visitRange($select, $idSite, $from, $to);
        return ['sql' => $query['sql'], 'bind' => array_merge($bind, $query['bind'])];
    }

    /**
     * @param bool $campaignSource also log_visit.campaign_source, a column of the plugin MarketingCampaignsReporting:
     *                             only when that plugin is active
     */
    public function visitRows(int $idSite, string $from, string $to, int $k, bool $cities, bool $campaignSource = false): array
    {
        $columns = self::VISIT_COLUMNS . ($cities ? self::CITY_COLUMNS : '') . ($campaignSource ? ', campaign_source' : '');
        $query = $this->visitRange('SELECT ' . $columns, $idSite, $from, $to);
        return self::sampled($query, 'idvisit', $k);
    }

    public function countActions(int $idSite, string $from, string $to): array
    {
        return $this->actionRange('SELECT COUNT(*) AS n', $idSite, $from, $to);
    }

    /** How many hits the range has, counted up to $max + 1: the read stops there, whatever the size of the range. */
    public function countActionsUpTo(int $idSite, string $from, string $to, int $max): array
    {
        $query = $this->actionRange('SELECT 1', $idSite, $from, $to);
        $query['sql'] = 'SELECT COUNT(*) AS n FROM (' . $query['sql'] . ' LIMIT ' . ($max + 1) . ') AS capped';
        return $query;
    }

    public function actionRows(int $idSite, string $from, string $to, int $k): array
    {
        return self::sampled($this->actionRange('SELECT ' . self::ACTION_COLUMNS, $idSite, $from, $to), 'idlink_va', $k);
    }

    /**
     * Conversions of goals and ecommerce orders counted in the database per goal and list window (abandoned carts,
     * idgoal -1, are no conversions): at most goals x windows rows, however many conversions an hour has.
     *
     * @param array<string|int, string> $windows window name => first time it holds; each conversion goes into the
     *                                           smallest window that holds it
     */
    public function conversionGroups(int $idSite, string $from, string $to, array $windows): array
    {
        arsort($windows, SORT_STRING); // latest start = smallest window first
        $names = array_map('intval', array_keys($windows));
        $starts = array_values($windows);
        $case = 'CASE';
        $bind = [];
        foreach (array_slice($names, 0, -1) as $i => $name) {
            $case .= " WHEN server_time >= ? THEN '" . $name . "'";
            $bind[] = (string) $starts[$i];
        }
        $case .= " ELSE '" . end($names) . "' END AS w";
        $query = $this->conversionRange(
            'SELECT idgoal, ' . $case . ', COUNT(*) AS conversions, COALESCE(SUM(revenue), 0) AS revenue',
            $idSite,
            $from,
            $to
        );
        return ['sql' => $query['sql'] . ' GROUP BY idgoal, w', 'bind' => array_merge($bind, $query['bind'])];
    }

    /** Conversions and revenue per goal of one range (idgoal 0: ecommerce orders). */
    public function conversionsByGoal(int $idSite, string $from, string $to): array
    {
        $query = $this->conversionRange(
            'SELECT idgoal, COUNT(*) AS conversions, COALESCE(SUM(revenue), 0) AS revenue', $idSite, $from, $to
        );
        $query['sql'] .= ' GROUP BY idgoal';
        return $query;
    }

    public function conversionTotals(int $idSite, string $from, string $to): array
    {
        return $this->conversionRange('SELECT COUNT(*) AS conversions, COALESCE(SUM(revenue), 0) AS revenue', $idSite, $from, $to);
    }

    /**
     * The newest visits for the live log: the end of the index range (idsite, visit_last_action_time), at most $limit
     * rows. No identifier (IP, visitor ID, user ID, config ID) and no city of a single visit.
     */
    public function newestVisits(int $idSite, string $from, string $to, int $limit): array
    {
        $query = $this->visitRange(
            'SELECT idvisit, visit_last_action_time, visit_first_action_time, visit_total_actions, visitor_returning,'
            . ' referer_type, referer_name, location_country, config_device_type, visit_exit_idaction_url,'
            . ' visit_exit_idaction_name, visit_goal_converted, visit_goal_buyer',
            $idSite,
            $from,
            $to
        );
        $query['sql'] .= ' ORDER BY visit_last_action_time DESC LIMIT ' . max(1, $limit);
        return $query;
    }

    /** The newest hit of the instance: the end of the primary key of log_link_visit_action, one row. */
    public function newestHit(): array
    {
        return [
            'sql' => 'SELECT idlink_va, server_time FROM ' . $this->table('log_link_visit_action') . ' ORDER BY idlink_va DESC LIMIT 1',
            'bind' => [],
        ];
    }

    /** The newest activity of a website: one entry of the index (idsite, visit_last_action_time). */
    public function newestVisit(int $idSite): array
    {
        return ['sql' => 'SELECT MAX(visit_last_action_time) AS newest FROM ' . $this->table('log_visit') . ' WHERE idsite = ?', 'bind' => [$idSite]];
    }

    /** The first hit after an id: one seek on the primary key of log_link_visit_action. */
    public function hitAfter(int $idLinkVa): array
    {
        return [
            'sql' => 'SELECT server_time FROM ' . $this->table('log_link_visit_action') . ' WHERE idlink_va > ? ORDER BY idlink_va ASC LIMIT 1',
            'bind' => [$idLinkVa],
        ];
    }

    /** @return array|null null when there is no positive id to look up */
    public function actionTypes(array $ids): ?array
    {
        return $this->actionLookup('idaction, type', $ids);
    }

    /** @return array|null null when there is no positive id to look up */
    public function actionNames(array $ids): ?array
    {
        return $this->actionLookup('idaction, name', $ids);
    }

    private function visitRange(string $select, int $idSite, string $from, string $to): array
    {
        return [
            'sql' => $select . ' FROM ' . $this->table('log_visit')
                . ' WHERE idsite = ? AND visit_last_action_time >= ? AND visit_last_action_time <= ?',
            'bind' => [$idSite, $from, $to],
        ];
    }

    private function actionRange(string $select, int $idSite, string $from, string $to): array
    {
        return [
            'sql' => $select . ' FROM ' . $this->table('log_link_visit_action') . ' WHERE idsite = ? AND server_time >= ? AND server_time <= ?',
            'bind' => [$idSite, $from, $to],
        ];
    }

    private function conversionRange(string $select, int $idSite, string $from, string $to): array
    {
        return [
            'sql' => $select . ' FROM ' . $this->table('log_conversion')
                . ' WHERE idsite = ? AND server_time >= ? AND server_time <= ? AND idgoal >= 0',
            'bind' => [$idSite, $from, $to],
        ];
    }

    private function actionLookup(string $columns, array $ids): ?array
    {
        $ids = array_values(array_unique(array_filter(array_map('intval', $ids), static fn (int $id): bool => $id > 0)));
        if ($ids === []) {
            return null;
        }
        sort($ids);
        return [
            'sql' => 'SELECT ' . $columns . ' FROM ' . $this->table('log_action') . ' WHERE idaction IN (' . implode(', ', $ids) . ')',
            'bind' => [],
        ];
    }

    /**
     * About every k-th row by primary key: multiplied by the golden ratio (in 32 bits) the ids spread evenly over the
     * whole range, so the share holds whatever steps they take. A plain "id % k = 0" finds no row, or every row, where a
     * database cluster hands out ids in steps (auto_increment_increment above 1). k is an integer, so the limit is
     * written into the SQL (readable in EXPLAIN).
     */
    private static function sampled(array $query, string $primaryKey, int $k): array
    {
        if ($k > 1) {
            $query['sql'] .= ' AND ((' . $primaryKey . ' & 4294967295) * 2654435761 & 4294967295) < ' . intdiv(4294967296, $k);
        }
        return $query;
    }

    private function table(string $name): string
    {
        return ($this->prefixTable)($name);
    }
}
