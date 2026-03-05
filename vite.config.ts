import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import react from '@vitejs/plugin-react'
import dts from 'vite-plugin-dts'
import { resolve } from 'path'

export default defineConfig(({ command }) => {
  const isDev = command === 'serve'
  const framework = process.env.FRAMEWORK || 'vanilla'

  // Dev entry points (для разработки с HMR)
  const devEntry: Record<string, string> = {
    vanilla: resolve(__dirname, 'index.html'),
    vue: resolve(__dirname, 'index.html'),
    react: resolve(__dirname, 'index.html'),
  }

  return {
    define: {
      'import.meta.env.FRAMEWORK': JSON.stringify(framework),
    },

    plugins: [
      framework === 'vue' && vue(),
      framework === 'react' && react(),
      !isDev && dts({
        include: [
          `src/${framework}/**/*.ts`,
          `src/${framework}/**/*.tsx`,
          `src/${framework}/**/*.vue`,
          'src/types/**/*.ts',
          'src/types/**/*.d.ts',
          'src/scripts/**/*.ts',
        ],
        exclude: [
          `src/${framework}/main.ts`,
          `src/${framework}/main.tsx`,
          'src/vue/App.vue',
        ],
        outDir: `dist/${framework}`,
        rollupTypes: false,
        copyDtsFiles: true,
        tsconfigPath: './tsconfig.json',
        beforeWriteFile: (filePath, content) => {
          // Flatten framework folder: dist/vanilla/vanilla/* -> dist/vanilla/*
          const frameworkRegex = new RegExp(`(dist/${framework})/${framework}/`)
          const isFrameworkFile = frameworkRegex.test(filePath)
          const newFilePath = filePath.replace(frameworkRegex, '$1/')

          let newContent = content
            // Заменяем пути src/ на относительные
            .replace(/from ['"]src\//g, "from './")
            .replace(/import\(['"]src\//g, "import('./")

          // Fix relative paths for flattened framework files
          // ../types -> ./types, ../scripts -> ./scripts
          if (isFrameworkFile) {
            newContent = newContent
              .replace(/from ['"]\.\.\/types/g, "from './types")
              .replace(/from ['"]\.\.\/scripts/g, "from './scripts")
          }

          return { filePath: newFilePath, content: newContent }
        }
      }),
    ].filter(Boolean),

    resolve: {
      alias: {
        src: resolve(__dirname, 'src'),
      },
    },

    // Build configuration (только для production)
    build: {
      outDir: `dist/${framework}`,
      emptyOutDir: true,
      sourcemap: true,
      lib: {
        entry: resolve(__dirname, `src/${framework}/index.ts`),
        name: `SimpleDetails${framework === 'vanilla' ? '' : framework.charAt(0).toUpperCase() + framework.slice(1)}`,
        fileName: (format) => `simple-details-${framework}.${format === 'es' ? 'js' : 'cjs'}`,
        formats: ['es', 'cjs'],
      },
      rollupOptions: {
        external: [
          'vue',
          'react',
          'react-dom',
          'react/jsx-runtime',
          'es-toolkit',
        ],
        output: {
          globals: {
            vue: 'Vue',
            react: 'React',
            'react-dom': 'ReactDOM',
            'react/jsx-runtime': 'jsxRuntime',
          },
          assetFileNames: (assetInfo) => {
            if (assetInfo.name?.endsWith('.css')) {
              return `simple-details-${framework}.css`
            }
            return assetInfo.name || 'asset'
          },
        },
      },
    },

    server: {
      open: true,
      port: 3000,
    },
  }
})
