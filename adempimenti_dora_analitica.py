# Legal inventory analitica DORA (30/11/2026): Reg. (UE) 2022/2554 e atti attuativi letti articolo per articolo (11 fette),
# con azioni, processi, uffici, evidenze, termini, destinatari e conseguenze. Sostituisce la versione a «livello obblighi»
# generata dal risk assessment (genera_dora.py, non più richiamato); il collegamento al risk assessment resta per articolo.
_FD = SP / "biblioteca" / "adempimenti_ambiti" / "fonti" / "dora"
_AMBD = "IT e Digital||Resilienza operativa digitale (DORA)"
_NOMID = {"UE-32022R2554": "Reg. (UE) 2022/2554 (DORA)", "UE-32024R1774": "Reg. (UE) 2024/1774 (RTS quadro rischi TIC)",
          "UE-32025R1190": "Reg. (UE) 2025/1190 (RTS TLPT)", "UE-32024R1773": "Reg. (UE) 2024/1773 (RTS politica fornitori TIC)",
          "UE-32024R1772": "Reg. (UE) 2024/1772 (RTS classificazione incidenti)", "UE-32025R0301": "Reg. (UE) 2025/301 (RTS notifiche incidenti)",
          "UE-32025R0532": "Reg. (UE) 2025/532 (RTS subappalto)", "UE-32025R0302": "Reg. (UE) 2025/302 (ITS modelli di segnalazione)",
          "UE-32024R2956": "Reg. (UE) 2024/2956 (ITS registro delle informazioni)", "IT-decreto.legislativo-2025-03-10-23": "d.lgs. 23/2025", "IT-decreto.legislativo-2005-09-07-209": "Codice delle assicurazioni private (d.lgs. 209/2005)"}
_NOMIDA = {"EBA-8edbe0bc94": "Orientamenti congiunti ESA su costi e perdite degli incidenti gravi TIC"}
for _k, _n in _NOMID.items():
    if _k not in SRC:
        _d, _A = carica(_k); SRC[_k] = {"id": _k, "nome": _n, "A": _A, "url": _d.get("url", ""), "scaricato": _d.get("scaricato_il", "")[:10]}
_MACROD = ["Governance e gestione dei rischi TIC", "Sicurezza dei sistemi, dei dati e degli accessi", "Continuità operativa e ripristino",
           "Incidenti TIC: gestione, classificazione e segnalazione", "Test di resilienza operativa digitale e TLPT",
           "Rischi da fornitori terzi di servizi TIC e registro degli accordi", "Fornitori terzi critici e sorveglianza",
           "Condivisione delle informazioni", "Vigilanza e sanzioni"]
_VD = []
for _i in range(1, 16):   # D15 (30/11/2026): parti rivolte ad altri perimetri (CCP, sedi, assicurazioni, SIM/SGR, fondi pensione...)   # D12: rettifica dell'ITS registro, d.lgs. 23/2025 art. 6, CAP art. 324, DORA artt. 62-63 (30/11/2026)
    _d = json.loads((_FD / f"out_D{_i}.json").read_text(encoding="utf-8"))
    _VD += [dict(v, fetta=_d["fetta"]) for v in _d["voci"]]
_RAD = json.loads((SP / "biblioteca" / "adempimenti_ambiti" / "fonti" / "ra_dora_obblighi.json").read_text(encoding="utf-8"))
_RAIX = {}
for _a in _RAD["adempimenti"]:
    for _f in _a["fonti"]:
        _RAIX.setdefault((_f["norma"], str(_f["art"])), []).append((str(_f.get("comma") or ""), _a))
_BDA = SP / "biblioteca" / "testi_autorita"
def _puntoD(v):
    fid = v.get("fonte_id") or ""
    if fid.startswith(("BDI-DORA-", "EBA-DORA-")):   # comunicazioni Banca d'Italia e FAQ ESA (biblioteca_dora.py)
        if (_BDA / f"{fid}.json").exists():
            _t = json.loads((_BDA / f"{fid}.json").read_text(encoding="utf-8"))["titolo"]
            return PA(fid, v["num"], _t, v["obbligo"])
        if fid not in SRC:
            _d, _A = carica(fid); SRC[fid] = {"id": fid, "nome": _d["titolo"], "A": _A, "url": _d.get("url", ""), "scaricato": _d.get("scaricato_il", "")[:10]}
    if fid in _NOMIDA: return PA(fid, v["num"], _NOMIDA[fid], v["obbligo"])
    if str(v.get("comma") or "").startswith("rettifica"):
        return {"norma": "Rettifica del Reg. (UE) 2024/2956 (GU L del 19.9.2025)", "rif": "Allegato I", "testo": v["obbligo"],
                "estratto": "Sintesi della rettifica (testo ufficiale in inglese, non in biblioteca): " + v["obbligo"], "url": "https://eur-lex.europa.eu/eli/reg_impl/2024/2956/corrigendum/2025-09-19/oj/eng", "fonte_id": "UE-32024R2956-rett-20250919"}
    s = SRC[fid]; c = str(v.get("comma") or "").strip(); c1 = re.split(r"[,\s]+", c)[0] if c else None
    ue = fid.startswith("UE")
    num = str(v["num"]); art = num if re.fullmatch(r"\d+[a-z-]*", num) else None
    e = (estratto(s["A"], num, c1) if art else "") or (estratto(s["A"], num) if art else "") or pulisci(s["A"].get(num, ""))
    rif = (f"art. {num}" if art else num) + (f", {'par.' if ue else 'c.'} {c}" if c and art else (f" – {c}" if c else ""))
    return {"norma": s["nome"], "rif": rif, "testo": v["obbligo"], "estratto": (e or "")[:1500], "url": s["url"], "fonte_id": fid}
def _raD(v):
    xs = _RAIX.get((v.get("fonte_id"), str(v["num"])), [])
    c = str(v.get("comma") or "").split(",")[0].strip()
    m = next((a for cc, a in xs if c and cc == c), None) or (xs[0][1] if xs else None)
    return m
import importlib.util as _ilu
_sp = _ilu.spec_from_file_location("perimetri_dora", SP / "perimetri_dora.py"); _PERD = _ilu.module_from_spec(_sp); _sp.loader.exec_module(_PERD)
_mid = {m: f"DO-M{i+1}" for i, m in enumerate(_MACROD)}
_adD = []
for _n, v in enumerate(sorted(_VD, key=lambda v: (_MACROD.index(v["macro"]) if v["macro"] in _MACROD else 99, v["fetta"])), 1):
    if v["macro"] not in _mid: _mid[v["macro"]] = f"DO-M{len(_mid)+1}"
    a = A(f"DO-{_n:03d}", _mid[v["macro"]], v["adempimento"], v.get("parole") or "", [], [_puntoD(v)])
    r = _raD(v)
    a.update({"sintesi": v["obbligo"], "azioni": v.get("azioni", []), "processi": [f"{c} {_PROC.get(c, '')}".strip() for c in v.get("processi", []) if c in _PROC],
              "uffici": v.get("uffici", []), "evidenze": v.get("evidenze", []), "termini": v.get("termini", ""), "destinatari": v.get("destinatari", ""),
              "rischio": v.get("rischio", "") or (r.get("sanz_txt") or "" if r else ""), "livello": "analitico"})
    if r: a["ra"] = f"{_RAD['ra']}/{r['_id']}"; a["sanzione"] = r.get("sanz_txt") or ""
    _pp, _pe, _pc = _PERD.perimetri(v)   # perimetri DORA (30/11/2026): a chi si applica l'obbligo
    a.update({"perimetri": _pp, "perimetri_esclusi": _pe, "condizioni": _pc, "art_dora": _PERD.art_dora(v)})
    _adD.append(a)
# revisione indipendente dei perimetri (30/11/2026): correzioni motivate sul testo, applicate per fonte + riferimento + titolo
_REVP = {(x["fonte_id"], x["rif"], x["titolo"]): x for x in json.loads((_FD / "perimetri_revisione.json").read_text(encoding="utf-8"))}
for a in _adD:
    x = _REVP.get((a["punti"][0]["fonte_id"], a["punti"][0]["rif"], a["titolo"]))
    if x: a.update({"perimetri": x["perimetri"] or ["tutti"], "perimetri_esclusi": x["esclusi"], "condizioni": x["condizioni"], "perimetri_revisione": x["motivo"]})
lib(_AMBD, "DORA", [(i, m) for m, i in _mid.items() if any(x["macro"] == i for x in _adD)], _adD)
LIB[_AMBD]["versione"] = "2026-11-30"
LIB[_AMBD]["perimetri"] = [{"id": c[0], "nome": c[1], "base": c[2], "regime": c[3], "nota": c[4]} for c in _PERD.CATALOGO]
LIB[_AMBD]["condizioni"] = _PERD.CONDIZIONI
LIB[_AMBD]["da_analizzare"] = [
    "Q&A delle autorità europee (database Q&A DORA, domande singole): integrate solo le FAQ ESA sul registro delle informazioni (14/2/2025); le altre Q&A vanno lette dal database EBA/EIOPA/ESMA",
]
