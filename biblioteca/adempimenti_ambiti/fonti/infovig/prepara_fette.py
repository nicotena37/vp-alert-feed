"""Prepara le fette per la lettura analitica dell'ambito «Vigilanza prudenziale||Obblighi informativi - Vigilanza» (07/12/2026)."""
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
 "I1": [("UE-32013R0575", "Reg. (UE) 575/2013 (CRR), Parte Otto (informativa al pubblico), artt. 431-447", blocchi_legge("UE-32013R0575", filtro=r"(43[1-9]|44[0-7])(-\w+)?"))],
 "I2": [("UE-32013R0575", "Reg. (UE) 575/2013 (CRR), Parte Otto (informativa al pubblico), artt. 448-455", blocchi_legge("UE-32013R0575", filtro=r"(44[89]|45[0-5])(-\w+)?"))],
 "I3": [("UE-32024R3172", "Reg. di esecuzione (UE) 2024/3172 (norme tecniche sull'informativa al pubblico)", blocchi_legge("UE-32024R3172")),
        ("UE-32013L0036", "Direttiva 2013/36/UE (CRD), artt. 89-90", blocchi_legge("UE-32013L0036", ["89", "90"])),
        ("IT-DLGS-1993-385", "TUB (d.lgs. 385/1993), artt. 51-52", blocchi_legge("IT-DLGS-1993-385", ["51", "52"])),
        ("BDI-f915f40e44", "Circolare Banca d'Italia n. 285/2013: Parte Prima Tit. III Cap. 2 (informativa Stato per Stato), Parte Seconda Cap. 13 (informativa al pubblico), Parte Terza Cap. 2 (comunicazioni alla Banca d'Italia, art. 52 TUB) e Cap. 7 (vigilanza informativa)",
         blocchi_285([range(726, 731), range(1209, 1214), range(1279, 1285), range(1438, 1453)]))],
}
if __name__ == "__main__":
    for f, fonti in FETTE.items():
        s = []
        for fid, nome, bb in fonti:
            s.append(f"FONTE_ID: {fid}\nNOME: {nome}\n")
            s += [f"=== NUM: {n}\n{('[' + r.strip() + ']\n') if r.strip() else ''}{t}\n" for n, r, t in bb]
        (OUT / f"fonte_{f}.txt").write_text("\n".join(s), encoding="utf-8")
        print(f, sum(len(bb) for _, _, bb in fonti), "blocchi", len("".join(s)), "caratteri")
