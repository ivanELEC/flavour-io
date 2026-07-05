<script setup lang="ts">
import type { PropType } from 'vue';
import type { FlavourFamily } from '../types/FlavourFamily'
  const props = defineProps({
    flavourFamily: {
      type: Object as PropType<FlavourFamily>,
      required: true,
    },
  })

  const tag = props.flavourFamily.name.toLowerCase().replace(/\s+/g, '-')

</script>

<template>
  <div :id="`flavour-list-${tag}-container`" class="flavour-list">
    <h4 :id="`flavour-list-${tag}-heading`">{{ props.flavourFamily.name }}</h4>
    <ul :id="`flavour-list-${tag}-items`">
      <li v-for="(ingredient, index) in props.flavourFamily.ingredients" :key="index">{{ ingredient }}</li>
    </ul>
  </div>
</template>

<style scoped>
  .flavour-list {
    h4{
      text-decoration: underline;
    }
  }
</style>
