// Prova interattiva delle pagine di Consulenza (DORA, NIS2, Modello 231, Antiriciclaggio) – A6/B1, 08/12/2026.
// Uso (dalla radice del repository): node sito/qa/consulenza.mjs <cartella_dati> [larghezza] [cartella_foto]
// Per ogni ambito: profilo, tutti gli strumenti, alcune interazioni; blocca su errori JS/console e scorrimento orizzontale.
import fs from 'fs'; import path from 'path';
const {chromium} = await import('/opt/npm-tools/node_modules/playwright/index.mjs');
const SITO = path.resolve('sito'), DATI = path.resolve(process.argv[2] || '.'), W = +process.argv[3] || 1366, FOTO = process.argv[4] || '';
const stub = fs.readFileSync(path.join(SITO, 'qa', 'stub.js'), 'utf8');
const browser = await chromium.launch();
const ctx = await browser.newContext({viewport: {width: W, height: 900}, timezoneId: 'Europe/Rome', locale: 'it-IT'});
await ctx.addInitScript('window.__EDITOR__=false;' + stub);
await ctx.route('**/*', async r => { const u = new URL(r.request().url()); if (u.hostname !== 'local.test') return r.fulfill({status: 200, contentType: 'application/javascript', body: ''});
  const rel = decodeURIComponent(u.pathname).replace(/^\/+/, ''); for (const b of [SITO, DATI]) { const f = path.join(b, rel); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({path: f}); } return r.fulfill({status: 404, body: 'non trovato'}); });
const page = await ctx.newPage(); const errs = []; let dove = '';
page.on('pageerror', e => errs.push(`JS ${e.message} [${dove}]`)); page.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) errs.push(`console ${m.text().slice(0, 200)} [${dove}]`); });
if (FOTO) fs.mkdirSync(FOTO, {recursive: true});
const vai = async h => { dove = h; await page.evaluate(x => location.hash = x, h); await page.waitForTimeout(700); };
const controlla = async n => { const ov = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2); if (ov) errs.push(`scorrimento orizzontale ${n}`);
  if (FOTO) await page.screenshot({path: path.join(FOTO, `${W}_${n}.png`)}); };
await page.goto('http://local.test/index.html'); await page.waitForTimeout(2000);
const esito = {};
for (const amb of ['dora', 'nis2', 'm231', 'aml']) {
  await vai(amb); await page.waitForTimeout(1500);
  const per = await page.$('.dx-per'); if (!per) { errs.push(`${amb}: nessun perimetro nel profilo`); continue; }
  if (!(await page.$('.dx-per[aria-pressed="true"]'))) { await per.click(); await page.waitForTimeout(300); }
  await vai(amb + '-profilo'); await controlla(amb + '_profilo');
  esito[amb] = await page.textContent('.dx-fine .sub', {timeout: 3000}).catch(() => '?');
  const tools = await page.$$eval('.dx-tabs [data-dxgo]', b => b.map(x => x.dataset.dxgo)).catch(() => []);
  await vai(amb + '-panoramica');
  const T = tools.length ? tools : await page.$$eval('.dx-tabs [data-dxgo]', b => b.map(x => x.dataset.dxgo));
  for (const t of T) { await vai(`${amb}-${t}`); await controlla(`${amb}_${t}`);
    if (t === 'autovalutazione') { const s = await page.$('.dx-mac summary'); if (s) { await s.click(); await page.waitForTimeout(400); const b = await page.$$('[data-dxs$="|no"]'); for (const x of b.slice(0, 2)) await x.click(); } }
    if (t === 'piano') { const r = await page.$$('.dx-table tbody tr'); if (!r.length) errs.push(`${amb}: piano vuoto dopo due «No»`); }
    if (t === 'reati') { const b = await page.$$('[data-dxril$="|alta"]'); if (b.length < 15) errs.push(`m231: solo ${b.length} famiglie di reati`); if (b[0]) { await b[0].click(); await page.waitForTimeout(300); } }
    if (t === 'segnalazioni') { await page.fill('.dx-addc [name=cod]', 'WB-PROVA-1'); await page.fill('.dx-addc [name=ric]', '2026-08-01'); await page.click('.dx-addc button[type=submit]'); await page.waitForTimeout(400);
      if (!(await page.$('tr.dx-late'))) errs.push('m231: la segnalazione del 1/8 non risulta in ritardo'); await controlla('m231_segnalazioni_riga'); }
    if (t === 'registrazione') { const r = await page.$$('[data-dxreg]'); if (r.length < 3) errs.push(`nis2: solo ${r.length} adempimenti annuali ACN`); if (r[0]) { await r[0].fill('2026-02-10'); await r[0].dispatchEvent('change'); await page.waitForTimeout(300); } }
    if (t === 'incidente' && amb === 'nis2') { const t1 = await page.textContent('.dx-body'); if (!/notifica DORA/.test(t1)) errs.push('nis2: per un soggetto DORA manca il rinvio a DORA'); }
  }
}
// NIS2 senza DORA: compaiono gli obblighi in più e il calcolo dei termini
await vai('nis2-profilo'); await page.click('[data-dxsc="dora|non_dora"]'); await page.waitForTimeout(300); esito.nis2_senza_dora = await page.textContent('.dx-fine .sub');
await vai('nis2-incidente'); await page.check('[data-dxni="a"]'); await page.waitForTimeout(300); await controlla('nis2_incidente_nondora');
if (!/Pre-notifica entro/.test(await page.textContent('.dx-body'))) errs.push('nis2: calcolo dei termini assente');
const scr = await page.evaluate(() => (window.__writes || []).map(w => w[1]).filter((v, i, a) => a.indexOf(v) === i));
console.log('obblighi per profilo:', JSON.stringify(esito));
console.log('documenti scritti:', scr.join(', '));
console.log(errs.length ? 'ERRORI:\n  ' + errs.join('\n  ') : 'ESITO: OK');
await browser.close(); process.exit(errs.length ? 1 : 0);
