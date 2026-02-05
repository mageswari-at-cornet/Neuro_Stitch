import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
    root: './NeuroSim_Dashboard',
    build: {
        outDir: '../dist',
        emptyOutDir: true,
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'NeuroSim_Dashboard/index.html')
            }
        }
    }
})
