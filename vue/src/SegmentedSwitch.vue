<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
-->
<template>
  <div
    class="fwld-segmented"
    :class="{ 'fwld-segmented--rows': columns > 0 && columns < options.length }"
    role="radiogroup"
    :aria-label="label"
    @keydown="onKey"
  >
    <button
      v-for="(option, i) in options"
      :key="option.value"
      type="button"
      role="radio"
      class="fwld-segmented__option"
      :class="{ 'fwld-segmented__option--active': option.value === modelValue }"
      :aria-checked="option.value === modelValue ? 'true' : 'false'"
      :tabindex="i === activeIndex ? 0 : -1"
      :title="option.name || option.label"
      :aria-label="option.name"
      @click="choose(i)"
    ><span class="fwld-segmented__label">{{ option.label }}</span></button>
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
import { segmentColumns } from './segmented';

/**
 * One joined control: a radio group, the chosen segment outlined in the accent. Tab reaches the
 * chosen segment; the arrow keys (around the ends), Home and End choose another. With "wrap" it
 * breaks into rows of two where its labels do not fit; without, it stays one
 * row and cuts long labels (the full label is the title).
 */
export default defineComponent({
  props: {
    /** a short label takes its full name along ("3", "3 minutes"): tooltip and accessible name */
    options: {
      type: Array as PropType<Array<{ value: string; label: string; name?: string }>>,
      required: true,
    },
    modelValue: {
      type: String,
      required: true,
    },
    label: {
      type: String,
      required: true,
    },
    /** may break into rows of two in a narrow panel */
    wrap: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['update:modelValue'],
  data() {
    return {
      /** segments per row as measured, 0 before and without "wrap": all in one row */
      columns: 0,
      observer: null as ResizeObserver | null,
      remeasure: null as (() => void) | null,
    };
  },
  mounted() {
    if (!this.wrap || typeof ResizeObserver !== 'function') {
      return;
    }
    // the width of the panel the switch sits in (or of its parent): the switch itself shrinks
    const el = this.$el as HTMLElement;
    const box = (el.closest('.fwld-panel') || el.parentElement) as HTMLElement | null;
    if (!box) {
      return;
    }
    this.remeasure = () => this.measure(el, box);
    this.observer = new ResizeObserver(this.remeasure);
    this.observer.observe(box);
    this.remeasure();
  },
  beforeUnmount() {
    if (this.observer) {
      this.observer.disconnect();
    }
  },
  watch: {
    /** other options have other widths */
    options() {
      if (this.remeasure) {
        this.$nextTick(this.remeasure);
      }
    },
  },
  computed: {
    /** the chosen segment, else the first (so Tab still reaches the group) */
    activeIndex(): number {
      return Math.max(0, this.options.findIndex((o) => o.value === this.modelValue));
    },
  },
  methods: {
    measure(el: HTMLElement, box: HTMLElement) {
      const style = window.getComputedStyle(box);
      const available = box.clientWidth - parseFloat(style.paddingLeft || '0')
        - parseFloat(style.paddingRight || '0');
      // each label's own width plus the button's padding (in rows of two the buttons stretch to
      // their columns, so their width would keep the switch in two rows), one divider per button
      // and the frame; not the buttons' borders, which differ between one row and rows of two and
      // would let the switch flip at one width
      const natural = Array.from(el.querySelectorAll('button')).reduce((sum, button) => {
        const text = button.querySelector('.fwld-segmented__label');
        const own = text ? text.getBoundingClientRect().width : button.scrollWidth;
        const s = window.getComputedStyle(button);
        const padding = (parseFloat(s.paddingLeft) || 0) + (parseFloat(s.paddingRight) || 0);
        return sum + Math.ceil(own + padding) + 1;
      }, 2);
      this.columns = segmentColumns(natural, available, this.options.length);
    },
    choose(index: number) {
      const option = this.options[index];
      if (option) {
        this.$emit('update:modelValue', option.value);
      }
    },
    onKey(event: KeyboardEvent) {
      const last = this.options.length - 1;
      const moves: Record<string, number> = {
        ArrowRight: this.activeIndex === last ? 0 : this.activeIndex + 1,
        ArrowDown: this.activeIndex === last ? 0 : this.activeIndex + 1,
        ArrowLeft: this.activeIndex === 0 ? last : this.activeIndex - 1,
        ArrowUp: this.activeIndex === 0 ? last : this.activeIndex - 1,
        Home: 0,
        End: last,
      };
      const next = moves[event.key];
      if (next === undefined) {
        return;
      }
      event.preventDefault();
      this.choose(next);
      // from the DOM: Vue does not promise the order of refs collected in a v-for
      const group = event.currentTarget as HTMLElement | null;
      const segment = group ? group.querySelectorAll('button')[next] : undefined;
      if (segment) {
        segment.focus();
      }
    },
  },
});
</script>
