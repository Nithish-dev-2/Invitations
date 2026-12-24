import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const projectsDir = path.join(root, 'projects')
const distDir = path.join(root, 'dist')
const dataPath = path.join(root, 'data', 'invitations.json')
const invitations = JSON.parse(fs.readFileSync(dataPath, 'utf8'))

const args = process.argv.slice(2)
const hubOnly = args.includes('--hub-only')
const skipHub = args.includes('--skip-hub')
const cleanModules = args.includes('--clean-modules')
const skipInstall = args.includes('--skip-install')
const onlyArg = args.find((a) => a.startsWith('--only='))
const onlySet = onlyArg
  ? new Set(onlyArg.slice('--only='.length).split(',').map((s) => s.trim()).filter(Boolean))
  : null

const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm'

function run(cmd, cmdArgs, cwd) {
  const result = spawnSync(cmd, cmdArgs, {
    cwd,
    stdio: 'inherit',
    shell: process.platform === 'win32' && cmd.endsWith('.cmd'),
    env: { ...process.env, NODE_OPTIONS: process.env.NODE_OPTIONS || '--max-old-space-size=4096' },
  })
  if (result.status !== 0) {
    throw new Error(`Command failed (${result.status}): ${cmd} ${cmdArgs.join(' ')} in ${cwd}`)
  }
}

function buildHub() {
  fs.mkdirSync(path.join(distDir, 'data'), { recursive: true })
  fs.copyFileSync(path.join(root, 'index.html'), path.join(distDir, 'index.html'))
  fs.copyFileSync(dataPath, path.join(distDir, 'data', 'invitations.json'))
  const assetsSrc = path.join(root, 'assets')
  const assetsDst = path.join(distDir, 'assets')
  if (fs.existsSync(assetsSrc)) {
    fs.cpSync(assetsSrc, assetsDst, { recursive: true, force: true })
  }
  console.log('HUB OK -> dist/index.html, dist/data/invitations.json & dist/assets/')
}

function findViteBin(projectDir) {
  const viteJs = path.join(projectDir, 'node_modules', 'vite', 'bin', 'vite.js')
  if (fs.existsSync(viteJs)) return viteJs
  throw new Error(`vite binary not found at ${viteJs}`)
}

function findNextBin(projectDir) {
  const nextBin = path.join(projectDir, 'node_modules', 'next', 'dist', 'bin', 'next')
  if (fs.existsSync(nextBin)) return nextBin
  throw new Error(`next binary not found at ${nextBin}`)
}

function isNextProject(inv, projectDir) {
  return (
    inv.type === 'next' ||
    fs.existsSync(path.join(projectDir, 'next.config.ts')) ||
    fs.existsSync(path.join(projectDir, 'next.config.mjs')) ||
    fs.existsSync(path.join(projectDir, 'next.config.js'))
  )
}

function buildInvitation(inv) {
  const projectDir = path.join(projectsDir, inv.slug)
  const outDir = path.join(distDir, inv.slug)
  const hasLock = fs.existsSync(path.join(projectDir, 'package-lock.json'))
  const isNext = isNextProject(inv, projectDir)
  const hasModules = isNext
    ? fs.existsSync(path.join(projectDir, 'node_modules', 'next', 'dist', 'bin', 'next'))
    : fs.existsSync(path.join(projectDir, 'node_modules', 'vite', 'bin', 'vite.js'))

  const t0 = Date.now()
  console.log(`\n=== [${inv.number}/${invitations.length}] ${inv.slug} (${inv.title})${isNext ? ' [Next.js export]' : ''} ===`)

  if (!skipInstall && !hasModules) {
    if (hasLock) {
      try {
        run(npmCmd, ['ci', '--no-audit', '--no-fund', '--prefer-offline'], projectDir)
      } catch {
        console.warn(`npm ci failed for ${inv.slug}; retrying with npm install --no-audit --no-fund`)
        run(npmCmd, ['install', '--no-audit', '--no-fund', '--prefer-offline'], projectDir)
      }
    } else {
      run(npmCmd, ['install', '--no-audit', '--no-fund', '--prefer-offline'], projectDir)
    }
  }

  if (isNext) {
    const nextBin = findNextBin(projectDir)
    run(process.execPath, [nextBin, 'build'], projectDir)
    const exportedDir = path.join(projectDir, 'out')
    if (!fs.existsSync(exportedDir)) {
      throw new Error(`Next.js static export directory not found at ${exportedDir}`)
    }
    fs.rmSync(outDir, { recursive: true, force: true })
    fs.cpSync(exportedDir, outDir, { recursive: true })
    fs.rmSync(exportedDir, { recursive: true, force: true })
    fs.rmSync(path.join(projectDir, '.next'), { recursive: true, force: true })
  } else {
    const viteJs = findViteBin(projectDir)
    fs.mkdirSync(outDir, { recursive: true })
    run(
      process.execPath,
      [viteJs, 'build', `--base=/${inv.slug}/`, '--outDir', outDir, '--emptyOutDir'],
      projectDir
    )
  }

  if (cleanModules) {
    const nm = path.join(projectDir, 'node_modules')
    if (fs.existsSync(nm)) {
      fs.rmSync(nm, { recursive: true, force: true })
    }
  }

  const secs = ((Date.now() - t0) / 1000).toFixed(1)
  console.log(`OK ${inv.slug} (${secs}s) -> dist/${inv.slug}/`)
}

fs.mkdirSync(distDir, { recursive: true })
if (!skipHub) buildHub()

if (hubOnly) {
  process.exit(0)
}

const targets = onlySet ? invitations.filter((inv) => onlySet.has(inv.slug)) : invitations
const failures = []
const startAll = Date.now()

for (const inv of targets) {
  try {
    buildInvitation(inv)
  } catch (err) {
    console.error(`FAILED ${inv.slug}: ${err.message}`)
    failures.push({ slug: inv.slug, error: err.message })
  }
}

const totalSecs = ((Date.now() - startAll) / 1000).toFixed(1)
console.log(`\nDONE: ${targets.length - failures.length}/${targets.length} built in ${totalSecs}s`)
if (failures.length > 0) {
  console.error('FAILURES:', JSON.stringify(failures, null, 2))
  process.exit(1)
}
