import '../source/build.mjs'
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { extname } from 'node:path'

// Optional single-module deployment. Keep the static checkout usable on its own.
const mime = {
  '.ico':'image/x-icon',
  '.gz':'application/octet-stream', '.bin':'application/octet-stream',
  '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8', '.json':'application/json', '.xml':'application/xml',
  '.txt':'text/plain; charset=utf-8', '.woff':'font/woff', '.svg':'image/svg+xml',
  '.jpg':'image/jpeg', '.png':'image/png', '.webp':'image/webp', '.py':'text/plain; charset=utf-8',
  '.mp4':'video/mp4', '.webm':'video/webm', '.zip':'application/zip'
}
const packages = JSON.parse(readFileSync('worker/packages.json'))
const files = {}
function collect(dir) {
  for (const entry of readdirSync(dir, {withFileTypes:true})) {
    const path = dir === '.' ? entry.name : dir + '/' + entry.name
    if (entry.name.startsWith('.') || ['dist','source','worker','node_modules'].includes(path)) continue
    if (entry.isDirectory()) { collect(path); continue }
    if (!entry.isFile() || ['README.md','CNAME'].includes(path)) continue
    const type = path === 'LICENSE' ? mime['.txt'] : mime[extname(path)]
    if (!type) throw Error('Unknown file type for ' + path)
    let data = readFileSync(path)
    if (path === 'download/index.html' || path === 'desktop/index.html') {
      let html = data.toString()
      for (const [route, asset] of Object.entries(packages)) {
        html = html.replaceAll('href="' + asset.url + '"','href="' + route + '"')
      }
      data = Buffer.from(html)
    }
    const etag = '"' + createHash('sha256').update(data).digest('hex') + '"'
    files['/' + path] = [type, data.toString('base64'), etag]
  }
}
collect('.')
mkdirSync('dist', {recursive:true})
const router = readFileSync('worker/router.mjs', 'utf8')
writeFileSync('dist/worker.mjs', 'const files=' + JSON.stringify(files) +
  ';\nconst packages=' + JSON.stringify(packages) + ';\n' + router)
