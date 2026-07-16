<script setup lang="ts">
import type { PropType } from 'vue';
  const props = defineProps({
    ingredients: {
      type: Array as PropType<string[]>,
      required: true,
    },
  })

</script>

<template>

  <h4>I want to cook...
    <span v-if="props.ingredients.length > 3" class="flavour-list">
      {{ props.ingredients[0] }} with {{ props.ingredients[1] }}, <span v-for="(ingredient, index) in props.ingredients.slice(2, props.ingredients.length - 1)" :key="index">{{ ingredient }}</span> and {{ props.ingredients[props.ingredients.length - 1] }}
    </span>
    <span v-if="props.ingredients.length === 3" class="flavour-list">
      {{ props.ingredients[0] }} with {{ props.ingredients[1] }} and {{ props.ingredients[2] }}
    </span>
    <span v-else-if="props.ingredients.length === 2" class="flavour-list">
      {{ props.ingredients[0] }} with {{ props.ingredients[1] }}
    </span>
    <span v-else-if="props.ingredients.length === 1" class="flavour-list">
      {{ props.ingredients[0] }}
    </span>
  </h4>
</template>

<style scoped>
</style>
