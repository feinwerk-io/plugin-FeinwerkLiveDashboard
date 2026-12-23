/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
import { PollerState } from './poller';
import {
  ByWindow, ListWindow, Row, SlowPayload, SnapshotAnswer, TodayPayload, Translate,
} from './types';

export type PageLabel = 'url' | 'title';
export const LIST_WINDOWS: ListWindow[] = ['3', '10', '30', '60', 'today'];

/** The value of a list window, or the fallback while that window has none yet. */
export function inWindow<T>(map: ByWindow<T> | undefined, window: ListWindow, fallback: T): T {
  const value = map?.[window];
  return value === undefined ? fallback : value;
}

/**
 * The minutes the bars show: the chosen window, but at least the last 30 minutes; with "today" the
 * last hour, the most there is.
 */
export function sparkMinutes(window: ListWindow): number {
  return window === 'today' ? 60 : Math.max(30, Number(window));
}

export function sparkFor(values: number[], window: ListWindow): number[] {
  return values.slice(Math.max(0, values.length - sparkMinutes(window)));
}

/**
 * The window the board shows for the viewer's choice: "today" only while the answer has its lists
 * (not on large websites, not while the database is busy), else the longest one in minutes. The
 * choice itself stays: it counts again on the next website that has them.
 */
export function windowShown(data: SnapshotAnswer | null, chosen: ListWindow): ListWindow {
  return chosen === 'today' && data && !data.payload.today?.lists ? '60' : chosen;
}

/** The lists of a window: those of the last minutes, or those since midnight. */
export function listsOf(data: SnapshotAnswer | null, window: ListWindow): SlowPayload {
  return (window === 'today' ? data?.payload.today?.lists : data?.payload.slow) || {};
}

export function pagesNow(data: SnapshotAnswer | null, label: PageLabel): Row[] {
  const pages = data?.payload.fast?.pagesNow;
  if (!pages) {
    return [];
  }
  return (label === 'title' ? pages.titles : pages.urls) || [];
}

export function topPages(
  data: SnapshotAnswer | null,
  label: PageLabel,
  window: ListWindow,
): Row[] {
  const lists = listsOf(data, window);
  return inWindow(label === 'title' ? lists.topTitles : lists.topPages, window, []);
}

export type Tier = 'fast' | 'slow' | 'today';

/**
 * Whether the board has no numbers of a tier: before the first answer, or while an answer leaves
 * the tier out (not computed yet, or today's counts belong to another day of the website). Its
 * panels show placeholders then, never false zeros.
 */
export function tierMissing(data: SnapshotAnswer | null, tier: Tier): boolean {
  const age = data?.ages[tier];
  return age === null || age === undefined;
}

/**
 * When the newest numbers of an answer were counted (Unix time): an answer can carry numbers that
 * are older than itself. 0 before the first answer.
 */
export function dataTime(data: SnapshotAnswer | null): number {
  return data ? data.generatedAt - (data.ages.fast ?? data.ages.slow ?? 0) : 0;
}

export interface BoardStatus {
  kind: 'loading' | 'live' | 'delayed' | 'stale' | 'offline';
  reduced: boolean;
}

/**
 * What the status line says: the connection first, then how fresh the data is, and whether detail
 * is reduced.
 */
export function boardStatus(state: PollerState): BoardStatus {
  // level 1 only samples from fewer rows, and what is estimated says so itself
  const reduced = (state.data?.level ?? 0) >= 2;
  if (state.error) {
    return { kind: 'offline', reduced };
  }
  if (!state.data) {
    return { kind: 'loading', reduced };
  }
  if (state.data.stale) {
    return { kind: 'stale', reduced };
  }
  return { kind: state.data.delayed ? 'delayed' : 'live', reduced };
}

export interface Bar {
  height: number;
  value: number;
  current: boolean;
}

/**
 * Sparkline bars in percent of the top of the scale (default: the busiest minute); the last one is
 * the running minute.
 */
export function bars(values: number[], top?: number): Bar[] {
  const max = top ?? Math.max(0, ...values);
  return values.map((value, i) => ({
    height: max > 0 ? Math.round((value / max) * 100) : 0,
    value,
    current: i === values.length - 1,
  }));
}

/**
 * Columns of the live log in the panel grid: at most 3, never more than the
 * grid has.
 */
export function logSpan(gridColumns: number): number {
  return Math.max(1, Math.min(3, gridColumns));
}

/**
 * The map's width in grid columns: one column stays free beside it for the countries list, and the
 * map takes at most 3 (its height is limited, a wider map only adds empty sides). Two columns are
 * the map's alone on the board's page; in the map widget (withList) the list stands beside it.
 */
export function mapSpan(gridColumns: number, withList = false): number {
  return gridColumns >= (withList ? 2 : 3)
    ? Math.min(3, gridColumns - 1)
    : Math.max(1, gridColumns);
}

/** The smallest panel width of the board's grid (board.less .fwld-grid: minmax(280px, 1fr)). */
export const GRID_MIN_COLUMN = 280;
/**
 * The same in the map widget (.fwld-board--map): map and countries still read well there, and half
 * a dashboard has room for both also in a window of 1280 px.
 */
export const MAP_WIDGET_MIN_COLUMN = 220;

/**
 * The columns of the board's grid from its width and gap, as repeat(auto-fit, ...) lays them out.
 * Not from the computed grid-template-columns: that also lists the implicit columns of a spanning
 * panel, so a span measured once kept itself alive (three columns at 390 px).
 */
export function gridColumnsFor(width: number, gap: number, minColumn = GRID_MIN_COLUMN): number {
  const w = Number.isFinite(width) ? width : 0;
  const g = Number.isFinite(gap) ? gap : 0;
  return Math.max(1, Math.floor((w + g) / (minColumn + g)));
}

/**
 * The narrowest card of a key number (120 px for the number, padding and frame), and the gap
 * between cards (board.less .fwld-kpis).
 */
export const KPI_CELL_MIN = 142;
export const KPI_GAP = 10;
/** the gap between two groups side by side */
export const KPI_GROUP_SPACE = 24;

export interface BandLayout {
  /** the groups side by side in one row */
  oneRow: boolean;
  /** the grid columns of each group */
  columns: number[];
}

/**
 * The visits of last week from which on a percentage says something; more where Matomo rounds every
 * count to tens.
 */
const COMPARABLE_VISITS = 20;
const COMPARABLE_ROUNDED_VISITS = 200;

/**
 * Today's visits against the same weekday last week up to the same time, in whole percent; null
 * without that number, or when so few visits came that a handful of them would make the percentage.
 */
export function weekChange(today: TodayPayload, rounded: boolean): number | null {
  const { visits, visitsLastWeek } = today;
  const least = rounded ? COMPARABLE_ROUNDED_VISITS : COMPARABLE_VISITS;
  const before = visitsLastWeek ?? 0;
  if (visits === undefined || before < least) {
    return null;
  }
  // + 0: a tiny loss rounds to 0, not to -0
  return Math.round((visits / before - 1) * 100) + 0;
}

/**
 * The key numbers from the width they have and the cards of each group: all groups in one row while
 * every card keeps its width, so the columns follow the cells (4 + 2, never 5 + 1). Else each group
 * takes a row of its own, all of them on the same columns so the cells line up: as many as the
 * largest group has where they fit, else two (a narrow widget), else one (most phones, a quarter
 * of a dashboard), so a value never runs out of its card. Unmeasured (0): one row.
 */
export function bandLayout(width: number, cells: number[]): BandLayout {
  const need = (n: number) => n * KPI_CELL_MIN + Math.max(0, n - 1) * KPI_GAP;
  const together = cells.reduce((sum, n) => sum + need(n), 0)
    + Math.max(0, cells.length - 1) * KPI_GROUP_SPACE;
  if (!(width > 0) || width >= together) {
    return { oneRow: true, columns: [...cells] };
  }
  const most = Math.max(1, ...cells);
  let shared = 1;
  if (width >= need(most)) {
    shared = most;
  } else if (width >= need(2)) {
    shared = Math.min(2, most);
  }
  return { oneRow: false, columns: cells.map(() => shared) };
}

/**
 * The Unix time of the minute each of `count` bars stands for; the last bar is the running minute.
 */
export function barMinutes(count: number, endUnix: number): number[] {
  const last = Math.floor(endUnix / 60) * 60;
  return Array.from({ length: count }, (_, i) => last - (count - 1 - i) * 60);
}

/** The top of the bar scale: the busiest minute rounded up to a readable number. */
export function scaleMax(max: number): number {
  if (max <= 10) {
    return Math.max(1, Math.ceil(max));
  }
  const power = 10 ** Math.floor(Math.log10(max));
  const step = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((s) => s * power >= max) || 10;
  return Math.round(step * power);
}

export interface Sections {
  pulse: boolean;
  log: boolean;
  pagesNow: boolean;
  topPages: boolean;
  channels: boolean;
  campaigns: boolean;
  campaignSources: boolean;
  countries: boolean;
  devices: boolean;
  goals: boolean;
  map: boolean;
  more: boolean;
  windowSwitch: boolean;
  fullscreen: boolean;
}

const NONE: Sections = {
  pulse: false,
  log: false,
  pagesNow: false,
  topPages: false,
  channels: false,
  campaigns: false,
  campaignSources: false,
  countries: false,
  devices: false,
  goals: false,
  map: false,
  more: false,
  windowSwitch: false,
  fullscreen: false,
};

/**
 * What a board variant shows: the page everything; the dashboard widgets a part each. Unknown
 * variants show everything.
 */
export function sectionsOf(variant: string): Sections {
  switch (variant) {
    case 'overview':
      return { ...NONE, pulse: true, windowSwitch: true };
    case 'pages':
      return {
        ...NONE, pagesNow: true, topPages: true, windowSwitch: true,
      };
    case 'sources':
      return {
        ...NONE,
        channels: true,
        campaigns: true,
        campaignSources: true,
        goals: true,
        windowSwitch: true,
      };
    case 'visits':
      return { ...NONE, log: true };
    case 'map':
      return {
        ...NONE, map: true, countries: true, windowSwitch: true,
      };
    default:
      return Object.fromEntries(Object.keys(NONE).map((key) => [key, true])) as unknown as Sections;
  }
}

/** The full live log table needs this width; a narrower panel gets the narrow layout. */
export const LOG_FULL_WIDTH = 760;

/** Narrow live log (phones, narrow dashboard columns); unmeasured (0) stays full. */
export function logNarrow(width: number): boolean {
  return width > 0 && width < LOG_FULL_WIDTH;
}

/** The narrow live log's columns for the time and the actions (.fwld-log--narrow in board.less). */
const LOG_FIXED_WIDTH = 80 + 56;
/** Country and source need this much; with less beside the icons the actions give way. */
const LOG_PLACE_WIDTH = 130;

export function logTiny(width: number, markWidth: number): boolean {
  return width > 0 && width - LOG_FIXED_WIDTH - markWidth < LOG_PLACE_WIDTH;
}

/** The narrow live log puts its icon places into two rows: the columns that takes. */
export function markColumns(places: number): number {
  return Math.ceil(Math.max(0, places) / 2);
}

/**
 * Whether the board sits in a widget (dashboard, Widgetize, the widget preview) rather than on its
 * own report page: Matomo wraps each widget outside report pages in an element of class "widget".
 */
export function inWidget(el: Element | null): boolean {
  return !!el && el.closest('.widget') !== null;
}

/** The feedback thumbs: only on the board's own page, never in a dashboard widget (kept quiet). */
export function feedbackShown(settings: unknown, inAWidget: boolean): boolean {
  return !!settings && !inAWidget;
}

/** The end of the minute bars: as the server counted them, else when the minutes were computed. */
export function sparkEnd(data: SnapshotAnswer | null): number {
  if (!data) {
    return 0;
  }
  if (typeof data.payload.slow?.end === 'number') {
    return data.payload.slow.end;
  }
  return data.generatedAt - (data.ages.slow ?? 0);
}

export function retryInSeconds(nextAt: number, now: number): number {
  return Math.max(0, Math.ceil((nextAt - now) / 1000));
}

export interface OptionStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

/**
 * A viewer option (localStorage key fwld.NAME); a missing, unknown or unreadable value gives the
 * fallback.
 */
export function readOption<T extends string>(
  storage: OptionStorage,
  name: string,
  allowed: T[],
  fallback: T,
): T {
  try {
    const value = storage.getItem(`fwld.${name}`);
    return allowed.find((candidate) => candidate === value) ?? fallback;
  } catch (e) {
    return fallback;
  }
}

export function writeOption(storage: OptionStorage, name: string, value: string): void {
  try {
    storage.setItem(`fwld.${name}`, value);
  } catch (e) {
    // private windows and blocked storage: the option lasts for this page only
  }
}

/** What techLine() reads of the fast and slow tiers. */
export interface TechSource {
  ms?: number;
  k?: number;
  kVisits?: number;
  kActions?: number;
}

/**
 * The small technical info under the status (switchable in the plugin settings): how long the last
 * calculations of the newest numbers and of the lists took, and whether the lists are estimated
 * from a sample (the largest factor: 1 of k rows read). '' before the first timed calculation.
 */
export function techLine(
  fast: TechSource,
  slow: TechSource,
  tr: (key: string, ...args: (string | number)[]) => string,
): string {
  if (fast.ms === undefined && slow.ms === undefined) {
    return '';
  }
  let times: string;
  if (fast.ms !== undefined && slow.ms !== undefined) {
    times = tr('TechTimes', fast.ms, slow.ms);
  } else {
    times = tr('TechTime', (fast.ms ?? slow.ms) as number);
  }
  const k = Math.max(1, fast.k || 1, slow.kVisits || 1, slow.kActions || 1);
  return `${times} · ${k > 1 ? tr('TechSample', k) : tr('TechSampleNone')}`;
}

/**
 * Why the latest visits are missing, for the widget that shows nothing else; '' while they are
 * there, before the first answer, or for a reason not known here.
 */
export function logHiddenText(data: SnapshotAnswer | null, tr: Translate): string {
  switch (data?.latestVisitsHiddenReason) {
    case 'visitsLogOff':
      return tr('LogHiddenVisitsLog');
    case 'dataRounding':
      return tr('LogHiddenRounding');
    default:
      return '';
  }
}

/**
 * With a segment chosen in Matomo's selector: the board shows all visits anyway (live views with
 * segments are Pro), and admins with promotions on read where they come from. '' without a
 * segment.
 */
export function segmentNote(segment: string | undefined, proHint: boolean, tr: Translate): string {
  if (!segment) {
    return '';
  }
  return proHint ? `${tr('SegmentIgnored')} ${tr('SegmentPro')}` : tr('SegmentIgnored');
}
