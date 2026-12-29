<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import RiemannFigure from '@/components/RiemannFigure.vue'
import { useLocalized } from '@/composables/useLocalized'
import { profile } from '@/content/profile'
import { notes } from '@/content/notes'
import { handouts } from '@/content/teaching'

const { t } = useI18n()
const l = useLocalized()
</script>

<template>
  <RiemannFigure />
  <div class="page-x index">
    <section>
      <div class="byline">
        <h1>{{ profile.name }}</h1>
        <span>{{ l(profile.affiliation) }}</span>
      </div>
      <p class="intro">{{ l(profile.intro) }}</p>
      <div class="links">
        <RouterLink to="/research">{{ t('research.interests') }}</RouterLink>
        <a v-for="link in profile.links" :key="link.kind" :href="link.href" target="_blank" rel="noreferrer noopener">
          {{ link.kind === 'zhihu' ? t('nav.zhihu') : link.label }} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
    <div class="library">
      <section v-if="notes.length">
        <h2><RouterLink to="/notes">{{ t('nav.notes') }}</RouterLink></h2>
        <ul>
          <li v-for="note in notes" :key="note.id">
            <a :href="note.file" download>
              {{ l(note.title) }}
              <span>PDF ↓</span>
            </a>
          </li>
        </ul>
      </section>
      <section>
        <h2><RouterLink to="/teaching">{{ t('teaching.title') }}</RouterLink></h2>
        <p>{{ l(profile.teaching) }}</p>
        <div class="links">
          <RouterLink to="/teaching">{{ t('home.handouts', { count: handouts.length }) }}</RouterLink>
          <a href="/pgre/">{{ t('teaching.practice') }}</a>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.index {
  display: grid;
  grid-template-columns: 5fr 6fr;
  gap: 9vw;
  padding-block: clamp(12px, 1.2vw, 26px) clamp(36px, 5vw, 96px);
  font-size: clamp(16px, 1.27vw, 24px);
  line-height: 1.8;
}
.byline { display: flex; align-items: baseline; gap: .2em 1em; flex-wrap: wrap; }
h1 { font-size: 1.32em; letter-spacing: -.03em; line-height: 1.25; }
.byline span { color: var(--text-mute); font-size: .91em; text-wrap: balance; }
.intro { margin-top: 1em; text-wrap: pretty; max-width: 29em; }
h2 { margin-bottom: .65em; font-size: .9em; font-weight: 500; color: var(--accent); }
.library section + section { margin-top: 1.85em; }
.library p { text-wrap: pretty; }
li a { display: flex; align-items: baseline; justify-content: space-between; gap: 1em; padding-block: .23em; }
li span { color: var(--text-mute); white-space: nowrap; font-size: .78em; }
.links { display: flex; flex-wrap: wrap; gap: .5em 1.6em; margin-top: 1.1em; font-size: .9em; }
.links a { text-decoration: underline; text-underline-offset: .35em; text-decoration-thickness: 1px; }
a:hover, li a:hover span { color: var(--accent); }
h2 a:hover { text-decoration: underline; text-underline-offset: .3em; }
@media (max-width: 800px) {
  .index { grid-template-columns: 1fr; gap: 32px; padding-top: 18px; }
  .intro { margin-top: .85em; }
  .links { margin-top: .8em; }
}
</style>
