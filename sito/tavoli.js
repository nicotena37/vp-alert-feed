/* ===================== Compiti e tavoli tra funzioni (11/12/2026) =====================
   Ogni conversazione vive dentro un «tavolo» legato a una cosa concreta (un gap, un risk assessment, una sezione come DORA).
   Nel tavolo: compiti per funzione, ognuno con la sua discussione, e la chat generale (a tutto schermo) dove si
   trascinano compiti, righe e celle di tabella o testo per commentarli e si taggano funzioni e persone con @.
   Il coordinatore (Claude) propone la divisione dei compiti; la proposta si corregge a mano prima di crearli.
   Un tavolo è collegato ad «aree» (tema:dora, ra:<id>, gap:<id>…): si apre da Compiti e tavoli e da ogni area collegata,
   in un pannello sopra la pagina.
   Dati: tavoli/<id>, tavoli/<id>/compiti/<cid>, tavoli/<id>/msg/<mid> (spazio della banca per i clienti, radice per il team);
   funzione e nome di ciascun utente in data/users/<uid>/profilo. */

const TV = { lista: null, sub: false, apri: null, subApri: null, compiti: {}, msg: {}, subC: {}, vista: "tavoli", thread: null, prop: null, busy: {}, mia: null, nome: "", miaCaricata: false, filtro: "", conf: null,
  ov: null, chatFs: null, cit: {}, bozza: {}, box: {}, el: {}, aNuovo: null, tedit: null, propEdit: null, mpop: null };
const tvBase = () => S.acc ? `banche/${S.acc.banca}/` : "";
const TV_STATI = [["da fare", "Da fare"], ["in corso", "In corso"], ["bloccato", "Bloccato"], ["fatto", "Fatto"]];
const tvE = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const tvId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const tvOra = () => new Date().toISOString();
const tvQuando = iso => { if (!iso) return ""; const d = new Date(iso), o = new Date(); return d.toDateString() === o.toDateString() ? d.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" }) : d.toLocaleDateString("it-IT", { day: "numeric", month: "short" }) + " " + d.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" }); };
const tvLS = { g(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, s(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

/* ---------- aree collegate ---------- */
const TV_TEMI = [["dora", /\bDORA\b|2022\/2554|resilienza operativa digitale/i], ["nis2", /\bNIS ?2\b|138\/2024|2022\/2555|cibersicurezza|cybersicurezza/i], ["m231", /231\/2001|modello 231|responsabilità amministrativa degli enti/i], ["aml", /antiriciclaggio|231\/2007|\bAML\b|riciclaggio|adeguata verifica|\bPEP\b|persone politicamente esposte|titolare effettivo|operazioni sospette/i]];
const tvTemaNome = k => (typeof CONS !== "undefined" && CONS[k] && CONS[k].nome) || k.toUpperCase();
const tvTemiDa = (...txt) => { const s = txt.flat().filter(Boolean).join(" "); return TV_TEMI.filter(([, re]) => re.test(s)).map(([k]) => k); };
function tvAree(t) {
  const A = new Set(t.aree || []), o = t.origine || {};
  if (o.tipo === "gap" && o.id) { A.add("gap:" + o.id);
    const g = typeof GP !== "undefined" && (GP.gap || []).find(x => x.id === o.id), ch = (g && g.chiave) || "";
    const r = ch.match(/^ra\|([^|]+)\|/); if (r) A.add("ra:" + r[1]);
    if (!t.aree) { const m = ch.match(/^(?:av|tr|tc|doc)\|([a-z0-9]+)\|/); if (m) A.add("tema:" + m[1]); if (g) tvTemiDa(g.ambito, g.norma, g.fonteRif, g.titolo).forEach(k => A.add("tema:" + k)); } }
  if (o.tipo === "ra" && o.id) A.add("ra:" + o.id);
  if (!t.aree) { if (o.tema) A.add("tema:" + o.tema); tvTemiDa(t.titolo, t.descr, o.titolo, o.ambiti).forEach(k => A.add("tema:" + k)); }   // tavoli senza collegamenti salvati
  return [...A];
}
function tvAreaNome(k, t) {
  const [tipo, id] = [k.slice(0, k.indexOf(":")), k.slice(k.indexOf(":") + 1)], o = (t && t.origine) || {};
  if (tipo === "tema") return tvTemaNome(id);
  if (tipo === "ra") return o.tipo === "ra" && o.id === id && o.titolo ? `Risk assessment «${o.titolo}»` : "Risk assessment";
  if (tipo === "gap") return o.tipo === "gap" && o.id === id && o.titolo ? `Gap «${o.titolo.length > 50 ? o.titolo.slice(0, 50) + "…" : o.titolo}»` : "Gap";
  return k;
}
function tvVai(k) {
  const tipo = k.slice(0, k.indexOf(":")), id = k.slice(k.indexOf(":") + 1);
  TV.ov = null; TV.chatFs = null; tvOvRender();
  location.hash = tipo === "tema" ? id : tipo === "ra" ? "ra" : tipo === "gap" ? "gap" : "compiti";
}

/* ---------- dati ---------- */
function tvCarica() {
  if (TV.sub || !S.db) return; TV.sub = true;
  try { S.db.collection(tvBase() + "tavoli").onSnapshot(s => { TV.lista = s.docs.map(d => ({ ...d.data(), id: d.id })).sort((a, b) => String(b.agg || "").localeCompare(String(a.agg || ""))); TV.lista.forEach(t => tvSubCompiti(t.id)); tvAvvisaMenzioni(); tvRidisegna(); }, () => { TV.lista = TV.lista || []; tvRidisegna(); }); } catch (e) { TV.lista = []; }
  setTimeout(() => { if (!TV.lista) { TV.lista = []; tvRidisegna(); } }, 10000);
  if (S.uid && !TV.miaCaricata) { TV.miaCaricata = true; S.db.doc(`data/users/${S.uid}/profilo`).get().then(s => { const p = s.exists ? s.data() : {}; TV.mia = p.funzione || null; TV.nome = p.nome || ""; tvRidisegna(); }).catch(() => {}); }
}
function tvSubCompiti(id) {
  if (TV.subC[id]) return; TV.subC[id] = true;
  try { S.db.collection(`${tvBase()}tavoli/${id}/compiti`).onSnapshot(s => { TV.compiti[id] = s.docs.map(d => ({ ...d.data(), id: d.id })).sort((a, b) => (a.ordine || 0) - (b.ordine || 0)); tvRidisegna(); }, () => {}); } catch (e) {}
}
function tvSubMsg(id) {
  if (TV.subApri === id) return; TV.subApri = id;
  try { S.db.collection(`${tvBase()}tavoli/${id}/msg`).onSnapshot(s => { TV.msg[id] = s.docs.map(d => ({ ...d.data(), id: d.id })).sort((a, b) => String(a.quando).localeCompare(String(b.quando))); tvRidisegna(true); }, () => {}); } catch (e) {}
}
function tvMsgBoxAgg() { document.querySelectorAll("[data-tvmsgbox]").forEach(b => { const [tid, cid] = b.dataset.tvmsgbox.split("|"); const giu = b.scrollHeight - b.scrollTop - b.clientHeight < 80; b.innerHTML = tvMsgList(tid, cid || null, b.classList.contains("big")); if (giu) b.scrollTop = b.scrollHeight; }); }
function tvRidisegna(msg) {
  tvAreeAgg();
  if (TV.ov || TV.chatFs) {
    const ov = document.getElementById("tv-ov"), a = document.activeElement;
    if (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && ov && ov.contains(a)) { if (msg) tvMsgBoxAgg(); return; }
    tvOvRender(); return;
  }
  if (S.view !== "compiti" && S.view !== "lavoro") { if (typeof gpRidisegna === "function" && S.view === "gap") render(); return; }
  const a = document.activeElement;
  if (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && a.closest(".tv-wrap")) { if (msg) tvMsgBoxAgg(); return; }   // si sta scrivendo: si aggiornano solo i messaggi
  render();
}
const tvR = () => { if (TV.ov || TV.chatFs) tvOvRender(); else if (S.view === "compiti" || S.view === "lavoro") render(); else tvAreeAgg(); };
async function tvScrivi(path, dati, unisci) {
  try { const ref = S.db.doc(tvBase() + path); dati = JSON.parse(JSON.stringify(dati)); if (unisci) await ref.update(dati).catch(() => ref.set(dati)); else await ref.set(dati); return true; }
  catch (e) { toast("Non riesco a salvare: " + (e && (e.message || e.code) || "permessi insufficienti")); return false; }
}
const tvMia = () => TV.mia || (S.isEditor ? "Compliance" : "");
const tvCreatore = t => !!t && (t.creatoDa === S.uid || S.isEditor);
async function tvMsg(tid, testo, extra = {}) {
  const id = tvId(), uman = !extra.tipo || extra.tipo === "msg";
  await tvScrivi(`tavoli/${tid}/msg/${id}`, { testo, uid: S.uid || "", funzione: extra.funzione || tvMia() || "—", nome: uman ? TV.nome || "" : "", compito: extra.compito || null, tipo: extra.tipo || "msg", rif: extra.rif || [], menzioni: extra.menzioni || [], quando: tvOra() });
  const t = (TV.lista || []).find(x => x.id === tid), agg = { agg: tvOra() };
  if (uman && S.uid && t) agg.partecipanti = { ...(t.partecipanti || {}), [S.uid]: { nome: TV.nome || "", funzione: tvMia() || "" } };
  if ((extra.menzioni || []).length && t) agg.menz = [...(t.menz || []), ...extra.menzioni.filter(m => m.k !== "c").map(m => ({ k: m.k, v: m.v, da: (TV.nome ? TV.nome + " · " : "") + (tvMia() || ""), daUid: S.uid || "", quando: tvOra(), testo: String(testo).slice(0, 140), mid: id }))].slice(-40);
  tvScrivi(`tavoli/${tid}`, agg, true);
}

/* ---------- persone e menzioni ---------- */
function tvPersone() {
  const P = {}; (TV.lista || []).forEach(t => Object.entries(t.partecipanti || {}).forEach(([uid, p]) => { if (p && p.nome) P[uid] = p; }));
  if (S.uid && TV.nome) P[S.uid] = { nome: TV.nome, funzione: tvMia() };
  return Object.entries(P).map(([uid, p]) => ({ k: "u", v: uid, label: p.nome, sub: p.funzione || "" }));
}
function tvTaggabili(t) {
  const fz = [...new Set([...((t && t.funzioni) || []), ...FUNZIONI])];
  return [{ k: "c", v: "coordinatore", label: "coordinatore", sub: "Claude, il coordinatore" }, ...fz.map(f => ({ k: "f", v: f, label: f, sub: (t && (t.funzioni || []).includes(f)) ? "funzione del tavolo" : "funzione" })), ...tvPersone()];
}
const tvPerMe = m => (m.k === "f" && TV.mia && m.v === TV.mia) || (m.k === "u" && S.uid && m.v === S.uid);
function tvMieMenzioni() { return (TV.lista || []).flatMap(t => (t.menz || []).filter(m => tvPerMe(m) && m.daUid !== S.uid).map(m => ({ t, m }))).sort((a, b) => String(b.m.quando).localeCompare(String(a.m.quando))); }
function tvAvvisaMenzioni() {
  if (!TV.lista) return; const ult = tvLS.g("tv_menz_avv") || "", nuove = tvMieMenzioni().filter(x => x.m.quando > ult);
  if (!ult) { tvLS.s("tv_menz_avv", tvOra()); return; }
  if (nuove.length) { tvLS.s("tv_menz_avv", nuove[0].m.quando); toast(`${nuove[0].m.da || "Qualcuno"} vi ha menzionato nel tavolo «${nuove[0].t.titolo.slice(0, 60)}»`); }
}

/* ---------- apertura di un tavolo ---------- */
function tvApri(id, opz = {}) {
  tvCarica(); TV.popAperto = null; document.querySelectorAll(".tv-pop:not([hidden])").forEach(p => p.hidden = true); TV.ov = id; TV.apri = id; TV.cedit = null; TV.vista = "tavolo"; TV.thread = opz.thread || null; TV.chatFs = opz.chat ? id : null; TV.prop = TV.prop && TV.prop.tid === id ? TV.prop : null; TV.tedit = null; tvOvRender();
}
async function tvCrea(dati, apriChat) {
  const id = tvId();
  const ok = await tvScrivi(`tavoli/${id}`, { titolo: dati.titolo, descr: dati.descr || "", origine: dati.origine || { tipo: "progetto" }, aree: dati.aree || [], creatoDa: S.uid || "", creatoFunz: tvMia() || "", funzioni: dati.funzioni || (TV.mia ? [TV.mia] : []), stato: "aperto", creato: tvOra(), agg: tvOra() });
  if (!ok) return null;
  await tvMsg(id, dati.msg || "Tavolo aperto. Il coordinatore può proporre la divisione dei compiti tra le funzioni.", { tipo: "sistema", funzione: "Sistema" });
  return id;
}
async function tvDaGap(g) {
  if (!g) return; tvCarica();
  if (g.tavolo) { tvApri(g.tavolo); return; }
  const funz = [...new Set([g.owner, ...(g.funzioni || [])].filter(x => FUNZIONI.includes(x)))], ch = g.chiave || "";
  const aree = new Set(["gap:" + g.id]); const m = ch.match(/^(?:av|tr|tc|doc)\|([a-z0-9]+)\|/); if (m) aree.add("tema:" + m[1]); const r = ch.match(/^ra\|([^|]+)\|/); if (r) aree.add("ra:" + r[1]);
  tvTemiDa(g.ambito, g.norma, g.fonteRif, g.titolo).forEach(k => aree.add("tema:" + k));
  const id = await tvCrea({ titolo: g.titolo, descr: g.descr || "", origine: { tipo: "gap", id: g.id, titolo: g.titolo }, aree: [...aree], funzioni: funz, msg: `Tavolo aperto sul gap «${g.titolo}». Il coordinatore può proporre la divisione dei compiti tra le funzioni.` });
  if (!id) return;
  if (typeof gpAgg === "function") gpAgg(g.id, { tavolo: id }, true);
  tvApri(id);
}

/* ---------- tavoli collegati alle aree (DORA, NIS2, 231, AML, risk assessment): un bottone col numero, l'elenco si apre al clic ---------- */
function tvAreaMatch(cfg) {
  const L = TV.lista || [], tocca = (t, chiavi, pref) => tvAree(t).some(k => (chiavi || []).includes(k) || (pref && k.startsWith(pref)));
  const P = L.filter(t => tocca(t, cfg.chiavi, cfg.prefisso)), Q = cfg.altre ? L.filter(t => !P.includes(t) && tocca(t, cfg.altre)) : [];
  return { P, Q, aperti: P.filter(t => t.stato !== "chiuso"), chiusi: P.filter(t => t.stato === "chiuso") };
}
const tvStatoT = t => { const a = tvAvanz(t.id); return t.stato === "chiuso" ? ["fatto", "chiuso"] : !a.n ? ["dafare", "da dividere"] : a.f === a.n ? ["fatto", "da chiudere"] : a.b ? ["late", `${a.b} bloccati`] : ["incorso", `${a.f}/${a.n} fatti`]; };
function tvRigaT(t, attr) {
  const s = tvStatoT(t), mie = (TV.compiti[t.id] || []).filter(c => c.funzione === TV.mia && c.stato !== "fatto").length, mz = (t.menz || []).filter(m => tvPerMe(m) && m.daUid !== S.uid && m.quando > (tvLS.g("tv_menz_visto") || "")).length;
  return `<button type="button" class="tv-tr ${t.stato === "chiuso" ? "chiuso" : ""}" ${attr}="${tvE(t.id)}"><span class="tv-tt">${tvE(t.titolo)}</span><span class="tv-tf">${(t.funzioni || []).length} funzioni</span><span class="stt ${s[0]}">${tvE(s[1])}</span><span class="tv-tb">${mie ? `<span class="tv-badge" title="Compiti per la vostra funzione">${mie}</span>` : ""}${mz ? `<span class="tv-badge az" title="Menzioni">@${mz}</span>` : ""}</span><span class="tv-ta" aria-hidden="true">›</span></button>`;
}
function tvAreaBox(cfg) {
  tvCarica(); if (typeof gpCarica === "function") { try { gpCarica(); } catch (e) {} } TV.box[cfg.id] = cfg;
  if (!TV.lista) return `<div class="tv-abox" data-tvbox="${tvE(cfg.id)}"><p class="sub">Carico i tavoli…</p></div>`;
  const { Q, aperti, chiusi, P } = tvAreaMatch(cfg), nf = TV.aNuovo === cfg.id;
  if (cfg.nascondiVuoto && !P.length && !Q.length) return `<div class="tv-abox vuoto" data-tvbox="${tvE(cfg.id)}" hidden></div>`;
  return `<div class="tv-abox" data-tvbox="${tvE(cfg.id)}"><div class="tv-abh"><b>Tavoli${cfg.nome ? " · " + tvE(cfg.nome) : ""}</b>${cfg.nuovo && !nf ? `<button type="button" class="btn sm primary" data-tvanew="${tvE(cfg.id)}">+ Nuovo tavolo</button>` : ""}</div>
    ${nf ? `<form class="tv-anf" data-tvanf="${tvE(cfg.id)}"><input name="titolo" required placeholder="Su cosa lavorate?" aria-label="Titolo del tavolo" value="${tvE(cfg.titoloSugg || "")}"><button class="btn sm primary" type="submit">Apri</button><button class="btn sm ghost" type="button" data-tvanew="">Annulla</button></form>` : ""}
    ${aperti.length ? `<div class="tv-rows">${aperti.map(t => tvRigaT(t, "data-tvov")).join("")}</div>` : !nf ? `<div class="tv-avuoto"><span>Nessun tavolo aperto</span>${cfg.nuovo ? `<button type="button" class="btn sm" data-tvanew="${tvE(cfg.id)}">Apri il primo</button>` : ""}</div>` : ""}
    ${Q.length ? `<details class="tv-adet" data-k="altre"><summary>${tvE(cfg.altreNome || "Altri tavoli collegati")} · ${Q.length}</summary><div class="tv-rows">${Q.map(t => tvRigaT(t, "data-tvov")).join("")}</div></details>` : ""}
    ${chiusi.length ? `<details class="tv-adet" data-k="chiusi"><summary>Chiusi · ${chiusi.length}</summary><div class="tv-rows">${chiusi.map(t => tvRigaT(t, "data-tvov")).join("")}</div></details>` : ""}
    <button type="button" class="linkbtn tv-tutti" data-tvact="vaicompiti">Tutti i tavoli ›</button></div>`;
}
function tvChip(cfg) {
  tvCarica(); TV.chip = TV.chip || {}; TV.chip[cfg.id] = cfg;
  const n = TV.lista ? tvAreaMatch(cfg).aperti.length : 0, ap = TV.popAperto === cfg.id;
  return `<div class="tv-chipw" data-tvchip="${tvE(cfg.id)}"><button type="button" class="tv-chipb" data-tvpop="${tvE(cfg.id)}" aria-expanded="${ap}"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 19c0-3 3-5 6-5s6 2 6 5M14 19c0-2 1.5-4 4-4s3 1.5 3 3"/></svg>Tavoli${n ? ` <b>${n}</b>` : ""}</button><div class="tv-pop" ${ap ? "" : "hidden"}>${tvAreaBox(cfg)}</div></div>`;
}
function tvAreeAgg() {
  const scrive = el => el.contains(document.activeElement) && /INPUT|TEXTAREA/.test(document.activeElement.tagName);
  document.querySelectorAll("[data-tvchip]").forEach(el => { const cfg = (TV.chip || {})[el.dataset.tvchip]; if (cfg && !scrive(el)) el.outerHTML = tvChip(cfg); });
  document.querySelectorAll("[data-tvbox]").forEach(el => { if (el.closest("[data-tvchip]")) return; const cfg = TV.box[el.dataset.tvbox]; if (!cfg || scrive(el)) return; const aperti = [...el.querySelectorAll("details[open]")].map(d => d.dataset.k); el.outerHTML = tvAreaBox(cfg);
    const n = document.querySelector(`[data-tvbox="${CSS.escape(cfg.id)}"]`); if (n) aperti.forEach(k => { const dd = n.querySelector(`details[data-k="${k}"]`); if (dd) dd.open = true; }); });
  if (S.view === "ra") tvRaBox();
}
function tvRaBox() {
  const el = document.querySelector("#app .rawrap"); if (!el || S.view !== "ra") return;
  const r = typeof window.__raCorrente === "function" ? window.__raCorrente() : null;
  if (el.contains(document.activeElement) && /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  let cfg;
  if (r && r.id) { const temi = tvTemiDa(r.ambLab || []);
    cfg = { id: "ra", nome: "", chiavi: ["ra:" + r.id], altre: temi.map(k => "tema:" + k), altreNome: temi.length ? `Altri tavoli ${temi.map(tvTemaNome).join(", ")}` : "", nuovo: { origine: { tipo: "ra", id: r.id, titolo: r.titolo, ambiti: r.ambLab || [] }, aree: ["ra:" + r.id, ...temi.map(k => "tema:" + k)] }, titoloSugg: `Risk assessment «${r.titolo}»` };
  } else cfg = { id: "ra", nome: "", prefisso: "ra:" };
  el.innerHTML = `<div class="tv-rabar"><span class="sub">${r && r.id ? "Tavoli su questo risk assessment" : "Tavoli sui risk assessment"}</span>${tvChip(cfg)}</div>`;
}
window.__raCambio = () => { try { tvRaBox(); } catch (e) {} };

/* ---------- pagina Compiti e tavoli ---------- */
function tvChiSiete() {
  return `<div class="tv-me">${TV.mia && !TV.cambia ? `<span>${tvE(TV.nome || "—")} · <b>${tvE(TV.mia)}</b></span> <button type="button" class="linkbtn" data-tvact="cambiafunz">cambia</button>` : `<span>Chi siete?</span><input data-tvnome placeholder="Nome e cognome" value="${tvE(TV.nomeTmp ?? TV.nome)}" aria-label="Il vostro nome"><select data-tvfunz aria-label="La vostra funzione"><option value="">Funzione…</option>${FUNZIONI.map(f => `<option ${(TV.fzTmp || TV.mia) === f ? "selected" : ""}>${tvE(f)}</option>`).join("")}</select><button type="button" class="btn sm primary" data-tvact="salvame">Salva</button>`}</div>`;
}
function pgCompiti() {
  tvCarica(); const L = TV.lista;
  const head = pagehead("compiti", "Tavoli tra funzioni", "Un tavolo per ogni lavoro che coinvolge più funzioni: Claude divide i compiti, ognuno aggiorna i suoi, alla fine si chiude. Si apre anche dalle sezioni collegate (DORA, risk assessment, gap).", null);
  if (!L) return head + tvChiSiete() + `</section><div class="wrap loading">Carico i tavoli…</div>`;
  const t = TV.apri && L.find(x => x.id === TV.apri);
  if (TV.vista === "tavolo" && t) return head + tvChiSiete() + `</section><div class="wrap work tv-wrap"><button type="button" class="vpback" data-tvvista="tavoli">‹ Tutti i tavoli</button>${tvTavolo(t)}</div>`;
  return head + tvChiSiete() + `</section><div class="wrap work tv-wrap">${tvLista(L)}</div>`;
}
function tvAvanz(id) { const C = TV.compiti[id] || []; return { n: C.length, f: C.filter(c => c.stato === "fatto").length, b: C.filter(c => c.stato === "bloccato").length }; }
function tvLista(L) {
  const q = (TV.filtro || "").toLowerCase(), V = L.filter(t => !q || (t.titolo + " " + (t.funzioni || []).join(" ") + " " + tvAree(t).map(k => tvAreaNome(k, t)).join(" ")).toLowerCase().includes(q));
  const temi = Object.keys(typeof CONS !== "undefined" ? CONS : {}), ap = V.filter(t => t.stato !== "chiuso"), ch = V.filter(t => t.stato === "chiuso");
  return `<div class="tv-top"><div class="search"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="tv-q" type="search" placeholder="Cerca un tavolo…" value="${tvE(TV.filtro)}" aria-label="Cerca un tavolo"></div><a class="btn ghost" href="#lavoro">Il mio lavoro</a><button type="button" class="btn primary" data-tvact="nuovo">+ Nuovo tavolo</button></div>
    ${TV.nuovo ? `<div class="gp-form tv-nf"><h3>Nuovo tavolo</h3><label class="full">Su cosa lavorate?<input data-tvnf="titolo" value="${tvE(TV.nuovo.titolo || "")}" placeholder="Es. Aggiornare la procedura di adeguata verifica rafforzata"></label><div class="full"><span class="gp-lab">Funzioni coinvolte</span><div class="chiptog">${FUNZIONI.map(f => `<button type="button" data-tvnfun="${tvE(f)}" aria-pressed="${(TV.nuovo.funzioni || []).includes(f)}">${tvE(f)}</button>`).join("")}</div></div>${temi.length ? `<div class="full"><span class="gp-lab">Si apre anche in</span><div class="chiptog">${temi.map(k => `<button type="button" data-tvnftema="${tvE(k)}" aria-pressed="${(TV.nuovo.temi || []).includes(k)}">${tvE(tvTemaNome(k))}</button>`).join("")}</div></div>` : ""}<div class="full gp-btns"><button type="button" class="btn primary" data-tvact="crea">Apri il tavolo</button><button type="button" class="btn ghost" data-tvact="annulla">Annulla</button></div></div>` : ""}
    ${ap.length ? `<div class="tv-tbl"><div class="tv-th"><span>Tavolo</span><span class="tv-tf">Funzioni</span><span>Stato</span><span></span><span></span></div>${ap.map(t => tvRigaT(t, "data-tvapri")).join("")}</div>`
      : `<div class="empty"><strong>${L.length ? "Nessun tavolo aperto" : "Nessun tavolo ancora"}</strong><button type="button" class="btn primary" data-tvact="nuovo">+ Apri il primo tavolo</button></div>`}
    ${ch.length ? `<details class="tv-adet"><summary>Chiusi · ${ch.length}</summary><div class="tv-tbl">${ch.map(t => tvRigaT(t, "data-tvapri")).join("")}</div></details>` : ""}`;
}

/* ---------- Il mio lavoro: tutto quello che tocca a voi, in ordine di urgenza ---------- */
function tvLavoroVoci() {
  const V = [], o = oggiISO(), mia = TV.mia;
  for (const t of TV.lista || []) for (const c of TV.compiti[t.id] || []) if (c.funzione === mia || (c.coinvolte || []).includes(mia)) V.push({ tipo: "Compito", t: c.titolo, dove: t.titolo, scad: c.scad || "", stato: c.stato, fatto: c.stato === "fatto", attr: `data-tvov="${tvE(t.id)}" data-tvthr="${tvE(c.id)}"` });
  for (const { t, m } of tvMieMenzioni().slice(0, 20)) V.push({ tipo: "Menzione", t: m.testo, dove: `${m.da || ""} · ${t.titolo}`, scad: "", stato: m.quando > (tvLS.g("tv_menz_visto") || "") ? "nuova" : "letta", fatto: false, menz: true, quando: m.quando, attr: `data-tvov="${tvE(t.id)}" data-tvchat="1"` });
  if (typeof GP !== "undefined") for (const g of GP.gap || []) { const ap = ["aperto", "lavorazione"].includes(g.stato || "aperto");
    if (ap && (g.owner === mia || (g.funzioni || []).includes(mia))) V.push({ tipo: "Gap", t: g.titolo, dove: g.gravita ? "gravità " + g.gravita.toLowerCase() : "", scad: g.scadenza || "", stato: g.stato === "lavorazione" ? "in corso" : "da fare", fatto: false, attr: `data-lvgap="${tvE(g.id)}"` });
    (g.azioni || []).forEach(a => { if (ap && a.resp === mia && a.stato !== "Completata") V.push({ tipo: "Azione", t: a.t, dove: g.titolo, scad: a.scad || "", stato: a.stato === "In corso" ? "in corso" : "da fare", fatto: false, attr: `data-lvgap="${tvE(g.id)}"` }); }); }
  const rank = v => v.fatto ? 4 : v.scad && v.scad < o ? 0 : v.menz && v.stato === "nuova" ? 1 : v.scad && v.scad <= addDays(o, 7) ? 2 : 3;
  return V.map(v => ({ ...v, r: rank(v) })).sort((a, b) => a.r - b.r || String(a.scad || "9").localeCompare(String(b.scad || "9")) || String(b.quando || "").localeCompare(String(a.quando || "")));
}
function pgLavoro() {
  tvCarica(); if (typeof gpCarica === "function") gpCarica();
  const head = pagehead("lavoro", "Il mio lavoro", "Compiti dei tavoli, menzioni, gap e azioni di rimedio assegnati alla vostra funzione, dal più urgente.", null);
  if (!TV.mia) return head + tvChiSiete() + `</section><div class="wrap work"><div class="empty"><strong>Dite chi siete</strong>Scegliete nome e funzione qui sopra: la pagina mostra solo il vostro lavoro.</div></div>`;
  if (!TV.lista) return head + tvChiSiete() + `</section><div class="wrap loading">Carico…</div>`;
  const V = tvLavoroVoci(), o = oggiISO(), f = TV.lvF || "tutto", aperte = V.filter(v => !v.fatto);
  const late = aperte.filter(v => v.r === 0), sett = aperte.filter(v => v.r === 2), mz = V.filter(v => v.menz && v.stato === "nuova");
  const W = f === "ritardo" ? late : f === "settimana" ? sett : f === "menzioni" ? V.filter(v => v.menz) : f === "fatti" ? V.filter(v => v.fatto) : aperte;
  setTimeout(() => { if (f === "menzioni" || f === "tutto") tvLS.s("tv_menz_visto", tvOra()); }, 3000);
  const k = (id, n, l, cl) => `<button type="button" class="stat ${cl || ""} ${f === id ? "on" : ""}" data-lvf="${id}"><div class="n">${n}</div><div class="l">${l}</div></button>`;
  const st = v => v.fatto ? `<span class="stt fatto">fatto</span>` : v.r === 0 ? `<span class="stt late">in ritardo</span>` : v.menz ? `<span class="stt ${v.stato === "nuova" ? "incorso" : ""}">${v.stato}</span>` : `<span class="stt ${v.stato === "in corso" ? "incorso" : v.stato === "bloccato" ? "late" : "dafare"}">${tvE(v.stato)}</span>`;
  return head + tvChiSiete() + `</section><div class="wrap work tv-wrap">
    <div class="dx-kstrip">${k("tutto", aperte.length, "da fare")}${k("ritardo", late.length, "in ritardo", late.length ? "hi" : "")}${k("settimana", sett.length, "entro 7 giorni")}${k("menzioni", mz.length, "menzioni nuove", mz.length ? "az" : "")}</div>
    ${W.length ? `<div class="tv-tbl lv"><div class="tv-th"><span>Cosa</span><span class="tv-tf">Dove</span><span>Entro</span><span>Stato</span><span></span></div>${W.map(v => `<button type="button" class="tv-tr" ${v.attr}><span class="tv-tt"><small class="lv-tipo">${v.tipo}</small>${tvE(v.t)}</span><span class="tv-tf">${tvE(v.dove)}</span><span class="${v.scad && v.scad < o && !v.fatto ? "lv-late" : ""}">${v.scad ? fmtD(v.scad) : v.quando ? tvQuando(v.quando) : "—"}</span>${st(v)}<span class="tv-ta" aria-hidden="true">›</span></button>`).join("")}</div>`
      : `<div class="empty"><strong>${f === "tutto" ? "Niente da fare per " + tvE(TV.mia) : "Niente qui"}</strong>${f === "tutto" ? `<a class="btn primary" href="#compiti">Vai ai tavoli</a>` : `<button type="button" class="btn" data-lvf="tutto">Vedi tutto</button>`}</div>`}
    ${f !== "fatti" && V.some(v => v.fatto) ? `<button type="button" class="linkbtn" data-lvf="fatti">Mostra i compiti fatti</button>` : ""}</div>`;
}

/* ---------- messaggi ---------- */
function tvTesto(m) {
  if (m.tipo === "agente" && typeof gpMd === "function") return gpMd(m.testo);
  let h = tvE(m.testo).replace(/\n/g, "<br>");
  const L = [...(m.menzioni || []).map(x => x.label), "coordinatore"].sort((a, b) => b.length - a.length);
  for (const l of L) { const re = new RegExp("@" + tvE(l).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"); h = h.replace(re, s => `<span class="tv-tag">${s}</span>`); }
  return h;
}
const TV_RIFT = { compito: "Compito", cella: "Cella", riga: "Riga", proposta: "Proposta", testo: "Testo", msg: "Messaggio", origine: "Dal tema", adempimento: "Adempimento", azione: "Azione" };
const tvRifHTML = (r, i, rimuovi) => `<div class="tv-rif" ${r.id ? `data-tvrif="${tvE(r.id)}"` : ""}><small>${tvE(TV_RIFT[r.tipo] || "Riferimento")}${r.titolo ? " · " + tvE(r.titolo) : ""}</small><span>${tvE(String(r.testo || "").slice(0, 300))}${String(r.testo || "").length > 300 ? "…" : ""}</span>${rimuovi ? `<button type="button" class="tv-rifx" data-tvcitx="${i}" aria-label="Togli il riferimento">×</button>` : ""}</div>`;
function tvMsgList(tid, cid, fs) {
  const M = (TV.msg[tid] || []).filter(m => cid ? m.compito === cid : !m.compito);
  if (!M.length) return `<p class="sub tv-vuoto">${cid ? "Nessun commento su questo compito." : "Nessun messaggio. Scrivete a tutte le funzioni del tavolo, taggate con @ una funzione o una persona, chiamate @coordinatore, trascinate qui un compito o una riga di tabella per commentarli."}</p>`;
  return M.map(m => tvMsgHTML(m, fs)).join("");
}
function tvMsgHTML(m, fs) {
  { const mio = m.uid && m.uid === S.uid;
    return `<div class="tv-m ${m.tipo} ${mio ? "mio" : ""}" data-tvmid="${tvE(m.id)}"><div class="tv-mh"><b>${tvE(m.tipo === "agente" ? "Coordinatore (Claude)" : m.funzione)}</b>${m.nome ? `<span class="tv-nm">${tvE(m.nome)}</span>` : ""}${mio ? " <span>tu</span>" : ""}<small>${tvQuando(m.quando)}</small>${fs && m.tipo !== "sistema" ? `<button type="button" class="tv-mq" data-tvcitamsg="${tvE(m.id)}" title="Rispondi citando" aria-label="Rispondi citando">❝</button>` : ""}</div>${(m.rif || []).map(r => tvRifHTML(r)).join("")}<div class="tv-mt">${tvTesto(m)}</div></div>`; }
}

/* ---------- il tavolo: tre fasi, compiti in tabella, dettaglio a lato, chat dietro un pulsante ---------- */
const TV_STC = { "da fare": "dafare", "in corso": "incorso", "bloccato": "late", "fatto": "fatto" };
function tvNuoviMsg(t) { const v = tvLS.g("tv_letto_" + t.id) || ""; return (TV.msg[t.id] || []).filter(m => !m.compito && m.tipo !== "sistema" && m.uid !== S.uid && String(m.quando) > v).length; }
function tvTavolo(t) {
  tvSubCompiti(t.id); tvSubMsg(t.id);
  const C = TV.compiti[t.id] || [], cre = tvCreatore(t), a = tvAvanz(t.id), o = oggiISO(), chiuso = t.stato === "chiuso";
  const fase = chiuso ? 4 : !a.n ? 1 : a.f === a.n ? 3 : 2, nm = tvNuoviMsg(t), sel = C.find(c => c.id === TV.thread);
  const prop = TV.prop && TV.prop.tid === t.id ? TV.prop : null, ed = TV.tedit && TV.tedit.tid === t.id ? TV.tedit : null;
  const temi = Object.keys(typeof CONS !== "undefined" ? CONS : {}), fisse = tvAree(t).filter(k => !k.startsWith("tema:"));
  const passo = (n, l) => `<div class="${fase > n ? "ok" : fase === n ? "on" : ""}"><b>${fase > n ? "✓" : n}</b>${l}</div>`;
  let az = "";
  if (chiuso) az = cre ? `<button type="button" class="btn" data-tvact="chiudi|${tvE(t.id)}">Riapri il tavolo</button>` : "";
  else if (fase === 1) az = cre ? `<button type="button" class="btn primary" data-tvact="coord|${tvE(t.id)}" ${TV.busy.coord ? "disabled" : ""}>${TV.busy.coord ? "Claude sta dividendo i compiti…" : "Fai dividere i compiti a Claude"}</button><button type="button" class="linkbtn" data-tvact="addc|${tvE(t.id)}">o aggiungine uno a mano</button>` : `<span class="sub">Chi ha aperto il tavolo sta dividendo i compiti.</span>`;
  else if (fase === 2) az = `<button type="button" class="btn" data-tvact="riep|${tvE(t.id)}" ${TV.busy.riep ? "disabled" : ""}>${TV.busy.riep ? "Riassumo…" : "A che punto siamo?"}</button>`;
  else az = cre ? `<button type="button" class="btn primary" data-tvact="chiudi|${tvE(t.id)}">Tutto fatto: chiudi il tavolo</button>` : `<span class="sub">Tutti i compiti sono fatti.</span>`;
  const menu = `<div class="tv-menu"><button type="button" class="btn ghost tv-dots" data-tvmenu="1" aria-label="Altre azioni" aria-expanded="false">⋯</button><div class="tv-menul" hidden>${cre ? `<button type="button" data-tvact="addc|${tvE(t.id)}">+ Aggiungi un compito</button><button type="button" data-tvact="coord|${tvE(t.id)}">Fai ridividere i compiti a Claude</button><button type="button" data-tvact="tedit|${tvE(t.id)}">Modifica il tavolo</button>` : ""}<button type="button" data-tvact="riep|${tvE(t.id)}">Riepilogo e prossimi passi</button>${cre && !chiuso ? `<button type="button" data-tvact="chiudi|${tvE(t.id)}">Chiudi il tavolo</button>` : ""}${TV.ov ? `<button type="button" data-tvact="vaicompiti">Apri in Tavoli tra funzioni</button>` : ""}</div></div>`;
  const riga = c => { const late = c.scad && c.scad < o && c.stato !== "fatto";
    return `<button type="button" class="tv-tr ${TV.thread === c.id ? "sel" : ""}" data-tvthread="${tvE(c.id)}" draggable="true" data-tvel="c:${tvE(c.id)}"><span class="tv-cf">${tvE(c.funzione)}${c.funzione === TV.mia ? ` <small class="lv-tipo">voi</small>` : ""}</span><span class="tv-tt">${tvE(c.titolo)}${c.richiesta?.stato === "aperta" ? ` <small class="lv-late">· modifica richiesta</small>` : ""}</span><span class="stt ${late ? "late" : TV_STC[c.stato] || "dafare"}">${late ? "in ritardo" : tvE((TV_STATI.find(s => s[0] === c.stato) || TV_STATI[0])[1].toLowerCase())}</span><span class="tv-cs ${late ? "lv-late" : ""}">${c.scad ? fmtD(c.scad) : "—"}</span></button>`; };
  return `<div class="tv-head2"><div class="tv-h2t"><h2>${tvE(t.titolo)}</h2><div class="tv-coll">${tvAree(t).map(k => `<button type="button" class="tv-area" data-tvvai="${tvE(k)}" title="Vai alla sezione">${tvE(tvAreaNome(k, t))}</button>`).join("")}${t.descr ? `<button type="button" class="vpi h2i" data-tvdescr="1" aria-label="Descrizione" aria-expanded="${!!TV.descr}">i</button>` : ""}</div>${t.descr && TV.descr ? `<p class="tv-descr">${tvE(t.descr)}</p>` : ""}</div>
      <div class="tv-hact"><button type="button" class="btn tv-chatb" data-tvact="chat|${tvE(t.id)}" data-tvdrop="${tvE(t.id)}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 5h16v11H8l-4 4z"/></svg>Chat${nm ? ` <span class="tv-badge">${nm}</span>` : ""}</button>${menu}</div></div>
    <div class="tv-steps">${passo(1, "Dividere i compiti")}${passo(2, `Lavorare${a.n ? ` · ${a.f}/${a.n}` : ""}`)}${passo(3, "Verificare e chiudere")}</div>
    ${az ? `<div class="tv-azione">${az}</div>` : ""}
    ${ed ? `<div class="gp-form tv-nf"><h3>Modifica il tavolo</h3><label class="full">Titolo<input data-tvte="titolo" value="${tvE(ed.titolo)}"></label><label class="full">Di cosa si tratta<textarea data-tvte="descr" rows="2">${tvE(ed.descr)}</textarea></label><div class="full"><span class="gp-lab">Funzioni del tavolo</span><div class="chiptog">${FUNZIONI.map(f => `<button type="button" data-tvtef="${tvE(f)}" aria-pressed="${ed.funzioni.includes(f)}">${tvE(f)}</button>`).join("")}</div></div><div class="full"><span class="gp-lab">Si apre anche in</span><div class="chiptog">${fisse.map(k => `<button type="button" disabled aria-pressed="true">${tvE(tvAreaNome(k, t))}</button>`).join("")}${temi.map(k => `<button type="button" data-tvtet="${tvE(k)}" aria-pressed="${ed.temi.includes(k)}">${tvE(tvTemaNome(k))}</button>`).join("")}</div></div><div class="full gp-btns"><button type="button" class="btn primary" data-tvact="tsalva|${tvE(t.id)}">Salva</button><button type="button" class="btn ghost" data-tvact="tannulla">Annulla</button></div></div>` : ""}
    ${prop ? tvPropHTML(t, prop) : ""}
    ${C.length ? `<div class="tv-grid2"><div class="tv-tbl tc"><div class="tv-th"><span>Funzione</span><span>Compito</span><span>Stato</span><span>Entro</span></div>${C.map(riga).join("")}</div>
      <aside class="tv-det" aria-label="Dettaglio del compito">${sel ? tvDettaglio(t, sel, cre) : `<p class="sub tv-dvuoto">Cliccate un compito per vederne dettagli e commenti.</p>`}</aside></div>`
      : !prop ? `<div class="empty"><strong>Nessun compito ancora</strong>${cre ? `<button type="button" class="btn primary" data-tvact="coord|${tvE(t.id)}">Fai dividere i compiti a Claude</button>` : "Chi ha aperto il tavolo li sta preparando."}</div>` : ""}`;
}
function tvDettaglio(t, c, cre) {
  const mia = c.funzione === TV.mia, puoStato = cre || mia, C = TV.compiti[t.id] || [], o = oggiISO(), late = c.scad && c.scad < o && c.stato !== "fatto", edit = cre && TV.cedit === c.id;
  return `<div class="tv-dh"><h3>${tvE(c.titolo)}</h3><button type="button" class="tv-x sm" data-tvthread="${tvE(c.id)}" aria-label="Chiudi il dettaglio">×</button></div>
    <div class="tv-dm"><span>${tvE(c.funzione)}</span><span class="${late ? "lv-late" : ""}">${c.scad ? "entro " + fmtD(c.scad) : "senza scadenza"}</span><select class="stt-sel ${TV_STC[c.stato] || ""}" data-tvstato="${tvE(c.id)}" ${puoStato ? "" : "disabled"} aria-label="Stato">${TV_STATI.map(([k, l]) => `<option value="${k}" ${c.stato === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>
    ${edit ? `<div class="tv-edit"><label class="full">Compito<input data-tvc="${tvE(c.id)}|titolo" value="${tvE(c.titolo)}"></label><label class="full">Cosa fare<textarea data-tvc="${tvE(c.id)}|descr" rows="3">${tvE(c.descr || "")}</textarea></label><label>Funzione<select data-tvc="${tvE(c.id)}|funzione">${FUNZIONI.map(f => `<option ${c.funzione === f ? "selected" : ""}>${tvE(f)}</option>`).join("")}</select></label><label>Scadenza<input type="date" data-tvc="${tvE(c.id)}|scad" value="${tvE(c.scad || "")}"></label><label class="full">Evidenza da produrre<input data-tvc="${tvE(c.id)}|evidenza" value="${tvE(c.evidenza || "")}"></label><div class="full"><span class="gp-lab">Altre funzioni coinvolte</span><div class="chiptog">${FUNZIONI.filter(f => f !== c.funzione).map(f => `<button type="button" data-tvcco="${tvE(c.id)}|${tvE(f)}" aria-pressed="${(c.coinvolte || []).includes(f)}">${tvE(f)}</button>`).join("")}</div></div><div class="full gp-btns"><button type="button" class="btn sm primary" data-tvact="cedit|${tvE(c.id)}">Fatto</button><button type="button" class="btn sm danger" data-tvact="delc|${tvE(c.id)}">${TV.conf === c.id ? "Conferma: elimina" : "Elimina compito"}</button></div></div>`
      : `${c.descr ? `<p>${tvE(c.descr)}</p>` : ""}${c.evidenza ? `<p class="sub">Da produrre: ${tvE(c.evidenza)}</p>` : ""}${(c.coinvolte || []).length ? `<p class="sub">Coinvolte: ${(c.coinvolte || []).map(tvE).join(", ")}</p>` : ""}${(c.dipende || []).length ? `<p class="sub">Dopo: ${(c.dipende || []).map(d => tvE(C.find(x => x.id === d)?.titolo || "")).join(", ")}</p>` : ""}
      <div class="gp-btns">${cre ? `<button type="button" class="btn sm" data-tvact="cedit|${tvE(c.id)}">✎ Modifica</button>` : ""}${!cre && mia ? `<button type="button" class="btn sm ghost" data-tvact="chiedimod|${tvE(c.id)}">Chiedi una modifica</button>` : ""}</div>`}
    ${c.richiesta?.stato === "aperta" ? `<div class="tv-req"><b>${tvE(c.richiesta.funzione)} chiede una modifica</b><p>${tvE(c.richiesta.testo)}</p>${cre ? `<div class="gp-btns"><button type="button" class="btn sm" data-tvreq="ok|${tvE(c.id)}">Accetta</button><button type="button" class="btn sm ghost" data-tvreq="no|${tvE(c.id)}">Rifiuta</button></div>` : ""}</div>` : ""}
    ${TV.chiedi === c.id ? `<form class="tv-send" data-tvreqsend="${tvE(c.id)}"><textarea name="t" rows="2" placeholder="Cosa cambiare e perché" aria-label="Richiesta di modifica"></textarea><button class="btn sm" type="submit">Invia</button></form>` : ""}
    <h4 class="tv-h4">Commenti</h4><div class="tv-msgs sm" data-tvmsgbox="${tvE(t.id)}|${tvE(c.id)}">${tvMsgList(t.id, c.id)}</div>
    <form class="tv-send" data-tvsend="${tvE(t.id)}|${tvE(c.id)}"><textarea name="t" rows="1" placeholder="Scrivete un commento… (@ per taggare)" aria-label="Commento sul compito"></textarea><button class="btn sm primary" type="submit">Invia</button></form>`;
}
function tvPropHTML(t, prop) {
  const pe = TV.propEdit;
  const voce = (c, i) => pe === i ? `<div class="tv-pi edit"><div class="tv-edit"><label>Funzione responsabile<select data-tvpe="${i}|funzione">${FUNZIONI.map(f => `<option ${c.funzione === f ? "selected" : ""}>${tvE(f)}</option>`).join("")}</select></label><label>Giorni per completarlo<input type="number" min="1" max="365" data-tvpe="${i}|giorni" value="${tvE(c.giorni || "")}"></label><label class="full">Compito<input data-tvpe="${i}|titolo" value="${tvE(c.titolo)}"></label><label class="full">Cosa fare<textarea data-tvpe="${i}|descr" rows="3">${tvE(c.descr || "")}</textarea></label><label class="full">Evidenza da produrre<input data-tvpe="${i}|evidenza" value="${tvE(c.evidenza || "")}"></label>
        <div class="full"><span class="gp-lab">Altre funzioni coinvolte</span><div class="chiptog">${FUNZIONI.filter(f => f !== c.funzione).map(f => `<button type="button" data-tvpec="${i}|${tvE(f)}" aria-pressed="${(c.coinvolte || []).includes(f)}">${tvE(f)}</button>`).join("")}</div></div>
        ${prop.compiti.length > 1 ? `<div class="full"><span class="gp-lab">Parte dopo i compiti</span><div class="chiptog">${prop.compiti.map((x, j) => j === i ? "" : `<button type="button" data-tvped="${i}|${j}" aria-pressed="${(c.dipende || []).includes(j)}">${j + 1}. ${tvE(x.titolo.slice(0, 40))}</button>`).join("")}</div></div>` : ""}
        <div class="full gp-btns"><button type="button" class="btn sm primary" data-tvact="pedit|${i}">Fatto</button><button type="button" class="btn sm danger" data-tvact="pdel|${i}">Togli dalla proposta</button></div></div></div>`
    : `<div class="tv-pi" draggable="true" data-tvel="p:${i}"><input type="checkbox" data-tvprop="${i}" ${c.ok !== false ? "checked" : ""} aria-label="Includi il compito ${i + 1}"><span><b>${i + 1}. ${tvE(c.funzione)}</b> · ${tvE(c.titolo)}<small>${tvE(c.descr || "")}${c.giorni ? ` · entro ${c.giorni} giorni` : ""}${c.evidenza ? ` · evidenza: ${tvE(c.evidenza)}` : ""}${(c.dipende || []).length ? ` · dopo il compito ${(c.dipende || []).map(d => d + 1).join(", ")}` : ""}${(c.coinvolte || []).length ? ` · coinvolte: ${(c.coinvolte || []).map(tvE).join(", ")}` : ""}</small></span><button type="button" class="btn sm ghost tv-pib" data-tvact="pedit|${i}">✎ Modifica</button></div>`;
  return `<div class="tv-prop"><h3>Proposta del coordinatore</h3><p class="sub">Correggete a mano quello che serve (funzione, testo, giorni, dipendenze), togliete la spunta ai compiti da scartare, poi create i compiti.</p>${prop.sintesi ? `<p>${tvE(prop.sintesi)}</p>` : ""}${prop.compiti.map(voce).join("")}
      <div class="gp-btns"><button type="button" class="btn primary" data-tvact="propok|${tvE(t.id)}">Crea i compiti scelti (${prop.compiti.filter(c => c.ok !== false).length})</button><button type="button" class="btn" data-tvact="padd">+ Aggiungi un compito alla proposta</button><button type="button" class="btn ghost" data-tvact="propno">Scarta</button></div></div>`;
}

/* ---------- chat generale a tutto schermo ---------- */
function tvElementi(t) {
  const G = [], C = TV.compiti[t.id] || [], reg = {}, o = t.origine || {};
  const stato = s => (TV_STATI.find(x => x[0] === s) || TV_STATI[0])[1];
  if (C.length) { G.push({ g: "Compiti del tavolo", cols: ["Funzione", "Compito", "Stato", "Scadenza"], righe: C.map(c => ({ id: "c:" + c.id, tipo: "compito", titolo: c.funzione, celle: [c.funzione, c.titolo, stato(c.stato), c.scad ? fmtD(c.scad) : "—"], testo: `${c.titolo} (${c.funzione}, ${stato(c.stato)}${c.scad ? ", entro " + fmtD(c.scad) : ""})` })) }); }
  const P = TV.prop && TV.prop.tid === t.id ? TV.prop : null;
  if (P) G.push({ g: "Proposta del coordinatore", cols: ["#", "Funzione", "Compito", "Giorni"], righe: P.compiti.map((c, i) => ({ id: "p:" + i, tipo: "proposta", titolo: `compito ${i + 1}`, celle: [String(i + 1), c.funzione, c.titolo, c.giorni ? String(c.giorni) : "—"], testo: `${c.funzione}: ${c.titolo}${c.descr ? " — " + c.descr : ""}` })) });
  if (o.tipo === "gap" && typeof GP !== "undefined") { const g = (GP.gap || []).find(x => x.id === o.id);
    if (g) { const voci = [{ id: "g:descr", tipo: "origine", titolo: "Descrizione del gap", testo: g.descr || g.titolo }];
      if (g.fonteRif || g.norma) voci.push({ id: "g:rif", tipo: "origine", titolo: "Riferimento", testo: [g.norma, g.fonteRif].filter(Boolean).join(" · ") });
      String(g.soluzioni || "").split("\n").map(s => s.replace(/^\s*[-*]\s*/, "").trim()).filter(Boolean).forEach((s, i) => voci.push({ id: "g:sol" + i, tipo: "origine", titolo: "Soluzione " + (i + 1), testo: s }));
      G.push({ g: "Dal gap", voci });
      if ((g.azioni || []).length) G.push({ g: "Azioni di rimedio del gap", cols: ["Azione", "Responsabile", "Scadenza", "Stato"], righe: g.azioni.map((x, i) => ({ id: "ga:" + i, tipo: "azione", titolo: x.resp || "", celle: [x.t, x.resp || "—", x.scad ? fmtD(x.scad) : "—", x.stato || "—"], testo: `${x.t}${x.resp ? " (" + x.resp + ")" : ""}` })) }); } }
  if (o.tipo === "ra") { const r = typeof window.__raCorrente === "function" ? window.__raCorrente() : null;
    if (r && r.id === o.id && (r.adem || []).length) G.push({ g: "Adempimenti del risk assessment", cols: ["Adempimento", "Art.", "Rischio"], righe: r.adem.slice(0, 120).map(x => ({ id: "ra:" + x.id, tipo: "adempimento", titolo: x.art ? "art. " + x.art : "", celle: [x.titolo, x.art || "—", x.liv], testo: `${x.titolo}${x.art ? " (art. " + x.art + ")" : ""} · rischio: ${x.liv}` })) });
    else G.push({ g: "Dal risk assessment", voci: [{ id: "ra:tit", tipo: "origine", titolo: "Risk assessment", testo: o.titolo || "" }, ...(o.ambiti || []).map((a, i) => ({ id: "ra:a" + i, tipo: "origine", titolo: "Ambito", testo: a }))], nota: "Aprite il risk assessment nella sua sezione per trascinare qui anche i singoli adempimenti." }); }
  if (t.descr) G.push({ g: "Il tema", voci: [{ id: "t:descr", tipo: "origine", titolo: "Descrizione del tavolo", testo: t.descr }] });
  for (const g of G) {
    for (const r of g.righe || []) { reg[r.id] = r; (g.cols || []).forEach((cn, j) => { reg[r.id + "#" + j] = { id: r.id, tipo: "cella", titolo: `${cn} · ${g.g}`, testo: r.celle[j] }; }); }
    for (const v of g.voci || []) reg[v.id] = v;
  }
  (TV.msg[t.id] || []).forEach(m => reg["m:" + m.id] = { id: "m:" + m.id, tipo: "msg", titolo: m.tipo === "agente" ? "Coordinatore" : (m.nome || m.funzione), testo: m.testo });
  TV.el = reg; return G;
}
function tvChatFs(t) {
  tvSubMsg(t.id); tvSubCompiti(t.id);
  const G = tvElementi(t), cit = TV.cit[t.id] || [], largo = window.innerWidth > 760;
  const gruppo = g => `<div class="tv-eg"><h4>${tvE(g.g)}</h4>${g.righe ? `<div class="tv-etw"><table class="tv-et"><thead><tr>${g.cols.map(c => `<th>${tvE(c)}</th>`).join("")}<th aria-label="Cita"></th></tr></thead><tbody>${g.righe.map(r => `<tr draggable="true" data-tvel="${tvE(r.id)}">${r.celle.map((c, j) => `<td draggable="true" data-tvel="${tvE(r.id)}#${j}" title="Trascinate la cella o la riga nella chat">${tvE(c)}</td>`).join("")}<td class="tv-etq"><button type="button" class="tv-mq" data-tvcita="${tvE(r.id)}" aria-label="Commenta questa riga">❝</button></td></tr>`).join("")}</tbody></table></div>` : ""}
      ${(g.voci || []).map(v => `<div class="tv-ev" draggable="true" data-tvel="${tvE(v.id)}"><span><small>${tvE(v.titolo)}</small>${tvE(String(v.testo).slice(0, 220))}${String(v.testo).length > 220 ? "…" : ""}</span><button type="button" class="tv-mq" data-tvcita="${tvE(v.id)}" aria-label="Commenta">❝</button></div>`).join("")}${g.nota ? `<p class="sub">${tvE(g.nota)}</p>` : ""}</div>`;
  return `<div class="tv-fs" role="dialog" aria-modal="true" aria-label="Chat generale del tavolo">
    <header class="tv-fsh"><button type="button" class="vpback" data-tvact="chiudichat">‹ ${TV.ov ? "Torna al tavolo" : "Torna ai compiti"}</button><div class="tv-fst"><small>Chat generale</small><b>${tvE(t.titolo)}</b></div><span class="tv-chips">${(t.funzioni || []).map(f => `<span class="fchip">${tvE(f)}</span>`).join("")}</span><button type="button" class="btn sm ghost" data-tvact="riep|${tvE(t.id)}" ${TV.busy.riep ? "disabled" : ""}>${TV.busy.riep ? "Riassumo…" : "Riepilogo"}</button><button type="button" class="tv-x" data-tvact="chiudichat" aria-label="Chiudi la chat">×</button></header>
    <div class="tv-fsg"><details class="tv-fsel" ${largo || TV.elApri ? "open" : ""}><summary>Elementi da commentare <span class="sub">trascinateli nella chat o premete ❝</span></summary>${G.length ? G.map(gruppo).join("") : `<p class="sub">Nessun elemento: quando ci sono compiti, proposte o dati del tema li trovate qui.</p>`}<p class="sub tv-eghint">Potete anche selezionare un testo qualsiasi e trascinarlo nella chat.</p></details>
      <main class="tv-fsm" data-tvdrop="${tvE(t.id)}"><div class="tv-msgs big" data-tvmsgbox="${tvE(t.id)}|">${tvMsgList(t.id, null, true)}</div><div class="tv-drophint" aria-hidden="true">Rilasciate qui per commentare</div>
        <form class="tv-send tv-fssend" data-tvsend="${tvE(t.id)}|">${cit.length ? `<div class="tv-cits">${cit.map((r, i) => tvRifHTML(r, i, true)).join("")}</div>` : ""}<div class="tv-sendrow"><textarea name="t" rows="2" data-tvbozza="${tvE(t.id)}" placeholder="Scrivete a tutte le funzioni… @ per taggare una funzione o una persona, @coordinatore per Claude" aria-label="Messaggio">${tvE(TV.bozza[t.id] || "")}</textarea><button class="btn primary" type="submit" ${TV.busy.chat ? "disabled" : ""}>${TV.busy.chat ? "…" : "Invia"}</button></div></form></main></div></div>`;
}

/* ---------- pannello sopra la pagina ---------- */
function tvOvRender() {
  let el = document.getElementById("tv-ov");
  if (!TV.ov && !TV.chatFs) { if (el) el.remove(); document.documentElement.classList.remove("tv-lock"); tvMpopChiudi(); return; }
  const L = TV.lista || [], id = TV.chatFs || TV.ov, t = L.find(x => x.id === id);
  if (!el) { el = document.createElement("div"); el.id = "tv-ov"; document.body.appendChild(el); }
  document.documentElement.classList.add("tv-lock");
  const sc = el.querySelector(".tv-ovp,.tv-fsel"), st = sc ? sc.scrollTop : 0, mb = el.querySelector(".tv-msgs.big"), mst = mb ? mb.scrollHeight - mb.scrollTop - mb.clientHeight : 0;
  if (!t) { el.innerHTML = `<div class="tv-ovp"><div class="tv-ovbar"><span>Tavolo</span><button type="button" class="tv-x" data-tvact="chiudiov" aria-label="Chiudi">×</button></div><div class="wrap loading">${TV.lista ? "Tavolo non trovato." : "Carico il tavolo…"}</div></div>`; return; }
  if (TV.chatFs) { tvLS.s("tv_letto_" + t.id, tvOra()); el.innerHTML = tvChatFs(t); const m = el.querySelector(".tv-msgs.big"); if (m) m.scrollTop = mb && mst > 80 ? m.scrollHeight - m.clientHeight - mst : m.scrollHeight; }
  else el.innerHTML = `<div class="tv-ovp" role="dialog" aria-modal="true" aria-label="Tavolo tra funzioni"><div class="tv-ovbar"><span>Tavolo tra funzioni</span><button type="button" class="tv-x" data-tvact="chiudiov" aria-label="Chiudi">×</button></div><div class="tv-wrap tv-ovb">${tvTavolo(t)}</div></div>`;
  const sc2 = el.querySelector(".tv-ovp,.tv-fsel"); if (sc2 && st) sc2.scrollTop = st;
}
function tvChiudiTop() {
  if (TV.chatFs) { TV.chatFs = null; tvMpopChiudi(); if (TV.ov) tvOvRender(); else { tvOvRender(); if (S.view === "compiti") render(); } return true; }
  if (TV.ov) { TV.ov = null; tvOvRender(); if (S.view === "gap") render(); return true; }
  return false;
}
function tvCita(tid, r) {
  if (!r) return; if (TV.chatFs !== tid) { TV.chatFs = tid; TV.apri = tid; } const L = TV.cit[tid] = TV.cit[tid] || [];
  if (L.some(x => x.id && x.id === r.id && x.testo === r.testo)) return; if (L.length >= 5) { toast("Al massimo 5 riferimenti per messaggio."); return; }
  L.push({ tipo: r.tipo, id: r.id || "", titolo: String(r.titolo || "").slice(0, 80), testo: String(r.testo || "").slice(0, 500) });
  tvOvRender(); const ta = document.querySelector("#tv-ov textarea[data-tvbozza]"); if (ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
}

/* ---------- @ menzioni: suggerimenti mentre si scrive ---------- */
function tvMpopChiudi() { const p = document.getElementById("tv-mpop"); if (p) p.remove(); TV.mpop = null; }
function tvMpopApri(ta) {
  const pos = ta.selectionStart, prima = ta.value.slice(0, pos), m = prima.match(/(^|\s)@([^\s@][^@\n]{0,28})?$/);
  if (!m) { tvMpopChiudi(); return; }
  const q = (m[2] || "").toLowerCase(), tid = (ta.form?.dataset.tvsend || "").split("|")[0], t = (TV.lista || []).find(x => x.id === tid);
  const L = tvTaggabili(t).filter(x => !q || x.label.toLowerCase().startsWith(q) || x.label.toLowerCase().includes(" " + q) || (q.length > 2 && x.label.toLowerCase().includes(q))).slice(0, 8);
  if (!L.length) { tvMpopChiudi(); return; }
  TV.mpop = { ta, L, i: Math.min(TV.mpop && TV.mpop.ta === ta ? TV.mpop.i : 0, L.length - 1), inizio: pos - (m[2] || "").length - 1 };
  let p = document.getElementById("tv-mpop"); if (!p) { p = document.createElement("div"); p.id = "tv-mpop"; p.setAttribute("role", "listbox"); document.body.appendChild(p); }
  p.innerHTML = L.map((x, i) => `<button type="button" role="option" aria-selected="${i === TV.mpop.i}" data-tvmsel="${i}"><span class="tv-mk ${x.k}">${x.k === "f" ? "Funzione" : x.k === "u" ? "Persona" : "Claude"}</span><b>@${tvE(x.label)}</b><small>${tvE(x.sub || "")}</small></button>`).join("");
  const r = ta.getBoundingClientRect(), h = Math.min(320, L.length * 44 + 10);
  p.style.left = Math.max(8, Math.min(r.left, window.innerWidth - 330)) + "px"; p.style.top = (r.top - h - 6 > 8 ? r.top - h - 6 : r.bottom + 6) + "px"; p.style.width = Math.min(320, window.innerWidth - 16) + "px";
}
function tvMpopScegli(i) {
  const M = TV.mpop; if (!M) return; const x = M.L[i], ta = M.ta; if (!x) return;
  const fine = ta.selectionStart, nuovo = ta.value.slice(0, M.inizio) + "@" + x.label + " " + ta.value.slice(fine);
  ta.value = nuovo; const c = M.inizio + x.label.length + 2; ta.focus(); ta.setSelectionRange(c, c);
  if (ta.dataset.tvbozza) TV.bozza[ta.dataset.tvbozza] = ta.value; tvMpopChiudi();
}
function tvMenzioniDa(testo, t) { const s = testo.toLowerCase(); return tvTaggabili(t).filter(x => s.includes("@" + x.label.toLowerCase())).map(x => ({ k: x.k, v: x.v, label: x.label })); }

/* ---------- coordinatore (Claude) ---------- */
async function tvContesto(t) {
  const ctx = { titolo: t.titolo, descrizione: t.descr || "", funzioni: t.funzioni || [], collegato_a: tvAree(t).map(k => tvAreaNome(k, t)) };
  if (t.origine?.tipo === "gap" && typeof GP !== "undefined") { const g = (GP.gap || []).find(x => x.id === t.origine.id);
    if (g) { ctx.gap = { titolo: g.titolo, descrizione: g.descr, origine: g.fonte, riferimento: g.fonteRif, norma: g.norma, gravita: g.gravita, scadenza: g.scadenza, soluzioni: g.soluzioni, azioni: (g.azioni || []).map(x => x.t) };
      const docs = (g.documenti || []).map(d => (GP.bib || []).find(b => b.id === d)).filter(Boolean); ctx.documenti = [];
      for (const d of docs.slice(0, 3)) { let estratto = ""; try { const s = await S.db.doc(tvBase() + "biblio_testi/" + d.id).get(); if (s.exists) estratto = String(s.data().testo || "").slice(0, 5000); } catch (e) {} ctx.documenti.push({ titolo: d.titolo, tipo: d.tipo, owner: d.owner, sintesi: d.sintesi, estratto }); } } }
  if (t.origine?.tipo === "ra") { const r = typeof window.__raCorrente === "function" ? window.__raCorrente() : null;
    ctx.risk_assessment = { titolo: t.origine.titolo, ambiti: t.origine.ambiti || [], adempimenti: r && r.id === t.origine.id ? (r.adem || []).slice(0, 60).map(x => ({ adempimento: x.titolo, art: x.art, rischio: x.liv })) : undefined }; }
  return ctx;
}
async function tvCoordina(t) {
  const sample = window.claude && await window.claude.use("sample"); if (!sample) { toast("Claude non è disponibile in questa vista."); return; }
  TV.busy.coord = 1; tvR();
  try {
    const ctx = await tvContesto(t), gia = (TV.compiti[t.id] || []).map(c => ({ funzione: c.funzione, titolo: c.titolo, stato: c.stato }));
    const j = await sample.json(REGOLA_DATI + `Sei il coordinatore dei lavori tra le funzioni di una banca italiana. Dividi il lavoro necessario a chiudere il tema qui sotto in compiti chiari, uno o più per funzione.
Rispondi SOLO con JSON: {"sintesi":"una frase su come è diviso il lavoro","compiti":[{"funzione":"una tra quelle dell'elenco","titolo":"verbo + oggetto, max 80 caratteri","descr":"cosa fare in concreto, 1-2 frasi","giorni":numero di giorni per completarlo,"dipende":[indici dei compiti che devono finire prima],"evidenza":"documento o registrazione da produrre","coinvolte":["altre funzioni da sentire"]}]}
Regole: 3-8 compiti; il responsabile è sempre una sola funzione; metti per primi i compiti che sbloccano gli altri; includi la Compliance per la verifica finale se il tema è normativo; non duplicare compiti già esistenti.
FUNZIONI: ${FUNZIONI.join(", ")}
COMPITI GIÀ ESISTENTI: ${JSON.stringify(gia)}
TEMA (JSON): ${JSON.stringify(ctx).replace(/</g, "\\u003c")}`, { modelTier: "default" });
    const L = Array.isArray(j?.compiti) ? j.compiti.filter(c => c && c.titolo && FUNZIONI.includes(c.funzione)) : [];
    if (!L.length) throw new Error("vuoto"); TV.prop = { tid: t.id, sintesi: j.sintesi || "", compiti: L }; TV.propEdit = null;
  } catch (e) { toast(e && e.code === "not_granted" ? "Non avete autorizzato la pagina a usare Claude." : "Il coordinatore non è riuscito a proporre i compiti. Riprovate."); }
  delete TV.busy.coord; tvR();
}
async function tvPropOk(t) {
  const P = TV.prop; if (!P) return; const scelti = P.compiti.map((c, i) => ({ c, i })).filter(x => x.c.ok !== false && String(x.c.titolo || "").trim()), base = (TV.compiti[t.id] || []).length, ids = {};
  if (!scelti.length) { toast("Nessun compito scelto."); return; }
  scelti.forEach(({ i }) => ids[i] = tvId());
  for (const [k, { c, i }] of scelti.entries()) {
    const scad = c.giorni ? addDays(oggiISO(), Math.max(1, +c.giorni || 15)) : "";
    await tvScrivi(`tavoli/${t.id}/compiti/${ids[i]}`, { funzione: c.funzione, titolo: c.titolo, descr: c.descr || "", scad, stato: "da fare", ordine: base + k, dipende: (c.dipende || []).map(d => ids[d]).filter(Boolean), evidenza: c.evidenza || "", coinvolte: (c.coinvolte || []).filter(f => FUNZIONI.includes(f)), creato: tvOra() });
  }
  const funz = [...new Set([...(t.funzioni || []), ...scelti.map(x => x.c.funzione)])];
  await tvScrivi(`tavoli/${t.id}`, { funzioni: funz, agg: tvOra() }, true);
  await tvMsg(t.id, `Creati ${scelti.length} compiti: ${[...new Set(scelti.map(x => x.c.funzione))].join(", ")}. Ogni funzione trova i suoi in «I miei compiti».`, { tipo: "sistema", funzione: "Sistema" });
  TV.prop = null; TV.propEdit = null; tvR();
}
async function tvChiediAgente(t, domanda, riepilogo, rif) {
  const sample = window.claude && await window.claude.use("sample"); if (!sample) { toast("Claude non è disponibile in questa vista."); return; }
  TV.busy[riepilogo ? "riep" : "chat"] = 1; tvR();
  try {
    const ctx = await tvContesto(t), C = (TV.compiti[t.id] || []).map(c => ({ funzione: c.funzione, titolo: c.titolo, stato: c.stato, scadenza: c.scad, richiesta: c.richiesta?.stato === "aperta" ? c.richiesta.testo : undefined }));
    const M = (TV.msg[t.id] || []).slice(-40).map(m => ({ da: m.tipo === "agente" ? "coordinatore" : m.funzione + (m.nome ? " (" + m.nome + ")" : ""), compito: m.compito ? (TV.compiti[t.id] || []).find(c => c.id === m.compito)?.titolo : undefined, riferimenti: (m.rif || []).map(r => r.testo).join(" | ") || undefined, testo: String(m.testo).slice(0, 600) }));
    const r = await sample(REGOLA_DATI + `Sei il coordinatore dei lavori tra funzioni di una banca. ${riepilogo ? "Fai il punto della situazione del tavolo: cosa è fatto, cosa è in ritardo o bloccato e perché, prossimi passi per funzione." : "Rispondi alla domanda posta nella chat del tavolo."}
Formato: frasi brevi, elenchi con "- ", le cose importanti in **grassetto**; massimo 200 parole. Basati solo sui dati forniti.
TEMA: ${JSON.stringify(ctx).replace(/</g, "\\u003c")}
COMPITI: ${JSON.stringify(C).replace(/</g, "\\u003c")}
ULTIMI MESSAGGI: ${JSON.stringify(M).replace(/</g, "\\u003c")}
${riepilogo ? "" : "DOMANDA: " + domanda + ((rif || []).length ? "\nELEMENTI CITATI NELLA DOMANDA: " + JSON.stringify(rif.map(x => x.testo)).replace(/</g, "\\u003c") : "")}`, { modelTier: "default" });
    await tvMsg(t.id, (r && r.text || "").trim() || "Non ho una risposta.", { tipo: "agente", funzione: "Coordinatore" });
  } catch (e) { toast("Il coordinatore non ha risposto. Riprovate."); }
  delete TV.busy.chat; delete TV.busy.riep; tvR();
}

/* ---------- eventi ---------- */
document.addEventListener("click", async e => {
  const ms = e.target.closest?.("[data-tvmsel]"); if (ms) { e.preventDefault(); tvMpopScegli(+ms.dataset.tvmsel); return; }
  if (TV.mpop && !e.target.closest?.("#tv-mpop")) tvMpopChiudi();
  if (e.target.closest?.("#tv-ov [data-door]")) { TV.ov = null; TV.chatFs = null; tvOvRender(); return; }
  const mn = e.target.closest?.("[data-tvmenu]"); document.querySelectorAll(".tv-menul:not([hidden])").forEach(m => { if (!mn || m.previousElementSibling !== mn) m.hidden = true; });
  if (mn) { const m = mn.nextElementSibling; m.hidden = !m.hidden; mn.setAttribute("aria-expanded", String(!m.hidden)); return; }
  if (e.target.closest?.(".tv-menul button")) e.target.closest(".tv-menul").hidden = true;
  const pp = e.target.closest?.("[data-tvpop]");
  if (!pp && TV.popAperto && !e.target.closest?.(".tv-chipw,#tv-ov")) { TV.popAperto = null; document.querySelectorAll(".tv-pop:not([hidden])").forEach(p => { p.hidden = true; p.previousElementSibling?.setAttribute("aria-expanded", "false"); }); }
  if (pp) { const p = pp.nextElementSibling, ap = p.hidden; document.querySelectorAll(".tv-pop:not([hidden])").forEach(x => x.hidden = true); p.hidden = !ap; pp.setAttribute("aria-expanded", String(ap)); TV.popAperto = ap ? pp.dataset.tvpop : null; return; }
  const lf = e.target.closest?.("[data-lvf]"); if (lf) { TV.lvF = lf.dataset.lvf; render(); return; }
  const lg = e.target.closest?.("[data-lvgap]"); if (lg) { if (typeof GP !== "undefined") GP.apri = lg.dataset.lvgap; location.hash = "gap"; return; }
  if (e.target.closest?.("[data-tvdescr]")) { TV.descr = !TV.descr; tvR(); return; }
  const el = e.target.closest?.("[data-tvact],[data-tvapri],[data-tvov],[data-tvvista],[data-tvthread],[data-tvnfun],[data-tvnftema],[data-tvreq],[data-gptavolo],[data-tvanew],[data-tvvai],[data-tvcita],[data-tvcitamsg],[data-tvcitx],[data-tvrif],[data-tvcco],[data-tvpec],[data-tvped],[data-tvtef],[data-tvtet]"); if (!el) return; const d = el.dataset;
  if (d.gptavolo) { const g = (GP.gap || []).find(x => x.id === d.gptavolo); tvDaGap(g); return; }
  if (d.tvov) { tvApri(d.tvov, { chat: !!d.tvchat, thread: d.tvthr || null }); return; }
  if (d.tvvai) { tvVai(d.tvvai); return; }
  if (d.tvanew != null) { TV.aNuovo = d.tvanew || null; tvAreeAgg(); setTimeout(() => document.querySelector(`[data-tvanf] input[name=titolo]`)?.focus(), 30); return; }
  if (d.tvcita) { const tid = TV.chatFs; if (tid) tvCita(tid, TV.el[d.tvcita]); return; }
  if (d.tvcitamsg) { const tid = TV.chatFs; if (tid) tvCita(tid, TV.el["m:" + d.tvcitamsg]); return; }
  if (d.tvcitx != null) { const L = TV.cit[TV.chatFs] || []; L.splice(+d.tvcitx, 1); tvOvRender(); return; }
  if (d.tvrif) { const box = document.querySelector(`#tv-ov .tv-fsel [data-tvel="${CSS.escape(d.tvrif)}"]`);
    if (box) { const det = box.closest("details"); if (det) det.open = true; box.scrollIntoView({ block: "center", behavior: "smooth" }); box.classList.remove("tv-flash"); void box.offsetWidth; box.classList.add("tv-flash"); }
    else if (d.tvrif.startsWith("c:") && !TV.chatFs) { TV.thread = d.tvrif.slice(2); tvR(); }
    return; }
  if (d.tvvista) { TV.vista = d.tvvista; if (d.tvvista !== "tavolo") TV.thread = null; render(); return; }
  if (d.tvapri && !e.target.closest(".tv-comp")) { TV.apri = d.tvapri; TV.vista = "tavolo"; TV.thread = d.tvthread || null; if (location.hash !== "#compiti") location.hash = "compiti"; else render(); window.scrollTo(0, 0); return; }
  if (d.tvthread) { TV.thread = TV.thread === d.tvthread ? null : d.tvthread; TV.chiedi = null; TV.conf = null; TV.cedit = null; tvR(); if (TV.thread && window.innerWidth < 900) setTimeout(() => document.querySelector(".tv-det")?.scrollIntoView({ block: "start", behavior: "smooth" }), 50); return; }
  if (d.tvnfun) { const s = new Set(TV.nuovo.funzioni || []); s.has(d.tvnfun) ? s.delete(d.tvnfun) : s.add(d.tvnfun); TV.nuovo.funzioni = [...s]; render(); return; }
  if (d.tvnftema) { const s = new Set(TV.nuovo.temi || []); s.has(d.tvnftema) ? s.delete(d.tvnftema) : s.add(d.tvnftema); TV.nuovo.temi = [...s]; render(); return; }
  if (d.tvtef && TV.tedit) { const s = new Set(TV.tedit.funzioni); s.has(d.tvtef) ? s.delete(d.tvtef) : s.add(d.tvtef); TV.tedit.funzioni = [...s]; tvR(); return; }
  if (d.tvtet && TV.tedit) { const s = new Set(TV.tedit.temi); s.has(d.tvtet) ? s.delete(d.tvtet) : s.add(d.tvtet); TV.tedit.temi = [...s]; tvR(); return; }
  if (d.tvcco) { const [cid, f] = d.tvcco.split("|"), c = (TV.compiti[TV.apri] || []).find(x => x.id === cid); if (!c) return; const s = new Set(c.coinvolte || []); s.has(f) ? s.delete(f) : s.add(f); c.coinvolte = [...s]; tvScrivi(`tavoli/${TV.apri}/compiti/${cid}`, { coinvolte: c.coinvolte }, true); tvR(); return; }
  if (d.tvpec && TV.prop) { const [i, f] = d.tvpec.split("|"), c = TV.prop.compiti[+i]; const s = new Set(c.coinvolte || []); s.has(f) ? s.delete(f) : s.add(f); c.coinvolte = [...s]; tvR(); return; }
  if (d.tvped && TV.prop) { const [i, j] = d.tvped.split("|").map(Number), c = TV.prop.compiti[i]; const s = new Set(c.dipende || []); s.has(j) ? s.delete(j) : s.add(j); c.dipende = [...s].sort((a, b) => a - b); tvR(); return; }
  if (d.tvreq) { const [a, cid] = d.tvreq.split("|"), t = TV.lista.find(x => x.id === TV.apri), c = (TV.compiti[TV.apri] || []).find(x => x.id === cid); if (!t || !c) return;
    await tvScrivi(`tavoli/${t.id}/compiti/${cid}`, { richiesta: { ...c.richiesta, stato: a === "ok" ? "accettata" : "rifiutata", decisa: tvOra() } }, true);
    tvMsg(t.id, `Richiesta di modifica di ${c.richiesta.funzione} ${a === "ok" ? "accettata: il compito va aggiornato" : "rifiutata"}.`, { tipo: "sistema", funzione: "Sistema", compito: cid }); return; }
  if (!d.tvact) return; const [a, x] = d.tvact.split("|"), LL = TV.lista || [], t = LL.find(y => y.id === (x && LL.some(z => z.id === x) ? x : TV.apri));
  if (a === "chiudiov" || a === "chiudichat") { tvChiudiTop(); return; }
  if (a === "vaicompiti") { const id = TV.ov; TV.ov = null; TV.chatFs = null; tvOvRender(); if (id) { TV.apri = id; TV.vista = "tavolo"; } else TV.vista = "tavoli"; if (location.hash !== "#compiti") location.hash = "compiti"; else render(); window.scrollTo(0, 0); return; }
  if (a === "cambiafunz") { TV.cambia = true; render(); return; }
  if (a === "salvame") { const n = document.querySelector("[data-tvnome]"), f = document.querySelector("[data-tvfunz]"); const nf = (f && f.value) || TV.mia; if (!nf) { toast("Scegliete la vostra funzione."); return; } TV.nome = (n && n.value.trim()) || TV.nome; TV.mia = nf; TV.fzTmp = null; TV.nomeTmp = null; TV.cambia = false;
    if (S.uid) { try { await S.db.doc(`data/users/${S.uid}/profilo`).set({ funzione: TV.mia, nome: TV.nome || "" }); } catch (er) {} } render(); return; }
  if (a === "nuovo") { TV.nuovo = { funzioni: TV.mia ? [TV.mia] : [], temi: [] }; render(); return; }
  if (a === "annulla") { TV.nuovo = null; render(); return; }
  if (a === "crea") { const n = TV.nuovo; if (!n || !String(n.titolo || "").trim()) { toast("Scrivete il titolo del tavolo."); return; }
    const id = await tvCrea({ titolo: n.titolo, descr: n.descr || "", funzioni: n.funzioni || [], aree: (n.temi || []).map(k => "tema:" + k), origine: { tipo: "progetto" } });
    if (id) { TV.nuovo = null; TV.apri = id; TV.vista = "tavolo"; render(); } return; }
  if (a === "padd" && TV.prop) { TV.prop.compiti.push({ funzione: TV.mia || FUNZIONI[0], titolo: "Nuovo compito", descr: "", giorni: 15, evidenza: "", coinvolte: [], dipende: [] }); TV.propEdit = TV.prop.compiti.length - 1; tvR(); return; }
  if (a === "cedit") { TV.cedit = TV.cedit === x ? null : x; TV.conf = null; tvR(); return; }
  if (a === "pedit") { TV.propEdit = TV.propEdit === +x ? null : +x; tvR(); return; }
  if (a === "pdel" && TV.prop) { const i = +x; TV.prop.compiti.splice(i, 1); TV.prop.compiti.forEach(c => c.dipende = (c.dipende || []).filter(dd => dd !== i).map(dd => dd > i ? dd - 1 : dd)); TV.propEdit = null; tvR(); return; }
  if (a === "propno") { TV.prop = null; TV.propEdit = null; tvR(); return; }
  if (a === "tannulla") { TV.tedit = null; tvR(); return; }
  if (!t) return;
  if (a === "chat") { TV.chatFs = t.id; TV.apri = t.id; tvOvRender(); setTimeout(() => document.querySelector("#tv-ov textarea[data-tvbozza]")?.focus(), 50); return; }
  if (a === "tedit") { TV.tedit = { tid: t.id, titolo: t.titolo, descr: t.descr || "", funzioni: [...(t.funzioni || [])], temi: tvAree(t).filter(k => k.startsWith("tema:")).map(k => k.slice(5)) }; tvR(); return; }
  if (a === "tsalva" && TV.tedit) { const ed = TV.tedit; if (!ed.titolo.trim()) { toast("Il titolo non può essere vuoto."); return; }
    const aree = [...tvAree(t).filter(k => !k.startsWith("tema:")), ...ed.temi.map(k => "tema:" + k)];
    if (await tvScrivi(`tavoli/${t.id}`, { titolo: ed.titolo.trim(), descr: ed.descr, funzioni: ed.funzioni, aree, agg: tvOra() }, true)) { TV.tedit = null; tvMsg(t.id, "Tavolo modificato (titolo, funzioni o sezioni collegate).", { tipo: "sistema", funzione: "Sistema" }); tvR(); } return; }
  if (a === "coord") { tvCoordina(t); return; }
  if (a === "propok") { tvPropOk(t); return; }
  if (a === "riep") { tvChiediAgente(t, "", true); return; }
  if (a === "addc") { const id = tvId(); if (await tvScrivi(`tavoli/${t.id}/compiti/${id}`, { funzione: TV.mia || (t.funzioni || [])[0] || FUNZIONI[0], titolo: "Nuovo compito", descr: "", scad: "", stato: "da fare", ordine: (TV.compiti[t.id] || []).length, dipende: [], evidenza: "", coinvolte: [], creato: tvOra() })) { TV.thread = id; tvR(); } return; }
  if (a === "delc") { if (TV.conf !== x) { TV.conf = x; tvR(); return; } TV.conf = null; try { await S.db.doc(`${tvBase()}tavoli/${t.id}/compiti/${x}`).delete(); TV.thread = null; } catch (er) { toast("Non riesco a eliminare il compito."); } return; }
  if (a === "chiedimod") { TV.chiedi = TV.chiedi === x ? null : x; tvR(); return; }
  if (a === "chiudi") { const chiudo = t.stato !== "chiuso"; await tvScrivi(`tavoli/${t.id}`, { stato: chiudo ? "chiuso" : "aperto", agg: tvOra() }, true); tvMsg(t.id, chiudo ? "Tavolo chiuso." : "Tavolo riaperto.", { tipo: "sistema", funzione: "Sistema" });
    if (chiudo && t.origine?.tipo === "gap" && typeof gpAgg === "function") { const a2 = tvAvanz(t.id); if (a2.n && a2.f === a2.n) toast("Tutti i compiti sono fatti: potete chiudere anche il gap nel Registro dei gap."); } return; }
});
document.addEventListener("submit", async e => {
  const f = e.target; if (!f.dataset) return;
  if (f.dataset.tvsend) { e.preventDefault(); tvMpopChiudi(); const [tid, cid] = f.dataset.tvsend.split("|"), ta = f.querySelector("textarea"), txt = ta.value.trim(), rif = cid ? [] : (TV.cit[tid] || []);
    if (!txt && !rif.length) return; if (!TV.mia && !S.isEditor) { toast("Dite prima chi siete (nome e funzione) in Compiti e tavoli."); return; }
    const t = TV.lista.find(x => x.id === tid), menz = tvMenzioniDa(txt, t);
    ta.value = ""; delete TV.bozza[tid]; TV.cit[tid] = []; if (rif.length) tvOvRender();
    await tvMsg(tid, txt || "(vedi riferimento)", { compito: cid || null, rif, menzioni: menz });
    if (/@coordinatore/i.test(txt) && t) tvChiediAgente(t, txt.replace(/@coordinatore/ig, "").trim(), false, rif); return; }
  if (f.dataset.tvreqsend) { e.preventDefault(); const cid = f.dataset.tvreqsend, txt = f.querySelector("textarea").value.trim(); if (!txt) return;
    await tvScrivi(`tavoli/${TV.apri}/compiti/${cid}`, { richiesta: { testo: txt, funzione: tvMia(), uid: S.uid || "", stato: "aperta", quando: tvOra() } }, true);
    tvMsg(TV.apri, `Richiesta di modifica: ${txt}`, { compito: cid }); TV.chiedi = null; tvR(); return; }
  if (f.dataset.tvanf) { e.preventDefault(); const cfg = TV.box[f.dataset.tvanf], titolo = f.titolo.value.trim(); if (!cfg || !cfg.nuovo || !titolo) return;
    const id = await tvCrea({ titolo, descr: f.descr.value.trim(), origine: cfg.nuovo.origine, aree: cfg.nuovo.aree, msg: `Tavolo aperto da ${cfg.nuovo.origine?.titolo ? "«" + cfg.nuovo.origine.titolo + "»" : "una sezione del sito"}. Il coordinatore può proporre la divisione dei compiti tra le funzioni.` });
    if (id) { TV.aNuovo = null; tvAreeAgg(); tvApri(id); } return; }
});
document.addEventListener("keydown", e => {
  if (TV.mpop && document.getElementById("tv-mpop")) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); TV.mpop.i = (TV.mpop.i + (e.key === "ArrowDown" ? 1 : -1) + TV.mpop.L.length) % TV.mpop.L.length; tvMpopApri(TV.mpop.ta); return; }
    if (e.key === "Enter" || e.key === "Tab") { e.preventDefault(); tvMpopScegli(TV.mpop.i); return; }
    if (e.key === "Escape") { e.preventDefault(); tvMpopChiudi(); return; }
  }
  if (e.key === "Escape") { const m = document.querySelector(".tv-menul:not([hidden]),.tv-pop:not([hidden])"); if (m) { m.hidden = true; TV.popAperto = null; e.preventDefault(); return; } }
  if (e.key === "Escape" && (TV.ov || TV.chatFs) && !e.target.closest?.(".tv-edit")) { if (tvChiudiTop()) e.preventDefault(); return; }
  if (e.key === "Enter" && !e.shiftKey && e.target.matches?.(".tv-send textarea")) { e.preventDefault(); e.target.form?.requestSubmit(); }
});
let tvTmr = {};
document.addEventListener("input", e => {
  const t = e.target, d = t.dataset || {};
  if (t.matches?.(".tv-send textarea")) { if (d.tvbozza) TV.bozza[d.tvbozza] = t.value; tvMpopApri(t); return; }
  if (t.id === "tv-q") { TV.filtro = t.value; const pos = t.selectionStart; render(); const n = document.getElementById("tv-q"); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (er) {} } return; }
  if (d.tvnf && TV.nuovo) { TV.nuovo[d.tvnf] = t.value; return; }
  if (d.tvte && TV.tedit) { TV.tedit[d.tvte] = t.value; return; }
  if (d.tvpe && TV.prop && t.tagName !== "SELECT") { const [i, k] = d.tvpe.split("|"); TV.prop.compiti[+i][k] = k === "giorni" ? (+t.value || "") : t.value; return; }
  if (d.tvc && t.tagName !== "SELECT" && t.type !== "date") { const [cid, k] = d.tvc.split("|"); clearTimeout(tvTmr[cid + k]); tvTmr[cid + k] = setTimeout(() => tvScrivi(`tavoli/${TV.apri}/compiti/${cid}`, { [k]: t.value }, true), 700); }
});
document.addEventListener("change", async e => {
  const t = e.target, d = t.dataset || {};
  if (d.tvfunz != null) { TV.fzTmp = t.value || null; return; }
  if (d.tvnome != null) { TV.nomeTmp = t.value; return; }
  if (d.tvprop != null && TV.prop) { TV.prop.compiti[+d.tvprop].ok = t.checked; tvR(); return; }
  if (d.tvpe && TV.prop && t.tagName === "SELECT") { const [i, k] = d.tvpe.split("|"); TV.prop.compiti[+i][k] = t.value; tvR(); return; }
  if (d.tvstato) { const c = (TV.compiti[TV.apri] || []).find(x => x.id === d.tvstato); if (!c) return; await tvScrivi(`tavoli/${TV.apri}/compiti/${d.tvstato}`, { stato: t.value, agg: tvOra() }, true);
    tvMsg(TV.apri, `${c.funzione}: «${c.titolo}» → ${(TV_STATI.find(s => s[0] === t.value) || [])[1]}.`, { tipo: "sistema", funzione: "Sistema", compito: d.tvstato }); return; }
  if (d.tvc && (t.tagName === "SELECT" || t.type === "date")) { const [cid, k] = d.tvc.split("|"); await tvScrivi(`tavoli/${TV.apri}/compiti/${cid}`, { [k]: t.value }, true); return; }
});
/* trascinare elementi nella chat */
document.addEventListener("dragstart", e => {
  const el = e.target.closest?.("[data-tvel]"); if (!el || !e.dataTransfer) return;
  const id = el.dataset.tvel; let r = TV.el[id];
  if (!r && TV.ov && !TV.chatFs) { const t = (TV.lista || []).find(x => x.id === TV.ov); if (t) { tvElementi(t); r = TV.el[id]; } }
  if (!r && S.view === "compiti" && TV.apri) { const t = (TV.lista || []).find(x => x.id === TV.apri); if (t) { tvElementi(t); r = TV.el[id]; } }
  if (!r) return; e.stopPropagation();
  e.dataTransfer.setData("application/x-tvel", id); e.dataTransfer.setData("text/plain", r.testo || ""); e.dataTransfer.effectAllowed = "copy";
  document.documentElement.classList.add("tv-dragging");
});
document.addEventListener("dragend", () => { document.documentElement.classList.remove("tv-dragging"); document.querySelectorAll(".tv-fsm.over").forEach(x => x.classList.remove("over")); });
document.addEventListener("dragover", e => { const z = e.target.closest?.("[data-tvdrop]"); if (!z) return; e.preventDefault(); e.dataTransfer.dropEffect = "copy"; z.classList.add("over"); });
document.addEventListener("dragleave", e => { const z = e.target.closest?.("[data-tvdrop]"); if (z && !z.contains(e.relatedTarget)) z.classList.remove("over"); });
document.addEventListener("drop", e => {
  const z = e.target.closest?.("[data-tvdrop]"); if (!z) return; e.preventDefault(); z.classList.remove("over"); document.documentElement.classList.remove("tv-dragging");
  const tid = z.dataset.tvdrop, id = e.dataTransfer.getData("application/x-tvel"), txt = e.dataTransfer.getData("text/plain");
  if (id && TV.el[id]) tvCita(tid, TV.el[id]);
  else if (txt && txt.trim()) tvCita(tid, { tipo: "testo", titolo: "Testo selezionato", testo: txt.trim() });
});
window.addEventListener("hashchange", () => { if (TV.ov || TV.chatFs) { TV.ov = null; TV.chatFs = null; tvOvRender(); } TV.aNuovo = null; });
window.addEventListener("resize", () => { if (TV.mpop) tvMpopChiudi(); });
if (S.view === "compiti") { try { render(); } catch (e) {} }
if (S.view === "ra") { try { tvCarica(); tvRaBox(); } catch (e) {} }
