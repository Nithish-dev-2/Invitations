import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const distDir = path.join(root, 'dist')
const invitations = JSON.parse(fs.readFileSync(path.join(root, 'data', 'invitations.json'), 'utf8'))

const IGNORE_NAMES = new Set(['.htaccess', '_redirects', 'robots.txt'])

function decodePath(raw) {
  const clean = raw.split(/[?#]/)[0]
  try {
    return decodeURIComponent(clean)
  } catch {
    return clean
  }
}

function getAllFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) getAllFiles(full, out)
    else out.push(full)
  }
  return out
}

function dirSize(dir) {
  return getAllFiles(dir).reduce((acc, f) => acc + fs.statSync(f).size, 0)
}

let missingTotal = 0
let grandBytes = 0

if (!fs.existsSync(path.join(distDir, 'index.html'))) {
  console.error('MISSING dist/index.html')
  process.exit(1)
}
if (!fs.existsSync(path.join(distDir, 'data', 'invitations.json'))) {
  console.error('MISSING dist/data/invitations.json')
  process.exit(1)
}

for (const inv of invitations) {
  const slugDir = path.join(distDir, inv.slug)
  const indexHtml = path.join(slugDir, 'index.html')
  if (!fs.existsSync(indexHtml)) {
    console.error(`MISSING ${inv.slug}/index.html`)
    missingTotal++
    continue
  }

  const sizeMB = (dirSize(slugDir) / (1024 * 1024)).toFixed(1)
  grandBytes += dirSize(slugDir)

  // Inspect index.html + CSS + JS for broken /<slug>/... references and stray root-absolute local asset refs
  const filesToScan = getAllFiles(slugDir).filter((f) => {
    const ext = path.extname(f).toLowerCase()
    return ext === '.html' || ext === '.css' || (ext === '.js' && (f.includes(`${path.sep}assets${path.sep}`) || f.includes(`${path.sep}_next${path.sep}`)))
  })

  const missingRefs = new Set()
  const strayRootRefs = new Set()
  const slugPrefixRe = new RegExp(`/${inv.slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/([^"'\\s<>()\`\\]]+)`, 'g')
  const strayRe = /["'(\s=](\/(?:assets|images|img|audio|music|media|art|fonts|Font|Assests|opening|thank-you|celebrations|families|backgrounds|couples|invitation|pond|temple-water|venue|videos|wedding-opening|branding|scenes)\/[^"'\s<>()`\\]+|\/music\.mp3|\/scrollHand\.json)/g

  for (const file of filesToScan) {
    const text = fs.readFileSync(file, 'utf8')
    for (const m of text.matchAll(slugPrefixRe)) {
      const rel = decodePath(m[1])
      if (IGNORE_NAMES.has(rel)) continue
      // Skip dynamic template literal prefixes ending in / or containing $
      if (rel.includes('$') || rel.endsWith('/')) continue
      // Skip plain JS regex fragments or query strings
      if (rel.includes('{') || rel.includes('}')) continue
      const target = path.join(slugDir, rel)
      if (!fs.existsSync(target)) {
        missingRefs.add(`/${inv.slug}/${rel}`)
      }
    }

    for (const m of text.matchAll(strayRe)) {
      const hit = m[1]
      if (hit.startsWith(`/${inv.slug}/`)) continue
      if (hit.includes('$') || hit.endsWith('/')) continue
      strayRootRefs.add(hit)
    }
  }

  const mCount = missingRefs.size
  const sCount = strayRootRefs.size
  missingTotal += mCount
  console.log(
    `${mCount === 0 && sCount === 0 ? 'OK  ' : 'WARN'} ${inv.slug.padEnd(22)} | ${sizeMB.padStart(5)} MB | missing=${mCount} | strayRoot=${sCount}`
  )
  if (mCount > 0) console.log('   missing:', [...missingRefs].slice(0, 8))
  if (sCount > 0) console.log('   strayRoot:', [...strayRootRefs].slice(0, 8))
}

console.log(`\nTOTAL DIST SIZE: ${(grandBytes / (1024 * 1024)).toFixed(1)} MB | MISSING REFS: ${missingTotal}`)
if (missingTotal > 0) process.exit(1)
