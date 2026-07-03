<script setup lang="ts">
import type { PropType } from 'vue'
  const props = defineProps({
    flavourType: {
      type: String,
      required: true,
    },
    ingredients: {
      type: Array as PropType<string[]>,
      required: true,
    },
  })

  const tag = props.flavourType.toLowerCase().replace(/\s+/g, '-')

</script>

<template>
  <div :id="`flavour-list-${tag}-container`" class="flavour-list">
    <h4 :id="`flavour-list-${tag}-heading`">{{ props.flavourType }}</h4>
    <ul :id="`flavour-list-${tag}-items`">
      <li v-for="(ingredient, index) in props.ingredients" :key="index">{{ ingredient }}</li>
    </ul>
  </div>
</template>

<style scoped>
  .flavour-list {
    h4{
      text-decoration: underline;
    }
  }
</style>
