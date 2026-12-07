// Fotografie delle pagine per controllare lo stile (uso: node sito/qa/foto.mjs <cartella_dati> <cartella_uscita> [larghezza] [editor 1/0])
// VISTE=home,alert,...  ALTEZZA=900  PIENA=1 (pagina intera)  FIX=file.js (window.__FIX__ = dati finti del db, mai nel repository)
import fs from 'fs'; import path from 'path'; import {fileURLToPath} from 'url';
const QA = path.dirname(fileURLToPath(import.meta.url)); const SITO = path.resolve(QA, '..');
const DATI = path.resolve(process.argv[2]); const OUT = path.resolve(process.argv[3]); fs.mkdirSync(OUT, {recursive: true});
const W = +(process.argv[4] || 1366), ED = (process.argv[5] || '1') === '1';
const viste = (process.env.VISTE || 'home,alert,iter,framework,statistiche,sanzioni,processi,policy,notizie,scadenzario,strumenti,qualita,dora,ra').split(',');
const {chromium} = await import('/opt/npm-tools/node_modules/playwright/index.mjs');
const stub = fs.readFileSync(path.join(QA, 'stub.js'), 'utf8');
const b = await chromium.launch();
const ctx = await b.newContext({viewport: {width: W, height: +(process.env.ALTEZZA || 900)}, timezoneId: 'Europe/Rome', locale: 'it-IT'});
const fix = process.env.FIX ? fs.readFileSync(process.env.FIX, 'utf8') : '';
await ctx.addInitScript(fix + `;window.__EDITOR__=${ED};` + stub);
await ctx.route('**/*', r => { const u = new URL(r.request().url()); if (u.hostname !== 'local.test') return r.fulfill({status: 200, contentType: 'text/css', body: ''});
  const rel = decodeURIComponent(u.pathname).replace(/^\/+/, ''); for (const base of [SITO, DATI]) { const f = path.join(base, rel); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({path: f}); } return r.fulfill({status: 404, body: ''}); });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push(e.message.slice(0, 200)));
await p.goto('http://local.test/index.html'); await p.waitForTimeout(2500);
for (const v of viste) {
  await p.evaluate(h => location.hash = h === 'home' ? '' : h, v); await p.waitForTimeout(v.startsWith('dora') || v === 'ra' ? 2200 : 900);
  if (process.env.CLIC) { for (const s of process.env.CLIC.split('|')) { try { await p.click(s, {timeout: 1500}); await p.waitForTimeout(400); } catch (e) {} } }
  await p.screenshot({path: path.join(OUT, `${v || 'home'}_${W}${ED ? '' : '_cli'}.png`), fullPage: !!process.env.PIENA});
}
console.log('errori:', errs.length ? errs : 'nessuno');
await b.close();
