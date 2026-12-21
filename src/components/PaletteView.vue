<template>
  <q-list>
    <q-item-label header>My Palette</q-item-label>
    <p v-if="colors.length === 0" class="palette-empty">
      No colors saved yet. Pick a color, then use Add to palette.
    </p>
    <q-item v-for="(item, index) in colors" :key="item.id" class="palette-row">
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
            class="palette-row__copy"
            flat
            no-caps
            :label="copiedId === item.id ? 'Copied' : 'Copy hex'"
            :aria-label="rowActionLabel('Copy hex', item, index)"
            @click="copyPaletteColor(item)"
          />
        </div>
        <p
          class="palette-row__status"
          :class="{ 'palette-row__status--idle': statusFor(item.id) === '' }"
          aria-live="polite"
        >
          {{ statusFor(item.id) }}
        </p>
      </q-item-section>
      <q-item-section side>
        <q-btn
          class="palette-row__remove"
          icon="remove"
          :aria-label="rowActionLabel('Remove', item, index)"
          @click="removeColorFromPalette(item.id)"
        />
      </q-item-section>
    </q-item>
  </q-list>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { storeToRefs } from 'pinia';
import { usePaletteStore, type PaletteColor } from '@/stores/palette-store';
import { copyText, formatColorValue } from '@/utils/color-formats';

const { colors } = storeToRefs(usePaletteStore());
const copiedId = ref<string | null>(null);
const failedId = ref<string | null>(null);
let copyTimer: ReturnType<typeof setTimeout> | undefined;

function formatsFor(value: string) {
  return formatColorValue(value);
}

function rowActionLabel(action: string, item: PaletteColor, index: number) {
  const hex = formatsFor(item.color)?.hex ?? item.color;
  return `${action} ${hex}, item ${index + 1}`;
}

function statusFor(id: string) {
  if (failedId.value === id) {
    return 'Copy failed. Select the value and copy it manually.';
  }
  if (copiedId.value === id) {
    return 'Copied hex.';
  }
  return '';
}

async function copyPaletteColor(item: PaletteColor) {
  const hex = formatsFor(item.color)?.hex ?? item.color;
  const copied = await copyText(hex);
  failedId.value = copied ? null : item.id;
  copiedId.value = copied ? item.id : null;
  window.clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    copiedId.value = null;
    failedId.value = null;
  }, 2000);
}

function removeColorFromPalette(id: string) {
  const palette = usePaletteStore();
  palette.removeColor(id);
}
</script>

<style scoped>
.palette-empty {
  margin: 0;
  padding: 0.25rem 1rem 1rem;
  color: var(--text);
  font-size: 0.875rem;
  line-height: 1.4;
}

.q-list :deep(.q-item__label--header) {
  color: var(--text);
}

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

.palette-row__copy,
.palette-row__remove {
  min-inline-size: var(--target-min);
  min-block-size: var(--target-min);
}

@media (pointer: coarse) {
  .palette-row__copy,
  .palette-row__remove {
    min-inline-size: var(--target-touch);
    min-block-size: var(--target-touch);
  }
}

.palette-row__status {
  min-block-size: 1.1rem;
  margin: 0.15rem 0 0;
  color: var(--text);
  font-size: 0.75rem;
}

.palette-row__status--idle {
  min-block-size: 0;
  margin: 0;
}

.palette-row :deep(.q-item__label--caption) {
  color: var(--text);
}
</style>
