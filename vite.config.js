import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Sólo el ejecutor aislado establece estas URLs, sin modificar .env del proyecto.
function destinoPrueba(valor, defecto) {
  if (!valor) return defecto
  const url = new URL(valor)
  if (url.protocol !== 'http:' || url.hostname !== '127.0.0.1' || !url.port || url.username || url.password || url.search || url.hash || url.pathname !== '/') throw new Error('Las API de prueba deben estar en 127.0.0.1')
  return url.origin
}
const principal = destinoPrueba(process.env.HAPPY_TEST_MAIN_URL, 'http://127.0.0.1:3001')
const clinica = destinoPrueba(process.env.HAPPY_TEST_CLINIC_URL, 'http://127.0.0.1:8082')

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    watch: { ignored: ['**/coverage/**'] },
    proxy: {
      '/api/v1/clinica': { target: clinica, changeOrigin: true },
      '/api': {
        target: principal,
        changeOrigin: true,
      },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    globals: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      reportsDirectory: './coverage',
      exclude: ['src/test/**', '**/*.test.{js,jsx}'],
    },
  },
})
