import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { resolve, sep, extname } from 'node:path'

// Local preview only. Production hosting serves out/ directly.
const root = resolve('out')
const port = Number(process.env.PORT || 3100)
const types = {
  '.html': 'text/html; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
}

async function findFile(pathname) {
  const path = resolve(root, '.' + pathname)
  if (path !== root && !path.startsWith(root + sep)) return null
  for (const candidate of [path, path + '.html', resolve(path, 'index.html')]) {
    try {
      if ((await stat(candidate)).isFile()) return candidate
    } catch {
      // Try the next static-export route shape.
    }
  }
  return null
}

createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname)
    const file = await findFile(pathname)
    const target = file || resolve(root, '404.html')
    const body = await readFile(target)
    response.writeHead(file ? 200 : 404, {
      'Content-Type': types[extname(target)] || 'application/octet-stream',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    })
    response.end(request.method === 'HEAD' ? undefined : body)
  } catch {
    response.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' })
    response.end('Could not read this page. Run npm run build before starting the preview.')
  }
}).listen(port, '127.0.0.1', () => {
  console.log('Portfolio preview: http://127.0.0.1:' + port)
})
