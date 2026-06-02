<template>
  <section v-if="files.length > 0" class="file-list" aria-labelledby="file-list-title">
    <header class="file-list__header">
      <h3 id="file-list-title" class="file-list__title">
        <span>文件列表</span>
        <span class="file-list__count num">{{ files.length }}</span>
      </h3>
      <div class="file-list__meta">
        <span class="file-list__total">
          共 <strong class="num">{{ totalSize }}</strong>
        </span>
        <button class="btn-text file-list__clear" @click="$emit('clear')" type="button">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
            <path d="M2 4h12M5 4V2.5A.5.5 0 0 1 5.5 2h5a.5.5 0 0 1 .5.5V4M4 4l.5 9a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1L12 4" />
          </svg>
          <span>清空全部</span>
        </button>
      </div>
    </header>
    <TransitionGroup name="list" tag="div" class="file-list__items">
      <ResultCard
        v-for="file in files"
        :key="file.id"
        :file="file"
        @remove="(id) => $emit('remove', id)"
      />
    </TransitionGroup>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ImageFile } from '../composables/useFileSelect'
import ResultCard from './ResultCard.vue'

const props = defineProps<{ files: ImageFile[] }>()
defineEmits<{
  clear: []
  remove: [id: string]
}>()

const totalSize = computed(() => {
  const bytes = props.files.reduce((sum, f) => sum + f.originalSize, 0)
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
})
</script>

<style scoped>
.file-list {
  margin-top: var(--space-8);
}

.file-list__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-4);
  padding: 0 var(--space-1);
  gap: var(--space-4);
}

.file-list__title {
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--color-text-primary);
  display: flex;
  align-items: center;
  gap: var(--space-3);
  letter-spacing: 0.01em;
}

.file-list__count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 28px;
  height: 28px;
  padding: 0 var(--space-2);
  background: var(--color-primary);
  color: white;
  font-size: var(--text-xs);
  font-weight: 700;
  font-family: var(--font-family-number);
  border-radius: var(--radius-full);
  box-shadow: 0 2px 8px rgba(232, 180, 184, 0.3);
  letter-spacing: 0.02em;
}

.file-list__meta {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.file-list__total {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}
.file-list__total strong {
  color: var(--color-text-primary);
  font-weight: 600;
  font-size: var(--text-sm);
}

.file-list__clear {
  color: var(--color-text-muted);
  font-size: var(--text-sm);
  font-weight: 500;
}
.file-list__clear svg {
  width: 14px;
  height: 14px;
  transition: transform var(--duration-fast) var(--ease-out);
}
.file-list__clear:hover {
  color: var(--color-error);
}
.file-list__clear:hover svg {
  transform: translateY(-1px) rotate(-6deg);
}

.file-list__items {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

@media (max-width: 640px) {
  .file-list__total {
    display: none;
  }
}
</style>
