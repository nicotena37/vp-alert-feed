// Controllo unico prima di pubblicare il sito «Compliance dyAInamic».
// Uso:  node sito/qa/controlla.mjs [cartella_dati]
//   cartella_dati = copia locale dei file pubblicati (dati/, data/, fonts/) letti dall'artifact
//   con lo strumento Artifact (action read, paths). Predefinita: variabile SITO_DATI.
// Fa: 1) estrazione degli script inline e node --check; 2) lint (variabili non definite, doppioni...);
//     3) smoke test Playwright con il finto window.claude (stub.js): tutte le pagine, editor e cliente,
//        1366 e 390 px; segnala errori JS, errori in console e scorrimento orizzontale.
// Esce con codice 1 se trova problemi bloccanti.
import fs from 'fs'; import path from 'path'; import os from 'os'; import {execFileSync} from 'child_process';
import {fileURLToPath} from 'url';
const QA = path.dirname(fileURLToPath(import.meta.url));
const SITO = path.resolve(QA, '..');
const DATI = path.resolve(process.argv[2] || process.env.SITO_DATI || path.join(SITO, '_dati'));
const SOLO = process.env.SOLO || ''; // es. SOLO=statico per saltare il browser
const problemi = []; const avvisi = [];
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'qa-sito-'));

// 1. Script inline + sintassi
const html = fs.readFileSync(path.join(SITO, 'index.html'), 'utf8');
const tutto = html + ['app.js', 'ra.js', 'kit.js', 'gap.js', 'tavoli.js', 'rep.js', 'app.css', 'lamina.css'].map(f => fs.existsSync(path.join(SITO, f)) ? fs.readFileSync(path.join(SITO, f), 'utf8') : '').join('\n');
const re = /<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi; let m, n = 0; const files = [];
while ((m = re.exec(html))) {
  const attr = m[1] || ''; if (/importmap|json/.test(attr)) continue;
  const modulo = /type=["']?module/.test(attr);
  let codice = m[2];
  const src = (attr.match(/\bsrc=["']?([^"'\s>]+)/) || [])[1];
  if (src) { if (/^https?:/.test(src)) continue; codice = fs.readFileSync(path.join(SITO, src), 'utf8'); }   // script del sito pubblicati come file accanto (app.js, ra.js)
  const f = path.join(tmp, `${src ? path.basename(src, '.js') : 's' + n}_${n++}${modulo ? '.mjs' : '.js'}`); fs.writeFileSync(f, codice); files.push(f);
}
for (const f of files) {
  try { execFileSync(process.execPath, ['--check', f], {stdio: 'pipe'}); }
  catch (e) { problemi.push(`sintassi ${path.basename(f)}: ${String(e.stderr).split('\n').slice(0, 4).join(' ')}`); }
}
console.log(`1. sintassi: ${files.length} script inline controllati`);
for (const [re2, msg] of [[/toISOString\(\)\.slice\(0, ?10\)/g, 'data in UTC (toISOString().slice(0,10)): usare isoLocale()'], [/una tantum[^\n]{0,400}\.(set|delete)\(/gi, 'possibile migrazione «una tantum» che scrive sul db all\'apertura']]) {
  const k = (tutto.match(re2) || []).length; if (k) avvisi.push(`${msg}: ${k} punti`);
}
for (const [re3, msg] of [[/href="\$\{(esc|dxE)\(/g, 'link inserito senza linkSicuro/safeLink'], [/\beval\(|new Function\(|document\.write\(/g, 'eval/new Function/document.write']]) {
  const k = (tutto.match(re3) || []).length; if (k) problemi.push(`sicurezza: ${msg} (${k} punti)`);
}
if (!/<html[^>]*\blang=/.test(html)) avvisi.push('manca lang sull\'elemento <html>');

// 2. Lint
try {
  const {Linter} = await import('/opt/node22/lib/node_modules/eslint/lib/api.js');
  const ts = (await import('/opt/node22/lib/node_modules/typescript/lib/typescript.js')).default;
  const top = new Set(); const dove = {};
  for (const f of files) {
    const src = fs.readFileSync(f, 'utf8'); const sf = ts.createSourceFile(f, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
    for (const st of sf.statements) {
      if (ts.isFunctionDeclaration(st) && st.name) { top.add(st.name.text); (dove[st.name.text] = dove[st.name.text] || []).push(path.basename(f) + ':' + (sf.getLineAndCharacterOfPosition(st.getStart()).line + 1)); }
      else if (ts.isVariableStatement(st)) for (const d of st.declarationList.declarations) { if (ts.isIdentifier(d.name)) top.add(d.name.text); }
      else if (ts.isClassDeclaration(st) && st.name) top.add(st.name.text);
    }
    const rw = /window\.([A-Za-z_$][\w$]*)\s*=[^=]/g; let k; while ((k = rw.exec(src))) top.add(k[1]);
  }
  for (const [k, v] of Object.entries(dove)) if (v.length > 1) problemi.push(`funzione definita più volte (vale solo l'ultima): ${k} ${v.join(' | ')}`);
  const globals = {};
  for (const k of Object.getOwnPropertyNames(globalThis)) globals[k] = 'readonly';
  for (const k of 'window document localStorage sessionStorage navigator location history fetch alert confirm prompt requestAnimationFrame cancelAnimationFrame getComputedStyle matchMedia IntersectionObserver ResizeObserver MutationObserver HTMLElement Element Node Event CustomEvent KeyboardEvent FileReader Blob File Image Audio speechSynthesis SpeechSynthesisUtterance XLSX pdfjsLib DOMParser XMLSerializer screen innerWidth innerHeight scrollTo scrollY scrollX open print indexedDB TextDecoder TextEncoder FormData Worker devicePixelRatio outerWidth getSelection NodeFilter Range Option HTMLInputElement HTMLSelectElement HTMLTextAreaElement SVGElement CSS visualViewport top self parent frames opener name status event close focus blur scroll scrollBy caches webkitSpeechRecognition SpeechRecognition MediaRecorder AudioContext webkitAudioContext ClipboardItem PointerEvent MouseEvent TouchEvent WheelEvent DragEvent InputEvent FocusEvent AnimationEvent ImageData OffscreenCanvas Path2D createImageBitmap addEventListener removeEventListener dispatchEvent pageYOffset pageXOffset customElements ShadowRoot DocumentFragment Text Comment HTMLCanvasElement HTMLAnchorElement HTMLImageElement HTMLDetailsElement HTMLDialogElement HTMLButtonElement HTMLFormElement CSSStyleSheet MediaQueryList claude THREE'.split(' ')) globals[k] = 'readonly';
  for (const k of top) globals[k] = 'writable';
  const linter = new Linter({configType: 'flat'});
  const errori = ['no-undef', 'no-dupe-keys', 'no-dupe-else-if', 'no-const-assign', 'no-dupe-args', 'no-duplicate-case', 'use-isnan', 'valid-typeof', 'no-unsafe-negation', 'no-self-assign', 'no-unsafe-finally'];
  const rules = Object.fromEntries(errori.map(r => [r, 'error']));
  Object.assign(rules, {'no-unreachable': 'warn', 'no-cond-assign': 'warn', 'no-self-compare': 'warn', 'no-sparse-arrays': 'warn', 'no-loss-of-precision': 'warn', 'no-func-assign': 'warn'});
  let ne = 0, nw = 0;
  for (const f of files) {
    const mod = f.endsWith('.mjs');
    for (const msg of linter.verify(fs.readFileSync(f, 'utf8'), {languageOptions: {ecmaVersion: 2024, sourceType: mod ? 'module' : 'script', globals}, rules})) {
      const t = `lint ${path.basename(f)}:${msg.line} ${msg.ruleId} ${msg.message}`;
      if (msg.severity === 2) { problemi.push(t); ne++; } else { avvisi.push(t); nw++; }
    }
  }
  console.log(`2. lint: ${ne} errori, ${nw} avvisi`);
} catch (e) { avvisi.push('lint non eseguito: ' + e.message); }

// 3. Smoke test nel browser
if (SOLO !== 'statico') {
  if (!fs.existsSync(path.join(DATI, 'dati'))) avvisi.push(`cartella dati non trovata (${DATI}): le pagine che leggono dati/*.json risulteranno vuote`);
  const {chromium} = await import('/opt/npm-tools/node_modules/playwright/index.mjs');
  const stub = fs.readFileSync(path.join(QA, 'stub.js'), 'utf8');
  const viste = (process.env.VISTE || ',alert,percorso,iter,framework,statistiche,sanzioni,processi,policy,notizie,scadenzario,strumenti,qualita,clienti,dora,dora-panoramica,dora-obblighi,nis2,nis2-registrazione,m231,m231-reati,aml,aml-obblighi,dora-modelli,nis2-modelli,m231-modelli,aml-modelli,dora-test,dora-controlli,aml-controlli,gap,compiti,lavoro,reputazione,biblioteca,norme,ra,banca-prova').split(',');
  const browser = await chromium.launch();
  const servi = async r => {
    const u = new URL(r.request().url());
    if (u.hostname !== 'local.test') return r.fulfill({status: 200, contentType: 'application/javascript', body: ''});
    const rel = decodeURIComponent(u.pathname).replace(/^\/+/, '');
    for (const base of [SITO, DATI]) { const f = path.join(base, rel); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({path: f}); }
    return r.fulfill({status: 404, body: 'non trovato'});
  };
  for (const editor of [true, false]) for (const vp of [{width: 1366, height: 900}, {width: 390, height: 844}]) {
    const ctx = await browser.newContext({viewport: vp, timezoneId: 'Europe/Rome', locale: 'it-IT'});
    await ctx.addInitScript(`window.__EDITOR__=${editor};` + stub);
    await ctx.route('**/*', servi);
    const page = await ctx.newPage(); const errs = new Map(); let vista = 'home';
    page.on('pageerror', e => errs.set('JS ' + e.message.slice(0, 160), vista));
    page.on('console', c => { if (c.type() === 'error' && !/Failed to load resource.*404/.test(c.text())) errs.set('console ' + c.text().slice(0, 160), vista); });
    await page.goto('http://local.test/index.html'); await page.waitForTimeout(2500);
    const scrAvvio = await page.evaluate(() => (window.__writes || []).filter(w => !/^data\/users\//.test(w[1])));
    if (scrAvvio.length) problemi.push(`il sito scrive sul db all'apertura senza clic (editor=${editor}, ${vp.width}px): ${JSON.stringify(scrAvvio).slice(0, 200)}`);
    const righe = [];
    for (const v of viste) {
      vista = v || 'home';
      await page.evaluate(h => location.hash = h, v); await page.waitForTimeout(/^(dora|nis2|m231|aml)/.test(v) || v === 'ra' ? 2000 : 700);
      const i = await page.evaluate(() => ({len: document.getElementById('app')?.innerHTML.length || 0, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth}));
      const ov = i.sw > i.cw + 2;
      if (ov) problemi.push(`scorrimento orizzontale ${vista} (editor=${editor}, ${vp.width}px): ${i.sw}>${i.cw}`);
      if (i.len < 200) avvisi.push(`pagina quasi vuota ${vista} (editor=${editor}, ${vp.width}px)`);
      righe.push(`${vista}:${ov ? 'OVERFLOW' : 'ok'}`);
    }
    for (const [k, v] of errs) problemi.push(`${k} [${v}, editor=${editor}, ${vp.width}px]`);
    console.log(`3. smoke editor=${editor} ${vp.width}px: ${righe.join(' ')} · errori ${errs.size}`);
    await ctx.close();
  }
  await browser.close();
}

fs.rmSync(tmp, {recursive: true, force: true});
console.log(`\nAvvisi (${avvisi.length}):`); avvisi.slice(0, 40).forEach(a => console.log('  - ' + a));
console.log(`Problemi bloccanti (${problemi.length}):`); problemi.slice(0, 60).forEach(p => console.log('  ✗ ' + p));
console.log(problemi.length ? '\nESITO: NON PUBBLICARE' : '\nESITO: OK');
process.exit(problemi.length ? 1 : 0);
