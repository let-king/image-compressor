import { ref } from 'vue'

export interface ImageFile {
  id: string
  file: File
  name: string
  originalSize: number
  compressedSize?: number
  compressedBlob?: Blob
  compressedUrl?: string
  originalUrl: string
  status: 'pending' | 'compressing' | 'done' | 'error'
  error?: string
  format: string
  savedPercent?: number
}

const SUPPORTED_TYPES = [
  'image/jpeg', 'image/png', 'image/webp', 'image/gif',
  'image/bmp', 'image/tiff', 'image/svg+xml'
]

const getFormat = (type: string): string => {
  const map: Record<string, string> = {
    'image/jpeg': 'JPEG',
    'image/png': 'PNG',
    'image/webp': 'WebP',
    'image/gif': 'GIF',
    'image/bmp': 'BMP',
    'image/tiff': 'TIFF',
    'image/svg+xml': 'SVG'
  }
  return map[type] || 'Unknown'
}

// 模块级别共享状态
const files = ref<ImageFile[]>([])
const isDragging = ref(false)
let idCounter = 0

export function useFileSelect() {
  const addFiles = (fileList: FileList | File[]) => {
    const newFiles: ImageFile[] = []
    for (const file of Array.from(fileList)) {
      if (SUPPORTED_TYPES.includes(file.type) || file.name.match(/\.(png|jpe?g|webp|gif|bmp|tiff?)$/i)) {
        newFiles.push({
          id: `img-${++idCounter}-${Date.now()}`,
          file,
          name: file.name,
          originalSize: file.size,
          originalUrl: URL.createObjectURL(file),
          status: 'pending',
          format: getFormat(file.type)
        })
      }
    }
    files.value = [...files.value, ...newFiles]
    console.log(`[useFileSelect] 添加了 ${newFiles.length} 个文件，总计 ${files.value.length} 个`)
  }

  const removeFile = (id: string) => {
    const idx = files.value.findIndex(f => f.id === id)
    if (idx !== -1) {
      URL.revokeObjectURL(files.value[idx].originalUrl)
      if (files.value[idx].compressedUrl) {
        URL.revokeObjectURL(files.value[idx].compressedUrl!)
      }
      files.value.splice(idx, 1)
    }
  }

  const clearFiles = () => {
    files.value.forEach(f => {
      URL.revokeObjectURL(f.originalUrl)
      if (f.compressedUrl) URL.revokeObjectURL(f.compressedUrl)
    })
    files.value = []
  }

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault()
    isDragging.value = true
  }

  const handleDragLeave = () => {
    isDragging.value = false
  }

  const handleDrop = (e: DragEvent) => {
    e.preventDefault()
    isDragging.value = false
    if (e.dataTransfer?.files) {
      addFiles(e.dataTransfer.files)
    }
  }

  return {
    files,
    isDragging,
    addFiles,
    removeFile,
    clearFiles,
    handleDragOver,
    handleDragLeave,
    handleDrop
  }
}
