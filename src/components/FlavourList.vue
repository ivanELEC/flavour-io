<script setup lang="ts">
  import type { PropType } from 'vue';
  import type { FlavourFamily } from '../types/FlavourFamily';
  import type { Ingredient } from '../types/Ingredient';
  import InlineSvg from 'vue-inline-svg';
  import plusIcon from '@/assets/plus-icon.svg';
  import minusIcon from '@/assets/minus-icon.svg';
  import { computed, onMounted, ref, watch, onBeforeMount, onBeforeUnmount } from 'vue'

  const props = defineProps({
    flavourFamily: {
      type: Object as PropType<FlavourFamily>,
      required: true,
    },
  })

  const selectedIngredients = ref<Ingredient[]>([]);

  onMounted(() => {
    if(localStorage.getItem('selectedIngredients')) {
      selectedIngredients.value = JSON.parse(localStorage.getItem('selectedIngredients') || '[]')
    }
  });

  watch(selectedIngredients, (newValue) => {
    localStorage.setItem('selectedIngredients', JSON.stringify(newValue));
  }, { deep: true });

  const tag = computed(() => props.flavourFamily.name.toLowerCase().replace(/\s+/g, '-'))

  const toggleIngredient = async (ingredient: Ingredient) => {
    const storedIngredients = localStorage.getItem('selectedIngredients');
    if (storedIngredients) {
      selectedIngredients.value = JSON.parse(storedIngredients);
    }
    const index = selectedIngredients.value.findIndex(i => i.key === ingredient.key)
    if (index === -1) {
      await selectedIngredients.value.push(ingredient)
    } else {
      await selectedIngredients.value.splice(index, 1)
    }
    console.log(selectedIngredients.value)
    const emittedEvent = new CustomEvent("selectedIngredientsChanged")
    await document.dispatchEvent(emittedEvent)
  }

  function isIngredientSelected(ingredientKey: string): boolean {
    return selectedIngredients.value.some(i => i.key === ingredientKey);
  }

  const onClearSelectedIngredients = () => {
    selectedIngredients.value = []
  }

  onBeforeMount(() => {
    document.addEventListener("clearSelectedIngredients", onClearSelectedIngredients as EventListener)
  })

  onBeforeUnmount(() => {
    document.removeEventListener("clearSelectedIngredients", onClearSelectedIngredients as EventListener)
  })
</script>

<template>
  <div :id="`flavour-list-${tag}-container`" class="flavour-list">
    <h5 :id="`flavour-list-${tag}-subheading`">Think:</h5>
    <ul :id="`flavour-list-${tag}-items`">
      <li :id="ingredient.key" class="flavour-item" @click="toggleIngredient(ingredient)" v-for="(ingredient, index) in props.flavourFamily.ingredients" :key="index">
        {{ ingredient.name }}
        <span v-if="isIngredientSelected(ingredient.key)">
          <InlineSvg  class="interactive-icon" :src="minusIcon" width="12" height="12" />
        </span>
        <span v-else>
          <InlineSvg class="interactive-icon" :src="plusIcon" width="12" height="12" />
        </span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
  .flavour-list {
    margin-bottom: 2rem;
  }

  .flavour-item {
    cursor: pointer;
  }

  .flavour-item:hover {
    text-decoration: underline;
  }

  .interactive-icon {
    fill: var(--color-text);
    vertical-align: middle;
  }
</style>
