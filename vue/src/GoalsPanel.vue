<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
-->
<template>
  <section class="fwld-panel">
    <header class="fwld-panel__head">
      <h4 class="fwld-panel__title">{{ title }}</h4>
      <span class="fwld-panel__window">{{ windowLabel }}</span>
    </header>
    <table v-if="rows.length" class="fwld-goals">
      <tbody>
        <tr v-for="row in rows" :key="row.key">
          <th
            scope="row"
            class="fwld-goals__label"
            :title="row.href ? `${row.label}\n${openReport}` : row.label"
          >
            <a
              v-if="row.href"
              class="fwld-list__link"
              :href="row.href"
              :aria-label="`${row.label}, ${openReport}`"
            >{{ row.label }}</a>
            <template v-else>{{ row.label }}</template>
          </th>
          <td v-flash="row.count" class="fwld-goals__count">{{ row.count }}</td>
          <td v-if="hasMoney" v-flash="row.money" class="fwld-goals__money">{{ row.money }}</td>
        </tr>
      </tbody>
    </table>
    <Placeholder v-else-if="loading" :rows="2" />
    <p v-else class="fwld-panel__empty">{{ emptyText }}</p>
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
import { translate } from 'CoreHome';
import { flash } from './motion';
import Placeholder from './Placeholder.vue';

export interface GoalLine {
  key: string;
  label: string;
  count: string;
  money: string;
  /** the goal's own report page, '' without one */
  href: string;
}

export default defineComponent({
  components: { Placeholder },
  directives: { flash },
  props: {
    title: { type: String, required: true },
    windowLabel: { type: String, default: '' },
    rows: {
      type: Array as PropType<GoalLine[]>,
      required: true,
    },
    emptyText: { type: String, default: '' },
    /** no answer yet: placeholders instead of the empty text */
    loading: { type: Boolean, default: false },
  },
  computed: {
    /** no empty column where no goal has a value */
    hasMoney(): boolean {
      return this.rows.some((row) => row.money !== '');
    },
    openReport(): string {
      return translate('FeinwerkLiveDashboard_OpenReport');
    },
  },
});
</script>
