<template>
  <q-list>
    <q-item-label header>My Palette</q-item-label>
    <q-item v-for="item in colors" :key="item.color">
      <q-item-section avatar>
        <q-avatar rounded size="xl" :style="{ backgroundColor: item.color }" />
      </q-item-section>
      <q-item-section>
        <q-item-label>{{ item.color }}</q-item-label>
      </q-item-section>
      <q-item-section side>
        <q-btn @click="removeColorFromPalette(item.color)" size="sm" icon="remove" />
      </q-item-section>
    </q-item>
  </q-list>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { usePaletteStore } from '@/stores/palette-store';

const { colors } = storeToRefs(usePaletteStore());

function removeColorFromPalette(color: string) {
  const palette = usePaletteStore();
  palette.removeColor(color);
}
</script>
