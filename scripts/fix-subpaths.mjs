import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const projectsDir = path.join(root, 'projects')
const invitations = JSON.parse(fs.readFileSync(path.join(root, 'data', 'invitations.json'), 'utf8'))

const TEXT_EXTS = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs', '.css', '.scss', '.html', '.json'])
const SKIP_FILES = new Set(['package.json', 'package-lock.json', 'tsconfig.json', 'tsconfig.app.json', 'tsconfig.node.json'])
const IGNORE_PUBLIC = new Set(['.htaccess', '_redirects', 'robots.txt', 'index.html'])

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function walk(dir, results = []) {
  if (!fs.existsSync(dir)) return results
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (['node_modules', 'dist', '.git'].includes(entry.name)) continue
      walk(full, results)
    } else if (entry.isFile()) {
      if (SKIP_FILES.has(entry.name)) continue
      if (TEXT_EXTS.has(path.extname(entry.name).toLowerCase())) results.push(full)
    }
  }
  return results
}

function rewriteContent(content, slug, publicEntries, isHtml) {
  if (publicEntries.length === 0) return { content, count: 0 }
  // Sort longest first so e.g. "logo-gold.png" matches before "logo"
  const sorted = [...publicEntries].sort((a, b) => b.length - a.length)
  const alt = sorted.map(escapeRegex).join('|')
  let count = 0

  // Match root-absolute local public/ asset paths in quotes, backticks, CSS url(...), or unquoted HTML attrs.
  // Excludes external URLs (https://...), protocol-relative (//...), and already-prefixed (/<slug>/...).
  const quotedOrUrl = new RegExp(
    `(["'\`(\\s=,])/(?!${escapeRegex(slug)}/)(${alt})(?=[/"'\`?#)\\s,>]|$)`,
    'g'
  )

  let next = content.replace(quotedOrUrl, (match, prefix, entry) => {
    // Avoid rewriting double-slash protocol-relative URLs or paths like "https://foo.com/assets/x"
    if (prefix === '/' ) return match
    count++
    return `${prefix}/${slug}/${entry}`
  })

  // Handle start-of-string edge case (rare in CSS/JSON)
  const startRe = new RegExp(`^/(?!${escapeRegex(slug)}/)(${alt})(?=[/"'\`?#)\\s,>]|$)`)
  if (startRe.test(next)) {
    next = next.replace(startRe, (_m, entry) => {
      count++
      return `/${slug}/${entry}`
    })
  }

  // Handle HTML attributes specifically if there's an unquoted space case (already covered above).
  // Also guard against accidentally rewriting og:url / canonical if any file had a matching root filename.
  if (isHtml) {
    next = next.replace(
      new RegExp(`(https?://[^"'\\s<>]+)/${escapeRegex(slug)}/(${alt})`, 'g'),
      (match, origin, entry) => {
        count--
        return `${origin}/${entry}`
      }
    )
  }

  // Guard against rewriting full URLs inside JS/TS/CSS/JSON strings too (e.g. "https://example.com/assets/...")
  next = next.replace(
    new RegExp(`(https?://[^"'\\s<>()\`]+)/${escapeRegex(slug)}/(${alt})`, 'g'),
    (match, origin, entry) => {
      count--
      return `${origin}/${entry}`
    }
  )

  return { content: next, count }
}

let grandTotal = 0
for (const inv of invitations) {
  const projectDir = path.join(projectsDir, inv.slug)
  const publicDir = path.join(projectDir, 'public')
  if (!fs.existsSync(projectDir)) {
    console.warn(`SKIP missing project: ${inv.slug}`)
    continue
  }

  const publicEntries = fs.existsSync(publicDir)
    ? fs.readdirSync(publicDir).filter((name) => !IGNORE_PUBLIC.has(name) && !name.startsWith('.'))
    : []

  const extraConfigs = fs
    .readdirSync(projectDir)
    .filter((name) => /^tailwind\.config\.(js|cjs|mjs|ts)$/.test(name))
    .map((name) => path.join(projectDir, name))

  const targets = [
    path.join(projectDir, 'index.html'),
    ...extraConfigs,
    ...walk(path.join(projectDir, 'src')),
    ...walk(publicDir).filter((file) => {
      const ext = path.extname(file).toLowerCase()
      return ext === '.css' || ext === '.json'
    }),
  ].filter((f) => fs.existsSync(f))

  let projCount = 0
  let filesChanged = 0
  for (const file of targets) {
    const raw = fs.readFileSync(file, 'utf8')
    const isHtml = path.extname(file).toLowerCase() === '.html'
    const { content, count } = rewriteContent(raw, inv.slug, publicEntries, isHtml)
    if (content !== raw) {
      fs.writeFileSync(file, content, 'utf8')
      filesChanged++
      projCount += count
    }
  }
  grandTotal += projCount
  console.log(
    `${inv.slug.padEnd(22)} | public=${String(publicEntries.length).padStart(2)} | files=${String(filesChanged).padStart(2)} | rewrites=${projCount}`
  )
}
console.log(`TOTAL REWRITES: ${grandTotal}`)
