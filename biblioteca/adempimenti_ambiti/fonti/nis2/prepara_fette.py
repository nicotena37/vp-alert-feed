"""Prepara le fette di testo per la lettura analitica dell'ambito «IT e Digital||Cybersicurezza» (NIS2), punto A6 del piano (07/12/2026)."""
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
D138, DIR = "IT-decreto.legislativo-2024-09-04-138", "UE-32022L2555"
N138, NDIR = "d.lgs. 138/2024 (recepimento NIS2)", "Direttiva (UE) 2022/2555 (NIS2)"
FETTE = {
 "N1": [(D138, N138 + ", artt. 1-2", blocchi(D138, da="1", a="2"))],
 "N2": [(D138, N138 + ", artt. 3-10", blocchi(D138, da="3", a="10"))],
 "N3": [(D138, N138 + ", artt. 11-25", blocchi(D138, da="11", a="25"))],
 "N4": [(D138, N138 + ", artt. 26-44", blocchi(D138, da="26", a="44"))],
 "N5": [(DIR, NDIR + ", artt. 1-22", blocchi(DIR, da="1", a="22"))],
 "N6": [(DIR, NDIR + ", artt. 23-46 e allegati", blocchi(DIR, da="23", a="Allegato III"))],
}
if __name__ == "__main__":
    for f, fonti in FETTE.items():
        s = []
        for fid, nome, bb in fonti:
            s.append(f"FONTE_ID: {fid}\nNOME: {nome}\n")
            s += [f"=== NUM: {n}\n{('[' + r.strip() + ']' + chr(10)) if r.strip() else ''}{t}\n" for n, r, t in bb]
        (OUT / f"fonte_{f}.txt").write_text("\n".join(s), encoding="utf-8")
        print(f, sum(len(bb) for _, _, bb in fonti), "blocchi", len("".join(s)), "caratteri")
