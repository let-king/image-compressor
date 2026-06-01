<template>
  <div class="app">
    <Header />
    <main class="main">
      <div class="main-inner">
        <div class="main-content">
          <DropZone />
          <FileList
            :files="files"
            @clear="clearFiles"
            @remove="removeFile"
          />
        </div>
        <aside class="main-sidebar">
          <CompressPanel
            :is-compressing="isCompressing"
            :progress="progress"
            :current-file="currentFile"
            :file-count="files.length"
            :done-count="doneCount"
            @compress="handleCompress"
            @download="handleDownload"
          />

          <div v-if="totalSaved > 0" class="stats card">
            <h3 class="stats__title">压缩统计</h3>
            <div class="stats__grid">
              <div class="stats__item">
                <span class="stats__label">文件数量</span>
                <span class="stats__value">{{ doneCount }}</span>
              </div>
              <div class="stats__item">
                <span class="stats__label">总节省</span>
                <span class="stats__value stats__value--success">{{ formatSize(totalSaved) }}</span>
              </div>
              <div class="stats__item">
                <span class="stats__label">平均压缩率</span>
                <span class="stats__value stats__value--primary">{{ avgPercent }}%</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import JSZip from 'jszip'
import { saveAs } from 'file-saver'
import Header from './components/Header.vue'
import DropZone from './components/DropZone.vue'
import FileList from './components/FileList.vue'
import CompressPanel from './components/CompressPanel.vue'
import { useFileSelect } from './composables/useFileSelect'
import { useImageCompress } from './composables/useImageCompress'
import { useCompressStore } from './stores/compress'

const { files, removeFile, clearFiles } = useFileSelect()
const { isCompressing, progress, currentFile, compressBatch } = useImageCompress()
const store = useCompressStore()

const doneCount = computed(() => files.value.filter(f => f.status === 'done').length)
const totalSaved = computed(() =>
  files.value
    .filter(f => f.status === 'done')
    .reduce((sum, f) => sum + (f.originalSize - (f.compressedSize || 0)), 0)
)
const avgPercent = computed(() => {
  const done = files.value.filter(f => f.status === 'done')
  if (done.length === 0) return 0
  return Math.round(done.reduce((sum, f) => sum + (f.savedPercent || 0), 0) / done.length)
})

const formatSize = (bytes: number): string => {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
}

const handleCompress = async () => {
  const pending = files.value.filter(f => f.status === 'pending' || f.status === 'error')
  if (pending.length === 0) return
  await compressBatch(pending, store.settings)
}

const handleDownload = async () => {
  const done = files.value.filter(f => f.status === 'done' && f.compressedBlob)
  if (done.length === 0) return

  if (done.length === 1) {
    saveAs(done[0].compressedBlob!, done[0].name)
    return
  }

  const zip = new JSZip()
  done.forEach(f => {
    zip.file(f.name, f.compressedBlob!)
  })

  const blob = await zip.generateAsync({ type: 'blob' })
  saveAs(blob, `compressed-images-${Date.now()}.zip`)
}
</script>

<style scoped>
.app {
  min-height: 100vh;
}

.main {
  padding: var(--space-8) 0;
}

.main-inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 var(--space-12);
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: var(--space-8);
}

.main-content {
  min-width: 0;
}

.main-sidebar {
  position: sticky;
  top: 88px;
  align-self: start;
}

.stats__title {
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: var(--space-4);
}

.stats__grid {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.stats__item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stats__label {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.stats__value {
  font-family: var(--font-family-number);
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--color-text-primary);
}
.stats__value--success {
  color: var(--color-success);
}
.stats__value--primary {
  color: var(--color-primary);
}

@media (max-width: 1024px) {
  .main-inner {
    grid-template-columns: 1fr;
    padding: 0 var(--space-4);
  }
  .main-sidebar {
    position: static;
  }
}
</style>
