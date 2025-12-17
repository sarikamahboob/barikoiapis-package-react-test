import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    // Ensure Vite can resolve the package
    conditions: ['import', 'module', 'browser', 'default'],
  },
  optimizeDeps: {
    include: ['barikoiapis'],
    esbuildOptions: {
      // Handle CommonJS dependencies
      target: 'esnext',
    },
  },
  ssr: {
    noExternal: ['barikoiapis'],
  },
})

