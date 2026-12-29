<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { projects } from '@/content/projects'
import { useLocalized } from '@/composables/useLocalized'
import PageHeading from '@/components/PageHeading.vue'

const { t } = useI18n()
const l = useLocalized()
</script>

<template>
  <PageHeading :title="t('nav.offbeat')" :lead="t('offbeat.lead')">
    <svg viewBox="-110 -110 220 220" aria-hidden="true">
      <g v-for="arm in 8" :key="arm" :transform="`rotate(${arm * 45})`">
        <ellipse v-for="i in 7" :key="i" :cx="12 + 13 * i" cy="0" :rx="3 + i" :ry="1 + i / 2"
          :transform="`rotate(${i * i * 2.3})`" :fill="i % 3 === 0 ? 'var(--text)' : 'var(--accent)'" />
      </g>
    </svg>
  </PageHeading>
  <ul>
    <li v-for="project in projects" :key="project.name" class="page-x hairline-b">
      <h2>{{ project.name }}</h2>
      <div>
        <p>{{ l(project.description) }}</p>
        <div class="links">
          <a v-for="link in project.links" :key="link.href" :href="link.href" target="_blank" rel="noreferrer noopener">
            {{ link.label }} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </li>
  </ul>
</template>

<style scoped>
li {
  display: grid;
  grid-template-columns: 32% minmax(0, 38em);
  gap: var(--s-4);
  padding-block: var(--s-5);
}
svg { transform: scaleY(.5); }
h2 { font-size: clamp(22px, 1.75vw, 32px); line-height: 1.2; letter-spacing: -.025em; }
p { line-height: 1.85; }
.links { margin-top: 1.2em; display: flex; flex-wrap: wrap; gap: .5em 1.5em; }
a { color: var(--accent); }
a:hover { text-decoration: underline; text-underline-offset: .25em; }
@media (max-width: 800px) {
  li { grid-template-columns: 1fr; gap: var(--s-3); }
}
</style>
