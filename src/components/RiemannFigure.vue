<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { orbit, radius } from '@/geometry/riemann'
import RiemannPrint from './RiemannPrint.vue'

const { t } = useI18n()
const dialog = ref<HTMLDialogElement>()
const lap = ref(0)
const progress = ref(0)
const running = ref(false)
const trace = computed(() => orbit(lap.value, progress.value))
const result = computed(() => ['first', 'second', 'third'][lap.value])
let frame = 0

function stop() {
  cancelAnimationFrame(frame)
  running.value = false
}
onBeforeUnmount(stop)

function walk() {
  if (running.value) return
  if (!dialog.value?.open) {
    lap.value = 0
    dialog.value?.showModal()
  } else {
    lap.value = (lap.value + 1) % 3
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    progress.value = 1
    return
  }
  running.value = true
  progress.value = 0
  const start = performance.now()
  function advance(now: number) {
    const u = Math.min(1, Math.max(0, (now - start) / 3000))
    progress.value = u * u * (3 - 2 * u)
    if (u < 1) frame = requestAnimationFrame(advance)
    else running.value = false
  }
  frame = requestAnimationFrame(advance)
}
</script>

<template>
  <figure>
    <div class="plate">
      <RiemannPrint />
    </div>
    <figcaption class="print-caption page-x">
      <button class="action" aria-haspopup="dialog" @click="walk">
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path d="M4 7a9 9 0 1 1-0.1 9M4 1v6h6" />
        </svg>
        {{ t('surface.walk') }}
      </button>
    </figcaption>
  </figure>
  <dialog ref="dialog" aria-labelledby="orbit-title" @close="stop">
    <div class="spread page-x">
      <button class="close action" autofocus @click="dialog?.close()">{{ t('surface.close') }} <span aria-hidden="true">×</span></button>
      <div class="heading">
        <h2 id="orbit-title">{{ t('surface.title') }}</h2>
        <div class="formula"><i>w</i>³ = <i>z</i>⁴ − 1</div>
      </div>
      <RiemannPrint class="diagram" :trace="trace" />
      <div class="reading">
        <svg viewBox="-1.28 -1.28 2.56 2.56" role="img" :aria-label="t('surface.plane')">
          <circle r="1" stroke="var(--text-mute)" stroke-width=".029" fill="none" />
          <path d="M-.12 -1l.2 -.1v.2Z" fill="var(--text)" />
          <circle v-for="i in 4" :key="i" :transform="`rotate(${i * 90})`" :cx="1 / radius" r=".063" fill="var(--text)" />
          <circle :cx="trace.z[0]" :cy="trace.z[1]" r=".1" fill="var(--accent)" />
        </svg>
        <div aria-live="polite" aria-atomic="true">
          <p>{{ t(running ? 'surface.follow' : 'surface.' + result) }}</p>
          <p class="explain">{{ t(running ? 'surface.branches' : 'surface.reason') }}</p>
        </div>
        <button class="action" :aria-disabled="running" @click="walk">
          {{ t(running ? 'surface.walking' : lap === 2 ? 'surface.restart' : 'surface.again') }}
        </button>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.plate { height: clamp(190px, 21vw, 380px); }
.plate svg {
  width: 107%;
  transform: scaleY(.52) rotate(-10deg);
}
dialog {
  inset: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  padding: 0;
  border: 0;
  color: var(--text);
  background: var(--bg);
  overscroll-behavior: contain;
}
.spread {
  min-height: 100%;
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 6fr);
  grid-template-rows: auto 1fr 1fr;
  gap: var(--s-5);
  padding-block: var(--s-4) var(--s-6);
}
.close { grid-column: 1 / -1; justify-self: end; }
.close span { font-size: 1.7em; }
.heading { align-self: end; }
.heading .formula { font-size: clamp(38px,5.5vw,88px); }
h2 { font-size: var(--step-1); font-weight: 500; }
.diagram {
  grid-row: 2 / span 2;
  grid-column: 2;
  align-self: center;
  width: 98%;
  max-height: 72svh;
  overflow: visible;
}
.reading {
  display: grid;
  grid-template-columns: clamp(65px,7vw,106px) 1fr;
  align-content: start;
  gap: var(--s-3);
}
.reading svg { width: 100%; }
.explain { margin-top: var(--s-2); color: var(--text-mute); font-size: .93rem; }
.reading button { grid-column: 2; justify-self: start; }
@media (max-width: 800px) {
  .plate { height: clamp(156px, 40vw, 250px); }
  .plate svg { width: 112%; transform: scaleY(.78) rotate(-10deg); }
  .spread { display: flex; flex-direction: column; gap: var(--s-4); padding-block: var(--s-3) var(--s-5); }
  .close { align-self: end; }
  .heading { align-self: start; }
  .diagram { width: 94%; max-height: 36svh; }
}
</style>
