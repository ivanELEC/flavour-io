<script setup lang="ts">
  import { flavourFamilies } from '../data/FlavourFamilies.json'
  import { ref } from 'vue';
  import type { Ingredient } from '../types/Ingredient';
  const ingredientCount = ref(1);
  const selectedIngredients = ref(JSON.parse(localStorage.getItem('selectedIngredients') || '[]') as Ingredient[]);
  const allIngredients = ref(flavourFamilies.flatMap(f => f.ingredients));

  const randomiseIngredients = async () => {
    const shuffled = allIngredients.value.sort(() => 0.5 - Math.random());
    selectedIngredients.value = shuffled.slice(0, ingredientCount.value);
    localStorage.setItem('selectedIngredients', JSON.stringify(selectedIngredients.value));
    const emittedEvent = new CustomEvent("selectedIngredientsChanged");
    await document.dispatchEvent(emittedEvent)
  };
</script>

<template>
  <input v-model="ingredientCount" type="number" :min="1" :max="allIngredients.length"/>
  <button @click="randomiseIngredients">Randomise</button>
</template>

<style scoped>
</style>
