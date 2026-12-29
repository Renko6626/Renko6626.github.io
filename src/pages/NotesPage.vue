<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PageHeading from '@/components/PageHeading.vue'
import RadialFigure from '@/components/RadialFigure.vue'
import NoteRow from '@/components/NoteRow.vue'
import { notes } from '@/content/notes'

const { t } = useI18n()
</script>

<template>
  <PageHeading :title="t('notes.title')" :lead="t('notes.lead')">
    <RadialFigure />
  </PageHeading>
  <ul>
    <NoteRow v-for="note in notes" :key="note.id" :note="note" />
  </ul>
</template>
