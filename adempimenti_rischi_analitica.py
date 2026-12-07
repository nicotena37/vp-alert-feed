# Legal inventory analitica «Vigilanza prudenziale || Gestione dei rischi» (07/12/2026): doppia lettura (prima lettura parte per parte +
# revisione indipendente che corregge) di Circ. Banca d'Italia 285/2013 (Parte Prima Tit. III Cap. 1 ICAAP/ILAAP/SREP; Tit. IV Cap. 3
# RAF, funzione di controllo dei rischi e allegati sui rischi; Tit. IV Cap. 6 rischio di liquidità; Parte Seconda Cap. 10 grandi
# esposizioni), CRR Parte Quattro (artt. 387-403), CRD artt. 73-87-bis, TUB artt. 53-53-bis. Fette e revisioni in fonti/rischi/.
# Eseguito da adempimenti_ambiti.py (usa A, lib, LIB, SRC, carica, estratto, pulisci, PA, _PROC).
_FG = SP / "biblioteca" / "adempimenti_ambiti" / "fonti" / "rischi"
_AMBG = "Vigilanza prudenziale||Gestione dei rischi"
_NOMIG2 = {"UE-32013R0575": "Reg. (UE) 575/2013 (CRR)", "UE-32013L0036": "Direttiva 2013/36/UE (CRD)", "IT-DLGS-1993-385": "TUB (d.lgs. 385/1993)"}
for _k, _n in _NOMIG2.items():
    if _k not in SRC:
        _d, _A = carica(_k); SRC[_k] = {"id": _k, "nome": _n, "A": _A, "url": _d.get("url", ""), "scaricato": _d.get("scaricato_il", "")[:10]}
_C285 = "Circolare Banca d'Italia n. 285/2013 (Disposizioni di vigilanza per le banche)"
_MACROG = ["Governo dei rischi e Risk Appetite Framework", "Funzione di controllo dei rischi (risk management)", "ICAAP e ILAAP",
           "SREP e rapporti con la vigilanza", "Rischio di credito, controparte e concentrazione", "Grandi esposizioni",
           "Rischi di mercato, tasso di interesse (IRRBB) e leva finanziaria", "Rischio di liquidità e funding",
           "Rischio operativo e altri rischi (paese, modello, reputazionale, ESG)", "Stress test"]
_CONDG = {"su_scelta": "scelta_banca", "impresa_madre_ue_estera": "madre_ue_altro_stato", "ente_piccolo_non_complesso": "piccoli_non_complessi"}
_VG = []
for _f in sorted(_g.glob(str(_FG / "out_G*.json"))):
    _d = json.loads(open(_f, encoding="utf-8").read()); _VG += [dict(v, fetta=_d["fetta"]) for v in _d["voci"]]
_REVG = {}
for _f in sorted(_g.glob(str(_FG / "revisione_G*.json"))):
    _d = json.loads(open(_f, encoding="utf-8").read())
    for _c in _d.get("correzioni", []): _REVG.setdefault((_d["fetta"], _c.get("num", "")), []).append(_c.get("motivo", ""))
def _puntoG(v):
    fid = v["fonte_id"]; c = str(v.get("comma") or "").strip()
    if fid == "BDI-f915f40e44":
        _cap = {"G1": "Parte Prima, Tit. III, Cap. 1", "G2": "Parte Prima, Tit. III, Cap. 1", "G3": "Parte Prima, Tit. IV, Cap. 3",
                "G4": "Parte Prima, Tit. IV, Cap. 6", "G5": "Parte Seconda, Cap. 10"}[v["fetta"]]
        return PA(fid, v["num"], _C285, v["obbligo"], rif=f"{_cap}, {re.sub(r' [(]\d+[)]', '', v['num'])}" + (f" ({c})" if c and c not in v["num"] else ""))
    s = SRC[fid]; num = str(v["num"]); ue = fid.startswith("UE"); c1 = re.split(r"[,\s]+", c)[0] if c else None
    e = (estratto(s["A"], num, c1) if c1 else "") or estratto(s["A"], num) or pulisci(s["A"].get(num, ""))
    rif = f"art. {num}" + (f", {'par.' if ue else 'c.'} {c}" if c else "")
    return {"norma": s["nome"], "rif": rif, "testo": v["obbligo"], "estratto": (e or "")[:1500], "url": s["url"], "fonte_id": fid}
_midG = {m: f"GRI-M{i+1}" for i, m in enumerate(_MACROG)}
_adG = []
for _n, v in enumerate(sorted(_VG, key=lambda v: (_MACROG.index(v["macro"]) if v["macro"] in _MACROG else 99, v["fetta"])), 1):
    if v["macro"] not in _midG: _midG[v["macro"]] = f"GRI-M{len(_midG)+1}"
    a = A(f"GRI-{_n:03d}", _midG[v["macro"]], v["adempimento"], v.get("parole") or "", [], [_puntoG(v)])
    a.update({"sintesi": v["obbligo"], "azioni": v.get("azioni", []), "processi": [f"{c} {_PROC.get(c, '')}".strip() for c in v.get("processi", []) if c in _PROC],
              "uffici": v.get("uffici", []), "evidenze": v.get("evidenze", []), "termini": v.get("termini", ""), "destinatari": v.get("destinatari", ""),
              "rischio": v.get("rischio", ""), "livello": "analitico", "perimetri": v.get("perimetri") or ["banca"], "perimetri_esclusi": v.get("perimetri_esclusi", []),
              "condizioni": list(dict.fromkeys(_CONDG.get(c, c) for c in v.get("condizioni", []))), "lettura": "doppia (prima lettura + revisione indipendente, 07/12/2026)"})
    _adG.append(a)
lib(_AMBG, "GRI", [(i, m) for m, i in _midG.items() if any(x["macro"] == i for x in _adG)], _adG)
LIB[_AMBG]["versione"] = "2026-12-07"
LIB[_AMBG]["condizioni"] = {
    "capogruppo": "Per la capogruppo o il livello consolidato del gruppo", "gruppo_bancario": "Banche appartenenti a un gruppo bancario",
    "controllata_gruppo": "Banche controllate di un gruppo", "su_richiesta": "Su richiesta o decisione dell'autorità di vigilanza",
    "modelli_interni": "Banche che usano modelli interni per i requisiti patrimoniali", "metodologie_interne_liquidita": "Banche con metodologie interne per il rischio di liquidità",
    "classe_1": "Banche di classe 1 (ICAAP)", "classe_2": "Banche di classe 2 (ICAAP)", "classe_3": "Banche di classe 3 (ICAAP)",
    "significativi": "Solo banche significative (vigilate dalla BCE)", "meno_significative": "Solo banche meno significative (vigilate dalla Banca d'Italia)",
    "piccoli_non_complessi": "Enti piccoli e non complessi (CRR art. 4)", "complessita_ridotta": "Banche a complessità operativa ridotta",
    "scelta_banca": "Facoltà a scelta della banca", "portafoglio_negoziazione": "Banche con portafoglio di negoziazione", "g_sii": "Enti a rilevanza sistemica globale (G-SII)",
    "madre_ue_altro_stato": "Banche con impresa madre UE di un altro Stato membro", "macro_categoria_srep_1_2": "Banche delle macro-categorie SREP 1 e 2",
}
LIB[_AMBG]["da_analizzare"] = [
    "CRD artt. 81 (rischio di concentrazione), 84 (rischio di tasso del portafoglio bancario) e 87 (leva finanziaria eccessiva): in biblioteca il testo è sostituito dalla tavola di concordanza (errore di estrazione); contenuti coperti dalla Circ. 285 (Tit. III Cap. 1 e Tit. IV Cap. 3 All. A), testo da riscaricare",
    "CRR artt. 389 (definizione di esposizione) e 398: in biblioteca solo righe della tavola di concordanza; da riscaricare e leggere",
    "CRD art. 76 par. 1: cadenza del riesame delle politiche di rischio da verificare sul testo ufficiale (il consolidato in biblioteca è incoerente)",
    "Orientamenti EBA su governance interna (EBA/GL/2021/05), IRRBB e CSRBB (EBA/GL/2022/14), stress test (EBA/GL/2018/04), rischi ESG (EBA/GL/2025/01), concessione e monitoraggio dei prestiti (EBA/GL/2020/06): non in biblioteca",
    "CRR Parte Sei (liquidità: LCR e NSFR, artt. 411-428) e Reg. delegato (UE) 2015/61: da leggere nell'ambito «Requisiti patrimoniali e di liquidità»",
]
