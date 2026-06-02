<template>
  <div
    class="dropzone"
    :class="{ 'dropzone--active': isDragging }"
    role="button"
    tabindex="0"
    :aria-label="isDragging ? '松开以上传文件' : '点击或拖拽图片到此处上传'"
    @dragover="handleDragOver"
    @dragleave="handleDragLeave"
    @drop="handleDrop"
    @click="triggerFileInput"
    @keydown.enter="triggerFileInput"
    @keydown.space.prevent="triggerFileInput"
  >
    <input
      ref="fileInput"
      type="file"
      multiple
      accept="image/*"
      class="dropzone__input"
      @change="onFileChange"
    />

    <div class="dropzone__bg" aria-hidden="true"></div>

    <div class="dropzone__content">
      <div class="dropzone__icon" aria-hidden="true">
        <svg viewBox="0 0 56 56" fill="none">
          <defs>
            <linearGradient id="dropGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#E8B4B8" />
              <stop offset="100%" stop-color="#D4949A" />
            </linearGradient>
          </defs>
          <rect
            x="4" y="4" width="48" height="48" rx="14"
            stroke="url(#dropGrad)"
            stroke-width="2"
            stroke-dasharray="6 5"
            fill="rgba(232,180,184,0.04)"
          />
          <path
            d="M28 18V36M20 26L28 18L36 26"
            stroke="url(#dropGrad)"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M16 42H40"
            stroke="url(#dropGrad)"
            stroke-width="2.5"
            stroke-linecap="round"
          />
        </svg>
      </div>

      <p class="dropzone__title">
        <span v-if="!isDragging">拖拽图片到此处</span>
        <span v-else>松开以上传</span>
      </p>
      <p class="dropzone__subtitle">或<span class="dropzone__highlight">点击选择文件</span></p>

      <div class="dropzone__formats">
        <span class="format-pill">JPG</span>
        <span class="format-pill">PNG</span>
        <span class="format-pill">WebP</span>
        <span class="format-pill">GIF</span>
        <span class="format-pill">BMP</span>
        <span class="format-pill">TIFF</span>
      </div>

      <p class="dropzone__hint">支持批量上传 · 单张最大 20MB</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useFileSelect } from '../composables/useFileSelect'

const { isDragging, addFiles, handleDragOver, handleDragLeave, handleDrop } = useFileSelect()

const fileInput = ref<HTMLInputElement>()

const triggerFileInput = () => {
  fileInput.value?.click()
}

const onFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement
  if (target.files) {
    addFiles(target.files)
    target.value = ''
  }
}
</script>

<style scoped>
.dropzone {
  position: relative;
  border: 2px dashed var(--color-border);
  border-radius: var(--radius-xl);
  padding: var(--space-12) var(--space-8);
  text-align: center;
  cursor: pointer;
  background: var(--color-bg-card);
  overflow: hidden;
  outline: none;
  transition: all var(--duration-normal) var(--ease-out);
}

.dropzone__bg {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 20% 20%, rgba(232,180,184,0.08) 0%, transparent 50%),
    radial-gradient(circle at 80% 80%, rgba(107,140,174,0.06) 0%, transparent 50%);
  opacity: 0;
  transition: opacity var(--duration-normal) var(--ease-out);
  pointer-events: none;
}

.dropzone:hover,
.dropzone:focus-visible {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-primary);
  transform: translateY(-2px);
}
.dropzone:hover .dropzone__bg,
.dropzone:focus-visible .dropzone__bg {
  opacity: 1;
}

.dropzone--active {
  border-color: var(--color-primary);
  border-style: solid;
  background: rgba(232, 180, 184, 0.08);
  box-shadow: var(--shadow-primary-hover), inset 0 0 0 2px rgba(232, 180, 184, 0.3);
  transform: translateY(-4px) scale(1.01);
  transition-duration: 200ms;
}
.dropzone--active .dropzone__bg {
  opacity: 1;
}

.dropzone__input {
  display: none;
}

.dropzone__content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.dropzone__icon {
  width: 56px;
  height: 56px;
  margin-bottom: var(--space-4);
  transition: transform var(--duration-normal) var(--ease-bounce);
}
.dropzone:hover .dropzone__icon,
.dropzone--active .dropzone__icon {
  transform: translateY(-4px) scale(1.05);
}
.dropzone--active .dropzone__icon {
  animation: drop-bounce 1s var(--ease-bounce) infinite;
}
@keyframes drop-bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

.dropzone__title {
  font-size: var(--text-xl);
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: var(--space-2);
  letter-spacing: 0.01em;
}

.dropzone__subtitle {
  font-size: var(--text-base);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-4);
}

.dropzone__highlight {
  color: var(--color-primary-dark);
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: rgba(232, 180, 184, 0.5);
  text-underline-offset: 4px;
}

.dropzone__formats {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-2);
  margin-bottom: var(--space-4);
}

.format-pill {
  display: inline-flex;
  align-items: center;
  padding: 2px var(--space-3);
  background: var(--color-bg-block);
  color: var(--color-text-muted);
  font-family: var(--font-family-number);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.05em;
  border-radius: var(--radius-full);
  border: 1px solid var(--color-border-light);
  transition: all var(--duration-fast) var(--ease-out);
}
.dropzone:hover .format-pill {
  background: rgba(232, 180, 184, 0.08);
  border-color: rgba(232, 180, 184, 0.2);
  color: var(--color-primary-dark);
}

.dropzone__hint {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  letter-spacing: 0.02em;
}

@media (max-width: 768px) {
  .dropzone {
    padding: var(--space-8) var(--space-4);
  }
  .dropzone__icon {
    width: 48px;
    height: 48px;
  }
  .dropzone__title {
    font-size: var(--text-lg);
  }
}
</style>
