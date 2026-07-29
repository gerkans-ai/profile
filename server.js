import 'dotenv/config'
import { createServer } from 'http'
import { readFile, stat } from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import { handleSendEmailRequest, isServerlessSendEmailEnabled } from './src/services/contact-server.js'

const PORT = Number(process.env.PORT ?? 5173)
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const publicDir = path.join(__dirname, 'dist')

const server = createServer(async (req, res) => {
  try {
    if (req.method === 'POST' && req.url === '/api/send-email') {
      if (isServerlessSendEmailEnabled()) {
        res.writeHead(404, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ message: 'Send email serverless function is enabled.' }))
        return
      }

      await handleSendEmailRequest(req, res)
      return
    }

    if (req.method === 'OPTIONS' && req.url?.startsWith('/api/')) {
      res.writeHead(204, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      })
      res.end()
      return
    }

    await serveStaticFile(req, res)
  } catch (error) {
    console.error(error)
    res.writeHead(500, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ message: error instanceof Error ? error.message : 'Internal Server Error' }))
  }
})

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})

async function serveStaticFile(req, res) {
  const requestUrl = new URL(req.url || '/', 'http://localhost')
  let filePath = path.join(publicDir, decodeURIComponent(requestUrl.pathname))

  if (requestUrl.pathname.endsWith('/')) {
    filePath = path.join(filePath, 'index.html')
  }

  const resolvedPath = path.resolve(filePath)
  if (!resolvedPath.startsWith(publicDir)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' })
    res.end('Forbidden')
    return
  }

  try {
    const fileStat = await stat(resolvedPath)
    if (fileStat.isDirectory()) {
      filePath = path.join(resolvedPath, 'index.html')
    }

    const content = await readFile(filePath)
    res.writeHead(200, { 'Content-Type': getContentType(filePath) })
    res.end(content)
  } catch {
    const fallback = await readFile(path.join(publicDir, 'index.html'))
    res.writeHead(200, { 'Content-Type': 'text/html' })
    res.end(fallback)
  }
}

function getContentType(filePath) {
  if (filePath.endsWith('.js')) return 'application/javascript'
  if (filePath.endsWith('.css')) return 'text/css'
  if (filePath.endsWith('.html')) return 'text/html'
  if (filePath.endsWith('.json')) return 'application/json'
  if (filePath.endsWith('.svg')) return 'image/svg+xml'
  if (filePath.endsWith('.png')) return 'image/png'
  if (filePath.endsWith('.jpg') || filePath.endsWith('.jpeg')) return 'image/jpeg'
  if (filePath.endsWith('.woff2')) return 'font/woff2'
  return 'application/octet-stream'
}
