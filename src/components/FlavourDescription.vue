<script setup lang="ts">
  import type { PropType } from 'vue';
  import type { FlavourFamily } from '../types/FlavourFamily.ts'
  import FlavourList from './FlavourList.vue';

  const props = defineProps({
    flavourFamily: {
      type: Object as PropType<FlavourFamily>,
      required: true,
    },
  })

  const tag = props.flavourFamily.name.toLowerCase().replace(/\s+/g, '-')
</script>

<template>
  <div :id="`flavour-description-${tag}-container`" class="flavour-description">
    <h4 :id="`flavour-list-${tag}-heading`" class="flavour-heading">{{ props.flavourFamily.name }}</h4>
    <h6 :id="`flavour-list-${tag}-description`">{{ props.flavourFamily.description }}</h6>
    <br />
    <FlavourList :flavourFamily="props.flavourFamily"/>
  </div>
</template>

<style scoped>
  .flavour-heading {
    text-decoration: underline;
  }
</style>
