import {chromium} from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs'; import path from 'path';
const ROOT=path.resolve('site2'); const stub=fs.readFileSync('stub.js','utf8');
const fix={'voci/v1':{alert:'lavoro',campi:{Data:'2026-11-10',ID:'1',Descrizione:'Voce pubblicata',"Riferimento normativo":'Reg X',Tematica:'T',Ambito:'A',Argomento:'G',Ente:'E'},settimana:'45/26',importanza:'Importante'},
 'bozze/b1':{alert:'lavoro',stato:'in_attesa',campi:{Data:'2026-12-01',ID:'2',Descrizione:'BOZZA RISERVATA',"Riferimento normativo":'Reg Y',Tematica:'T',Ambito:'A',Argomento:'G',Ente:'E'},settimana:'49/26',importanza:'Essenziale'}};
const browser=await chromium.launch();
const ctx=await browser.newContext({viewport:{width:1366,height:900}});
await ctx.addInitScript(`window.__EDITOR__=true;window.__FIX__=${JSON.stringify(fix)};`+stub);
await ctx.route('**/*',async r=>{const u=new URL(r.request().url()); if(u.hostname!=='local.test') return r.fulfill({status:200,contentType:'application/javascript',body:''});
  const f=path.join(ROOT,decodeURIComponent(u.pathname)); if(fs.existsSync(f)&&fs.statSync(f).isFile()) return r.fulfill({path:f}); return r.fulfill({status:404,body:'not found'});});
const page=await ctx.newPage(); const errs=[]; page.on('pageerror',e=>errs.push(e.message));
await page.goto('http://local.test/index.html'); await page.waitForTimeout(4000);
console.log('scritture automatiche all\'apertura (editor):',JSON.stringify(await page.evaluate(()=>window.__writes)));
// modalita cliente per editor
await page.evaluate(()=>{const s=document.getElementById('modo'); s.value='cliente'; s.dispatchEvent(new Event('change',{bubbles:true}));}); await page.waitForTimeout(500);
for(const h of ['', 'alert','scadenzario']){ await page.evaluate(x=>location.hash=x,h); await page.waitForTimeout(600);
  const t=await page.evaluate(()=>document.body.innerText); console.log('cliente #'+(h||'home'),'contiene BOZZA RISERVATA?',t.includes('BOZZA RISERVATA'),'| contiene "approvare"?',/approvar/i.test(t)); }
console.log('errori',errs);
await browser.close();
