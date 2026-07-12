<script setup lang="ts">
  import DarkModeToggle from './components/DarkModeToggle.vue'
  import FlavourDescription from './components/FlavourDescription.vue'
  import type { FlavourFamily } from './types/FlavourFamily.ts'
  import FlavourChart from './components/FlavourChart.vue'
  import * as data from './data/FlavourFamilies.json'
  import { ref, onMounted, onBeforeUnmount } from 'vue';

  const flavours = ref(data.flavourFamilies as Array<FlavourFamily>)
  const selectedFlavours = ref<Array<FlavourFamily>>([])

  const onFlavourSelected = (event: Event) => {
    const flavourSelectedEvent = event as CustomEvent<string>
    const filteredFlavour = flavours.value.find(f => f.key === flavourSelectedEvent.detail)

    if (!filteredFlavour) {
      return
    }

    const selectedIndex = selectedFlavours.value.findIndex(flavour => flavour.key === filteredFlavour.key)
    if (selectedIndex >= 0) {
      selectedFlavours.value.splice(selectedIndex, 1)
    } else {
      selectedFlavours.value.push(filteredFlavour)
    }
    selectedFlavours.value.sort((a, b) => a.name.localeCompare(b.name))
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
          <div v-if="selectedFlavours.length" class="selected-flavour">
            <FlavourDescription
              v-for="flavour in selectedFlavours"
              :key="flavour.key"
              :flavourFamily="flavour"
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
