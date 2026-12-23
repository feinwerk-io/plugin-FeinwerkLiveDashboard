<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  Visitors › Live Dashboard: the shared live snapshot of a website
  (FeinwerkLiveDashboard.getSnapshot) as a board. Every label comes as plain text from the API and
  is rendered as text.
-->
<template>
  <div
    class="fwld-board"
    :class="{
      'fwld-board--fullscreen': fullscreen,
      'fwld-board--part': variant !== 'full',
      'fwld-board--map': variant === 'map',
      'fwld-board--in-widget': inWidget,
      'fwld-board--slim': slim,
      'fwld-board--tight': boardWidth > 0 && boardWidth < 300,
    }"
  >
    <header class="fwld-board__bar">
      <h2 v-if="fullscreen" class="fwld-board__site">{{ siteName }}</h2>
      <div class="fwld-board__state">
        <p class="fwld-status" :class="`fwld-status--${status.kind}`">
          <span class="fwld-status__dot" aria-hidden="true" />
          <!-- in a widget the bare time for the eye, the whole status for screen readers -->
          <span
            class="fwld-status__text"
            :title="shortStatus ? statusText : undefined"
            :aria-hidden="shortStatus ? 'true' : undefined"
          >{{ shownStatus }}</span>
          <span v-if="shortStatus" class="fwld-visually-hidden">{{ statusText }}</span>
          <!-- screen readers hear the status when it changes, not every new time or second
               of the countdown -->
          <span class="fwld-visually-hidden" role="status">{{ announced }}</span>
          <button
            v-if="status.kind === 'offline'"
            type="button"
            class="fwld-status__retry"
            @click="retry"
          >{{ tr('Retry') }}</button>
        </p>
        <!-- small, in its own line under the status, only on the board's own page; a div:
             Matomo's rules for paragraphs in #content would set its size and spacing -->
        <div v-if="techText" class="fwld-status__tech" :title="tr('TechHelp')">{{ techText }}</div>
        <div v-if="segmentText" class="fwld-status__segment">{{ segmentText }}</div>
      </div>
      <p v-if="status.reduced" class="fwld-board__notice">{{ tr('ReducedDetail') }}</p>
      <!-- one group, so the icon stays in the corner beside the time window when the row wraps -->
      <div class="fwld-board__tools">
        <!-- in a widget without its visible label, so the header is one row; it keeps its name -->
        <div v-if="show.windowSwitch" class="fwld-board__window">
          <span v-if="!inWidget" class="fwld-board__window-label">{{ tr('ListWindow') }}</span>
          <SegmentedSwitch
            :model-value="shownWindow"
            :options="windowOptions"
            :label="tr('ListWindow')"
            @update:model-value="listWindow = $event"
          />
        </div>
        <!-- a small icon in the corner, not spelled out, so it stays inconspicuous;
             its name as the tooltip -->
        <button
          v-if="canFullscreen && show.fullscreen"
          type="button"
          class="fwld-board__fullscreen"
          :aria-pressed="fullscreen ? 'true' : 'false'"
          :aria-label="fullscreen ? tr('ExitFullScreen') : tr('FullScreen')"
          :title="fullscreen ? tr('ExitFullScreen') : tr('FullScreen')"
          @click="toggleFullscreen"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path v-if="fullscreen" d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
            <path v-else d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
          </svg>
        </button>
      </div>
    </header>

    <!-- divs: Matomo's rules for paragraphs in #content would take the spacing of both notes -->
    <div v-if="status.kind === 'stale'" class="fwld-board__warning">{{ tr('Stale') }}</div>
    <!-- one sentence instead of a dozen empty panels; the tracking code may be missing -->
    <div v-if="quiet" class="fwld-board__quiet">
      {{ tr('QuietBoard', 60) }}
      <a v-if="trackingCodeUrl" :href="trackingCodeUrl">{{ tr('QuietBoardCheck') }}</a>
    </div>

    <PulseStrip
      v-if="show.pulse"
      :active-now="fast.activeNow || 0"
      :active-label="tr('ActiveNow')"
      :active-help="tr('ActiveNowHelp', activeMinutes)"
      :bars="sparkBars"
      :bar-titles="sparkTitles"
      :scale-top="number(sparkTop)"
      :time-labels="sparkTimeLabels"
      :spark-label="tr('VisitsPerMinute', sparkMinutes)"
      :spark-summary="sparkSummary"
      :groups="kpiGroups"
      :band-width="bandWidth"
      :estimated-text="tr('EstimatedSample')"
      :loading="waitingFast"
      :minutes="sparkBarMinutes"
      :markable="markable"
      :marked="mark ? mark.minute : 0"
      :mark-text="markText"
      :mark-hint="tr('MarkHint')"
      :mark-set="inWidget ? '' : tr('MarkSet')"
      :mark-remove="tr('MarkRemove')"
      @mark="onMark"
    />

    <div ref="grid" class="fwld-grid">
      <!-- the visits widget shows nothing else: there it says why the latest visits are missing -->
      <LiveLog
        v-if="show.log && (fast.newestVisits || logHidden || waitingFast)"
        :style="{ gridColumn: variant === 'visits' ? '1 / -1' : `span ${logColumns}` }"
        :title="tr('LiveLog')"
        :rows="fast.newestVisits ? logRows : []"
        :heads="logHeads"
        :icons="state.data?.logIcons || []"
        :empty-text="logHidden || tr('LogEmpty')"
        :loading="waitingFast"
      />
      <LiveMap
        v-if="show.map && worldMap"
        :style="{ gridColumn: `span ${mapColumns}` }"
        :title="tr('Map')"
        :window-label="windowLabel"
        :url="worldMap"
        :country="mapCountry"
        :countries="mapCountries"
        :regions="mapRegions"
        :cities="mapCities"
        :texts="mapTexts"
        :estimated="(lists.kVisits || 1) > 1"
        :reduced="lists.places === false ? tr('ReducedDetail') : ''"
        :revision="listsRevision"
        :visits="mapVisits"
        @select="openCountry"
        @missing="onMapMissing"
      />
      <TopList
        v-if="show.countries"
        :title="tr('Countries')"
        :window-label="windowLabel"
        :rows="list(lists.countries)"
        :list-key="`countries:${shownWindow}`"
        :revision="listsRevision"
        :estimated="(lists.kVisits || 1) > 1"
        :empty-text="tr('Empty')"
        :loading="waitingLists"
        :selectable="show.map && worldMap !== ''"
        :selectable-ids="mapCountryIds"
        :selected-id="mapCountry"
        @select="openCountry"
      />
      <TopList
        v-if="show.pagesNow"
        :title="tr('PagesNow')"
        :rows="pagesNowRows"
        :paths="pageLabel === 'url'"
        :list-key="`pagesNow:${pageLabel}`"
        :revision="revision('fast')"
        :estimated="(fast.k || 1) > 1"
        :empty-text="fast.pagesNow ? tr('EmptyNow') : tr('ReducedDetail')"
        :loading="waitingFast"
      >
        <template #controls>
          <SegmentedSwitch
            v-model="pageLabel"
            :options="pageLabelOptions"
            :label="tr('PageLabel')"
          />
        </template>
      </TopList>
      <TopList
        v-if="show.topPages"
        :title="tr('TopPages')"
        :window-label="windowLabel"
        :rows="topPageRows"
        :paths="pageLabel === 'url'"
        :list-key="`topPages:${pageLabel}:${shownWindow}`"
        :revision="listsRevision"
        :estimated="(lists.kActions || 1) > 1"
        :empty-text="tr('Empty')"
        :loading="waitingActions"
      />
      <TopList
        v-if="show.channels"
        :title="tr('Channels')"
        :window-label="windowLabel"
        :rows="channelRows"
        :list-key="`channels:${shownWindow}`"
        :revision="listsRevision"
        :estimated="(lists.kVisits || 1) > 1"
        :empty-text="tr('Empty')"
        :loading="waitingLists"
      />
      <TopList
        v-if="show.campaigns"
        :title="tr('Campaigns')"
        :window-label="windowLabel"
        :rows="campaignRows"
        :list-key="`campaigns:${shownWindow}`"
        :revision="listsRevision"
        :estimated="(lists.kVisits || 1) > 1"
        :empty-text="tr('EmptyCampaigns')"
        :loading="waitingLists"
      />
      <TopList
        v-if="show.campaignSources && lists.campaignSources"
        :title="tr('CampaignSources')"
        :window-label="windowLabel"
        :rows="list(lists.campaignSources)"
        :list-key="`campaignSources:${shownWindow}`"
        :revision="listsRevision"
        :estimated="(lists.kVisits || 1) > 1"
        :empty-text="tr('EmptyCampaigns')"
        :loading="waitingLists"
      />
      <TopList
        v-if="show.devices"
        :title="tr('Devices')"
        :window-label="windowLabel"
        :rows="list(lists.devices)"
        :list-key="`devices:${shownWindow}`"
        :revision="listsRevision"
        :estimated="(lists.kVisits || 1) > 1"
        :empty-text="tr('Empty')"
        :loading="waitingLists"
      />
      <GoalsPanel
        v-if="show.goals"
        :title="tr('Goals')"
        :window-label="windowLabel"
        :rows="goalRows"
        :empty-text="tr('EmptyGoals')"
        :loading="waitingLists || !lists.goals"
      />
      <TopList
        v-if="show.more"
        :title="tr('MoreActions')"
        :window-label="windowLabel"
        :rows="moreRows"
        :paths="moreTab === 'downloads'"
        :list-key="`more:${moreTab}:${shownWindow}`"
        :revision="listsRevision"
        :estimated="(lists.kActions || 1) > 1"
        :empty-text="tr('Empty')"
        :loading="waitingActions"
      >
        <template #controls>
          <SegmentedSwitch
            v-model="moreTab"
            :options="moreOptions"
            :label="tr('MoreActions')"
            wrap
          />
        </template>
      </TopList>
    </div>

    <FeedbackBar
      v-if="feedbackShown(feedback, inWidget)"
      class="fwld-board__feedback"
      :id-site="Number(idSite)"
      topic="board"
      :question="tr('FeedbackQuestion_board')"
      :feedback="feedback || undefined"
    />
  </div>
</template>

<script lang="ts">
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
import { defineComponent, PropType } from 'vue';
import { Matomo, MatomoUrl, translate } from 'CoreHome';
import {
  Bar, bars, boardStatus, BoardStatus, dataTime, inWindow, LIST_WINDOWS, PageLabel, pagesNow,
  readOption,
  retryInSeconds, sparkFor, sparkMinutes, listsOf, windowShown, topPages,
  writeOption, logSpan, gridColumnsFor, GRID_MIN_COLUMN, MAP_WIDGET_MIN_COLUMN, barMinutes,
  scaleMax, Sections, sectionsOf, inWidget, mapSpan, feedbackShown, sparkEnd, techLine,
  logHiddenText, segmentNote, tierMissing, weekChange,
} from './board';
import {
  ageText, durationText, formatChange, formatMoney, formatNumber, pageLanguage, pathLabel,
  timeOfDay, visitTime, weekdayName,
} from './format';
import { sharedOptions, viewerStorage } from './liveOptions';
import { sharedPoller } from './livePoller';
import { PollerState } from './poller';
import {
  inReportingPage, linked, reportHref, ReportPages,
} from './reportLinks';
import {
  ByWindow, City, FastPayload, GoalRow, ListWindow, Row, SlowPayload, TodayPayload,
} from './types';
import {
  createMark, MarkResult, markResult, sharedMark, StartMark,
} from './startMark';
import FeedbackBar, { FeedbackSettings } from './FeedbackBar.vue';
import GoalsPanel, { GoalLine } from './GoalsPanel.vue';
import LiveMap, {
  MapCityRow, MapCountryRow, MapRegionRow, MapTexts,
} from './LiveMap.vue';
import { iso3 } from './geo';
import LiveLog, { LogRow } from './LiveLog.vue';
import PulseStrip, { Kpi, KpiChange, KpiGroup } from './PulseStrip.vue';
import SegmentedSwitch from './SegmentedSwitch.vue';
import TopList from './TopList.vue';

type MoreTab = 'events' | 'downloads' | 'outlinks' | 'search';

interface BoardData {
  state: PollerState;
  /** the country open on the map; '' for the world map */
  mapCountry: string;
  /** the viewer chose it (until then the map follows the country with the most visits) */
  mapChosen: boolean;
  pageLabel: PageLabel;
  listWindow: ListWindow;
  moreTab: MoreTab;
  now: number;
  fullscreen: boolean;
  inWidget: boolean;
  unsubscribe: (() => void) | null;
  /** ends this board's part in the page's shared time window and URL or title choice */
  unsubscribeOptions: (() => void) | null;
  /** the minute the viewer marked in the chart, shared by the boards of this website */
  startMark: StartMark | null;
  unsubscribeMark: (() => void) | null;
  ticker: number | null;
  /** the board's element was on the page once (a board may be built before it is inserted) */
  attached: boolean;
  /** the status line for screen readers, taken when the status changes */
  announced: string;
  logColumns: number;
  mapColumns: number;
  /** the width of the panels (px), 0 until measured */
  boardWidth: number;
  /** the width of the key numbers band (px), 0 until measured */
  bandWidth: number;
  resizeObserver: ResizeObserver | null;
}

function plainTranslate(key: string, ...values: Array<string | number>): string {
  return translate(key, ...values.map(String));
}

export default defineComponent({
  components: {
    FeedbackBar, GoalsPanel, LiveLog, LiveMap, PulseStrip, SegmentedSwitch, TopList,
  },
  props: {
    idSite: { type: [Number, String], required: true },
    siteName: { type: String, default: '' },
    currencySymbol: { type: String, default: '' },
    activeMinutes: { type: [Number, String], default: 3 },
    /** full (the page) or a dashboard widget's part: overview, pages, sources, visits */
    variant: { type: String, default: 'full' },
    /** admins and super users with promotions on (Widgets/GetLiveBoard::proHint()) */
    proHint: { type: [Boolean, String], default: false },
    /** a city is on the map from this many visits in the time window (city_min_visits) */
    cityMinVisits: { type: [Number, String], default: 3 },
    /** Matomo's world map (URL relative to Matomo), '' when the file is missing */
    worldMap: { type: String, default: '' },
    /** Matomo's report pages the rows link to (Widgets/GetLiveBoard: Format/ReportPages) */
    reportPages: { type: Object as PropType<ReportPages>, default: () => ({}) },
    /** the feedback thumbs (only on the board's own page): enabled, supportUrl, version */
    feedback: { type: Object as PropType<FeedbackSettings | null>, default: null },
    /** the small technical info after the status (plugin setting, on by default) */
    techInfo: { type: [Boolean, String], default: false },
    /**
     * the website's time zone as Matomo stores it: a zone name or a manual offset such as
     * "UTC+5.5"; '' for the browser's
     */
    timeZone: { type: String, default: '' },
    /** where admins of the website find its tracking code, '' for other viewers */
    trackingCodeUrl: { type: String, default: '' },
  },
  provide() {
    // what screen readers hear in a panel that waits (Placeholder)
    return { loadingText: translate('FeinwerkLiveDashboard_Loading') };
  },
  data(): BoardData {
    return {
      state: {
        data: null, error: false, loading: true, nextAt: 0,
      },
      pageLabel: sharedOptions().get().pageLabel,
      mapCountry: '',
      mapChosen: false,
      listWindow: sharedOptions().get().listWindow,
      moreTab: readOption(
        viewerStorage(),
        'moreTab',
        ['events', 'downloads', 'outlinks', 'search'],
        'events',
      ),
      now: Date.now(),
      fullscreen: false,
      inWidget: false,
      unsubscribe: null,
      unsubscribeOptions: null,
      startMark: sharedMark(viewerStorage(), this.idSite).get(),
      unsubscribeMark: null,
      ticker: null,
      attached: false,
      announced: '',
      logColumns: 3,
      mapColumns: 3,
      boardWidth: 0,
      bandWidth: 0,
      resizeObserver: null,
    };
  },
  mounted() {
    // the date does not matter for live data: hide the period selector like Matomo's own real-time
    // pages, but not on a dashboard, where the other widgets need it
    this.inWidget = inWidget(this.$el as HTMLElement);
    if (!this.inWidget) {
      Matomo.postEvent('hidePeriodSelector');
    }
    this.unsubscribe = sharedPoller(Number(this.idSite), 0).subscribe((state) => {
      this.state = state;
      this.checkAttached();
    });
    // the time window and URL or title are one choice for every live board and widget of the page
    this.unsubscribeOptions = sharedOptions().subscribe((options) => {
      this.listWindow = options.listWindow;
      this.pageLabel = options.pageLabel;
    });
    this.unsubscribeMark = sharedMark(viewerStorage(), this.idSite).subscribe((mark) => {
      this.startMark = mark;
    });
    this.ticker = window.setInterval(() => {
      this.now = Date.now();
      this.checkAttached();
    }, 1000);
    document.addEventListener('fullscreenchange', this.onFullscreenChange);
    this.measureGrid();
    if (typeof ResizeObserver === 'function') {
      this.resizeObserver = new ResizeObserver(() => this.measureGrid());
      this.resizeObserver.observe(this.$refs.grid as HTMLElement);
      const band = this.band();
      if (band) {
        this.resizeObserver.observe(band);
      }
    }
  },
  beforeUnmount() {
    this.teardown();
  },
  watch: {
    'status.kind': {
      immediate: true,
      handler() {
        this.announced = this.statusText;
      },
    },
    /** the map opens on the country with the most visits, once there are visits */
    topCountry(code: string) {
      if (!this.mapChosen && this.mapCountry === '' && code !== '') {
        this.mapCountry = code;
      }
    },
    pageLabel(value: PageLabel) {
      sharedOptions().set('pageLabel', value);
    },
    listWindow(value: ListWindow) {
      sharedOptions().set('listWindow', value);
    },
    moreTab(value: string) {
      writeOption(viewerStorage(), 'moreTab', value);
    },
  },
  computed: {
    show(): Sections {
      return sectionsOf(this.variant);
    },
    language(): string {
      return pageLanguage();
    },
    fast(): FastPayload {
      return this.state.data?.payload.fast || {};
    },
    /** the window shown: the viewer's choice where the answer has its lists */
    shownWindow(): ListWindow {
      return windowShown(this.state.data, this.listWindow);
    },
    /** the lists of the window shown; the key numbers and bars of minutes are always in "slow" */
    lists(): SlowPayload {
      return listsOf(this.state.data, this.shownWindow);
    },
    waitingLists(): boolean {
      return this.shownWindow === 'today' ? !this.state.data : this.waitingSlow;
    },
    /** pages and events are read after the visits: a calculation can end before them */
    waitingActions(): boolean {
      return this.waitingLists || !this.lists.topPages;
    },
    /** when the lists were counted: a list compares with its last computation */
    listsRevision(): string {
      return this.shownWindow === 'today' ? String(this.lists.end || '') : this.revision('slow');
    },
    slow(): SlowPayload {
      return this.state.data?.payload.slow || {};
    },
    today(): TodayPayload {
      return this.state.data?.payload.today || {};
    },
    status(): BoardStatus {
      return boardStatus(this.state);
    },
    segmentText(): string {
      const segment = MatomoUrl.parsed.value.segment as string | undefined;
      return segmentNote(segment, !!this.proHint && this.proHint !== '0', this.tr);
    },
    /** the calculation note: only on the board's own page, never in a widget */
    techText(): string {
      if (!this.techInfo || this.techInfo === '0' || this.inWidget
        || this.status.kind === 'loading' || !this.state.data) {
        return '';
      }
      return techLine(this.fast, this.slow, this.tr);
    },
    statusText(): string {
      const { data } = this.state;
      switch (this.status.kind) {
        case 'loading':
          return this.tr('Loading');
        case 'offline':
          // while the retry runs there is no next try time to count down
          if (this.state.loading) {
            return data ? this.tr('OfflineRetry', this.clock(dataTime(data))) : this.tr('Loading');
          }
          return data
            ? this.tr(
              'OfflineNumbers',
              this.clock(dataTime(data)),
              retryInSeconds(this.state.nextAt, this.now),
            )
            : this.tr('Offline', retryInSeconds(this.state.nextAt, this.now));
        case 'delayed':
        case 'stale':
          return this.tr(
            'Delayed',
            ageText(Math.max(data?.lag ?? 0, data?.overdue ?? 0), plainTranslate),
          );
        default:
          return this.tr('Updated', this.clock(dataTime(data)));
      }
    },
    /**
     * The status as shown: in a widget the live state is only its time beside the green dot, so
     * the header stays one row; every other state in words. The whole sentence is the tooltip, and
     * screen readers hear it from a visually hidden copy beside it.
     */
    shownStatus(): string {
      return this.shortStatus ? this.clock(dataTime(this.state.data)) : this.statusText;
    },
    /** the status line shows only the time (a live widget) */
    shortStatus(): boolean {
      return this.inWidget && this.status.kind === 'live';
    },
    canFullscreen(): boolean {
      return typeof document !== 'undefined' && !!document.fullscreenEnabled;
    },
    /** phones and narrow dashboard columns */
    slim(): boolean {
      return this.boardWidth > 0 && this.boardWidth < 480;
    },
    windowLabel(): string {
      if (this.shownWindow !== 'today') {
        return this.tr('WindowMinutes', this.shownWindow);
      }
      // read every 5 minutes: say from when they are, like the key numbers of today
      const { data } = this.state;
      const end = this.lists.end || 0;
      return data && end > 0 && data.generatedAt - end > 60
        ? `${this.tr('Today')}, ${this.tr('AsOf', this.clock(end).substring(0, 5))}`
        : this.tr('Today');
    },
    sparkValues(): number[] {
      return sparkFor(this.slow.visitSparkline || [], this.shownWindow);
    },
    sparkTop(): number {
      return scaleMax(Math.max(0, ...this.sparkValues));
    },
    /** the Unix time each bar's minute starts */
    sparkBarMinutes(): number[] {
      return barMinutes(this.sparkValues.length, sparkEnd(this.state.data));
    },
    /** the minutes are projected from a sample of the visits */
    barsEstimated(): boolean {
      return (this.slow.kVisits || 1) > 1;
    },
    /** no start mark while Matomo rounds the numbers: rounded minutes add up to a wrong sum */
    markable(): boolean {
      return this.sparkValues.length > 0 && !this.state.data?.rounded;
    },
    mark(): MarkResult | null {
      return this.startMark && this.markable
        ? markResult(this.startMark, this.slow.visitSparkline || [], sparkEnd(this.state.data))
        : null;
    },
    markText(): string {
      if (!this.mark || !this.startMark) {
        return '';
      }
      const { minute, since, before } = this.mark;
      const time = this.clock(minute).substring(0, 5);
      const now = since === null ? '…' : this.barNumber(since);
      return before === null
        ? this.tr('MarkSinceOnly', time, now)
        : this.tr('MarkSince', time, now, this.barNumber(before, this.startMark.estimated));
    },
    sparkTitles(): string[] {
      const minutes = this.sparkBarMinutes;
      return this.sparkValues.map((value, i) => this.tr(
        i === minutes.length - 1 ? 'BarTitleRunning' : 'BarTitle',
        this.clock(minutes[i]).substring(0, 5),
        this.barNumber(value),
      ));
    },
    sparkTimeLabels(): string[] {
      const minutes = this.sparkMinutes;
      return [
        this.tr('MinutesAgo', minutes),
        this.tr('MinutesAgo', Math.round(minutes / 2)),
        this.tr('WindowNow'),
      ];
    },
    sparkMinutes(): number {
      return sparkMinutes(this.shownWindow);
    },
    sparkBars(): Bar[] {
      return bars(this.sparkValues, this.sparkTop);
    },
    sparkSummary(): string {
      // no minutes to sum up while the slow tier is missing: no claim of zero visits, but the
      // chart keeps a name
      if (this.waitingSlow) {
        return this.tr('Loading');
      }
      const values = this.sparkValues;
      const total = values.reduce((sum, v) => sum + v, 0);
      const busiest = Math.max(0, ...values);
      return this.tr(
        'VisitsPerMinuteSummary',
        this.sparkMinutes,
        this.barNumber(total),
        this.barNumber(busiest),
      );
    },
    todayNote(): string {
      // the today counters are computed every 5 minutes: say how old they are
      const age = this.state.data?.ages.today;
      if (age === null || age === undefined || age <= 60 || !this.state.data) {
        return '';
      }
      const time = this.clock(this.state.data.generatedAt - age);
      return this.tr('AsOf', time.substring(0, 5));
    },
    /** today's visits against the same weekday last week at this time, when that can be told */
    todayChange(): KpiChange | undefined {
      const change = weekChange(this.today, !!this.state.data?.rounded);
      if (change === null || !this.today.since) {
        return undefined;
      }
      // noon of the day the numbers count for
      const weekday = weekdayName(this.today.since + 43200, this.language, this.timeZone);
      let direction: KpiChange['direction'] = 'same';
      if (change !== 0) {
        direction = change > 0 ? 'up' : 'down';
      }
      return {
        percent: formatChange(change, this.language),
        direction,
        against: this.tr('VersusLastWeek'),
        help: this.tr('VersusLastWeekHelp', weekday, this.number(this.today.visitsLastWeek || 0)),
      };
    },
    /**
     * The visits of the time window. The visitors active now are counted more often and belong to
     * them, so while traffic rises the older number is never shown below the newer one.
     */
    windowVisits(): number | undefined {
      const visits = inWindow<number | undefined>(this.slow.visits, this.shownWindow, undefined);
      return visits !== undefined && Number(this.activeMinutes) <= Number(this.shownWindow)
        ? Math.max(visits, this.fast.activeNow || 0)
        : visits;
    },
    /** no visit in the last hour, as far as current and exact numbers say */
    quiet(): boolean {
      return this.variant === 'full' && this.status.kind === 'live' && !this.state.data?.rounded
        && this.fast.activeNow === 0 && this.slow.visits?.[60] === 0;
    },
    /**
     * The key numbers band: the chosen window and today; with "today" chosen only today, then
     * with its conversions. Revenue in both groups or in neither, so the columns stay 4 + 2 or
     * 3 + 1. A value the tier has not computed yet (no answer, or a
     * partial run that ended before it) shows its placeholder, never a zero.
     */
    kpiGroups(): KpiGroup[] {
      const w = this.shownWindow;
      const slowMissing = this.waitingSlow;
      const todayMissing = this.waitingToday;
      const inSlow = (map?: ByWindow<number>) => inWindow<number | undefined>(map, w, undefined);
      const cell = (
        key: string,
        label: string,
        value: number | undefined,
        missing: boolean,
        shown: (n: number) => string,
      ): Kpi => ({
        key,
        label,
        value: shown(value ?? 0),
        waiting: missing || value === undefined,
      });
      const count = (n: number) => this.number(n);
      const money = (n: number) => this.money(n);
      const revenue = inSlow(this.slow.revenue);
      const windowCells: Kpi[] = [
        cell('visits', this.tr('Visits'), this.windowVisits, slowMissing, count),
        {
          ...cell(
            'pageviews', this.tr('Pageviews'), inSlow(this.slow.pageviews), slowMissing, count,
          ),
          // counted from the action rows, which are sampled on very busy websites; visits,
          // conversions and revenue are counted exactly
          estimated: (this.slow.kActions || 1) > 1,
        },
        cell(
          'conversions', this.tr('Conversions'), inSlow(this.slow.conversions), slowMissing, count,
        ),
      ];
      const todayCells: Kpi[] = [
        {
          ...cell('visits', this.tr('Visits'), this.today.visits, todayMissing, count),
          change: this.todayChange,
        },
      ];
      if (w === 'today') {
        todayCells.push(
          cell('conversions', this.tr('Conversions'), this.today.conversions, todayMissing, count),
        );
      }
      if ((revenue || 0) > 0 || (this.today.revenue || 0) > 0) {
        windowCells.push(cell('revenue', this.tr('Revenue'), revenue, slowMissing, money));
        todayCells.push(
          cell('revenue', this.tr('Revenue'), this.today.revenue, todayMissing, money),
        );
      }
      const todayGroup: KpiGroup = {
        key: 'today',
        title: this.tr('Today'),
        note: this.todayNote,
        help: this.tr('TodayHelp'),
        cells: todayCells,
      };
      if (w === 'today') {
        return [todayGroup];
      }
      return [
        // a group per window: a switch to another window shows its numbers without lighting
        // them up as changes
        { key: `window:${w}`, title: this.tr('WindowMinutes', w), cells: windowCells },
        todayGroup,
      ];
    },
    // a tier without numbers yet (no answer, or left out of it): placeholders, no false zeros
    waitingFast(): boolean {
      return tierMissing(this.state.data, 'fast');
    },
    waitingSlow(): boolean {
      return tierMissing(this.state.data, 'slow');
    },
    waitingToday(): boolean {
      return tierMissing(this.state.data, 'today');
    },
    logHidden(): string {
      return this.variant === 'visits' ? logHiddenText(this.state.data, this.tr) : '';
    },
    logRows(): LogRow[] {
      const { data } = this.state;
      if (!data || !this.fast.newestVisits) {
        return [];
      }
      const seen: Record<string, number> = {};
      return this.fast.newestVisits.map((visit) => {
        const page = this.pageLabel === 'title' ? visit.title : pathLabel(visit.page);
        // stable while the visit is unchanged; a visit with a new action is a new row
        const base = [
          visit.time, visit.country, visit.source, visit.device, visit.page, visit.actions,
        ].join('|');
        seen[base] = (seen[base] || 0) + 1;
        return {
          key: `${base}|${seen[base]}`,
          time: visitTime(visit.time, data.generatedAt, this.language, this.timeZone),
          duration: durationText(visit.duration || 0, plainTranslate),
          country: visit.countryLabel,
          source: visit.source || visit.channel,
          channel: visit.channel,
          device: visit.device,
          page,
          pageTitle: this.pageLabel === 'title' ? visit.page : visit.title,
          actions: this.number(visit.actions),
          icons: visit.icons || [],
        };
      });
    },
    mapRegions(): MapRegionRow[] {
      return inWindow(this.lists.regions, this.shownWindow, [] as MapRegionRow[]);
    },
    /** the countries list opens only countries the map knows (not Matomo's "unknown") */
    mapCountryIds(): string[] {
      return this.list(this.lists.countries).map((row) => String(row.id))
        .filter((id) => iso3(id) !== '');
    },
    topCountry(): string {
      const top = this.list(this.lists.countries).find((row) => iso3(String(row.id)) !== '');
      return top ? String(top.id).toLowerCase() : '';
    },
    mapCountries(): MapCountryRow[] {
      return this.list(this.lists.countries).map((row) => ({
        code: String(row.id),
        label: row.label,
        count: row.count,
        title: this.tr('MapVisits', row.label, this.number(row.count)),
      }));
    },
    mapCities(): MapCityRow[] {
      return inWindow(this.lists.cities, this.shownWindow, [] as City[]).map((city) => ({
        key: `${city.country}|${city.region}|${city.city}`,
        country: city.country,
        name: city.city,
        lat: city.lat,
        lon: city.lon,
        count: city.count,
        title: this.tr(
          'MapVisits',
          city.city ? `${city.city}, ${city.countryLabel}` : city.countryLabel,
          this.number(city.count),
        ),
      }));
    },
    mapTexts(): MapTexts {
      return {
        world: this.tr('MapWorld'),
        noMap: this.tr('MapNoMap'),
        notLoaded: this.tr('MapNotLoaded'),
        noRegions: this.tr('MapNoRegions'),
        noRegion: this.tr('MapRegionUnknown'),
        // the colour scale stands where the text has its placeholder
        legend: this.tr('MapLegend', '\n').split('\n').map((part) => part.trim()),
        legendCities: this.tr('MapLegendCities', this.cityMinVisits),
        hint: this.tr('MapHint'),
        estimated: this.tr('Estimated'),
        estimatedHelp: this.tr('EstimatedHelp'),
      };
    },
    logHeads(): Record<string, string> {
      return {
        time: this.tr('LogTime'),
        duration: this.tr('LogDuration'),
        country: this.tr('LogCountry'),
        source: this.tr('LogSource'),
        device: this.tr('LogDevice'),
        page: this.tr('LogPage'),
        actions: this.tr('LogActions'),
        marks: this.tr('LogMarks'),
      };
    },
    pagesNowRows(): Row[] {
      return linked(pagesNow(this.state.data, this.pageLabel), () => this.pagesHref);
    },
    topPageRows(): Row[] {
      return linked(
        topPages(this.state.data, this.pageLabel, this.shownWindow),
        () => this.pagesHref,
      );
    },
    /** the report pages, none where Matomo cannot open them (an embedded or shared widget) */
    linkedPages(): ReportPages {
      return inReportingPage(MatomoUrl.urlParsed.value) ? this.reportPages : {};
    },
    pagesHref(): string {
      const { pageUrls, pageTitles } = this.linkedPages;
      return reportHref(this.idSite, this.pageLabel === 'title' ? pageTitles : pageUrls);
    },
    channelRows(): Row[] {
      const pages = this.linkedPages.channels || {};
      return linked(
        this.list(this.lists.channels),
        (row) => reportHref(this.idSite, pages[String(row.id)]),
      );
    },
    campaignRows(): Row[] {
      const href = reportHref(this.idSite, this.linkedPages.campaigns);
      return linked(this.list(this.lists.campaigns), () => href);
    },
    goalRows(): GoalLine[] {
      const w = this.shownWindow;
      const goals: GoalRow[] = inWindow(this.lists.goals, w, []);
      const pages = this.linkedPages;
      const rows = goals.map((goal) => ({
        key: `goal${goal.id}`,
        label: goal.label,
        count: this.number(goal.conversions),
        money: goal.revenue > 0 ? this.money(goal.revenue) : '',
        href: reportHref(this.idSite, pages.goals ? [pages.goals, String(goal.id)] : undefined),
      }));
      const orders = inWindow(this.lists.orders, w, 0);
      if (orders > 0) {
        rows.push({
          key: 'orders',
          label: this.tr('Orders'),
          count: this.number(orders),
          money: this.money(inWindow(this.lists.orderRevenue, w, 0)),
          href: reportHref(this.idSite, pages.orders),
        });
      }
      return rows;
    },
    moreRows(): Row[] {
      switch (this.moreTab) {
        case 'downloads':
          return this.list(this.lists.downloads);
        case 'outlinks':
          return this.list(this.lists.outlinks);
        case 'search':
          return this.list(this.lists.siteSearch);
        default:
          return this.list(this.lists.eventCategories);
      }
    },
    pageLabelOptions(): Array<{ value: string; label: string }> {
      return [
        { value: 'url', label: this.tr('ByUrl') },
        { value: 'title', label: this.tr('ByTitle') },
      ];
    },
    windowOptions(): Array<{ value: string; label: string; name?: string }> {
      const { data } = this.state;
      // a narrow header has no room for the unit in every option: the last number names it for all
      const label = (w: string) => (this.slim && w !== '60'
        ? { label: w, name: this.tr('Minutes', w) }
        : { label: this.tr('Minutes', w) });
      return LIST_WINDOWS
        .filter((w) => w !== 'today' || w === this.shownWindow || !!data?.payload.today?.lists)
        .map((w) => ({
          value: w,
          ...(w === 'today' ? { label: this.tr('Today') } : label(w)),
        }));
    },
    moreOptions(): Array<{ value: string; label: string }> {
      return [
        { value: 'events', label: this.tr('Events') },
        { value: 'downloads', label: this.tr('Downloads') },
        { value: 'outlinks', label: this.tr('Outlinks') },
        { value: 'search', label: this.tr('SiteSearch') },
      ];
    },
  },
  methods: {
    feedbackShown(settings: unknown, inAWidget: boolean): boolean {
      return feedbackShown(settings, inAWidget);
    },
    mapVisits(label: string, count: number): string {
      return this.tr('MapVisits', label, this.number(count));
    },
    /** Matomo has no map of the country: the one opened by itself gives way to the world map. */
    onMapMissing(code: string) {
      if (!this.mapChosen && code === this.mapCountry) {
        this.mapCountry = '';
        this.mapChosen = true;
      }
    },
    /** A country chosen on the world map or in the countries list ('' for the world map). */
    openCountry(code: string | number) {
      this.mapCountry = String(code).toLowerCase();
      this.mapChosen = true;
    },
    tr(key: string, ...values: Array<string | number>): string {
      return translate(`FeinwerkLiveDashboard_${key}`, ...values.map(String));
    },
    /** when a tier was computed (its data time): a list compares with its last computation */
    revision(tier: 'fast' | 'slow'): string {
      const { data } = this.state;
      const age = data?.ages[tier];
      return data && age !== null && age !== undefined ? String(data.generatedAt - age) : '';
    },
    list(map?: ByWindow<Row[]>): Row[] {
      return inWindow(map, this.shownWindow, []);
    },
    number(value?: number): string {
      return value === undefined ? '0' : formatNumber(value, this.language);
    },
    /**
     * A number of the minute bars: new visits per minute, projected from a sample of the visits
     * on very busy websites, then with "≈" (a no-break space, so it never stands alone on a line).
     */
    barNumber(value: number, estimated?: boolean): string {
      return estimated ?? this.barsEstimated ? `≈\u00a0${this.number(value)}` : this.number(value);
    },
    /** a minute of the chart was clicked: the start mark, or none when it was the marked one */
    onMark(minute: number) {
      const removed = this.mark !== null && this.mark.minute === minute;
      sharedMark(viewerStorage(), this.idSite).set(removed
        ? null
        : createMark(
          minute,
          this.slow.visitSparkline || [],
          sparkEnd(this.state.data),
          this.barsEstimated,
        ));
    },
    /** a time of day in the website's time zone, like the day "Visits today" counts */
    clock(unixSeconds: number): string {
      return timeOfDay(unixSeconds, this.language, this.timeZone);
    },
    /**
     * Matomo's dashboard drops a widget's content without unmounting the Vue app in it (a widget
     * removed or reloaded, another dashboard opened): a board whose element has left the page
     * stops polling and ticking for good.
     */
    checkAttached() {
      const el = this.$el as Element | null;
      if (!el) {
        return;
      }
      if (el.isConnected) {
        this.attached = true;
      } else if (this.attached) {
        this.teardown();
      }
    },
    /** stops everything the board started; safe to run more than once */
    teardown() {
      if (this.unsubscribe) {
        this.unsubscribe();
        this.unsubscribe = null;
      }
      if (this.unsubscribeOptions) {
        this.unsubscribeOptions();
        this.unsubscribeOptions = null;
      }
      if (this.unsubscribeMark) {
        this.unsubscribeMark();
        this.unsubscribeMark = null;
      }
      if (this.ticker !== null) {
        window.clearInterval(this.ticker);
        this.ticker = null;
      }
      document.removeEventListener('fullscreenchange', this.onFullscreenChange);
      if (this.resizeObserver) {
        this.resizeObserver.disconnect();
        this.resizeObserver = null;
      }
    },
    money(value?: number): string {
      return formatMoney(value || 0, this.currencySymbol, this.language);
    },
    retry() {
      sharedPoller(Number(this.idSite), 0).refresh();
    },
    toggleFullscreen() {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => undefined);
      } else {
        (this.$el as HTMLElement).requestFullscreen().catch(() => undefined);
      }
    },
    /** the key numbers band, where the board shows one */
    band(): HTMLElement | null {
      return (this.$el as HTMLElement).querySelector('.fwld-kpis');
    },
    measureGrid() {
      const grid = this.$refs.grid as HTMLElement | undefined;
      if (grid) {
        this.boardWidth = grid.clientWidth;
        const gap = parseFloat(window.getComputedStyle(grid).columnGap);
        const mapWidget = this.variant === 'map';
        const columns = gridColumnsFor(
          grid.clientWidth,
          gap,
          mapWidget ? MAP_WIDGET_MIN_COLUMN : GRID_MIN_COLUMN,
        );
        this.logColumns = logSpan(columns);
        this.mapColumns = mapSpan(columns, mapWidget);
      }
      const band = this.band();
      if (band) {
        this.bandWidth = band.clientWidth;
      }
    },
    onFullscreenChange() {
      this.fullscreen = document.fullscreenElement === this.$el;
    },
  },
});
</script>
