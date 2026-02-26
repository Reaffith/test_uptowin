<template>
  <select v-model="model" class="select">
    <option :value="null">All</option>
    <option v-for="option in options" :key="option" :value="option">
      {{ option }}
    </option>
  </select>
</template>

<script setup lang="ts">
defineProps<{ options: any[] }>();

const model = defineModel();
</script>

<style scoped>
.select {
  padding: 8px 15px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--bg);
  color: var(--fg);
  font-size: 0.95rem;
}

.select:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.12);
}
</style>
