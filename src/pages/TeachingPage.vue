<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import PageHeading from '@/components/PageHeading.vue'
import HandoutRow from '@/components/HandoutRow.vue'
import { useLocalized } from '@/composables/useLocalized'
import { profile } from '@/content/profile'
import { handouts, teachingContact } from '@/content/teaching'

const { t, locale } = useI18n()
const l = useLocalized()

// 讲义正文是中文的。英文态下明说，不让人下完才发现看不懂。
const cnOnly = computed(() => locale.value !== 'zh')
</script>

<template>
  <PageHeading :title="t('teaching.title')" :lead="t('teaching.lead')">
    <svg viewBox="0 0 300 300" aria-hidden="true">
      <g transform="rotate(-8 150 150)">
        <path d="M0 50L150 130V170L0 90Z" fill="var(--text)" />
        <path d="M150 130L300 145V185L150 170Z" fill="var(--accent)" />
        <path d="M150 130L0 210V250L150 170Z" fill="var(--aubergine)" />
      </g>
    </svg>
    <template #links>
      <a class="action practice" href="/pgre/">{{ t('teaching.practice') }} <span aria-hidden="true">↗</span></a>
    </template>
  </PageHeading>
  <p v-if="cnOnly" class="page-x notice">{{ t('teaching.cnOnly') }}</p>

  <p v-if="handouts.length === 0" class="page-x empty">{{ t('teaching.empty') }}</p>
  <ul v-else>
    <HandoutRow v-for="item in handouts" :key="item.id" :handout="item" />
  </ul>

  <section class="page-x contact">
    <h2>{{ t('teaching.contactLabel') }}</h2>
    <p class="note">{{ l(profile.teaching) }}</p>
    <p class="note">{{ l(teachingContact.note) }}</p>
    <ul v-if="teachingContact.channels.length" class="channels">
      <li v-for="c in teachingContact.channels" :key="c.value">
        <span class="channel-label">{{ l(c.label) }}</span>
        <a v-if="c.href" class="channel-value" :href="c.href">{{ c.value }}</a>
        <span v-else class="channel-value">{{ c.value }}</span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.notice {
  padding-top: var(--s-4);
  font-family: var(--font-mono);
  font-size: var(--step--1);
  color: var(--text-mute);
}
.empty {
  padding-block: var(--s-6);
  color: var(--text-mute);
}
svg { transform: scaleY(.34); }
.practice { margin-top: .75em; width: fit-content; }
.practice:hover { text-decoration: underline; text-underline-offset: .3em; }
.contact { padding-block: var(--s-5); }
.contact h2 { font-size: var(--step-1); }
.channels { max-width: var(--measure-cjk); }
.note {
  margin-block: var(--s-3);
  color: var(--text-mute);
}
.channels li {
  display: flex;
  align-items: baseline;
  gap: var(--s-4);
  padding-block: var(--s-2);
}
.channels li + li {
  border-top: 1px solid var(--hairline);
}
.channel-label {
  flex: none;
  min-width: 4.5rem;
  color: var(--text-mute);
  font-size: var(--step--1);
}
.channel-value {
  font-family: var(--font-mono);
  overflow-wrap: anywhere;
  user-select: all;
}
a.channel-value:hover {
  color: var(--text-mute);
}
</style>
