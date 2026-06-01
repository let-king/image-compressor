<template>
  <header class="header">
    <div class="header-inner">
      <div class="header-left">
        <div class="logo">
          <svg class="logo-icon" viewBox="0 0 32 32" fill="none">
            <rect x="2" y="2" width="28" height="28" rx="8" fill="var(--color-primary)" opacity="0.2"/>
            <path d="M16 8L22 14H18V20H14V14H10L16 8Z" fill="var(--color-primary)"/>
            <path d="M10 24H22" stroke="var(--color-primary)" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <h1 class="logo-text">Image <span class="text-gradient">Compressor</span></h1>
        </div>
      </div>
      <div class="header-right">
        <ThemeToggle />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import ThemeToggle from './ThemeToggle.vue'
</script>

<style scoped>
.header {
  background: var(--color-bg-nav);
  height: 64px;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 12px rgba(0,0,0,0.15);
}

.header-inner {
  max-width: 1440px;
  margin: 0 auto;
  height: 100%;
  padding: 0 var(--space-12);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.logo-icon {
  width: 32px;
  height: 32px;
}

.logo-text {
  font-family: var(--font-family-en);
  font-size: var(--text-xl);
  font-weight: 600;
  color: var(--color-text-light);
  letter-spacing: 0.02em;
}

.header-right {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

@media (max-width: 768px) {
  .header-inner {
    padding: 0 var(--space-4);
  }
  .logo-text {
    font-size: var(--text-lg);
  }
}
</style>
