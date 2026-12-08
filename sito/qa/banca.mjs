// Prova dello spazio della banca (A7, 08/12/2026): accessi, autovalutazioni condivise, processi della banca, Clienti e accessi.
// Uso (dalla radice del repository): node sito/qa/banca.mjs <cartella_dati> [larghezza]
import fs from 'fs'; import path from 'path';
const {chromium} = await import('/opt/npm-tools/node_modules/playwright/index.mjs');
const SITO = path.resolve('sito'), DATI = path.resolve(process.argv[2] || '.'), W = +process.argv[3] || 1366;
const stub = fs.readFileSync(path.join(SITO, 'qa', 'stub.js'), 'utf8');
const proc = JSON.parse(fs.readFileSync(path.join(DATI, 'dati', 'processo_adeguata_verifica.json'), 'utf8')); proc.id = 'lib-av';
const browser = await chromium.launch(); const errs = [];
async function apri(editor, fix, hash) {
  const ctx = await browser.newContext({viewport: {width: W, height: 900}, timezoneId: 'Europe/Rome', locale: 'it-IT'});
  await ctx.addInitScript(`window.__EDITOR__=${editor};window.__FIX__=${JSON.stringify(fix).replace(/</g, '\\u003c')};` + stub);
  await ctx.route('**/*', async r => { const u = new URL(r.request().url()); if (u.hostname !== 'local.test') return r.fulfill({status: 200, contentType: 'application/javascript', body: ''});
    const rel = decodeURIComponent(u.pathname).replace(/^\/+/, ''); for (const b of [SITO, DATI]) { const f = path.join(b, rel); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({path: f}); } return r.fulfill({status: 404, body: ''}); });
  const page = await ctx.newPage(); page.on('pageerror', e => errs.push(`JS ${e.message} [${hash}]`)); page.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) errs.push(`console ${m.text().slice(0, 160)} [${hash}]`); });
  await page.goto('http://local.test/index.html#' + hash); await page.waitForTimeout(3000); return {ctx, page};
}
const ov = async (page, n) => { if (await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2)) errs.push('scorrimento orizzontale ' + n); };
const scritti = page => page.evaluate(() => window.__writes.map(w => w.join(' ')));
// 1. cliente collegato alla banca
{ const {ctx, page} = await apri(false, {'accessi/u_test': {banca: 'prova'}, 'banche/prova': {nome: 'Banca Prova'}, 'processi/lib-av': proc}, 'nis2');
  await page.click('.dx-per'); await page.waitForTimeout(400); await page.evaluate(() => location.hash = 'nis2-autovalutazione'); await page.waitForTimeout(600);
  if (!/condivisa con Banca Prova/.test(await page.textContent('.dx-prof'))) errs.push('cliente: manca «condivisa con la banca»');
  await page.click('.dx-mac summary'); await page.waitForTimeout(300); await page.click('[data-dxs$="|si"] >> nth=0'); await page.waitForTimeout(2200);
  let w = await scritti(page); if (!w.some(x => /banche\/prova\/cons\/nis2/.test(x))) errs.push('cliente: autovalutazione non salvata nello spazio della banca: ' + w.join(', '));
  if (w.some(x => /data\/users\/u_test\/nis2/.test(x))) errs.push('cliente: autovalutazione salvata anche nello spazio personale');
  await page.click('[data-dxs$="|no"] >> nth=1'); await page.waitForTimeout(2200); w = await scritti(page); if (!w.some(x => /^update banche\/prova\/cons\/nis2/.test(x))) errs.push('cliente: la seconda risposta non usa update');
  await page.evaluate(() => location.hash = 'processi'); await page.waitForTimeout(1500); if (!(await page.evaluate(() => { const b = document.querySelector('[data-prsel="lib-av"]'); if (b) b.click(); return !!b; }))) errs.push('cliente: processo della libreria non visibile'); await page.waitForTimeout(800); await ov(page, 'processo libreria');
  if (!(await page.$('[data-prcopia]'))) errs.push('cliente: manca «Copia per la banca»'); else { await page.click('[data-prcopia]'); await page.waitForTimeout(800); w = await scritti(page); if (!w.some(x => /^set banche\/prova\/processi\/lib-av-prova-/.test(x))) errs.push('cliente: copia non creata'); }
  const ed = await page.evaluate(() => prEd({banca: 'prova'}) && !prEd({id: 'x'}) && !prEd({banca: 'altra'})); if (!ed) errs.push('cliente: permessi di modifica dei processi sbagliati');   // il finto db non rimanda la nuova copia nella lista
  await ctx.close(); }
// 2. cliente senza banca: richiesta di accesso
{ const {ctx, page} = await apri(false, {}, 'nis2');
  await page.click('[data-menu="utente"]'); await page.waitForTimeout(300); await page.fill('[data-accrich] input', 'Banca di Prova'); await page.click('[data-accrich] button'); await page.waitForTimeout(500);
  if (!(await scritti(page)).some(x => /^set richieste\/u_test/.test(x))) errs.push('richiesta di accesso non scritta');
  await ctx.close(); }
// 3. team: Clienti e accessi
{ const {ctx, page} = await apri(true, {'banche/prova': {nome: 'Banca Prova'}, 'richieste/u_due': {uid: 'u_due', banca_nome: 'Banca Prova'}, 'accessi/u_tre': {banca: 'prova'}, 'banche/prova/cons/dora': {val: {'DO-001': {s: 'no'}}}}, 'clienti');
  await page.waitForTimeout(1500); await ov(page, 'clienti');
  if (!/Banca Prova/.test(await page.textContent('#app'))) errs.push('clienti: banca non mostrata');
  await page.selectOption('[data-clform="approva"] select', 'prova'); await page.click('[data-clform="approva"] button[type=submit]'); await page.waitForTimeout(800);
  const w = await scritti(page); if (!w.some(x => /^set accessi\/u_due/.test(x)) || !w.some(x => /^delete richieste\/u_due/.test(x))) errs.push('clienti: approvazione non riuscita ' + w.join(', '));
  await ctx.close(); }
console.log(errs.length ? 'ERRORI:\n  ' + errs.join('\n  ') : 'ESITO: OK');
await browser.close(); process.exit(errs.length ? 1 : 0);
