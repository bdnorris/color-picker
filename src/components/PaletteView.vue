<template>
  <q-item>
    <q-item-section avatar>
      <q-avatar rounded size="24px" :style="{ backgroundColor: color }" />
    </q-item-section>
    <q-item-section>
      <q-item-label>{{ color }}</q-item-label>
    </q-item-section>
  </q-item>
</template>

<script setup lang="ts">
export interface PaletteViewProps {
  color: string;
}

defineProps<PaletteViewProps>();
</script>
