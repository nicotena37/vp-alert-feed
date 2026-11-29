# Legal inventory analitica di Incassi e pagamenti (29/11/2026): d.lgs. 11/2010, reg. UE 260/2012 e 2024/886 (SEPA e bonifici istantanei),
# d.lgs. 135/2015, reg. delegato UE 2018/389 (autenticazione forte), L. 386/1990 e DM 458/2001 (assegni e CAI), DM 205/2014, L. 720/1984 (tesoreria unica).
_FP = SP / "biblioteca" / "adempimenti_ambiti" / "fonti" / "pagamenti"
_NOMIP = {"IT-DLGS-2010-11": "d.lgs. 11/2010 (servizi di pagamento)", "UE-32012R0260": "Reg. (UE) 260/2012 (SEPA)", "UE-REG-2024-886": "Reg. (UE) 2024/886 (bonifici istantanei)",
          "IT-decreto.legislativo-2015-08-18-135": "d.lgs. 135/2015", "UE-32018R0389": "Reg. delegato (UE) 2018/389 (autenticazione forte)",
          "IT-legge-1990-12-15-386": "L. 386/1990 (assegni e CAI)", "IT-decreto-2001-11-07-458": "DM 458/2001 (archivio CAI)",
          "IT-decreto-2014-10-03-205": "DM 205/2014 (assegni in forma elettronica)", "IT-L-1984-720": "L. 720/1984 (tesoreria unica)"}
for _k, _n in _NOMIP.items():
    if _k not in SRC:
        _d, _A = carica(_k); SRC[_k] = {"id": _k, "nome": _n, "A": _A, "url": _d.get("url", ""), "scaricato": _d.get("scaricato_il", "")[:10]}
_AMBP = {"Sistemi e mezzi di pagamento": "PAG", "Servizi di accesso ai conti (PISP/AISP)": "PIS", "Gestione Tesoreria Enti": "TES"}
_SKIP = {("IT-DLGS-2010-11", "34"), ("UE-REG-2024-886", "1"), ("UE-REG-2024-886", "5-ter"), ("UE-REG-2024-886", "5-quater"), ("UE-REG-2024-886", "5-quinquies")}  # già in Trasparenza o nel testo consolidato del 260/2012
_VP = []
for _f in sorted(_g.glob(str(_FP / "out_P*.json"))):
    _d = json.loads(open(_f, encoding="utf-8").read()); _VP += [dict(v, fetta=_d["fetta"]) for v in _d["voci"] if (v.get("fonte_id"), v["num"]) not in _SKIP]
def _puntoP(v):
    fid = v.get("fonte_id"); c = re.split(r"[,\s]+", str(v.get("comma") or "").strip())[0] or None
    p = P(fid, v["num"], c, None, v["obbligo"])
    if v.get("comma") and "," in str(v["comma"]): p["rif"] = f"art. {v['num']}, c. {v['comma']}"
    return p
for _amb, _sig in _AMBP.items():
    vv = [v for v in _VP if v["ambito"] == _amb]
    if not vv: continue
    macro = list(dict.fromkeys(v["macro"] for v in vv)); mid = {m: f"{_sig}-A{i+1}" for i, m in enumerate(macro)}
    ad = []
    for i, v in enumerate(vv, 1):
        a = A(f"{_sig}-{i:03d}", mid[v["macro"]], v["adempimento"], v.get("parole") or "", [], [_puntoP(v)])
        a.update({"sintesi": v["obbligo"], "azioni": v.get("azioni", []), "processi": [f"{c} {_PROC.get(c, '')}".strip() for c in v.get("processi", []) if c in _PROC],
                  "uffici": v.get("uffici", []), "evidenze": v.get("evidenze", []), "termini": v.get("termini", ""), "destinatari": v.get("destinatari", ""), "rischio": v.get("rischio", ""), "livello": "analitico"})
        ad.append(a)
    lib("Incassi e pagamenti||" + _amb, _sig, [(mid[m], m) for m in macro], ad); LIB["Incassi e pagamenti||" + _amb]["versione"] = "2026-11-29"
LIB["Incassi e pagamenti||Sistemi e mezzi di pagamento"]["da_analizzare"] = [
    "Regio decreto 1736/1933 (legge sull'assegno): in biblioteca c'è solo il decreto di approvazione, non gli articoli",
    "Reg. (UE) 2021/1230 sui pagamenti transfrontalieri e reg. (UE) 2015/751 sulle commissioni interbancarie delle carte: da analizzare",
    "Direttiva PSD2 (2015/2366): letta tramite il d.lgs. 11/2010 che la recepisce; regolamento e direttiva PSD3/PSR in arrivo da monitorare",
    "Disposizioni Banca d'Italia su sicurezza e incidenti nei servizi di pagamento e orientamenti EBA (frodi, incidenti gravi)"]
LIB["Incassi e pagamenti||Gestione Tesoreria Enti"]["da_analizzare"] = ["Decreti MEF e regole Banca d'Italia/SIOPE+ per i tesorieri degli enti: non in biblioteca"]
