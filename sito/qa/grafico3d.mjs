// Prova del Grafico 3D nella pagina Temi e framework (A9, 08/12/2026).
// Uso: node sito/qa/grafico3d.mjs <cartella_dati> [larghezza] [foto.png]. Serve: three@0.160.0 installato con npm in THREE_DIR
// (default /tmp/claude-0/three/node_modules/three) e il documento dati/quadro del db salvato in QUADRO (default /tmp/claude-0/fix/dati/quadro.json).
import fs from 'fs'; import path from 'path';
const {chromium} = await import('/opt/npm-tools/node_modules/playwright/index.mjs');
const SITO=path.resolve('sito'), DATI=process.argv[2], W=+process.argv[3]||1366, F=process.argv[4];
const stub=fs.readFileSync('sito/qa/stub.js','utf8'); const Q=JSON.parse(fs.readFileSync(process.env.QUADRO||'/tmp/claude-0/fix/dati/quadro.json','utf8'));
const T=process.env.THREE_DIR||'/tmp/claude-0/three/node_modules/three';
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']}); const ctx=await b.newContext({viewport:{width:W,height:900}});
await ctx.addInitScript(`window.__EDITOR__=false;window.__FIX__=${JSON.stringify({'dati/quadro':Q})};`+stub);
await ctx.route('**/*',async r=>{const u=new URL(r.request().url());
  if(u.hostname==='cdn.jsdelivr.net'&&u.pathname.startsWith('/npm/three@0.160.0/')){ const f=path.join(T,u.pathname.replace('/npm/three@0.160.0/','')); if(fs.existsSync(f)) return r.fulfill({path:f,contentType:'application/javascript'}); }
  if(u.hostname!=='local.test') return r.fulfill({status:200,contentType:'application/javascript',body:''}); const rel=decodeURIComponent(u.pathname).replace(/^\/+/,''); for(const x of [SITO,DATI]){const f=path.join(x,rel); if(fs.existsSync(f)&&fs.statSync(f).isFile()) return r.fulfill({path:f});} return r.fulfill({status:404,body:''});});
const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>{if(m.type()==='error'&&!/404/.test(m.text()))errs.push(m.text().slice(0,200))});
await p.goto('http://local.test/index.html'); await p.waitForTimeout(2500);
const home=await p.evaluate(()=>!!document.querySelector('#app canvas, [data-fw3d], .fw3d')); console.log('3D nella home:',home);
await p.evaluate(()=>location.hash='framework'); await p.waitForTimeout(2000);
console.log('pulsante nel framework:', !!(await p.$('[data-fw3d]')));
await p.click('[data-fw3d]'); await p.waitForTimeout(5000);
console.log('canvas:', await p.evaluate(()=>{const c=document.querySelector('#app canvas'); return c?[c.width,c.height]:null;}));
console.log('overflow:', await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth+2));
if(F) await p.screenshot({path:F});
console.log('errori',errs); await b.close();
