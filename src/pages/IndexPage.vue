<template>
  <q-page class="picker-page">
    <PalettePicker />
  </q-page>
</template>

<script setup lang="ts">
import PalettePicker from '../components/PalettePicker.vue';
</script>

<style scoped>
.picker-page {
  padding: 0;
  overflow: auto;
}
</style>
