<script setup lang="ts">
  import DarkModeToggle from './components/DarkModeToggle.vue'
import FlavourAtlas from './components/FlavourAtlas.vue';
</script>

<template>
  <header>
    <h1>flavour.io</h1>
    <h3>A flavour mapping tool inspired by Niki Segnit's <i>The Flavour Thesaurus</i></h3>
  </header>
  <main>
    <FlavourAtlas></FlavourAtlas>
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
