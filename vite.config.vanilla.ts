import { defineConfig } from 'vite'
import path from 'path'

export default defineConfig({
  root: path.resolve(__dirname, './'),
  base: 'dist',
  build: {
    minify: 'esbuild',
    target: 'es2015',
    cssCodeSplit: false,
    cssMinify: 'esbuild',
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'src/index.html'),
      },
      output: {
        assetFileNames: (assetInfo) => {
          if (assetInfo.names && assetInfo.names.length > 0) {
            const fileName = assetInfo.names[0]
            const ext = path.extname(fileName).toLowerCase()
            if (['.woff', '.woff2', '.ttf', '.eot', '.otf'].includes(ext)) {
              return 'fonts/[name][extname]'
            }
            if (['.svg', '.jpg', '.jpeg', '.png', '.webp'].includes(ext)) {
              return 'img/[name][extname]'
            }
            if (ext === '.css') {
              const entryName = assetInfo.names.some((name) => {
                return name.includes('microfronts')
              }) ? 'microfronts' : 'main'
              return `styles/${ entryName }.css`
            }
          }
          return 'assets/[name][extname]'
        },
        entryFileNames: 'scripts/[name].js',
      },
    },
  },
  resolve: {
    alias: {
      src: path.resolve(__dirname, 'src'),
    },
  },
})
