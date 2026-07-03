<script setup lang="ts">
  import { useDark } from '@vueuse/core'

  const isDark = useDark({ storageKey: 'vueuse-color-scheme' })
</script>

<template>
  <div class="toggle">
    <span class="toggle-label">{{ isDark ? 'Dark Mode' : 'Light Mode' }}</span>
    <label class="switch">
      <input id="dark-mode-toggle" type="checkbox" v-model="isDark" />
      <span class="slider"></span>
    </label>
  </div>
</template>

<style scoped>

</style>
