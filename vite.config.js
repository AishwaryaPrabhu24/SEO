import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { handleContactRequest } from './server/contactHandler.js'

function contactApiDevMiddleware(env) {
  return {
    name: 'seohub-contact-api-dev',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res, next) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.end(JSON.stringify({ error: 'Method not allowed.' }))
          return
        }

        try {
          const chunks = []
          let size = 0
          for await (const chunk of req) {
            size += chunk.length
            if (size > 12000) {
              res.statusCode = 413
              res.setHeader('Content-Type', 'application/json; charset=utf-8')
              res.end(JSON.stringify({ error: 'Request is too large.' }))
              return
            }
            chunks.push(chunk)
          }
          const body = Buffer.concat(chunks).toString('utf8')
          const headers = new Headers()
          for (const [name, value] of Object.entries(req.headers)) {
            if (typeof value === 'string') headers.set(name, value)
          }
          const request = new Request(`http://${req.headers.host || 'localhost'}/api/contact`, {
            method: req.method,
            headers,
            body,
          })
          const result = await handleContactRequest(request, { env })
          res.statusCode = result.status
          for (const [name, value] of result.headers) res.setHeader(name, value)
          res.end(await result.text())
        } catch (error) {
          next(error)
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env }
  return {
    plugins: [react(), contactApiDevMiddleware(env)],
  }
})
