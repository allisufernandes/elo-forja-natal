import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// base './' para o build funcionar em qualquer pasta/hospedagem estática.
// `npm run build:file` gera um único index.html (JS, CSS e fontes embutidos) que abre com duplo clique.
export default defineConfig(({ mode }) => ({
  plugins: mode === 'file' ? [react(), viteSingleFile()] : [react()],
  base: './',
  build: mode === 'file' ? { outDir: 'dist-arquivo', assetsInlineLimit: 100_000_000 } : undefined,
}))
