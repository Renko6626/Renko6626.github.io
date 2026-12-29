<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { LOCALES, persistLocale, type Locale } from '@/i18n'

const { locale, t } = useI18n()

function choose(next: Locale) {
  locale.value = next
  persistLocale(next)
}
</script>

<template>
  <div class="switch" role="group" :aria-label="t('locale.label')">
    <button
      v-for="code in LOCALES"
      :key="code"
      type="button"
      class="opt"
      :class="{ on: locale === code }"
      :lang="code"
      :aria-label="t('locale.' + code)"
      :aria-pressed="locale === code"
      @click="choose(code)"
    >
      {{ code === 'zh' ? '中文' : 'EN' }}
    </button>
  </div>
</template>

<style scoped>
.switch { display: flex; align-items: center; gap: 14px; white-space: nowrap; }
.opt {
  padding: 8px 0;
  font: 500 .91rem var(--font-body);
  color: var(--text-mute);
}
.opt.on { color: var(--text); }
.opt:hover { color: var(--accent); }
@media (max-width: 540px) {
  .opt.on { display: none; }
  .opt { color: var(--text); font-size: 14px; }
}
</style>
