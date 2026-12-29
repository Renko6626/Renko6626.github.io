<script setup lang="ts">
defineProps<{ title: string; lead: string }>()
</script>

<template>
  <header>
    <div class="page-x copy">
      <h1 class="section-title">{{ title }}</h1>
      <p>{{ lead }}</p>
      <slot name="links" />
    </div>
    <div class="plate"><slot /></div>
  </header>
</template>

<style scoped>
.copy { padding-block: 1rem clamp(24px, 2.5vw, 52px); }
p { margin-top: .9em; max-width: 48em; font-size: clamp(16px, 1.2vw, 21px); text-wrap: pretty; }
</style>
