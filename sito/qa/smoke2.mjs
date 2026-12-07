import {chromium} from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs'; import path from 'path';
const ROOT=path.resolve('site'); const stub=fs.readFileSync('stub.js','utf8');
const browser=await chromium.launch();
async function mk(editor,vp,extra={}){ const ctx=await browser.newContext({viewport:vp,timezoneId:'Europe/Rome',locale:'it-IT',...extra});
  await ctx.addInitScript(`window.__EDITOR__=${editor};`+stub);
  await ctx.route('**/*',async r=>{const u=new URL(r.request().url()); if(u.hostname!=='local.test') return r.fulfill({status:200,contentType:'application/javascript',body:''});
    const f=path.join(ROOT,decodeURIComponent(u.pathname)); if(fs.existsSync(f)&&fs.statSync(f).isFile()) return r.fulfill({path:f}); return r.fulfill({status:404,body:'not found'});});
  const page=await ctx.newPage(); page.__errs=[]; page.on('pageerror',e=>page.__errs.push(e.message.slice(0,200))); return {ctx,page}; }
// 1. overflow DORA mobile: chi sborda
{ const {ctx,page}=await mk(false,{width:390,height:844}); await page.goto('http://local.test/index.html#dora'); await page.waitForTimeout(3000);
  const o=await page.evaluate(()=>{const W=document.documentElement.clientWidth;const out=[];document.querySelectorAll('#app *').forEach(e=>{const r=e.getBoundingClientRect();if(r.right>W+2&&e.children.length<3)out.push(e.tagName+'.'+e.className+' w='+Math.round(r.width)+' right='+Math.round(r.right)+' '+(e.innerText||'').slice(0,40).replace(/\s+/g,' '))});return out.slice(0,8)});
  console.log('DORA overflow elems:',o);
  // 2. ricerca DORA: tempo per tasto
  const t=await page.evaluate(async()=>{const q=document.getElementById('dora-q');const ts=[];for(const s of ['r','re','reg','regi']){const t0=performance.now();q.value=s;q.dispatchEvent(new Event('input',{bubbles:true}));ts.push([s,Math.round(performance.now()-t0),document.getElementById('app').innerHTML.length]);}return ts});
  console.log('DORA ricerca ms per tasto [testo, ms, caratteri innerHTML]:',JSON.stringify(t));
  const t2=await page.evaluate(async()=>{const q=document.getElementById('dora-q');const t0=performance.now();q.value='e';q.dispatchEvent(new Event('input',{bubbles:true}));return [Math.round(performance.now()-t0),document.getElementById('app').innerHTML.length,document.querySelectorAll('details.doravoce').length]});
  console.log('DORA ricerca "e": ms, caratteri, voci',t2);
  // tab focus after render
  console.log('errori',page.__errs); await ctx.close(); }
// 3. fuso orario: 00:30 del 6/12 ora di Roma
{ const {ctx,page}=await mk(true,{width:1366,height:900}); await page.clock.setFixedTime(new Date('2026-12-06T00:30:00+01:00')); await page.goto('http://local.test/index.html'); await page.waitForTimeout(2500);
  const r=await page.evaluate(()=>({oggiISO:oggiISO(), locale:new Date().toLocaleDateString('it-IT'), testoHome:(document.querySelector('#app')?.innerText||'').slice(0,80)}));
  console.log('Fuso orario 06/12 00:30 Roma:',r); await ctx.close(); }
// 4. RA nello shadow root + errori
{ const {ctx,page}=await mk(true,{width:1366,height:900}); await page.goto('http://local.test/index.html#ra'); await page.waitForTimeout(3000);
  const r=await page.evaluate(()=>{const h=[...document.querySelectorAll('*')].find(e=>e.shadowRoot);return h?{host:h.tagName+'#'+h.id,txt:h.shadowRoot.textContent.replace(/\s+/g,' ').slice(0,300)}:'nessuno shadow root'});
  console.log('RA:',r,'errori',page.__errs);
  // 5. conteggio render durante il caricamento
  await ctx.close(); }
{ const {ctx,page}=await mk(true,{width:1366,height:900}); await ctx.addInitScript(()=>{window.__rc=0;const iv=setInterval(()=>{if(typeof render==='function'&&!render.__w){const o=render;window.render=undefined;}},1)});
  await page.goto('http://local.test/index.html'); await page.waitForTimeout(500);
  const n=await page.evaluate(()=>{let c=0;const app=document.getElementById('app');const mo=new MutationObserver(m=>{c++});mo.observe(app,{childList:true});window.__mo=()=>c;return 0});
  await page.waitForTimeout(3000); console.log('sostituzioni #app negli ultimi 3 s di caricamento:',await page.evaluate(()=>window.__mo()));
  // clic su KPI e misura
  const t=await page.evaluate(()=>{const t0=performance.now();location.hash='qualita';return 0}); await page.waitForTimeout(300);
  await ctx.close(); }
// 6. pulsante voce DORA senza punti -> crash? simulo dati con punti vuoti
{ const {ctx,page}=await mk(false,{width:1366,height:900}); await page.goto('http://local.test/index.html#dora'); await page.waitForTimeout(3000);
  const r=await page.evaluate(()=>{ try{ DORA_D.adempimenti[0].punti=[]; S.doraOpen={[DORA_D.adempimenti[0].macro]:true}; render(); return 'ok'; }catch(e){ return 'ERRORE: '+e.message; } });
  console.log('DORA con punti=[]:',r); await ctx.close(); }
// 7. tastiera: focus visibile e tab
{ const {ctx,page}=await mk(false,{width:1366,height:900}); await page.goto('http://local.test/index.html'); await page.waitForTimeout(2500);
  const f=[]; for(let i=0;i<8;i++){ await page.keyboard.press('Tab'); f.push(await page.evaluate(()=>{const e=document.activeElement;const cs=getComputedStyle(e);return e.tagName+(e.getAttribute('aria-label')?'['+e.getAttribute('aria-label')+']':'')+':'+(e.innerText||'').trim().slice(0,25)+' outline='+cs.outlineStyle+'/'+cs.boxShadow.slice(0,20)})); }
  console.log('Tab order:',f); console.log('lang:',await page.evaluate(()=>document.documentElement.lang||'(vuoto)'));
  await ctx.close(); }
await browser.close();
