<script setup lang="ts">
  import DarkModeToggle from './components/DarkModeToggle.vue'
  import FlavourDescription from './components/FlavourDescription.vue'
  import type { FlavourFamily } from './types/FlavourFamily.ts'
  import FlavourChart from './components/FlavourChart.vue'
  import * as data from './data/FlavourFamilies.json'
  import { ref, onMounted, onBeforeUnmount } from 'vue';

  const flavours = ref(data.flavourFamilies as Array<FlavourFamily>)
  const selectedFlavourKey = ref<string | null>(null)
  const selectedFlavour = ref<FlavourFamily>({
    key: '',
    name: '',
    description: '',
    ingredients: [],
    colour: ''
  })

  const onFlavourSelected = (event: Event) => {
    const flavourSelectedEvent = event as CustomEvent<string>
    selectedFlavourKey.value = flavourSelectedEvent.detail
    const filteredFlavour = flavours.value.find(f => f.key === flavourSelectedEvent.detail)
    selectedFlavour.value = {
      key: filteredFlavour?.key,
      name: filteredFlavour?.name,
      description: filteredFlavour?.description,
      ingredients: filteredFlavour?.ingredients || [],
      colour: filteredFlavour?.colour
    } as FlavourFamily
  }

  onMounted(() => {
    document.addEventListener("flavourSelected", onFlavourSelected as EventListener)
  })

  onBeforeUnmount(() => {
    document.removeEventListener("flavourSelected", onFlavourSelected as EventListener)
  })
</script>

<template>
  <header>
    <h1>flavour.io</h1>
    <h3>A flavour mapping tool inspired by Niki Segnit's <i>The Flavour Thesaurus</i></h3>
  </header>
  <main>
    <v-container>
      <v-row>
        <v-col cols="8" class="d-flex justify-left">
          <FlavourChart :data="flavours" />
        </v-col>
        <v-col cols="4" class="d-flex justify-left">
          <div v-if="selectedFlavourKey" class="selected-flavour">
            <FlavourDescription
              :key="selectedFlavourKey"
              :flavourFamily="selectedFlavour"
            />
          </div>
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
</style>
