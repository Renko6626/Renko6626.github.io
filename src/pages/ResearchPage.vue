<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import AdSDisk from '@/components/AdSDisk.vue'
import { profile } from '@/content/profile'
import { useLocalized } from '@/composables/useLocalized'
import { papers } from '@/content/papers'

const { t } = useI18n()
const l = useLocalized()
</script>

<template>
  <section class="page-x research">
    <h1 class="section-title">{{ t('research.title') }}</h1>
    <div class="prose">
      <p v-for="(para, i) in profile.bio" :key="i">{{ l(para) }}</p>
      <h2>{{ t('research.interests') }}</h2>
      <ul class="subjects">
        <li v-for="item in profile.interests" :key="item.en">{{ l(item) }}</li>
      </ul>
    </div>
  </section>
  <AdSDisk />
  <h2 class="page-x publications">{{ t('research.lead') }}</h2>
  <p v-if="papers.length === 0" class="page-x empty">{{ t('research.empty') }}</p>

  <ul v-else>
    <li v-for="paper in papers" :key="paper.id" class="row hairline-b page-x">
      <h2 class="title">{{ paper.title }}</h2>
      <p class="authors">{{ paper.authors.join(', ') }}</p>
      <p class="meta">
        <span v-if="paper.venue">{{ paper.venue }} · </span>{{ paper.year }}
        <a
          v-if="paper.arxiv"
          class="ref"
          :href="`https://arxiv.org/abs/${paper.arxiv}`"
          target="_blank"
          rel="noreferrer noopener"
        >arXiv:{{ paper.arxiv }}</a>
        <a
          v-if="paper.doi"
          class="ref"
          :href="`https://doi.org/${paper.doi}`"
          target="_blank"
          rel="noreferrer noopener"
        >doi:{{ paper.doi }}</a>
      </p>
      <p v-if="paper.note" class="note">{{ l(paper.note) }}</p>
    </li>
  </ul>
</template>

<style scoped>
.research { padding-block: 1rem clamp(28px, 3vw, 60px); }
.prose {
  max-width: 48em;
  margin-top: 1em;
  font-size: clamp(16px, 1.25vw, 22px);
  line-height: 1.85;
  text-wrap: pretty;
}
.prose p + p { margin-top: .85em; }
.prose h2 { margin-top: 1.3em; font-size: .9em; color: var(--accent); font-weight: 500; }
.subjects { margin-top: .25em; display: flex; flex-wrap: wrap; gap: .15em 1.4em; }
.publications { margin-top: var(--s-5); font-size: var(--step-1); font-weight: 500; }
.empty {
  padding-block: var(--s-3) var(--s-6);
  color: var(--text-mute);
}
.row {
  padding-block: var(--s-5);
}
.title {
  font-size: var(--step-1);
  font-weight: 500;
  line-height: 1.3;
}
.authors {
  margin-top: var(--s-2);
  color: var(--text-mute);
}
.meta {
  margin-top: var(--s-2);
  display: flex;
  flex-wrap: wrap;
  gap: var(--s-3);
  font-family: var(--font-mono);
  font-size: var(--step--1);
  color: var(--text-mute);
}
.ref:hover {
  color: var(--text);
}
.note {
  margin-top: var(--s-3);
  max-width: var(--measure-cjk);
  color: var(--text-mute);
}
</style>
