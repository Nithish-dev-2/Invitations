import assert from 'node:assert/strict';
import {readFile,mkdir,writeFile,access} from 'node:fs/promises';
import ts from 'typescript';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
await mkdir('tmp/invitation-check',{recursive:true});
for(const [source,target] of [['src/dragScroll.ts','dragScroll.mjs'],['src/components/BackgroundMusicController.tsx','music.mjs'],['src/components/RsvpForm.tsx','rsvp.mjs'],['src/App.tsx','app.mjs']]) {
  const text=(await readFile(source,'utf8')).replace("import './invitation.css';",'').replace("'./components/BackgroundMusicController'","'./music.mjs'").replace("'./dragScroll'","'./dragScroll.mjs'").replace("'./components/RsvpForm'","'./rsvp.mjs'");
  await writeFile(`tmp/invitation-check/${target}`,ts.transpileModule(text,{compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText);
}
globalThis.window={location:{hash:'',search:''},matchMedia:()=>({matches:true})};
const {default:App}=await import('../tmp/invitation-check/app.mjs');
const render=()=>renderToStaticMarkup(React.createElement(App));
const cover=render();assert.match(cover,/Shanku, Namam and Chakra/);assert.match(cover,/Open Invitation/);assert.ok(!cover.includes('Lord Ganesha'));
for(let i=1;i<=6;i++){
  window.location.hash=`#slide-${i}`;const html=render();
  assert.equal((html.match(/<article/g)||[]).length,6,`All six pages should be stacked when opening at slide ${i}`);assert.match(html,new RegExp(`id="slide-${i}"`));
  assert.match(html,/Lord Ganesha/);assert.ok(!html.includes('Shanku, Namam'));
  for(const [,path] of html.matchAll(/(?:src|href)="(\/invitation\/[^"?]+|\/music.mp3)"/g))await access(`public${path}`);
  if(i===1){assert.ok(!html.includes('S/o Mr.'));assert.match(html,/monogram/);}
  if(i===2){assert.match(html,/Venkateswara Rao Surapaneni/);assert.match(html,/Malathi Veeravalli/);}
  if(i===3){assert.match(html,/Pellikoduku Event/);assert.ok(!html.includes('Pellikuthuru Event'));assert.match(html,/11:00 AM onwards/);}
  if(i===4||i===5)assert.match(html,/https:\/\/www.google.com\/maps\/search/);
  if(i===6){assert.match(html,/Jampana Ashok/);assert.match(html,/Harika Veeravalli/);}
}
window.location.hash='#slide-3';
for(const side of ['groom','bride']) for(const query of [`?${side}`,`?=${side}`,`?side=${side}`]) {
 window.location.search=query;const html=render();
 const first=side==='bride'?'Yashwitha':'Sai Sravan';
 assert.ok(html.includes(`<h1 class="names"><span>${first}</span>`));
 assert.ok(html.includes(`<h2 class="names single">${first}</h2>`));
 const invited=html.slice(html.indexOf('class="invited-by"'));
 assert.equal(invited.includes('Harika Veeravalli'),side==='bride');
 assert.equal(invited.includes('Jampana Ashok'),side==='groom');
 assert.equal(html.includes('Pellikuthuru Event'),side==='bride');
 assert.equal(html.includes('10:30 AM onwards'),side==='bride');
 assert.equal(html.includes('Pellikoduku Event'),side==='groom');
}
window.location.search='?print=1';const print=render();assert.equal((print.match(/<article/g)||[]).length,6);assert.match(print,/print-cover/);
console.log('Verified opening, six stacked scrolling pages, all artwork paths, family and event details, map links, bride/groom links, and complete print view.');
