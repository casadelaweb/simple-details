import { defineConfig } from 'vite'
import { resolve } from 'path'

// Конфиг для сборки только стилей
export default defineConfig({
  build: {
    outDir: 'dist/styles',
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: {
      entry: resolve(__dirname, 'src/styles/main.scss'),
      formats: ['es'],
      fileName: () => 'main.js',
    },
    rollupOptions: {
      output: {
        assetFileNames: () => 'main.css',
      },
    },
  },
})
