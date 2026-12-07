"""Biblioteca: comunicazioni Banca d'Italia su DORA e FAQ delle autorità europee (30/11/2026).
Per ogni pagina: salva il testo della pagina e scarica i PDF collegati nel contenuto; per ogni PDF: lo divide in parti
(biblioteca_pdf). Salva in biblioteca/testi_autorita/ con id BDI-DORA-* / EBA-DORA-*; elenco in biblioteca/corpus_dora.json."""
import hashlib, json, re
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urljoin
import rete_cortese as rc      # robots.txt, pausa per host, User-Agent unico
from bs4 import BeautifulSoup
import biblioteca_pdf
from biblioteca import impronta

B = Path("biblioteca"); T = B / "testi_autorita"; P = B / "pdf_dora"; P.mkdir(parents=True, exist_ok=True)
UA = rc.UA
FONTI = [
 ("Banca d'Italia", "Comunicazione di gravi incidenti ICT e delle minacce informatiche significative (pagina DORA incidenti)", "https://www.bancaditalia.it/compiti/vigilanza/dora-incidenti/index.html"),
 ("Banca d'Italia", "Comunicazione sulle stime dei costi e delle perdite annuali aggregati causati da gravi incidenti ICT", "https://www.bancaditalia.it/compiti/vigilanza/dora-incidenti/Comunicazione-costi-e-perdite.pdf"),
 ("Banca d'Italia", "Avviso 22/5/2026: stime di costi e perdite annuali aggregati causati da gravi incidenti ICT", "https://www.bancaditalia.it/compiti/vigilanza/avvisi-pub/2026.05.22-stime-costi-perdite-annuali-aggregati-causati-da-gravi-incidenti-ict/index.html"),
 ("Banca d'Italia", "Avviso 13/2/2026: Regolamento DORA", "https://www.bancaditalia.it/compiti/vigilanza/avvisi-pub/2026.02.13-regolamento-dora/index.html"),
 ("Banca d'Italia", "Avviso sul Regolamento DORA (comunicazione del 30/12/2024 e successive)", "https://www.bancaditalia.it/compiti/vigilanza/avvisi-pub/regolamento-dora/index.html"),
 ("Banca d'Italia", "Comunicazione al mercato sulle tempistiche per la trasmissione annuale dei registri delle informazioni (DORA)", "https://www.bancaditalia.it/media/notizia/comunicazione-al-mercato-relativa-alle-tempistiche-per-la-trasmissione-annuale-dei-registri-delle-informazioni-ai-sensi-di-dora/"),
 ("Banca d'Italia", "Comunicazione al mercato sulle tempistiche per la trasmissione dei registri delle informazioni (DORA)", "https://www.bancaditalia.it/media/notizia/comunicazione-al-mercato-relativa-alle-tempistiche-per-la-trasmissione-dei-registri-delle-informazioni"),
 ("EBA", "ESAs - DORA Register of Information reporting FAQ (14/2/2025)", "https://www.eba.europa.eu/sites/default/files/2025-02/5276b0df-4711-443f-a900-61b8a680ff67/20250214%20-%20DORA%20RoI%20reporting%20FAQ.pdf"),
]
def idd(fonte, u): return ("BDI" if fonte.startswith("Banca") else "EBA") + "-DORA-" + hashlib.sha1(u.encode()).hexdigest()[:8]
log, corpus_pdf, fatti = [], [], []
def pdf(fonte, titolo, u):
    i = idd(fonte, u)
    if any(c["id"] == i for c in corpus_pdf): return
    r = rc.get(u, headers=UA, timeout=120)
    if r.content[:4] != b"%PDF": log.append(f"non PDF {u} {r.status_code}"); return
    (P / f"{i}.pdf").write_bytes(r.content)
    corpus_pdf.append({"id": i, "fonte": fonte, "titolo": titolo, "estremi": fonte, "url": u, "area": ["Resilienza operativa digitale (DORA)"], "file": f"{i}.pdf"})
    log.append(f"PDF {i} {u} {len(r.content)//1024} KB")
for fonte, titolo, u in FONTI:
    try:
        if u.lower().split("?")[0].endswith(".pdf"): pdf(fonte, titolo, u); continue
        r = rc.get(u, headers=UA, timeout=60); log.append(f"pagina {r.status_code} {u}")
        if r.status_code != 200: continue
        so = BeautifulSoup(r.text, "html.parser")
        main = so.select_one("main, #main-content, #content, article, .main-content") or so.body
        for a in main.find_all("a", href=True):
            h = urljoin(u, a["href"]); t = " ".join(a.get_text(" ").split())
            if re.search(r"\.pdf($|\?)", h, re.I) and not re.search(r"social|privacy|cookie|/en/|_en\.pdf", h, re.I):
                try: pdf(fonte, f"{titolo} - {t or h.rsplit('/',1)[-1]}"[:300], h)
                except Exception as e: log.append(f"errore PDF {h}: {e}")
        for x in main.select("nav, header, footer, script, style, .breadcrumb, .menu"): x.decompose()
        testo = "\n".join(l.strip() for l in main.get_text("\n").splitlines() if l.strip())
        i = idd(fonte, u)
        rec = {"id": i, "titolo": titolo, "estremi": fonte, "fonte": fonte, "url": u, "area": ["Resilienza operativa digitale (DORA)"],
               "scaricato_il": datetime.now(timezone.utc).isoformat(timespec="seconds"), "n_articoli": 1,
               "articoli": [{"num": "Pagina", "rubrica": titolo, "testo": testo, "hash": impronta(testo)}], "nota": "testo della pagina web ufficiale"}
        (T / f"{i}.json").write_text(json.dumps(rec, ensure_ascii=False, indent=0), encoding="utf-8"); fatti.append(i)
        log.append(f"testo pagina {i}: {len(testo)} caratteri")
    except Exception as e:
        log.append(f"ERRORE {u}: {e}")
(B / "corpus_dora_pdf.json").write_text(json.dumps(corpus_pdf, ensure_ascii=False, indent=1), encoding="utf-8")
if corpus_pdf: biblioteca_pdf.main(str(P), str(B / "corpus_dora_pdf.json"))
(B / "corpus_dora.json").write_text(json.dumps({"pagine": fatti, "pdf": [c["id"] for c in corpus_pdf]}, ensure_ascii=False, indent=1), encoding="utf-8")
(B / "log_dora.txt").write_text("\n".join(log), encoding="utf-8"); print("\n".join(log))
