<template>
  <section class="color-readout" aria-labelledby="current-color-heading">
    <div class="color-readout__swatch" :style="{ backgroundColor: formats.hex }" aria-hidden="true" />

    <div class="color-readout__body">
      <h2 id="current-color-heading" class="color-readout__heading">Current color</h2>

      <label class="lightness">
        <span class="lightness__label">Lightness</span>
        <ColorSliderRoot
          v-model="color"
          color-space="hsl"
          channel="l"
          as="div"
          class="lightness__slider"
        >
          <ColorSliderTrack as="div" class="lightness__track">
            <ColorSliderGradient as="div" class="lightness__gradient" />
            <ColorSliderThumb as="div" class="lightness__thumb" />
          </ColorSliderTrack>
        </ColorSliderRoot>
      </label>

      <ul class="format-list">
        <li v-for="row in formatRows" :key="row.id" class="format-row">
          <span class="format-row__label">{{ row.label }}</span>
          <code class="format-row__value">{{ row.value }}</code>
          <q-btn
            flat
            no-caps
            class="format-row__copy"
            :label="copyLabel(row.id)"
            :aria-label="`Copy ${row.label} ${row.value}`"
            @click="copyFormat(row.id, row.value)"
          />
        </li>
      </ul>

      <p class="color-readout__status" aria-live="polite">{{ copyStatus }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import type { Color } from '@urcolor/core';
import {
  ColorSliderRoot,
  ColorSliderTrack,
  ColorSliderGradient,
  ColorSliderThumb,
} from '@urcolor/vue';
import { copyText, formatColor } from '@/utils/color-formats';

type FormatId = 'hex' | 'rgb' | 'hsl';

const color = defineModel<Color>({ required: true });
const formats = computed(() => formatColor(color.value));
const copiedId = ref<FormatId | null>(null);
const copyFailed = ref(false);
let copyTimer: ReturnType<typeof setTimeout> | undefined;

const formatRows = computed(() => [
  { id: 'hex' as const, label: 'Hex', value: formats.value.hex },
  { id: 'rgb' as const, label: 'RGB', value: formats.value.rgb },
  { id: 'hsl' as const, label: 'HSL', value: formats.value.hsl },
]);

const copyStatus = computed(() => {
  if (copyFailed.value) {
    return 'Copy failed. Select the value and copy it manually.';
  }
  if (copiedId.value) {
    return `Copied ${copiedId.value.toUpperCase()}.`;
  }
  return '';
});

function copyLabel(id: FormatId) {
  return copiedId.value === id ? 'Copied' : 'Copy';
}

async function copyFormat(id: FormatId, value: string) {
  const copied = await copyText(value);
  copyFailed.value = !copied;
  copiedId.value = copied ? id : null;
  window.clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    copiedId.value = null;
    copyFailed.value = false;
  }, 2000);
}
</script>

<style scoped>
.color-readout {
  display: grid;
  grid-template-columns: 3.5rem minmax(0, 1fr);
  gap: 1rem;
  padding: 1rem 1.25rem 1.25rem;
  background: var(--surface);
  color: var(--text);
  border-block-start: 1px solid var(--border);
}

.color-readout__swatch {
  inline-size: 3.5rem;
  block-size: 3.5rem;
  border-radius: 0.5rem;
  box-shadow: inset 0 0 0 1px rgb(0 0 0 / 0.16);
}

.color-readout__heading {
  margin: 0 0 0.75rem;
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.3;
}

.lightness {
  display: grid;
  gap: 0.4rem;
  margin-block-end: 0.85rem;
}

.lightness__label {
  font-size: 0.875rem;
  font-weight: 600;
}

.lightness__slider {
  display: flex;
  align-items: center;
  inline-size: 100%;
  min-block-size: var(--target-min);
}

.lightness__track {
  position: relative;
  display: block;
  inline-size: 100%;
  block-size: var(--target-min);
  border-radius: 9999px;
}

.lightness__gradient {
  position: absolute;
  inset: 0;
  overflow: clip;
  border-radius: inherit;
}

.lightness__thumb {
  display: block;
  inline-size: var(--target-min);
  block-size: var(--target-min);
  border: 2px solid white;
  border-radius: 9999px;
  background: var(--surface);
  cursor: grab;
  box-shadow:
    0 0 0 1px rgb(0 0 0 / 0.3),
    0 2px 4px rgb(0 0 0 / 0.3);

  &:focus-visible {
    box-shadow:
      0 0 0 1px rgb(0 0 0 / 0.3),
      0 0 0 3px rgb(66 153 225 / 0.6);
  }
}

.format-list {
  display: grid;
  gap: 0.35rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.format-row {
  display: grid;
  grid-template-columns: 2.5rem minmax(0, 1fr) auto;
  align-items: center;
  gap: 0.75rem;
}

.format-row__label {
  font-size: 0.875rem;
  font-weight: 600;
}

.format-row__value {
  overflow-wrap: anywhere;
  font-family: inherit;
  font-variant-numeric: tabular-nums;
  font-size: 0.95rem;
}

.format-row__copy {
  min-inline-size: var(--target-min);
  min-block-size: var(--target-min);
}

.color-readout__status {
  min-block-size: 1.25rem;
  margin: 0.5rem 0 0;
  font-size: 0.875rem;
}

@media (width < 600px) {
  .color-readout {
    grid-template-columns: 1fr;
  }

  .color-readout__swatch {
    display: none;
  }
}

@media (pointer: coarse) {
  .lightness__slider,
  .lightness__track,
  .lightness__thumb {
    min-block-size: var(--target-touch);
  }

  .lightness__track,
  .lightness__thumb {
    block-size: var(--target-touch);
  }

  .lightness__thumb {
    inline-size: var(--target-touch);
    min-inline-size: var(--target-touch);
  }

  .format-row__copy {
    min-inline-size: var(--target-touch);
    min-block-size: var(--target-touch);
  }
}
</style>
