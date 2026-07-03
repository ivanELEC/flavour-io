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

</script>

<template>
  <div class="flavour-list">
    <h4>{{ props.flavourType }}</h4>
    <ul>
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
