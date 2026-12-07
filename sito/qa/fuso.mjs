// Prova del fuso orario: alle 00:30 ora di Roma «oggi» deve essere il giorno locale.
import {chromium} from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs'; import path from 'path'; import {fileURLToPath} from 'url';
const QA=path.dirname(fileURLToPath(import.meta.url)), SITO=path.resolve(QA,'..'), DATI=path.resolve(process.argv[2]||process.env.SITO_DATI||'.');
const b=await chromium.launch(); const ctx=await b.newContext({timezoneId:'Europe/Rome',locale:'it-IT'});
await ctx.addInitScript('window.__EDITOR__=true;'+fs.readFileSync(path.join(QA,'stub.js'),'utf8'));
await ctx.route('**/*',r=>{const u=new URL(r.request().url()); if(u.hostname!=='local.test') return r.fulfill({status:200,body:''}); const rel=decodeURIComponent(u.pathname).slice(1); for(const d of [SITO,DATI]){const f=path.join(d,rel); if(fs.existsSync(f)&&fs.statSync(f).isFile()) return r.fulfill({path:f});} return r.fulfill({status:404,body:''});});
const p=await ctx.newPage(); await p.clock.setFixedTime(new Date('2026-12-06T00:30:00+01:00'));
await p.goto('http://local.test/index.html'); await p.waitForTimeout(2000);
const r=await p.evaluate(()=>({oggi:oggiISO(), min:isoLocaleMin(), excel:isoDaExcel(new Date(2026,2,1))}));
console.log(r); const ok=r.oggi==='2026-12-06'&&r.min==='2026-12-06T00:30'&&r.excel==='2026-03-01'; console.log(ok?'FUSO OK':'FUSO ERRATO'); await b.close(); process.exit(ok?0:1);
