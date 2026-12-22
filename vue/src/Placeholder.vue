<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
-->
<template>
  <div>
    <span class="fwld-visually-hidden">{{ spoken }}</span>
    <div class="fwld-placeholder" aria-hidden="true">
      <span v-for="n in rows" :key="n" class="fwld-skeleton" />
    </div>
  </div>
</template>

<script lang="ts">
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
import { defineComponent } from 'vue';

/**
 * Muted bars in place of a panel's content until the first answer: the layout
 * stays and nothing claims "no data" yet. Screen readers get the text the board provides.
 */
export default defineComponent({
  inject: {
    loadingText: { default: '' },
  },
  props: {
    rows: { type: Number, default: 4 },
  },
  computed: {
    spoken(): string {
      return (this as unknown as { loadingText: string }).loadingText;
    },
  },
});
</script>
