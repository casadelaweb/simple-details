import { defineConfig } from 'vitest/config'
import { resolve } from 'path'

export default defineConfig({
  test: {
    environment: 'happy-dom',
    clearMocks: true,
    restoreMocks: true,
  },
  resolve: {
    alias: {
      src: resolve(__dirname, 'src'),
    },
  },
})
