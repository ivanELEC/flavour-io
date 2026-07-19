<script setup lang="ts">
  import type { PropType } from 'vue';
  import type { FlavourFamily } from '../types/FlavourFamily';
  import InlineSvg from 'vue-inline-svg';
  import plusIcon from '@/assets/plus-icon.svg';
  const props = defineProps({
    flavourFamily: {
      type: Object as PropType<FlavourFamily>,
      required: true,
    },
  })
  import { computed } from 'vue'

  const tag = computed(() => props.flavourFamily.name.toLowerCase().replace(/\s+/g, '-'))
</script>

<template>
  <div :id="`flavour-list-${tag}-container`" class="flavour-list">
    <h5 :id="`flavour-list-${tag}-subheading`">Think:</h5>
    <ul :id="`flavour-list-${tag}-items`">
      <li v-for="(ingredient, index) in props.flavourFamily.ingredients" :key="index">
        {{ ingredient.name }}
        <InlineSvg class="base-icon" :src="plusIcon" width="12" height="12" />
      </li>
    </ul>
  </div>
</template>

<style scoped>
  .flavour-list {
    margin-bottom: 2rem;
  }
  .base-icon {
    fill: var(--color-text);
    vertical-align: middle;
  }
</style>
