<script setup lang="ts">
  import type { PropType } from 'vue';
  import type { Ingredient } from '../types/Ingredient.ts';
  import flavourData from '../data/FlavourFamilies.json'
  import type { FlavourFamily } from '../types/FlavourFamily.ts';
  import { computed } from 'vue'

  const props = defineProps({
    ingredient: {
      type: Object as PropType<Ingredient>,
      required: true,
    },
  })
  const flavours = flavourData.flavourFamilies as Array<FlavourFamily>
  const ingredientColor = computed(() => flavours.find(f => f.key === props.ingredient.flavourKey)?.colour || 'black')
</script>

<template>
  <span class="ingredient-item" :style="{ textDecorationColor: ingredientColor }">
    {{ props.ingredient.name }}
  </span>
</template>

<style scoped>
  .ingredient-item {
    text-decoration: underline;
    text-decoration-thickness: 3px;
  }
</style>
