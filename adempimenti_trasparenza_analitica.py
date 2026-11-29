# Legal inventory analitica della Trasparenza (29/11/2026): ogni articolo del TUB (Titolo VI, artt. 115-128) e ogni sezione/paragrafo delle
# Disposizioni Banca d'Italia sulla trasparenza diventa uno o più obblighi, con adempimento, azioni, processi ABI, uffici, evidenze e termini.
# Fonte: biblioteca/adempimenti_ambiti/fonti/trasparenza/out_S*.json (analisi parte per parte; gli esclusi sono motivati).
import glob as _g
_FT = SP / "biblioteca" / "adempimenti_ambiti" / "fonti" / "trasparenza"
_PROC = {f"P{i+1:03d}": x["p"].split(" > ")[-1] for i, x in enumerate(json.loads((SP / "biblioteca" / "processi_abi.json").read_text(encoding="utf-8")))}
_AMB = {"Adempimenti organizzativi in materia di trasparenza": "TRO", "Tutela del consumatore": "TUC", "Servizi al consumatore": "SEC", "Accessibilità e inclusione finanziaria": "ACC"}
_TEM = "Trasparenza e tutela del consumatore||"
_VOCI, _ESCL = [], []
for _f in sorted(_g.glob(str(_FT / "out_S*.json"))):
    _d = json.loads(open(_f, encoding="utf-8").read()); _VOCI += [dict(v, fetta=_d["fetta"]) for v in _d["voci"]]; _ESCL += [dict(e, fetta=_d["fetta"]) for e in _d["esclusi"]]
_TUBF = {"S6", "S7", "S9"}
def _punto(v):
    if v["fetta"] in _TUBF:
        c = re.split(r"[,\s]+", str(v.get("comma") or "").strip())[0] or None
        p = P("T", v["num"], c, None, v["obbligo"])
        if v.get("comma") and "," in str(v["comma"]): p["rif"] = f"art. {v['num']}, c. {v['comma']}"
        return p
    return PA(TRI, v["num"], TR, v["obbligo"])
_extra = {k: [a for a in LIB[_TEM + k]["adempimenti"] if a["id"] in ("TUC-12", "TUC-13", "SEC-06", "SEC-07", "ACC-01", "ACC-02", "ACC-03")] for k in _AMB}
_extra_macro = {k: [m for m in LIB[_TEM + k]["macro"] if any(a["macro"] == m["id"] for a in _extra[k])] for k in _AMB}
for _amb, _sig in _AMB.items():
    vv = [v for v in _VOCI if v["ambito"] == _amb]
    macro = list(dict.fromkeys(v["macro"] for v in vv)); mid = {m: f"{_sig}-A{i+1}" for i, m in enumerate(macro)}
    ad = []
    for i, v in enumerate(vv, 1):
        a = A(f"{_sig}-{i:03d}", mid[v["macro"]], v["adempimento"], v.get("parole") or "", [], [_punto(v)])
        a.update({"sintesi": v["obbligo"], "azioni": v.get("azioni", []), "processi": [f"{c} {_PROC.get(c, '')}".strip() for c in v.get("processi", []) if c in _PROC],
                  "uffici": v.get("uffici", []), "evidenze": v.get("evidenze", []), "termini": v.get("termini", ""), "destinatari": v.get("destinatari", ""), "rischio": v.get("rischio", ""), "livello": "analitico"})
        ad.append(a)
    lib(_TEM + _amb, _sig, [(mid[m], m) for m in macro] + [(m["id"], m["titolo"]) for m in _extra_macro[_amb]], ad + _extra[_amb])
    LIB[_TEM + _amb]["versione"] = "2026-11-29"
for _amb in _AMB:
    LIB[_TEM + _amb]["da_analizzare"] = [x for x in DA_ANALIZZARE.get(_TEM + _amb, []) if "tramite le disposizioni" not in x]
