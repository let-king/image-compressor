<template>
  <div class="result-card card" :class="'result-card--' + file.status">
    <div class="result-card__preview">
      <img :src="file.compressedUrl || file.originalUrl" :alt="file.name" class="result-card__image" />
      <div v-if="file.status === 'compressing'" class="result-card__overlay">
        <div class="spinner"></div>
      </div>
      <div v-if="file.status === 'done'" class="result-card__badge">
        -{{ file.savedPercent }}%
      </div>
    </div>

    <div class="result-card__info">
      <p class="result-card__name" :title="file.name">{{ file.name }}</p>
      <p class="result-card__format">{{ file.format }}</p>

      <div class="result-card__sizes">
        <div class="size-item">
          <span class="size-label">原始</span>
          <span class="size-value">{{ formatSize(file.originalSize) }}</span>
        </div>
        <template v-if="file.status === 'done'">
          <svg class="size-arrow" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" stroke-width="2">
            <path d="M5 12H19M15 8L19 12L15 16" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <div class="size-item">
            <span class="size-label">压缩后</span>
            <span class="size-value size-value--success">{{ formatSize(file.compressedSize || 0) }}</span>
          </div>
        </template>
      </div>

      <p v-if="file.status === 'error'" class="result-card__error">
        {{ file.error }}
      </p>
    </div>

    <button class="result-card__remove" @click="$emit('remove', file.id)" aria-label="移除">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M18 6L6 18M6 6L18 18" stroke-linecap="round"/>
      </svg>
    </button>
  </div>
</template>

<script setup lang="ts">
import type { ImageFile } from '../composables/useFileSelect'

defineProps<{ file: ImageFile }>()
defineEmits<{ remove: [id: string] }>()

const formatSize = (bytes: number): string => {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
}
</script>

<style scoped>
.result-card {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-4);
  transition: all var(--duration-normal) var(--ease-out);
  position: relative;
}
.result-card:hover {
  transform: translateX(4px);
}

.result-card__preview {
  width: 64px;
  height: 64px;
  border-radius: var(--radius-md);
  overflow: hidden;
  flex-shrink: 0;
  position: relative;
}
.result-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.result-card__overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.4);
  display: flex;
  align-items: center;
  justify-content: center;
}
.spinner {
  width: 24px;
  height: 24px;
  border: 3px solid rgba(255,255,255,0.3);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

.result-card__badge {
  position: absolute;
  top: 4px;
  right: 4px;
  background: var(--color-success);
  color: white;
  font-size: 10px;
  font-weight: 700;
  font-family: var(--font-family-number);
  padding: 2px 6px;
  border-radius: var(--radius-full);
}

.result-card__info {
  flex: 1;
  min-width: 0;
}
.result-card__name {
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.result-card__format {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  margin-top: 2px;
}

.result-card__sizes {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-top: var(--space-2);
}
.size-item {
  display: flex;
  flex-direction: column;
}
.size-label {
  font-size: 10px;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.size-value {
  font-family: var(--font-family-number);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-primary);
}
.size-value--success {
  color: var(--color-success);
}
.size-arrow {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

.result-card__error {
  font-size: var(--text-xs);
  color: var(--color-error);
  margin-top: var(--space-1);
}

.result-card__remove {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-full);
  border: none;
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--duration-fast) var(--ease-out);
  flex-shrink: 0;
}
.result-card__remove:hover {
  background: rgba(224,122,122,0.1);
  color: var(--color-error);
}
.result-card__remove svg {
  width: 16px;
  height: 16px;
}
</style>
