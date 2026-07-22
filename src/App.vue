<script setup lang="ts">
  import DarkModeToggle from './components/DarkModeToggle.vue'
  import type { FlavourFamily } from './types/FlavourFamily.ts'
  import type { FlavourPairing } from './types/FlavourPairing.ts'
  import type { Ingredient } from './types/Ingredient.ts'
  import type { IngredientWithKeys } from './types/IngredientWithKeys.ts'
  import FlavourChart from './components/FlavourChart.vue'
  import FlavourDescription from './components/FlavourDescription.vue'
  import IngredientsList from './components/IngredientsList.vue'
  import FlavourPairingItem from './components/FlavourPairingItem.vue'
  import * as flavourData from './data/FlavourFamilies.json'
  import * as pairingData from './data/FlavourPairings.json'
  import * as ingredientData from './data/Ingredients.json'
  import { ref, onBeforeMount, onBeforeUnmount, watch } from 'vue';
  import FlavourRandomiser from './components/FlavourRandomiser.vue'
  import { getRecipesFromMealDbKeys } from './lib/mealDbClient.ts'

  const flavours = ref(flavourData.flavourFamilies as Array<FlavourFamily>)
  const flavourPairings = ref(pairingData.flavourPairings as Array<FlavourPairing>)
  const ingredientsList = ref(ingredientData.ingredients as Array<IngredientWithKeys>)

  const selectedFlavours = ref<Array<FlavourFamily>>([])
  const selectedIngredients = ref<Array<Ingredient>>([])
  const selectedPairings = ref<Array<FlavourPairing>>([])
  const selectedIngredientKeys = ref<Array<string>>([])

  onBeforeMount(() => {
    document.addEventListener("flavourSelected", onFlavourSelected as EventListener)
    document.addEventListener("selectedIngredientsChanged", onSelectedIngredientsChanged as EventListener)
    document.addEventListener("clearSelectedIngredients", onClearSelectedIngredients as EventListener)
    handleSelectedIngredientsChange()
  })

  onBeforeUnmount(() => {
    document.removeEventListener("flavourSelected", onFlavourSelected as EventListener)
    document.removeEventListener("selectedIngredientsChanged", onSelectedIngredientsChanged as EventListener)
    document.removeEventListener("clearSelectedIngredients", onClearSelectedIngredients as EventListener)
  })

  watch(selectedIngredients, (newValue) => {
    localStorage.setItem('selectedIngredients', JSON.stringify(newValue));
  }, { deep: true });


  const onFlavourSelected = (event: Event) => {
    const flavourSelectedEvent = event as CustomEvent<string>
    const filteredFlavour = flavours.value.find(f => f.key === flavourSelectedEvent.detail)

    if (filteredFlavour) {
      const selectedIndex = selectedFlavours.value.findIndex(flavour => flavour.key === filteredFlavour.key)
      if (selectedIndex >= 0) {
        selectedFlavours.value.splice(selectedIndex, 1)
      } else {
        selectedFlavours.value.push(filteredFlavour)
      }
      selectedFlavours.value.sort((a, b) => a.name.localeCompare(b.name))
    }
  }

  const onSelectedIngredientsChanged = () => {
    handleSelectedIngredientsChange()
  }

  const onClearSelectedIngredients = () => {
    selectedIngredients.value = []
    selectedPairings.value = []
    selectedIngredientKeys.value = []
  }

  function getFlavourPairings(selectedIngredients: Array<Ingredient>): Array<FlavourPairing> {
    const pairings: Array<FlavourPairing> = []
    for (let i = 0; i < selectedIngredients.length; i++) {
      for (let j = i + 1; j < selectedIngredients.length; j++) {
        const pairingKey = `${selectedIngredients[i].key}-${selectedIngredients[j].key}`
        const pairing = flavourPairings.value.find(p => p.key === pairingKey)
        if (pairing) {
          pairings.push(pairing)
        }
      }
    }
    return pairings
  }

  function getSelectedIngredientKeys(selectedIngredients: Array<Ingredient>): Array<string> {
    const dbKeys: Array<string> = []
    selectedIngredients.forEach(ingredient => {
      const key = pickRandomKeyFromIngredient(ingredient)
      if (key) {
        dbKeys.push(key)
      }
    })
    return dbKeys
  }

  function pickRandomKeyFromIngredient(ingredient: Ingredient): string | undefined {
    const filteredIngredient = ingredientsList.value.find(i => i.key === ingredient.key)
    if (!filteredIngredient) {
      console.warn(`No ingredient found with key: ${ingredient.key}`)
      return undefined
    }
    return filteredIngredient.mealDbKeys[Math.floor(Math.random() * filteredIngredient.mealDbKeys.length)]
  }

  function handleSelectedIngredientsChange() {
    if(localStorage.getItem('selectedIngredients')) {
      selectedIngredients.value = JSON.parse(localStorage.getItem('selectedIngredients') || '[]')
      selectedPairings.value = getFlavourPairings(selectedIngredients.value)
      selectedIngredientKeys.value = getSelectedIngredientKeys(selectedIngredients.value)
      fetchRecipes(getSelectedIngredientKeys(selectedIngredients.value))
    }
  }

  function fetchRecipes(keys: Array<string>) {
    if (keys.length > 0) {
      getRecipesFromMealDbKeys(keys)
        .then(recipes => {
          console.log('Fetched recipes:', recipes)
        })
        .catch(error => {
          console.error('Error fetching recipes:', error)
        })
    }
  }
</script>

<template>
  <header>
    <h1>flavour.io</h1>
    <h3>A flavour mapping tool inspired by Niki Segnit's <i>The Flavour Thesaurus</i></h3>
  </header>
  <main>
    <v-container>
      <v-row>
        <v-col cols="12" class="d-flex justify-left">
          <IngredientsList :ingredients="selectedIngredients" />
        </v-col>
      </v-row>
      <v-row density="compact">
        <v-col v-for="pairing in selectedPairings" :key="pairing.key" cols="auto">
          <FlavourPairingItem :pairing="pairing" />
        </v-col>
      </v-row>
      <v-row>
        <v-col cols="12" class="d-flex justify-left">
          <FlavourRandomiser />
        </v-col>
      </v-row>
      <v-row>
        <v-col cols="8" class="d-flex justify-left">
          <FlavourChart :data="flavours" />
        </v-col>
        <v-col cols="4" class="d-flex justify-left">
            <TransitionGroup class="list-wrapper" name="list" tag="div">
              <FlavourDescription
                v-for="flavour in selectedFlavours"
                :key="flavour.key"
                :flavourFamily="flavour"
              />
            </TransitionGroup>
        </v-col>
    </v-row>
    </v-container>
  </main>
  <footer>
    <v-container>
      <v-row>
        <v-col class="d-flex justify-end">
          <DarkModeToggle />
        </v-col>
      </v-row>
    </v-container>
  </footer>
</template>

<style scoped>
  .list-enter-active,
  .list-leave-active {
    transition: all 0.5s ease;
  }
  .list-enter-from,
  .list-leave-to {
    opacity: 0;
    transform: translateY(30px);
  }
  .list-move {
    transition: transform 0.5s ease;
  }
  /* ensures the text width doesn't change as fading out from absolute positioning  */
  .list-wrapper {
    position: relative;
    top: 10vh;
    width: 100%;
    max-height: 60vh;
    overflow-y: auto;
    -webkit-mask-image: linear-gradient(180deg, transparent 10%, black 90%, transparent 10%);
    mask-image: linear-gradient(180deg, transparent 0%, black 10%, black 90%, transparent 100%);
    padding-right: 1rem;
    padding-top: 1rem;
    padding-bottom: 1rem;
  }
  .list-leave-active {
    position: absolute;
    left: 0;
    right:0;
    box-sizing: border-box;
  }
</style>
