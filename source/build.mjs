import { readFileSync, writeFileSync, copyFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('../', import.meta.url)))
const read = path => readFileSync(path, 'utf8')
function bundle(paths) {
  return paths.map(name => read('motion/' + name + '.js')).join('\n;\n')
}

const orbit = read('source/orbit-studio/module.js.in').replace(
  /\/\* (main\.js|style\.css|body\.html) \*\//g,
  (_, file) => JSON.stringify(read('source/orbit-studio/' + file))
)
writeFileSync('motion/design-build.js', orbit)
const pulse = ['packed', 'launch', 'driver', 'edit', 'work', 'studio', 'mac',
  'screens', 'garden', 'surfaces', 'desktop', 'main']
writeFileSync('motion/pulse/scene.js', bundle(['hero-motion', ...pulse.map(name => 'pulse/' + name)]))
const game = bundle(['hero-motion', 'game/windows', 'desktops', 'game/graphics', 'game/editor', 'game/main'])
writeFileSync('motion/game/scene.js', '(()=>{\n' + game + '\n})()')
copyFileSync('404/index.html', '404.html')
