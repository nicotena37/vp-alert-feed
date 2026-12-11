/* ===================== Compiti e tavoli tra funzioni (11/12/2026) =====================
   Ogni conversazione vive dentro un «tavolo» legato a una cosa concreta (un gap, una notizia, un progetto).
   Nel tavolo: chat generale e compiti per funzione, ognuno con la sua discussione. Il coordinatore (Claude) propone
   la divisione dei compiti; chi ha aperto il tavolo la conferma e può modificare i compiti; le funzioni commentano,
   aggiornano lo stato del proprio compito e possono chiedere una modifica.
   Dati: tavoli/<id>, tavoli/<id>/compiti/<cid>, tavoli/<id>/msg/<mid> (spazio della banca per i clienti, radice per il team);
   la funzione di ciascun utente in data/users/<uid>/profilo. */

const TV = { lista: null, sub: false, apri: null, subApri: null, compiti: {}, msg: {}, subC: {}, vista: "tavoli", thread: null, prop: null, busy: {}, mia: null, miaCaricata: false, filtro: "", conf: null };
const tvBase = () => S.acc ? `banche/${S.acc.banca}/` : "";
const TV_STATI = [["da fare", "Da fare"], ["in corso", "In corso"], ["bloccato", "Bloccato"], ["fatto", "Fatto"]];
const tvE = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const tvId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const tvOra = () => new Date().toISOString();
const tvQuando = iso => { if (!iso) return ""; const d = new Date(iso), o = new Date(); return d.toDateString() === o.toDateString() ? d.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" }) : d.toLocaleDateString("it-IT", { day: "numeric", month: "short" }) + " " + d.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" }); };

/* ---------- dati ---------- */
function tvCarica() {
  if (TV.sub || !S.db) return; TV.sub = true;
  try { S.db.collection(tvBase() + "tavoli").onSnapshot(s => { TV.lista = s.docs.map(d => ({ ...d.data(), id: d.id })).sort((a, b) => String(b.agg || "").localeCompare(String(a.agg || ""))); TV.lista.forEach(t => tvSubCompiti(t.id)); tvRidisegna(); }, () => { TV.lista = TV.lista || []; tvRidisegna(); }); } catch (e) { TV.lista = []; }
  setTimeout(() => { if (!TV.lista) { TV.lista = []; tvRidisegna(); } }, 10000);
  if (S.uid && !TV.miaCaricata) { TV.miaCaricata = true; S.db.doc(`data/users/${S.uid}/profilo`).get().then(s => { TV.mia = s.exists ? (s.data().funzione || null) : null; tvRidisegna(); }).catch(() => {}); }
}
function tvSubCompiti(id) {
  if (TV.subC[id]) return; TV.subC[id] = true;
  try { S.db.collection(`${tvBase()}tavoli/${id}/compiti`).onSnapshot(s => { TV.compiti[id] = s.docs.map(d => ({ ...d.data(), id: d.id })).sort((a, b) => (a.ordine || 0) - (b.ordine || 0)); tvRidisegna(); }, () => {}); } catch (e) {}
}
function tvSubMsg(id) {
  if (TV.subApri === id) return; TV.subApri = id;
  try { S.db.collection(`${tvBase()}tavoli/${id}/msg`).onSnapshot(s => { TV.msg[id] = s.docs.map(d => ({ ...d.data(), id: d.id })).sort((a, b) => String(a.quando).localeCompare(String(b.quando))); tvRidisegna(true); }, () => {}); } catch (e) {}
}
function tvRidisegna(msg) {
  if (S.view !== "compiti") { if (typeof gpRidisegna === "function" && S.view === "gap") render(); return; }
  const a = document.activeElement;
  if (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && a.closest(".tv-wrap")) {               // si sta scrivendo: si aggiornano solo le liste dei messaggi
    if (msg) document.querySelectorAll("[data-tvmsgbox]").forEach(b => { const [tid, cid] = b.dataset.tvmsgbox.split("|"); b.innerHTML = tvMsgList(tid, cid || null); b.scrollTop = b.scrollHeight; });
    return;
  }
  render();
}
async function tvScrivi(path, dati, unisci) {
  try { const ref = S.db.doc(tvBase() + path); dati = JSON.parse(JSON.stringify(dati)); if (unisci) await ref.update(dati).catch(() => ref.set(dati)); else await ref.set(dati); return true; }
  catch (e) { toast("Non riesco a salvare: " + (e && (e.message || e.code) || "permessi insufficienti")); return false; }
}
const tvMia = () => TV.mia || (S.isEditor ? "Compliance" : "");
const tvCreatore = t => !!t && (t.creatoDa === S.uid || S.isEditor);
async function tvMsg(tid, testo, extra = {}) {
  const id = tvId(); await tvScrivi(`tavoli/${tid}/msg/${id}`, { testo, uid: S.uid || "", funzione: extra.funzione || tvMia() || "—", compito: extra.compito || null, tipo: extra.tipo || "msg", quando: tvOra() });
  tvScrivi(`tavoli/${tid}`, { agg: tvOra() }, true);
}

/* ---------- apertura di un tavolo da un gap ---------- */
async function tvDaGap(g) {
  if (!g) return; tvCarica();
  if (g.tavolo) { location.hash = "compiti"; TV.apri = g.tavolo; TV.vista = "tavolo"; return; }
  const id = tvId(), funz = [...new Set([g.owner, ...(g.funzioni || [])].filter(x => FUNZIONI.includes(x)))];
  const ok = await tvScrivi(`tavoli/${id}`, { titolo: g.titolo, descr: g.descr || "", origine: { tipo: "gap", id: g.id, titolo: g.titolo }, creatoDa: S.uid || "", creatoFunz: tvMia() || "", funzioni: funz, stato: "aperto", creato: tvOra(), agg: tvOra() });
  if (!ok) return;
  if (typeof gpAgg === "function") gpAgg(g.id, { tavolo: id }, true);
  await tvMsg(id, `Tavolo aperto sul gap «${g.titolo}». Il coordinatore può proporre la divisione dei compiti tra le funzioni.`, { tipo: "sistema", funzione: "Sistema" });
  TV.apri = id; TV.vista = "tavolo"; location.hash = "compiti"; render();
}

/* ---------- pagina ---------- */
function pgCompiti() {
  tvCarica(); const L = TV.lista;
  const head = pagehead("compiti", "Compiti e tavoli tra funzioni", "Ogni lavoro tra più funzioni ha il suo tavolo: chat generale e compiti per funzione, ognuno con la sua discussione. Il coordinatore propone chi fa cosa; chi apre il tavolo conferma e può modificare i compiti.", null);
  const funz = `<div class="tv-me">${TV.mia ? `La tua funzione: <b>${tvE(TV.mia)}</b> <button type="button" class="linkbtn" data-tvact="cambiafunz">cambia</button>` : `<span>Qual è la tua funzione?</span>`}${!TV.mia || TV.cambia ? `<select data-tvfunz aria-label="La tua funzione"><option value="">Scegli…</option>${FUNZIONI.map(f => `<option ${TV.mia === f ? "selected" : ""}>${tvE(f)}</option>`).join("")}</select>` : ""}</div>`;
  if (!L) return head + `</section><div class="wrap loading">Carico i tavoli…</div>`;
  const t = TV.apri && L.find(x => x.id === TV.apri);
  const tabs = `<nav class="gp-subnav" aria-label="Compiti e tavoli"><button type="button" data-tvvista="miei" aria-current="${TV.vista === "miei"}">I miei compiti</button><button type="button" data-tvvista="tavoli" aria-current="${TV.vista === "tavoli" || TV.vista === "tavolo"}">Tavoli <span class="tv-n">${L.filter(x => x.stato !== "chiuso").length}</span></button>${t && TV.vista === "tavolo" ? `<button type="button" aria-current="true" class="tv-cur">${tvE(t.titolo.slice(0, 40))}${t.titolo.length > 40 ? "…" : ""}</button>` : ""}</nav>`;
  let corpo;
  if (TV.vista === "tavolo" && t) corpo = tvTavolo(t);
  else if (TV.vista === "miei") corpo = tvMiei();
  else corpo = tvLista(L);
  return head + funz + tabs + `</section><div class="wrap work tv-wrap">${corpo}</div>`;
}
function tvAvanz(id) { const C = TV.compiti[id] || []; return { n: C.length, f: C.filter(c => c.stato === "fatto").length, b: C.filter(c => c.stato === "bloccato").length }; }
function tvLista(L) {
  const q = (TV.filtro || "").toLowerCase(), V = L.filter(t => !q || (t.titolo + " " + (t.funzioni || []).join(" ")).toLowerCase().includes(q));
  const card = t => { const a = tvAvanz(t.id), mie = (TV.compiti[t.id] || []).filter(c => c.funzione === TV.mia && c.stato !== "fatto").length;
    return `<button type="button" class="tv-card ${t.stato === "chiuso" ? "chiuso" : ""}" data-tvapri="${tvE(t.id)}"><span class="tv-ct"><b>${tvE(t.titolo)}</b><small>${t.origine?.tipo === "gap" ? "Gap" : tvE(t.origine?.tipo || "Tavolo")} · aggiornato ${tvQuando(t.agg)}${t.stato === "chiuso" ? " · chiuso" : ""}</small></span>
      <span class="tv-chips">${(t.funzioni || []).map(f => `<span class="fchip">${tvE(f)}</span>`).join("")}</span>
      <span class="tv-prog"><span class="kit-bar"><i style="width:${a.n ? Math.round(100 * a.f / a.n) : 0}%"></i></span><small>${a.n ? `${a.f}/${a.n} compiti fatti` : "compiti da distribuire"}${a.b ? ` · <b class="tv-blk">${a.b} bloccati</b>` : ""}${mie ? ` · <b>${mie} per te</b>` : ""}</small></span></button>`; };
  return `<div class="tv-top"><div class="search"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="tv-q" type="search" placeholder="Cerca un tavolo o una funzione…" value="${tvE(TV.filtro)}" aria-label="Cerca un tavolo"></div><button type="button" class="btn primary" data-tvact="nuovo">+ Nuovo tavolo</button></div>
    ${TV.nuovo ? `<div class="gp-form tv-nf"><h3>Nuovo tavolo</h3><label class="full">Titolo<input data-tvnf="titolo" value="${tvE(TV.nuovo.titolo || "")}" placeholder="Es. Aggiornare la procedura di adeguata verifica rafforzata"></label><label class="full">Di cosa si tratta<textarea data-tvnf="descr" rows="2">${tvE(TV.nuovo.descr || "")}</textarea></label><div class="full"><span class="gp-lab">Funzioni coinvolte</span><div class="chiptog">${FUNZIONI.map(f => `<button type="button" data-tvnfun="${tvE(f)}" aria-pressed="${(TV.nuovo.funzioni || []).includes(f)}">${tvE(f)}</button>`).join("")}</div></div><div class="full gp-btns"><button type="button" class="btn primary" data-tvact="crea">Apri il tavolo</button><button type="button" class="btn ghost" data-tvact="annulla">Annulla</button></div></div>` : ""}
    ${V.length ? `<div class="tv-list">${V.filter(t => t.stato !== "chiuso").map(card).join("")}</div>${V.some(t => t.stato === "chiuso") ? `<details class="gp-bg"><summary><b>Tavoli chiusi</b><span>${V.filter(t => t.stato === "chiuso").length}</span></summary><div class="tv-list">${V.filter(t => t.stato === "chiuso").map(card).join("")}</div></details>` : ""}`
      : `<div class="empty"><strong>Nessun tavolo</strong>Aprite un tavolo da un gap («Apri tavolo tra funzioni») o con «Nuovo tavolo».</div>`}`;
}
function tvMiei() {
  if (!TV.mia) return `<div class="empty"><strong>Scegliete la vostra funzione</strong>Così qui compaiono i compiti assegnati a voi, in ordine di scadenza.</div>`;
  const R = (TV.lista || []).flatMap(t => (TV.compiti[t.id] || []).filter(c => c.funzione === TV.mia || (c.coinvolte || []).includes(TV.mia)).map(c => ({ t, c })))
    .sort((a, b) => (a.c.stato === "fatto") - (b.c.stato === "fatto") || String(a.c.scad || "9").localeCompare(String(b.c.scad || "9")));
  if (!R.length) return `<div class="empty"><strong>Nessun compito per ${tvE(TV.mia)}</strong>Quando un tavolo vi assegna un compito, lo trovate qui.</div>`;
  const o = oggiISO();
  return `<div class="tv-miei">${R.map(({ t, c }) => `<button type="button" class="tv-mc ${c.stato === "fatto" ? "fatto" : ""}" data-tvapri="${tvE(t.id)}" data-tvthread="${tvE(c.id)}"><span class="tv-st ${c.stato.replace(" ", "")}">${tvE((TV_STATI.find(s => s[0] === c.stato) || TV_STATI[0])[1])}</span><span class="tv-ct"><b>${tvE(c.titolo)}</b><small>${tvE(t.titolo)}${c.funzione !== TV.mia ? ` · coinvolti (responsabile: ${tvE(c.funzione)})` : ""}</small></span><span class="tv-sc ${c.scad && c.scad < o && c.stato !== "fatto" ? "late" : ""}">${c.scad ? fmtD(c.scad) : "senza scadenza"}</span></button>`).join("")}</div>`;
}
function tvMsgList(tid, cid) {
  const M = (TV.msg[tid] || []).filter(m => cid ? m.compito === cid : !m.compito);
  if (!M.length) return `<p class="sub tv-vuoto">${cid ? "Nessun commento su questo compito." : "Nessun messaggio. Scrivete qui per tutte le funzioni del tavolo, o chiamate @coordinatore."}</p>`;
  return M.map(m => `<div class="tv-m ${m.tipo} ${m.uid && m.uid === S.uid ? "mio" : ""}"><div class="tv-mh"><b>${tvE(m.tipo === "agente" ? "Coordinatore (Claude)" : m.funzione)}</b>${m.uid && m.uid === S.uid ? " <span>tu</span>" : ""}<small>${tvQuando(m.quando)}</small></div><div class="tv-mt">${m.tipo === "agente" && typeof gpMd === "function" ? gpMd(m.testo) : tvE(m.testo).replace(/\n/g, "<br>")}</div></div>`).join("");
}
function tvTavolo(t) {
  tvSubCompiti(t.id); tvSubMsg(t.id);
  const C = TV.compiti[t.id] || [], cre = tvCreatore(t), a = tvAvanz(t.id), o = oggiISO();
  const funzioni = [...new Set([...(t.funzioni || []), ...C.map(c => c.funzione)])];
  const gruppi = funzioni.map(f => [f, C.filter(c => c.funzione === f)]);
  const compito = c => { const aperto = TV.thread === c.id, mia = c.funzione === TV.mia, ncom = (TV.msg[t.id] || []).filter(m => m.compito === c.id).length, puoStato = cre || mia;
    return `<div class="tv-comp ${c.stato.replace(" ", "")} ${aperto ? "open" : ""}"><div class="tv-cr"><select data-tvstato="${tvE(c.id)}" ${puoStato ? "" : "disabled"} aria-label="Stato">${TV_STATI.map(([k, l]) => `<option value="${k}" ${c.stato === k ? "selected" : ""}>${l}</option>`).join("")}</select>
        <button type="button" class="tv-cb" data-tvthread="${tvE(c.id)}" aria-expanded="${aperto}"><b>${tvE(c.titolo)}</b><small>${c.scad ? `entro ${fmtD(c.scad)}${c.scad < o && c.stato !== "fatto" ? " · <span class='tv-late'>in ritardo</span>" : ""}` : "senza scadenza"}${(c.dipende || []).length ? ` · dopo: ${(c.dipende || []).map(d => tvE(C.find(x => x.id === d)?.titolo?.slice(0, 30) || "")).join(", ")}` : ""}${ncom ? ` · ${ncom} commenti` : ""}${c.richiesta?.stato === "aperta" ? ` · <span class="tv-late">richiesta di modifica</span>` : ""}</small></button></div>
      ${aperto ? `<div class="tv-cd">${cre ? `<div class="tv-edit"><label class="full">Compito<input data-tvc="${tvE(c.id)}|titolo" value="${tvE(c.titolo)}"></label><label class="full">Cosa fare<textarea data-tvc="${tvE(c.id)}|descr" rows="2">${tvE(c.descr || "")}</textarea></label><label>Funzione<select data-tvc="${tvE(c.id)}|funzione">${FUNZIONI.map(f => `<option ${c.funzione === f ? "selected" : ""}>${tvE(f)}</option>`).join("")}</select></label><label>Scadenza<input type="date" data-tvc="${tvE(c.id)}|scad" value="${tvE(c.scad || "")}"></label><label class="full">Evidenza da produrre<input data-tvc="${tvE(c.id)}|evidenza" value="${tvE(c.evidenza || "")}"></label></div>`
          : `<p>${tvE(c.descr || "")}</p>${c.evidenza ? `<p class="sub">Evidenza da produrre: ${tvE(c.evidenza)}</p>` : ""}`}
        ${c.richiesta?.stato === "aperta" ? `<div class="tv-req"><b>Richiesta di modifica da ${tvE(c.richiesta.funzione)}</b><p>${tvE(c.richiesta.testo)}</p>${cre ? `<div class="gp-btns"><button type="button" class="btn sm" data-tvreq="ok|${tvE(c.id)}">Accetta</button><button type="button" class="btn sm ghost" data-tvreq="no|${tvE(c.id)}">Rifiuta</button></div>` : `<p class="sub">In attesa di chi ha aperto il tavolo.</p>`}</div>` : ""}
        <div class="tv-msgs sm" data-tvmsgbox="${tvE(t.id)}|${tvE(c.id)}">${tvMsgList(t.id, c.id)}</div>
        <form class="tv-send" data-tvsend="${tvE(t.id)}|${tvE(c.id)}"><textarea name="t" rows="1" placeholder="Commenta questo compito…" aria-label="Commento sul compito"></textarea><button class="btn sm primary" type="submit">Invia</button></form>
        <div class="gp-btns">${!cre && mia ? `<button type="button" class="btn sm ghost" data-tvact="chiedimod|${tvE(c.id)}">Chiedi una modifica</button>` : ""}${cre ? `<button type="button" class="btn sm danger" data-tvact="delc|${tvE(c.id)}">${TV.conf === c.id ? "Conferma: elimina il compito" : "Elimina compito"}</button>` : ""}</div>
        ${TV.chiedi === c.id ? `<form class="tv-send" data-tvreqsend="${tvE(c.id)}"><textarea name="t" rows="2" placeholder="Cosa vorreste cambiare (testo, scadenza, funzione) e perché" aria-label="Richiesta di modifica"></textarea><button class="btn sm" type="submit">Invia la richiesta</button></form>` : ""}</div>` : ""}</div>`; };
  const prop = TV.prop && TV.prop.tid === t.id ? TV.prop : null;
  return `<div class="tv-head"><div><h2>${tvE(t.titolo)}</h2><p class="sub">${t.origine?.tipo === "gap" ? `Dal gap <button type="button" class="linkbtn" data-door="gap">${tvE(t.origine.titolo)}</button> · ` : ""}aperto da ${tvE(t.creatoFunz || "—")} · ${a.f}/${a.n} compiti fatti${t.stato === "chiuso" ? " · tavolo chiuso" : ""}</p>${t.descr ? `<p class="tv-descr">${tvE(t.descr)}</p>` : ""}</div>
      <div class="gp-btns">${cre ? `<button type="button" class="btn primary" data-tvact="coord|${tvE(t.id)}" ${TV.busy.coord ? "disabled" : ""}>${TV.busy.coord ? "Il coordinatore sta lavorando…" : C.length ? "Il coordinatore ridistribuisce" : "Il coordinatore distribuisce i compiti"}</button><button type="button" class="btn" data-tvact="addc|${tvE(t.id)}">+ Compito</button>` : ""}<button type="button" class="btn ghost" data-tvact="riep|${tvE(t.id)}" ${TV.busy.riep ? "disabled" : ""}>${TV.busy.riep ? "Riassumo…" : "Riepilogo e prossimi passi"}</button>${cre ? `<button type="button" class="btn ghost" data-tvact="chiudi|${tvE(t.id)}">${t.stato === "chiuso" ? "Riapri il tavolo" : a.n && a.f === a.n ? "Chiudi il tavolo (tutto fatto)" : "Chiudi il tavolo"}</button>` : ""}</div></div>
    ${prop ? `<div class="tv-prop"><h3>Proposta del coordinatore</h3>${prop.sintesi ? `<p>${tvE(prop.sintesi)}</p>` : ""}${prop.compiti.map((c, i) => `<label class="tv-pi"><input type="checkbox" data-tvprop="${i}" ${c.ok !== false ? "checked" : ""}><span><b>${tvE(c.funzione)}</b> · ${tvE(c.titolo)}<small>${tvE(c.descr || "")}${c.giorni ? ` · entro ${c.giorni} giorni` : ""}${c.evidenza ? ` · evidenza: ${tvE(c.evidenza)}` : ""}${(c.dipende || []).length ? ` · dopo il compito ${(c.dipende || []).map(d => d + 1).join(", ")}` : ""}${(c.coinvolte || []).length ? ` · coinvolte: ${(c.coinvolte || []).map(tvE).join(", ")}` : ""}</small></span></label>`).join("")}
      <div class="gp-btns"><button type="button" class="btn primary" data-tvact="propok|${tvE(t.id)}">Crea i compiti scelti</button><button type="button" class="btn ghost" data-tvact="propno">Scarta</button></div></div>` : ""}
    <div class="tv-grid"><section class="tv-col" aria-label="Compiti per funzione"><h3>Compiti per funzione</h3>${gruppi.length ? gruppi.map(([f, xs]) => `<div class="tv-g"><div class="tv-gh"><b>${tvE(f)}</b><small>${xs.filter(c => c.stato === "fatto").length}/${xs.length}</small>${f === TV.mia ? `<span class="chip lo">la tua funzione</span>` : ""}</div>${xs.map(compito).join("") || `<p class="sub">Nessun compito.</p>`}</div>`).join("") : `<p class="sub">Nessuna funzione ancora: chiedete al coordinatore di distribuire i compiti.</p>`}</section>
      <section class="tv-col tv-chat" aria-label="Chat generale"><h3>Chat generale</h3><div class="tv-msgs" data-tvmsgbox="${tvE(t.id)}|">${tvMsgList(t.id, null)}</div>
        <form class="tv-send" data-tvsend="${tvE(t.id)}|"><textarea name="t" rows="2" placeholder="Scrivete a tutte le funzioni del tavolo… (@coordinatore per chiedere a Claude)" aria-label="Messaggio"></textarea><button class="btn primary" type="submit" ${TV.busy.chat ? "disabled" : ""}>${TV.busy.chat ? "…" : "Invia"}</button></form></section></div>`;
}

/* ---------- coordinatore (Claude) ---------- */
async function tvContesto(t) {
  const ctx = { titolo: t.titolo, descrizione: t.descr || "", funzioni: t.funzioni || [] };
  if (t.origine?.tipo === "gap" && typeof GP !== "undefined") { const g = (GP.gap || []).find(x => x.id === t.origine.id);
    if (g) { ctx.gap = { titolo: g.titolo, descrizione: g.descr, origine: g.fonte, riferimento: g.fonteRif, norma: g.norma, gravita: g.gravita, scadenza: g.scadenza, soluzioni: g.soluzioni, azioni: (g.azioni || []).map(x => x.t) };
      const docs = (g.documenti || []).map(d => (GP.bib || []).find(b => b.id === d)).filter(Boolean); ctx.documenti = [];
      for (const d of docs.slice(0, 3)) { let estratto = ""; try { const s = await S.db.doc(tvBase() + "biblio_testi/" + d.id).get(); if (s.exists) estratto = String(s.data().testo || "").slice(0, 5000); } catch (e) {} ctx.documenti.push({ titolo: d.titolo, tipo: d.tipo, owner: d.owner, sintesi: d.sintesi, estratto }); } } }
  return ctx;
}
async function tvCoordina(t) {
  const sample = window.claude && await window.claude.use("sample"); if (!sample) { toast("Claude non è disponibile in questa vista."); return; }
  TV.busy.coord = 1; render();
  try {
    const ctx = await tvContesto(t), gia = (TV.compiti[t.id] || []).map(c => ({ funzione: c.funzione, titolo: c.titolo, stato: c.stato }));
    const j = await sample.json(REGOLA_DATI + `Sei il coordinatore dei lavori tra le funzioni di una banca italiana. Dividi il lavoro necessario a chiudere il tema qui sotto in compiti chiari, uno o più per funzione.
Rispondi SOLO con JSON: {"sintesi":"una frase su come è diviso il lavoro","compiti":[{"funzione":"una tra quelle dell'elenco","titolo":"verbo + oggetto, max 80 caratteri","descr":"cosa fare in concreto, 1-2 frasi","giorni":numero di giorni per completarlo,"dipende":[indici dei compiti che devono finire prima],"evidenza":"documento o registrazione da produrre","coinvolte":["altre funzioni da sentire"]}]}
Regole: 3-8 compiti; il responsabile è sempre una sola funzione; metti per primi i compiti che sbloccano gli altri; includi la Compliance per la verifica finale se il tema è normativo; non duplicare compiti già esistenti.
FUNZIONI: ${FUNZIONI.join(", ")}
COMPITI GIÀ ESISTENTI: ${JSON.stringify(gia)}
TEMA (JSON): ${JSON.stringify(ctx).replace(/</g, "\\u003c")}`, { modelTier: "default" });
    const L = Array.isArray(j?.compiti) ? j.compiti.filter(c => c && c.titolo && FUNZIONI.includes(c.funzione)) : [];
    if (!L.length) throw new Error("vuoto"); TV.prop = { tid: t.id, sintesi: j.sintesi || "", compiti: L };
  } catch (e) { toast(e && e.code === "not_granted" ? "Non avete autorizzato la pagina a usare Claude." : "Il coordinatore non è riuscito a proporre i compiti. Riprovate."); }
  delete TV.busy.coord; render();
}
async function tvPropOk(t) {
  const P = TV.prop; if (!P) return; const scelti = P.compiti.map((c, i) => ({ c, i })).filter(x => x.c.ok !== false), base = (TV.compiti[t.id] || []).length, ids = {};
  scelti.forEach(({ i }) => ids[i] = tvId());
  for (const [k, { c, i }] of scelti.entries()) {
    const scad = c.giorni ? addDays(oggiISO(), Math.max(1, +c.giorni || 15)) : "";
    await tvScrivi(`tavoli/${t.id}/compiti/${ids[i]}`, { funzione: c.funzione, titolo: c.titolo, descr: c.descr || "", scad, stato: "da fare", ordine: base + k, dipende: (c.dipende || []).map(d => ids[d]).filter(Boolean), evidenza: c.evidenza || "", coinvolte: (c.coinvolte || []).filter(f => FUNZIONI.includes(f)), creato: tvOra() });
  }
  const funz = [...new Set([...(t.funzioni || []), ...scelti.map(x => x.c.funzione)])];
  await tvScrivi(`tavoli/${t.id}`, { funzioni: funz, agg: tvOra() }, true);
  await tvMsg(t.id, `Il coordinatore ha distribuito ${scelti.length} compiti: ${[...new Set(scelti.map(x => x.c.funzione))].join(", ")}. Ogni funzione trova i suoi in «I miei compiti».`, { tipo: "sistema", funzione: "Sistema" });
  TV.prop = null; render();
}
async function tvChiediAgente(t, domanda, riepilogo) {
  const sample = window.claude && await window.claude.use("sample"); if (!sample) { toast("Claude non è disponibile in questa vista."); return; }
  TV.busy[riepilogo ? "riep" : "chat"] = 1; render();
  try {
    const ctx = await tvContesto(t), C = (TV.compiti[t.id] || []).map(c => ({ funzione: c.funzione, titolo: c.titolo, stato: c.stato, scadenza: c.scad, richiesta: c.richiesta?.stato === "aperta" ? c.richiesta.testo : undefined }));
    const M = (TV.msg[t.id] || []).slice(-40).map(m => ({ da: m.tipo === "agente" ? "coordinatore" : m.funzione, compito: m.compito ? (TV.compiti[t.id] || []).find(c => c.id === m.compito)?.titolo : undefined, testo: String(m.testo).slice(0, 600) }));
    const r = await sample(REGOLA_DATI + `Sei il coordinatore dei lavori tra funzioni di una banca. ${riepilogo ? "Fai il punto della situazione del tavolo: cosa è fatto, cosa è in ritardo o bloccato e perché, prossimi passi per funzione." : "Rispondi alla domanda posta nella chat del tavolo."}
Formato: frasi brevi, elenchi con "- ", le cose importanti in **grassetto**; massimo 200 parole. Basati solo sui dati forniti.
TEMA: ${JSON.stringify(ctx).replace(/</g, "\\u003c")}
COMPITI: ${JSON.stringify(C).replace(/</g, "\\u003c")}
ULTIMI MESSAGGI: ${JSON.stringify(M).replace(/</g, "\\u003c")}
${riepilogo ? "" : "DOMANDA: " + domanda}`, { modelTier: "default" });
    await tvMsg(t.id, (r && r.text || "").trim() || "Non ho una risposta.", { tipo: "agente", funzione: "Coordinatore" });
  } catch (e) { toast("Il coordinatore non ha risposto. Riprovate."); }
  delete TV.busy.chat; delete TV.busy.riep; render();
}

/* ---------- eventi ---------- */
document.addEventListener("click", async e => {
  const el = e.target.closest?.("[data-tvact],[data-tvapri],[data-tvvista],[data-tvthread],[data-tvnfun],[data-tvreq],[data-gptavolo]"); if (!el) return; const d = el.dataset;
  if (d.gptavolo) { const g = (GP.gap || []).find(x => x.id === d.gptavolo); tvDaGap(g); return; }
  if (d.tvvista) { TV.vista = d.tvvista; if (d.tvvista !== "tavolo") TV.thread = null; render(); return; }
  if (d.tvapri && !e.target.closest(".tv-comp")) { TV.apri = d.tvapri; TV.vista = "tavolo"; TV.thread = d.tvthread || null; if (location.hash !== "#compiti") location.hash = "compiti"; else render(); window.scrollTo(0, 0); return; }
  if (d.tvthread) { TV.thread = TV.thread === d.tvthread ? null : d.tvthread; TV.chiedi = null; TV.conf = null; render(); return; }
  if (d.tvnfun) { const s = new Set(TV.nuovo.funzioni || []); s.has(d.tvnfun) ? s.delete(d.tvnfun) : s.add(d.tvnfun); TV.nuovo.funzioni = [...s]; render(); return; }
  if (d.tvreq) { const [a, cid] = d.tvreq.split("|"), t = TV.lista.find(x => x.id === TV.apri), c = (TV.compiti[TV.apri] || []).find(x => x.id === cid); if (!t || !c) return;
    await tvScrivi(`tavoli/${t.id}/compiti/${cid}`, { richiesta: { ...c.richiesta, stato: a === "ok" ? "accettata" : "rifiutata", decisa: tvOra() } }, true);
    tvMsg(t.id, `Richiesta di modifica di ${c.richiesta.funzione} ${a === "ok" ? "accettata: il compito va aggiornato" : "rifiutata"}.`, { tipo: "sistema", funzione: "Sistema", compito: cid }); return; }
  if (!d.tvact) return; const [a, x] = d.tvact.split("|"), LL = TV.lista || [], t = LL.find(y => y.id === (x && LL.some(z => z.id === x) ? x : TV.apri));
  if (a === "cambiafunz") { TV.cambia = true; render(); return; }
  if (a === "nuovo") { TV.nuovo = { funzioni: TV.mia ? [TV.mia] : [] }; render(); return; }
  if (a === "annulla") { TV.nuovo = null; render(); return; }
  if (a === "crea") { const n = TV.nuovo; if (!n || !String(n.titolo || "").trim()) { toast("Scrivete il titolo del tavolo."); return; } const id = tvId();
    if (await tvScrivi(`tavoli/${id}`, { titolo: n.titolo, descr: n.descr || "", origine: { tipo: "progetto" }, creatoDa: S.uid || "", creatoFunz: tvMia(), funzioni: n.funzioni || [], stato: "aperto", creato: tvOra(), agg: tvOra() })) { TV.nuovo = null; TV.apri = id; TV.vista = "tavolo"; tvMsg(id, "Tavolo aperto.", { tipo: "sistema", funzione: "Sistema" }); render(); } return; }
  if (!t) return;
  if (a === "coord") { tvCoordina(t); return; }
  if (a === "propok") { tvPropOk(t); return; }
  if (a === "propno") { TV.prop = null; render(); return; }
  if (a === "riep") { tvChiediAgente(t, "", true); return; }
  if (a === "addc") { const id = tvId(); if (await tvScrivi(`tavoli/${t.id}/compiti/${id}`, { funzione: TV.mia || (t.funzioni || [])[0] || FUNZIONI[0], titolo: "Nuovo compito", descr: "", scad: "", stato: "da fare", ordine: (TV.compiti[t.id] || []).length, dipende: [], evidenza: "", coinvolte: [], creato: tvOra() })) { TV.thread = id; render(); } return; }
  if (a === "delc") { if (TV.conf !== x) { TV.conf = x; render(); return; } TV.conf = null; try { await S.db.doc(`${tvBase()}tavoli/${t.id}/compiti/${x}`).delete(); TV.thread = null; } catch (er) { toast("Non riesco a eliminare il compito."); } return; }
  if (a === "chiedimod") { TV.chiedi = TV.chiedi === x ? null : x; render(); return; }
  if (a === "chiudi") { const chiudo = t.stato !== "chiuso"; await tvScrivi(`tavoli/${t.id}`, { stato: chiudo ? "chiuso" : "aperto", agg: tvOra() }, true); tvMsg(t.id, chiudo ? "Tavolo chiuso." : "Tavolo riaperto.", { tipo: "sistema", funzione: "Sistema" });
    if (chiudo && t.origine?.tipo === "gap" && typeof gpAgg === "function") { const a2 = tvAvanz(t.id); if (a2.n && a2.f === a2.n) toast("Tutti i compiti sono fatti: potete chiudere anche il gap nel Registro dei gap."); } return; }
});
document.addEventListener("submit", async e => {
  const f = e.target; if (!f.dataset) return;
  if (f.dataset.tvsend) { e.preventDefault(); const [tid, cid] = f.dataset.tvsend.split("|"), ta = f.querySelector("textarea"), txt = ta.value.trim(); if (!txt) return; if (!TV.mia && !S.isEditor) { toast("Scegliete prima la vostra funzione, in alto."); return; }
    ta.value = ""; await tvMsg(tid, txt, { compito: cid || null }); const t = TV.lista.find(x => x.id === tid);
    if (/@coordinatore/i.test(txt) && t) tvChiediAgente(t, txt.replace(/@coordinatore/ig, "").trim(), false); return; }
  if (f.dataset.tvreqsend) { e.preventDefault(); const cid = f.dataset.tvreqsend, txt = f.querySelector("textarea").value.trim(); if (!txt) return;
    await tvScrivi(`tavoli/${TV.apri}/compiti/${cid}`, { richiesta: { testo: txt, funzione: tvMia(), uid: S.uid || "", stato: "aperta", quando: tvOra() } }, true);
    tvMsg(TV.apri, `Richiesta di modifica: ${txt}`, { compito: cid }); TV.chiedi = null; render(); return; }
});
document.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey && e.target.matches?.(".tv-send textarea")) { e.preventDefault(); e.target.form?.requestSubmit(); } });
let tvTmr = {};
document.addEventListener("input", e => {
  const t = e.target, d = t.dataset || {};
  if (t.id === "tv-q") { TV.filtro = t.value; const pos = t.selectionStart; render(); const n = document.getElementById("tv-q"); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (er) {} } return; }
  if (d.tvnf && TV.nuovo) { TV.nuovo[d.tvnf] = t.value; return; }
  if (d.tvc && t.tagName !== "SELECT" && t.type !== "date") { const [cid, k] = d.tvc.split("|"); clearTimeout(tvTmr[cid + k]); tvTmr[cid + k] = setTimeout(() => tvScrivi(`tavoli/${TV.apri}/compiti/${cid}`, { [k]: t.value }, true), 700); }
});
document.addEventListener("change", async e => {
  const t = e.target, d = t.dataset || {};
  if (d.tvfunz != null) { TV.mia = t.value || null; TV.cambia = false; if (S.uid) { try { await S.db.doc(`data/users/${S.uid}/profilo`).set({ funzione: TV.mia }); } catch (er) {} } render(); return; }
  if (d.tvprop != null && TV.prop) { TV.prop.compiti[+d.tvprop].ok = t.checked; return; }
  if (d.tvstato) { const c = (TV.compiti[TV.apri] || []).find(x => x.id === d.tvstato); if (!c) return; await tvScrivi(`tavoli/${TV.apri}/compiti/${d.tvstato}`, { stato: t.value, agg: tvOra() }, true);
    tvMsg(TV.apri, `${c.funzione}: «${c.titolo}» → ${(TV_STATI.find(s => s[0] === t.value) || [])[1]}.`, { tipo: "sistema", funzione: "Sistema", compito: d.tvstato }); return; }
  if (d.tvc && (t.tagName === "SELECT" || t.type === "date")) { const [cid, k] = d.tvc.split("|"); await tvScrivi(`tavoli/${TV.apri}/compiti/${cid}`, { [k]: t.value }, true); return; }
});
if (S.view === "compiti") { try { render(); } catch (e) {} }
