<script setup lang="ts">
  import DarkModeToggle from './components/DarkModeToggle.vue'
import FlavourList from './components/FlavourList.vue';
</script>

<template>
  <header>
    <h1>flavour.io</h1>
    <h3>A flavour mapping tool inspired by Niki Segnit's <i>The Flavour Thesaurus</i></h3>
  </header>
  <main>
    <FlavourList flavourType="Sweet" :ingredients="['Chocolate', 'Vanilla', 'Caramel']" />
    <FlavourList flavourType="Savory" :ingredients="['Bacon', 'Mushroom', 'Cheese']" />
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
