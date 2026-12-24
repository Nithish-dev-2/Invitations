import fs from 'node:fs/promises';
import path from 'node:path';
const root = process.cwd();
const stage = path.join(root,'site-publish');
const archive = path.join(root,'Un used','staging-'+new Date().toISOString().replace(/[:.]/g,'-'));
const assertInside = (p) => { const rel=path.relative(root,p);if(!rel||rel.startsWith('..')||path.isAbsolute(rel))throw new Error(`Outside workspace: ${p}`); };
const walk = async (dir) => (await Promise.all((await fs.readdir(dir,{withFileTypes:true})).map(async e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]))).flat();
const keep = new Set((await walk(path.join(root,'public'))).map(p=>path.relative(path.join(root,'public'),p)));
let archived=0;
for(const file of await walk(path.join(stage,'public'))) {
 const rel=path.relative(path.join(stage,'public'),file);
 if(keep.has(rel))continue;
 const target=path.join(archive,'public',rel);assertInside(file);assertInside(target);
 await fs.mkdir(path.dirname(target),{recursive:true});
 await fs.access(target).then(()=>{throw new Error('Archive target already exists: '+target);},()=>{});
 await fs.rename(file,target);archived++;
}
const oldDist=path.join(stage,'dist'), archivedDist=path.join(archive,'previous-dist');
assertInside(oldDist);assertInside(archivedDist);
if(await fs.stat(oldDist).then(()=>true,()=>false)) {
 for(const file of await walk(oldDist)) {
  const target=path.join(archivedDist,path.relative(oldDist,file));assertInside(file);assertInside(target);
  await fs.mkdir(path.dirname(target),{recursive:true});
  await fs.access(target).then(()=>{throw new Error('Previous build file already archived: '+target);},()=>{});
  await fs.rename(file,target);
 }
}
await fs.cp(path.join(root,'public'),path.join(stage,'public'),{recursive:true,force:true});
await fs.cp(path.join(root,'dist'),path.join(stage,'dist'),{recursive:true,force:true});
for(const rel of ['src/App.tsx','src/main.tsx','src/heroAssets.ts','src/stableViewport.ts','src/invitation.css','src/dragScroll.ts','src/components/BackgroundMusicController.tsx','index.html','.gitignore','scripts/optimize-public-assets.mjs','scripts/verify-public-assets.mjs','scripts/verify-link-preview.mjs','scripts/verify-invitation.mjs','scripts/verify-hero-loading.mjs','scripts/verify-stable-viewport.mjs','scripts/verify-background-music.mjs','scripts/export-invitation-pdfs.mjs','scripts/prepare-sacred-intro.py']) {
 await fs.copyFile(path.join(root,rel),path.join(stage,rel));
}
const rootFiles=await walk(path.join(root,'dist')),stageFiles=await walk(path.join(stage,'dist'));
if(rootFiles.length!==stageFiles.length)throw new Error('Build file count mismatch');
for(const file of rootFiles){const other=path.join(stage,'dist',path.relative(path.join(root,'dist'),file));if(!(await fs.readFile(file)).equals(await fs.readFile(other)))throw new Error('Build mismatch: '+file);}
console.log(`Staging synchronized: ${archived} obsolete public files archived, ${stageFiles.length} exact build files.`);
