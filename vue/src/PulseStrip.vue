<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
-->
<template>
  <section class="fwld-pulse">
    <div class="fwld-pulse__now" :title="activeHelp">
      <span v-if="loading" class="fwld-skeleton fwld-skeleton--number" aria-hidden="true" />
      <span v-else v-flash="activeNow" class="fwld-pulse__number">{{ shownNumber }}</span>
      <span class="fwld-pulse__label">{{ activeLabel }}</span>
    </div>
    <figure class="fwld-pulse__spark">
      <div class="fwld-spark__chart">
        <span class="fwld-spark__axis" aria-hidden="true">
          <span>{{ scaleTop }}</span>
          <span>0</span>
        </span>
        <div class="fwld-spark__plot">
          <svg
            class="fwld-spark"
            viewBox="0 0 300 64"
            preserveAspectRatio="none"
            role="img"
            :aria-label="sparkSummary"
          >
            <rect
              v-for="(bar, i) in bars"
              :key="i"
              class="fwld-spark__bar"
              :class="{
                'fwld-spark__bar--current': bar.current,
                'fwld-spark__bar--since': marked > 0 && minutes[i] >= marked,
              }"
              :x="i * slot + 1"
              :y="64 - barHeight(bar.height)"
              :width="slot - 2"
              :height="barHeight(bar.height)"
            >
              <title>{{ barTitles[i] }}</title>
            </rect>
          </svg>
          <!-- the minutes as buttons over the bars, in the full height of the chart: one stop for
               the Tab key, the arrow keys go from minute to minute -->
          <div
            v-if="markable && minutes.length"
            ref="picks"
            class="fwld-spark__picks"
            role="group"
            :aria-label="markHint"
            @keydown="onKey"
          >
            <button
              v-for="(minute, i) in minutes"
              :key="minute"
              type="button"
              class="fwld-spark__pick"
              :class="{ 'fwld-spark__pick--marked': minute === marked }"
              :aria-pressed="minute === marked ? 'true' : 'false'"
              :aria-label="barTitles[i]"
              :aria-describedby="minute === marked ? `${uid}-mark` : undefined"
              :title="`${barTitles[i]}\n${markHint}`"
              :tabindex="i === stop ? 0 : -1"
              @click="$emit('mark', minute)"
              @focus="cursor = minute"
            />
          </div>
        </div>
      </div>
      <div class="fwld-spark__times" aria-hidden="true">
        <span>{{ timeLabels[0] }}</span>
        <span>{{ timeLabels[1] }}</span>
        <span>{{ timeLabels[2] }}</span>
      </div>
      <figcaption class="fwld-pulse__caption">
        {{ sparkLabel }}
        <button
          v-if="markable && markSet !== '' && marked === 0 && minutes.length"
          type="button"
          class="fwld-mark__set"
          :title="markHint"
          @click="markAndFocus(minutes[minutes.length - 1], '.fwld-mark__remove')"
        >{{ markSet }}</button>
      </figcaption>
      <p v-if="markable && marked > 0" class="fwld-mark">
        <span :id="`${uid}-mark`">{{ markText }}</span>
        <button
          type="button"
          class="fwld-mark__remove"
          :aria-label="markRemove"
          :aria-describedby="`${uid}-mark`"
          :title="markRemove"
          @click="markAndFocus(marked, '.fwld-spark__pick[tabindex=\'0\']')"
        >×</button>
      </p>
    </figure>
    <!-- the key numbers: framed cards in groups ("last 30 minutes", "today"), each group with a
         heading and one-word labels; the columns follow the cards (bandLayout) -->
    <div class="fwld-kpis" :class="{ 'fwld-kpis--row': layout.oneRow }">
      <!-- a group named by its heading, no landmark; its help is the tooltip -->
      <div
        v-for="(group, g) in groups"
        :key="group.key"
        class="fwld-kpis__group"
        :class="`fwld-kpis__group--cols${layout.columns[g]}`"
        role="group"
        :aria-labelledby="`${uid}-${g}`"
        :title="group.help"
      >
        <h4 :id="`${uid}-${g}`" class="fwld-kpis__heading">
          {{ group.title }}
          <span v-if="group.note" class="fwld-kpis__note">{{ group.note }}</span>
        </h4>
        <dl class="fwld-kpis__cells">
          <div v-for="kpi in group.cells" :key="kpi.key" class="fwld-kpis__item">
            <dt class="fwld-kpis__label">{{ kpi.label }}</dt>
            <!-- null while waiting: a value that replaces the placeholder does not light up -->
            <dd
              v-flash="kpi.waiting ? null : kpi.value"
              class="fwld-kpis__value"
              :title="kpi.estimated && !kpi.waiting ? estimatedText : undefined"
            >
              <span
                v-if="kpi.waiting"
                class="fwld-skeleton fwld-skeleton--value"
                aria-hidden="true"
              />
              <template v-else>
                <span v-if="kpi.estimated" class="fwld-approx" aria-hidden="true">≈</span>
                <span
                  v-if="kpi.estimated"
                  class="fwld-visually-hidden"
                >{{ spokenEstimate }}</span>{{ kpi.value }}
              </template>
            </dd>
            <dd
              v-if="kpi.change && !kpi.waiting"
              class="fwld-kpis__change"
              :title="kpi.change.help"
            >
              <span
                class="fwld-kpis__percent"
                :class="`fwld-kpis__percent--${kpi.change.direction}`"
              >{{ kpi.change.percent }}</span>
              {{ kpi.change.against }}
              <span class="fwld-visually-hidden">{{ kpi.change.help }}</span>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
import { defineComponent, PropType } from 'vue';
import { Bar, bandLayout, BandLayout } from './board';
import { formatNumber, pageLanguage } from './format';
import { flash, prefersReducedMotion, tweenValue } from './motion';

const COUNT_MS = 700;

/** numbers the bands of a page, for the ids of their group headings */
let bands = 0;

/**
 * How a key number compares: "+12 %", "vs last week" (short, so the cards stay low) and the tooltip
 * with the weekday, the time and the number.
 */
export interface KpiChange {
  percent: string;
  direction: 'up' | 'down' | 'same';
  against: string;
  help: string;
}

export interface Kpi {
  /** unique within its group */
  key: string;
  label: string;
  value: string;
  /** its data is not there yet: a placeholder instead of a false zero */
  waiting?: boolean;
  /** projected from a sample of the rows: shown with ≈ */
  estimated?: boolean;
  /** a line under the number: how it compares with an earlier one */
  change?: KpiChange;
}

/** A group of the band: its heading, a note beside it, a tooltip for the whole group, its cells. */
export interface KpiGroup {
  key: string;
  title: string;
  note?: string;
  help?: string;
  cells: Kpi[];
}

export default defineComponent({
  directives: { flash },
  emits: ['mark'],
  props: {
    activeNow: { type: Number, required: true },
    activeLabel: { type: String, required: true },
    activeHelp: { type: String, default: '' },
    bars: { type: Array as PropType<Bar[]>, required: true },
    barTitles: { type: Array as PropType<string[]>, required: true },
    scaleTop: { type: String, required: true },
    timeLabels: { type: Array as PropType<string[]>, required: true },
    sparkLabel: { type: String, required: true },
    /** the Unix time each bar's minute starts */
    minutes: { type: Array as PropType<number[]>, default: () => [] },
    /** a click on a minute sets the start mark (event mark), on the marked one it removes it */
    markable: { type: Boolean, default: false },
    /** the marked minute, 0 without a mark */
    marked: { type: Number, default: 0 },
    markText: { type: String, default: '' },
    markHint: { type: String, default: '' },
    /** the button that marks the running minute, '' for none */
    markSet: { type: String, default: '' },
    markRemove: { type: String, default: '' },
    sparkSummary: { type: String, required: true },
    groups: {
      type: Array as PropType<KpiGroup[]>,
      required: true,
    },
    /** the width of the band as measured (px), 0 before */
    bandWidth: { type: Number, default: 0 },
    /** the newest numbers are not there yet: a placeholder for the active number */
    loading: { type: Boolean, default: false },
    /** what ≈ means, as tooltip and for screen readers */
    estimatedText: { type: String, default: '' },
  },
  data() {
    bands += 1;
    return {
      shown: this.activeNow,
      frame: 0,
      uid: `fwld-kpis-${bands}`,
      /** the minute the keyboard is on, 0 before */
      cursor: 0,
    };
  },
  computed: {
    /** the active number as shown, null while its placeholder stands */
    activeShown(): number | null {
      return this.loading ? null : this.activeNow;
    },
    shownNumber(): string {
      return formatNumber(this.shown, pageLanguage());
    },
    /** the minute the Tab key reaches: the last visited, the marked one, else the running one */
    stop(): number {
      const at = [this.cursor, this.marked].map((minute) => this.minutes.indexOf(minute))
        .find((index) => index !== -1);
      return at ?? this.minutes.length - 1;
    },
    slot(): number {
      return 300 / Math.max(1, this.bars.length);
    },
    /** what screen readers hear before an estimated number, with a space before the number */
    spokenEstimate(): string {
      return `${this.estimatedText} `;
    },
    layout(): BandLayout {
      return bandLayout(this.bandWidth, this.groups.map((group) => group.cells.length));
    },
  },
  watch: {
    activeShown(next: number | null, previous: number | null) {
      window.cancelAnimationFrame(this.frame);
      // the first number after the placeholder shows at once: counting up from 0 would claim a rise
      if (next === null || previous === null || prefersReducedMotion()
        || typeof window.requestAnimationFrame !== 'function') {
        this.shown = next ?? 0;
        return;
      }
      const from = previous;
      const to = next;
      const start = performance.now();
      const step = (time: number) => {
        const progress = (time - start) / COUNT_MS;
        this.shown = tweenValue(from, to, progress);
        if (progress < 1) {
          this.frame = window.requestAnimationFrame(step);
        }
      };
      this.frame = window.requestAnimationFrame(step);
    },
  },
  beforeUnmount() {
    window.cancelAnimationFrame(this.frame);
  },
  methods: {
    /** both buttons go with the click: the focus moves on to what takes their place */
    markAndFocus(minute: number, next: string) {
      this.$emit('mark', minute);
      this.$nextTick(() => {
        const target = (this.$el as HTMLElement).querySelector<HTMLElement>(next);
        if (target) {
          target.focus({ preventScroll: true });
        }
      });
    },
    onKey(event: KeyboardEvent) {
      const last = this.minutes.length - 1;
      const next: Record<string, number> = {
        ArrowLeft: Math.max(0, this.stop - 1),
        ArrowRight: Math.min(last, this.stop + 1),
        Home: 0,
        End: last,
      };
      if (!(event.key in next)) {
        return;
      }
      event.preventDefault();
      const picks = (this.$refs.picks as HTMLElement).querySelectorAll('button');
      picks[next[event.key]].focus();
    },
    barHeight(percent: number): number {
      // a minute without hits still shows a hairline, so the time axis stays readable
      return Math.max(1, (percent / 100) * 62);
    },
  },
});
</script>
