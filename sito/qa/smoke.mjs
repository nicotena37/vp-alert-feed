import {chromium} from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs'; import path from 'path';
const ROOT=path.resolve('site'); const stub=fs.readFileSync('stub.js','utf8');
const views=['','alert','iter','framework','statistiche','sanzioni','processi','policy','notizie','scadenzario','strumenti','qualita','dora','dora-semplificato','ra','team-attesa','banca-prova'];
const browser=await chromium.launch();
for(const editor of [true,false]) for(const vp of [{width:1366,height:900},{width:390,height:844}]){
  const ctx=await browser.newContext({viewport:vp});
  await ctx.addInitScript(`window.__EDITOR__=${editor};`+stub);
  await ctx.route('**/*',async r=>{const u=new URL(r.request().url()); if(u.hostname!=='local.test') return r.fulfill({status:200,contentType:'application/javascript',body:''});
    const f=path.join(ROOT,decodeURIComponent(u.pathname)); if(fs.existsSync(f)&&fs.statSync(f).isFile()) return r.fulfill({path:f}); return r.fulfill({status:404,body:'not found'});});
  const page=await ctx.newPage(); const errs=[];
  page.on('pageerror',e=>errs.push(['pageerror',page.url().split('#')[1]||'home',e.message.slice(0,200)]));
  page.on('console',m=>{if(m.type()==='error'||m.type()==='warning')errs.push([m.type(),page.url().split('#')[1]||'home',m.text().slice(0,200)])});
  await page.goto('http://local.test/index.html'); await page.waitForTimeout(2500);
  const res=[];
  for(const v of views){ await page.evaluate(h=>location.hash=h,v); await page.waitForTimeout(v.startsWith('dora')?2500:700);
    const info=await page.evaluate(()=>({len:document.getElementById('app')?.innerHTML.length||0, txt:(document.getElementById('app')?.innerText||'').slice(0,90).replace(/\s+/g,' '), sw:document.documentElement.scrollWidth, cw:document.documentElement.clientWidth, h1:document.querySelector('#app h1')?.innerText}));
    res.push([v||'home',info.len,info.sw>info.cw+2?`OVERFLOW ${info.sw}>${info.cw}`:'ok',info.h1||'',info.txt]); }
  console.log(`\n=== editor=${editor} viewport=${vp.width}`); res.forEach(r=>console.log(r.join(' | ')));
  const u=new Map(); errs.forEach(e=>{const k=e[0]+' '+e[2]; if(!u.has(k))u.set(k,e)}); console.log('errori unici:',u.size); [...u.values()].slice(0,25).forEach(e=>console.log('  ',e.join(' | ')));
  const w=await page.evaluate(()=>window.__writes); console.log('scritture db:',JSON.stringify(w).slice(0,600));
  await ctx.close();
}
await browser.close();
