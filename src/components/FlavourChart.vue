<script setup lang="ts">
  import pieChart from '../lib/PieChart.ts'
  import type { FlavourFamily } from '../types/FlavourFamily.ts'
  import type { PropType } from 'vue';
  import { ref, onMounted } from 'vue'

  const chartId = 'flavour-chart'
  const props = defineProps({
    data: {
      type: Array as PropType<Array<FlavourFamily>>,
      required: true,
    },
  })

  const chartData = props.data.map(flavour => ({
    key: flavour.key,
    name: flavour.name,
    value: flavour.ingredients.length,
    colour: flavour.colour
  }))

  const chart = ref(pieChart(chartData))

  onMounted(() => {
    const chartContainer = document.getElementById(chartId)
    if (chartContainer && chart.value) {
      chartContainer.innerHTML = ''
      chartContainer.appendChild(chart.value)    }
  })
</script>

<template>
  <div :id="chartId" v-html="chart?.outerHTML"></div>
</template>

<style scoped>
</style>
