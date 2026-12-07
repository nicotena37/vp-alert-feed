# Funzione comune per gli ambiti letti con la doppia lettura dell'attività programmata (dal 07/12/2026): legge le fette rivedute
# biblioteca/adempimenti_ambiti/fonti/<cartella>/out_<L>*.json e costruisce la libreria analitica dell'ambito.
# Eseguito da adempimenti_ambiti.py prima dei singoli ambiti (usa A, lib, LIB, SRC, carica, estratto, pulisci, PA, _PROC, _g).
_C285 = "Circolare Banca d'Italia n. 285/2013 (Disposizioni di vigilanza per le banche)"
def ambito_analitico(cartella, lettera, amb, sigla, macro, nomi, cap285=None, alias=None, versione="2026-12-07"):
    """nomi: {fonte_id: nome breve} per le leggi in biblioteca/testi; cap285: {fetta: 'Parte …, Cap. …'} per la Circ. 285."""
    cart = SP / "biblioteca" / "adempimenti_ambiti" / "fonti" / cartella; alias = alias or {}; cap285 = cap285 or {}
    for k, n in nomi.items():
        if k not in SRC:
            d, A_ = carica(k); SRC[k] = {"id": k, "nome": n, "A": A_, "url": d.get("url", ""), "scaricato": d.get("scaricato_il", "")[:10]}
    VV = []
    for f in sorted(_g.glob(str(cart / f"out_{lettera}*.json"))):
        d = json.loads(open(f, encoding="utf-8").read()); VV += [dict(v, fetta=d["fetta"]) for v in d["voci"]]
    def punto(v):
        fid = v["fonte_id"]; c = str(v.get("comma") or "").strip()
        if fid == "BDI-f915f40e44":
            return PA(fid, v["num"], _C285, v["obbligo"], rif=f"{cap285.get(v['fetta'], '')}, {re.sub(r' [(]\d+[)]', '', v['num'])}".lstrip(", ") + (f" ({c})" if c and c not in v["num"] else ""))
        s = SRC[fid]; num = str(v["num"]); ue = fid.startswith("UE"); c1 = re.split(r"[,\s]+", c)[0] if c else None
        e = (estratto(s["A"], num, c1) if c1 else "") or estratto(s["A"], num) or pulisci(s["A"].get(num, ""))
        rif = f"art. {num}" + (f", {'par.' if ue else 'c.'} {c}" if c else "")
        return {"norma": s["nome"], "rif": rif, "testo": v["obbligo"], "estratto": (e or "")[:1500], "url": s["url"], "fonte_id": fid}
    mid = {m: f"{sigla}-M{i+1}" for i, m in enumerate(macro)}; ad = []
    for n, v in enumerate(sorted(VV, key=lambda v: (macro.index(v["macro"]) if v["macro"] in macro else 99, v["fetta"])), 1):
        if v["macro"] not in mid: mid[v["macro"]] = f"{sigla}-M{len(mid)+1}"
        a = A(f"{sigla}-{n:03d}", mid[v["macro"]], v["adempimento"], v.get("parole") or "", [], [punto(v)])
        a.update({"sintesi": v["obbligo"], "azioni": v.get("azioni", []), "processi": [f"{c} {_PROC.get(c, '')}".strip() for c in v.get("processi", []) if c in _PROC],
                  "uffici": v.get("uffici", []), "evidenze": v.get("evidenze", []), "termini": v.get("termini", ""), "destinatari": v.get("destinatari", ""),
                  "rischio": v.get("rischio", ""), "livello": "analitico", "perimetri": v.get("perimetri") or ["banca"], "perimetri_esclusi": v.get("perimetri_esclusi", []),
                  "condizioni": list(dict.fromkeys(alias.get(c, c) for c in v.get("condizioni", []))), "lettura": f"doppia (prima lettura + revisione indipendente, {versione[8:10]}/{versione[5:7]}/{versione[:4]})"})
        ad.append(a)
    lib(amb, sigla, [(i, m) for m, i in mid.items() if any(x["macro"] == i for x in ad)], ad)
    LIB[amb]["versione"] = versione
    return LIB[amb]
