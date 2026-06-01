<template>
  <div
    class="dropzone"
    :class="{ 'dropzone--active': isDragging }"
    @dragover="handleDragOver"
    @dragleave="handleDragLeave"
    @drop="handleDrop"
    @click="triggerFileInput"
  >
    <input
      ref="fileInput"
      type="file"
      multiple
      accept="image/*"
      class="dropzone__input"
      @change="onFileChange"
    />
    <div class="dropzone__content">
      <div class="dropzone__icon">
        <svg viewBox="0 0 48 48" fill="none">
          <rect x="4" y="4" width="40" height="40" rx="12" stroke="var(--color-primary)" stroke-width="2" stroke-dasharray="6 4"/>
          <path d="M24 16V32M16 24H32" stroke="var(--color-primary)" stroke-width="2.5" stroke-linecap="round"/>
        </svg>
      </div>
      <p class="dropzone__title">拖拽图片到此处</p>
      <p class="dropzone__subtitle">或点击选择文件</p>
      <p class="dropzone__hint">支持 JPG, PNG, WebP, GIF, BMP, TIFF</p>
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
  border: 2px dashed var(--color-border);
  border-radius: var(--radius-xl);
  padding: var(--space-12) var(--space-8);
  text-align: center;
  cursor: pointer;
  transition: all var(--duration-normal) var(--ease-out);
  background: var(--color-bg-card);
  position: relative;
  overflow: hidden;
}
.dropzone::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 50%, rgba(232,180,184,0.1) 0%, transparent 70%);
  opacity: 0;
  transition: opacity var(--duration-normal) var(--ease-out);
}
.dropzone:hover {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-primary);
  transform: translateY(-2px);
}
.dropzone:hover::before {
  opacity: 1;
}
.dropzone--active {
  border-color: var(--color-primary);
  background: rgba(232,180,184,0.05);
  box-shadow: var(--shadow-primary-hover);
  transform: translateY(-4px);
}
.dropzone__input {
  display: none;
}
.dropzone__content {
  position: relative;
  z-index: 1;
}
.dropzone__icon {
  width: 48px;
  height: 48px;
  margin: 0 auto var(--space-4);
}
.dropzone__title {
  font-size: var(--text-xl);
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: var(--space-2);
}
.dropzone__subtitle {
  font-size: var(--text-base);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-3);
}
.dropzone__hint {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}
</style>
