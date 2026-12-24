import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import vm from 'node:vm';
import ts from 'typescript';
const exports = {};
const source = ts.transpileModule(await readFile('src/heroAssets.ts','utf8'), { compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022} }).outputText;
vm.runInNewContext(source,{exports});
for(const hash of ['',...Array.from({length:6},(_,i)=>`#slide-${i+1}`)]) {
 for(const framed of [false,true]) for(const asset of exports.heroAssets(hash,framed)) await access(`public${asset}`);
}
const images=[];
let resolveDecode;
const promise=exports.loadImages(['/one.webp','/two.webp'],()=>{
 const image={naturalWidth:100,decode:()=>new Promise(resolve=>{resolveDecode=resolve;})};images.push(image);return image;
});
let ready=false;promise.then(()=>{ready=true;});
await Promise.resolve();assert.equal(ready,false,'Must wait for the images');
images[0].decode=()=>Promise.resolve();images[0].onload();
images[1].onload();await Promise.resolve();assert.equal(ready,false,'Must wait for decoding, not just download');
resolveDecode();await promise;assert.equal(ready,true);
let broken;
const failure=exports.loadImages(['/broken.webp'],()=>{broken={naturalWidth:0};return broken;});
broken.onerror();await assert.rejects(failure,/Image unavailable/);
const html=await readFile('index.html','utf8');
assert.match(html,/class="boot" role="status" aria-live="polite">Loading\.\.\./);
assert.ok(!/<div class="boot"[^>]*>\s*<img/.test(html));
console.log('Hero loading verified: opening/deep-link assets, download and decode gating, failure handling, solid HTML fallback.');
