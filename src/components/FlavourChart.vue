<script setup lang="ts">
  import PieChart from '../lib/PieChart.ts'
  import type { FlavourFamily } from '../types/FlavourFamily.ts'
  import type { PropType } from 'vue';
  import { ref } from 'vue'

  const props = defineProps({
    data: {
      type: Array as PropType<Array<FlavourFamily>>,
      required: true,
    },
  })

  const chartData = props.data.map(flavour => ({
    name: flavour.name,
    value: flavour.ingredients.length,
    colour: flavour.colour
  }))

  const chart = ref(PieChart(chartData))
</script>

<template>
  <div id="flavour-chart" v-html="chart?.outerHTML"></div>
</template>

<style scoped>

</style>
