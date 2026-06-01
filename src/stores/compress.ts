import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { CompressSettings } from '../composables/useImageCompress'

export const useCompressStore = defineStore('compress', () => {
  const settings = ref<CompressSettings>({
    quality: 80,
    format: 'jpeg'
  })

  const updateSettings = (partial: Partial<CompressSettings>) => {
    Object.assign(settings.value, partial)
  }

  return { settings, updateSettings }
})
