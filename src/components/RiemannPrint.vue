<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { roots, surface, type Trace } from '@/geometry/riemann'

defineProps<{ trace?: Trace }>()
const { t } = useI18n()
</script>

<template>
  <svg viewBox="-154 -124 308 248" role="img" :aria-label="t('surface.alt')">
    <g v-once>
      <path v-for="(plate, i) in surface" :key="i" :d="plate.path" :fill="plate.fill" />
    </g>
    <g v-if="trace" stroke="var(--bg)" stroke-linejoin="round">
      <path :d="trace.path" fill="none" stroke-width="3.5" />
      <path :d="trace.path" fill="none" stroke="var(--text)" stroke-width="1.3" />
      <circle v-for="([x, y], i) in roots" :key="i" :cx="x" :cy="y" r="3.6"
        fill="var(--bg)" stroke="var(--text)" stroke-width="1.6" />
      <circle :cx="trace.w[0]" :cy="trace.w[1]" r="5" fill="var(--accent)" stroke-width="2" />
    </g>
  </svg>
</template>
