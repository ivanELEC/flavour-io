<script setup lang="ts">
  import { useToggle, useDark } from '@vueuse/core'

  const isDark = useDark({ storageKey: 'vueuse-color-scheme' })
  const toggleDark = useToggle(isDark)
</script>

<template>
  <div class="toggle">
    <span class="toggle-label">{{ isDark ? 'Dark Mode' : 'Light Mode' }}</span>
    <label class="switch">
      <input @click="toggleDark()" type="checkbox" v-model="isDark" />
      <span class="slider"></span>
    </label>
  </div>
</template>

<style scoped>
  .toggle {
    display: inline-flex;
    align-items: center; /* vertical centering of text vs slider */
    gap: 0.5rem;
  }

  .toggle-label {
    line-height: 1; /* optional: removes baseline wobble */
  }
</style>
