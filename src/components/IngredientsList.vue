<script setup lang="ts">
  import type { PropType } from 'vue';
  import type { Ingredient } from '../types/Ingredient.ts';
  import IngredientItem from './IngredientItem.vue';

  const props = defineProps({
    ingredients: {
      type: Array as PropType<Array<Ingredient>>,
      required: true,
    },
  })
</script>

<template>
  <div v-if="props.ingredients.length > 0">
    <h4>I want to cook...
      <span v-if="props.ingredients.length > 3">
        <IngredientItem :ingredient="props.ingredients[0]" /> with
         <IngredientItem :ingredient="props.ingredients[1]" /> ,
         <template v-for="ingredient in props.ingredients.slice(2, props.ingredients.length - 2)" v-bind:key="ingredient.key">
           <IngredientItem :ingredient="ingredient"/>,
         </template>
         <IngredientItem :ingredient="props.ingredients[props.ingredients.length - 2]" /> and <IngredientItem :ingredient="props.ingredients[props.ingredients.length - 1]" />
      </span>
      <span v-else-if="props.ingredients.length === 3">
        <IngredientItem :ingredient="props.ingredients[0]" /> with <IngredientItem :ingredient="props.ingredients[1]" /> and <IngredientItem :ingredient="props.ingredients[2]" />
      </span>
      <span v-else-if="props.ingredients.length === 2">
        <IngredientItem :ingredient="props.ingredients[0]" /> with <IngredientItem :ingredient="props.ingredients[1]" />
      </span>
      <span v-else-if="props.ingredients.length === 1">
        <IngredientItem :ingredient="props.ingredients[0]" />
      </span>
    </h4>
  </div>
</template>

<style scoped>
</style>
