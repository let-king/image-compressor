import { ref } from 'vue'
import type { ImageFile } from './useFileSelect'

export interface CompressSettings {
  quality: number
  format: 'jpeg' | 'webp' | 'png'
  maxWidth?: number
  maxHeight?: number
}

export function useImageCompress() {
  const isCompressing = ref(false)
  const progress = ref(0)
  const currentFile = ref('')

  const compressImage = async (
    imgFile: ImageFile,
    settings: CompressSettings
  ): Promise<void> => {
    return new Promise((resolve, reject) => {
      const img = new Image()
      img.onload = () => {
        try {
          let { width, height } = img

          // 限制最大尺寸
          if (settings.maxWidth && width > settings.maxWidth) {
            height = Math.round(height * (settings.maxWidth / width))
            width = settings.maxWidth
          }
          if (settings.maxHeight && height > settings.maxHeight) {
            width = Math.round(width * (settings.maxHeight / height))
            height = settings.maxHeight
          }

          const canvas = document.createElement('canvas')
          canvas.width = width
          canvas.height = height

          const ctx = canvas.getContext('2d')!
          ctx.drawImage(img, 0, 0, width, height)

          const mimeType = settings.format === 'jpeg' ? 'image/jpeg'
            : settings.format === 'webp' ? 'image/webp'
            : 'image/png'

          const quality = settings.format === 'png' ? undefined : settings.quality / 100

          canvas.toBlob(
            (blob) => {
              if (!blob) {
                reject(new Error('Compression failed'))
                return
              }
              imgFile.compressedBlob = blob
              imgFile.compressedSize = blob.size
              imgFile.compressedUrl = URL.createObjectURL(blob)
              imgFile.savedPercent = imgFile.originalSize > 0
                ? Math.round((1 - blob.size / imgFile.originalSize) * 100)
                : 0
              imgFile.status = 'done'
              URL.revokeObjectURL(img.src)
              resolve()
            },
            mimeType,
            quality
          )
        } catch (err) {
          reject(err)
        }
      }
      img.onerror = () => reject(new Error('Failed to load image'))
      img.src = imgFile.originalUrl
    })
  }

  const compressBatch = async (
    files: ImageFile[],
    settings: CompressSettings
  ): Promise<void> => {
    isCompressing.value = true
    progress.value = 0

    for (let i = 0; i < files.length; i++) {
      const f = files[i]
      currentFile.value = f.name
      f.status = 'compressing'

      try {
        await compressImage(f, settings)
      } catch (err: any) {
        f.status = 'error'
        f.error = err.message || 'Unknown error'
      }

      progress.value = Math.round(((i + 1) / files.length) * 100)
    }

    isCompressing.value = false
    currentFile.value = ''
  }

  return {
    isCompressing,
    progress,
    currentFile,
    compressBatch,
    compressImage
  }
}
