import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import ts from 'typescript';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

await mkdir('tmp/pdfs', { recursive: true });
await mkdir('output/pdf', { recursive: true });
for (const [source, target] of [['src/dragScroll.ts', 'dragScroll.mjs'], ['src/components/BackgroundMusicController.tsx', 'music.mjs'], ['src/App.tsx', 'app.mjs']]) {
  const text = (await readFile(source, 'utf8')).replace("import './invitation.css';", '').replace("'./components/BackgroundMusicController'", "'./music.mjs'").replace("'./dragScroll'", "'./dragScroll.mjs'");
  await writeFile(`tmp/pdfs/${target}`, ts.transpileModule(text, { compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText);
}
globalThis.window = { location: { hash: '', search: '' }, matchMedia: () => ({ matches: true }) };
const { default: App } = await import('../tmp/pdfs/app.mjs');
const publicBase = pathToFileURL(path.resolve('public')).href + '/';
const absoluteAssets = (s) => s.replace(/(["'(])\/(?!\/)/g, `$1${publicBase}`);
const css = (await readFile('src/invitation.css', 'utf8')).replace(/@media screen/g, '@media all').replace(/\(max-height:\s*\d+px\)/g, '(max-height:0px)');
const printCss = `
@media print {
 @page{size:135mm 240mm;margin:0}
 html,body,#root{height:auto!important;overflow:visible!important;background:white}
 *,*:before,*:after{animation:none!important;transition:none!important;print-color-adjust:exact!important;-webkit-print-color-adjust:exact!important}
 .print-invitation{width:135mm;max-width:none;margin:0}
 .intro-envelope.print-cover,.print-invitation .invite-card{width:135mm!important;height:240mm!important;min-height:0!important;max-height:240mm;overflow:hidden;break-inside:avoid;break-after:page;page-break-after:always;margin:0!important}
 .print-invitation .invite-card:last-child{break-after:auto;page-break-after:auto}
 .intro-envelope-art{height:100%;width:100%;object-fit:cover!important;opacity:1!important;transform:none!important}
 .print-invitation .card-content{height:100%;flex:1;padding-bottom:8%;opacity:1;filter:none}
 .card-content>*{opacity:1!important;transform:none!important;filter:none}
 .card-content>:first-child{margin-top:0!important}.card-content>:last-child{margin-bottom:0!important}
 .countdown-wrap,.music-toggle,.scroll-cue,.petals,.fairy-lights,.section-blend{display:none!important}
 .slide-1 .card-content{padding:60% 9% 8%}
 .slide-1 .logo{width:18cqw;height:18cqw}
 .slide-1 .names{font-size:10cqw}
 .slide-1 .invite-line{font-size:4cqw}
 .slide-2 .card-content{padding:7% 13% 20%}
 .slide-2 .parent-names{font-size:3.6cqw;line-height:1.5}
 .slide-2 .names.single{font-size:9cqw}
 .slide-2 .ganesha{width:9cqw;height:10cqw}
 .slide-3 .card-content{padding:0!important;flex:none}
 .slide-3 .celebration-flow{height:100%;margin:0;width:100%}
 .slide-3 .celebration-day{height:100%;min-height:0;padding:10% 8% 36%;justify-content:flex-start}
 .slide-3 .celebration-day .ganesha{width:8cqw;height:9cqw;margin-bottom:2cqw}
 .slide-3 .celebration-day .celebration-intro{margin:2cqw 0 4cqw}
 .slide-3 .celebration-day .divider{margin:1.8cqw auto}
 .slide-3 .celebration-note{max-width:58%;font-size:4.2cqw;line-height:1.3}
 .slide-3 .celebration-venue{font-size:4.4cqw;max-width:68%}
 .slide-4 .card-content{padding:13% 12% 85%}
 .slide-5 .card-content{padding:6% 12% 35%}
 .slide-6 .card-content{padding:5% 7% 10%;gap:0}
 .slide-6 .ganesha{width:7cqw;height:8cqw;margin-bottom:2cqw}
 .slide-6 .with-love{margin:0 0 1cqw;font-size:4cqw}
 .slide-6 .closing-names{flex-direction:row;flex-wrap:nowrap;font-size:8cqw;gap:2cqw;margin:0}
 .slide-6 .closing-message{width:91%;margin:5cqw auto;flex-shrink:0}
 .closing-message .message-toggle{display:none!important}
 .closing-message .closing-message-body{visibility:visible!important;opacity:1!important;transform:none!important;filter:none!important;animation:none!important}
 .slide-6 .invited-by{padding-top:3cqw;gap:2cqw}
 .slide-6 .invited-by p:not(.caps){font-size:4.2cqw}
 .slide-6 .invited-by .inviter-single-line:not(.caps){font-size:3.8cqw}
}
`;
for (const side of ['groom', 'bride']) {
  window.location.search = `?print&=${side}`;
  const html = renderToStaticMarkup(React.createElement(App))
    .replace(/<section class="intro-envelope[\s\S]*?<\/section>/, '')
    .replace('href="https://exquisite-mistyrose-lapwing-87.hostingersite.com/"', `href="https://exquisite-mistyrose-lapwing-87.hostingersite.com/?=${side}"`);
  await writeFile(`tmp/pdfs/${side}.html`, `<!doctype html><html><head><meta charset="utf-8"><title>${side === 'bride' ? 'Yashwitha & Sai Sravan' : 'Sai Sravan & Yashwitha'} Wedding Invitation</title><style>${absoluteAssets(css + printCss)}</style></head><body>${absoluteAssets(html)}</body></html>`);
}
console.log('Prepared groom and bride print layouts.');
