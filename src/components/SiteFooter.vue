<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const repo = 'https://github.com/Renko6626/Renko6626.github.io'
</script>

<template>
  <footer class="page-x flex flex-wrap gap-s3 justify-between">
    <a :href="repo" target="_blank" rel="noreferrer noopener">{{ t('footer.built') }}</a>
    <a :href="repo + '/tree/v0-legacy'" target="_blank" rel="noreferrer noopener">{{ t('footer.legacy') }}</a>
  </footer>
</template>

<style scoped>
footer {
  padding-block: 30px;
  color: var(--text-mute);
  font-size: var(--step--1);
}
a:hover { color: var(--text); }
</style>
