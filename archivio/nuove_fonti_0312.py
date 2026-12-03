"""03/12/2026: fonti mancanti nel confronto con il caricamento manuale della settimana 48 e lettura completa a ogni giro.
- tutti i siti passano a frequenza «ogni giro» (prima BCE, FSB, ESRB, EDPB, BIS, MEF, Governo, Camera, AGCM, MIMIT, Teleborsa
  erano settimanali e il giro leggero li saltava: persi BCE statistiche/SMA e FSB derivati OTC);
- nuovo sito CIPA (feed RSS ufficiale, stessa piattaforma della Banca d'Italia);
- ABI: feed della categoria Comunicati (oltre alle novità);
- Senato: pagina della Commissione parlamentare di inchiesta sul sistema bancario, finanziario e assicurativo.
Uso: python3 nuove_fonti_0312.py fonti_rss.json"""
import json, sys
p = sys.argv[1]; d = json.load(open(p, encoding="utf-8"))
N = "aggiunta il 03/12/2026 (mancava nel confronto con il caricamento manuale della settimana 48)"
for s in d["siti"]:
    if s.get("frequenza") != "ogni giro":
        s["frequenza_precedente"] = s.get("frequenza"); s["frequenza"] = "ogni giro"
d["nota_frequenza"] = "Dal 03/12/2026 tutti i siti si leggono a ogni giro (indicazione dell'utente: non saltare fonti per risparmiare token)."
siti = {s["sito"]: s for s in d["siti"]}
if "CIPA" not in siti:
    d["siti"].append({"sito": "CIPA", "ente": "CIPA - Convenzione interbancaria per l'automazione", "pagina_apertura": "https://www.cipa.it/attivita/notizie-eventi/index.html",
                      "affidabilita": "Affidabile", "nota_affidabilita": f"feed RSS ufficiale (piattaforma della Banca d'Italia): rilevazioni sull'IT nel settore bancario; {N}",
                      "frequenza": "ogni giro",
                      "feed": [{"nome": "CIPA - novità", "url": "https://www.cipa.it/util/index.rss.html", "categoria": "Vigilanza", "prefisso": "CIPA - "}]})
abi = siti.get("ABI")
if abi and not any("category/comunicati" in f["url"] for f in abi["feed"]):
    abi["feed"].append({"nome": "ABI - comunicati", "url": "https://www.abi.it/category/comunicati/feed/", "categoria": "Notizie"})
sen = siti.get("Senato della Repubblica")
if sen and not any("30525" in f["url"] for f in sen["feed"]):
    sen["feed"].append({"nome": "Senato - Commissione d'inchiesta sul sistema bancario, finanziario e assicurativo", "url": "https://www.senato.it/30525?seduta_anno=2026",
                        "categoria": "Normativa", "tipo": "elenco_link", "schema": "(PDFServer/(BGT|DF)/\\d+\\.pdf|/CLS/pub/sfs/view/|showdoc)",
                        "nota": f"{N}; pagina sedute della commissione bicamerale: schema dei link da verificare al primo giro (foglio Stato fonti RSS)"})
json.dump(d, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("ok", len(d["siti"]), "siti")
