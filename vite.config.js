import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiKey = env.VITE_OMDB_API_KEY

  return {
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] })
    ],
    server: {
      proxy: {
        '/api/omdb': {
          target: 'https://www.omdbapi.com',
          changeOrigin: true,
          configure(proxy) {
            proxy.on('proxyReq', (proxyReq, req) => {
              const requestUrl = new URL(req.url, 'http://localhost')
              if (apiKey) {
                requestUrl.searchParams.set('apikey', apiKey)
              }
              proxyReq.path = `/?${requestUrl.searchParams.toString()}`
            })
          }
        }
      }
    }
  }
})
