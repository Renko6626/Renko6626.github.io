<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const klein = ref(false)
const point = (angle: number) => `${100 * Math.cos(angle)} ${100 * Math.sin(angle)}`

// For ideal endpoints at angles a, b, the orthogonal circle has radius
// R tan((b − a) / 2). Klein keeps the endpoints but joins them by a chord.
function cap(a: number, b: number, ink: string) {
  const r = 100 * Math.tan((b - a) / 2)
  const edge = `M${point(a)} A100 100 0 0 1 ${point(b)}`
  return {
    fill: `var(--${ink})`,
    arc: `${edge} A${r} ${r} 0 0 1 ${point(a)}Z`,
    chord: edge + 'Z',
  }
}

const caps = [
  cap(.45, 2.97, 'accent'),
  cap(2.97, 5.32, 'text'),
  cap(5.32, 2 * Math.PI + .45, 'bg'),
  cap(-.7, 1.05, 'text'),
  cap(1.05, 2.17, 'bg'),
]
</script>

<template>
  <figure>
    <div class="plate">
      <svg viewBox="-100 -100 200 200" role="img" :aria-label="t('research.slice')">
        <g transform="rotate(37)">
          <circle r="99.35" fill="var(--aubergine)" />
          <path v-for="c in caps" :key="c.arc" :fill="c.fill" :d="klein ? c.chord : c.arc" />
        </g>
      </svg>
    </div>
    <figcaption class="print-caption page-x">
      <span class="description" aria-live="polite">{{ t(klein ? 'research.chord' : 'research.arc') }}</span>
      <span>{{ t('research.slice') }}</span>
      <span>{{ klein ? 'Klein' : 'Poincaré' }}</span>
      <button class="action" @click="klein = !klein">
        <span aria-hidden="true">⇄</span>
        {{ t('research.switch', { model: klein ? 'Poincaré' : 'Klein' }) }}
      </button>
    </figcaption>
  </figure>
</template>

<style scoped>
.plate { height: clamp(260px, 29vw, 440px); }
.plate svg { width: calc(100% - 2 * var(--gutter)); transform: translateY(10%); }
.description { margin-right: auto; }
@media (max-width: 800px) {
  .plate { height: min(86vw, 370px); }
  .plate svg { width: min(86vw, 370px); transform: none; }
  .description { width: 100%; margin-top: 1em; }
}
</style>
