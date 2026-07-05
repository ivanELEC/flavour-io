<script setup lang="ts">
  import type { FlavourFamily } from '../types/FlavourFamily.ts'
  import FlavourList from './FlavourList.vue';
  import * as data from '../data/FlavourFamilies.json'
  import { ref } from 'vue';

  const flavours = ref(data.flavourFamilies as Array<FlavourFamily>)
</script>

<template>
  <FlavourList
    v-for="(flavour, index) in flavours"
    :key="index"
    :flavourFamily="flavour"
  />
</template>

<style scoped>
</style>
