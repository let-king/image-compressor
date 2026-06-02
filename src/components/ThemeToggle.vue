<template>
  <button
    class="theme-toggle btn-icon"
    @click="toggleTheme"
    :aria-label="theme === 'light' ? '切换到暗色模式' : '切换到亮色模式'"
    :aria-pressed="theme === 'dark'"
  >
    <Transition name="icon-swap" mode="out-in">
      <svg
        v-if="theme === 'light'"
        key="moon"
        class="icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
      <svg
        v-else
        key="sun"
        class="icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
    </Transition>
  </button>
</template>

<script setup lang="ts">
import { useTheme } from '../composables/useTheme'
const { theme, toggleTheme } = useTheme()
</script>

<style scoped>
.theme-toggle {
  color: rgba(255, 255, 255, 0.9);
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(8px);
}
.theme-toggle:hover {
  background: rgba(255, 255, 255, 0.16);
  color: #FFFFFF;
  transform: scale(1.05) rotate(15deg);
  box-shadow: 0 0 16px rgba(232, 180, 184, 0.3);
}
.theme-toggle:active {
  transform: scale(0.95) rotate(0deg);
}

.icon {
  width: 22px;
  height: 22px;
}

.icon-swap-enter-active,
.icon-swap-leave-active {
  transition: all 250ms var(--ease-out);
}
.icon-swap-enter-from {
  opacity: 0;
  transform: rotate(-90deg) scale(0.5);
}
.icon-swap-leave-to {
  opacity: 0;
  transform: rotate(90deg) scale(0.5);
}
</style>
