
import { context } from 'esbuild'
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()

const ctx = await context({
  entryPoints: ['src/main.jsx'],
  bundle: true,
  outdir: 'public',
  entryNames: 'app',
  assetNames: 'assets/[name]-[hash]',
  jsx: 'automatic',
  loader: {
    '.png': 'file',
    '.jpg': 'file',
    '.jpeg': 'file',
    '.webp': 'file',
    '.svg': 'file'
  },
  publicPath: '/public/',
  sourcemap: true
})

await ctx.watch()

const mime = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.map': 'application/json'
}

createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(
      new URL(req.url, 'http://localhost').pathname
    )

    const requested = pathname === '/' ? '/index.html' : pathname
    let file = path.resolve(root, `.${requested}`)

    if (!file.startsWith(root + path.sep)) {
      res.writeHead(403).end('Forbidden')
      return
    }

    try {
      const info = await stat(file)
      if (!info.isFile()) throw new Error()
    } catch {
      if (path.extname(requested)) {
        res.writeHead(404).end('Not found')
        return
      }
      file = path.join(root, 'index.html')
    }

    const content = await readFile(file)
    res.writeHead(200, {
      'Content-Type': mime[path.extname(file)] || 'application/octet-stream',
      'Cache-Control': 'no-store'
    })
    res.end(content)
  } catch {
    res.writeHead(500).end('Server error')
  }
}).listen(3000, () => {
  console.log('TheCreativeLoop.05 running at http://localhost:3000')
})
