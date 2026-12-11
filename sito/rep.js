/* ===================== Reputazione presso la clientela (11/12/2026) =====================
   Un indice 0-100 che unisce dati interni della banca (reclami, ricorsi ABF/ACF, soddisfazione, clienti persi, recensioni,
   stampa) e dati esterni già nel sito (decisioni ABF del settore, sanzioni). Temi caldi, allarmi che aprono un gap,
   analisi delle recensioni con Claude (solo in forma aggregata) e modello Excel per caricare i dati mensili.
   Dati: reputazione_mesi/<AAAA-MM> e reputazione_cfg/temi (spazio della banca per i clienti, radice per il team). */

const RP2 = { mesi: null, sub: false, temi: null, settore: null, settErr: false, form: null, busy: {}, tab: "quadro" };
const rpBase = () => S.acc ? `banche/${S.acc.banca}/` : "";
const rpE = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rpN = (v, d = 0) => v == null || isNaN(v) ? "—" : (+v).toLocaleString("it-IT", { maximumFractionDigits: d, minimumFractionDigits: d });
const rpMeseNome = m => { const [y, mm] = m.split("-"); return new Date(+y, +mm - 1, 15).toLocaleDateString("it-IT", { month: "short", year: "2-digit" }); };
const rpClamp = v => Math.max(0, Math.min(100, v));
const RP_CAMPI = [
  ["clienti", "Clienti attivi", "n"], ["reclami", "Reclami ricevuti", "n"], ["abf_presentati", "Ricorsi ABF/ACF presentati", "n"], ["abf_persi", "Ricorsi ABF/ACF persi (anche in parte)", "n"],
  ["nps", "NPS (da -100 a 100)", "n"], ["chiusure", "Rapporti chiusi dai clienti", "n"], ["contatti", "Contatti al contact center", "n"], ["attesa", "Attesa media al telefono (secondi)", "n"],
  ["app_voto", "Voto medio app (1-5)", "d"], ["app_n", "Recensioni dell'app nel mese", "n"], ["google_voto", "Voto medio filiali Google (1-5)", "d"], ["google_n", "Recensioni Google nel mese", "n"],
  ["stampa_pos", "Articoli positivi", "n"], ["stampa_neu", "Articoli neutri", "n"], ["stampa_neg", "Articoli negativi", "n"], ["incidenti", "Disservizi con impatto sui clienti", "n"], ["frodi_eur", "Rimborsi per frodi (€)", "n"]];
const RP_MOTIVI = ["Commissioni e spese", "App e home banking", "Frodi e operazioni non autorizzate", "Mutui e prestiti", "Carte e pagamenti", "Trasparenza e comunicazioni", "Servizio in filiale", "Investimenti", "Successioni", "Altro"];
const RP_COMP = [["reclami", "Reclami ogni 10.000 clienti", .25], ["nps", "Soddisfazione (NPS)", .20], ["voto", "Recensioni pubbliche", .15], ["abf", "Ricorsi ABF/ACF persi", .15], ["stampa", "Tono della stampa", .10], ["chiusure", "Clienti persi", .10], ["sanzioni", "Sanzioni sulla clientela (12 mesi)", .05]];

/* ---------- dati ---------- */
function rpCarica() {
  if (RP2.sub || !S.db) return; RP2.sub = true;
  try { S.db.collection(rpBase() + "reputazione_mesi").onSnapshot(s => { RP2.mesi = s.docs.map(d => ({ ...d.data(), mese: d.id })).filter(m => /^\d{4}-\d{2}$/.test(m.mese)).sort((a, b) => a.mese.localeCompare(b.mese)); rpRidisegna(); }, () => { RP2.mesi = RP2.mesi || []; rpRidisegna(); }); } catch (e) { RP2.mesi = []; }
  S.db.doc(rpBase() + "reputazione_cfg/temi").get().then(s => { RP2.temi = s.exists ? s.data() : null; rpRidisegna(); }).catch(() => {});
  fetch("dati/abf_kpi.json").then(r => r.ok ? r.json() : null).then(j => { RP2.settore = j; rpRidisegna(); }).catch(() => { RP2.settErr = true; });
  setTimeout(() => { if (!RP2.mesi) { RP2.mesi = []; rpRidisegna(); } }, 10000);
}
function rpRidisegna() { if (S.view !== "reputazione") return; const a = document.activeElement; if (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && a.closest(".rp-wrap")) return; render(); }
async function rpScrivi(path, dati, unisci) { try { const ref = S.db.doc(rpBase() + path); dati = JSON.parse(JSON.stringify(dati)); if (unisci) await ref.update(dati).catch(() => ref.set(dati)); else await ref.set(dati); return true; } catch (e) { toast("Non riesco a salvare: " + (e && (e.message || e.code) || "permessi insufficienti")); return false; } }

/* ---------- indice ---------- */
function rpSanzioni(fine) {                                 // provvedimenti nei 12 mesi su temi che toccano la clientela, a carico della banca (se il nome è noto)
  const nome = String(S.acc?.nome || "").toLowerCase().trim(); if (!nome) return null;
  const da = addDays(fine, -365), R = (S.dati?.sanzioni?.righe || []).filter(r => r.data && r.data >= da && r.data <= fine && String(r.soggetto || "").toLowerCase().includes(nome));
  return R.filter(r => rpClienteSanz(r)).length;
}
const rpClienteSanz = r => /Pratiche commerciali|trasparenza|reclami|Credito al consumo|merito creditizio|Privacy|consumatore|usura|servizi di pagamento|collocamento/i.test([r.argomento, ...(r.ambiti || [])].join(" ")) || /AGCM|Garante/i.test(r.autorita || "");
function rpComponenti(m, prec) {
  const C = {}, cli = +m.clienti || 0;
  if (cli && m.reclami != null) { const r = (+m.reclami) / cli * 10000; C.reclami = { v: r, s: rpClamp(100 - (r - 2) * 12.5), txt: rpN(r, 1) }; }
  if (m.nps != null && m.nps !== "") C.nps = { v: +m.nps, s: rpClamp((+m.nps + 20) * 100 / 70), txt: rpN(m.nps) };
  const na = +m.app_n || 0, ng = +m.google_n || 0, va = +m.app_voto || 0, vg = +m.google_voto || 0;
  if ((va && na) || (vg && ng)) { const v = ((va * na) + (vg * ng)) / ((va ? na : 0) + (vg ? ng : 0)); C.voto = { v, s: rpClamp((v - 2.5) * 50), txt: rpN(v, 1) + " ★" }; }
  if (+m.abf_presentati > 0) { const p = (+m.abf_persi || 0) / (+m.abf_presentati); C.abf = { v: p, s: rpClamp(100 - (p - .2) * 200), txt: Math.round(p * 100) + "%" }; }
  const st = (+m.stampa_pos || 0) + (+m.stampa_neu || 0) + (+m.stampa_neg || 0); if (st) { const q = (+m.stampa_neg || 0) / st; C.stampa = { v: q, s: rpClamp(100 - q * 250), txt: Math.round(q * 100) + "% negativi" }; }
  if (cli && m.chiusure != null) { const t = (+m.chiusure) / cli * 12; C.chiusure = { v: t, s: rpClamp(100 - (t - .03) * 1000), txt: rpN(t * 100, 1) + "% annuo" }; }
  const ns = rpSanzioni(m.mese + "-28"); if (ns != null) C.sanzioni = { v: ns, s: rpClamp(100 - ns * 25), txt: String(ns) };
  return C;
}
function rpIndice(m) { const C = rpComponenti(m); let s = 0, w = 0; for (const [k, , p] of RP_COMP) if (C[k]) { s += C[k].s * p; w += p; } return w ? { i: Math.round(s / w), C, copertura: w } : { i: null, C, copertura: 0 }; }
const rpLiv = i => i == null ? ["—", ""] : i >= 75 ? ["buona", "lo"] : i >= 60 ? ["discreta", ""] : i >= 45 ? ["da migliorare", "mid"] : ["critica", "hi"];

/* ---------- allarmi e temi ---------- */
function rpAllarmi() {
  const M = RP2.mesi || [], out = []; if (M.length < 2) return out;
  const u = M[M.length - 1], p = M[M.length - 2], iu = rpIndice(u).i, ip = rpIndice(p).i;
  if (iu != null && ip != null && ip - iu >= 5) out.push({ k: `rep|indice|${u.mese}`, g: "Alta", t: `L'indice di reputazione scende di ${ip - iu} punti a ${rpMeseNome(u.mese)}`, d: `Da ${ip} a ${iu}: vedete quali componenti sono peggiorate nel quadro.` });
  const prev3 = M.slice(-4, -1);
  for (const mo of RP_MOTIVI.filter(m => m !== "Altro")) { const x = +(u.motivi || {})[mo] || 0, media = prev3.length ? prev3.reduce((s, m) => s + (+(m.motivi || {})[mo] || 0), 0) / prev3.length : 0;
    if (x >= 5 && media > 0 && x >= media * 1.3) out.push({ k: `rep|motivo|${mo}|${u.mese}`, g: x >= media * 1.8 ? "Alta" : "Media", t: `Reclami in aumento su «${mo}»: ${x} a ${rpMeseNome(u.mese)}`, d: `La media dei tre mesi precedenti era ${rpN(media, 1)} (+${Math.round((x / media - 1) * 100)}%). Verificate procedure, presidi e comunicazioni ai clienti su questo tema.` }); }
  const cu = rpComponenti(u), cp = rpComponenti(p);
  if (cu.voto && cp.voto && cp.voto.v - cu.voto.v >= .2) out.push({ k: `rep|voto|${u.mese}`, g: "Media", t: `Le recensioni peggiorano: ${rpN(cu.voto.v, 1)} ★ (erano ${rpN(cp.voto.v, 1)})`, d: "Leggete le recensioni recenti dell'app e delle filiali e analizzatele con Claude nella scheda «Recensioni e commenti»." });
  if (cu.abf) { const sett = rpSettoreTasso(); if (sett != null && cu.abf.v > sett + .1) out.push({ k: `rep|abf|${u.mese}`, g: "Alta", t: `Ricorsi ABF/ACF persi al ${Math.round(cu.abf.v * 100)}%, sopra il settore (${Math.round(sett * 100)}%)`, d: "Rivedete la gestione dei reclami prima del ricorso: le decisioni dell'ABF indicano dove le banche perdono più spesso." }); }
  if (cu.stampa && cu.stampa.v >= .25) out.push({ k: `rep|stampa|${u.mese}`, g: "Media", t: `Stampa: ${Math.round(cu.stampa.v * 100)}% di articoli negativi a ${rpMeseNome(u.mese)}`, d: "Verificate con la Comunicazione i temi degli articoli e le risposte date." });
  const gia = new Set((typeof GP !== "undefined" && GP.gap || []).map(g => g.chiave));
  return out.map(a => ({ ...a, aperto: gia.has(a.k) }));
}
function rpSettoreTasso() { const G = RP2.settore?.gruppi; if (!G) return null; let n = 0, s = 0; for (const g of Object.values(G)) { n += g.decise_nel_merito || 0; s += (g.decise_nel_merito || 0) * (g.tasso_accoglimento || 0); } return n ? s / n : null; }
function rpTemiReclami() {
  const M = RP2.mesi || [], u3 = M.slice(-3), p3 = M.slice(-6, -3), som = (L, mo) => L.reduce((s, m) => s + (+(m.motivi || {})[mo] || 0), 0);
  return RP_MOTIVI.map(mo => ({ mo, n: som(u3, mo), p: som(p3, mo) })).filter(x => x.n || x.p).sort((a, b) => b.n - a.n);
}

/* ---------- grafici (SVG) ---------- */
function rpGrafico(M) {
  const P = M.map(m => ({ m: m.mese, i: rpIndice(m).i })).filter(x => x.i != null); if (P.length < 2) return `<p class="sub">Servono almeno due mesi di dati per l'andamento.</p>`;
  const W = 640, H = 200, l = 34, r = 10, t = 12, b = 26, x = i => l + i * (W - l - r) / (P.length - 1), y = v => t + (100 - v) * (H - t - b) / 100;
  const fasce = [[75, 100, "var(--rp-ok)"], [60, 75, "var(--rp-mid)"], [45, 60, "var(--rp-warn)"], [0, 45, "var(--rp-ko)"]].map(([a, c, col]) => `<rect x="${l}" y="${y(c)}" width="${W - l - r}" height="${y(a) - y(c)}" fill="${col}" opacity=".07"/>`).join("");
  const linea = P.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.i).toFixed(1)}`).join("");
  return `<svg class="rp-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Andamento dell'indice di reputazione: da ${P[0].i} a ${P[P.length - 1].i}">${fasce}
    ${[0, 25, 50, 75, 100].map(v => `<line x1="${l}" x2="${W - r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)" stroke-width="1"/><text x="${l - 6}" y="${y(v) + 3}" text-anchor="end" class="rp-ax">${v}</text>`).join("")}
    <path d="${linea}" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
    ${P.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.i)}" r="${i === P.length - 1 ? 4.5 : 3}" fill="${i === P.length - 1 ? "var(--ink)" : "var(--surface)"}" stroke="var(--ink)" stroke-width="1.6"><title>${rpMeseNome(p.m)}: ${p.i}</title></circle>`).join("")}
    ${P.map((p, i) => (P.length <= 12 || i % 2 === 0) ? `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" class="rp-ax">${rpMeseNome(p.m)}</text>` : "").join("")}
    <text x="${x(P.length - 1)}" y="${y(P[P.length - 1].i) - 9}" text-anchor="end" class="rp-lab">${P[P.length - 1].i}</text></svg>`;
}
function rpBarre(T) {
  if (!T.length) return `<p class="sub">Caricate i reclami per motivo per vedere i temi caldi.</p>`;
  const mx = Math.max(1, ...T.map(x => Math.max(x.n, x.p)));
  return `<div class="rp-bars">${T.slice(0, 8).map(x => { const d = x.p ? Math.round((x.n / x.p - 1) * 100) : null; return `<div class="rp-bar"><span class="rp-bl">${rpE(x.mo)}</span><span class="rp-bt"><i class="p" style="width:${x.p / mx * 100}%"></i><i class="n" style="width:${x.n / mx * 100}%"></i></span><span class="rp-bv"><b>${x.n}</b>${d != null ? ` <small class="${d > 15 ? "su" : d < -15 ? "giu" : ""}">${d > 0 ? "+" : ""}${d}%</small>` : ""}</span></div>`; }).join("")}</div><p class="sub rp-leg"><i class="n"></i> ultimi 3 mesi <i class="p"></i> 3 mesi precedenti</p>`;
}

/* ---------- pagina ---------- */
function pgReputazione() {
  rpCarica(); const M = RP2.mesi;
  const head = pagehead("reputazione", "Reputazione presso la clientela", "Come la banca è vista dai suoi clienti: un indice da 0 a 100 che unisce reclami, ricorsi all'ABF, soddisfazione, recensioni, stampa, clienti persi e sanzioni, con i temi caldi e gli allarmi che aprono un gap.", null);
  const tabs = `<nav class="gp-subnav" aria-label="Reputazione">${[["quadro", "Quadro"], ["dati", "Dati della banca"], ["recensioni", "Recensioni e commenti"], ["settore", "Confronto con il settore"], ["fonti", "Fonti e metodo"]].map(([k, l]) => `<button type="button" data-rptab="${k}" aria-current="${RP2.tab === k}">${l}</button>`).join("")}</nav>`;
  if (!M) return head + tabs + `</section><div class="wrap loading">Carico i dati…</div>`;
  const corpo = { quadro: rpQuadro, dati: rpDati, recensioni: rpRecensioni, settore: rpSettore, fonti: rpFonti }[RP2.tab] || rpQuadro;
  return head + tabs + `</section><div class="wrap work rp-wrap">${corpo()}</div>`;
}
function rpQuadro() {
  const M = RP2.mesi; if (!M.length) return `<div class="empty"><strong>Nessun dato ancora</strong>Caricate i dati mensili della banca nella scheda «Dati della banca» (modello Excel o inserimento a mano). Le fonti esterne (ABF e sanzioni) sono già nel sito: le trovate in «Confronto con il settore».</div>`;
  const u = M[M.length - 1], p = M[M.length - 2], I = rpIndice(u), Ip = p ? rpIndice(p) : null, [liv, cl] = rpLiv(I.i), es = M.some(m => m.esempio);
  const A = rpAllarmi(), T = rpTemiReclami(), Cp = p ? rpComponenti(p) : {};
  return `${es ? `<p class="rp-es">Dati di esempio di una banca fittizia: caricate i vostri nella scheda «Dati della banca» per sostituirli.</p>` : ""}
    <div class="rp-top"><div class="rp-ind ${cl}"><small>Indice di reputazione · ${rpMeseNome(u.mese)}</small><b>${I.i ?? "—"}</b><span>${liv}${Ip && Ip.i != null && I.i != null ? ` · ${I.i - Ip.i >= 0 ? "+" : ""}${I.i - Ip.i} sul mese prima` : ""}</span><small>${Math.round(I.copertura * 100)}% degli indicatori disponibili</small></div>
      <div class="rp-chart"><h3>Andamento</h3>${rpGrafico(M)}</div></div>
    <h2 class="dx-h2">Componenti</h2>
    <div class="rp-comp">${RP_COMP.map(([k, l, w]) => { const c = I.C[k], cp = Cp[k], d = c && cp ? Math.round(c.s - cp.s) : null; return `<div class="rp-c ${c ? (c.s >= 75 ? "lo" : c.s >= 45 ? "" : "hi") : "vuoto"}"><span class="rp-cl">${l}<small>peso ${Math.round(w * 100)}%</small></span><b>${c ? c.txt : "—"}</b><span class="rp-cs">${c ? `punteggio ${Math.round(c.s)}` : "dato mancante"}${d ? ` <small class="${d > 0 ? "giu2" : "su2"}">${d > 0 ? "▲" : "▼"} ${Math.abs(d)}</small>` : ""}</span><span class="kit-bar"><i style="width:${c ? c.s : 0}%"></i></span></div>`; }).join("")}</div>
    <div class="rp-2col"><section class="rp-box"><h3>Temi caldi nei reclami</h3>${rpBarre(T)}</section>
      <section class="rp-box"><h3>Allarmi <span class="sub">${A.length}</span></h3>${A.length ? A.map(a => `<div class="rp-al"><span class="chip ${a.g === "Alta" ? "hi" : "mid"}">${a.g}</span><div><b>${rpE(a.t)}</b><small>${rpE(a.d)}</small></div>${a.aperto ? `<span class="chip lo">nel registro</span>` : `<button type="button" class="btn sm" data-rpgap="${rpE(a.k)}">Apri come gap</button>`}</div>`).join("") : `<p class="sub">Nessun allarme: nessun tema in forte aumento e indicatori stabili.</p>`}</section></div>
    ${RP2.temi ? `<section class="rp-box"><h3>Cosa dicono i clienti <span class="sub">analisi delle recensioni del ${fmtD(RP2.temi.data)}</span></h3>${rpTemiHTML(RP2.temi)}</section>` : ""}
    <div class="gp-btns"><button type="button" class="btn" data-rpact="commento" ${RP2.busy.comm ? "disabled" : ""}>${RP2.busy.comm ? "Claude sta leggendo i dati…" : "Commento di Claude sull'andamento"}</button></div>
    ${RP2.commento ? `<section class="rp-box gp-md">${typeof gpMd === "function" ? gpMd(RP2.commento) : rpE(RP2.commento)}</section>` : ""}`;
}
function rpDati() {
  const M = RP2.mesi, F = RP2.form;
  const tab = M.length ? `<div class="dx-tablewrap"><table class="dx-table rp-tab"><thead><tr><th>Mese</th><th>Indice</th><th>Clienti</th><th>Reclami</th><th>ABF/ACF persi</th><th>NPS</th><th>Voto app</th><th>Voto Google</th><th>Stampa neg.</th><th>Chiusure</th><th></th></tr></thead><tbody>${M.slice().reverse().map(m => `<tr><td><b>${rpMeseNome(m.mese)}</b>${m.esempio ? ' <span class="chip">esempio</span>' : ""}</td><td>${rpIndice(m).i ?? "—"}</td><td>${rpN(m.clienti)}</td><td>${rpN(m.reclami)}</td><td>${rpN(m.abf_persi)}/${rpN(m.abf_presentati)}</td><td>${rpN(m.nps)}</td><td>${rpN(m.app_voto, 1)}</td><td>${rpN(m.google_voto, 1)}</td><td>${rpN(m.stampa_neg)}</td><td>${rpN(m.chiusure)}</td><td><button type="button" class="btn sm" data-rpmod="${rpE(m.mese)}">Modifica</button></td></tr>`).join("")}</tbody></table></div>` : `<p class="sub">Nessun mese caricato.</p>`;
  const form = F ? `<div class="gp-form rp-form"><h3>${F.nuovo ? "Nuovo mese" : "Modifica " + rpMeseNome(F.mese)}</h3><label>Mese<input type="month" data-rpf="mese" value="${rpE(F.mese || "")}" ${F.nuovo ? "" : "disabled"}></label>
      ${RP_CAMPI.map(([k, l, ty]) => `<label>${l}<input type="number" ${ty === "d" ? 'step="0.1"' : 'step="1"'} data-rpf="${k}" value="${rpE(F[k] ?? "")}"></label>`).join("")}
      <div class="full"><span class="gp-lab">Reclami per motivo</span><div class="rp-mot">${RP_MOTIVI.map(mo => `<label>${mo}<input type="number" min="0" data-rpmot="${rpE(mo)}" value="${rpE((F.motivi || {})[mo] ?? "")}"></label>`).join("")}</div></div>
      <label class="full">Note<textarea data-rpf="note" rows="2">${rpE(F.note || "")}</textarea></label>
      <div class="full gp-btns"><button type="button" class="btn primary" data-rpact="salva">Salva</button><button type="button" class="btn ghost" data-rpact="annulla">Annulla</button></div></div>` : "";
  return `<div class="dx-intro"><p>Un mese per riga. Si possono caricare con il modello Excel (anche più mesi insieme) o inserire a mano. I dati restano ${S.acc ? "nello spazio della banca" : "nell'archivio del team"} e servono solo in forma aggregata: niente nomi di clienti.</p></div>
    <div class="gp-btns"><button type="button" class="btn primary" data-rpact="nuovo">+ Inserisci un mese</button><button type="button" class="btn" data-rpact="modello">Scarica il modello Excel</button><label class="btn gp-file">Carica l'Excel compilato<input type="file" accept=".xlsx,.xls" data-rpxls hidden></label><button type="button" class="btn ghost" data-rpact="export">Scarica i dati in Excel</button></div>
    ${form}${tab}`;
}
function rpTemiHTML(T) {
  return `${T.sintesi ? `<p><b>${rpE(T.sintesi)}</b></p>` : ""}<div class="rp-temi">${(T.temi || []).map(t => `<div class="rp-tema ${t.tono === "negativo" ? "neg" : t.tono === "positivo" ? "pos" : ""}"><div class="rp-tt"><b>${rpE(t.tema)}</b><span>${Math.round((+t.quota || 0) * 100)}% · ${rpE(t.tono || "")}</span></div><span class="kit-bar"><i style="width:${Math.round((+t.quota || 0) * 100)}%"></i></span>${t.cosa_fare ? `<small>Cosa fare: ${rpE(t.cosa_fare)}</small>` : ""}${(t.esempi || []).length ? `<small class="rp-ex">«${rpE(String(t.esempi[0]).slice(0, 160))}»</small>` : ""}</div>`).join("")}</div>`;
}
function rpRecensioni() {
  return `<div class="dx-intro"><p>Incollate qui recensioni dell'app o delle filiali, commenti dei questionari o messaggi dei social (anche centinaia, uno per riga) oppure caricate un file di testo o CSV. Claude li raggruppa per tema e tono e indica cosa fare. <b>Si salvano solo i temi aggregati</b>, non i testi: togliete comunque nomi e dati personali prima di incollare.</p></div>
    <div class="gp-form rp-form"><label class="full">Recensioni e commenti<textarea id="rp-rec" rows="8" placeholder="Una recensione o un commento per riga…">${rpE(RP2.recBozza || "")}</textarea></label>
      <div class="full gp-btns"><label class="btn gp-file">Carica un file (.txt o .csv)<input type="file" accept=".txt,.csv" data-rprecfile hidden></label><button type="button" class="btn primary" data-rpact="temi" ${RP2.busy.temi ? "disabled" : ""}>${RP2.busy.temi ? "Claude sta leggendo…" : "Analizza con Claude"}</button><span class="sub" id="rp-recn"></span></div></div>
    ${RP2.temi ? `<section class="rp-box"><h3>Ultima analisi · ${fmtD(RP2.temi.data)} · ${rpN(RP2.temi.n)} commenti</h3>${rpTemiHTML(RP2.temi)}</section>` : ""}`;
}
function rpSettore() {
  const G = RP2.settore?.gruppi, D = (S.dati?.esterni?.dataset || []).filter(x => x.gruppo === "Clientela"), da = addDays(oggiISO(), -365);
  const Z = (S.dati?.sanzioni?.righe || []).filter(r => r.data >= da && rpClienteSanz(r)), perArg = {}; Z.forEach(r => { const k = r.argomento || "Altro"; perArg[k] = (perArg[k] || 0) + 1; });
  const tasso = rpSettoreTasso(), u = (RP2.mesi || []).slice(-1)[0], cu = u ? rpComponenti(u).abf : null;
  return `<div class="dx-intro"><p>Dati pubblici già raccolti dal sito: le decisioni dell'Arbitro Bancario Finanziario (ABF) e le sanzioni delle autorità su temi che toccano la clientela. Servono come metro di paragone per i vostri numeri.</p></div>
    ${D.length ? `<div class="gp-kpis">${D.map(x => `<div class="gp-kpi"><b>${rpE(x.vol_txt || rpN(x.vol))}</b><span>${rpE(x.nome)} · ${rpE(x.rif || "")}</span></div>`).join("")}</div>` : ""}
    ${G ? `<section class="rp-box"><h3>Decisioni ABF per area <span class="sub">${rpE(RP2.settore.base)} · aggiornato ${fmtD(RP2.settore.aggiornato)}</span></h3>
      <p>${tasso != null ? `Nel complesso l'ABF dà ragione al cliente, in tutto o in parte, nel <b>${Math.round(tasso * 100)}%</b> delle decisioni nel merito.` : ""}${cu ? ` I vostri ricorsi persi sono al <b>${Math.round(cu.v * 100)}%</b>.` : ""}</p>
      <div class="dx-tablewrap"><table class="dx-table"><thead><tr><th>Area</th><th>Decise nel merito</th><th>Cliente con ragione</th><th>Importo medio</th><th>Perché le banche perdono più spesso</th></tr></thead><tbody>${Object.values(G).sort((a, b) => b.decise_nel_merito - a.decise_nel_merito).map(g => `<tr><td><b>${rpE(g.nome)}</b></td><td>${g.decise_nel_merito}</td><td>${Math.round(g.tasso_accoglimento * 100)}%</td><td>${rpN(g.importo_medio)} €</td><td>${(g.motivi_banca_perde || []).filter(m => m[0] !== "Altro").slice(0, 3).map(m => `${rpE(m[0])} (${m[1]})`).join("; ")}</td></tr>`).join("")}</tbody></table></div></section>` : `<p class="sub">${RP2.settErr ? "Dati ABF non disponibili." : "Carico i dati ABF…"}</p>`}
    <section class="rp-box"><h3>Sanzioni sulla clientela negli ultimi 12 mesi <span class="sub">${Z.length} provvedimenti</span></h3>${Z.length ? `<div class="rp-bars">${Object.entries(perArg).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, n]) => `<div class="rp-bar"><span class="rp-bl">${rpE(k)}</span><span class="rp-bt"><i class="n" style="width:${n / Math.max(...Object.values(perArg)) * 100}%"></i></span><span class="rp-bv"><b>${n}</b></span></div>`).join("")}</div><p class="sub">Dettaglio nella pagina <button type="button" class="linkbtn" data-door="sanzioni">Sanzioni del settore</button>.</p>` : `<p class="sub">Nessuna sanzione su questi temi.</p>`}</section>`;
}
function rpFonti() {
  const F = [["Interni", "Reclami per motivo, tempi ed esiti", "Registro dei reclami e rendiconto annuale (Disposizioni trasparenza, Sezione XI)", "mensile"], ["Interni", "Ricorsi ABF e ACF presentati e persi", "Ufficio reclami / Legale", "mensile"], ["Interni", "NPS e questionari di soddisfazione", "Marketing / Customer experience", "mensile o trimestrale"], ["Interni", "Rapporti chiusi dai clienti e motivi", "Anagrafe e rete commerciale", "mensile"], ["Interni", "Contact center: contatti e attese", "Contact center", "mensile"], ["Interni", "Disservizi con impatto sui clienti e rimborsi per frodi", "IT e Sicurezza / Antifrode", "mensile"],
    ["Esterni", "Decisioni ABF e ACF", "Pubbliche sui siti degli arbitri: già lette dal sito", "continua"], ["Esterni", "Sanzioni e provvedimenti (Banca d'Italia, Consob, AGCM, Garante privacy)", "Già nel sito (pagina Sanzioni)", "continua"], ["Esterni", "Recensioni dell'app e delle filiali", "Esportazioni ufficiali degli store e di Google Business Profile, o fornitori autorizzati: niente raccolte massive non autorizzate", "mensile"], ["Esterni", "Stampa e notizie", "Rassegna stampa interna o servizi di monitoraggio dei media; il sito può aggiungere i flussi di notizie", "mensile"], ["Esterni", "Social e forum", "Solo analisi aggregate di temi e tono, senza profili di persone", "a campione"], ["Esterni", "Relazioni annuali di ABF, Banca d'Italia (esposti) e IVASS", "Confronto con il settore", "annuale"]];
  return `<section class="rp-box"><h3>Da dove vengono i dati</h3><div class="dx-tablewrap"><table class="dx-table"><thead><tr><th></th><th>Dato</th><th>Fonte e come si ottiene</th><th>Cadenza</th></tr></thead><tbody>${F.map(f => `<tr><td><span class="chip ${f[0] === "Interni" ? "lo" : ""}">${f[0]}</span></td><td><b>${rpE(f[1])}</b></td><td>${rpE(f[2])}</td><td>${rpE(f[3])}</td></tr>`).join("")}</tbody></table></div></section>
    <section class="rp-box"><h3>Come si calcola l'indice</h3><p>Ogni indicatore diventa un punteggio da 0 a 100 e l'indice è la media pesata dei punteggi disponibili (se un dato manca, gli altri pesano di più).</p><ul>
      <li><b>Reclami ogni 10.000 clienti</b> (25%): 2 o meno = 100, 10 o più = 0.</li><li><b>NPS</b> (20%): -20 = 0, +50 = 100.</li><li><b>Recensioni</b> (15%): media pesata app e Google, 2,5 ★ = 0, 4,5 ★ = 100.</li>
      <li><b>Ricorsi ABF/ACF persi</b> (15%): 20% = 100, 70% = 0.</li><li><b>Stampa</b> (10%): 0% di articoli negativi = 100, 40% = 0.</li><li><b>Clienti persi</b> (10%): 3% annuo = 100, 13% = 0.</li><li><b>Sanzioni su temi della clientela</b> negli ultimi 12 mesi (5%): ogni provvedimento toglie 25 punti.</li></ul>
      <p>Fasce: 75 e oltre buona, 60-74 discreta, 45-59 da migliorare, sotto 45 critica. Le soglie sono un punto di partenza da tarare sulla vostra banca.</p></section>
    <section class="rp-box"><h3>Privacy</h3><p>I dati si usano in forma aggregata (legittimo interesse della banca a misurare la qualità del servizio), da inserire nel registro dei trattamenti; per analisi sistematiche di contenuti con dati personali (social, recensioni nominative) serve una valutazione d'impatto (DPIA). Da verificare con il DPO.</p></section>`;
}

/* ---------- Excel ---------- */
function rpModello(conDati) {
  if (!window.XLSX) { toast("La libreria per Excel non si è caricata."); return; }
  const M = conDati ? RP2.mesi : [], wb = XLSX.utils.book_new();
  const istr = [["Reputazione presso la clientela – modello di caricamento"], [], ["Foglio «Dati mensili»: una riga per mese, mese nel formato AAAA-MM (es. 2026-11)."], ["Foglio «Reclami per motivo»: una riga per mese e motivo, con il numero di reclami. Motivi ammessi: " + RP_MOTIVI.join(", ")], ["Lasciate vuote le celle che non avete: l'indice usa solo i dati presenti."], ["Solo dati aggregati: niente nomi o dati personali dei clienti."]];
  const w1 = XLSX.utils.aoa_to_sheet(istr); w1["!cols"] = [{ wch: 120 }]; XLSX.utils.book_append_sheet(wb, w1, "Istruzioni");
  const h = ["mese", ...RP_CAMPI.map(c => c[0]), "note"], h2 = ["Mese", ...RP_CAMPI.map(c => c[1]), "Note"];
  const w2 = XLSX.utils.aoa_to_sheet([h2, h, ...M.map(m => [m.mese, ...RP_CAMPI.map(c => m[c[0]] ?? ""), m.note || ""])]); w2["!cols"] = h.map((_, i) => ({ wch: i ? 16 : 10 })); XLSX.utils.book_append_sheet(wb, w2, "Dati mensili");
  const w3 = XLSX.utils.aoa_to_sheet([["mese", "motivo", "numero"], ...M.flatMap(m => Object.entries(m.motivi || {}).map(([k, v]) => [m.mese, k, v]))]); w3["!cols"] = [{ wch: 10 }, { wch: 36 }, { wch: 10 }]; XLSX.utils.book_append_sheet(wb, w3, "Reclami per motivo");
  kitSalvaFile(conDati ? `Reputazione - dati ${oggiISO()}.xlsx` : "Reputazione - modello di caricamento.xlsx", new Blob([XLSX.write(wb, { type: "array", bookType: "xlsx" })], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
}
async function rpImporta(f) {
  if (!window.XLSX) { toast("La libreria per Excel non si è caricata."); return; }
  try { const wb = XLSX.read(await f.arrayBuffer(), { type: "array" }), ws = wb.Sheets["Dati mensili"]; if (!ws) throw new Error("manca il foglio «Dati mensili»");
    const R = XLSX.utils.sheet_to_json(ws, { header: 1, raw: true }), hi = R.findIndex(r => String(r[0]).trim() === "mese"); if (hi < 0) throw new Error("intestazioni non trovate");
    const H = R[hi].map(x => String(x || "").trim()), mesi = {};
    for (const r of R.slice(hi + 1)) { let m = r[0]; if (typeof m === "number") { const d = XLSX.SSF.parse_date_code(m); m = `${d.y}-${String(d.m).padStart(2, "0")}`; } m = String(m || "").trim().slice(0, 7); if (!/^\d{4}-\d{2}$/.test(m)) continue;
      const o = {}; H.forEach((k, i) => { if (!k || k === "mese") return; const v = r[i]; if (v === "" || v == null) return; o[k] = k === "note" ? String(v) : +String(v).replace(",", "."); }); mesi[m] = o; }
    const w3 = wb.Sheets["Reclami per motivo"]; if (w3) for (const r of XLSX.utils.sheet_to_json(w3, { header: 1, raw: true }).slice(1)) { let m = r[0]; if (typeof m === "number") { const d = XLSX.SSF.parse_date_code(m); m = `${d.y}-${String(d.m).padStart(2, "0")}`; } m = String(m || "").slice(0, 7); if (!mesi[m] || !r[1]) continue; (mesi[m].motivi = mesi[m].motivi || {})[String(r[1]).trim()] = +r[2] || 0; }
    const K = Object.keys(mesi); if (!K.length) throw new Error("nessun mese valido");
    for (const m of K) await rpScrivi("reputazione_mesi/" + m, { ...mesi[m], esempio: false, agg: oggiISO() });
    toast(`${K.length} ${K.length === 1 ? "mese caricato" : "mesi caricati"}.`);
  } catch (e) { toast("Non riesco a leggere il file: " + (e.message || e)); }
}

/* ---------- Claude ---------- */
async function rpTemi() {
  const txt = (document.getElementById("rp-rec")?.value || RP2.recBozza || "").trim(); if (txt.length < 40) { toast("Incollate almeno qualche recensione o commento."); return; }
  const sample = window.claude && await window.claude.use("sample"); if (!sample) { toast("Claude non è disponibile in questa vista."); return; }
  const righe = txt.split(/\n+/).map(s => s.trim()).filter(Boolean); RP2.busy.temi = 1; RP2.recBozza = txt; render();
  try { const j = await sample.json(REGOLA_DATI + `Sei un analista della customer experience di una banca italiana. Raggruppa i commenti dei clienti qui sotto per tema.
Rispondi SOLO con JSON: {"sintesi":"una frase su come i clienti vedono la banca","temi":[{"tema":"breve","quota":frazione da 0 a 1 dei commenti,"tono":"negativo|misto|positivo","cosa_fare":"azione concreta per la banca","esempi":["citazione breve senza nomi né dati personali"]}]}
Regole: 4-8 temi ordinati per quota; togli dalle citazioni nomi, numeri di conto, email e telefoni; italiano.
COMMENTI (${righe.length}):
${righe.join("\n").slice(0, 150000)}`, { modelTier: "default" });
    if (!j || !Array.isArray(j.temi)) throw new Error("vuoto");
    const T = { sintesi: j.sintesi || "", temi: j.temi.slice(0, 8), data: oggiISO(), n: righe.length }; RP2.temi = T; await rpScrivi("reputazione_cfg/temi", T); RP2.recBozza = "";
  } catch (e) { toast(e && e.code === "not_granted" ? "Non avete autorizzato la pagina a usare Claude." : "Analisi non riuscita. Riprovate."); }
  delete RP2.busy.temi; render();
}
async function rpCommento() {
  const sample = window.claude && await window.claude.use("sample"); if (!sample) { toast("Claude non è disponibile in questa vista."); return; }
  RP2.busy.comm = 1; render();
  const M = (RP2.mesi || []).slice(-12).map(m => { const I = rpIndice(m); return { mese: m.mese, indice: I.i, componenti: Object.fromEntries(Object.entries(I.C).map(([k, c]) => [k, c.txt])), motivi: m.motivi || {} }; });
  try { const r = await sample(REGOLA_DATI + `Sei un consulente di compliance e customer experience. Commenta l'andamento della reputazione della banca presso la clientela negli ultimi mesi.
Formato: "## In sintesi" (2-3 punti), "## Cosa peggiora e perché" (2-4 punti), "## Cosa fare" (3-5 azioni con la funzione responsabile), frasi chiave in **grassetto**, massimo 250 parole. Basati solo sui dati.
DATI MENSILI: ${JSON.stringify(M)}
ALLARMI: ${JSON.stringify(rpAllarmi().map(a => a.t))}
TEMI DALLE RECENSIONI: ${JSON.stringify((RP2.temi?.temi || []).map(t => [t.tema, t.quota, t.tono]))}
SETTORE ABF (quota di decisioni a favore del cliente): ${rpSettoreTasso() ?? "n.d."}`, { modelTier: "default" }); RP2.commento = r && r.text || ""; }
  catch (e) { toast("Commento non riuscito. Riprovate."); }
  delete RP2.busy.comm; render();
}

/* ---------- eventi ---------- */
document.addEventListener("click", async e => {
  const t = e.target.closest?.("[data-rptab],[data-rpact],[data-rpmod],[data-rpgap]"); if (!t) return; const d = t.dataset;
  if (d.rptab) { RP2.tab = d.rptab; render(); return; }
  if (d.rpmod) { const m = (RP2.mesi || []).find(x => x.mese === d.rpmod); if (m) { RP2.form = JSON.parse(JSON.stringify(m)); render(); window.scrollTo(0, 0); } return; }
  if (d.rpgap) { const a = rpAllarmi().find(x => x.k === d.rpgap); if (!a || typeof gpSalva !== "function") return; if (typeof gpCarica === "function") gpCarica();
    if (await gpSalva("gap", gpId(), { chiave: a.k, titolo: a.t, descr: a.d, fonte: "incidente", fonteRif: "Reputazione presso la clientela", gravita: a.g, stato: "aperto", funzioni: ["Compliance", "Organizzazione"], documenti: [], azioni: [], creato: oggiISO(), agg: oggiISO() })) { toast("Gap aperto nel registro."); setTimeout(render, 400); } return; }
  const a = d.rpact;
  if (a === "nuovo") { const M = RP2.mesi || [], ul = M.length ? M[M.length - 1] : null; let mese = oggiISO().slice(0, 7); if (ul) { const [y, m] = ul.mese.split("-").map(Number); const n = new Date(y, m, 15); mese = `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}`; } RP2.form = { nuovo: true, mese, clienti: ul?.clienti || "" }; render(); return; }
  if (a === "annulla") { RP2.form = null; render(); return; }
  if (a === "salva") { const F = RP2.form; if (!F || !/^\d{4}-\d{2}$/.test(F.mese || "")) { toast("Indicate il mese."); return; } const { nuovo, mese, ...dati } = F; dati.esempio = false; dati.agg = oggiISO();
    if (await rpScrivi("reputazione_mesi/" + mese, dati)) { RP2.form = null; toast("Mese salvato."); render(); } return; }
  if (a === "modello") { rpModello(false); return; }
  if (a === "export") { rpModello(true); return; }
  if (a === "temi") { rpTemi(); return; }
  if (a === "commento") { rpCommento(); return; }
});
document.addEventListener("input", e => {
  const t = e.target, d = t.dataset || {};
  if (d.rpf && RP2.form) { RP2.form[d.rpf] = d.rpf === "mese" || d.rpf === "note" ? t.value : (t.value === "" ? null : +t.value); return; }
  if (d.rpmot && RP2.form) { (RP2.form.motivi = RP2.form.motivi || {})[d.rpmot] = t.value === "" ? 0 : +t.value; return; }
  if (t.id === "rp-rec") { RP2.recBozza = t.value; const n = document.getElementById("rp-recn"); if (n) n.textContent = t.value.split(/\n+/).filter(s => s.trim()).length + " commenti"; }
});
document.addEventListener("change", async e => {
  const t = e.target, d = t.dataset || {};
  if (d.rpxls != null && t.files?.[0]) { await rpImporta(t.files[0]); t.value = ""; return; }
  if (d.rprecfile != null && t.files?.[0]) { const s = await t.files[0].text(); RP2.recBozza = (RP2.recBozza ? RP2.recBozza + "\n" : "") + s; render(); return; }
});
if (S.view === "reputazione") { try { render(); } catch (e) {} }
