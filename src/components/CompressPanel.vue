<template>
  <div class="panel card">
    <h3 class="panel__title">压缩设置</h3>

    <div class="panel__group">
      <label class="panel__label">输出格式</label>
      <div class="panel__options">
        <button
          v-for="fmt in formats"
          :key="fmt.value"
          class="panel__option"
          :class="{ 'panel__option--active': settings.format === fmt.value }"
          @click="updateSettings({ format: fmt.value as any })"
        >
          {{ fmt.label }}
        </button>
      </div>
    </div>

    <div class="panel__group" v-if="settings.format !== 'png'">
      <label class="panel__label">
        质量
        <span class="panel__value">{{ settings.quality }}%</span>
      </label>
      <input
        type="range"
        class="panel__slider"
        :value="settings.quality"
        min="10"
        max="100"
        step="5"
        @input="onQualityChange"
      />
      <div class="panel__slider-labels">
        <span>低质量</span>
        <span>高质量</span>
      </div>
    </div>

    <div class="panel__actions">
      <button
        class="btn-primary"
        :disabled="isCompressing || fileCount === 0"
        @click="$emit('compress')"
      >
        <svg v-if="isCompressing" class="btn-icon spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10" opacity="0.3"/>
          <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"/>
        </svg>
        <svg v-else class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 2L12 14M8 10L12 14L16 10" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M4 18H20" stroke-linecap="round"/>
        </svg>
        {{ isCompressing ? '压缩中...' : '开始压缩' }}
      </button>

      <button
        class="btn-secondary"
        :disabled="doneCount === 0"
        @click="$emit('download')"
      >
        打包下载 ({{ doneCount }})
      </button>
    </div>

    <div v-if="isCompressing" class="panel__progress">
      <div class="progress-bar">
        <div class="progress-bar__fill" :style="{ width: progress + '%' }"></div>
      </div>
      <p class="progress-text">{{ currentFile }} — {{ progress }}%</p>
    </div>
  </div>
</template>

<script setup lang="ts">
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
</script>

<style scoped>
.panel__title {
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: var(--space-6);
}

.panel__group {
  margin-bottom: var(--space-6);
}

.panel__label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-secondary);
  margin-bottom: var(--space-3);
}

.panel__value {
  font-family: var(--font-family-number);
  font-weight: 600;
  color: var(--color-primary);
}

.panel__options {
  display: flex;
  gap: var(--space-2);
}

.panel__option {
  flex: 1;
  height: 40px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg-card);
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
  font-weight: 500;
  cursor: pointer;
  transition: all var(--duration-fast) var(--ease-out);
}
.panel__option:hover {
  border-color: var(--color-primary-light);
  color: var(--color-primary);
}
.panel__option--active {
  border-color: var(--color-primary);
  background: rgba(232,180,184,0.1);
  color: var(--color-primary-dark);
  font-weight: 600;
}

.panel__slider {
  width: 100%;
  height: 6px;
  -webkit-appearance: none;
  appearance: none;
  background: var(--color-border);
  border-radius: var(--radius-full);
  outline: none;
}
.panel__slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--color-primary);
  cursor: pointer;
  box-shadow: var(--shadow-primary);
  transition: transform var(--duration-fast) var(--ease-out);
}
.panel__slider::-webkit-slider-thumb:hover {
  transform: scale(1.2);
}

.panel__slider-labels {
  display: flex;
  justify-content: space-between;
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  margin-top: var(--space-2);
}

.panel__actions {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin-top: var(--space-6);
}

.btn-primary {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  height: 48px;
  padding: 0 var(--space-8);
  background: var(--color-primary);
  color: var(--color-text-light);
  border: none;
  border-radius: var(--radius-full);
  font-family: var(--font-family-cn);
  font-size: var(--text-base);
  font-weight: 600;
  cursor: pointer;
  box-shadow: var(--shadow-primary);
  transition: all var(--duration-normal) var(--ease-out);
}
.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: var(--shadow-primary-hover);
  background: var(--color-primary-dark);
}
.btn-primary:active:not(:disabled) {
  transform: translateY(-1px);
}
.btn-primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-secondary {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 44px;
  padding: 0 var(--space-6);
  background: transparent;
  color: var(--color-primary);
  border: 2px solid var(--color-primary);
  border-radius: var(--radius-full);
  font-family: var(--font-family-cn);
  font-size: var(--text-sm);
  font-weight: 600;
  cursor: pointer;
  transition: all var(--duration-normal) var(--ease-out);
}
.btn-secondary:hover:not(:disabled) {
  background: rgba(232,180,184,0.1);
}
.btn-secondary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-icon {
  width: 20px;
  height: 20px;
}

.spin {
  animation: spin 1s linear infinite;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}

.panel__progress {
  margin-top: var(--space-6);
}

.progress-bar {
  height: 8px;
  background: var(--color-border);
  border-radius: var(--radius-full);
  overflow: hidden;
}
.progress-bar__fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
  border-radius: var(--radius-full);
  transition: width var(--duration-normal) var(--ease-out);
}

.progress-text {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  margin-top: var(--space-2);
  text-align: center;
}
</style>
