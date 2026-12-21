<template>
  <div class="not-found">
    <h1>Page not found</h1>
    <p>This address is not part of the color picker.</p>
    <q-btn
      class="not-found__home"
      unelevated
      no-caps
      color="primary"
      to="/"
      label="Back to picker"
    />
  </div>
</template>

<style scoped>
.not-found {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 0.75rem;
  min-block-size: 100dvh;
  padding: 1.5rem;
  background: var(--surface);
  color: var(--text);
}

.not-found h1 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
  line-height: 1.2;
}

.not-found p {
  margin: 0;
  max-inline-size: 36ch;
  font-size: 1rem;
  line-height: 1.4;
}

.not-found__home {
  min-inline-size: var(--target-min);
  min-block-size: var(--target-min);
}

@media (pointer: coarse) {
  .not-found__home {
    min-inline-size: var(--target-touch);
    min-block-size: var(--target-touch);
  }
}
</style>
