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
  if (S.view !== "compiti") { if (typeof gpRidisegna === "function" && S.view === "gap") render(); return; }
  const a = document.activeElement;
  if (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && a.closest(".tv-wrap")) { if (msg) tvMsgBoxAgg(); return; }   // si sta scrivendo: si aggiornano solo i messaggi
  render();
}
const tvR = () => { if (TV.ov || TV.chatFs) tvOvRender(); else if (S.view === "compiti") render(); else tvAreeAgg(); };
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
const tvMenzNuove = () => { const v = tvLS.g("tv_menz_visto") || ""; return tvMieMenzioni().filter(x => x.m.quando > v).length; };

/* ---------- apertura di un tavolo ---------- */
function tvApri(id, opz = {}) {
  tvCarica(); TV.ov = id; TV.apri = id; TV.vista = "tavolo"; TV.thread = opz.thread || null; TV.chatFs = opz.chat ? id : null; TV.prop = TV.prop && TV.prop.tid === id ? TV.prop : null; TV.tedit = null; tvOvRender();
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

/* ---------- riquadro «Tavoli collegati» nelle aree (DORA, NIS2, 231, AML, risk assessment) ---------- */
function tvAreaBox(cfg) {
  tvCarica(); if (typeof gpCarica === "function") { try { gpCarica(); } catch (e) {} } TV.box[cfg.id] = cfg; const L = TV.lista;
  const tocca = (t, chiavi, pref) => { const A = tvAree(t); return A.some(k => (chiavi || []).includes(k) || (pref && k.startsWith(pref))); };
  const P = L ? L.filter(t => tocca(t, cfg.chiavi, cfg.prefisso)) : [], Q = L && cfg.altre ? L.filter(t => !P.includes(t) && tocca(t, cfg.altre)) : [];
  const aperti = P.filter(t => t.stato !== "chiuso"), chiusi = P.filter(t => t.stato === "chiuso"), nf = TV.aNuovo === cfg.id;
  if (!L) return `<div class="tv-abox" data-tvbox="${tvE(cfg.id)}"><div class="tv-abh"><b>Tavoli tra funzioni</b><small class="sub">carico…</small></div></div>`;
  if (cfg.nascondiVuoto && !P.length && !Q.length) return `<div class="tv-abox vuoto" data-tvbox="${tvE(cfg.id)}" hidden></div>`;
  const riga = t => { const a = tvAvanz(t.id), mie = (TV.compiti[t.id] || []).filter(c => c.funzione === TV.mia && c.stato !== "fatto").length, mz = (t.menz || []).filter(m => tvPerMe(m) && m.daUid !== S.uid && m.quando > (tvLS.g("tv_menz_visto") || "")).length;
    return `<button type="button" class="tv-arow ${t.stato === "chiuso" ? "chiuso" : ""}" data-tvov="${tvE(t.id)}"><span class="tv-ct"><b>${tvE(t.titolo)}</b><small>${tvE((t.funzioni || []).slice(0, 4).join(", "))}${(t.funzioni || []).length > 4 ? "…" : ""} · aggiornato ${tvQuando(t.agg)}</small></span><span class="tv-arp"><span class="kit-bar"><i style="width:${a.n ? Math.round(100 * a.f / a.n) : 0}%"></i></span><small>${a.n ? `${a.f}/${a.n} fatti` : "da distribuire"}${a.b ? ` · <b class="tv-blk">${a.b} bloccati</b>` : ""}${mie ? ` · <b>${mie} per te</b>` : ""}${mz ? ` · <b class="tv-blk">@ ${mz}</b>` : ""}</small></span></button>`; };
  return `<div class="tv-abox" data-tvbox="${tvE(cfg.id)}"><div class="tv-abh"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 19c0-3 3-5 6-5s6 2 6 5M14 19c0-2 1.5-4 4-4s3 1.5 3 3"/></svg><b>Tavoli tra funzioni · ${tvE(cfg.nome)}</b><span class="tv-n">${aperti.length ? `${aperti.length} ${aperti.length === 1 ? "aperto" : "aperti"}` : "nessuno aperto"}</span>
      <span class="tv-abb">${cfg.nuovo ? `<button type="button" class="btn sm" data-tvanew="${tvE(cfg.id)}">+ Apri un tavolo${cfg.nuovoNome ? " su " + tvE(cfg.nuovoNome) : ""}</button>` : ""}<button type="button" class="btn sm ghost" data-tvact="vaicompiti">Tutti i tavoli</button></span></div>
    ${nf ? `<form class="tv-anf" data-tvanf="${tvE(cfg.id)}"><input name="titolo" required placeholder="Su cosa lavorate? Es. Aggiornare la procedura incidenti TIC" aria-label="Titolo del tavolo" value="${tvE(cfg.titoloSugg || "")}"><input name="descr" placeholder="Dettagli (facoltativo)" aria-label="Dettagli"><button class="btn sm primary" type="submit">Apri il tavolo</button><button class="btn sm ghost" type="button" data-tvanew="">Annulla</button></form>` : ""}
    ${aperti.length ? `<div class="tv-arows">${aperti.slice(0, 3).map(riga).join("")}</div>${aperti.length > 3 ? `<details class="tv-adet" data-k="piu"><summary>Altri ${aperti.length - 3} tavoli aperti</summary><div class="tv-arows">${aperti.slice(3).map(riga).join("")}</div></details>` : ""}` : !nf ? `<p class="sub tv-avuoto">${tvE(cfg.vuoto || "Nessun tavolo aperto qui. Apritene uno per dividere il lavoro tra le funzioni.")}</p>` : ""}
    ${Q.length ? `<details class="tv-adet" data-k="altre"><summary>${tvE(cfg.altreNome || "Altri tavoli collegati")} <span class="tv-n">${Q.length}</span></summary><div class="tv-arows">${Q.map(riga).join("")}</div></details>` : ""}
    ${chiusi.length ? `<details class="tv-adet" data-k="chiusi"><summary>Tavoli chiusi <span class="tv-n">${chiusi.length}</span></summary><div class="tv-arows">${chiusi.map(riga).join("")}</div></details>` : ""}</div>`;
}
function tvAreeAgg() {
  document.querySelectorAll("[data-tvbox]").forEach(el => { const cfg = TV.box[el.dataset.tvbox]; if (!cfg || el.contains(document.activeElement) && /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return; const aperti = [...el.querySelectorAll("details[open]")].map(d => d.dataset.k); el.outerHTML = tvAreaBox(cfg);
    const n = document.querySelector(`[data-tvbox="${CSS.escape(cfg.id)}"]`); if (n) aperti.forEach(k => { const dd = n.querySelector(`details[data-k="${k}"]`); if (dd) dd.open = true; }); });
  if (S.view === "ra") tvRaBox();
}
function tvRaBox() {
  const el = document.querySelector("#app .rawrap"); if (!el || S.view !== "ra") return;
  const r = typeof window.__raCorrente === "function" ? window.__raCorrente() : null;
  if (el.contains(document.activeElement) && /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  let cfg;
  if (r && r.id) { const temi = tvTemiDa(r.ambLab || []);
    cfg = { id: "ra", nome: "questo risk assessment", chiavi: ["ra:" + r.id], altre: temi.map(k => "tema:" + k), altreNome: temi.length ? `Altri tavoli ${temi.map(tvTemaNome).join(", ")}` : "", nuovo: { origine: { tipo: "ra", id: r.id, titolo: r.titolo, ambiti: r.ambLab || [] }, aree: ["ra:" + r.id, ...temi.map(k => "tema:" + k)] }, titoloSugg: `Risk assessment «${r.titolo}»: valutazione e rimedi`,
      vuoto: "Nessun tavolo su questo risk assessment. Apritene uno per far valutare adempimenti e presidi dalle funzioni." };
  } else cfg = { id: "ra", nome: "risk assessment", prefisso: "ra:", nascondiVuoto: true };
  el.innerHTML = tvAreaBox(cfg);
}
window.__raCambio = () => { try { tvRaBox(); } catch (e) {} };

/* ---------- pagina Compiti e tavoli ---------- */
function pgCompiti() {
  tvCarica(); const L = TV.lista;
  const head = pagehead("compiti", "Compiti e tavoli tra funzioni", "Ogni lavoro tra più funzioni ha il suo tavolo: compiti per funzione, ognuno con la sua discussione, e una chat generale dove si commentano compiti e tabelle e si taggano funzioni e persone. I tavoli si aprono anche dalle sezioni collegate (DORA, risk assessment, gap).", null);
  const funz = `<div class="tv-me">${TV.mia && !TV.cambia ? `<span>Siete <b>${tvE(TV.nome || "—")}</b> · <b>${tvE(TV.mia)}</b></span> <button type="button" class="linkbtn" data-tvact="cambiafunz">cambia</button>` : `<span>Chi siete?</span><input data-tvnome placeholder="Nome e cognome" value="${tvE(TV.nomeTmp ?? TV.nome)}" aria-label="Il vostro nome"><select data-tvfunz aria-label="La vostra funzione"><option value="">Funzione…</option>${FUNZIONI.map(f => `<option ${(TV.fzTmp || TV.mia) === f ? "selected" : ""}>${tvE(f)}</option>`).join("")}</select><button type="button" class="btn sm" data-tvact="salvame">Salva</button>`}</div>`;
  if (!L) return head + `</section><div class="wrap loading">Carico i tavoli…</div>`;
  const t = TV.apri && L.find(x => x.id === TV.apri), nm = tvMenzNuove();
  const tabs = `<nav class="gp-subnav" aria-label="Compiti e tavoli"><button type="button" data-tvvista="miei" aria-current="${TV.vista === "miei"}">I miei compiti${nm ? ` <span class="tv-badge">${nm}</span>` : ""}</button><button type="button" data-tvvista="tavoli" aria-current="${TV.vista === "tavoli" || TV.vista === "tavolo"}">Tavoli <span class="tv-n">${L.filter(x => x.stato !== "chiuso").length}</span></button>${t && TV.vista === "tavolo" ? `<button type="button" aria-current="true" class="tv-cur">${tvE(t.titolo.slice(0, 40))}${t.titolo.length > 40 ? "…" : ""}</button>` : ""}</nav>`;
  let corpo;
  if (TV.vista === "tavolo" && t) corpo = tvTavolo(t);
  else if (TV.vista === "miei") corpo = tvMiei();
  else corpo = tvLista(L);
  return head + funz + tabs + `</section><div class="wrap work tv-wrap">${corpo}</div>`;
}
function tvAvanz(id) { const C = TV.compiti[id] || []; return { n: C.length, f: C.filter(c => c.stato === "fatto").length, b: C.filter(c => c.stato === "bloccato").length }; }
const tvAreeChips = t => tvAree(t).map(k => `<span class="tv-area">${tvE(tvAreaNome(k, t))}</span>`).join("");
function tvLista(L) {
  const q = (TV.filtro || "").toLowerCase(), V = L.filter(t => !q || (t.titolo + " " + (t.funzioni || []).join(" ") + " " + tvAree(t).map(k => tvAreaNome(k, t)).join(" ")).toLowerCase().includes(q));
  const card = t => { const a = tvAvanz(t.id), mie = (TV.compiti[t.id] || []).filter(c => c.funzione === TV.mia && c.stato !== "fatto").length;
    return `<button type="button" class="tv-card ${t.stato === "chiuso" ? "chiuso" : ""}" data-tvapri="${tvE(t.id)}"><span class="tv-ct"><b>${tvE(t.titolo)}</b><small>aggiornato ${tvQuando(t.agg)}${t.stato === "chiuso" ? " · chiuso" : ""}</small></span>
      <span class="tv-chips">${tvAreeChips(t)}${(t.funzioni || []).map(f => `<span class="fchip">${tvE(f)}</span>`).join("")}</span>
      <span class="tv-prog"><span class="kit-bar"><i style="width:${a.n ? Math.round(100 * a.f / a.n) : 0}%"></i></span><small>${a.n ? `${a.f}/${a.n} compiti fatti` : "compiti da distribuire"}${a.b ? ` · <b class="tv-blk">${a.b} bloccati</b>` : ""}${mie ? ` · <b>${mie} per te</b>` : ""}</small></span></button>`; };
  const temi = Object.keys(typeof CONS !== "undefined" ? CONS : {});
  return `<div class="tv-top"><div class="search"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="tv-q" type="search" placeholder="Cerca un tavolo, una funzione o un'area (es. DORA)…" value="${tvE(TV.filtro)}" aria-label="Cerca un tavolo"></div><button type="button" class="btn primary" data-tvact="nuovo">+ Nuovo tavolo</button></div>
    ${TV.nuovo ? `<div class="gp-form tv-nf"><h3>Nuovo tavolo</h3><label class="full">Titolo<input data-tvnf="titolo" value="${tvE(TV.nuovo.titolo || "")}" placeholder="Es. Aggiornare la procedura di adeguata verifica rafforzata"></label><label class="full">Di cosa si tratta<textarea data-tvnf="descr" rows="2">${tvE(TV.nuovo.descr || "")}</textarea></label><div class="full"><span class="gp-lab">Funzioni coinvolte</span><div class="chiptog">${FUNZIONI.map(f => `<button type="button" data-tvnfun="${tvE(f)}" aria-pressed="${(TV.nuovo.funzioni || []).includes(f)}">${tvE(f)}</button>`).join("")}</div></div>${temi.length ? `<div class="full"><span class="gp-lab">Collegato a (il tavolo si apre anche in queste sezioni)</span><div class="chiptog">${temi.map(k => `<button type="button" data-tvnftema="${tvE(k)}" aria-pressed="${(TV.nuovo.temi || []).includes(k)}">${tvE(tvTemaNome(k))}</button>`).join("")}</div></div>` : ""}<div class="full gp-btns"><button type="button" class="btn primary" data-tvact="crea">Apri il tavolo</button><button type="button" class="btn ghost" data-tvact="annulla">Annulla</button></div></div>` : ""}
    ${V.length ? `<div class="tv-list">${V.filter(t => t.stato !== "chiuso").map(card).join("")}</div>${V.some(t => t.stato === "chiuso") ? `<details class="gp-bg"><summary><b>Tavoli chiusi</b><span>${V.filter(t => t.stato === "chiuso").length}</span></summary><div class="tv-list">${V.filter(t => t.stato === "chiuso").map(card).join("")}</div></details>` : ""}`
      : `<div class="empty"><strong>Nessun tavolo</strong>Aprite un tavolo da un gap, da una sezione (DORA, risk assessment…) o con «Nuovo tavolo».</div>`}`;
}
function tvMiei() {
  if (!TV.mia) return `<div class="empty"><strong>Dite chi siete</strong>Scegliete nome e funzione qui sopra: così qui compaiono i compiti assegnati a voi e le menzioni.</div>`;
  const visto = tvLS.g("tv_menz_visto") || "", MZ = tvMieMenzioni().slice(0, 12); setTimeout(() => tvLS.s("tv_menz_visto", tvOra()), 1500);
  const mz = MZ.length ? `<h3 class="tv-h3">Vi hanno menzionato</h3><div class="tv-miei">${MZ.map(({ t, m }) => `<button type="button" class="tv-mc ${m.quando > visto ? "nuova" : ""}" data-tvov="${tvE(t.id)}" data-tvchat="1"><span class="tv-st">@ ${tvE(m.k === "u" ? "voi" : m.v)}</span><span class="tv-ct"><b>${tvE(m.testo)}</b><small>${tvE(m.da || "")} · ${tvE(t.titolo)}</small></span><span class="tv-sc">${tvQuando(m.quando)}</span></button>`).join("")}</div><h3 class="tv-h3">I vostri compiti</h3>` : "";
  const R = (TV.lista || []).flatMap(t => (TV.compiti[t.id] || []).filter(c => c.funzione === TV.mia || (c.coinvolte || []).includes(TV.mia)).map(c => ({ t, c })))
    .sort((a, b) => (a.c.stato === "fatto") - (b.c.stato === "fatto") || String(a.c.scad || "9").localeCompare(String(b.c.scad || "9")));
  if (!R.length) return mz + `<div class="empty"><strong>Nessun compito per ${tvE(TV.mia)}</strong>Quando un tavolo vi assegna un compito, lo trovate qui.</div>`;
  const o = oggiISO();
  return mz + `<div class="tv-miei">${R.map(({ t, c }) => `<button type="button" class="tv-mc ${c.stato === "fatto" ? "fatto" : ""}" data-tvapri="${tvE(t.id)}" data-tvthread="${tvE(c.id)}"><span class="tv-st ${c.stato.replace(" ", "")}">${tvE((TV_STATI.find(s => s[0] === c.stato) || TV_STATI[0])[1])}</span><span class="tv-ct"><b>${tvE(c.titolo)}</b><small>${tvE(t.titolo)}${c.funzione !== TV.mia ? ` · coinvolti (responsabile: ${tvE(c.funzione)})` : ""}</small></span><span class="tv-sc ${c.scad && c.scad < o && c.stato !== "fatto" ? "late" : ""}">${c.scad ? fmtD(c.scad) : "senza scadenza"}</span></button>`).join("")}</div>`;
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

/* ---------- il tavolo ---------- */
function tvTavolo(t) {
  tvSubCompiti(t.id); tvSubMsg(t.id);
  const C = TV.compiti[t.id] || [], cre = tvCreatore(t), a = tvAvanz(t.id), o = oggiISO();
  const funzioni = [...new Set([...(t.funzioni || []), ...C.map(c => c.funzione)])];
  const gruppi = funzioni.map(f => [f, C.filter(c => c.funzione === f)]);
  const compito = c => { const aperto = TV.thread === c.id, mia = c.funzione === TV.mia, ncom = (TV.msg[t.id] || []).filter(m => m.compito === c.id).length, puoStato = cre || mia;
    return `<div class="tv-comp ${c.stato.replace(" ", "")} ${aperto ? "open" : ""}"><div class="tv-cr" draggable="true" data-tvel="c:${tvE(c.id)}" title="Trascinate il compito nella chat per commentarlo"><select data-tvstato="${tvE(c.id)}" ${puoStato ? "" : "disabled"} aria-label="Stato">${TV_STATI.map(([k, l]) => `<option value="${k}" ${c.stato === k ? "selected" : ""}>${l}</option>`).join("")}</select>
        <button type="button" class="tv-cb" data-tvthread="${tvE(c.id)}" aria-expanded="${aperto}"><b>${tvE(c.titolo)}</b><small>${c.scad ? `entro ${fmtD(c.scad)}${c.scad < o && c.stato !== "fatto" ? " · <span class='tv-late'>in ritardo</span>" : ""}` : "senza scadenza"}${(c.dipende || []).length ? ` · dopo: ${(c.dipende || []).map(d => tvE(C.find(x => x.id === d)?.titolo?.slice(0, 30) || "")).join(", ")}` : ""}${ncom ? ` · ${ncom} commenti` : ""}${c.richiesta?.stato === "aperta" ? ` · <span class="tv-late">richiesta di modifica</span>` : ""}</small></button>${cre ? `<button type="button" class="tv-ed" data-tvthread="${tvE(c.id)}" title="Modifica il compito" aria-label="Modifica il compito">✎</button>` : ""}</div>
      ${aperto ? `<div class="tv-cd">${cre ? `<div class="tv-edit"><label class="full">Compito<input data-tvc="${tvE(c.id)}|titolo" value="${tvE(c.titolo)}"></label><label class="full">Cosa fare<textarea data-tvc="${tvE(c.id)}|descr" rows="2">${tvE(c.descr || "")}</textarea></label><label>Funzione<select data-tvc="${tvE(c.id)}|funzione">${FUNZIONI.map(f => `<option ${c.funzione === f ? "selected" : ""}>${tvE(f)}</option>`).join("")}</select></label><label>Scadenza<input type="date" data-tvc="${tvE(c.id)}|scad" value="${tvE(c.scad || "")}"></label><label class="full">Evidenza da produrre<input data-tvc="${tvE(c.id)}|evidenza" value="${tvE(c.evidenza || "")}"></label><div class="full"><span class="gp-lab">Altre funzioni coinvolte</span><div class="chiptog">${FUNZIONI.filter(f => f !== c.funzione).map(f => `<button type="button" data-tvcco="${tvE(c.id)}|${tvE(f)}" aria-pressed="${(c.coinvolte || []).includes(f)}">${tvE(f)}</button>`).join("")}</div></div></div>`
          : `<p>${tvE(c.descr || "")}</p>${c.evidenza ? `<p class="sub">Evidenza da produrre: ${tvE(c.evidenza)}</p>` : ""}${(c.coinvolte || []).length ? `<p class="sub">Coinvolte: ${(c.coinvolte || []).map(tvE).join(", ")}</p>` : ""}`}
        ${c.richiesta?.stato === "aperta" ? `<div class="tv-req"><b>Richiesta di modifica da ${tvE(c.richiesta.funzione)}</b><p>${tvE(c.richiesta.testo)}</p>${cre ? `<div class="gp-btns"><button type="button" class="btn sm" data-tvreq="ok|${tvE(c.id)}">Accetta</button><button type="button" class="btn sm ghost" data-tvreq="no|${tvE(c.id)}">Rifiuta</button></div>` : `<p class="sub">In attesa di chi ha aperto il tavolo.</p>`}</div>` : ""}
        <div class="tv-msgs sm" data-tvmsgbox="${tvE(t.id)}|${tvE(c.id)}">${tvMsgList(t.id, c.id)}</div>
        <form class="tv-send" data-tvsend="${tvE(t.id)}|${tvE(c.id)}"><textarea name="t" rows="1" placeholder="Commenta questo compito… (@ per taggare)" aria-label="Commento sul compito"></textarea><button class="btn sm primary" type="submit">Invia</button></form>
        <div class="gp-btns">${!cre && mia ? `<button type="button" class="btn sm ghost" data-tvact="chiedimod|${tvE(c.id)}">Chiedi una modifica</button>` : ""}${cre ? `<button type="button" class="btn sm danger" data-tvact="delc|${tvE(c.id)}">${TV.conf === c.id ? "Conferma: elimina il compito" : "Elimina compito"}</button>` : ""}</div>
        ${TV.chiedi === c.id ? `<form class="tv-send" data-tvreqsend="${tvE(c.id)}"><textarea name="t" rows="2" placeholder="Cosa vorreste cambiare (testo, scadenza, funzione) e perché" aria-label="Richiesta di modifica"></textarea><button class="btn sm" type="submit">Invia la richiesta</button></form>` : ""}</div>` : ""}</div>`; };
  const prop = TV.prop && TV.prop.tid === t.id ? TV.prop : null;
  const M = (TV.msg[t.id] || []).filter(m => !m.compito), ult = M.slice(-3), ed = TV.tedit && TV.tedit.tid === t.id ? TV.tedit : null;
  const temi = Object.keys(typeof CONS !== "undefined" ? CONS : {}), fisse = tvAree(t).filter(k => !k.startsWith("tema:"));
  return `<div class="tv-head"><div><h2>${tvE(t.titolo)}</h2><p class="sub">aperto da ${tvE(t.creatoFunz || "—")} · ${a.f}/${a.n} compiti fatti${t.stato === "chiuso" ? " · tavolo chiuso" : ""}</p>
        <div class="tv-coll"><span class="sub">Collegato a:</span> ${tvAree(t).map(k => `<button type="button" class="tv-area" data-tvvai="${tvE(k)}" title="Vai alla sezione">${tvE(tvAreaNome(k, t))}</button>`).join("") || `<span class="sub">nessuna sezione</span>`}${cre ? ` <button type="button" class="linkbtn" data-tvact="tedit|${tvE(t.id)}">modifica</button>` : ""}</div>${t.descr ? `<p class="tv-descr">${tvE(t.descr)}</p>` : ""}</div>
      <div class="gp-btns">${cre ? `<button type="button" class="btn primary" data-tvact="coord|${tvE(t.id)}" ${TV.busy.coord ? "disabled" : ""}>${TV.busy.coord ? "Il coordinatore sta lavorando…" : C.length ? "Il coordinatore ridistribuisce" : "Il coordinatore distribuisce i compiti"}</button><button type="button" class="btn" data-tvact="addc|${tvE(t.id)}">+ Compito</button>` : ""}<button type="button" class="btn ghost" data-tvact="riep|${tvE(t.id)}" ${TV.busy.riep ? "disabled" : ""}>${TV.busy.riep ? "Riassumo…" : "Riepilogo e prossimi passi"}</button>${cre ? `<button type="button" class="btn ghost" data-tvact="chiudi|${tvE(t.id)}">${t.stato === "chiuso" ? "Riapri il tavolo" : a.n && a.f === a.n ? "Chiudi il tavolo (tutto fatto)" : "Chiudi il tavolo"}</button>` : ""}</div></div>
    ${ed ? `<div class="gp-form tv-nf"><h3>Modifica il tavolo</h3><label class="full">Titolo<input data-tvte="titolo" value="${tvE(ed.titolo)}"></label><label class="full">Di cosa si tratta<textarea data-tvte="descr" rows="2">${tvE(ed.descr)}</textarea></label><div class="full"><span class="gp-lab">Funzioni del tavolo</span><div class="chiptog">${FUNZIONI.map(f => `<button type="button" data-tvtef="${tvE(f)}" aria-pressed="${ed.funzioni.includes(f)}">${tvE(f)}</button>`).join("")}</div></div><div class="full"><span class="gp-lab">Sezioni dove si apre il tavolo</span><div class="chiptog">${fisse.map(k => `<button type="button" disabled aria-pressed="true" title="Collegamento d'origine">${tvE(tvAreaNome(k, t))}</button>`).join("")}${temi.map(k => `<button type="button" data-tvtet="${tvE(k)}" aria-pressed="${ed.temi.includes(k)}">${tvE(tvTemaNome(k))}</button>`).join("")}</div></div><div class="full gp-btns"><button type="button" class="btn primary" data-tvact="tsalva|${tvE(t.id)}">Salva</button><button type="button" class="btn ghost" data-tvact="tannulla">Annulla</button></div></div>` : ""}
    ${prop ? tvPropHTML(t, prop) : ""}
    <div class="tv-grid"><section class="tv-col" aria-label="Compiti per funzione"><h3>Compiti per funzione</h3>${gruppi.length ? gruppi.map(([f, xs]) => `<div class="tv-g"><div class="tv-gh"><b>${tvE(f)}</b><small>${xs.filter(c => c.stato === "fatto").length}/${xs.length}</small>${f === TV.mia ? `<span class="chip lo">la tua funzione</span>` : ""}</div>${xs.map(compito).join("") || `<p class="sub">Nessun compito.</p>`}</div>`).join("") : `<p class="sub">Nessuna funzione ancora: chiedete al coordinatore di distribuire i compiti.</p>`}</section>
      <section class="tv-col tv-chat" aria-label="Chat generale" data-tvdrop="${tvE(t.id)}"><div class="tv-chh"><h3>Chat generale</h3><small class="sub">${M.length} messaggi</small></div>
        <div class="tv-msgs prev">${ult.length ? ult.map(m => tvMsgHTML(m)).join("") : `<p class="sub tv-vuoto">Nessun messaggio ancora.</p>`}</div>
        <button type="button" class="btn primary tv-chatbtn" data-tvact="chat|${tvE(t.id)}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 5h16v11H8l-4 4z"/></svg>Apri la chat generale a tutto schermo</button>
        <p class="sub tv-hint">Nella chat: trascinate compiti, righe o celle di tabella per commentarli · @ per taggare funzioni e persone · @coordinatore per chiedere a Claude.</p></section></div>`;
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
  if (TV.chatFs) { el.innerHTML = tvChatFs(t); const m = el.querySelector(".tv-msgs.big"); if (m) m.scrollTop = mb && mst > 80 ? m.scrollHeight - m.clientHeight - mst : m.scrollHeight; }
  else el.innerHTML = `<div class="tv-ovp" role="dialog" aria-modal="true" aria-label="Tavolo tra funzioni"><div class="tv-ovbar"><span>Tavolo tra funzioni</span><button type="button" class="btn sm ghost" data-tvact="vaicompiti">Apri in Compiti e tavoli</button><button type="button" class="tv-x" data-tvact="chiudiov" aria-label="Chiudi">×</button></div><div class="tv-wrap tv-ovb">${tvTavolo(t)}</div></div>`;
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
  const el = e.target.closest?.("[data-tvact],[data-tvapri],[data-tvov],[data-tvvista],[data-tvthread],[data-tvnfun],[data-tvnftema],[data-tvreq],[data-gptavolo],[data-tvanew],[data-tvvai],[data-tvcita],[data-tvcitamsg],[data-tvcitx],[data-tvrif],[data-tvcco],[data-tvpec],[data-tvped],[data-tvtef],[data-tvtet]"); if (!el) return; const d = el.dataset;
  if (d.gptavolo) { const g = (GP.gap || []).find(x => x.id === d.gptavolo); tvDaGap(g); return; }
  if (d.tvov) { tvApri(d.tvov, { chat: !!d.tvchat }); return; }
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
  if (d.tvthread) { TV.thread = TV.thread === d.tvthread ? null : d.tvthread; TV.chiedi = null; TV.conf = null; tvR(); return; }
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
