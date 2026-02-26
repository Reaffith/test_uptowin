<template>
  <div class="table-wrapper">
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>

          <th
            :class="[
              'sortable-header',
              { 'order-desc': order === 'desc', selected: sort === Sort.AGE },
            ]"
            @click="$emit('sort', Sort.AGE)"
          >
            Age
          </th>

          <th>Role</th>

          <th
            :class="[
              'sortable-header',
              {
                'order-desc': order === 'desc',
                selected: sort === Sort.CREATED,
              },
            ]"
            @click="$emit('sort', Sort.CREATED)"
          >
            Created
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td>{{ user.name }}</td>
          <td>{{ user.email }}</td>
          <td>{{ user.age }}</td>
          <td>{{ user.role }}</td>
          <td>
            {{ new Date(user.createdAt).toLocaleDateString() }}
          </td>
        </tr>
      </tbody>
    </table>

    <div v-if="users.length === 0" class="empty-state">
      <p>Nothing is found :(</p>
    </div>

    <Loader v-if="loading" />
  </div>
</template>

<script setup lang="ts">
import { Sort, type User } from "~/types";
import Loader from "./Loader.vue";

const props = defineProps<{
  users: User[];
  order: string;
  sort: Sort | null;
  loading?: boolean;
}>();
const emit = defineEmits(["sort"]);
</script>

<style scoped>
.table-wrapper {
  max-height: 520px;
  overflow: auto;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--bg);
  position: relative;
}

table {
  width: 100%;
  border-collapse: collapse;
  min-width: 640px;
}

thead th {
  background: var(--bg-alt);
  text-align: left;
  padding: 12px 14px;
  color: var(--fg);
  border: 1px solid var(--border);
  border-bottom: 1px solid var(--primary);
  font-weight: 500;
}

.sortable-header {
  cursor: pointer;
  background: var(--primary-light);
  transition: color 0.3s;
  font-weight: 600;
  user-select: none;
  transition: all 0.15s ease;
  position: relative;
  padding-right: 28px;
  color: var(--primary);
}

.sortable-header::after {
  content: ">";
  position: absolute;
  right: 10px;
  font-size: 18px;
  opacity: 0;
  transition:
    transform 0.2s ease,
    opacity 0.2s ease;
}

.sortable-header.selected {
  color: var(--primary);
}

.sortable-header.selected::after {
  opacity: 1;
}

.sortable-header.selected::after {
  transform: rotate(-90deg);
}

.sortable-header.selected.order-desc::after {
  transform: rotate(90deg);
}

.sortable-header:hover {
  background: var(--primary-light);
  opacity: 0.8;
}

tbody td {
  padding: 12px 14px;
  border: 1px solid var(--border);
  color: var(--fg);
  font-size: 14px;
}

tbody tr:hover {
  background: var(--bg-alt);
}

tbody tr:nth-child(even) {
  background: var(--bg);
}

.empty-state {
  text-align: center;
  padding: 20px;
  color: var(--fg-muted);
  font-size: 16px;
  white-space: nowrap;
}

.empty-state p {
  margin: 0;
}
</style>
