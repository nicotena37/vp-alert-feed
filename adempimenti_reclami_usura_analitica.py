# Legal inventory analitica di Gestione reclami e Contrasto all'usura (29/11/2026), parte per parte.
# Fonte: biblioteca/adempimenti_ambiti/fonti/reclami_usura/out_R*.json e out_U1.json.
_FR = SP / "biblioteca" / "adempimenti_ambiti" / "fonti" / "reclami_usura"
_LAWR = {"IT-DLGS-1993-385": "T", "IT-DLGS-2010-28": "D", "IT-DLGS-2005-206": "C", "UE-32017R0565": "M", "IT-L-1996-108": "U"}
_NOMIR = {"BDI-TRASP-2009-TESTO": TR, "BDI-a0316f9f96": CICR, "BDI-a86e1fdf30": ABF, "EBA-91366213c9": GLR, "IVASS-5b0593034a": "Regolamento ISVAP n. 24/2008",
          "BDI-USURA-ISTR-TEGM": TEGM, "BDI-32c6a838db": "Accordo quadro per la prevenzione dell'usura", "EIOPA-696c0daa50": "Orientamenti EIOPA sui reclami (intermediari)"}
_AMBR = {"Gestione reclami||Disposizioni per la gestione dei reclami": "REC", "Gestione reclami||Disciplina delle Alternative Dispute Resolution": "ADR",
         "Contrasto all'usura||Disposizioni in materia di usura": "USU", "Contrasto all'usura||Obblighi informativi - Usura": "USI"}
_VR = []
for _f in sorted(_g.glob(str(_FR / "out_*.json"))):
    _d = json.loads(open(_f, encoding="utf-8").read())
    _tema = "Contrasto all'usura||" if _d["fetta"].startswith("U") else "Gestione reclami||"
    _VR += [dict(v, fetta=_d["fetta"], amb_full=_tema + v["ambito"]) for v in _d["voci"]]
def _puntoR(v):
    fid = v.get("fonte_id") or ""
    if fid in _LAWR:
        c = re.split(r"[,\s]+", str(v.get("comma") or "").strip())[0] or None
        p = P(_LAWR[fid], v["num"], c, None, v["obbligo"])
        if v.get("comma") and "," in str(v["comma"]): p["rif"] = f"art. {v['num']}, c. {v['comma']}"
        return p
    return PA(fid, v["num"], _NOMIR.get(fid, fid), v["obbligo"])
for _amb, _sig in _AMBR.items():
    vv = [v for v in _VR if v["amb_full"] == _amb]
    if not vv: continue
    macro = list(dict.fromkeys(v["macro"] for v in vv)); mid = {m: f"{_sig}-A{i+1}" for i, m in enumerate(macro)}
    ad = []
    for i, v in enumerate(vv, 1):
        a = A(f"{_sig}-{i:03d}", mid[v["macro"]], v["adempimento"], v.get("parole") or "", [], [_puntoR(v)])
        a.update({"sintesi": v["obbligo"], "azioni": v.get("azioni", []), "processi": [f"{c} {_PROC.get(c, '')}".strip() for c in v.get("processi", []) if c in _PROC],
                  "uffici": v.get("uffici", []), "evidenze": v.get("evidenze", []), "termini": v.get("termini", ""), "destinatari": v.get("destinatari", ""), "rischio": v.get("rischio", ""), "livello": "analitico"})
        ad.append(a)
    lib(_amb, _sig, [(mid[m], m) for m in macro], ad); LIB[_amb]["versione"] = "2026-11-29"
    LIB[_amb]["da_analizzare"] = list(DA_ANALIZZARE.get(_amb, []))
LIB["Gestione reclami||Disposizioni per la gestione dei reclami"]["da_analizzare"] = [
    "Orientamenti EIOPA sui reclami degli intermediari assicurativi: in biblioteca c'è solo la pagina web, non il testo — da scaricare",
    "Tempi di risposta: la delibera CICR 275/2008 in biblioteca indica 30 giorni, le disposizioni Banca d'Italia (Sez. XI) 60 giorni — verificare la versione vigente della delibera"]
LIB["Contrasto all'usura||Disposizioni in materia di usura"]["da_analizzare"] = ["Orientamenti e comunicazioni della Banca d'Italia su interessi di mora e usura (la fonte letta dice solo che la mora è esclusa dal TEG)",
    "Decreti trimestrali MEF con i TEGM: da collegare all'alert"]
