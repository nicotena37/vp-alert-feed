"""Prepara le fette di testo per la lettura analitica dell'ambito «Modello Organizzativo 231» (d.lgs. 231/2001 e whistleblowing), punto A6 del piano (07/12/2026)."""
import json
from pathlib import Path
SP = Path(__file__).resolve().parents[4]; OUT = Path(__file__).parent
BIB = SP / "biblioteca" / "testi"
def blocchi(fid, chiavi=None, da=None, a=None):
    L = json.loads((BIB / f"{fid}.json").read_text(encoding="utf-8"))["articoli"]
    ks = [x["num"] for x in L]
    if chiavi is None: chiavi = ks[ks.index(da): ks.index(a) + 1]
    A = {x["num"]: x for x in L}
    return [(k, A[k].get("rubrica", ""), A[k]["testo"]) for k in chiavi if k in A]
D231, D24 = "IT-decreto.legislativo-2001-06-08-231", "IT-decreto.legislativo-2023-03-10-24"
N231, N24 = "d.lgs. 231/2001 (responsabilità amministrativa degli enti)", "d.lgs. 24/2023 (whistleblowing)"
FETTE = {
 "M1": [(D231, N231 + ", artt. 1-25-octiesdecies (principi, modello, sanzioni, reati presupposto)", blocchi(D231, da="1", a="25-octiesdecies"))],
 "M2": [(D231, N231 + ", artt. 26-85 (tentativo, vicende modificative, procedimento, anagrafe, disposizioni finali)", blocchi(D231, da="26", a="85"))],
 "M3": [(D24, N24 + ", artt. 1-11", blocchi(D24, da="1", a="11"))],
 "M4": [(D24, N24 + ", artt. 12-25", blocchi(D24, da="12", a="25"))],
}
if __name__ == "__main__":
    for f, fonti in FETTE.items():
        s = []
        for fid, nome, bb in fonti:
            s.append(f"FONTE_ID: {fid}\nNOME: {nome}\n")
            s += [f"=== NUM: {n}\n{('[' + r.strip() + ']' + chr(10)) if r.strip() else ''}{t}\n" for n, r, t in bb]
        (OUT / f"fonte_{f}.txt").write_text("\n".join(s), encoding="utf-8")
        print(f, sum(len(bb) for _, _, bb in fonti), "blocchi", len("".join(s)), "caratteri")
