import { defineConfig } from 'vite'
import { resolve } from 'path'

const THEMES = ['default', 'dark', 'material', 'cute', 'sunny', 'bloodDragon'] as const

export default defineConfig({
  build: {
    outDir: 'dist/styles',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'src/styles/main.scss'),
        ...Object.fromEntries(
          THEMES.map(t => [t, resolve(__dirname, `src/styles/entries/${t}.scss`)])
        ),
      },
      output: {
        assetFileNames: (info) => {
          const name = info.name ?? 'asset'
          if (name === 'main.css') return 'main.css'
          return `themes/${name}`
        },
        entryFileNames: '[name].js',
        chunkFileNames: '[name].js',
      },
    },
  },
  resolve: {
    alias: {
      src: resolve(__dirname, 'src'),
    },
  },
})
