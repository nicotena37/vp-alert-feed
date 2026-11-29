# Legal inventory analitica dell'Antiriciclaggio (29/11/2026): d.lgs. 231/2007, d.lgs. 109/2007, disposizioni Banca d'Italia (adeguata verifica 2019,
# organizzazione 2019, conservazione 2020), istruzioni e indicatori UIF, reg. UE 2023/1113, orientamenti EBA sulle misure restrittive: parte per parte.
# Fonte: biblioteca/adempimenti_ambiti/fonti/antiriciclaggio/out_A*.json. Sostituisce il livello «standard» dei 7 ambiti.
_FA = SP / "biblioteca" / "adempimenti_ambiti" / "fonti" / "antiriciclaggio"
_AMBA = {"Gestione di adeguata verifica": "AV", "Gestione Operazioni Sospette": "SOS", "Obblighi di conservazione": "CO", "Obblighi di comunicazione": "COM",
         "Contrasto al finanziamento del terrorismo": "FT", "Gestione del contante": "CONT", "Organizzazione e presidi antiriciclaggio": "ORG"}
_LAW = {"IT-decreto.legislativo-2007-11-21-231": "L", "IT-decreto.legislativo-2007-06-22-109": "F", "UE-32023R1113": "R"}
_NOMI = {"BDI-AV-2019": "Disposizioni Banca d'Italia sull'adeguata verifica (30/7/2019)", "CONSOB-a79d71a190": ORGD, "CONSOB-1f4163206b": CONS,
         "UIF-66b4c9bf0f": IND, "UIF-1d9be5dd44": SOSI, "EBA-662af4a682": EBAR}
_AUTDIR = {"BDI-AV-2019": SP / "biblioteca" / "testi"}
def _PA2(fid, num, nome, sintesi):
    if fid in _AUTDIR:
        d = json.loads((_AUTDIR[fid] / f"{fid}.json").read_text(encoding="utf-8")); a = next((x for x in d["articoli"] if x["num"] == num), None)
        return {"norma": nome, "rif": re.sub(r" \(\d+\)", "", num) + (f" – {a.get('rubrica','').strip()}" if a and a.get("rubrica") and not a["rubrica"].startswith(".") else ""),
                "testo": sintesi, "estratto": pulisci(a["testo"])[:1500] if a else "", "url": d.get("url", ""), "fonte_id": fid}
    return PA(fid, num, nome, sintesi)
_VA = []
for _f in sorted(_g.glob(str(_FA / "out_A*.json")), key=lambda s: int(re.search(r"A(\d+)", s).group(1))):
    _d = json.loads(open(_f, encoding="utf-8").read()); _VA += [dict(v, fetta=_d["fetta"]) for v in _d["voci"]]
def _puntoA(v):
    fid = v.get("fonte_id") or ""
    if fid in _LAW:
        c = re.split(r"[,\s]+", str(v.get("comma") or "").strip())[0] or None
        p = P(_LAW[fid], v["num"], c, None, v["obbligo"])
        if v.get("comma") and "," in str(v["comma"]): p["rif"] = f"art. {v['num']}, c. {v['comma']}"
        return p
    return _PA2(fid, v["num"], _NOMI.get(fid, fid), v["obbligo"])
for _amb, _sig in _AMBA.items():
    vv = [v for v in _VA if v["ambito"] == _amb]
    if not vv: continue
    macro = list(dict.fromkeys(v["macro"] for v in vv)); mid = {m: f"{_sig}-A{i+1}" for i, m in enumerate(macro)}
    ad = []
    for i, v in enumerate(vv, 1):
        a = A(f"{_sig}-{i:03d}", mid[v["macro"]], v["adempimento"], v.get("parole") or "", [], [_puntoA(v)])
        a.update({"sintesi": v["obbligo"], "azioni": v.get("azioni", []), "processi": [f"{c} {_PROC.get(c, '')}".strip() for c in v.get("processi", []) if c in _PROC],
                  "uffici": v.get("uffici", []), "evidenze": v.get("evidenze", []), "termini": v.get("termini", ""), "destinatari": v.get("destinatari", ""), "rischio": v.get("rischio", ""), "livello": "analitico"})
        ad.append(a)
    _old = LIB.get("Antiriciclaggio||" + _amb, {})
    lib("Antiriciclaggio||" + _amb, _sig, [(mid[m], m) for m in macro], ad)
    LIB["Antiriciclaggio||" + _amb]["versione"] = "2026-11-29"
    LIB["Antiriciclaggio||" + _amb]["da_analizzare"] = [x for x in DA_ANALIZZARE.get("Antiriciclaggio||" + _amb, []) if "letti solo gli artt." not in x]
