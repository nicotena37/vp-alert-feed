"""Prepara le fette di testo per la lettura analitica dell'ambito «Vigilanza prudenziale||Gestione dei rischi» (07/12/2026)."""
import json, re
from pathlib import Path
SP = Path(__file__).resolve().parents[4]; OUT = Path(__file__).parent
BIB, AUT = SP / "biblioteca" / "testi", SP / "biblioteca" / "testi_autorita"
def leggi(p): return json.loads(p.read_text(encoding="utf-8"))
C285 = leggi(AUT / "BDI-f915f40e44.json")["articoli"]
def blocchi_285(rr):
    return [(C285[i]["num"], C285[i].get("rubrica", ""), C285[i]["testo"]) for r in rr for i in r]
def blocchi_legge(fid, chiavi):
    A = {a["num"]: a for a in leggi(BIB / f"{fid}.json")["articoli"]}
    return [(k, A[k].get("rubrica", ""), A[k]["testo"]) for k in chiavi if k in A]
CRR = leggi(BIB / "UE-32013R0575.json")["articoli"]
GE = [a["num"] for a in CRR if re.fullmatch(r"(38[7-9]|39\d|40[0-3])(-\w+)?", a["num"])]
FETTE = {
 "G1": [("BDI-f915f40e44", "Circolare Banca d'Italia n. 285/2013, Parte Prima, Titolo III, Cap. 1 (ICAAP/ILAAP)", blocchi_285([range(669, 706)]))],
 "G2": [("BDI-f915f40e44", "Circolare Banca d'Italia n. 285/2013, Parte Prima, Titolo III, Cap. 1 (governo, SREP e allegati)", blocchi_285([range(706, 726)]))],
 "G3": [("BDI-f915f40e44", "Circolare Banca d'Italia n. 285/2013, Parte Prima, Titolo IV, Cap. 3 (RAF, funzione di controllo dei rischi, allegati sui rischi)",
         blocchi_285([range(862, 874), range(899, 902), range(914, 921), range(929, 949)]))],
 "G4": [("BDI-f915f40e44", "Circolare Banca d'Italia n. 285/2013, Parte Prima, Titolo IV, Cap. 6 (rischio di liquidità)", blocchi_285([range(989, 1031)])),
        ("IT-DLGS-1993-385", "TUB (d.lgs. 385/1993)", blocchi_legge("IT-DLGS-1993-385", ["53", "53-bis"]))],
 "G5": [("BDI-f915f40e44", "Circolare Banca d'Italia n. 285/2013, Parte Seconda, Cap. 10 (grandi esposizioni)", blocchi_285([range(1172, 1190)])),
        ("UE-32013R0575", "Reg. (UE) 575/2013 (CRR), Parte Quattro – Grandi esposizioni", blocchi_legge("UE-32013R0575", GE))],
 "G6": [("UE-32013L0036", "Direttiva 2013/36/UE (CRD), artt. 73-87-bis", blocchi_legge("UE-32013L0036", ["73", "74", "76", "77", "78", "79", "80", "81", "82", "83", "84", "85", "86", "87", "87-bis"]))],
}
if __name__ == "__main__":
    for f, fonti in FETTE.items():
        s = []
        for fid, nome, bb in fonti:
            s.append(f"FONTE_ID: {fid}\nNOME: {nome}\n")
            s += [f"=== NUM: {n}\n{('[' + r.strip() + ']\n') if r.strip() else ''}{t}\n" for n, r, t in bb]
        (OUT / f"fonte_{f}.txt").write_text("\n".join(s), encoding="utf-8")
        print(f, sum(len(bb) for _, _, bb in fonti), "blocchi", len("".join(s)), "caratteri")
