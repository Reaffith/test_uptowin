<template>
  <div class="container">
    <ThemeToggle />

    <UserFilters
      :search="search"
      :role="role"
      :perPage="perPage"
      @update:search="handleChangeSearch"
      @update:role="handleChangeRole"
      @update:perPage="handleChangePerPage"
    />

    <UserTable
      :users="paginatedUsers"
      :sort="sortBy"
      :order="sortDirection"
      :loading="isSearching"
      @sort="onSort"
    />

    <div v-if="totalPages > 1" class="pagination">
      <button @click="page--" :disabled="page === 1">Prev</button>

      <span>{{ page }} / {{ totalPages }}</span>

      <button @click="page++" :disabled="page === totalPages">Next</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { users } from "~/data/users";
import { useUsersTable } from "~/composables/useUsersTable";
import { useDebounceFn } from "@vueuse/core";
import type { Roles, Sort } from "~/types";

const {
  search,
  role,
  sortBy,
  sortDirection,
  page,
  perPage,
  paginatedUsers,
  totalPages,
} = useUsersTable(users);

function onSort(field: Sort) {
  if (sortBy.value === field) {
    sortDirection.value = sortDirection.value === "asc" ? "desc" : "asc";
  } else {
    sortBy.value = field;
    sortDirection.value = "asc";
  }
}

const isSearching = ref(false);

const applySearch = (val: string) => {
  search.value = val;
  page.value = 1;
  isSearching.value = false;
};

const debouncedApplySearch = useDebounceFn(applySearch, 300);

const handleChangePerPage = (value: number | null) => {
  perPage.value = value;
  page.value = 1;
};

const handleChangeSearch = (val: string) => {
  isSearching.value = true;
  debouncedApplySearch(val);
};

const handleChangeRole = (val: Roles | null) => {
  role.value = val;
};
</script>

<style scoped>
.container {
  max-width: 980px;
  margin: 18px auto;
  padding: 0 16px;
}

.pagination {
  margin-top: 12px;
  display: flex;
  gap: 8px;
  justify-content: center;
  align-items: center;
}

.pagination button {
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--bg);
  color: var(--fg);
  cursor: pointer;
  transition: all 0.2s;
}

.pagination button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.pagination button:hover:not(:disabled) {
  background: var(--bg-alt);
  border-color: var(--primary);
}

.pagination button:active:not(:disabled) {
  transform: translateY(1px);
}

@media (max-width: 640px) {
  .pagination {
    justify-content: center;
    gap: 12px;
    flex-wrap: wrap;
  }
}
</style>
