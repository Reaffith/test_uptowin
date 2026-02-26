<template>
  <div class="filters">
    <input
      :value="search"
      @input="(e) => handleSearch((e.target as HTMLInputElement)?.value)"
      placeholder="Search by name or email"
    />

    <BaseSelect
      :model-value="role"
      @update:model-value="$emit('update:role', $event)"
      :options="ALL_ROLES"
    />

    <BaseSelect
      :model-value="perPage"
      @update:model-value="$emit('update:perPage', Number($event))"
      :options="[10, 15, 20]"
    />
  </div>
</template>

<script setup lang="ts">
import { ALL_ROLES } from "~/constants";
import type { Roles } from "~/types";

defineProps<{ search: string; role: Roles | null; perPage: number | null }>();

const emits = defineEmits(["update:search", "update:role", "update:perPage"]);

const handleSearch = (val: string) => {
  emits("update:search", val);
};
</script>

<style scoped>
.filters {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.filters input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--bg);
  color: var(--fg);
  outline: none;
  transition: all 0.2s;
  font-size: 0.95rem;
}

.filters input::placeholder {
  color: var(--fg-muted);
}

.filters input:focus {
  border-color: var(--primary);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.12);
}

@media (max-width: 640px) {
  .filters {
    flex-wrap: wrap;
  }
}
</style>
