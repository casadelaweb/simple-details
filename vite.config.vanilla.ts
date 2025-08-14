import { defineConfig } from 'vite'
import path from 'path'
import dts from 'vite-plugin-dts'

export default defineConfig({
  root: path.resolve(__dirname, './'),
  base: '/dist',
  build: {
    minify: 'esbuild',
    target: 'es2015',
    cssCodeSplit: false,
    cssMinify: 'esbuild',
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, './index.html'),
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
              return `vanilla/styles.css`
            }
          }
          return '/vanilla/assets/[name][extname]'
        },
        entryFileNames: 'vanilla/index.js',
      },
    },
  },
  resolve: {
    alias: {
      src: path.resolve(__dirname, 'src'),
    },
  },
  // plugins: [
  //   dts({
  //     outDir: 'dist/vanilla/types',
  //     insertTypesEntry: true,
  //     rollupTypes: true,
  //   }),
  // ]
})
