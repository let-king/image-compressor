<template>
  <section class="panel card" aria-labelledby="panel-title">
    <header class="panel__header">
      <h3 id="panel-title" class="panel__title">
        <svg class="panel__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
        <span>压缩设置</span>
      </h3>
    </header>

    <div class="panel__group">
      <label class="panel__label">
        <span>输出格式</span>
        <span class="panel__hint">支持有损与无损</span>
      </label>
      <div class="option-group" role="radiogroup" aria-label="输出格式">
        <button
          v-for="fmt in formats"
          :key="fmt.value"
          class="option"
          :class="{ 'option--active': settings.format === fmt.value }"
          role="radio"
          :aria-checked="settings.format === fmt.value"
          @click="updateSettings({ format: fmt.value as any })"
        >
          {{ fmt.label }}
        </button>
      </div>
    </div>

    <div class="panel__group" v-if="settings.format !== 'png'">
      <label class="panel__label" for="quality-slider">
        <span>压缩质量</span>
        <span class="panel__value num">{{ settings.quality }}%</span>
      </label>
      <input
        id="quality-slider"
        type="range"
        class="slider"
        :value="settings.quality"
        min="10"
        max="100"
        step="5"
        @input="onQualityChange"
      />
      <div class="slider-labels">
        <span>低质量 · 小体积</span>
        <span>高质量 · 大体积</span>
      </div>
      <p class="panel__quality-tip">
        <span class="quality-tag" :class="qualityClass">{{ qualityTag }}</span>
        预计可节省 <strong class="num">~{{ estimatedSaving }}%</strong> 体积
      </p>
    </div>
    <div v-else class="panel__group">
      <div class="info-pill">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <circle cx="8" cy="8" r="7" />
          <path d="M8 5v4M8 11v.5" stroke-linecap="round" />
        </svg>
        <span>PNG 为无损格式，将自动转换色彩空间</span>
      </div>
    </div>

    <div class="panel__actions">
      <button
        class="btn-primary"
        :disabled="isCompressing || fileCount === 0"
        @click="$emit('compress')"
      >
        <span v-if="isCompressing" class="spinner spinner--sm" aria-hidden="true"></span>
        <svg v-else class="btn-primary__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M12 3v12M8 7l4-4 4 4" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" stroke-linecap="round" />
        </svg>
        <span>{{ isCompressing ? '压缩中…' : '开始压缩' }}</span>
      </button>

      <button
        class="btn-secondary"
        :disabled="doneCount === 0"
        @click="$emit('download')"
      >
        <svg class="btn-secondary__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M7 10l5 5 5-5M12 15V3" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span>打包下载</span>
        <span v-if="doneCount > 0" class="btn-secondary__count badge badge--success">{{ doneCount }}</span>
      </button>
    </div>

    <Transition name="slide-up">
      <div v-if="isCompressing" class="panel__progress" aria-live="polite">
        <div class="progress" role="progressbar" :aria-valuenow="progress" aria-valuemin="0" aria-valuemax="100">
          <div class="progress__fill" :style="{ width: progress + '%' }"></div>
        </div>
        <div class="progress-meta">
          <p class="progress-text">{{ currentFile }}</p>
          <p class="progress-percent num">{{ progress }}%</p>
        </div>
      </div>
    </Transition>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useCompressStore } from '../stores/compress'
import { storeToRefs } from 'pinia'

defineProps<{
  isCompressing: boolean
  progress: number
  currentFile: string
  fileCount: number
  doneCount: number
}>()

defineEmits<{
  compress: []
  download: []
}>()

const store = useCompressStore()
const { settings } = storeToRefs(store)
const { updateSettings } = store

const formats = [
  { value: 'jpeg', label: 'JPEG' },
  { value: 'webp', label: 'WebP' },
  { value: 'png', label: 'PNG' }
]

const onQualityChange = (e: Event) => {
  updateSettings({ quality: Number((e.target as HTMLInputElement).value) })
}

const qualityClass = computed(() => {
  const q = settings.value.quality
  if (q >= 80) return 'quality-tag--high'
  if (q >= 50) return 'quality-tag--mid'
  return 'quality-tag--low'
})

const qualityTag = computed(() => {
  const q = settings.value.quality
  if (q >= 80) return '高质量'
  if (q >= 50) return '平衡'
  return '高压缩'
})

const estimatedSaving = computed(() => {
  // 简单估算：100 - 质量 * 0.7
  return Math.max(10, Math.min(90, Math.round(100 - settings.value.quality * 0.7)))
})
</script>

<style scoped>
.panel {
  position: relative;
}

.panel__header {
  margin-bottom: var(--space-6);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--color-border-light);
}

.panel__title {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--color-text-primary);
  letter-spacing: 0.01em;
}

.panel__title-icon {
  width: 20px;
  height: 20px;
  color: var(--color-primary);
  flex-shrink: 0;
}

.panel__group {
  margin-bottom: var(--space-6);
}

.panel__group:last-of-type {
  margin-bottom: 0;
}

.panel__label {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-secondary);
  margin-bottom: var(--space-3);
}

.panel__hint {
  font-size: var(--text-xs);
  font-weight: 400;
  color: var(--color-text-muted);
}

.panel__value {
  font-size: var(--text-base);
  font-weight: 700;
  color: var(--color-primary-dark);
}

.panel__quality-tip {
  margin-top: var(--space-3);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  display: flex;
  align-items: center;
  gap: var(--space-2);
  flex-wrap: wrap;
}
.panel__quality-tip strong {
  color: var(--color-success);
  font-weight: 700;
  font-size: var(--text-sm);
}

.quality-tag {
  display: inline-flex;
  align-items: center;
  padding: 2px var(--space-2);
  font-size: 10px;
  font-weight: 700;
  border-radius: var(--radius-full);
  letter-spacing: 0.05em;
}
.quality-tag--high {
  background: rgba(126, 200, 163, 0.15);
  color: var(--color-success);
}
.quality-tag--mid {
  background: rgba(229, 168, 75, 0.15);
  color: var(--color-warning);
}
.quality-tag--low {
  background: rgba(224, 122, 122, 0.15);
  color: var(--color-error);
}

.slider-labels {
  display: flex;
  justify-content: space-between;
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  margin-top: var(--space-2);
  letter-spacing: 0.02em;
}

.info-pill {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3);
  background: var(--color-bg-block);
  border: 1px solid var(--color-border-light);
  border-radius: var(--radius-md);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  line-height: 1.5;
}
.info-pill svg {
  width: 16px;
  height: 16px;
  color: var(--color-info);
  flex-shrink: 0;
}

.panel__actions {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin-top: var(--space-6);
  padding-top: var(--space-6);
  border-top: 1px solid var(--color-border-light);
}

.btn-primary__icon,
.btn-secondary__icon {
  width: 18px;
  height: 18px;
}

.btn-secondary {
  position: relative;
}

.btn-secondary__count {
  position: absolute;
  right: var(--space-4);
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  font-size: 11px;
}

.panel__progress {
  margin-top: var(--space-4);
  padding: var(--space-3) var(--space-4);
  background: var(--color-bg-block);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border-light);
}

.progress-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: var(--space-2);
  gap: var(--space-2);
}

.progress-text {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
  min-width: 0;
}

.progress-percent {
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--color-primary-dark);
  flex-shrink: 0;
}
</style>
