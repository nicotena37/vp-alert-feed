# Legal inventory analitica DORA (30/11/2026): Reg. (UE) 2022/2554 e atti attuativi letti articolo per articolo (11 fette),
# con azioni, processi, uffici, evidenze, termini, destinatari e conseguenze. Sostituisce la versione a «livello obblighi»
# generata dal risk assessment (genera_dora.py, non più richiamato); il collegamento al risk assessment resta per articolo.
_FD = SP / "biblioteca" / "adempimenti_ambiti" / "fonti" / "dora"
_AMBD = "IT e Digital||Resilienza operativa digitale (DORA)"
_NOMID = {"UE-32022R2554": "Reg. (UE) 2022/2554 (DORA)", "UE-32024R1774": "Reg. (UE) 2024/1774 (RTS quadro rischi TIC)",
          "UE-32025R1190": "Reg. (UE) 2025/1190 (RTS TLPT)", "UE-32024R1773": "Reg. (UE) 2024/1773 (RTS politica fornitori TIC)",
          "UE-32024R1772": "Reg. (UE) 2024/1772 (RTS classificazione incidenti)", "UE-32025R0301": "Reg. (UE) 2025/301 (RTS notifiche incidenti)",
          "UE-32025R0532": "Reg. (UE) 2025/532 (RTS subappalto)", "UE-32025R0302": "Reg. (UE) 2025/302 (ITS modelli di segnalazione)",
          "UE-32024R2956": "Reg. (UE) 2024/2956 (ITS registro delle informazioni)", "IT-decreto.legislativo-2025-03-10-23": "d.lgs. 23/2025"}
_NOMIDA = {"EBA-8edbe0bc94": "Orientamenti congiunti ESA su costi e perdite degli incidenti gravi TIC"}
for _k, _n in _NOMID.items():
    if _k not in SRC:
        _d, _A = carica(_k); SRC[_k] = {"id": _k, "nome": _n, "A": _A, "url": _d.get("url", ""), "scaricato": _d.get("scaricato_il", "")[:10]}
_MACROD = ["Governance e gestione dei rischi TIC", "Sicurezza dei sistemi, dei dati e degli accessi", "Continuità operativa e ripristino",
           "Incidenti TIC: gestione, classificazione e segnalazione", "Test di resilienza operativa digitale e TLPT",
           "Rischi da fornitori terzi di servizi TIC e registro degli accordi", "Fornitori terzi critici e sorveglianza",
           "Condivisione delle informazioni", "Vigilanza e sanzioni"]
_VD = []
for _i in range(1, 12):
    _d = json.loads((_FD / f"out_D{_i}.json").read_text(encoding="utf-8"))
    _VD += [dict(v, fetta=_d["fetta"]) for v in _d["voci"]]
_RAD = json.loads((SP / "biblioteca" / "adempimenti_ambiti" / "fonti" / "ra_dora_obblighi.json").read_text(encoding="utf-8"))
_RAIX = {}
for _a in _RAD["adempimenti"]:
    for _f in _a["fonti"]:
        _RAIX.setdefault((_f["norma"], str(_f["art"])), []).append((str(_f.get("comma") or ""), _a))
def _puntoD(v):
    fid = v.get("fonte_id") or ""
    if fid in _NOMIDA: return PA(fid, v["num"], _NOMIDA[fid], v["obbligo"])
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
    _adD.append(a)
lib(_AMBD, "DORA", [(i, m) for m, i in _mid.items() if any(x["macro"] == i for x in _adD)], _adD)
LIB[_AMBD]["versione"] = "2026-11-30"
LIB[_AMBD]["da_analizzare"] = [
    "Comunicazioni e istruzioni della Banca d'Italia su DORA (invio del registro delle informazioni, canali e modalità di segnalazione degli incidenti): non in biblioteca",
    "Q&A delle autorità europee di vigilanza (ESA) su DORA: non in biblioteca",
    "Reg. (UE) 2025/1190, art. 10, par. 6: testo troncato nella fonte scaricata, da ricontrollare",
    "Reg. (UE) 2024/2956: rinvii interni che sembrano refusi (B_07.01.0041 invece di 0050; B_06.01.0110 nel B_99.01), da verificare sulla versione consolidata",
    "d.lgs. 23/2025, art. 6: intermediari ex art. 106 TUB (rilevante per i gruppi bancari che li controllano, dal 1° gennaio 2027)",
    "Codice delle assicurazioni, art. 324 (modificato dal d.lgs. 23/2025): verificare se si applica alle banche iscritte nella sezione D del RUI",
    "DORA artt. 62-63 (modifiche a MiFIR e al regolamento benchmark): rilevanti solo se la banca opera come APA/ARM o amministratore di indici",
]
