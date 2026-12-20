<template>
  <ColorAreaRoot
    v-model="color"
    color-space="hsl"
    x-channel="h"
    y-channel="s"
    as="div"
    class="palette-picker"
  >
    <ColorAreaArea as="div" class="palette-picker__area">
      <ColorAreaGradient as="div" class="palette-picker__gradient" />
      <ColorAreaThumb as="div" class="palette-picker__thumb" />
    </ColorAreaArea>
  </ColorAreaRoot>
</template>

<script setup lang="ts">
import {
  useColor,
  ColorAreaRoot,
  ColorAreaArea,
  ColorAreaGradient,
  ColorAreaThumb,
} from '@urcolor/vue';

const { color } = useColor('hsl(210, 80%, 50%)');
</script>

<style scoped>
.palette-picker {
  position: relative;
  display: block;
  block-size: 100vw;
  inline-size: 100dvh;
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
  inline-size: 1.25rem;
  block-size: 1.25rem;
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
