<script setup lang="ts">
  import type { PropType } from 'vue';
  import type { Ingredient } from '../types/Ingredient.ts';
  import flavourData from '../data/FlavourFamilies.json'
  import { ref } from 'vue';
  import type { FlavourFamily } from '../types/FlavourFamily.ts';

  const props = defineProps({
    ingredient: {
      type: Object as PropType<Ingredient>,
      required: true,
    },
  })
  const flavours = ref(flavourData.flavourFamilies as Array<FlavourFamily>)
  const ingredientColor = flavours.value.find(f => f.ingredients.some(i => i.name === props.ingredient.name))?.colour || 'black'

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
