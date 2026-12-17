import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const webhookPath = env.VITE_WEBHOOK_PATH

  if (mode === 'development' && !webhookPath) {
    throw new Error('VITE_WEBHOOK_PATH is not set — copy .env.example to .env and fill it in')
  }

  return {
    plugins: [
      react(),
      tailwindcss(),
    ],
    server: {
      proxy: webhookPath
        ? {
            '/api/generate': {
              target: 'http://localhost:5678',
              changeOrigin: true,
              rewrite: () => `/${webhookPath}`,
            },
          }
        : undefined,
    },
  }
})
