<template>
  <div class="file-list" v-if="files.length > 0">
    <div class="file-list__header">
      <h3 class="file-list__title">
        文件列表
        <span class="file-list__count">{{ files.length }}</span>
      </h3>
      <button class="file-list__clear" @click="$emit('clear')">
        清空全部
      </button>
    </div>
    <TransitionGroup name="list" tag="div" class="file-list__items">
      <ResultCard
        v-for="file in files"
        :key="file.id"
        :file="file"
        @remove="(id) => $emit('remove', id)"
      />
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts">
import type { ImageFile } from '../composables/useFileSelect'
import ResultCard from './ResultCard.vue'

defineProps<{ files: ImageFile[] }>()
defineEmits<{
  clear: []
  remove: [id: string]
}>()
</script>

<style scoped>
.file-list {
  margin-top: var(--space-6);
}

.file-list__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-4);
}

.file-list__title {
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--color-text-primary);
  display: flex;
  align-items: center;
  gap: var(--space-3);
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
}

.file-list__clear {
  background: none;
  border: none;
  color: var(--color-text-muted);
  font-size: var(--text-sm);
  cursor: pointer;
  transition: color var(--duration-fast) var(--ease-out);
}
.file-list__clear:hover {
  color: var(--color-error);
}

.file-list__items {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
</style>
