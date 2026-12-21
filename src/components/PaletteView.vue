<template>
  <q-list>
    <q-item-label header>My Palette</q-item-label>
    <q-item v-for="item in colors" :key="item.color" class="palette-row">
      <q-item-section avatar>
        <q-avatar rounded size="xl" :style="{ backgroundColor: item.color }" />
      </q-item-section>
      <q-item-section>
        <template v-if="formatsFor(item.color)">
          <q-item-label class="palette-row__hex">{{ formatsFor(item.color)?.hex }}</q-item-label>
          <q-item-label caption>{{ formatsFor(item.color)?.rgb }}</q-item-label>
          <q-item-label caption>{{ formatsFor(item.color)?.hsl }}</q-item-label>
        </template>
        <q-item-label v-else>{{ item.color }}</q-item-label>
        <div class="palette-row__actions">
          <q-btn
            flat
            dense
            no-caps
            :label="copiedColor === item.color ? 'Copied' : 'Copy hex'"
            :aria-label="`Copy hex ${formatsFor(item.color)?.hex ?? item.color}`"
            @click="copyPaletteColor(item.color)"
          />
        </div>
        <p class="palette-row__status" aria-live="polite">
          {{ statusFor(item.color) }}
        </p>
      </q-item-section>
      <q-item-section side>
        <q-btn
          size="sm"
          icon="remove"
          :aria-label="`Remove ${formatsFor(item.color)?.hex ?? item.color}`"
          @click="removeColorFromPalette(item.color)"
        />
      </q-item-section>
    </q-item>
  </q-list>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { storeToRefs } from 'pinia';
import { usePaletteStore } from '@/stores/palette-store';
import { copyText, formatColorValue } from '@/utils/color-formats';

const { colors } = storeToRefs(usePaletteStore());
const copiedColor = ref<string | null>(null);
const failedColor = ref<string | null>(null);
let copyTimer: ReturnType<typeof setTimeout> | undefined;

function formatsFor(value: string) {
  return formatColorValue(value);
}

function statusFor(value: string) {
  if (failedColor.value === value) {
    return 'Copy failed. Select the value and copy it manually.';
  }
  if (copiedColor.value === value) {
    return 'Copied hex.';
  }
  return '';
}

async function copyPaletteColor(value: string) {
  const hex = formatsFor(value)?.hex ?? value;
  const copied = await copyText(hex);
  failedColor.value = copied ? null : value;
  copiedColor.value = copied ? value : null;
  window.clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    copiedColor.value = null;
    failedColor.value = null;
  }, 2000);
}

function removeColorFromPalette(color: string) {
  const palette = usePaletteStore();
  palette.removeColor(color);
}
</script>

<style scoped>
.palette-row {
  align-items: flex-start;
}

.palette-row__hex {
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}

.palette-row__actions {
  margin-block-start: 0.35rem;
}

.palette-row__status {
  min-block-size: 1.1rem;
  margin: 0.15rem 0 0;
  color: var(--text);
  font-size: 0.75rem;
}

.palette-row :deep(.q-item__label--caption) {
  color: var(--text);
}
</style>
