<template>
  <q-list>
    <q-item v-for="item in colors" :key="item.color">
      <q-item-section avatar>
        <q-avatar rounded size="24px" :style="{ backgroundColor: item.color }" />
      </q-item-section>
      <q-item-section>
        <q-item-label>{{ item.color }}</q-item-label>
      </q-item-section>
    </q-item>
  </q-list>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { usePaletteStore } from '@/stores/palette-store';

const { colors } = storeToRefs(usePaletteStore());
</script>
