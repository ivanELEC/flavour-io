<script setup lang="ts">
  import DarkModeToggle from './components/DarkModeToggle.vue'
  import FlavourList from './components/FlavourList.vue'
  import type { FlavourFamily } from './types/FlavourFamily.ts'
  import FlavourChart from './components/FlavourChart.vue'
  import * as data from './data/FlavourFamilies.json'
  import { ref } from 'vue';

  const flavours = ref(data.flavourFamilies as Array<FlavourFamily>)
</script>

<template>
  <header>
    <h1>flavour.io</h1>
    <h3>A flavour mapping tool inspired by Niki Segnit's <i>The Flavour Thesaurus</i></h3>
  </header>
  <main>
    <FlavourChart :data="flavours" />
    <FlavourList
      v-for="(flavour, index) in flavours"
      :key="index"
      :flavourFamily="flavour"
    />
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
