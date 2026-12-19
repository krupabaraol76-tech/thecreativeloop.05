
import { build } from 'esbuild'
import { cp, mkdir, rm } from 'node:fs/promises'

await rm('dist', { recursive: true, force: true })
await mkdir('dist/public', { recursive: true })

await build({
  entryPoints: ['src/main.jsx'],
  bundle: true,
  outdir: 'dist/public',
  entryNames: 'app',
  assetNames: 'assets/[name]-[hash]',
  jsx: 'automatic',
  minify: true,
  loader: {
    '.png': 'file',
    '.jpg': 'file',
    '.jpeg': 'file',
    '.webp': 'file',
    '.svg': 'file'
  },
  publicPath: '/public/'
})

await cp('index.html', 'dist/index.html')
await cp('public', 'dist/public', { recursive: true })

console.log('Website production build created in dist/')
