import {Linter} from '/opt/node22/lib/node_modules/eslint/lib/api.js';
import fs from 'fs';
const files=process.argv.slice(2);
// combine: classic scripts share global scope; lint each separately but with globals from others
const linter=new Linter({configType:'flat'});
const browserGlobals={};
for(const k of Object.getOwnPropertyNames(globalThis))browserGlobals[k]='readonly';
for(const k of ['window','document','localStorage','sessionStorage','navigator','location','history','fetch','alert','confirm','prompt','requestAnimationFrame','cancelAnimationFrame','getComputedStyle','matchMedia','IntersectionObserver','ResizeObserver','MutationObserver','HTMLElement','Element','Node','Event','CustomEvent','KeyboardEvent','FileReader','Blob','File','URL','URLSearchParams','Image','Audio','speechSynthesis','SpeechSynthesisUtterance','XLSX','pdfjsLib','DOMParser','XMLSerializer','Intl','screen','innerWidth','innerHeight','scrollTo','scrollY','scrollX','open','print','performance','indexedDB','crypto','TextDecoder','TextEncoder','AbortController','FormData','Headers','Response','Request','Worker','structuredClone','queueMicrotask','devicePixelRatio','outerWidth','getSelection','NodeFilter','Range','Option','HTMLInputElement','HTMLSelectElement','HTMLTextAreaElement','SVGElement','CSS','visualViewport','top','self','parent','frames','opener','name','status','event','close','focus','blur','scroll','scrollBy','atob','btoa','caches','webkitSpeechRecognition','SpeechRecognition','MediaRecorder','AudioContext','webkitAudioContext','ClipboardItem','PointerEvent','MouseEvent','TouchEvent','WheelEvent','DragEvent','InputEvent','FocusEvent','AnimationEvent','ImageData','OffscreenCanvas','Path2D','createImageBitmap','BroadcastChannel','MessageChannel','postMessage','addEventListener','removeEventListener','dispatchEvent','innerHeight','pageYOffset','pageXOffset','customElements','ShadowRoot','DocumentFragment','Text','Comment','HTMLCanvasElement','HTMLAnchorElement','HTMLImageElement','HTMLDetailsElement','HTMLDialogElement','HTMLButtonElement','HTMLFormElement','CSSStyleSheet','MediaQueryList']) browserGlobals[k]='readonly';
// collect top-level names from all files via parse
const allTop={};
for(const f of files){
  const src=fs.readFileSync(f,'utf8');
  const m=linter.verify(src,{languageOptions:{ecmaVersion:2024,sourceType:'script'},rules:{}});
}
const g=JSON.parse(fs.readFileSync('topnames.json','utf8'));
for(const k of g) browserGlobals[k]='writable';
for(const f of files){
  const src=fs.readFileSync(f,'utf8');
  const msgs=linter.verify(src,{languageOptions:{ecmaVersion:2024,sourceType:'script',globals:browserGlobals},
   rules:{'no-undef':'error','no-redeclare':['error',{builtinGlobals:false}],'no-dupe-keys':'error','no-unreachable':'warn','no-dupe-else-if':'error','no-self-assign':'error','no-unsafe-finally':'error','no-func-assign':'error','no-const-assign':'error','no-dupe-args':'error','no-duplicate-case':'error','use-isnan':'error','valid-typeof':'error','no-cond-assign':'warn','no-unsafe-negation':'error','no-compare-neg-zero':'error','no-sparse-arrays':'warn','no-loss-of-precision':'warn','no-self-compare':'warn','no-unmodified-loop-condition':'warn','no-constant-condition':'off'}});
  for(const m of msgs) console.log(f.split('_')[0],m.line,m.ruleId,m.message);
}
