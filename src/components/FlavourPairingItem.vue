<script setup lang="ts">
  import type { PropType } from 'vue';
  import type { FlavourPairing } from '@/types/FlavourPairing.ts';
  import flavourData from '../data/FlavourFamilies.json';
  import type { FlavourFamily } from '../types/FlavourFamily.ts';
  import { computed } from 'vue'

  const props = defineProps({
    pairing: {
      type: Object as PropType<FlavourPairing>,
      required: true,
    }
  })
  const flavours = flavourData.flavourFamilies as Array<FlavourFamily>
  const ingredients = computed(() => flavours.flatMap(f => {
    return f.ingredients.map(i => ({ ...i, colour: f.colour }))
  }))
  const ingredient1 = computed(() => props.pairing.ingredients[0] ? ingredients.value.find(f => f.key === props.pairing.ingredients[0]) : null)
  const ingredient2 = computed(() => props.pairing.ingredients[1] ? ingredients.value.find(f => f.key === props.pairing.ingredients[1]) : null)

</script>

<template>
  <div v-if="pairing" class="flavour-pairing">
    <h5 class="tooltip">
      <span class="tooltip-text">"{{pairing.description}}"</span>
      <span class="flavour-pair-item" :style="{ textDecorationColor: ingredient1?.colour }">{{ ingredient1?.name }}</span>
      with
      <span class="flavour-pair-item" :style="{ textDecorationColor: ingredient2?.colour }">{{ ingredient2?.name }}</span>
    </h5>
  </div>
</template>

<style scoped>
  .flavour-pairing {
    margin-right: 10px;
    border-width: 2px;
    border-style: dotted;
    padding-inline: 5px;
  }
  .flavour-pair-item {
    text-decoration: underline;
    text-decoration-thickness: 3px;
  }

  /* tooltip code inspired from: https://www.w3schools.com/css/css_tooltip.asp */
  .tooltip {
    position: relative;
    display: inline-block;
    cursor: pointer;
  }

  .tooltip-text {
    visibility: hidden;
    font-style: italic;
    background-color: var(--color-text);
    opacity: 0.8;
    color: var(--color-background);
    text-align: center;
    padding: 5px 0;
    position: absolute;
    top: 100%;
    min-width: 600px;
    max-height: 150px;
    z-index: 1;
    overflow-y: auto;
    scrollbar-color: var(--color-background) transparent;
    padding: 5px;
  }

  .tooltip:hover .tooltip-text {
    visibility: visible;
  }
</style>
