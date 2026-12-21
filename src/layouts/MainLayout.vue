<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn
          class="menu-btn"
          flat
          round
          icon="menu"
          aria-label="Palette"
          :aria-expanded="leftDrawerOpen"
          aria-controls="palette-drawer"
          @click="toggleLeftDrawer"
        >
          <q-tooltip>Palette</q-tooltip>
        </q-btn>
        <q-toolbar-title>
          <h1 class="app-title">Color Picker</h1>
        </q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-drawer id="palette-drawer" v-model="leftDrawerOpen" show-if-above bordered>
      <q-no-ssr>
        <PaletteView />
      </q-no-ssr>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import PaletteView from '@/components/PaletteView.vue';

const leftDrawerOpen = ref(false);

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value;
}
</script>

<style scoped>
.app-title {
  margin: 0;
  font-size: inherit;
  font-weight: inherit;
  line-height: inherit;
  letter-spacing: inherit;
}
</style>
