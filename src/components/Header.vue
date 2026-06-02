<template>
  <header class="app-header">
    <div class="app-header__inner">
      <div class="logo">
        <svg class="logo-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#E8B4B8" />
              <stop offset="100%" stop-color="#D4949A" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="28" height="28" rx="9" fill="url(#logoGrad)" opacity="0.18" />
          <rect x="2" y="2" width="28" height="28" rx="9" stroke="url(#logoGrad)" stroke-width="1.5" fill="none" />
          <path d="M16 8L22 14H18V20H14V14H10L16 8Z" fill="url(#logoGrad)" />
          <path d="M10 24H22" stroke="url(#logoGrad)" stroke-width="2" stroke-linecap="round" />
        </svg>
        <h1 class="logo-text">
          Image
          <span class="logo-text__brand text-gradient">Compressor</span>
        </h1>
      </div>

      <nav class="header-actions">
        <a
          class="app-header__link"
          href="https://github.com"
          target="_blank"
          rel="noopener"
          aria-label="查看项目仓库"
        >
          GitHub
        </a>
        <span class="header-divider" aria-hidden="true"></span>
        <ThemeToggle />
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import ThemeToggle from './ThemeToggle.vue'
</script>

<style scoped>
.logo {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.logo-icon {
  width: 36px;
  height: 36px;
  filter: drop-shadow(0 2px 6px rgba(232, 180, 184, 0.4));
  transition: transform var(--duration-normal) var(--ease-out);
}
.logo:hover .logo-icon {
  transform: rotate(-6deg) scale(1.05);
}

.logo-text {
  font-family: var(--font-family-en);
  font-size: var(--text-xl);
  font-weight: 600;
  color: var(--color-text-light);
  letter-spacing: 0.02em;
  line-height: 1;
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.logo-text__brand {
  background: linear-gradient(180deg, #FFD7DA 0%, var(--color-primary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.header-divider {
  width: 1px;
  height: 20px;
  background: rgba(255, 255, 255, 0.15);
}

@media (max-width: 768px) {
  .app-header__inner {
    padding: 0 var(--space-4);
  }
  .logo-text {
    font-size: var(--text-lg);
  }
  .logo-icon {
    width: 32px;
    height: 32px;
  }
}
</style>
