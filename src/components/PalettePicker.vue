<template>
  <div class="picker-shell">
    <div class="picker-stage">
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

      <q-btn
        class="picker-shell__add"
        fab
        size="xl"
        icon="add"
        aria-label="Add to palette"
        :style="[{ backgroundColor: formats.hex }, { color: 'contrast-color(' + formats.hex + ')' }]"
        @click="addColorToPalette"
      >
        <q-tooltip> Add to palette </q-tooltip>
      </q-btn>
    </div>

    <ColorReadout v-model="color" />

    <p class="visually-hidden" aria-live="polite">{{ addStatus }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref } from 'vue';
import ColorReadout from '@/components/ColorReadout.vue';
import { usePaletteStore } from '@/stores/palette-store';
import { formatColor } from '@/utils/color-formats';
import {
  useColor,
  ColorAreaRoot,
  ColorAreaArea,
  ColorAreaGradient,
  ColorAreaThumb,
} from '@urcolor/vue';

const { color } = useColor('hsl(210, 80%, 50%)');
const formats = computed(() => formatColor(color.value));
const addStatus = ref('');

async function addColorToPalette() {
  const palette = usePaletteStore();
  const hex = formats.value.hex;
  palette.addColor(formats.value.hsl);
  addStatus.value = '';
  await nextTick();
  addStatus.value = `Added ${hex} to palette.`;
}
</script>

<style scoped>
.picker-shell {
  position: relative;
  display: grid;
  grid-template-rows: minmax(var(--plane-min), 1fr) auto;
  inline-size: 100%;
  min-block-size: calc(100dvh - var(--header-height));
}

.picker-stage {
  position: relative;
  min-block-size: var(--plane-min);
}

.palette-picker {
  position: relative;
  display: block;
  block-size: 100%;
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
    0 0 0 1px rgb(0 0 0 / 0.3),
    0 2px 4px rgb(0 0 0 / 0.3);

  &:focus-visible {
    box-shadow:
      0 0 0 1px rgb(0 0 0 / 0.3),
      0 0 0 3px rgb(66 153 225 / 0.6);
  }
}

.picker-shell__add {
  position: absolute;
  inset-inline-end: 1.125rem;
  inset-block-end: 1.125rem;
}
</style>
