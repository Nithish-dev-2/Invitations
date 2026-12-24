import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
const walk = async (dir) => (await Promise.all((await fs.readdir(dir, { withFileTypes:true })).map(async (e) => e.isDirectory() ? walk(path.join(dir,e.name)) : [path.join(dir,e.name)]))).flat();
const files = await walk('dist');
const references = new Set();
for (const file of files.filter((f) => /\.(html|css|js)$/.test(f))) {
  const source = await fs.readFile(file,'utf8');
  for (const match of source.matchAll(/["'(](\/[^"'()\s{}$]+?\.(?:webp|jpg|svg|woff2|ttf|mp4|mp3))(?:[?#][^"'()\s]*)?["')]/g)) references.add(match[1]);
}
const app = await fs.readFile('src/App.tsx','utf8');
for (const match of app.matchAll(/\bart\(([^)]*)\)/g)) for (const name of match[1].matchAll(/['"]([^'"]+)['"]/g)) references.add(`/invitation/site/${name[1]}.webp`);
for (const ref of references) await fs.access(path.join('dist',decodeURIComponent(ref.slice(1))));
assert.ok(files.every((f) => !/\.(png|jpe?g|pdf)$/i.test(f) || path.basename(f)==='thumbnail.jpg'), 'Only the social JPG should remain outside WebP');
assert.ok(!files.some((f)=>/Un used|Unused|reference/.test(f)));
const pub = await walk('public');
for (const file of pub) await fs.access(path.join('dist',path.relative('public',file)));
console.log(`Verified ${references.size} asset references; ${pub.length} public files; no archived images or PDFs in dist.`);
