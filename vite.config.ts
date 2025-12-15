import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    // Ensure Vite uses the ESM build for barikoiapis
    conditions: ['import', 'module', 'browser', 'default'],
  },
})
