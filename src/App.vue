<template>
  <div class="app">
    <Header />
    <main class="main">
      <div class="main-inner">
        <div class="main-content">
          <section class="hero" aria-label="欢迎使用">
            <h2 class="hero__title">
              <span class="hero__title-text">智能图片压缩</span>
              <span class="hero__title-glow text-gradient">· 温暖你的视觉</span>
            </h2>
            <p class="hero__subtitle">
              简洁 · 快速 · 隐私优先 · 全部在浏览器内完成
            </p>
          </section>

          <DropZone />

          <FileList
            :files="files"
            @clear="clearFiles"
            @remove="removeFile"
          />
        </div>

        <aside class="main-sidebar" aria-label="操作面板">
          <CompressPanel
            :is-compressing="isCompressing"
            :progress="progress"
            :current-file="currentFile"
            :file-count="files.length"
            :done-count="doneCount"
            @compress="handleCompress"
            @download="handleDownload"
          />

          <Transition name="slide-up">
            <div v-if="totalSaved > 0" class="stats card card-hoverable">
              <h3 class="stats__title">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                  <path d="M2 13L6 9L9 12L14 5" />
                  <path d="M10 5H14V9" />
                </svg>
                <span>压缩统计</span>
              </h3>
              <div class="stats__grid">
                <div class="stats__item">
                  <span class="stats__label">已完成</span>
                  <span class="stats__value num">{{ doneCount }} <small>个</small></span>
                </div>
                <div class="stats__item">
                  <span class="stats__label">总节省</span>
                  <span class="stats__value stats__value--success num">{{ formatSize(totalSaved) }}</span>
                </div>
                <div class="stats__item">
                  <span class="stats__label">平均压缩率</span>
                  <span class="stats__value stats__value--primary num">{{ avgPercent }}<small>%</small></span>
                </div>
                <div class="stats__progress">
                  <div class="stats__progress-bar">
                    <div
                      class="stats__progress-fill"
                      :style="{ width: (doneCount / Math.max(files.length, 1) * 100) + '%' }"
                    ></div>
                  </div>
                  <span class="stats__progress-text">
                    {{ doneCount }} / {{ files.length }} 已完成
                  </span>
                </div>
              </div>
            </div>
          </Transition>

          <footer class="footer micro">
            <p>所有处理均在本地浏览器完成 · 不会上传到任何服务器</p>
            <p class="footer__brand">
              Made with
              <svg class="footer__heart" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M8 14s-5-3.5-5-7.5C3 4 4.5 2.5 6.5 2.5c1 0 1.5.5 1.5.5s.5-.5 1.5-.5C11.5 2.5 13 4 13 6.5 13 10.5 8 14 8 14z" />
              </svg>
              · InZOI Style
            </p>
          </footer>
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
  display: flex;
  flex-direction: column;
}

.main {
  flex: 1;
  padding: var(--space-10) 0 var(--space-12);
}

.main-inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 var(--space-12);
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: var(--space-8);
  align-items: start;
}

.main-content {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.main-sidebar {
  position: sticky;
  top: 88px;
  align-self: start;
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

/* ===== Hero Section ===== */
.hero {
  margin-bottom: var(--space-4);
  padding: 0 var(--space-1);
}

.hero__title {
  font-size: var(--text-3xl);
  font-weight: 600;
  line-height: var(--leading-tight);
  letter-spacing: 0.01em;
  color: var(--color-text-primary);
  margin-bottom: var(--space-2);
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px;
}

.hero__title-text {
  font-weight: 600;
}

.hero__title-glow {
  font-size: var(--text-2xl);
  font-weight: 600;
  background: linear-gradient(180deg, #FFD7DA 0%, var(--color-primary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: 0.02em;
}

.hero__subtitle {
  font-size: var(--text-base);
  color: var(--color-text-secondary);
  letter-spacing: 0.02em;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  flex-wrap: wrap;
}

.hero__subtitle::before {
  content: '✦';
  color: var(--color-primary);
  font-size: 14px;
}

/* ===== Stats Card ===== */
.stats {
  position: relative;
  overflow: hidden;
}

.stats::before {
  content: '';
  position: absolute;
  top: -40px;
  right: -40px;
  width: 120px;
  height: 120px;
  background: radial-gradient(circle, rgba(232, 180, 184, 0.12) 0%, transparent 70%);
  pointer-events: none;
}

.stats__title {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: var(--space-4);
  letter-spacing: 0.01em;
}

.stats__title svg {
  width: 16px;
  height: 16px;
  color: var(--color-primary);
}

.stats__grid {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.stats__item {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding: var(--space-2) 0;
  border-bottom: 1px dashed var(--color-border-light);
}

.stats__item:last-of-type {
  border-bottom: none;
}

.stats__label {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.stats__value {
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--color-text-primary);
  display: inline-flex;
  align-items: baseline;
  gap: 2px;
}
.stats__value small {
  font-size: var(--text-xs);
  font-weight: 500;
  color: var(--color-text-muted);
  font-family: var(--font-family-cn);
}
.stats__value--success {
  color: var(--color-success);
}
.stats__value--primary {
  color: var(--color-primary);
}

.stats__progress {
  margin-top: var(--space-2);
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border-light);
}

.stats__progress-bar {
  height: 6px;
  background: var(--color-border-light);
  border-radius: var(--radius-full);
  overflow: hidden;
  margin-bottom: var(--space-2);
}

.stats__progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
  border-radius: var(--radius-full);
  transition: width var(--duration-slow) var(--ease-out);
}

.stats__progress-text {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  display: block;
  text-align: center;
  letter-spacing: 0.02em;
}

/* ===== Footer ===== */
.footer {
  text-align: center;
  padding: var(--space-6) var(--space-4);
  color: var(--color-text-muted);
  line-height: 1.8;
}

.footer__brand {
  margin-top: var(--space-1);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.footer__heart {
  width: 12px;
  height: 12px;
  color: var(--color-primary);
  animation: heart-beat 1.5s ease-in-out infinite;
}

@keyframes heart-beat {
  0%, 100% { transform: scale(1); }
  10%, 30% { transform: scale(1.15); }
  20% { transform: scale(0.95); }
}

/* ===== Responsive ===== */
@media (max-width: 1200px) {
  .main-inner {
    grid-template-columns: 1fr 340px;
    padding: 0 var(--space-8);
  }
}

@media (max-width: 1024px) {
  .main-inner {
    grid-template-columns: 1fr;
    padding: 0 var(--space-6);
  }
  .main-sidebar {
    position: static;
  }
  .hero__title {
    font-size: var(--text-2xl);
  }
  .hero__title-glow {
    font-size: var(--text-xl);
  }
}

@media (max-width: 768px) {
  .main {
    padding: var(--space-6) 0 var(--space-8);
  }
  .main-inner {
    padding: 0 var(--space-4);
  }
  .hero__title {
    font-size: var(--text-xl);
  }
  .hero__title-glow {
    font-size: var(--text-lg);
  }
  .hero__subtitle {
    font-size: var(--text-sm);
  }
}

@media (max-width: 480px) {
  .stats__value {
    font-size: var(--text-base);
  }
}
</style>
