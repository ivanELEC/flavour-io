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
    <h5>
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
    border-color: var(--color-text);
    padding-inline: 5px;
  }
  .flavour-pair-item {
    text-decoration: underline;
    text-decoration-thickness: 3px;
  }
</style>
