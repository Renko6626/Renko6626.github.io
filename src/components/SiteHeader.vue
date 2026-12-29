<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import LocaleSwitch from './LocaleSwitch.vue'

const { t } = useI18n()
const sections = ['home', 'research', 'notes', 'teaching', 'offbeat']
</script>

<template>
  <header class="page-x">
    <nav :aria-label="t('nav.sections')">
      <RouterLink v-for="section in sections" :key="section" :to="{ name: section }" :class="section">
        {{ t('nav.' + section) }}
      </RouterLink>
    </nav>
    <LocaleSwitch />
  </header>
</template>

<style scoped>
header, nav { display: flex; align-items: center; }
header { justify-content: space-between; gap: 16px; padding-block: clamp(22px, 2.2vw, 44px); }
nav { gap: clamp(24px, 2.85vw, 70px); }
nav a {
  color: #d2d2cc;
  white-space: nowrap;
  font-size: clamp(15px, 1.16vw, 20px);
  padding-block: 8px;
}
nav .offbeat { color: var(--text-mute); }
nav a:hover { color: var(--accent); }
nav .router-link-active {
  color: var(--text);
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: .5em;
  text-decoration-color: var(--accent);
}
@media (max-width: 800px) {
  header { gap: 12px; padding-block: 12px; }
  nav { gap: clamp(8px, 3vw, 24px); }
  nav:lang(en) { gap: clamp(5px, 10vw - 28px, 24px); }
  nav a { font-size: clamp(13px, 3.65vw, 16px); }
  nav a:lang(en) { font-size: clamp(12px, 3.25vw, 16px); }
}
@media (max-width: 360px) {
  header:lang(en) { padding-inline: 12px; }
  nav a:lang(en) { letter-spacing: -.02em; }
}
</style>
