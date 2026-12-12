<script setup>
import MissionCard from '../MissionCard.vue'
import { useSimulatorStore } from '@/stores/simulator'

defineProps({ missions: { type: Array, required: true } })
const store = useSimulatorStore()
</script>

<template>
  <fieldset>
    <legend class="sr-only">Typologie de mission</legend>
    <div class="grid gap-4 sm:grid-cols-2">
      <MissionCard v-for="m in missions" :key="m.id" v-model="store.mission" :mission="m" />
    </div>
  </fieldset>
</template>