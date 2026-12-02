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

  async function clearSelectedIngredients() {
    const emittedEvent = new CustomEvent("clearSelectedIngredients")
    await document.dispatchEvent(emittedEvent)
  }
</script>

<template>
  <div v-if="props.ingredients.length > 0" class="ingredients-list">
    <h4>I want to cook...
      <span v-if="props.ingredients.length > 3">
        <IngredientItem :ingredient="props.ingredients[0]!" /> with
         <IngredientItem :ingredient="props.ingredients[1]!" /> ,
         <template v-for="ingredient in props.ingredients.slice(2, props.ingredients.length - 2)" v-bind:key="ingredient.key">
           <IngredientItem :ingredient="ingredient"/>,
         </template>
         <IngredientItem :ingredient="props.ingredients[props.ingredients.length - 2]!" /> and <IngredientItem :ingredient="props.ingredients[props.ingredients.length - 1]!" />
      </span>
      <span v-else-if="props.ingredients.length === 3">
        <IngredientItem :ingredient="props.ingredients[0]!" /> with <IngredientItem :ingredient="props.ingredients[1]!" /> and <IngredientItem :ingredient="props.ingredients[2]!" />
      </span>
      <span v-else-if="props.ingredients.length === 2">
        <IngredientItem :ingredient="props.ingredients[0]!" /> with <IngredientItem :ingredient="props.ingredients[1]!" />
      </span>
      <span v-else-if="props.ingredients.length === 1">
        <IngredientItem :ingredient="props.ingredients[0]!" />
      </span>
      <button @click="clearSelectedIngredients">Reset</button>
    </h4>
  </div>
</template>

<style scoped>
  /*
    typewriter animation inspired from:
    https://medium.com/@valentyn.vasylenko/typewriter-effect-with-alternating-text-in-pure-css3-72cf0c7e6c5
  */

  .ingredients-list {
    overflow: hidden;
    animation: typewriter;
    display: inline-block;
    position: relative;
    animation-duration: 4s;
    animation-fill-mode: forwards;
    animation-timing-function: steps(25, end);
  }

  @keyframes typewriter {
    0%{
      width: 0;
      white-space: nowrap;
      overflow: hidden;
    }
    20%, 80%, 100%{
      width: 100%;
    }
  }
</style>
