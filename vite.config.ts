import 'dotenv/config'
import { defineConfig, type ViteDevServer } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import type { IncomingMessage, ServerResponse } from 'http'
// @ts-expect-error JavaScript service module has no declaration file.
import { handleSendEmailRequest, isServerlessSendEmailEnabled } from './src/services/contact-server.js'

const contactApiPlugin = {
  name: 'resend-contact-api',
  configureServer(server: ViteDevServer) {
    server.middlewares.use(async (req: IncomingMessage, res: ServerResponse, next: () => void) => {
      if (req.url === '/api/send-email' && req.method === 'POST') {
        try {
          await handleSendEmailRequest(req, res)
        } catch (error) {
          res.writeHead(500, { 'Content-Type': 'application/json' })
          res.end(JSON.stringify({ message: error instanceof Error ? error.message : 'Internal Server Error' }))
        }
        return
      }
      next()
    })
  },
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    ...(!isServerlessSendEmailEnabled() ? [contactApiPlugin] : []),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
