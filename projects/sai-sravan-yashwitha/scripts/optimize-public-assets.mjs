import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';
import ts from 'typescript';

const root = process.cwd(), publicRoot = path.join(root, 'public'), archiveRoot = path.join(root, 'Un used', 'public');
const apply = process.argv.includes('--apply');
const walk = async (dir) => (await Promise.all((await fs.readdir(dir, { withFileTypes: true })).map(async (e) => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]))).flat();
const inside = (parent, child) => { const relative = path.relative(parent, child); if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) throw new Error(`Unsafe asset path: ${child}`); };
const sources = new Map();
async function visit(file) {
  if (sources.has(file)) return;
  const text = await fs.readFile(file, 'utf8'); sources.set(file, text);
  if (!/\.[cm]?[jt]sx?$/.test(file)) return;
  const ast = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
  const imports = ast.statements.filter((s) => ts.isImportDeclaration(s) || ts.isExportDeclaration(s)).map((s) => s.moduleSpecifier?.text).filter((s) => s?.startsWith('.'));
  for (const specifier of imports) {
    const base = path.resolve(path.dirname(file), specifier);
    for (const candidate of [base, ...['.tsx', '.ts', '.jsx', '.js', '.css'].map((ext) => base + ext)]) {
      try { if ((await fs.stat(candidate)).isFile()) { await visit(candidate); break; } } catch {}
    }
  }
}
await visit(path.join(root, 'src/main.tsx'));
sources.set(path.join(root, 'index.html'), await fs.readFile('index.html', 'utf8'));
const replacements = {
  '/invitation/intro-envelope.jpg': '/invitation/intro-envelope-sacred.jpg',
  '/invitation/site/celebrations.jpg': '/invitation/site/celebrations-festive-mobile-v6.jpg',
  '/invitation/site/celebrations-festive-mobile-v3.jpg': '/invitation/site/celebrations-festive-mobile-v6.jpg',
  '/invitation/site/parents.jpg': '/invitation/site/parents-mobile-v2.jpg',
  '/invitation/site/reception.jpg': '/invitation/site/reception-mobile-v2.jpg',
  '/invitation/site/message-card-frame.svg': '/invitation/site/message-card-generated.png',
  '/share-thumbnail.jpg': '/thumbnail.jpg',
};
for (const [file, original] of sources) {
  let text = original;
  for (const [before, after] of Object.entries(replacements)) text = text.split(before).join(after);
  sources.set(file, text);
}
const initialFiles = await walk(publicRoot);
const combined = [...sources.values()].join('\n');
const used = new Set(['favicon.svg', '_redirects', '.htaccess', 'thumbnail.jpg', 'robots.txt']);
for (const file of initialFiles) if (/OFL\.txt$/i.test(file)) used.add(path.relative(publicRoot, file).replaceAll('\\', '/'));
for (const file of initialFiles) {
  const rel = path.relative(publicRoot, file).replaceAll('\\', '/');
  if (combined.includes('/' + rel)) used.add(rel);
}
const app = sources.get(path.join(root, 'src/App.tsx'));
for (const match of app.matchAll(/\bart\(([^)]*)\)/g)) for (const name of match[1].matchAll(/['"]([^'"]+)['"]/g)) used.add(`invitation/site/${name[1]}.webp`);
const conversions = [];
for (const rel of used) if (/\.(?:png|jpe?g)$/i.test(rel) && !/thumbnail/.test(rel)) {
  conversions.push({ from: rel, to: rel.replace(/\.(?:png|jpe?g)$/i, '.webp') });
}
const plan = { sourceFiles: [...sources.keys()].map((p) => path.relative(root, p)), conversions, referencedAssets: [...used].sort(), publicFilesBefore: initialFiles.length, bytesBefore: (await Promise.all(initialFiles.map(async (p) => (await fs.stat(p)).size))).reduce((a, b) => a + b, 0) };
if (!apply) { console.log(JSON.stringify(plan, null, 2)); process.exit(); }
const converted = [];
for (const { from, to } of conversions) {
  const source = path.join(publicRoot, from), target = path.join(publicRoot, to);
  let pipeline = sharp(source).rotate();
  if (from.includes('logo-transparent')) pipeline = pipeline.resize({ width: 600, withoutEnlargement: true });
  if (from.includes('message-card-generated')) pipeline = pipeline.resize({ width: 1100, withoutEnlargement: true });
  if (from.includes('phone-surround')) pipeline = pipeline.resize({ width: 1600, withoutEnlargement: true });
  await pipeline.webp({ quality: from.endsWith('/wedding.jpg') ? 84 : 86, alphaQuality: 100, effort: 6 }).toFile(target);
  converted.push({ from, to, before: (await fs.stat(source)).size, after: (await fs.stat(target)).size });
  for (const [file, text] of sources) sources.set(file, text.split('/' + from).join('/' + to));
  used.delete(from); used.add(to);
}
const thumbnailSource = await fs.access(path.join(publicRoot, 'thumbnail.png')).then(() => path.join(publicRoot, 'thumbnail.png')).catch(() => path.join(archiveRoot, 'thumbnail.png'));
await sharp(thumbnailSource).rotate().resize(1200, 1200, { fit: 'inside', withoutEnlargement: true }).flatten({ background: '#67141b' }).jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(publicRoot, 'thumbnail.jpg'));
const thumbnailHash = crypto.createHash('sha256').update(await fs.readFile(path.join(publicRoot, 'thumbnail.jpg'))).digest('hex').slice(0, 12);
await fs.writeFile(path.join(publicRoot, 'robots.txt'), 'User-agent: *\nAllow: /\n');
for (const [file, text] of sources) await fs.writeFile(file, file.endsWith('index.html') ? text.replace(/thumbnail\.jpg(?:\?v=[a-f0-9]+)?/g, `thumbnail.jpg?v=${thumbnailHash}`) : text);
const moved = [];
for (const file of await walk(publicRoot)) {
  const rel = path.relative(publicRoot, file).replaceAll('\\', '/');
  if (used.has(rel)) continue;
  const target = path.join(archiveRoot, rel);
  inside(publicRoot, file); inside(archiveRoot, target);
  await fs.mkdir(path.dirname(target), { recursive: true });
  try { await fs.access(target); throw new Error(`Archive already contains ${rel}; refusing overwrite`); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  const bytes = (await fs.stat(file)).size;
  await fs.rename(file, target); moved.push({ file: rel, bytes });
}
const finalFiles = await walk(publicRoot);
const result = { ...plan, converted, moved, thumbnailHash, publicFilesAfter: finalFiles.length, bytesAfter: (await Promise.all(finalFiles.map(async (p) => (await fs.stat(p)).size))).reduce((a, b) => a + b, 0) };
await fs.mkdir('output/optimization', { recursive: true });
await fs.writeFile('output/optimization/asset-report.json', JSON.stringify(result, null, 2));
console.log(JSON.stringify({ beforeBytes: result.bytesBefore, afterBytes: result.bytesAfter, filesBefore: result.publicFilesBefore, filesAfter: result.publicFilesAfter, converted: converted.length, archived: moved.length, thumbnailHash }));
