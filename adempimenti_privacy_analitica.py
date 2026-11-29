# Legal inventory analitica della Privacy (29/11/2026): GDPR, Codice privacy (artt. 1-124 disponibili), provvedimenti del Garante
# (banca-clientela 2007, circolazione delle informazioni e tracciamento 2011, cookie 2021, data breach, videosorveglianza 2010).
_FQ = SP / "biblioteca" / "adempimenti_ambiti" / "fonti" / "privacy"
_NOMIQ = {"UE-32016R0679": "Reg. (UE) 2016/679 (GDPR)", "IT-decreto.legislativo-2003-06-30-196": "Codice privacy (d.lgs. 196/2003)"}
for _k, _n in _NOMIQ.items():
    if _k not in SRC:
        _d, _A = carica(_k); SRC[_k] = {"id": _k, "nome": _n, "A": _A, "url": _d.get("url", ""), "scaricato": _d.get("scaricato_il", "")[:10]}
_NOMIG = {"GPDP-bb3d823d0c": "Garante privacy, linee guida rapporto banca-clientela (2007)", "GPDP-69cdaabed2": "Garante privacy, circolazione delle informazioni e tracciamento delle operazioni bancarie (2011)",
          "GPDP-562f9e455b": "Garante privacy, linee guida cookie (2021)", "GPDP-593afe2ef5": "Garante privacy, provvedimento sulle violazioni di dati personali",
          "GPDP-c300b9e7df": "Garante privacy, provvedimento sulla videosorveglianza (2010)"}
_AMBQ = {"Disposizioni generali per il trattamento dei dati": "PRG", "Diritti dell'interessato": "PRD", "Soggetti che effettuano il trattamento": "PRT",
         "Sicurezza dati e sistemi": "PRY", "Trasferimenti di dati verso paesi terzi": "PRX", "Cookie": "PRC", "Regole ulteriori": "PRU",
         "Codice di Deontologia e Buona Condotta per i SIC": "PRS"}
_VQ = []
for _f in sorted(_g.glob(str(_FQ / "out_Q*.json"))):
    _d = json.loads(open(_f, encoding="utf-8").read()); _VQ += [dict(v, fetta=_d["fetta"]) for v in _d["voci"]]
def _puntoQ(v):
    fid = v.get("fonte_id")
    if fid in _NOMIQ:
        c = re.split(r"[,\s]+", str(v.get("comma") or "").strip())[0] or None
        p = P(fid, v["num"], c, None, v["obbligo"])
        if v.get("comma") and "," in str(v["comma"]): p["rif"] = f"art. {v['num']}, {'par.' if fid.startswith('UE') else 'c.'} {v['comma']}"
        return p
    return PA(fid, v["num"], _NOMIG.get(fid, fid), v["obbligo"])
for _amb, _sig in _AMBQ.items():
    vv = [v for v in _VQ if v["ambito"] == _amb]
    if not vv: continue
    macro = list(dict.fromkeys(v["macro"] for v in vv)); mid = {m: f"{_sig}-A{i+1}" for i, m in enumerate(macro)}
    ad = []
    for i, v in enumerate(vv, 1):
        a = A(f"{_sig}-{i:03d}", mid[v["macro"]], v["adempimento"], v.get("parole") or "", [], [_puntoQ(v)])
        a.update({"sintesi": v["obbligo"], "azioni": v.get("azioni", []), "processi": [f"{c} {_PROC.get(c, '')}".strip() for c in v.get("processi", []) if c in _PROC],
                  "uffici": v.get("uffici", []), "evidenze": v.get("evidenze", []), "termini": v.get("termini", ""), "destinatari": v.get("destinatari", ""), "rischio": v.get("rischio", ""), "livello": "analitico"})
        ad.append(a)
    lib("Privacy||" + _amb, _sig, [(mid[m], m) for m in macro], ad); LIB["Privacy||" + _amb]["versione"] = "2026-11-29"
_DQ = {
 "Disposizioni generali per il trattamento dei dati": ["Codice privacy, artt. 125-186 (sanzioni amministrative e penali, disposizioni finali): non presenti nel testo in biblioteca", "Provvedimento del Garante sul legittimo interesse e linee guida EDPB sul consenso: da aggiungere"],
 "Regole ulteriori": ["Codice privacy art. 130 (comunicazioni indesiderate e marketing) e registro delle opposizioni (DPR 26/2022): non presenti in biblioteca", "Linee guida del Garante sul trattamento dei dati dei lavoratori e sulla posta elettronica aziendale"],
 "Sicurezza dati e sistemi": ["Provvedimento del Garante sugli amministratori di sistema (2008): non in biblioteca", "Linee guida EDPB sulle violazioni di dati (9/2022) e sulla DPIA"],
 "Trasferimenti di dati verso paesi terzi": ["Clausole contrattuali tipo (decisione UE 2021/914) e decisione di adeguatezza UE-USA (Data Privacy Framework)"],
 "Cookie": [],
}
for _amb, _xs in _DQ.items():
    if "Privacy||" + _amb in LIB: LIB["Privacy||" + _amb]["da_analizzare"] = _xs
lib("Privacy||Codice di Deontologia e Buona Condotta per i SIC", "PRS", [("PRS-A1", "Sistemi di informazioni creditizie")], [
  A("PRS-001", "PRS-A1", "Rispettare le regole deontologiche dei sistemi di informazioni creditizie (SIC)", "SIC|centrale rischi privata|CRIF", [],
    [PX("Codice di condotta per i sistemi di informazioni creditizie (Garante, 2019)", "intero codice", "Regole su informativa, preavviso di segnalazione dei ritardi, tempi di conservazione e accesso ai dati nei SIC (testo da aggiungere alla biblioteca)")])])
LIB["Privacy||Codice di Deontologia e Buona Condotta per i SIC"]["da_analizzare"] = ["Codice di condotta per i sistemi di informazioni creditizie approvato dal Garante (2019): non in biblioteca, da scaricare e analizzare"]
