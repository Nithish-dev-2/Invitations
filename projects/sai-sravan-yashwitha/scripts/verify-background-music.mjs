import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import ts from 'typescript';

const listeners = () => {
  const handlers = new Map();
  return {
    addEventListener(type, fn) { if (!handlers.has(type)) handlers.set(type, new Set()); handlers.get(type).add(fn); },
    removeEventListener(type, fn) { handlers.get(type)?.delete(fn); },
    emit(type) { for (const fn of handlers.get(type) || []) fn({ target: { closest: () => null } }); },
    count() { return [...handlers.values()].reduce((n, set) => n + set.size, 0); },
  };
};
let focused = true;
const document = { ...listeners(), hidden: false, hasFocus: () => focused };
const window = listeners();
const pending = [];
const audio = { paused: true, volume: 1, play() { return new Promise((resolve) => pending.push(() => { this.paused = false; resolve(); })); }, pause() { this.paused = true; } };
let refs = 0;
const effects = [];
const react = { useRef(value) { return { current: refs++ === 0 ? audio : value }; }, useState(value) { return [value, () => {}]; }, useEffect(fn) { effects.push(fn); } };
const jsx = { jsx: (type, props) => ({ type, props }), jsxs: (type, props) => ({ type, props }), Fragment: 'fragment' };
const source = ts.transpileModule(await readFile('src/components/BackgroundMusicController.tsx', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 } }).outputText;
const exports = {};
vm.runInNewContext(source, { exports, require: (name) => name === 'react' ? react : jsx, document, window });
const tree = exports.BackgroundMusicController({ audioUrl: '/music.mp3' });
const cleanup = effects[0]();
const settle = async () => { pending.splice(0).forEach((resolve) => resolve()); await Promise.resolve(); await Promise.resolve(); };
document.hidden = true;
document.emit('visibilitychange');
await settle();
assert.equal(audio.paused, true, 'A delayed play must stop after switching tabs');
document.hidden = false;
document.emit('visibilitychange');
await settle();
assert.equal(audio.paused, false, 'Playback may resume on return');
focused = false;
window.emit('blur');
assert.equal(audio.paused, true, 'Minimizing or losing window focus pauses immediately');
document.emit('click');
assert.equal(pending.length, 0, 'Background interactions cannot start playback');
focused = true;
window.emit('focus');
await settle();
assert.equal(audio.paused, false);
window.emit('pagehide');
assert.equal(audio.paused, true, 'Leaving or closing the page pauses');
document.emit('click');
assert.equal(pending.length, 0);
window.emit('pageshow');
await settle();
document.emit('freeze');
assert.equal(audio.paused, true, 'Freezing the page pauses');
document.emit('resume');
await settle();
tree.props.children[1].props.onClick();
assert.equal(audio.paused, true, 'Manual mute pauses');
window.emit('blur'); window.emit('focus');
await settle();
assert.equal(audio.paused, true, 'Manual mute persists on return');
cleanup();
assert.equal(document.count() + window.count(), 0, 'Cleanup removes lifecycle listeners');
assert.equal(audio.paused, true);
console.log('Music lifecycle checks passed: hidden tab, delayed playback, focus, page exit, freeze, manual mute, cleanup.');
