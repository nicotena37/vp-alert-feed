/* ===================== Gap, biblioteca, analisi delle notizie e test (10/12/2026) =====================
   1. Alert: «Analizza nel dettaglio» (riassunto del PDF, da 1 a 3 pagine, elenchi e grassetti) e «Impatti sulla banca»
      (funzioni, processi, policy e procedure della Biblioteca, gap e soluzioni).
   2. Registro dei gap: nascono da nuove norme, autovalutazioni della consulenza, test (resilienza e controlli), presidi dei
      processi (modifica della procedura), risk assessment, audit e ispezioni, incidenti e reclami, documenti mancanti,
      cambiamenti organizzativi, sanzioni del settore. Ogni gap ha azioni di rimedio, soluzioni proposte da Claude e,
      se serve, la proposta di modifica della procedura.
   3. Biblioteca: documenti della banca (policy, regolamenti, procedure…) con testo per le analisi; elenco ordinato delle norme.
   4. Consulenza: esecuzione dei test di resilienza DORA e «Test dei controlli» per DORA, NIS2, 231 e antiriciclaggio.
   Dati: spazio della banca (banche/<banca>/…) per i clienti; radice per il team. */

const GP = { gap: null, bib: null, ana: {}, sub: false, edit: null, apri: null, q: "", f: {}, prop: null, cerca: false, ign: [], bq: "", bf: {}, bEdit: null, nq: "", nf: {}, nApri: {}, nPag: {}, idx: null, idxErr: false, busy: {} };
const gpBase = () => S.acc ? `banche/${S.acc.banca}/` : "";
const gpE = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const gpId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const gpOggi = () => oggiISO();
const GP_GRAV = ["Bassa", "Media", "Alta", "Critica"], GP_STATI = [["aperto", "Aperto"], ["lavorazione", "In lavorazione"], ["chiuso", "Chiuso"], ["accettato", "Rischio accettato"]];
const GP_FONTI = [
  ["norma", "Nuova norma", "Un atto dell'alert chiede qualcosa che le policy o i processi non prevedono ancora."],
  ["autoval", "Autovalutazione", "Nella consulenza (DORA, NIS2, 231, antiriciclaggio) un obbligo è risultato non rispettato o rispettato in parte."],
  ["test", "Test non superato", "Un test di resilienza o un test dei controlli ha dato rilievi."],
  ["presidio", "Presidio dei processi", "Un presidio è inadeguato o il suo test non è superato: va cambiata la procedura o il controllo."],
  ["ra", "Risk assessment", "Un adempimento ha rischio residuo alto o un rimedio ancora da completare."],
  ["audit", "Audit o ispezione", "Rilievo dell'internal audit, della funzione di controllo o di un'ispezione della vigilanza."],
  ["incidente", "Incidente o reclamo", "Un incidente, un reclamo o un errore operativo mostra una carenza."],
  ["documento", "Documento mancante", "Una policy, un registro o un modello obbligatorio non c'è o non è aggiornato."],
  ["cambio", "Cambiamento interno", "Nuovo prodotto, nuovo sistema, riorganizzazione o esternalizzazione non ancora coperti."],
  ["sanzione", "Sanzione del settore", "Una sanzione a un'altra banca mostra una debolezza che potremmo avere anche noi."]];
const gpFonte = k => GP_FONTI.find(f => f[0] === k) || ["altro", "Altro", ""];
const GP_TIPI_DOC = ["Policy", "Regolamento", "Procedura", "Manuale operativo", "Codice", "Modello o modulo", "Contratto tipo", "Delibera", "Altro"];

/* ---------- dati condivisi ---------- */
function gpCarica() {
  if (GP.sub || !S.db) return; GP.sub = true; const b = gpBase();
  const on = (coll, k) => { try { S.db.collection(b + coll).onSnapshot(s => { GP[k] = s.docs.map(d => ({ ...d.data(), id: d.id })); gpRidisegna(); }, () => { GP[k] = GP[k] || []; gpRidisegna(); }); } catch (e) { GP[k] = []; } };
  on("gap", "gap"); on("biblio", "bib");
  S.db.doc(b + "gap_cfg/ignorati").get().then(s => { GP.ign = s.exists ? (s.data().chiavi || []) : []; }).catch(() => {});
  setTimeout(() => { if (!GP.gap) { GP.gap = []; gpRidisegna(); } if (!GP.bib) { GP.bib = []; gpRidisegna(); } }, 10000);
}
function gpRidisegna() {
  if (S.openKey && document.querySelector("#drawer .drawer")) { anaAggiorna(); return; }   // pannello aperto: si aggiorna solo il riquadro, senza rifare il pannello (che altrimenti «vibra»)
  const a = document.activeElement; if (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && a.closest(".gp-wrap,.drawer,.dx-body")) return;
  if (["gap", "biblioteca", "norme"].includes(S.view)) render(); else { anaTabAgg(); if (typeof tvAreeAgg === "function") tvAreeAgg(); }
}
async function gpSalva(coll, id, dati, unisci) {
  if (!S.db) { toast("Archivio non disponibile in questa vista."); return false; }
  try { const ref = S.db.doc(gpBase() + coll + "/" + id); dati = JSON.parse(JSON.stringify(dati)); if (unisci) await ref.update(dati).catch(() => ref.set(dati)); else await ref.set(dati); return true; }
  catch (e) { toast("Non riesco a salvare: " + (e && (e.message || e.code) || "permessi insufficienti")); return false; }
}
async function gpElimina(coll, id) { try { await S.db.doc(gpBase() + coll + "/" + id).delete(); return true; } catch (e) { toast("Non riesco a eliminare."); return false; } }

/* ---------- testo da PDF, Word (.docx) e testo semplice ---------- */
async function gpTestoFile(f) {
  const nome = f.name || "", ext = nome.split(".").pop().toLowerCase();
  if (ext === "pdf") {
    if (!window.pdfjsLib) throw new Error("il lettore PDF non si è caricato");
    if (!pdfjsLib.GlobalWorkerOptions.workerSrc) pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    const doc = await pdfjsLib.getDocument({ data: await f.arrayBuffer(), isEvalSupported: false }).promise; let out = "";
    for (let i = 1; i <= Math.min(doc.numPages, 200); i++) { const pg = await doc.getPage(i); const c = await pg.getTextContent(); out += c.items.map(x => x.str).join(" ") + "\n\n"; if (out.length > 400000) break; }
    return { testo: out, pagine: doc.numPages };
  }
  if (ext === "docx") { const xml = await gpUnzipFile(await f.arrayBuffer(), "word/document.xml"); if (!xml) throw new Error("file Word non leggibile");
    const t = xml.replace(/<w:p[ >][\s\S]*?<\/w:p>/g, p => p.replace(/<w:tab\/>/g, "\t").replace(/<[^>]+>/g, "") + "\n").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'");
    return { testo: t, pagine: Math.max(1, Math.round(t.length / 3000)) }; }
  if (["txt", "md", "csv", "html", "htm", "xml"].includes(ext)) { let t = await f.text(); if (/html?$/.test(ext)) t = t.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, "").replace(/<[^>]+>/g, " "); return { testo: t, pagine: Math.max(1, Math.round(t.length / 3000)) }; }
  throw new Error("formato non supportato: usate PDF, Word (.docx) o testo");
}
async function gpUnzipFile(buf, voluto) {                  // lettore zip minimo (store e deflate) per estrarre un file dal .docx
  const u = new Uint8Array(buf), dv = new DataView(buf); let eocd = -1;
  for (let i = u.length - 22; i >= Math.max(0, u.length - 66000); i--) if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) return null; let p = dv.getUint32(eocd + 16, true); const n = dv.getUint16(eocd + 10, true);
  for (let k = 0; k < n; k++) {
    if (dv.getUint32(p, true) !== 0x02014b50) return null;
    const met = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true), ln = dv.getUint16(p + 28, true), lx = dv.getUint16(p + 30, true), lc = dv.getUint16(p + 32, true), off = dv.getUint32(p + 42, true);
    const nome = new TextDecoder().decode(u.slice(p + 46, p + 46 + ln));
    if (nome === voluto) { const l1 = dv.getUint16(off + 26, true), l2 = dv.getUint16(off + 28, true), dati = u.slice(off + 30 + l1 + l2, off + 30 + l1 + l2 + csize);
      if (met === 0) return new TextDecoder().decode(dati);
      if (met === 8 && typeof DecompressionStream === "function") { const s = new Blob([dati]).stream().pipeThrough(new DecompressionStream("deflate-raw")); return await new Response(s).text(); }
      return null; }
    p += 46 + ln + lx + lc;
  }
  return null;
}

/* ---------- testo di Claude: elenchi puntati, grassetti, titoli ---------- */
function gpMd(t) {
  const righe = String(t || "").replace(/\r/g, "").split("\n"); let out = "", lista = null;
  const inl = s => gpE(s).replace(/\*\*([^*]+?)\*\*/g, "<b>$1</b>").replace(/(^|[\s(])\*([^*\n]+?)\*(?=[\s).,;:]|$)/g, "$1<i>$2</i>");
  const chiudi = () => { if (lista) { out += lista.liv2 ? "</ul></li></ul>" : `</${lista.t}>`; lista = null; } };
  for (const r of righe) {
    const m = r.match(/^(\s*)([-*•]|\d+[.)])\s+(.*)$/);
    if (m) { const t = /\d/.test(m[2]) ? "ol" : "ul", sotto = m[1].length >= 2 && lista;
      if (sotto) { if (!lista.liv2) { out = out.replace(/<\/li>$/, ""); out += "<ul>"; lista.liv2 = true; } out += `<li>${inl(m[3])}</li>`; continue; }
      if (lista && lista.liv2) { out += "</ul></li>"; lista.liv2 = false; }
      if (!lista || lista.t !== t) { chiudi(); out += `<${t}>`; lista = { t }; } out += `<li>${inl(m[3])}</li>`; continue; }
    chiudi(); const h = r.match(/^(#{1,4})\s+(.*)$/);
    if (h) out += `<h4 class="gp-h${h[1].length}">${inl(h[2])}</h4>`; else if (r.trim()) out += `<p>${inl(r)}</p>`;
  }
  chiudi(); return out;
}
async function gpSample() { const s = window.claude && await window.claude.use("sample"); if (!s) toast("Claude non è disponibile in questa vista."); return s; }
const gpErr = e => e && e.code === "not_granted" ? "Non avete autorizzato la pagina a usare Claude." : e && e.code === "rate_limited" ? "Troppe richieste ravvicinate: riprovate tra poco." : e && e.code === "prompt_too_large" ? "Il testo è troppo lungo: caricate solo la parte che interessa." : "Non sono riuscito a completare l'analisi. Riprovate.";

/* ===================== 1. Analisi delle notizie dell'alert ===================== */
function anaStato(k) { return GP.ana[k] || (GP.ana[k] = { carica: false, vista: null, dettaglio: null, impatti: null }); }
async function anaCarica(v) {
  const A = anaStato(v.key); if (A.carica || !S.db) return; A.carica = true;
  const leggi = async p => { try { const s = await S.db.doc(p).get(); return s.exists ? s.data() : null; } catch (e) { return null; } };
  const d = (S.acc && await leggi(`banche/${S.acc.banca}/analisi/${v.key}`)) || await leggi(`analisi/${v.key}`);
  const q = await leggi(S.acc ? `banche/${S.acc.banca}/coda_analisi/${v.key}` : `coda_analisi/${v.key}`);
  if (q && !["fatto"].includes(q.stato) && !(d && d.dettaglio)) { A.coda = q; A.avviata = true; anaAscolta(v); }
  if (d) { if (d.dettaglio && !A.dettaglio) A.dettaglio = d.dettaglio; if (d.impatti && !A.impatti) A.impatti = d.impatti; if (S.openKey === v.key) gpRidisegna(); }
}
function anaBox(v) {
  if (!v) return ""; gpCarica(); anaCarica(v); const A = anaStato(v.key), c = v.campi || {}, busy = GP.busy["ana" + v.key];
  const tab = (k, t, sub) => `<button type="button" class="gp-anab ${A.vista === k ? "on" : ""}" data-anav="${k}" aria-pressed="${A.vista === k}"><b>${t}</b><small>${sub}</small></button>`;
  let corpo = "";
  if (A.vista === "dettaglio") {
    const D = A.dettaglio;
    corpo = D ? `<div class="gp-anah"><span class="sub">${gpE(D.fonte || "")} · ${fmtD(D.data)}</span><span class="gp-sp"></span><button type="button" class="btn sm" data-anaact="pdf">Scarica PDF</button><button type="button" class="btn sm ghost" data-anaact="dlana|dettaglio">Word</button><button type="button" class="btn sm ghost" data-anaact="rifai|dettaglio">Rifai l'analisi</button></div><div class="gp-md" id="gp-ana-out">${gpMd(D.testo)}</div>`
      : busy ? `<div class="gp-md" id="gp-ana-out"><p class="sub">${gpE(busy)}</p></div>`
      : anaAttesaHTML(v, A);
  } else if (A.vista === "impatti") {
    const I = A.impatti, nb = (GP.bib || []).length;
    corpo = I ? anaImpattiHTML(v, I) : busy ? `<div class="gp-md"><p class="sub">${gpE(busy)}</p></div>`
      : `<div class="gp-anapre"><p>Claude confronta l'atto con le funzioni della banca, i processi della libreria e i documenti della Biblioteca (${nb ? `<b>${nb}</b> documenti caricati` : "<b>nessun documento ancora caricato</b>: l'analisi indicherà i tipi di documento da verificare"}), indica dove si aprono dei gap e come chiuderli.${A.dettaglio ? " Usa anche l'analisi di dettaglio già fatta." : " Se prima fate l'analisi di dettaglio, il risultato è più preciso."}</p>
          <div class="gp-btns">${A.impattiDopo && !A.dettaglio ? `<p class="sub">Prima preparo l'analisi di dettaglio dell'atto: gli impatti partono da soli appena è pronta. ${gpE(A.statoTesto || "")}</p>` : `<button type="button" class="btn primary" data-anaact="impatti">Analizza gli impatti</button>`}<button type="button" class="btn ghost" data-go-biblio="1">Apri la Biblioteca</button></div></div>`;
  }
  return `<section class="gp-ana" aria-label="Analisi con Claude"><h3>Analisi con Claude</h3><div class="gp-anatabs">${tab("dettaglio", "Analizza nel dettaglio", "Cosa cambia e riassunto del testo")}${tab("impatti", "Impatti sulla banca", "Funzioni, procedure, policy, gap e soluzioni")}</div>${corpo}</section>`;
}
function anaImpattiHTML(v, I) {
  const J = I.json || {}, pres = new Set((GP.gap || []).map(g => g.chiave));
  const li = (arr, f) => (arr || []).length ? `<ul>${arr.map(f).join("")}</ul>` : `<p class="sub">Nessuno.</p>`;
  return `<div class="gp-anah"><span class="sub">${fmtD(I.data)} · ${I.nDoc || 0} documenti della Biblioteca considerati</span><span class="gp-sp"></span><button type="button" class="btn sm" data-anaact="pdf">Scarica PDF</button><button type="button" class="btn sm ghost" data-anaact="dlana|impatti">Word</button><button type="button" class="btn sm ghost" data-anaact="rifai|impatti">Rifai l'analisi</button></div>
    <div class="gp-md">${J.sintesi ? `<p><b>${gpE(J.sintesi)}</b></p>` : ""}
      <h4 class="gp-h2">Funzioni della banca coinvolte</h4>${li(J.funzioni, f => `<li><b>${gpE(f.funzione)}</b>: ${gpE(f.perche)}</li>`)}
      <h4 class="gp-h2">Processi coinvolti</h4>${li(J.processi, p => `<li><b>${gpE(p.processo)}</b>: ${gpE(p.impatto)}</li>`)}
      <h4 class="gp-h2">Policy, procedure e documenti da rivedere</h4>${li(J.documenti, d => `<li><b>${gpE(d.documento)}</b>${d.tipo ? ` <span class="sub">(${gpE(d.tipo)})</span>` : ""}${d.inBiblioteca ? "" : ` <span class="chip mid">non in Biblioteca</span>`}: ${gpE(d.modifica)}</li>`)}</div>
    <h4 class="gp-h2">Gap e soluzioni</h4>
    ${(J.gap || []).length ? `<div class="gp-gl">${J.gap.map((g, i) => { const ch = `norma|${v.key}|${i}`; return `<div class="gp-gi"><div class="gp-git"><span class="chip ${g.gravita === "Alta" || g.gravita === "Critica" ? "hi" : g.gravita === "Media" ? "mid" : ""}">${gpE(g.gravita || "Media")}</span><b>${gpE(g.titolo)}</b></div><p>${gpE(g.descrizione)}</p>${(g.soluzioni || []).length ? `<ul>${g.soluzioni.map(s => `<li>${gpE(s)}</li>`).join("")}</ul>` : ""}
        <div class="gp-btns">${pres.has(ch) ? `<span class="chip lo">nel registro dei gap</span>` : `<button type="button" class="btn sm" data-anaact="addgap|${i}">Aggiungi al registro dei gap</button>`}</div></div>`; }).join("")}</div>
      ${J.gap.some((g, i) => !pres.has(`norma|${v.key}|${i}`)) ? `<button type="button" class="btn" data-anaact="addgap|tutti">Aggiungi tutti i gap al registro</button>` : ""}` : `<p class="sub">Nessun gap individuato: le procedure considerate sembrano già coprire l'atto.</p>`}`;
}
function anaScheda(v) { const c = v.campi || {}; return `Riferimento: ${c["Riferimento normativo"] || ""}\nEnte: ${c.Ente || ""}\nData: ${c.Data || ""}\nTipo: ${c.Tipo || ""}\nTematica/Ambito: ${c.Tematica || ""} / ${c.Ambito || ""} / ${c.Argomento || ""}\nScadenza di legge: ${c["Scadenza di legge"] || "—"}\nDescrizione: ${v.descr_estesa || c.Descrizione || ""}\n${v.nota ? "Nota del team: " + v.nota : ""}`; }
async function anaDettaglio(v, testo, fonte) {
  const sample = await gpSample(); if (!sample) return; const k = v.key, A = anaStato(k);
  const parole = testo ? testo.split(/\s+/).length : 0, target = testo ? Math.max(300, Math.min(1500, Math.round(parole * 0.12))) : 300;
  const pagine = Math.max(1, Math.round(target / 500 * 10) / 10);
  GP.busy["ana" + k] = "Claude sta leggendo il testo…"; gpRidisegna();
  const istr = `Sei un esperto di compliance bancaria italiana. Analizza l'atto normativo qui sotto per la funzione compliance di una banca.
Scrivi in italiano semplice, da professionista a professionista. Lunghezza: circa ${target} parole (${pagine <= 1 ? "una pagina" : "circa " + String(pagine).replace(".", ",") + " pagine"}), mai più di 1.500: più il testo è lungo, più il riassunto è ampio.
Formato OBBLIGATORIO: titoli di sezione con "## ", elenchi puntati con "- " (sotto-punti con due spazi e "- "), le frasi chiave in **grassetto**. Niente tabelle.
Sezioni, in quest'ordine:
## In sintesi (3-5 punti: di cosa si tratta e perché conta per la banca)
## Cosa cambia (rispetto alla disciplina precedente: novità, obblighi nuovi o modificati, cosa viene abrogato; se il testo non lo dice, scrivilo)
## Cosa c'è scritto (riassunto per parti, articoli o paragrafi, con i riferimenti)
## Destinatari e ambito
## Scadenze e decorrenze (date esatte solo se scritte nel testo)
## Cosa deve fare la banca (azioni concrete, con la funzione responsabile)
Regole: basati solo sul testo fornito; non inventare date, numeri, articoli o sanzioni; se un'informazione manca scrivi "non indicato nel testo".
${testo ? "" : "ATTENZIONE: hai solo la scheda dell'alert, non il testo completo: fai un'analisi breve e dillo all'inizio."}
SCHEDA DELL'ALERT:
${anaScheda(v)}
${testo ? "TESTO DELL'ATTO:\n" + testo.slice(0, 180000) : ""}`;
  try {
    const r = await sample(REGOLA_DATI + istr, { modelTier: parole > 15000 ? "complex" : "default", onText: ({ text }) => { const el = document.getElementById("gp-ana-out"); if (el && text) el.innerHTML = gpMd(text); } });
    A.dettaglio = { testo: (r && r.text || "") + (r && r.truncated ? "\n\n(Analisi interrotta per lunghezza.)" : ""), fonte, data: gpOggi(), parole };
    gpSalvaAna(k, { dettaglio: A.dettaglio }); anaPronta(v, "dettaglio");
    if (A.impattiDopo && !A.impatti) { A.impattiDopo = false; setTimeout(() => anaImpatti(v), 0); }
  } catch (e) { toast(gpErr(e)); A.errore = gpErr(e); A.avviata = false; }
  delete GP.busy["ana" + k]; gpRidisegna();
}
async function gpSalvaAna(k, dati) {
  if (!S.db) return; const p = S.acc ? `banche/${S.acc.banca}/analisi/${k}` : `analisi/${k}`;
  try { const ref = S.db.doc(p); const d = JSON.parse(JSON.stringify(dati)); await ref.update(d).catch(() => ref.set(d)); } catch (e) {}
}
function gpParole(s) { return new Set(String(s || "").toLowerCase().normalize("NFD").replace(/[^\w\s]/g, " ").split(/\s+/).filter(w => w.length > 4)); }
async function anaImpatti(v) {
  const sample = await gpSample(); if (!sample) return; const k = v.key, A = anaStato(k), c = v.campi || {};
  GP.busy["ana" + k] = "Claude sta confrontando l'atto con i documenti e i processi della banca…"; gpRidisegna();
  const chiave = gpParole([c["Riferimento normativo"], c.Tematica, c.Ambito, c.Argomento, c.Descrizione, v.descr_estesa].join(" "));
  const docs = (GP.bib || []).map(d => ({ d, s: [...gpParole([d.titolo, d.tematica, d.ambito, d.sintesi, d.norme].join(" "))].filter(w => chiave.has(w)).length + (d.tematica && d.tematica === c.Tematica ? 3 : 0) }))
    .sort((a, b) => b.s - a.s).slice(0, 35);
  const testi = {}; for (const { d } of docs.slice(0, 8)) { try { const s = await S.db.doc(gpBase() + "biblio_testi/" + d.id).get(); if (s.exists) testi[d.id] = String(s.data().testo || "").slice(0, 6000); } catch (e) {} }
  try { if (typeof prCarica === "function") prCarica(); } catch (e) {}
  const proc = (PR.lista || []).slice(0, 40).map(p => ({ nome: p.nome, owner: p.owner || "", ambiti: (p.ambiti || []).slice(0, 4) }));
  const istr = `Sei un consulente di compliance bancaria. Valuta l'impatto dell'atto normativo sulla banca, usando SOLO i dati forniti.
Rispondi SOLO con JSON valido di questa forma:
{"sintesi":"una frase sull'impatto complessivo","funzioni":[{"funzione":"una tra quelle dell'elenco","perche":"…"}],"processi":[{"processo":"nome dalla libreria o processo tipico se la libreria è vuota","impatto":"…"}],
"documenti":[{"documento":"titolo esatto se è in Biblioteca, altrimenti tipo di documento da creare o verificare","tipo":"Policy|Regolamento|Procedura|…","inBiblioteca":true,"id":"id del documento se in Biblioteca","modifica":"cosa va cambiato"}],
"gap":[{"titolo":"breve","descrizione":"cosa manca rispetto all'atto, con riferimento all'articolo se noto","gravita":"Bassa|Media|Alta|Critica","funzione":"…","documento":"titolo o tipo","soluzioni":["azione concreta 1","azione concreta 2"]}]}
Regole: un gap esiste solo se l'atto chiede qualcosa che i documenti forniti non coprono o coprono in parte; se un documento non è in Biblioteca, segnalo come da verificare. Non inventare articoli o date. Massimo 8 gap. Italiano.
FUNZIONI DELLA BANCA: ${FUNZIONI.join(", ")}
ATTO (scheda): ${anaScheda(v)}
${A.dettaglio ? "ANALISI DI DETTAGLIO GIÀ FATTA:\n" + String(A.dettaglio.testo).slice(0, 12000) : ""}
PROCESSI DELLA LIBRERIA (JSON): ${JSON.stringify(proc).replace(/</g, "\\u003c")}
DOCUMENTI DELLA BIBLIOTECA (JSON): ${JSON.stringify(docs.map(({ d }) => ({ id: d.id, titolo: d.titolo, tipo: d.tipo, tematica: d.tematica, ambito: d.ambito, owner: d.owner, versione: d.versione, sintesi: (d.sintesi || "").slice(0, 600), estratto: testi[d.id] || undefined }))).replace(/</g, "\\u003c")}`;
  try {
    const j = await sample.json(REGOLA_DATI + istr, { modelTier: "complex" });
    if (!j || typeof j !== "object") throw new Error("risposta vuota");
    A.impatti = { json: j, data: gpOggi(), nDoc: docs.length }; gpSalvaAna(k, { impatti: A.impatti }); anaPronta(v, "impatti");
  } catch (e) { toast(gpErr(e)); }
  delete GP.busy["ana" + k]; gpRidisegna();
}
async function anaAddGap(v, quali) {
  const A = anaStato(v.key), J = A.impatti?.json || {}, c = v.campi || {}, pres = new Set((GP.gap || []).map(g => g.chiave)); let n = 0;
  for (const [i, g] of (J.gap || []).entries()) { if (quali !== "tutti" && +quali !== i) continue; const ch = `norma|${v.key}|${i}`; if (pres.has(ch)) continue;
    const doc = (J.documenti || []).find(d => d.documento === g.documento && d.id);
    const ok = await gpSalva("gap", gpId(), { chiave: ch, titolo: g.titolo, descr: g.descrizione, fonte: "norma", fonteRif: `${c["Riferimento normativo"] || ""} (${c.Ente || ""}, ${c.Data ? fmtD(c.Data) : ""})`, voce: v.key, norma: c["Riferimento normativo"] || "", ambito: [c.Tematica, c.Ambito].filter(Boolean).join(" › "),
      funzioni: g.funzione ? [g.funzione] : [], documenti: doc ? [doc.id] : [], docNome: g.documento || "", gravita: GP_GRAV.includes(g.gravita) ? g.gravita : "Media", soluzioni: (g.soluzioni || []).map(s => "- " + s).join("\n"), stato: "aperto",
      scadenza: c["Scadenza di legge"] || "", azioni: (g.soluzioni || []).slice(0, 3).map(s => ({ t: s, resp: g.funzione || "", scad: c["Scadenza di legge"] || "", stato: "Da avviare" })), creato: gpOggi(), agg: gpOggi() });
    if (ok) n++; }
  if (n) toast(`${n} ${n === 1 ? "gap aggiunto" : "gap aggiunti"} al registro.`);
}
function anaDocx(v, k) {
  const A = anaStato(v.key), c = v.campi || {}; let righe = [];
  if (k === "dettaglio") righe = String(A.dettaglio?.testo || "").split("\n");
  else { const J = A.impatti?.json || {}; righe = [J.sintesi ? "**" + J.sintesi + "**" : "", "## Funzioni coinvolte", ...(J.funzioni || []).map(f => `- **${f.funzione}**: ${f.perche}`), "## Processi coinvolti", ...(J.processi || []).map(p => `- **${p.processo}**: ${p.impatto}`),
    "## Documenti da rivedere", ...(J.documenti || []).map(d => `- **${d.documento}**${d.inBiblioteca ? "" : " (non in Biblioteca)"}: ${d.modifica}`), "## Gap e soluzioni", ...(J.gap || []).flatMap(g => [`- **${g.titolo}** (${g.gravita || "Media"}): ${g.descrizione}`, ...(g.soluzioni || []).map(s => "  - " + s)])]; }
  return gpDocx((k === "dettaglio" ? "Analisi di dettaglio – " : "Impatti sulla banca – ") + (c["Riferimento normativo"] || ""), `${c.Ente || ""} · ${c.Data ? fmtD(c.Data) : ""} · ${c.ID || ""}`, righe);
}
/* Word con titoli, elenchi e grassetti (usa kitZip di kit.js) */
function gpDocx(titolo, sotto, righe) {
  const x = t => String(t ?? "").replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "");
  const runs = (t, o = {}) => String(t).split(/(\*\*[^*]+\*\*)/).filter(Boolean).map(p => { const b = /^\*\*.*\*\*$/.test(p); return `<w:r><w:rPr>${b || o.b ? "<w:b/>" : ""}${o.col ? `<w:color w:val="${o.col}"/>` : ""}<w:sz w:val="${o.sz || 22}"/></w:rPr><w:t xml:space="preserve">${x(b ? p.slice(2, -2) : p)}</w:t></w:r>`; }).join("");
  const par = (t, o = {}) => `<w:p><w:pPr><w:spacing w:after="${o.dopo ?? 100}"/>${o.ind ? `<w:ind w:left="${o.ind}" w:hanging="240"/>` : ""}</w:pPr>${runs(t, o)}</w:p>`;
  let body = par(titolo, { b: true, sz: 34, dopo: 120 }) + par(sotto, { sz: 20, col: "666666", dopo: 240 });
  for (const r of righe) { if (!String(r).trim()) continue; const h = r.match(/^#{1,4}\s+(.*)/), l = r.match(/^(\s*)[-*•]\s+(.*)/), n = r.match(/^(\s*)(\d+[.)])\s+(.*)/);
    if (h) body += par(h[1], { b: true, sz: 26, dopo: 80 }); else if (l) body += par("• " + l[2], { ind: l[1].length >= 2 ? 720 : 360 }); else if (n) body += par(n[2] + " " + n[3], { ind: n[1].length >= 2 ? 720 : 360 }); else body += par(r); }
  body += par("Documento generato con Compliance dyAInamic e Claude: da verificare prima dell'uso.", { sz: 16, col: "888888" });
  const doc = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1300" w:right="1300" w:bottom="1300" w:left="1300" w:header="700" w:footer="700" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  return kitZip([["[Content_Types].xml", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'],
    ["_rels/.rels", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'], ["word/document.xml", doc]]);
}
const gpNomeFile = s => String(s).replace(/[\\/:*?"<>|]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 90);

document.addEventListener("click", e => {
  const t = e.target.closest?.("[data-anav],[data-anaact],[data-go-biblio]"); if (!t) return; const v = (S.voci || []).find(x => x.key === S.openKey); if (!v) return;
  if (t.dataset.goBiblio) { closeDrawer(true); location.hash = "biblioteca"; return; }
  const A = anaStato(v.key);
  if (t.dataset.anav) { A.vista = A.vista === t.dataset.anav ? null : t.dataset.anav; anaAggiorna();
    if (A.vista === "dettaglio" && !A.dettaglio && !A.avviata) { anaVola(t); anaAuto(v); }
    if (A.vista === "impatti" && !A.impatti && !A.dettaglio && !A.avviata) { anaVola(t); A.impattiDopo = true; anaAuto(v); }
    return; }
  const [a, x] = t.dataset.anaact.split("|");
  if (a === "riprova") { A.coda = null; A.errore = null; A.avviata = false; anaAuto(v); return; }
  if (a === "impatti") { anaVola(t); if (!A.dettaglio) { A.impattiDopo = true; anaAuto(v); anaAggiorna(); return; } anaImpatti(v); return; }
  if (a === "rifai") { A[x] = null; if (x === "dettaglio") { A.avviata = false; anaVola(t); anaAuto(v, true); } anaAggiorna(); return; }
  if (a === "addgap") { anaAddGap(v, x); return; }
  if (a === "pdf") { anaPdf(v); return; }
  if (a === "dlana") { kitSalvaFile(gpNomeFile((x === "dettaglio" ? "Analisi " : "Impatti ") + (v.campi?.["Riferimento normativo"] || v.key)) + ".docx", anaDocx(v, x)); return; }
});
document.addEventListener("change", async e => {
  const t = e.target; if (!t.dataset?.anafile || !t.files?.[0]) return; const v = (S.voci || []).find(x => x.key === t.dataset.anafile); if (!v) return; const f = t.files[0];
  GP.busy["ana" + v.key] = "Leggo il file…"; gpRidisegna();
  try { const { testo, pagine } = await gpTestoFile(f); if (!testo.trim()) throw new Error("il file non contiene testo leggibile (forse è una scansione)"); delete GP.busy["ana" + v.key]; anaDettaglio(v, testo, `PDF «${f.name}», ${pagine} ${pagine === 1 ? "pagina" : "pagine"}`); }
  catch (er) { delete GP.busy["ana" + v.key]; toast("Non riesco a leggere il file: " + (er.message || er)); gpRidisegna(); }
});

/* ---------- analisi automatica: testo dell'atto preso dalla fonte ----------
   1) testo già salvato (testi/<chiave>); 2) download diretto dalla fonte (PDF o pagina, se il browser lo consente);
   3) richiesta all'analisi in cloud (coda_analisi): un'attività programmata scarica l'atto, scrive l'analisi in analisi/<chiave>
      e la pagina la mostra appena arriva. Nessun passaggio manuale. */
const ANA_TRIG = "trig_01AxpFHufdp4N3bQWZruH6MC";                                         // attività programmata «Analisi notizie dal sito» (avvio immediato dal tasto)
function anaAttesaHTML(v, A) {
  if (A.errore) return `<div class="gp-anapre"><p class="gp-err">${gpE(A.errore)}</p><div class="gp-btns"><button type="button" class="btn" data-anaact="riprova">Riprova</button></div></div>`;
  const st = A.coda?.stato, msg = A.statoTesto || (st === "in lavorazione" ? "Sto leggendo l'atto dalla fonte e scrivo l'analisi…" : st ? "Richiesta in coda per lo scaricamento dell'atto dalla fonte." : "Preparo l'analisi…");
  return `<div class="gp-anapre gp-wait"><span class="gp-spin" aria-hidden="true"></span><div><p><b>${gpE(msg)}</b></p>${A.coda ? `<p class="sub">L'atto si scarica dalla fonte e l'analisi compare qui da sola: potete chiudere la notizia e tornare dopo. ${A.coda.attesa ? gpE(A.coda.attesa) : ""}</p>` : ""}${A.coda?.messaggio && st === "errore" ? `<p class="gp-err">${gpE(A.coda.messaggio)}</p>` : ""}</div></div>`;
}
async function anaTestoFonte(url) {                         // download diretto: funziona solo se la fonte e il browser lo permettono
  if (!/^https:\/\//.test(url || "")) return null;
  const prendi = async u => { const c = new AbortController(), t = setTimeout(() => c.abort(), 12000); try { const r = await fetch(u, { signal: c.signal, credentials: "omit", redirect: "follow" }); if (!r.ok) return null; return r; } catch (e) { return null; } finally { clearTimeout(t); } };
  const pdf = async r => { const b = await r.blob(); return await gpTestoFile(new File([b], "atto.pdf")); };
  let r = await prendi(url); if (!r) return null;
  const ct = (r.headers.get("content-type") || "").toLowerCase();
  if (ct.includes("pdf") || /\.pdf($|\?)/i.test(url)) { try { const x = await pdf(r); return x.testo.trim().length > 500 ? { ...x, url } : null; } catch (e) { return null; } }
  const html = await r.text(), doc = new DOMParser().parseFromString(html, "text/html");
  const link = [...doc.querySelectorAll("a[href]")].map(a => { try { return new URL(a.getAttribute("href"), url).href; } catch (e) { return ""; } }).find(h => /^https:\/\//.test(h) && /\.pdf($|\?)/i.test(h));
  if (link) { const r2 = await prendi(link); if (r2) { try { const x = await pdf(r2); if (x.testo.trim().length > 500) return { ...x, url: link }; } catch (e) {} } }
  doc.querySelectorAll("script,style,nav,header,footer").forEach(n => n.remove());
  const t = (doc.body?.innerText || doc.body?.textContent || "").replace(/\s+\n/g, "\n").trim();
  return t.length > 2500 ? { testo: t, pagine: Math.max(1, Math.round(t.length / 3000)), url } : null;
}
async function anaAuto(v, rifai) {
  const k = v.key, A = anaStato(k); if (A.avviata || A.dettaglio) return; A.avviata = true; A.errore = null; anaAscolta(v);
  A.statoTesto = "Cerco il testo dell'atto…"; gpRidisegna();
  if (!rifai) for (const p of [S.acc ? `banche/${S.acc.banca}/analisi/${k}` : "", `analisi/${k}`].filter(Boolean)) { try { const s0 = await S.db.doc(p).get(); if (s0.exists && s0.data().dettaglio) { A.dettaglio = s0.data().dettaglio; if (!A.impatti && s0.data().impatti) A.impatti = s0.data().impatti; A.statoTesto = ""; A.avviata = false; if (A.impattiDopo && !A.impatti) { A.impattiDopo = false; anaImpatti(v); } gpRidisegna(); return; } } catch (e) {} }
  try { const s = await S.db.doc("testi/" + k).get(); if (s.exists && String(s.data().testo || "").length > 500) { A.statoTesto = ""; await anaDettaglio(v, s.data().testo, `Testo dell'atto: ${s.data().url || v.link || ""}, circa ${s.data().pagine || 1} pagine`); return; } } catch (e) {}
  A.statoTesto = "Scarico l'atto dalla fonte…"; gpRidisegna();
  const x = await anaTestoFonte(v.link);
  if (x) { A.statoTesto = ""; if (S.isEditor) { try { await S.db.doc("testi/" + k).set({ testo: x.testo.slice(0, 200000), url: x.url, pagine: x.pagine, data: gpOggi() }); } catch (e) {} }
    await anaDettaglio(v, x.testo, `Testo dell'atto: ${x.url}, ${x.pagine} ${x.pagine === 1 ? "pagina" : "pagine"}`); return; }
  await anaRichiedi(v);
}
async function anaRichiedi(v) {                             // la fonte non si scarica dal browser: lo fa l'analisi in cloud
  const k = v.key, A = anaStato(k), c = v.campi || {}, p = S.acc ? `banche/${S.acc.banca}/coda_analisi/${k}` : `coda_analisi/${k}`;
  const req = { voce: k, link: v.link || "", titolo: c["Riferimento normativo"] || "", ente: c.Ente || "", stato: "in coda", quando: new Date().toISOString(), da: S.uid || "", tentativi: 0 };
  try { const ref = S.db.doc(p), s = await ref.get(); if (!s.exists || ["fatto", "errore"].includes(s.data().stato)) await ref.set(req); A.coda = { ...(s.exists ? s.data() : {}), ...req }; }
  catch (e) { A.errore = "Non riesco a mettere in coda l'analisi: " + (e.message || e.code || "permessi insufficienti") + "."; A.avviata = false; gpRidisegna(); return; }
  A.statoTesto = ""; A.coda.attesa = "Di solito servono pochi minuti.";
  let partita = false;
  if (ANA_TRIG) { try { const mcp = await window.claude.use("mcp"); if (mcp) { await mcp.callTool("Claude Code Remote", "fire_trigger", { trigger_id: ANA_TRIG, text: `Analisi richiesta dal sito per la voce ${k}.` }); partita = true; } } catch (e) {} }
  if (!partita) A.coda.attesa = "Non sono riuscito ad avviare subito l'analisi in cloud (serve il collegamento «Claude Code Remote» del team): la richiesta resta in coda e parte alla prossima analisi avviata dal team.";
  anaAscolta(v); gpRidisegna();
}
function anaAscolta(v) {                                    // risultato e stato della richiesta, dal vivo
  const k = v.key, A = anaStato(k); if (A.ascolta || !S.db) return; A.ascolta = true;
  try { S.db.doc("analisi/" + k).onSnapshot(s => { const d = s.exists ? s.data() : null; if (d && d.dettaglio && (!A.dettaglio || A.dettaglio.data !== d.dettaglio.data)) { const attesa = !!A.coda || A.avviata; A.dettaglio = d.dettaglio; A.coda = null; A.avviata = false; if (attesa) anaPronta(v, "dettaglio"); if (A.impattiDopo && !A.impatti) { A.impattiDopo = false; anaImpatti(v); } gpRidisegna(); } }, () => {}); } catch (e) {}
  const p = S.acc ? `banche/${S.acc.banca}/coda_analisi/${k}` : `coda_analisi/${k}`;
  try { S.db.doc(p).onSnapshot(s => { if (!s.exists || A.dettaglio) return; const d = s.data(); if (d.stato === "fatto") return; A.coda = { ...(A.coda || {}), ...d }; if (d.stato === "errore" && (d.tentativi || 0) >= 3) A.errore = "Non sono riuscito ad aprire l'atto dalla fonte: " + (d.messaggio || "sito non raggiungibile") + "."; gpRidisegna(); }, () => {}); } catch (e) {}
}

/* ===================== 2. Registro dei gap ===================== */
function pgGap() {
  gpCarica(); const L = GP.gap;
  const head = pagehead("gap", "Registro dei gap", "Le distanze tra quello che chiedono le norme e quello che la banca fa oggi, da qualunque parte arrivino, con chi le chiude, entro quando e come.", null);
  if (!L) return head + `</section><div class="wrap loading">Carico il registro…</div>`;
  const o = gpOggi(), aperti = L.filter(g => ["aperto", "lavorazione"].includes(g.stato || "aperto")), alti = aperti.filter(g => ["Alta", "Critica"].includes(g.gravita)), scad = aperti.filter(g => g.scadenza && g.scadenza < o), chiusi = L.filter(g => g.stato === "chiuso" && (g.chiuso || g.agg || "") >= addDays(o, -90));
  const q = (GP.q || "").toLowerCase(), f = GP.f;
  const V = L.filter(g => (!f.stato ? ["aperto", "lavorazione"].includes(g.stato || "aperto") : f.stato === "tutti" || (g.stato || "aperto") === f.stato) && (!f.fonte || g.fonte === f.fonte) && (!f.grav || g.gravita === f.grav) && (!f.funz || (g.funzioni || []).includes(f.funz))
    && (!q || [g.titolo, g.descr, g.fonteRif, g.norma, g.ambito, g.docNome, g.owner].join(" ").toLowerCase().includes(q)))
    .sort((a, b) => GP_GRAV.indexOf(b.gravita) - GP_GRAV.indexOf(a.gravita) || String(a.scadenza || "9").localeCompare(String(b.scadenza || "9")));
  const kpi = (id, n, l, cl) => `<button type="button" class="stat ${cl || ""} ${(GP.kf || "") === id ? "on" : ""}" data-gpkf="${id}"><div class="n">${n}</div><div class="l">${l}</div></button>`;
  const W = GP.kf === "alta" ? V.filter(g => ["Alta", "Critica"].includes(g.gravita)) : GP.kf === "scad" ? V.filter(g => g.scadenza && g.scadenza < o) : V;
  const nf = ["stato", "fonte", "grav", "funz"].filter(k => f[k]).length + (q ? 1 : 0), fApri = GP.filtri || nf > 0;
  return head + `</section>
    <div class="wrap work gp-wrap">
      <div class="gp-bar"><div class="dx-kstrip">${kpi("", aperti.length, "aperti")}${kpi("alta", alti.length, "gravità alta", alti.length ? "hi" : "")}${kpi("scad", scad.length, "scaduti", scad.length ? "hi" : "")}${kpi("chiusi", chiusi.length, "chiusi (90 gg)")}</div>
        <div class="gp-tools"><button type="button" class="btn ghost" data-gpact="filtri" aria-expanded="${fApri}"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>Cerca${nf ? ` <span class="tv-badge az">${nf}</span>` : ""}</button>
          <div class="tv-menu"><button type="button" class="btn ghost tv-dots" data-tvmenu="1" aria-label="Altre azioni" aria-expanded="false">⋯</button><div class="tv-menul" hidden><button type="button" data-gpact="cerca">${GP.cerca ? "Cerco…" : "Cerca nuovi gap nel sito"}</button><button type="button" data-gpact="xlsx">Scarica il registro in Excel</button><button type="button" data-gpact="origini">Da dove nascono i gap</button></div></div>
          <button type="button" class="btn primary" data-gpact="nuovo">+ Nuovo gap</button></div></div>
      ${fApri ? `<div class="pagebar gp-filtri"><div class="search"><input id="gp-q" type="search" placeholder="Cerca un gap, una norma, un documento…" aria-label="Cerca nel registro dei gap" value="${gpE(GP.q)}"></div>
        <select data-gpf="stato" aria-label="Stato"><option value="">Aperti e in lavorazione</option>${GP_STATI.map(([k, l]) => `<option value="${k}" ${f.stato === k ? "selected" : ""}>${l}</option>`).join("")}<option value="tutti" ${f.stato === "tutti" ? "selected" : ""}>Tutti</option></select>
        <select data-gpf="fonte" aria-label="Origine"><option value="">Origine: tutte</option>${GP_FONTI.map(([k, l]) => `<option value="${k}" ${f.fonte === k ? "selected" : ""}>${l}</option>`).join("")}</select>
        <select data-gpf="grav" aria-label="Gravità"><option value="">Gravità: tutte</option>${GP_GRAV.map(x => `<option ${f.grav === x ? "selected" : ""}>${x}</option>`).join("")}</select>
        <select data-gpf="funz" aria-label="Funzione"><option value="">Funzione: tutte</option>${FUNZIONI.map(x => `<option ${f.funz === x ? "selected" : ""}>${gpE(x)}</option>`).join("")}</select>${nf ? `<button type="button" class="linkbtn" data-gpact="nofiltri">Togli i filtri</button>` : ""}</div>` : ""}
      ${GP.edit && GP.edit.nuovo ? gpForm(GP.edit) : ""}
      ${gpProposteHTML()}
      ${W.length ? `<div class="gp-tbl"><div class="gp-th"><span>Gravità</span><span>Gap</span><span class="gp-hm">Origine</span><span>Scadenza</span><span class="gp-hm">Azioni</span><span></span></div>${W.map(gpCard).join("")}</div>` : `<div class="empty"><strong>${L.length ? "Nessun gap qui" : "Il registro è vuoto"}</strong>${L.length ? `<button type="button" class="btn" data-gpact="nofiltri">Vedi tutti i gap aperti</button>` : `<button type="button" class="btn primary" data-gpact="nuovo">+ Aggiungi il primo gap</button>`}</div>`}
      ${GP.origini ? `<div class="gp-origini2"><div class="gp-ogrid">${GP_FONTI.map(([k, l, d]) => `<div><b>${l}</b><p>${d}</p></div>`).join("")}</div><button type="button" class="linkbtn" data-gpact="origini">Chiudi</button></div>` : ""}
    </div>`;
}
function gpCard(g) {                                         // 11/12: una riga di tabella; il dettaglio si apre sotto
  const o = gpOggi(), aperto = GP.apri === g.id, st = g.stato || "aperto", tardi = ["aperto", "lavorazione"].includes(st) && g.scadenza && g.scadenza < o;
  const az = g.azioni || [], fatte = az.filter(a => a.stato === "Completata").length, gr = g.gravita || "Media";
  const testa = `<button type="button" class="gp-tr ${aperto ? "sel" : ""}" data-gpapri="${gpE(g.id)}" aria-expanded="${aperto}"><span><span class="gp-g ${gr.toLowerCase()}">${gpE(gr)}</span></span><span class="gp-tt">${gpE(g.titolo)}${st === "chiuso" ? ` <span class="stt fatto">chiuso</span>` : st === "lavorazione" ? ` <span class="stt incorso">in lavorazione</span>` : ""}</span><span class="gp-hm sub">${gpE(gpFonte(g.fonte)[1])}</span><span class="${tardi ? "lv-late" : ""}">${g.scadenza ? fmtD(g.scadenza) + (tardi ? " · scaduto" : "") : "—"}</span><span class="gp-hm">${az.length ? `${fatte}/${az.length}` : "—"}</span><span class="tv-ta" aria-hidden="true">${aperto ? "▾" : "›"}</span></button>`;
  return aperto ? `<div class="gp-rowo" data-vpfk="gap:${gpE(g.id)}" data-vpfn="${gpE(g.titolo)}">${testa}<div class="gp-det">${g.fonteRif ? `<p class="sub">${gpE(gpFonte(g.fonte)[1])} · ${gpE(g.fonteRif)}</p>` : ""}${gpForm(g)}</div></div>` : testa;
}
function gpForm(g) {
  const id = g.id || "nuovo", sel = (k, opz, v) => `<select data-gpe="${id}|${k}">${opz.map(([a, b]) => `<option value="${gpE(a)}" ${String(v ?? "") === String(a) ? "selected" : ""}>${gpE(b)}</option>`).join("")}</select>`;
  const bib = GP.bib || [], docs = (g.documenti || []).map(d => bib.find(b => b.id === d)).filter(Boolean);
  const busy = GP.busy["gp" + id];
  return `<div class="gp-form">${g.nuovo ? `<h3>Nuovo gap</h3>` : ""}
    <label class="full">Titolo<input data-gpe="${id}|titolo" value="${gpE(g.titolo || "")}" placeholder="Es. La procedura reclami non prevede i nuovi termini"></label>
    <label class="full">Descrizione<textarea data-gpe="${id}|descr" rows="3" placeholder="Cosa manca, rispetto a quale obbligo">${gpE(g.descr || "")}</textarea></label>
    <label>Origine${sel("fonte", GP_FONTI.map(f => [f[0], f[1]]), g.fonte || "audit")}</label>
    <label>Riferimento dell'origine<input data-gpe="${id}|fonteRif" value="${gpE(g.fonteRif || "")}" placeholder="Es. audit 3/2026, art. 30 DORA, test del 12/11"></label>
    <label>Norma<input data-gpe="${id}|norma" value="${gpE(g.norma || "")}"></label>
    <label>Gravità${sel("gravita", GP_GRAV.map(x => [x, x]), g.gravita || "Media")}</label>
    <label>Stato${sel("stato", GP_STATI, g.stato || "aperto")}</label>
    <label>Owner<input data-gpe="${id}|owner" list="gp-dl-funz" value="${gpE(g.owner || "")}"></label>
    <label>Scadenza<input type="date" data-gpe="${id}|scadenza" value="${gpE(g.scadenza || "")}"></label>
    <div class="full"><span class="gp-lab">Funzioni coinvolte</span><div class="chiptog">${FUNZIONI.map(f => `<button type="button" data-gpfun="${id}|${gpE(f)}" aria-pressed="${(g.funzioni || []).includes(f)}">${gpE(f)}</button>`).join("")}</div></div>
    <div class="full"><span class="gp-lab">Documenti della Biblioteca coinvolti</span><div class="gp-docs">${docs.map(d => `<span class="fchip">${gpE(d.titolo)} <button type="button" class="linkbtn" data-gpdocdel="${id}|${gpE(d.id)}" aria-label="Togli">×</button></span>`).join("")}
      <select data-gpdocadd="${id}" aria-label="Aggiungi un documento"><option value="">+ collega un documento…</option>${bib.filter(b => !(g.documenti || []).includes(b.id)).map(b => `<option value="${gpE(b.id)}">${gpE(b.titolo)} (${gpE(b.tipo || "")})</option>`).join("")}</select>${g.docNome && !docs.length ? `<span class="sub">indicato dall'analisi: ${gpE(g.docNome)}</span>` : ""}</div></div>
    <div class="full gp-az"><span class="gp-lab">Azioni di rimedio</span>${(g.azioni || []).map((a, i) => `<div class="gp-azr"><input data-gpaz="${id}|${i}|t" value="${gpE(a.t || "")}" placeholder="Azione" aria-label="Azione"><input data-gpaz="${id}|${i}|resp" list="gp-dl-funz" value="${gpE(a.resp || "")}" placeholder="Responsabile" aria-label="Responsabile"><input type="date" data-gpaz="${id}|${i}|scad" value="${gpE(a.scad || "")}" aria-label="Scadenza"><select data-gpaz="${id}|${i}|stato" aria-label="Stato">${["Da avviare", "In corso", "Completata"].map(s => `<option ${a.stato === s ? "selected" : ""}>${s}</option>`).join("")}</select><button type="button" class="kit-del" data-gpazdel="${id}|${i}" aria-label="Elimina l'azione">×</button></div>`).join("")}
      <button type="button" class="btn sm" data-gpact="azione|${id}">+ Azione</button></div>
    <div class="full gp-sol"><div class="gp-solh"><span class="gp-lab">Soluzioni possibili</span><button type="button" class="btn sm" data-gpact="soluzioni|${id}" ${busy ? "disabled" : ""}>${busy === "sol" ? "Claude sta pensando…" : g.soluzioni ? "Rifai con Claude" : "Proponi con Claude"}</button></div>${g.soluzioni ? `<div class="gp-md">${gpMd(g.soluzioni)}</div>` : `<p class="sub">Claude propone le soluzioni a partire dal gap, dalla norma e dai documenti collegati.</p>`}</div>
    <div class="full gp-sol"><div class="gp-solh"><span class="gp-lab">Modifica della procedura</span><button type="button" class="btn sm" data-gpact="modifica|${id}" ${busy ? "disabled" : ""}>${busy === "mod" ? "Claude sta scrivendo…" : g.modifica ? "Rifai la proposta" : "Proponi la modifica"}</button>${g.modifica ? `<button type="button" class="btn sm ghost" data-gpact="modword|${id}">Scarica Word</button>` : ""}</div>
      ${g.modifica ? `<div class="gp-md">${gpMd(g.modifica.testo)}</div>` : `<p class="sub">Per i gap che nascono da un presidio o da una norma: Claude scrive il testo da aggiungere o cambiare nella procedura collegata (con il testo caricato in Biblioteca, se c'è), da approvare secondo le regole interne.</p>`}</div>
    <label class="full">Evidenza di chiusura<textarea data-gpe="${id}|evidenza" rows="2" placeholder="Es. procedura v3 approvata dal CdA il …">${gpE(g.evidenza || "")}</textarea></label>
    <div class="full gp-btns">${g.nuovo ? `<button type="button" class="btn primary" data-gpact="crea">Salva il gap</button><button type="button" class="btn ghost" data-gpact="annulla">Annulla</button>` : `<button type="button" class="btn primary" data-gptavolo="${gpE(id)}">${g.tavolo ? "Vai al tavolo tra funzioni" : "Apri tavolo tra funzioni"}</button><span class="sub">Le modifiche si salvano da sole.</span><span class="gp-sp"></span><button type="button" class="btn sm danger" data-gpact="elimina|${id}">${GP.conf === id ? "Conferma: elimina il gap" : "Elimina"}</button>`}</div>
    <datalist id="gp-dl-funz">${FUNZIONI.map(f => `<option value="${gpE(f)}">`).join("")}</datalist></div>`;
}
const gpTrova = id => id === "nuovo" ? GP.edit : (GP.gap || []).find(g => g.id === id);
let gpTmr = {};
function gpAgg(id, patch, subito) {
  const g = gpTrova(id); if (!g) return; Object.assign(g, patch); if (id === "nuovo") return;
  g.agg = gpOggi(); if (patch.stato === "chiuso" && !g.chiuso) g.chiuso = gpOggi();
  clearTimeout(gpTmr[id]); const salva = () => gpSalva("gap", id, { ...g, id: undefined }); if (subito) salva(); else gpTmr[id] = setTimeout(salva, 700);
}
async function gpSoluzioni(id) {
  const g = gpTrova(id); const sample = await gpSample(); if (!g || !sample) return; GP.busy["gp" + id] = "sol"; render();
  const docs = (g.documenti || []).map(d => (GP.bib || []).find(b => b.id === d)).filter(Boolean).map(d => ({ titolo: d.titolo, tipo: d.tipo, sintesi: d.sintesi }));
  try { const r = await sample(REGOLA_DATI + `Sei un consulente di compliance bancaria. Proponi come chiudere questo gap.
Formato: "## Soluzioni" con 3-5 punti "- " (le azioni in **grassetto**, poi chi le fa e in quanto tempo), poi "## Evidenze da conservare" con 2-4 punti, poi "## Attenzioni" con 1-3 punti. Massimo 300 parole. Non inventare norme o date.
GAP: ${JSON.stringify({ titolo: g.titolo, descrizione: g.descr, origine: gpFonte(g.fonte)[1], riferimento: g.fonteRif, norma: g.norma, gravita: g.gravita, funzioni: g.funzioni, documenti: docs }).replace(/</g, "\\u003c")}`, { modelTier: "default" });
    gpAgg(id, { soluzioni: r && r.text || "" }, true); } catch (e) { toast(gpErr(e)); }
  delete GP.busy["gp" + id]; render();
}
async function gpModifica(id) {
  const g = gpTrova(id); const sample = await gpSample(); if (!g || !sample) return; GP.busy["gp" + id] = "mod"; render();
  const d = (g.documenti || []).map(x => (GP.bib || []).find(b => b.id === x)).find(Boolean); let testo = "";
  if (d) { try { const s = await S.db.doc(gpBase() + "biblio_testi/" + d.id).get(); if (s.exists) testo = String(s.data().testo || "").slice(0, 60000); } catch (e) {} }
  try { const r = await sample(REGOLA_DATI + `Sei un esperto di organizzazione e compliance bancaria. Scrivi la proposta di modifica della procedura per chiudere il gap.
${d ? `Procedura collegata: «${d.titolo}» (${d.tipo || ""}, versione ${d.versione || "n.d."}).` : `Non c'è una procedura collegata in Biblioteca: proponi il paragrafo da inserire nella procedura più adatta e indica quale.`}
Formato: "## Dove intervenire" (sezione o paragrafo, 1-3 punti), "## Testo proposto" (il testo nuovo o modificato, pronto da incollare, con i passi come elenco "- " e ruoli, controlli, tempi ed evidenze in **grassetto**), "## Cosa cambia per chi lavora" (2-4 punti), "## Presidi e controlli collegati" (1-3 punti). Massimo 600 parole. Non inventare riferimenti normativi.
GAP: ${JSON.stringify({ titolo: g.titolo, descrizione: g.descr, origine: gpFonte(g.fonte)[1], riferimento: g.fonteRif, norma: g.norma, soluzioni: g.soluzioni }).replace(/</g, "\\u003c")}
${testo ? "TESTO ATTUALE DELLA PROCEDURA:\n" + testo : ""}`, { modelTier: "default" });
    gpAgg(id, { modifica: { testo: r && r.text || "", doc: d ? d.id : "", data: gpOggi() } }, true); } catch (e) { toast(gpErr(e)); }
  delete GP.busy["gp" + id]; render();
}
async function gpXlsx() {
  if (!window.XLSX) { toast("La libreria per Excel non si è caricata."); return; }
  const rows = [["Titolo", "Descrizione", "Origine", "Riferimento", "Norma", "Gravità", "Stato", "Owner", "Scadenza", "Funzioni", "Documenti", "Azioni", "Evidenza di chiusura", "Creato", "Aggiornato"],
    ...(GP.gap || []).map(g => [g.titolo, g.descr, gpFonte(g.fonte)[1], g.fonteRif, g.norma, g.gravita, (GP_STATI.find(x => x[0] === (g.stato || "aperto")) || GP_STATI[0])[1], g.owner, g.scadenza, (g.funzioni || []).join(", "),
      (g.documenti || []).map(d => (GP.bib || []).find(b => b.id === d)?.titolo).filter(Boolean).join("; ") || g.docNome || "", (g.azioni || []).map(a => `${a.t} (${a.resp || "—"}, ${a.scad || "—"}, ${a.stato})`).join(" | "), g.evidenza, g.creato, g.agg].map(x => x ?? ""))];
  const ws = XLSX.utils.aoa_to_sheet(rows); ws["!cols"] = rows[0].map((_, i) => ({ wch: [40, 60, 20, 30, 30, 10, 16, 20, 12, 30, 30, 60, 40, 12, 12][i] }));
  ws["!autofilter"] = { ref: XLSX.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: rows.length - 1, c: rows[0].length - 1 } }) };
  const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, "Registro dei gap");
  await kitSalvaFile(`Registro dei gap ${gpOggi()}.xlsx`, new Blob([XLSX.write(wb, { type: "array", bookType: "xlsx" })], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
}

/* ---------- ricerca dei nuovi gap nel sito ---------- */
async function gpConsSt(cfg) {                               // stato salvato della consulenza (spazio della banca, profilo o dispositivo)
  if (CX && CX.id === cfg.id && DX.st) return DX.st; if (CONS_ST[cfg.id]?.dx?.st) return CONS_ST[cfg.id].dx.st;
  if (S.acc && S.db) { try { const s = await S.db.doc(`banche/${S.acc.banca}/cons/${cfg.db}`).get(); if (s.exists) return s.data(); } catch (e) {} }
  if (S.db && S.uid) { try { const s = await S.db.doc(`data/users/${S.uid}/${cfg.db}`).get(); if (s.exists) return s.data(); } catch (e) {} }
  try { return JSON.parse(localStorage.getItem(cfg.ls) || "null"); } catch (e) { return null; }
}
async function gpCerca() {
  if (GP.cerca) return; GP.cerca = true; render(); const P = [];
  try {
    // presidi dei processi: test non superati o con rilievi, disegno inadeguato → modifica della procedura
    try { if (typeof prCarica === "function") prCarica(); } catch (e) {}
    await new Promise(r => setTimeout(r, 1200));
    for (const p of PR.lista || []) for (const z of p.presidi || []) {
      let stato = ""; try { stato = prStatoPz(z, p)[0]; } catch (e) {}
      const dis = String(z.disegno || "").toLowerCase();
      if (stato === "non superato" || stato === "con rilievi" || /inadeguat|parzial/.test(dis)) {
        const u = typeof prUltimo === "function" ? prUltimo(z) : null;
        P.push({ chiave: `pz|${p.id}|${z.id}`, fonte: "presidio", titolo: `Rivedere la procedura «${p.nome}» per il presidio ${z.codice || z.id}`, descr: `Presidio «${z.nome}»: ${stato === "non superato" ? "ultimo test non superato" : stato === "con rilievi" ? "ultimo test con rilievi" : "disegno " + dis}${u && u.note ? ` (${u.note})` : ""}. Va aggiornata la procedura operativa o rafforzato il controllo.`, fonteRif: `${p.nome} · ${z.codice || ""}`, gravita: stato === "non superato" ? "Alta" : "Media", owner: z.responsabile || p.owner || "" });
      }
    }
    // consulenza: autovalutazione (no / in parte), rilievi dei test, documenti da preparare
    for (const cfg of Object.values(CONS)) {
      const st = await gpConsSt(cfg); if (!st) continue;
      const val = Object.entries(st.val || {}).filter(([, x]) => x && (x.s === "no" || x.s === "parz"));
      if (val.length) { let ob = {}; try { for (const f of cfg.files) { const d = await fetch(f).then(r => r.json()); for (const a of d.adempimenti || []) ob[a.id] = a; } } catch (e) {}
        for (const [oid, x] of val) { const a = ob[oid]; if (!a) continue; P.push({ chiave: `av|${cfg.id}|${oid}`, fonte: "autoval", titolo: `${a.titolo}`, descr: `Autovalutazione ${cfg.nome}: «${x.s === "no" ? "No" : "In parte"}»${x.n ? ` – ${x.n}` : ""}. ${a.sintesi || ""}`.trim(), fonteRif: `${cfg.nome} · ${oid}`, norma: a.punti?.[0] ? `${a.punti[0].norma} ${a.punti[0].rif}` : "", gravita: x.s === "no" ? "Alta" : "Media", owner: (st.piano || {})[oid]?.resp || (a.uffici || [])[0] || "", scadenza: (st.piano || {})[oid]?.scad || "" }); } }
      for (const t of st.test || []) for (const ex of t.esec || []) (ex.rilievi || []).forEach((r, i) => { if (r.stato === "Chiuso") return; P.push({ chiave: `tr|${cfg.id}|${t.id}|${ex.id}|${i}`, fonte: "test", titolo: `Rilievo del test su «${t.nome}»: ${r.t}`, descr: `Test ${ex.tipo || ""} del ${ex.data ? fmtD(ex.data) : "—"} (${ex.esito || ""}).`, fonteRif: `${cfg.nome} · test di resilienza`, gravita: r.grav || "Media", owner: r.resp || "", scadenza: r.scad || "" }); });
      for (const t of st.ctest || []) (t.rilievi || []).forEach((r, i) => { if (r.stato === "Chiuso") return; P.push({ chiave: `tc|${cfg.id}|${t.id}|${i}`, fonte: "test", titolo: `Rilievo sul controllo «${t.controllo}»: ${r.t}`, descr: `Test dei controlli ${cfg.nome} del ${t.data ? fmtD(t.data) : "—"}, esito «${t.esito || ""}».`, fonteRif: `${cfg.nome} · test dei controlli`, gravita: r.grav || "Media", owner: r.resp || "", scadenza: r.scad || "" }); });
      if (st.per) for (const d of KIT[cfg.id] || []) { const s = (st.kit || {})[d.id]?.stato; if (s === "pronto" || s === "appr") continue; P.push({ chiave: `doc|${cfg.id}|${d.id}`, fonte: "documento", titolo: `Preparare: ${d.t}`, descr: `${d.base}. Redige: ${d.chi}; approva: ${d.appr}. Cadenza: ${d.cad}.`, fonteRif: `${cfg.nome} · modelli da compilare`, norma: d.base, gravita: d.invio && d.invio !== "—" ? "Alta" : "Media", owner: d.chi, basso: true }); }
    }
    // risk assessment: rimedi non completati
    try { const ra = await S.db.collection("ra").get(); for (const r of ra.docs) { const R = r.data(); if (R.stato === "concluso") continue; const ad = await S.db.collection("ra/" + r.id + "/adem").get();
      for (const a of ad.docs) { const A = a.data(); (A.rimedi || []).forEach((x, i) => { if (x.stato === "Completata" || !x.az) return; P.push({ chiave: `ra|${r.id}|${a.id}|${i}`, fonte: "ra", titolo: x.az, descr: `Dal risk assessment «${R.titolo}», adempimento «${A.titolo}».`, fonteRif: R.titolo, gravita: "Media", owner: x.resp || "", scadenza: x.scad || "" }); }); } } } catch (e) {}
  } catch (e) { console.warn(e); }
  const gia = new Set([...(GP.gap || []).map(g => g.chiave), ...(GP.ign || [])]);
  GP.prop = P.filter(p => !gia.has(p.chiave)); GP.cerca = false; render();
}
function gpProposteHTML() {
  if (!GP.prop) return "";
  const gia = new Set([...(GP.gap || []).map(g => g.chiave), ...(GP.ign || [])]), P = GP.prop.filter(p => !gia.has(p.chiave));
  if (!P.length) return `<div class="gp-prop"><h2 class="dx-h2">Proposte</h2><p class="sub">Nessun nuovo gap trovato: presidi, autovalutazioni, test, documenti e risk assessment sono già nel registro o in ordine.</p></div>`;
  const gruppi = GP_FONTI.map(([k, l]) => [k, l, P.filter(p => p.fonte === k)]).filter(x => x[2].length);
  return `<div class="gp-prop"><div class="gp-proph"><h2 class="dx-h2">Proposte da valutare <span>${P.length}</span></h2><button type="button" class="linkbtn" data-gpact="chiudiprop">Chiudi</button></div><p class="sub">Trovate nel sito. Aprite come gap quelle vere; «Ignora» le nasconde anche nelle ricerche successive.</p>
    ${gruppi.map(([k, l, xs]) => `<details class="gp-pg" ${xs.length <= 6 && !xs[0].basso ? "open" : ""}><summary><b>${gpE(l)}</b> <span>${xs.length}</span></summary>${xs.map(p => `<div class="gp-pi"><div><b>${gpE(p.titolo)}</b><small>${gpE(p.descr)}</small></div><div class="gp-btns"><button type="button" class="btn sm" data-gpprop="apri|${gpE(p.chiave)}">Apri come gap</button><button type="button" class="btn sm ghost" data-gpprop="ign|${gpE(p.chiave)}">Ignora</button></div></div>`).join("")}${xs.length > 1 ? `<button type="button" class="btn sm" data-gpprop="tutti|${k}">Apri tutte come gap (${xs.length})</button>` : ""}</details>`).join("")}</div>`;
}
async function gpApriProp(p) { const { basso, ...d } = p; return gpSalva("gap", gpId(), { ...d, stato: "aperto", funzioni: [], documenti: [], azioni: [], creato: gpOggi(), agg: gpOggi() }); }

document.addEventListener("input", e => {
  const t = e.target, d = t.dataset || {};
  if (t.id === "gp-q") { GP.q = t.value; const pos = t.selectionStart; render(); const n = document.getElementById("gp-q"); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (er) {} } return; }
  if (d.gpe) { const [id, k] = d.gpe.split("|"); if (t.tagName !== "SELECT" && t.type !== "date") gpAgg(id, { [k]: t.value }); return; }
  if (d.gpaz) { const [id, i, k] = d.gpaz.split("|"); const g = gpTrova(id); if (!g) return; g.azioni = g.azioni || []; g.azioni[+i] = { ...(g.azioni[+i] || {}), [k]: t.value }; if (t.tagName !== "SELECT" && t.type !== "date") gpAgg(id, { azioni: g.azioni }); return; }
});
document.addEventListener("change", e => {
  const t = e.target, d = t.dataset || {};
  if (d.gpf) { GP.f[d.gpf] = t.value; render(); return; }
  if (d.gpe && (t.tagName === "SELECT" || t.type === "date")) { const [id, k] = d.gpe.split("|"); gpAgg(id, { [k]: t.value }, true); if (k === "stato" || k === "gravita") render(); return; }
  if (d.gpaz && (t.tagName === "SELECT" || t.type === "date")) { const [id] = d.gpaz.split("|"); const g = gpTrova(id); if (g) gpAgg(id, { azioni: g.azioni }, true); return; }
  if (d.gpdocadd && t.value) { const id = d.gpdocadd, g = gpTrova(id); if (!g) return; gpAgg(id, { documenti: [...new Set([...(g.documenti || []), t.value])] }, true); render(); return; }
});
document.addEventListener("click", async e => {
  const t = e.target.closest?.("[data-gpact],[data-gpapri],[data-gpfun],[data-gpazdel],[data-gpdocdel],[data-gpprop],[data-gpfonte],[data-gpkf]"); if (!t) return; const d = t.dataset;
  if (d.gpkf != null) { const k = d.gpkf; if (k === "chiusi") { GP.f.stato = GP.f.stato === "chiuso" ? "" : "chiuso"; GP.kf = GP.f.stato ? "chiusi" : ""; } else { GP.kf = GP.kf === k ? "" : k; if (GP.f.stato === "chiuso") GP.f.stato = ""; } render(); return; }
  if (d.gpapri) { GP.apri = GP.apri === d.gpapri ? null : d.gpapri; GP.conf = null; render(); return; }
  if (d.gpfonte) { GP.f.fonte = GP.f.fonte === d.gpfonte ? "" : d.gpfonte; render(); return; }
  if (d.gpfun) { const [id, f] = d.gpfun.split("|"); const g = gpTrova(id); if (!g) return; const s = new Set(g.funzioni || []); s.has(f) ? s.delete(f) : s.add(f); gpAgg(id, { funzioni: [...s] }, true); render(); return; }
  if (d.gpazdel) { const [id, i] = d.gpazdel.split("|"); const g = gpTrova(id); if (!g) return; g.azioni.splice(+i, 1); gpAgg(id, { azioni: g.azioni }, true); render(); return; }
  if (d.gpdocdel) { const [id, x] = d.gpdocdel.split("|"); const g = gpTrova(id); if (!g) return; gpAgg(id, { documenti: (g.documenti || []).filter(y => y !== x) }, true); render(); return; }
  if (d.gpprop) { const [a, k] = d.gpprop.split("|");
    if (a === "ign") { GP.ign = [...new Set([...(GP.ign || []), k])]; S.db && S.db.doc(gpBase() + "gap_cfg/ignorati").set({ chiavi: GP.ign }).catch(() => {}); render(); return; }
    if (a === "apri") { const p = (GP.prop || []).find(x => x.chiave === k); if (p && await gpApriProp(p)) toast("Gap aperto nel registro."); return; }
    if (a === "tutti") { const xs = (GP.prop || []).filter(x => x.fonte === k && !(GP.gap || []).some(g => g.chiave === x.chiave) && !(GP.ign || []).includes(x.chiave)); let n = 0; for (const p of xs) if (await gpApriProp(p)) n++; toast(`${n} gap aperti nel registro.`); return; } }
  if (!d.gpact) return; const [a, id] = d.gpact.split("|");
  if (a === "nuovo") { GP.edit = { nuovo: true, id: "nuovo", fonte: "audit", gravita: "Media", stato: "aperto", funzioni: [], documenti: [], azioni: [] }; render(); return; }
  if (a === "annulla") { GP.edit = null; render(); return; }
  if (a === "crea") { const g = GP.edit; if (!g || !String(g.titolo || "").trim()) { toast("Scrivete almeno il titolo del gap."); return; } const { nuovo, id: _, ...dati } = g; const nid = gpId(); if (await gpSalva("gap", nid, { ...dati, chiave: "man|" + nid, creato: gpOggi(), agg: gpOggi() })) { GP.edit = null; GP.apri = nid; toast("Gap salvato."); render(); } return; }
  if (a === "cerca") { gpCerca(); return; }
  if (a === "filtri") { GP.filtri = !GP.filtri; render(); if (GP.filtri) setTimeout(() => document.getElementById("gp-q")?.focus(), 30); return; }
  if (a === "nofiltri") { GP.f = {}; GP.q = ""; GP.kf = ""; GP.filtri = false; render(); return; }
  if (a === "origini") { GP.origini = !GP.origini; render(); return; }
  if (a === "chiudiprop") { GP.prop = null; render(); return; }
  if (a === "xlsx") { gpXlsx(); return; }
  if (a === "azione") { const g = gpTrova(id); if (!g) return; g.azioni = [...(g.azioni || []), { t: "", resp: g.owner || "", scad: g.scadenza || "", stato: "Da avviare" }]; gpAgg(id, { azioni: g.azioni }, true); render(); return; }
  if (a === "soluzioni") { gpSoluzioni(id); return; }
  if (a === "modifica") { gpModifica(id); return; }
  if (a === "modword") { const g = gpTrova(id); if (!g?.modifica) return; kitSalvaFile(gpNomeFile("Proposta di modifica - " + g.titolo) + ".docx", gpDocx("Proposta di modifica della procedura", g.titolo, String(g.modifica.testo).split("\n"))); return; }
  if (a === "elimina") { if (GP.conf !== id) { GP.conf = id; render(); return; } GP.conf = null; if (await gpElimina("gap", id)) { GP.apri = null; toast("Gap eliminato."); } return; }
});

/* ===================== 3a. Biblioteca: documenti della banca ===================== */
function pgBiblio() {
  gpCarica(); const L = GP.bib;
  const head = pagehead("biblioteca", "Documenti della banca", "Policy, regolamenti, procedure, manuali e modelli in un unico posto. Il testo dei documenti caricati serve a Claude per capire dove impatta una norma e dove nascono i gap.", null);
  if (!L) return head + `</section><div class="wrap loading">Carico la biblioteca…</div>`;
  const q = (GP.bq || "").toLowerCase(), f = GP.bf, o = gpOggi();
  const V = L.filter(d => (!f.tipo || d.tipo === f.tipo) && (!f.tem || d.tematica === f.tem) && (!f.stato || (d.stato || "Vigente") === f.stato) && (!q || [d.titolo, d.tipo, d.tematica, d.ambito, d.owner, d.sintesi, d.norme, d.file].join(" ").toLowerCase().includes(q)));
  const gapPer = id => (GP.gap || []).filter(g => (g.documenti || []).includes(id) && ["aperto", "lavorazione"].includes(g.stato || "aperto")).length;
  const temi = [...new Set(L.map(d => d.tematica).filter(Boolean))].sort();
  const proc = (PR.lista || []), kit = Object.entries(KIT).flatMap(([amb, ds]) => { const st = amb === CX.id ? DX.st : CONS_ST[amb]?.dx?.st; return ds.filter(d => ["pronto", "appr"].includes(st?.kit?.[d.id]?.stato)).map(d => ({ amb, d, s: st.kit[d.id] })); });
  try { if (typeof prCarica === "function") prCarica(); } catch (e) {}
  const riga = d => { const rev = d.revisione && d.revisione < o, ng = gapPer(d.id);
    return `<div class="gp-brow"><div class="gp-bt"><b>${gpE(d.titolo)}</b><small>${[d.tipo, d.tematica && d.ambito ? d.tematica + " › " + d.ambito : d.tematica, d.owner, d.versione ? "v. " + d.versione : "", d.approvato ? "approvato il " + fmtD(d.approvato) : ""].filter(Boolean).map(gpE).join(" · ")}</small>${d.sintesi ? `<p>${gpE(d.sintesi.slice(0, 260))}${d.sintesi.length > 260 ? "…" : ""}</p>` : ""}</div>
      <div class="gp-bm">${d.file ? `<span class="chip lo" title="${gpE(d.file)}">testo caricato</span>` : `<span class="chip">senza testo</span>`}${rev ? `<span class="chip hi">revisione scaduta</span>` : d.revisione ? `<span class="chip">revisione ${fmtD(d.revisione)}</span>` : ""}${(d.stato || "Vigente") !== "Vigente" ? `<span class="chip mid">${gpE(d.stato)}</span>` : ""}${ng ? `<span class="chip hi">${ng} gap aperti</span>` : ""}
      <button type="button" class="btn sm" data-bact="mod|${gpE(d.id)}">Modifica</button></div></div>`; };
  const gruppi = GP_TIPI_DOC.map(t => [t, V.filter(d => (d.tipo || "Altro") === t)]).filter(x => x[1].length);
  return head + `<div class="pagebar"><div class="search"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="gp-bq" type="search" placeholder="Cerca un documento, un owner, una norma…" aria-label="Cerca nei documenti" value="${gpE(GP.bq)}"></div>
      <select data-gpbf="tipo" aria-label="Tipo"><option value="">Tipo: tutti</option>${GP_TIPI_DOC.map(x => `<option ${f.tipo === x ? "selected" : ""}>${x}</option>`).join("")}</select>
      <select data-gpbf="tem" aria-label="Tematica"><option value="">Tematica: tutte</option>${temi.map(x => `<option ${f.tem === x ? "selected" : ""}>${gpE(x)}</option>`).join("")}</select>
      <select data-gpbf="stato" aria-label="Stato"><option value="">Stato: tutti</option>${["Vigente", "In revisione", "Bozza", "Superato"].map(x => `<option ${f.stato === x ? "selected" : ""}>${x}</option>`).join("")}</select>
      <button type="button" class="btn primary" data-bact="nuovo">+ Aggiungi documento</button></div>
      <nav class="gp-subnav" aria-label="Biblioteca"><button type="button" aria-current="true">Documenti della banca</button><button type="button" data-door="norme">Norme</button></nav></section>
    <div class="wrap work gp-wrap">
      ${GP.bEdit ? gpBForm(GP.bEdit) : ""}
      <div class="gp-kpis">${[["documenti", L.length], ["con testo caricato", L.filter(d => d.file).length], ["con revisione scaduta", L.filter(d => d.revisione && d.revisione < o).length], ["toccati da gap aperti", L.filter(d => gapPer(d.id)).length]].map(([l, n]) => `<div class="gp-kpi"><b>${n}</b><span>${l}</span></div>`).join("")}</div>
      ${gruppi.length ? gruppi.map(([t, xs]) => `<details class="gp-bg" ${q || gruppi.length <= 3 ? "open" : ""}><summary><b>${gpE(t)}</b><span>${xs.length}</span></summary>${xs.sort((a, b) => a.titolo.localeCompare(b.titolo, "it")).map(riga).join("")}</details>`).join("")
        : `<div class="empty"><strong>${L.length ? "Nessun documento con questi filtri" : "La biblioteca è vuota"}</strong>${L.length ? "Togliete un filtro." : "Aggiungete policy, regolamenti e procedure della banca: caricando il PDF o il Word, Claude potrà usarne il testo per le analisi di impatto e le proposte di modifica."}</div>`}
      ${proc.length ? `<details class="gp-bg"><summary><b>Processi e procedure operative (dalla Libreria dei processi)</b><span>${proc.length}</span></summary>${proc.filter(p => !q || (p.nome + " " + (p.owner || "")).toLowerCase().includes(q)).map(p => `<div class="gp-brow"><div class="gp-bt"><b>${gpE(p.nome)}</b><small>${gpE([p.owner, p.versione ? "v. " + p.versione : "", p.stato].filter(Boolean).join(" · "))}</small></div><div class="gp-bm"><span class="chip">${(p.presidi || []).length} presidi</span><button type="button" class="btn sm" data-door="processi">Apri i processi</button></div></div>`).join("")}</details>` : ""}
      ${kit.length ? `<details class="gp-bg"><summary><b>Documenti compilati nella Consulenza</b><span>${kit.length}</span></summary>${kit.map(({ amb, d, s }) => `<div class="gp-brow"><div class="gp-bt"><b>${gpE(d.t)}</b><small>${gpE(CONS[amb].nome)} · ${gpE(s.campi?.owner || d.chi)}${s.campi?.ver ? " · v. " + gpE(s.campi.ver) : ""}</small></div><div class="gp-bm"><span class="chip ${s.stato === "appr" ? "lo" : ""}">${s.stato === "appr" ? "approvato" : "pronto"}</span><button type="button" class="btn sm" data-dxgo="modelli" data-dxamb="${amb}">Apri</button></div></div>`).join("")}</details>` : ""}
    </div>`;
}
function gpBForm(d) {
  const id = d.id || "nuovo", inp = (k, l, ty, ph) => `<label>${l}<input ${ty ? `type="${ty}"` : ""} data-be="${k}" value="${gpE(d[k] || "")}" ${ph ? `placeholder="${ph}"` : ""}></label>`;
  const temi = [...new Set([...FW_RA].map(k => k.split("||")[0]))].sort(), amb = [...FW_RA].filter(k => k.startsWith((d.tematica || "") + "||")).map(k => k.split("||")[1]);
  return `<div class="gp-form gp-bform"><h3>${d.id ? "Modifica documento" : "Nuovo documento"}</h3>
    <label class="full">Titolo<input data-be="titolo" value="${gpE(d.titolo || "")}" placeholder="Es. Policy di gestione dei conflitti di interesse"></label>
    <label>Tipo<select data-be="tipo">${GP_TIPI_DOC.map(x => `<option ${d.tipo === x ? "selected" : ""}>${x}</option>`).join("")}</select></label>
    <label>Tematica<select data-be="tematica"><option value="">—</option>${temi.map(x => `<option ${d.tematica === x ? "selected" : ""}>${gpE(x)}</option>`).join("")}</select></label>
    <label>Ambito<select data-be="ambito"><option value="">—</option>${amb.map(x => `<option ${d.ambito === x ? "selected" : ""}>${gpE(x)}</option>`).join("")}</select></label>
    <label>Owner<input data-be="owner" list="gp-dl-funz2" value="${gpE(d.owner || "")}"></label>
    ${inp("versione", "Versione")}${inp("approvato", "Data di approvazione", "date")}${inp("revisione", "Prossima revisione", "date")}
    <label>Stato<select data-be="stato">${["Vigente", "In revisione", "Bozza", "Superato"].map(x => `<option ${(d.stato || "Vigente") === x ? "selected" : ""}>${x}</option>`).join("")}</select></label>
    <label class="full">Norme di riferimento<input data-be="norme" value="${gpE(d.norme || "")}" placeholder="Es. d.lgs. 231/2007; Disposizioni Banca d'Italia 26/3/2019"></label>
    <label class="full">Sintesi<textarea data-be="sintesi" rows="3" placeholder="Di cosa tratta, a chi si applica. Potete farla scrivere a Claude dopo aver caricato il testo.">${gpE(d.sintesi || "")}</textarea></label>
    <div class="full gp-btns"><label class="btn gp-file">${d.file ? "Sostituisci il testo" : "Carica il documento (PDF, Word o testo)"}<input type="file" accept=".pdf,.docx,.txt,.md,.html,.htm" data-bfile="1" hidden></label>${d.file ? `<span class="sub">Testo da «${gpE(d.file)}»${d._nuovoTesto ? " (da salvare)" : ""}</span>` : `<span class="sub">Il file non viene conservato: si salva solo il testo, per le analisi.</span>`}
      ${d.file || d._nuovoTesto ? `<button type="button" class="btn sm" data-bact="sintesi" ${GP.busy.bsint ? "disabled" : ""}>${GP.busy.bsint ? "Claude sta leggendo…" : "Scrivi la sintesi con Claude"}</button>` : ""}</div>
    <div class="full gp-btns"><button type="button" class="btn primary" data-bact="salva">Salva</button><button type="button" class="btn ghost" data-bact="annulla">Annulla</button><span class="gp-sp"></span>${d.id ? `<button type="button" class="btn sm danger" data-bact="elimina">${GP.bConf ? "Conferma: elimina il documento" : "Elimina"}</button>` : ""}</div>
    <datalist id="gp-dl-funz2">${FUNZIONI.map(f => `<option value="${gpE(f)}">`).join("")}</datalist></div>`;
}
document.addEventListener("input", e => {
  const t = e.target, d = t.dataset || {};
  if (t.id === "gp-bq") { GP.bq = t.value; const pos = t.selectionStart; render(); const n = document.getElementById("gp-bq"); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (er) {} } return; }
  if (d.be && GP.bEdit) { GP.bEdit[d.be] = t.value; if (d.be === "tematica") { GP.bEdit.ambito = ""; render(); } }
});
document.addEventListener("change", async e => {
  const t = e.target, d = t.dataset || {};
  if (d.gpbf) { GP.bf[d.gpbf] = t.value; render(); return; }
  if (d.bfile && t.files?.[0] && GP.bEdit) { const f = t.files[0]; try { toast("Leggo il documento…"); const { testo } = await gpTestoFile(f); if (!testo.trim()) throw new Error("nessun testo leggibile (forse è una scansione)"); GP.bEdit._nuovoTesto = testo.slice(0, 200000); GP.bEdit.file = f.name; if (!GP.bEdit.titolo) GP.bEdit.titolo = f.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " "); render(); } catch (er) { toast("Non riesco a leggere il file: " + (er.message || er)); } }
});
document.addEventListener("click", async e => {
  const t = e.target.closest?.("[data-bact]"); if (!t) return; const [a, id] = t.dataset.bact.split("|");
  if (a === "nuovo") { GP.bEdit = { tipo: "Policy", stato: "Vigente" }; GP.bConf = false; render(); window.scrollTo(0, 0); return; }
  if (a === "mod") { const d = (GP.bib || []).find(x => x.id === id); if (d) { GP.bEdit = { ...d }; GP.bConf = false; render(); window.scrollTo(0, 0); } return; }
  if (a === "annulla") { GP.bEdit = null; render(); return; }
  if (a === "salva") { const d = GP.bEdit; if (!d || !String(d.titolo || "").trim()) { toast("Serve almeno il titolo."); return; }
    const nid = d.id || gpId(), { id: _, _nuovoTesto, ...dati } = d; dati.agg = gpOggi();
    if (await gpSalva("biblio", nid, dati)) { if (_nuovoTesto) await gpSalva("biblio_testi", nid, { testo: _nuovoTesto, file: d.file, data: gpOggi() }); GP.bEdit = null; toast("Documento salvato."); render(); } return; }
  if (a === "elimina") { if (!GP.bConf) { GP.bConf = true; render(); return; } const d = GP.bEdit; if (d?.id && await gpElimina("biblio", d.id)) { gpElimina("biblio_testi", d.id); GP.bEdit = null; GP.bConf = false; toast("Documento eliminato."); render(); } return; }
  if (a === "sintesi") { const d = GP.bEdit; if (!d) return; let testo = d._nuovoTesto || ""; if (!testo && d.id) { try { const s = await S.db.doc(gpBase() + "biblio_testi/" + d.id).get(); if (s.exists) testo = s.data().testo || ""; } catch (er) {} }
    if (!testo) { toast("Caricate prima il testo del documento."); return; } const sample = await gpSample(); if (!sample) return; GP.busy.bsint = 1; render();
    try { const r = await sample(REGOLA_DATI + `Scrivi in italiano una sintesi di 3-5 frasi del documento interno di una banca qui sotto: di cosa tratta, a chi si applica, quali processi e controlli regola, quali norme richiama. Solo testo semplice, senza elenchi né grassetti.\n\nTESTO:\n${testo.slice(0, 120000)}`, { modelTier: "default" }); if (GP.bEdit) GP.bEdit.sintesi = (r && r.text || "").trim(); } catch (er) { toast(gpErr(er)); }
    delete GP.busy.bsint; render(); return; }
});

/* ===================== 3b. Biblioteca: tutte le norme, per tematica ===================== */
const GP_FONTE_NORMA = id => { const p = String(id).split("-")[0]; return ({ UE: "Unione europea", IT: "Italia", BDI: "Banca d'Italia", CONSOB: "Consob", IVASS: "IVASS", EBA: "EBA", ESMA: "ESMA", EIOPA: "EIOPA", UIF: "UIF", MEF: "MEF", ACN: "ACN", COVIP: "COVIP", AGCM: "AGCM", GPDP: "Garante privacy", ABI: "ABI", BCE: "BCE", ECB: "BCE" })[p] || p; };
async function gpIdx() {
  if (GP.idx || GP.idxBusy) return; GP.idxBusy = true;
  try { const I = await fetch("data/indice.json").then(r => { if (!r.ok) throw new Error(); return r.json(); }); const T = {};
    for (const [id, v] of Object.entries(I)) { if (v[10]) continue; const pr = (v[4] || []).filter(x => x[2] === "P"); const usa = pr.length ? pr : (v[4] || []).slice(0, 1); if (!usa.length) { (T["Altre norme"] = T["Altre norme"] || {})["Senza ambito"] = [...((T["Altre norme"] || {})["Senza ambito"] || []), id]; continue; }
      const visti = new Set(); for (const [t, a] of usa) { const k = t + "||" + a; if (visti.has(k)) continue; visti.add(k); ((T[t] = T[t] || {})[a] = T[t][a] || []).push(id); } }
    GP.idx = { I, T }; } catch (e) { GP.idxErr = true; }
  GP.idxBusy = false; if (S.view === "norme") render();
}
function pgNorme() {
  gpIdx();
  const head = pagehead("norme", "Norme", "Tutte le norme della biblioteca, ordinate per tematica e ambito: si apre una tematica, poi l'ambito, e si vedono gli atti. Ogni norma è indicata nel suo ambito principale.", null);
  const sub = `<nav class="gp-subnav" aria-label="Biblioteca"><button type="button" data-door="biblioteca">Documenti della banca</button><button type="button" aria-current="true">Norme</button></nav>`;
  if (GP.idxErr) return head + sub + `</section><div class="wrap"><div class="empty"><strong>Elenco delle norme non disponibile</strong>Il file della biblioteca non si è caricato. Ricaricate la pagina.</div></div>`;
  if (!GP.idx) return head + sub + `</section><div class="wrap loading">Carico la biblioteca delle norme (qualche secondo)…</div>`;
  const { I, T } = GP.idx, q = (GP.nq || "").toLowerCase().trim(), f = GP.nf, fonti = [...new Set(Object.keys(I).map(GP_FONTE_NORMA))].sort();
  const ok = id => { const v = I[id]; return (!f.fonte || GP_FONTE_NORMA(id) === f.fonte) && (f.abr === "tutte" || (f.abr === "abrogate" ? v[3] : !v[3])) && (!q || (v[0] + " " + v[1] + " " + id).toLowerCase().includes(q)); };
  const tot = Object.keys(I).filter(id => !I[id][10]).length;
  const riga = id => { const v = I[id], u = /^https:\/\//.test(v[7] || "") ? v[7] : ""; return `<li class="gp-nr"><div><b>${gpE(v[0])}</b><small>${gpE(GP_FONTE_NORMA(id))} · ${gpE(v[1] || id)}${v[3] ? ` · <span class="chip mid">abrogata</span>` : ""}</small></div>${u ? `<a class="btn sm ghost" href="${linkSicuro(u)}" target="_blank" rel="noopener noreferrer">Testo ↗</a>` : ""}</li>`; };
  const tem = Object.keys(T).sort((a, b) => a === "Altre norme" ? 1 : b === "Altre norme" ? -1 : a.localeCompare(b, "it")).map(t => { const amb = Object.keys(T[t]).sort((a, b) => a.localeCompare(b, "it")).map(a => [a, T[t][a].filter(ok)]).filter(x => x[1].length); return [t, amb, amb.reduce((s, x) => s + x[1].length, 0)]; }).filter(x => x[2]);
  const nRis = tem.reduce((s, x) => s + x[2], 0);
  const PAG = 25;
  return head + `<div class="pagebar"><div class="search"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="gp-nq" type="search" placeholder="Cerca una norma: titolo, numero, CELEX…" aria-label="Cerca nelle norme" value="${gpE(GP.nq)}"></div>
      <select data-gpnf="fonte" aria-label="Fonte"><option value="">Fonte: tutte</option>${fonti.map(x => `<option ${f.fonte === x ? "selected" : ""}>${gpE(x)}</option>`).join("")}</select>
      <select data-gpnf="abr" aria-label="Stato"><option value="">In vigore</option><option value="abrogate" ${f.abr === "abrogate" ? "selected" : ""}>Abrogate</option><option value="tutte" ${f.abr === "tutte" ? "selected" : ""}>Tutte</option></select></div>${sub}</section>
    <div class="wrap work gp-wrap"><p class="sub gp-ntot">${q || f.fonte || f.abr ? `${nRis} norme trovate su ${tot}` : `${tot} norme in ${tem.length} tematiche`}${q ? " · le tematiche con risultati sono aperte" : ""}</p>
      ${tem.length ? `<div class="gp-tem">${tem.map(([t, amb, n]) => { const apT = q ? true : !!GP.nApri[t];
        return `<details class="gp-tg" ${apT ? "open" : ""} data-gpnt="${gpE(t)}"><summary><b>${gpE(t)}</b><span>${amb.length} ${amb.length === 1 ? "ambito" : "ambiti"} · ${n} norme</span></summary>
          ${apT ? amb.map(([a, ids]) => { const ka = t + "||" + a, apA = q ? ids.length <= 30 : !!GP.nApri[ka], pag = GP.nPag[ka] || PAG;
            return `<details class="gp-ag" ${apA ? "open" : ""} data-gpna="${gpE(ka)}"><summary><b>${gpE(a)}</b><span>${ids.length}</span></summary>${apA ? `<ul class="gp-nl">${ids.slice(0, pag).map(riga).join("")}</ul>${ids.length > pag ? `<button type="button" class="btn sm" data-gpnpag="${gpE(ka)}">Mostra altre ${Math.min(PAG, ids.length - pag)} (di ${ids.length - pag})</button>` : ""}` : ""}</details>`; }).join("") : ""}</details>`; }).join("")}</div>`
        : `<div class="empty"><strong>Nessuna norma trovata</strong>Provate con un'altra parola o togliete un filtro.</div>`}</div>`;
}
document.addEventListener("toggle", e => {
  const d = e.target; if (!d.matches) return;
  if (d.matches("details.gp-tg")) { const k = d.dataset.gpnt; const prima = !!GP.nApri[k]; GP.nApri[k] = d.open; if (d.open && !prima && !(GP.nq || "").trim()) render(); return; }
  if (d.matches("details.gp-ag")) { const k = d.dataset.gpna; const prima = !!GP.nApri[k]; GP.nApri[k] = d.open; if (d.open && !prima && !(GP.nq || "").trim()) render(); return; }
}, true);
document.addEventListener("input", e => { const t = e.target; if (t.id !== "gp-nq") return; GP.nq = t.value; clearTimeout(GP.nqT); GP.nqT = setTimeout(() => { const pos = t.selectionStart; render(); const n = document.getElementById("gp-nq"); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (er) {} } }, 250); });
document.addEventListener("change", e => { const d = e.target.dataset || {}; if (d.gpnf) { GP.nf[d.gpnf] = e.target.value; render(); } });
document.addEventListener("click", e => { const t = e.target.closest?.("[data-gpnpag]"); if (!t) return; const k = t.dataset.gpnpag; GP.nPag[k] = (GP.nPag[k] || 25) + 25; render(); });

/* ===================== 4. Consulenza: esecuzione dei test di resilienza e test dei controlli ===================== */
const TE_PASSI = {
  "Scansione delle vulnerabilità": ["Perimetro: indirizzi, host e applicazioni", "Scansione autenticata eseguita", "Vulnerabilità classificate per gravità (CVSS)", "Falsi positivi esclusi", "Piano di correzione con scadenze"],
  "Penetration test": ["Regole d'ingaggio approvate", "Tester indipendente (interno separato o esterno)", "Test esterno e interno", "Vulnerabilità sfruttate documentate", "Retest delle correzioni"],
  "Test basati su scenari": ["Scenario grave ma plausibile definito", "Partecipanti e ruoli (crisi, IT, business)", "Tempi di ripristino misurati rispetto a RTO e RPO", "Comunicazioni di crisi provate", "Lezioni apprese registrate"],
  "Prestazioni": ["Carico di picco atteso stimato", "Test di carico e di stress eseguiti", "Tempi di risposta entro gli SLA", "Colli di bottiglia individuati"],
  "End-to-end": ["Flusso completo dal canale al back-end", "Sistemi e fornitori coinvolti", "Esiti attesi confrontati con quelli ottenuti", "Anomalie registrate"],
  "Sicurezza delle reti": ["Segmentazione verificata", "Regole firewall riviste", "Accessi remoti verificati", "Monitoraggio del traffico attivo"],
  "Esame del codice sorgente": ["Analisi statica eseguita", "Revisione manuale delle parti critiche", "Librerie di terze parti verificate", "Vulnerabilità corrette prima del rilascio"],
  "Analisi delle carenze": ["Requisiti di riferimento scelti", "Confronto con lo stato attuale", "Carenze classificate", "Piano di rimedio"],
  "Sicurezza fisica": ["Accessi ai locali tecnici verificati", "Sistemi antincendio e alimentazione verificati", "Registro degli accessi controllato"],
  "Compatibilità": ["Versioni e configurazioni verificate", "Integrazioni con gli altri sistemi provate", "Regressioni escluse"],
  "Questionari e scansione del software": ["Questionario di sicurezza compilato", "Inventario del software verificato", "Software non autorizzato rimosso"],
  "Analisi open source": ["Fonti aperte consultate", "Informazioni esposte individuate", "Azioni per ridurre l'esposizione"]
};
const TE_ESITI = ["Superato", "Superato con rilievi", "Non superato"], TE_RST = ["Aperto", "In corso", "Chiuso"];
function testEsecBox() {
  const E = DX.tEsec; if (!E) return ""; const t = (DX.st.test || []).find(x => x.id === E.tid); if (!t) return "";
  const passi = TE_PASSI[E.tipo] || ["Perimetro definito", "Test eseguito", "Esiti documentati", "Rimedi pianificati"];
  return `<div class="te-box" id="te-box"><div class="te-h"><h3>Esegui un test · ${gpE(t.nome)}</h3><button type="button" class="linkbtn" data-teact="chiudi">Chiudi</button></div>
    <div class="te-g"><label>Tipo di test<select data-tee="tipo">${DX_TEST.map(n => `<option ${E.tipo === n ? "selected" : ""}>${n}</option>`).join("")}</select></label>
      <label>Data<input type="date" data-tee="data" value="${gpE(E.data || "")}"></label>
      <label>Chi lo esegue<select data-tee="chi">${["Funzione interna indipendente", "Fornitore esterno", "Funzione ICT (prima linea)"].map(n => `<option ${E.chi === n ? "selected" : ""}>${n}</option>`).join("")}</select></label>
      <label>Perimetro<input data-tee="perim" value="${gpE(E.perim || "")}" placeholder="Es. ambiente di produzione, app e API"></label></div>
    <div class="te-passi"><span class="gp-lab">Passi del test</span>${passi.map((p, i) => `<label class="opt"><input type="checkbox" data-tep="${i}" ${(E.passi || {})[i] ? "checked" : ""}> ${gpE(p)}</label>`).join("")}</div>
    <div class="te-g"><label>Esito<select data-tee="esito"><option value="">—</option>${TE_ESITI.map(n => `<option ${E.esito === n ? "selected" : ""}>${n}</option>`).join("")}</select></label>
      <label class="full">Evidenze (report, ticket, verbali)<input data-tee="evid" value="${gpE(E.evid || "")}" placeholder="Es. report PT 2026-11 del fornitore X"></label></div>
    <div class="te-ril"><span class="gp-lab">Rilievi</span>${(E.rilievi || []).map((r, i) => `<div class="gp-azr"><input data-ter="${i}|t" value="${gpE(r.t || "")}" placeholder="Rilievo" aria-label="Rilievo"><select data-ter="${i}|grav" aria-label="Gravità">${GP_GRAV.map(g => `<option ${r.grav === g ? "selected" : ""}>${g}</option>`).join("")}</select><input data-ter="${i}|resp" value="${gpE(r.resp || "")}" placeholder="Responsabile" aria-label="Responsabile"><input type="date" data-ter="${i}|scad" value="${gpE(r.scad || "")}" aria-label="Scadenza"><select data-ter="${i}|stato" aria-label="Stato">${TE_RST.map(s => `<option ${r.stato === s ? "selected" : ""}>${s}</option>`).join("")}</select><button type="button" class="kit-del" data-teact="rdel|${i}" aria-label="Elimina">×</button></div>`).join("")}
      <button type="button" class="btn sm" data-teact="radd">+ Rilievo</button></div>
    <div class="gp-btns"><button type="button" class="btn primary" data-teact="salva">Registra il test</button><span class="sub">I rilievi aperti finiscono tra le proposte del Registro dei gap.</span></div></div>`;
}
function testStorico(t) {
  const X = (t.esec || []).slice().sort((a, b) => String(b.data).localeCompare(String(a.data))); if (!X.length) return "";
  return `<details class="dx-det"><summary>${X.length} ${X.length === 1 ? "test registrato" : "test registrati"} · ultimo: ${gpE(X[0].esito || "—")}</summary><ul class="te-st">${X.map(x => { const ap = (x.rilievi || []).filter(r => r.stato !== "Chiuso").length; return `<li><b>${x.data ? fmtD(x.data) : "—"}</b> ${gpE(x.tipo)} · ${gpE(x.esito || "—")}${ap ? ` · <span class="chip hi">${ap} rilievi aperti</span>` : ""} <button type="button" class="linkbtn" data-teact="apri|${gpE(t.id)}|${gpE(x.id)}">apri</button></li>`; }).join("")}</ul></details>`;
}
document.addEventListener("click", e => {
  const t = e.target.closest?.("[data-teact]"); if (!t || !DX.st) return; const [a, x, y] = t.dataset.teact.split("|"), E = DX.tEsec;
  if (a === "nuovo") { DX.tEsec = { tid: x, tipo: DX_TEST[0], data: gpOggi(), chi: "Funzione interna indipendente", passi: {}, rilievi: [] }; render(); setTimeout(() => document.getElementById("te-box")?.scrollIntoView({ block: "start" }), 0); return; }
  if (a === "apri") { const tt = (DX.st.test || []).find(z => z.id === x), ex = tt && (tt.esec || []).find(z => z.id === y); if (ex) { DX.tEsec = JSON.parse(JSON.stringify({ ...ex, tid: x })); render(); setTimeout(() => document.getElementById("te-box")?.scrollIntoView({ block: "start" }), 0); } return; }
  if (a === "chiudi") { DX.tEsec = null; render(); return; }
  if (!E) return;
  if (a === "radd") { E.rilievi.push({ t: "", grav: "Media", resp: "", scad: "", stato: "Aperto" }); render(); return; }
  if (a === "rdel") { E.rilievi.splice(+x, 1); render(); return; }
  if (a === "salva") { const tt = (DX.st.test || []).find(z => z.id === E.tid); if (!tt) return; if (!E.esito) { toast("Indicate l'esito del test."); return; }
    const { tid, ...ex } = E; ex.id = ex.id || dxId(); tt.esec = (tt.esec || []).filter(z => z.id !== ex.id).concat([ex]);
    if (!tt.ultimo || (ex.data && ex.data > tt.ultimo)) tt.ultimo = ex.data; const i = DX_TEST.indexOf(ex.tipo); if (i >= 0) tt.tipi = [...new Set([...(tt.tipi || []), i])].sort((p, q) => p - q);
    DX.tEsec = null; dxSave(); toast("Test registrato."); render(); return; }
});
document.addEventListener("input", e => { const t = e.target, d = t.dataset || {}, E = DX.tEsec; if (!E) return;
  if (d.tee) { E[d.tee] = t.value; if (d.tee === "tipo") { E.passi = {}; render(); } return; }
  if (d.ter) { const [i, k] = d.ter.split("|"); E.rilievi[+i][k] = t.value; return; } });
document.addEventListener("change", e => { const t = e.target, d = t.dataset || {}, E = DX.tEsec; if (!E) return; if (d.tep != null) { (E.passi = E.passi || {})[d.tep] = t.checked; } });

/* Test dei controlli (tutti gli ambiti della consulenza) */
const CT_TIPI = [["disegno", "Test di disegno", "Il controllo, così com'è scritto, copre il rischio? Si legge la procedura e si intervista chi lo esegue."], ["walk", "Walkthrough", "Si segue un caso reale dall'inizio alla fine per vedere che il controllo esiste ed è eseguito."], ["efficacia", "Test di efficacia a campione", "Si estrae un campione del periodo e si verifica che il controllo sia stato eseguito ogni volta, con evidenza."]];
const CT_PASSI = { disegno: ["Procedura o policy di riferimento individuata", "Rischio e obbligo coperti chiari", "Responsabile, frequenza ed evidenza definiti", "Separazione dei compiti verificata"], walk: ["Caso reale scelto", "Ogni passo seguito con chi lo esegue", "Evidenza del controllo raccolta", "Scostamenti dalla procedura annotati"], efficacia: ["Popolazione del periodo definita", "Campione estratto (dimensione motivata)", "Ogni elemento verificato con l'evidenza", "Eccezioni contate e analizzate"] };
function dxControlli() {
  const st = DX.st, L = st.ctest || [], E = DX.cEsec, ob = typeof dxObb === "function" ? dxObb() : [];
  const camp = n => n <= 1 ? 1 : n <= 4 ? 2 : n <= 12 ? 3 : n <= 52 ? 10 : n <= 365 ? 25 : 40;
  const form = E ? `<div class="te-box" id="ct-box"><div class="te-h"><h3>${E.id && L.some(x => x.id === E.id) ? "Test del controllo" : "Nuovo test di un controllo"}</h3><button type="button" class="linkbtn" data-ctact="chiudi">Chiudi</button></div>
      <div class="te-g"><label class="full">Controllo testato<input data-cte="controllo" value="${gpE(E.controllo || "")}" placeholder="Es. verifica dei titolari effettivi prima dell'apertura"></label>
        <label class="full">Obbligo collegato<select data-cte="obbligo"><option value="">—</option>${ob.map(a => `<option value="${gpE(a.id)}" ${E.obbligo === a.id ? "selected" : ""}>${gpE(a.id)} · ${gpE(a.titolo.slice(0, 90))}</option>`).join("")}</select></label>
        <label>Tipo di test<select data-cte="tipo">${CT_TIPI.map(([k, l]) => `<option value="${k}" ${E.tipo === k ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        <label>Data<input type="date" data-cte="data" value="${gpE(E.data || "")}"></label><label>Chi lo esegue<input data-cte="chi" value="${gpE(E.chi || "")}" placeholder="Es. Compliance (secondo livello)"></label></div>
      <p class="sub">${gpE((CT_TIPI.find(x => x[0] === E.tipo) || CT_TIPI[0])[2])}</p>
      ${E.tipo === "efficacia" ? `<div class="te-g"><label>Frequenza del controllo (volte all'anno)<input type="number" min="1" data-cte="freq" value="${gpE(E.freq || "")}"></label><label>Campione consigliato<input disabled value="${E.freq ? camp(+E.freq) : "—"}"></label><label>Elementi verificati<input type="number" min="0" data-cte="camp" value="${gpE(E.camp || "")}"></label><label>Eccezioni trovate<input type="number" min="0" data-cte="ecc" value="${gpE(E.ecc || "")}"></label></div>` : ""}
      <div class="te-passi"><span class="gp-lab">Passi</span>${(CT_PASSI[E.tipo] || []).map((p, i) => `<label class="opt"><input type="checkbox" data-ctp="${i}" ${(E.passi || {})[i] ? "checked" : ""}> ${gpE(p)}</label>`).join("")}</div>
      <div class="te-g"><label>Esito<select data-cte="esito"><option value="">—</option>${["Efficace", "Efficace con rilievi", "Non efficace"].map(n => `<option ${E.esito === n ? "selected" : ""}>${n}</option>`).join("")}</select></label><label class="full">Evidenze<input data-cte="evid" value="${gpE(E.evid || "")}" placeholder="Es. carte di lavoro, campione, verbale"></label></div>
      <div class="te-ril"><span class="gp-lab">Rilievi</span>${(E.rilievi || []).map((r, i) => `<div class="gp-azr"><input data-ctr="${i}|t" value="${gpE(r.t || "")}" placeholder="Rilievo" aria-label="Rilievo"><select data-ctr="${i}|grav" aria-label="Gravità">${GP_GRAV.map(g => `<option ${r.grav === g ? "selected" : ""}>${g}</option>`).join("")}</select><input data-ctr="${i}|resp" value="${gpE(r.resp || "")}" placeholder="Responsabile" aria-label="Responsabile"><input type="date" data-ctr="${i}|scad" value="${gpE(r.scad || "")}" aria-label="Scadenza"><select data-ctr="${i}|stato" aria-label="Stato">${TE_RST.map(s => `<option ${r.stato === s ? "selected" : ""}>${s}</option>`).join("")}</select><button type="button" class="kit-del" data-ctact="rdel|${i}" aria-label="Elimina">×</button></div>`).join("")}<button type="button" class="btn sm" data-ctact="radd">+ Rilievo</button></div>
      <div class="gp-btns"><button type="button" class="btn primary" data-ctact="salva">Registra il test</button>${E.id && L.some(x => x.id === E.id) ? `<button type="button" class="btn sm danger" data-ctact="del">${DX.ctDel ? "Conferma: elimina" : "Elimina"}</button>` : ""}<span class="sub">I rilievi aperti finiscono tra le proposte del Registro dei gap.</span></div></div>` : "";
  const ord = L.slice().sort((a, b) => String(b.data || "").localeCompare(String(a.data || "")));
  return `<div class="dx-intro"><p>Qui si testano i controlli che presidiano gli obblighi di ${gpE(CX.nome)}: disegno (il controllo è scritto bene?), walkthrough (esiste davvero?) ed efficacia a campione (funziona sempre?). Ogni test resta registrato con esito, evidenze e rilievi.</p></div>
    <div class="gp-btns"><button type="button" class="btn primary" data-ctact="nuovo">+ Nuovo test di un controllo</button></div>${form}
    ${ord.length ? `<div class="dx-tablewrap"><table class="dx-table"><thead><tr><th>Controllo</th><th>Tipo</th><th>Data</th><th>Esito</th><th>Rilievi aperti</th><th></th></tr></thead><tbody>${ord.map(x => { const ap = (x.rilievi || []).filter(r => r.stato !== "Chiuso").length;
      return `<tr class="${x.esito === "Non efficace" ? "dx-late" : ""}"><td><b>${gpE(x.controllo)}</b>${x.obbligo ? `<div class="doram">${gpE(x.obbligo)}</div>` : ""}</td><td>${gpE((CT_TIPI.find(c => c[0] === x.tipo) || ["", "—"])[1])}</td><td>${x.data ? fmtD(x.data) : "—"}</td><td>${gpE(x.esito || "—")}</td><td>${ap ? `<span class="chip hi">${ap}</span>` : "0"}</td><td class="dx-rb"><button type="button" class="btn sm" data-ctact="apri|${gpE(x.id)}">Apri</button><button type="button" class="btn sm ghost" data-ctact="rifai|${gpE(x.id)}">Ripeti</button></td></tr>`; }).join("")}</tbody></table></div>` : `<p class="sub">Nessun test registrato.</p>`}`;
}
document.addEventListener("click", e => {
  const t = e.target.closest?.("[data-ctact]"); if (!t || !DX.st) return; const [a, x] = t.dataset.ctact.split("|"), st = DX.st; st.ctest = st.ctest || []; const E = DX.cEsec;
  if (a === "nuovo") { DX.cEsec = { tipo: "disegno", data: gpOggi(), passi: {}, rilievi: [] }; DX.ctDel = false; render(); return; }
  if (a === "apri") { const c = st.ctest.find(z => z.id === x); if (c) { DX.cEsec = JSON.parse(JSON.stringify(c)); DX.ctDel = false; render(); window.scrollTo(0, 0); } return; }
  if (a === "rifai") { const c = st.ctest.find(z => z.id === x); if (c) { DX.cEsec = { controllo: c.controllo, obbligo: c.obbligo, tipo: c.tipo, chi: c.chi, freq: c.freq, data: gpOggi(), passi: {}, rilievi: [] }; render(); window.scrollTo(0, 0); } return; }
  if (a === "chiudi") { DX.cEsec = null; render(); return; }
  if (!E) return;
  if (a === "radd") { E.rilievi.push({ t: "", grav: "Media", resp: "", scad: "", stato: "Aperto" }); render(); return; }
  if (a === "rdel") { E.rilievi.splice(+x, 1); render(); return; }
  if (a === "salva") { if (!String(E.controllo || "").trim()) { toast("Indicate il controllo testato."); return; } if (!E.esito) { toast("Indicate l'esito."); return; } E.id = E.id || dxId(); st.ctest = st.ctest.filter(z => z.id !== E.id).concat([JSON.parse(JSON.stringify(E))]); DX.cEsec = null; dxSave(); toast("Test registrato."); render(); return; }
  if (a === "del") { if (!DX.ctDel) { DX.ctDel = true; render(); return; } st.ctest = st.ctest.filter(z => z.id !== E.id); DX.cEsec = null; DX.ctDel = false; dxSave(); render(); return; }
});
document.addEventListener("input", e => { const t = e.target, d = t.dataset || {}, E = DX.cEsec; if (!E) return;
  if (d.cte) { E[d.cte] = t.value; if (d.cte === "tipo" || d.cte === "freq") { if (d.cte === "tipo") E.passi = {}; const pos = t.selectionStart; render(); if (d.cte === "freq") { const n = document.querySelector('[data-cte="freq"]'); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (er) {} } } } return; }
  if (d.ctr) { const [i, k] = d.ctr.split("|"); E.rilievi[+i][k] = t.value; } });
document.addEventListener("change", e => { const d = e.target.dataset || {}, E = DX.cEsec; if (E && d.ctp != null) (E.passi = E.passi || {})[d.ctp] = e.target.checked; });

/* Piano di adeguamento → registro dei gap */
async function gpDaPiano() {
  if (typeof dxPianoRighe !== "function") return; gpCarica(); const R = dxPianoRighe(), gia = new Set((GP.gap || []).map(g => g.chiave)); let n = 0;
  for (const { a, v, x } of R) { const ch = `av|${CX.id}|${a.id}`; if (gia.has(ch)) continue;
    if (await gpSalva("gap", gpId(), { chiave: ch, fonte: "autoval", titolo: a.titolo, descr: `Autovalutazione ${CX.nome}: «${v === "no" ? "No" : "In parte"}». ${a.sintesi || ""}`.trim(), fonteRif: `${CX.nome} · ${a.id}`, norma: a.punti?.[0] ? `${a.punti[0].norma} ${a.punti[0].rif}` : "", gravita: v === "no" ? "Alta" : "Media", owner: x.resp || (a.uffici || [])[0] || "", scadenza: x.scad || "", stato: x.stato === "fatto" ? "chiuso" : "aperto", funzioni: [], documenti: [], azioni: (a.azioni || []).slice(0, 4).map(t => ({ t, resp: x.resp || "", scad: x.scad || "", stato: "Da avviare" })), creato: gpOggi(), agg: gpOggi() })) n++; }
  toast(n ? `${n} gap portati nel registro.` : "Tutti i gap del piano sono già nel registro.");
}
document.addEventListener("click", e => { if (e.target.closest?.("[data-gpdapiano]")) gpDaPiano(); });

if (["gap", "biblioteca", "norme"].includes(S.view) || S.view === "dora") { try { render(); } catch (e) {} }


/* ===================== Alert: sezione «Analizzate», volo dell'analisi, notifica e PDF (11/12/2026) ===================== */
const GA = { root: {}, banca: {}, coda: {}, codaB: {}, sub: false };
function anaListaCarica() {
  if (GA.sub || !S.db) return; GA.sub = true;
  const on = (coll, k) => { try { S.db.collection(coll).onSnapshot(s => { GA[k] = Object.fromEntries(s.docs.map(d => [d.id, d.data()])); anaTabAgg(); if (S.view === "alert" && S.bankTab === "analizzate" && !S.openKey) render(); }, () => {}); } catch (e) {} };
  on("analisi", "root"); on("coda_analisi", "coda");
  if (S.acc) { on(`banche/${S.acc.banca}/analisi`, "banca"); on(`banche/${S.acc.banca}/coda_analisi`, "codaB"); }
}
function anaInfo(k) {                                       // {pronta, data, corso}
  const A = GP.ana[k] || {}, d = (GA.banca[k] || {}).dettaglio || (GA.root[k] || {}).dettaglio || A.dettaglio, im = (GA.banca[k] || {}).impatti || (GA.root[k] || {}).impatti || A.impatti;
  const q = GA.codaB[k] || GA.coda[k], corso = !!(GP.busy["ana" + k] || (A.avviata && !A.dettaglio) || (q && ["in coda", "in lavorazione"].includes(q.stato) && !d));
  return { pronta: !!d, impatti: !!im, data: d?.data || im?.data || "", corso, errore: q && q.stato === "errore" && (q.tentativi || 0) >= 3 ? q.messaggio || "errore" : "" };
}
function anaAnalizzate(list) { anaListaCarica(); return list.filter(v => { const i = anaInfo(v.key); return i.pronta || i.impatti || i.corso || i.errore; }); }
function anaTabHTML(list) {
  const L = anaAnalizzate(list), inCorso = L.some(v => anaInfo(v.key).corso);
  return `Analizzate${inCorso ? `<span class="gp-spin sm" aria-label="analisi in corso"></span>` : ""}<span class="n">${L.length}</span>`;
}
function anaTabAgg() {
  const b = document.querySelector('[data-btab="analizzate"]'); if (!b || typeof bankBase !== "function") return;
  try { b.innerHTML = anaTabHTML(bankBase().list); } catch (e) {}
  if (S.view === "alert" && S.bankTab === "analizzate" && S.openKey) { const f = document.getElementById("feed"); if (f) try { f.innerHTML = anaFeed(bankBase().list); } catch (e) {} }
}
function anaFeed(list) {
  const L = anaAnalizzate(list).sort((a, b) => (anaInfo(b.key).corso - anaInfo(a.key).corso) || String(anaInfo(b.key).data).localeCompare(String(anaInfo(a.key).data)));
  if (!L.length) return `<div class="empty"><strong>Nessuna notizia analizzata</strong>Aprite una notizia e premete «Analizza nel dettaglio» o «Impatti sulla banca»: l'analisi compare qui.</div>`;
  return `<div class="list">${L.map(v => { const i = anaInfo(v.key), c = v.campi || {};
    return `<article class="card v2 gp-anc" data-imp="${esc(v.importanza)}"><div class="body"><div class="vtop"><span class="meta"><span class="imp" data-i="${esc(v.importanza)}">${esc(v.importanza)}</span><span class="ente">${esc(c.Ente)}</span><span>${fmtD(c.Data)}</span></span>
      <span class="gp-anst">${i.corso ? `<span class="gp-spin sm"></span> Analisi in corso` : i.errore ? `<span class="chip hi">non riuscita</span>` : `<span class="chip lo">pronta</span>${i.data ? " · " + fmtD(i.data) : ""}${i.impatti ? " · con impatti" : ""}`}</span></div>
      <button type="button" class="main-col" data-anaopen="${esc(v.key)}"><b class="gp-ant">${esc(c["Riferimento normativo"] || "")}</b></button>
      <div class="vacts">${i.pronta || i.impatti ? `<button type="button" class="btn sm" data-anaopen="${esc(v.key)}">Vedi l'analisi</button><button type="button" class="btn sm ghost" data-anapdf="${esc(v.key)}">Scarica PDF</button>` : `<button type="button" class="btn sm ghost" data-anaopen="${esc(v.key)}">Apri</button>`}</div></div></article>`; }).join("")}</div>`;
}
function anaAggiorna() {
  const v = (S.voci || []).find(x => x.key === S.openKey), box = document.querySelector("#drawer .gp-ana");
  if (v && box) { const a = document.activeElement, dentro = a && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && box.contains(a); const tmp = document.createElement("div"); tmp.innerHTML = anaBox(v); const n = tmp.firstElementChild; if (n && !dentro) box.replaceWith(n); }
  anaTabAgg();
}
function anaVola(da) {                                      // l'analisi «vola» dal pulsante alla sezione Analizzate
  try {
    const dest = document.querySelector('[data-btab="analizzate"]'), r0 = da.getBoundingClientRect();
    const r1 = dest ? dest.getBoundingClientRect() : { left: innerWidth - 120, top: 70, width: 100, height: 30 };
    const el = document.createElement("div"); el.className = "gp-volo"; el.innerHTML = `<span class="gp-spin sm"></span> Analisi`; document.body.appendChild(el);
    const x0 = r0.left + r0.width / 2, y0 = r0.top + r0.height / 2, x1 = r1.left + r1.width / 2, y1 = r1.top + r1.height / 2;
    el.style.left = x0 + "px"; el.style.top = y0 + "px";
    const dx = x1 - x0, dy = y1 - y0, mx = dx * .5, my = dy * .5 - 120;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.remove(); dest?.classList.add("gp-pulsa"); setTimeout(() => dest?.classList.remove("gp-pulsa"), 900); return; }
    const an = el.animate([{ transform: "translate(-50%,-50%) scale(1)", opacity: 1 }, { transform: `translate(calc(-50% + ${mx}px), calc(-50% + ${my}px)) scale(.9)`, opacity: 1, offset: .55 }, { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.45)`, opacity: .2 }], { duration: 1100, easing: "cubic-bezier(.45,0,.2,1)" });
    an.onfinish = () => { el.remove(); if (dest) { dest.classList.add("gp-pulsa"); setTimeout(() => dest.classList.remove("gp-pulsa"), 900); } };
  } catch (e) {}
}
function anaPronta(v, cosa) {
  const t = String(v.campi?.["Riferimento normativo"] || "").slice(0, 70);
  toast(`${cosa === "impatti" ? "Impatti pronti" : "Analisi pronta"}: ${t}${t.length >= 70 ? "…" : ""} · la trovate in «Analizzate».`);
  anaTabAgg(); const b = document.querySelector('[data-btab="analizzate"]'); if (b) { b.classList.add("gp-pulsa"); setTimeout(() => b.classList.remove("gp-pulsa"), 1500); }
  try { if (document.hidden && "Notification" in window && window.Notification.permission === "granted") new window.Notification("Compliance dyAInamic", { body: (cosa === "impatti" ? "Impatti pronti: " : "Analisi pronta: ") + t }); } catch (e) {}
}
document.addEventListener("click", async e => {
  const t = e.target.closest?.("[data-anaopen],[data-anapdf]"); if (!t) return;
  if (t.dataset.anaopen) { const k = t.dataset.anaopen, A = anaStato(k), i = anaInfo(k); A.vista = i.pronta || i.corso ? "dettaglio" : i.impatti ? "impatti" : null; S.openKey = k; render(); return; }
  const v = (S.voci || []).find(x => x.key === t.dataset.anapdf); if (v) { await anaCarica(v); const A = anaStato(v.key); if (!A.dettaglio) A.dettaglio = (GA.banca[v.key] || GA.root[v.key] || {}).dettaglio || null; if (!A.impatti) A.impatti = (GA.banca[v.key] || GA.root[v.key] || {}).impatti || null; anaPdf(v); }
});

/* PDF con jsPDF (cdnjs): titoli, elenchi e grassetti */
let gpJsPdf = null;
function gpCaricaJsPdf() {
  if (window.jspdf) return Promise.resolve(window.jspdf);
  return gpJsPdf || (gpJsPdf = new Promise((ok, ko) => { const sc = document.createElement("script"); sc.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"; sc.onload = () => window.jspdf ? ok(window.jspdf) : ko(new Error("jsPDF")); sc.onerror = () => { gpJsPdf = null; ko(new Error("jsPDF")); }; document.head.appendChild(sc); }));
}
const gpPdfTxt = s => String(s || "").replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, "-").replace(/…/g, "...").replace(/[≥]/g, ">=").replace(/[≤]/g, "<=").replace(/[→]/g, "->").replace(/[^\x00-\xFF€•«»]/g, "");
async function anaPdf(v) {
  const A = anaStato(v.key); if (!A.dettaglio && !A.impatti) { toast("L'analisi non è ancora pronta."); return; }
  let J; try { J = await gpCaricaJsPdf(); } catch (e) { toast("Non riesco a preparare il PDF: ricaricate la pagina."); return; }
  const c = v.campi || {}, doc = new J.jsPDF({ unit: "mm", format: "a4" }), W = 210, H = 297, M = 18, LW = W - 2 * M; let y = M;
  const nuova = h => { if (y + h > H - M) { doc.addPage(); y = M; } };
  const testo = (t, o = {}) => {                             // riga con grassetti (**…**), a capo automatico, rientro per gli elenchi
    const sz = o.sz || 10.5, lh = sz * .45, x0 = M + (o.ind || 0), larg = LW - (o.ind || 0); doc.setFontSize(sz); doc.setTextColor(o.col || 20);
    const pezzi = gpPdfTxt(t).split(/(\*\*[^*]+\*\*)/).filter(Boolean).flatMap(p => { const b = /^\*\*.*\*\*$/.test(p) || o.b; return (b && /^\*\*/.test(p) ? p.slice(2, -2) : p).split(/(\s+)/).filter(w => w !== "").map(w => ({ w, b })); });
    let x = x0; nuova(lh + 1);
    if (o.punto) { doc.setFont("helvetica", "normal"); doc.text(o.punto, x0 - 4.5, y); }
    for (const { w, b } of pezzi) { doc.setFont("helvetica", b ? "bold" : "normal"); const ww = doc.getTextWidth(w);
      if (/^\s+$/.test(w)) { if (x > x0) x += ww; continue; }
      if (x + ww > x0 + larg && x > x0) { y += lh; nuova(lh); x = x0; }
      doc.text(w, x, y); x += ww; }
    y += lh + (o.dopo ?? 1.6);
  };
  testo(c["Riferimento normativo"] || "Analisi", { sz: 15, b: true, dopo: 2 });
  testo(`${c.Ente || ""} · ${c.Data ? fmtD(c.Data) : ""} · ${c.ID || ""}`, { sz: 9.5, col: 110, dopo: 4 });
  const md = righe => { for (const r of righe) { if (!String(r).trim()) { y += 1; continue; } const h = r.match(/^#{1,4}\s+(.*)/), l = r.match(/^(\s*)[-*•]\s+(.*)/), n = r.match(/^(\s*)(\d+[.)])\s+(.*)/);
    if (h) { y += 2; testo(h[1], { sz: 12.5, b: true, dopo: 1.5 }); } else if (l) testo(l[2], { ind: l[1].length >= 2 ? 11 : 6, punto: l[1].length >= 2 ? "–" : "•" }); else if (n) testo(n[3], { ind: 6, punto: n[2] }); else testo(r); } };
  if (A.dettaglio) { testo("Analisi di dettaglio", { sz: 13.5, b: true, dopo: 1 }); testo(A.dettaglio.fonte || "", { sz: 8.5, col: 120, dopo: 3 }); md(String(A.dettaglio.testo || "").split("\n")); }
  if (A.impatti) { const I = A.impatti.json || {}; y += 4; nuova(20); testo("Impatti sulla banca", { sz: 13.5, b: true, dopo: 2 });
    md([I.sintesi ? "**" + I.sintesi + "**" : "", "## Funzioni coinvolte", ...(I.funzioni || []).map(f => `- **${f.funzione}**: ${f.perche}`), "## Processi coinvolti", ...(I.processi || []).map(p => `- **${p.processo}**: ${p.impatto}`),
      "## Policy, procedure e documenti da rivedere", ...(I.documenti || []).map(d => `- **${d.documento}**${d.inBiblioteca ? "" : " (non in Biblioteca)"}: ${d.modifica}`), "## Gap e soluzioni", ...(I.gap || []).flatMap(g => [`- **${g.titolo}** (${g.gravita || "Media"}): ${g.descrizione}`, ...(g.soluzioni || []).map(x => "  - " + x)])]); }
  const np = doc.getNumberOfPages(); for (let i = 1; i <= np; i++) { doc.setPage(i); doc.setFont("helvetica", "normal"); doc.setFontSize(8); doc.setTextColor(140); doc.text(gpPdfTxt(`Compliance dyAInamic · analisi generata con Claude, da verificare · pagina ${i} di ${np}`), M, H - 9); }
  await kitSalvaFile(gpNomeFile("Analisi " + (c["Riferimento normativo"] || v.key)) + ".pdf", doc.output("blob"));
}
