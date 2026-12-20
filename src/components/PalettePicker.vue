<template>
  <ColorAreaRoot
    v-model="color"
    color-space="hsl"
    x-channel="h"
    y-channel="s"
    as="div"
    class="palette-picker"
    @change-end="colorChangedEnd"
  >
    <ColorAreaArea as="div" class="palette-picker__area">
      <ColorAreaGradient as="div" class="palette-picker__gradient" />
      <ColorAreaThumb as="div" class="palette-picker__thumb" />
    </ColorAreaArea>
  </ColorAreaRoot>
  <q-page-sticky position="bottom-right" :offset="[18, 18]">
    <q-btn @click="addColorToPalette" fab size="xl" icon="add" :style="[{ backgroundColor: useableColor }, { color: 'contrast-color(' + useableColor + ')' }]" />
  </q-page-sticky>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { Color } from '@urcolor/core';
import { usePaletteStore } from '@/stores/palette-store';
import {
  useColor,
  ColorAreaRoot,
  ColorAreaArea,
  ColorAreaGradient,
  ColorAreaThumb,
} from '@urcolor/vue';

const { color } = useColor('hsl(210, 80%, 50%)');
const useableColor = computed(() => convertColorToUseableHSL(color.value.coords));

function convertColorToUseableHSL(color: Array<number>) {
  const hue = roundToTwoDecimals(color[0] ?? 0);
  const saturation = roundToTwoDecimals((color[1] ?? 0) * 100);
  const lightness = roundToTwoDecimals((color[2] ?? 0) * 100);
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
}

function roundToTwoDecimals(value: number) {
  return Math.round(value * 100) / 100;
}

function colorChangedEnd(nextColor: Color) {
  color.value = nextColor;
}

function addColorToPalette() {
  const palette = usePaletteStore();
  palette.addColor(convertColorToUseableHSL(color.value.coords));
}

</script>

<style scoped>
.palette-picker {
  position: relative;
  display: block;
  inline-size: 100vw;
  block-size: calc(100dvh - var(--header-height));
  cursor: crosshair;
  touch-action: none;
  overflow: clip;
}

.palette-picker__area,
.palette-picker__gradient {
  position: absolute;
  inset: 0;
}

.palette-picker__thumb {
  position: absolute;
  inline-size: 2rem;
  block-size: 2rem;
  transform: var(--reka-slider-area-thumb-transform);
  border: 2px solid white;
  border-radius: 9999px;
  box-shadow:
    0 0 0 1px rgba(0, 0, 0, 0.3),
    0 2px 4px rgba(0, 0, 0, 0.3);

  &:focus-visible {
    box-shadow:
      0 0 0 1px rgba(0, 0, 0, 0.3),
      0 0 0 3px rgba(66, 153, 225, 0.6);
  }
}
</style>
