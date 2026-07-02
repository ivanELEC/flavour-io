<script setup lang="ts">
  import { useToggle, useDark } from '@vueuse/core'

  const isDark = useDark({ storageKey: 'vueuse-color-scheme' })
  const toggleDark = useToggle(isDark)
</script>

<template>
  <button @click="toggleDark()">
    <span class="ml-2">{{ isDark ? 'Dark' : 'Light' }}</span>
  </button>
</template>
