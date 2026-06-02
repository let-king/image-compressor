<template>
  <article
    class="result-card card card-compact"
    :class="'result-card--' + file.status"
    :aria-label="`文件 ${file.name} - ${statusText}`"
  >
    <div class="result-card__preview">
      <img
        :src="file.compressedUrl || file.originalUrl"
        :alt="file.name"
        class="result-card__image"
        loading="lazy"
      />
      <Transition name="fade">
        <div v-if="file.status === 'compressing'" class="result-card__overlay">
          <div class="spinner" aria-label="压缩中"></div>
        </div>
      </Transition>
      <span v-if="file.status === 'done'" class="result-card__badge">
        <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M2 6L5 9L10 3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span class="num">-{{ file.savedPercent }}%</span>
      </span>
      <span v-else-if="file.status === 'error'" class="result-card__badge result-card__badge--error" title="压缩失败">
        <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M3 3L9 9M9 3L3 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>
      </span>
    </div>

    <div class="result-card__info">
      <div class="result-card__title-row">
        <p class="result-card__name" :title="file.name">{{ file.name }}</p>
        <span class="result-card__format" :class="`result-card__format--${file.format.toLowerCase()}`">
          {{ file.format }}
        </span>
      </div>

      <div class="result-card__sizes">
        <div class="size-item">
          <span class="size-label">原始</span>
          <span class="size-value num">{{ formatSize(file.originalSize) }}</span>
        </div>
        <template v-if="file.status === 'done'">
          <svg class="size-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M5 12H19M15 8L19 12L15 16" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <div class="size-item">
            <span class="size-label">压缩后</span>
            <span class="size-value size-value--success num">{{ formatSize(file.compressedSize || 0) }}</span>
          </div>
        </template>
        <template v-else-if="file.status === 'compressing'">
          <span class="size-status">处理中…</span>
        </template>
        <template v-else-if="file.status === 'error'">
          <span class="size-status size-status--error">已失败</span>
        </template>
      </div>

      <p v-if="file.status === 'error'" class="result-card__error">
        <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <circle cx="6" cy="6" r="5" stroke="currentColor" stroke-width="1.2" />
          <path d="M6 4v2.5M6 8v.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
        </svg>
        {{ file.error }}
      </p>
    </div>

    <button
      class="result-card__remove"
      @click="$emit('remove', file.id)"
      :aria-label="`移除 ${file.name}`"
      title="移除"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <path d="M18 6L6 18M6 6L18 18" />
      </svg>
    </button>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ImageFile } from '../composables/useFileSelect'

const props = defineProps<{ file: ImageFile }>()
defineEmits<{ remove: [id: string] }>()

const statusText = computed(() => {
  const map: Record<string, string> = {
    pending: '待处理',
    compressing: '压缩中',
    done: '已完成',
    error: '失败'
  }
  return map[props.file.status] || props.file.status
})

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
  padding: var(--space-3) var(--space-4);
  position: relative;
  transition: all var(--duration-normal) var(--ease-out);
}
.result-card:hover {
  transform: translateX(4px);
  box-shadow: var(--shadow-md);
}

.result-card--done {
  border-color: rgba(126, 200, 163, 0.2);
  background: linear-gradient(180deg, var(--color-bg-card) 0%, rgba(240, 247, 242, 0.5) 100%);
}
[data-theme="dark"] .result-card--done {
  background: linear-gradient(180deg, var(--color-bg-card) 0%, rgba(45, 74, 62, 0.2) 100%);
}

.result-card--error {
  border-color: rgba(224, 122, 122, 0.3);
  background: linear-gradient(180deg, var(--color-bg-card) 0%, rgba(255, 245, 245, 0.5) 100%);
}
[data-theme="dark"] .result-card--error {
  background: linear-gradient(180deg, var(--color-bg-card) 0%, rgba(90, 48, 48, 0.2) 100%);
}

.result-card__preview {
  width: 64px;
  height: 64px;
  border-radius: var(--radius-md);
  overflow: hidden;
  flex-shrink: 0;
  position: relative;
  background: var(--color-bg-block);
  box-shadow: inset 0 0 0 1px var(--color-border-light);
}

.result-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--duration-normal) var(--ease-out);
}
.result-card:hover .result-card__image {
  transform: scale(1.08);
}

.result-card__overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
}

.result-card__badge {
  position: absolute;
  top: 4px;
  right: 4px;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  background: var(--color-success);
  color: white;
  font-size: 10px;
  font-weight: 700;
  font-family: var(--font-family-number);
  padding: 2px 6px;
  border-radius: var(--radius-full);
  box-shadow: 0 2px 6px rgba(126, 200, 163, 0.4);
  letter-spacing: 0.02em;
}
.result-card__badge svg {
  width: 10px;
  height: 10px;
}
.result-card__badge--error {
  background: var(--color-error);
  box-shadow: 0 2px 6px rgba(224, 122, 122, 0.4);
  padding: 3px;
}

.result-card__info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.result-card__title-row {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-width: 0;
}

.result-card__name {
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
  min-width: 0;
}

.result-card__format {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  font-family: var(--font-family-number);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.05em;
  border-radius: var(--radius-sm);
  background: var(--color-bg-block);
  color: var(--color-text-muted);
}
.result-card__format--jpeg,
.result-card__format--jpg {
  background: rgba(229, 168, 75, 0.12);
  color: #B8843A;
}
.result-card__format--png {
  background: rgba(107, 140, 174, 0.15);
  color: var(--color-secondary);
}
.result-card__format--webp {
  background: rgba(126, 200, 163, 0.15);
  color: #4A8C6B;
}

.result-card__sizes {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.size-item {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.size-label {
  font-size: 10px;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-weight: 600;
}

.size-value {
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
  color: var(--color-success);
}

.size-status {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  font-weight: 500;
  padding: 2px var(--space-2);
  background: var(--color-bg-block);
  border-radius: var(--radius-sm);
}
.size-status--error {
  color: var(--color-error);
  background: rgba(224, 122, 122, 0.1);
}

.result-card__error {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  font-size: var(--text-xs);
  color: var(--color-error);
  font-weight: 500;
  margin-top: 2px;
}
.result-card__error svg {
  width: 12px;
  height: 12px;
  flex-shrink: 0;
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
  -webkit-tap-highlight-color: transparent;
}
.result-card__remove:hover {
  background: rgba(224, 122, 122, 0.1);
  color: var(--color-error);
  transform: scale(1.1) rotate(90deg);
}
.result-card__remove:active {
  transform: scale(0.95) rotate(90deg);
}
.result-card__remove svg {
  width: 16px;
  height: 16px;
}

@media (max-width: 640px) {
  .result-card__preview {
    width: 56px;
    height: 56px;
  }
  .result-card__sizes {
    flex-wrap: wrap;
  }
}
</style>
