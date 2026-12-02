"""Estrazione senza lettura (script) dai testi delle decisioni ABF: esito, importi, concorso di colpa, parte finale (2/12/2026).
Uso: python abf/estrai_abf.py [N]  -> abf/estratti.json (le prime N decisioni più recenti, o tutte)."""
import json, re, sys, glob
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent)); from gruppi_abf import gruppo
D = json.loads(Path("abf/decisioni_abf.json").read_text(encoding="utf-8"))["decisioni"]
N = int(sys.argv[1]) if len(sys.argv) > 1 else len(D)
T = {}
for f in glob.glob("abf/testi/*.jsonl"):
    for l in open(f, encoding="utf-8"):
        r = json.loads(l); T[(r["numero"], r["anno"])] = r["testo"]
EUR = re.compile(r"(?:€|euro|Euro|EUR)\s*([0-9]{1,3}(?:\.[0-9]{3})*(?:,[0-9]{1,2})?|[0-9]+(?:,[0-9]{1,2})?)")
def num(s): return float(s.replace(".", "").replace(",", "."))
def esito(dispo):
    d = dispo.lower()
    if re.search(r"cessa\w* (della |la )?materia", d): return "cessata materia"
    if re.search(r"irricevibil|inammissibil|improcedibil|non è competente|incompetenza", d): return "irricevibile"
    if re.search(r"non accoglie|respinge|rigetta|non può essere accolto", d): return "respinto"
    if re.search(r"(parzial\w*|in parte)[^.]{0,30}accogl|accogl\w*[^.]{0,40}(parzial\w*|in parte)", d): return "accolto in parte"
    if re.search(r"accogl", d): return "accolto"
    if re.search(r"accerta|dispone che l.intermediario", d): return "accolto"
    return "non rilevato"
out = []
for d in D[:N]:
    t = T.get((d["numero"], d["anno"]))
    if not t: continue
    t = re.sub(r"[ \t]+", " ", t); t = re.sub(r"\n\s*Pag\. \d+/\d+\s*\n", "\n", t)
    i = max(t.rfind("PER QUESTI MOTIVI"), t.rfind("P.Q.M."))
    if i < 0: i = len(t) - 600
    dispo = t[i:i + 900]; j = dispo.find("IL PRESIDENTE"); dispo = dispo[:j] if j > 0 else dispo
    finale = t[max(0, i - 1100):i]
    imp = [num(x) for x in EUR.findall(dispo) if num(x) > 0]
    # i 200/20 euro del contributo e del rimborso spese non sono importi riconosciuti
    ric = [x for x in imp if x not in (20.0, 200.0, 400.0)]
    cc = re.findall(r"(?:concorso|corresponsabilit|misura (?:del|pari al))[^.]{0,80}?(\d{1,3}) ?%", finale + dispo, re.I)
    out.append({"numero": d["numero"], "anno": d["anno"], "gruppo": gruppo(d), "collegio": d["collegio"], "pubblicata": d["pubblicata"],
                "materie": [f"{o['categoria']} › {o['sotto']}".rstrip(" ›") for o in d["oggetti"]],
                "esito": esito(dispo), "importo_riconosciuto": round(sum(ric), 2), "concorso_colpa_pct": int(cc[0]) if cc else None,
                "coordinamento": bool(re.search(r"COLLEGIO DI COORDINAMENTO", t[:600])), "finale": " ".join(finale.split()), "dispositivo": " ".join(dispo.split())})
Path("abf/estratti.json").write_text(json.dumps(out, ensure_ascii=False, indent=0), encoding="utf-8")
import collections
print(len(out), collections.Counter(x["esito"] for x in out))
