<template>
  <button class="theme-toggle" @click="toggleTheme">
    <span v-if="theme === 'light'" class="icon">🌙</span>
    <span v-else class="icon">☀️</span>
  </button>
</template>

<script setup lang="ts">
import { useTheme } from "~/composables/useTheme";

const { theme, toggleTheme } = useTheme();
</script>

<style scoped>
.theme-toggle {
  position: fixed;
  top: 16px;
  right: 16px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: var(--bg);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  transition: all 0.3s ease;
  line-height: 1;
}

@media (max-width: 640px) {
    .theme-toggle {
        top: 66px;
    }
}

.theme-toggle:hover {
  background: var(--bg-alt);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.icon {
  font-size: 20px;
margin: 0;
}
</style>
