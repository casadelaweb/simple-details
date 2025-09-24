import { defineConfig } from 'vite'
import path from 'path'
import dts from 'vite-plugin-dts'


export default defineConfig(({ command }) => {
  const isBuild = command === 'build'

  return {
    root: path.resolve(__dirname, './'),
    base: isBuild ? '/' : '/dist',
    build: {
      minify: 'esbuild',
      target: 'es2020',
      cssCodeSplit: false,
      cssMinify: 'esbuild',
      ...(isBuild ? {
        lib: {
          entry: path.resolve(__dirname, 'src/vanilla/index.ts'),
          name: 'SimpleDetails',
          formats: ['es', 'cjs'],
          fileName: (format) => `index.${ format }.js`
        }
      } : {
        rollupOptions: {
          input: {
            main: path.resolve(__dirname, './index.html'),
          },
          output: {
            entryFileNames: 'assets/index.js',
          },
        },
      }),
      rollupOptions: {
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
                return `styles.css`
              }
            }
            return 'assets/[name][extname]'
          },
        },
      },
    },
    resolve: {
      alias: {
        src: path.resolve(__dirname, 'src'),
      },
    },
    plugins: [
      ...(isBuild ? [
        dts({
          insertTypesEntry: true,
          include: ['./src/**/*.ts', './src/types/**/*.d.ts'],
        })
      ] : []),
    ],
  }
})