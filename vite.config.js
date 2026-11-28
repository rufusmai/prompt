import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// Builds the documentation site (docs/) into docs_dist/
export default defineConfig({
  root: 'docs',
  build: {
    outDir: '../docs_dist',
    emptyOutDir: true,
    // Both themes are inlined into the docs bundle so they can be switched at runtime
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      input: {
        index: resolve(import.meta.dirname, 'docs/index.html'),
        components: resolve(import.meta.dirname, 'docs/components.html'),
      },
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        quietDeps: true,
        silenceDeprecations: ['import'],
      },
    },
  },
  server: {
    port: 9000,
  },
})
