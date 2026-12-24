import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync, readdirSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

process.chdir(fileURLToPath(new URL('../', import.meta.url)))
const read = name => readFileSync(name, 'utf8')
const required = path => assert.ok(existsSync(path) && statSync(path).isFile(), path)
const bundles = ['motion/design-build.js','motion/pulse/scene.js',
  'motion/game/scene.js','404.html']
const saved = bundles.map(read)
await import('../worker/build.mjs')
for (const [i, path] of bundles.entries()) assert.ok(read(path) === saved[i], 'Stale output ' + path)
const {default: worker} = await import('../dist/worker.mjs')
const origin = 'https://appsandbox.io'
const get = path => worker.fetch(new Request(origin + path))
const pages = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname)
const locales = ['en', 'zh-CN', 'zh-TW', 'ja', 'ko']
const prefix = lang => lang === 'en' ? '' : '/' + lang.toLowerCase()
const english = pages.filter(path => !locales.slice(1).some(lang => path.startsWith(prefix(lang) + '/')))
assert.equal(english.length, 18)
assert.ok(english.includes('/ubuntu-desktop-on-windows/'))
assert.equal(pages.length, english.length * locales.length)
assert.deepEqual(new Set(pages), new Set(english.flatMap(path => locales.map(lang => prefix(lang) + path))))
const checksums = JSON.parse(read('checksums.json'))
const downloads = JSON.parse(read('worker/packages.json'))
for (const [path, asset] of Object.entries(downloads)) {
  const file = path.split('/').pop()
  if (!file.startsWith('AppSandbox-')) continue
  assert.deepEqual(checksums[file], {size:asset.size, sha256:asset.sha})
  for (const page of ['download/', 'desktop/']) {
    assert.ok(read(page+'index.html').includes('href="' + asset.url + '"'), file)
    assert.ok((await (await get('/'+page)).text()).includes('href="' + path + '"'), path)
  }
}
for (const url of pages) {
  const res = await get(url)
  assert.equal(res.status, 200, url)
  const html = await res.text()
  const locale = locales.slice(1).find(lang => url.startsWith(prefix(lang) + '/')) || 'en'
  const route = url.slice(prefix(locale).length)
  const vmPath = prefix(locale) + '/virtual-machines/'
  assert.ok(html.match(/<nav[^>]*id="nav">.*?<\/nav>/s)?.[0].includes('href="' + vmPath + '"'), url)
  if (route === '/virtual-machines/') {
    assert.ok(!html.includes('noindex'), url)
    required(prefix(locale).slice(1) + (locale === 'en' ? '' : '/') + 'media/virtual-machines.jpg')
  }
  if (route === '/computer-use/') {
    const suffix = locale === 'en' ? '' : '.' + locale.toLowerCase()
    for (const [stage, shot] of [['class="stage-3d"', 'opening'], ['id="second-display"', 'second']]) {
      const image = html.split(stage)[1]?.split('</div>')[0].match(/<img[^>]+src="([^"]+)"/)
      assert.equal(image?.[1], '/motion/pulse/' + shot + suffix + '.webp', url + ' ' + shot)
    }
  }
  const links = html.match(/<link\b[^>]*>/g) || []
  assert.ok(links.some(link => link.includes('rel="canonical"') && link.includes('href="' + origin + url + '"')), url)
  for (const lang of [...locales, 'x-default']) {
    const target = origin + (lang === 'x-default' ? '' : prefix(lang)) + route
    assert.ok(links.some(link => link.includes('hreflang="' + lang + '"') && link.includes('href="' + target + '"')), url + ' ' + lang)
  }
  for (const icon of ['favicon.ico','favicon-32x32.png','favicon-96x96.png','assets/1bd6d68bc7bcb9cb.svg','apple-touch-icon.png']) {
    const rel = icon === 'apple-touch-icon.png' ? 'apple-touch-icon' : 'icon'
    assert.ok(links.some(link => link.includes('rel="' + rel + '"') && link.includes('href="/' + icon + '"')), url + ' ' + icon)
  }
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])
  assert.equal(schema.inLanguage, locale, url)
  const description = html.match(/<meta\b(?=[^>]*name="description")[^>]*content="([^"]*)"/)[1]
  assert.equal(schema.description, description.replaceAll('&amp;', '&').replaceAll('&quot;', '"'), url)
}
assert.equal((await get('/missing-page')).status, 404)
const files = readdirSync('.', {recursive:true,withFileTypes:true}).filter(f =>
  f.isFile() && !/^(?:\.|dist\/|source\/|worker\/|node_modules\/)/.test(join(f.parentPath, f.name))
).map(f => f.parentPath + '/' + f.name)
assert.ok(files.includes('./index.html'))
for (const file of files) {
  if (!/\.(html|css)$/.test(file)) continue
  const content = read(file)
  const links = file.endsWith('.html') ? /(?:href|src|poster)="([^"]+)"/g : /url\(['"]?([^'")]+)['"]?\)/g
  for (const [, ref] of content.matchAll(links)) {
    if (/^(?:#|data:|mailto:|https?:)/i.test(ref)) continue
    const target = new URL(ref, new URL(file, origin))
    assert.equal(target.origin, origin, ref)
    required(target.pathname.slice(1) + (target.pathname.endsWith('/') ? 'index.html' : ''))
  }
}
for (const scene of ['motion/game/', 'gaming/playtest/']) {
  for (const map of ['tiles','props','monster','sky','gun']) required(scene + map + '.png')
}
for (const map of ['wall','desk','keys','tower','monitor','mat','mouse']) required('motion/game/'+map+'.webp')
const [, vertices, indices] = read('motion/game/graphics.js').match(/const layout=\[(\d+), (\d+)/)
const unpack = name => gunzipSync(readFileSync('motion/' + name))
assert.equal(unpack('game/scene.bin').length, vertices*15 + indices*(vertices<65536?2:4))
assert.ok(unpack('game/bloom.gz').length)
const parts = JSON.parse(read('motion/pulse/materials/parts.json'))
let bytes = 0
for (const [name,n,count] of parts) {
  if (!['cord','blinds'].includes(name)) required('motion/pulse/materials/'+name+'.webp')
  bytes += n*20 + count*2
}
assert.equal(unpack('pulse/materials/scene.gz').length, bytes)
for (const mesh of ['pulse.gz','inside.gz']) {
  const data = unpack('pulse/' + mesh)
  const offset = 4 + data.readUInt32LE(0)*18
  assert.ok(offset < data.length)
  assert.equal((data.length-offset) % (mesh==='pulse.gz'?2:4), 0)
}
assert.equal(statSync('motion/pulse/materials/canopy.bin').size % 16, 0)
assert.equal(JSON.parse(read('motion/pulse/path.json')).cameras[683].length, 16)
for (const path of ['motion/suzanne-GPL.txt','motion/ATTRIBUTION.txt','motion/xterm-LICENSE.txt',
  'media/OFL.txt','source/orbit-studio/main.js','licenses/ATTRIBUTION.txt']) required(path)
console.log('Verified 18 pages in 5 languages, static references, generated scripts, meshes and download metadata.')
