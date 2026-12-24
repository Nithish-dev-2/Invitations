// Bundle the verified Vite output into a portable single-file invitation.
// Use dist/ for hosting so the fonts, images and music can be cached separately.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'

const assetTypes = { svg: 'image/svg+xml', webp: 'image/webp', woff2: 'font/woff2', mp3: 'audio/mpeg' }
let page = readFileSync('dist/index.html', 'utf8')
const scriptTag = /<script type="module" crossorigin src="\.\/(assets\/[^"]+\.js)"><\/script>/
const match = page.match(scriptTag)
if (!match) throw Error('Cannot find the Vite entry script')
let bundle = readFileSync('dist/' + match[1], 'utf8')
for (const dir of ['art', 'audio', 'fonts']) {
  for (const file of readdirSync('dist/' + dir)) {
    const mime = assetTypes[file.split('.').pop()]
    if (!mime) continue
    const path = dir + '/' + file
    const uri = 'data:' + mime + ';base64,' + readFileSync('dist/' + path).toString('base64')
    bundle = bundle.replaceAll('./' + path, uri)
    page = page.replaceAll('./' + path, uri).replaceAll("url('" + path + "')", "url('" + uri + "')")
  }
}
// Keep the licence notices with the embedded fonts.
const notices = readdirSync('dist/fonts').filter(n => n.endsWith('.txt'))
  .map(n => readFileSync('dist/fonts/' + n,'utf8')).join('\n').replaceAll('--','—')
page = page.replace(scriptTag, () => '<script type="module">' + bundle.replace(/<\/script/gi, '<\\/script') + '</script>')
if (/["']\.\/(art|fonts|audio|assets)\//.test(page)) throw Error('Unbundled resource in portable invitation')
writeFileSync('SC-Preview.html', page + '\n<!--\n' + notices + '\n-->\n')
