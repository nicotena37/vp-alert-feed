"""Prepara le fette per la lettura analitica dell'ambito «Vigilanza prudenziale||Obbligazioni garantite» (07/12/2026)."""
import json, re
from pathlib import Path
SP = Path(__file__).resolve().parents[4]; OUT = Path(__file__).parent
BIB, AUT = SP / "biblioteca" / "testi", SP / "biblioteca" / "testi_autorita"
def leggi(p): return json.loads(p.read_text(encoding="utf-8"))
C285 = leggi(AUT / "BDI-f915f40e44.json")["articoli"]
def blocchi_285(rr): return [(C285[i]["num"], C285[i].get("rubrica", ""), C285[i]["testo"]) for r in rr for i in r]
def blocchi_legge(fid, chiavi=None, filtro=None):
    A = leggi(BIB / f"{fid}.json")["articoli"]
    return [(a["num"], a.get("rubrica", ""), a["testo"]) for a in A if (chiavi is None or a["num"] in chiavi) and (filtro is None or re.fullmatch(filtro, a["num"]))]
FETTE = {
 "O1": [("IT-legge-1999-04-30-130", "Legge 130/1999, Titolo I-bis (obbligazioni bancarie garantite, artt. 7-bis e seguenti)", blocchi_legge("IT-legge-1999-04-30-130", filtro=r"7-\w+")),
        ("IT-decreto.legislativo-2021-11-05-190", "d.lgs. 190/2021 (recepimento della direttiva (UE) 2019/2162), artt. 2-4", blocchi_legge("IT-decreto.legislativo-2021-11-05-190", ["2", "3", "4"])),
        ("UE-32013R0575", "Reg. (UE) 575/2013 (CRR), art. 129", blocchi_legge("UE-32013R0575", ["129"]))],
 "O2": [("BDI-f915f40e44", "Circolare Banca d'Italia n. 285/2013, Parte Terza, Cap. 3 (obbligazioni bancarie garantite)", blocchi_285([range(1285, 1337)]))],
 "O3": [("UE-32019L2162", "Direttiva (UE) 2019/2162 (obbligazioni garantite)", blocchi_legge("UE-32019L2162"))],
}
if __name__ == "__main__":
    for f, fonti in FETTE.items():
        s = []
        for fid, nome, bb in fonti:
            s.append(f"FONTE_ID: {fid}\nNOME: {nome}\n")
            s += [f"=== NUM: {n}\n{('[' + r.strip() + ']\n') if r.strip() else ''}{t}\n" for n, r, t in bb]
        (OUT / f"fonte_{f}.txt").write_text("\n".join(s), encoding="utf-8")
        print(f, sum(len(bb) for _, _, bb in fonti), "blocchi", len("".join(s)), "caratteri")
