"""Scarica i PDF delle decisioni ABF di un gruppo e ne salva il testo (1/12/2026).
Rispetta robots.txt (i PDF in /decisioni/AAAA/MM/ non sono vietati) e il Crawl-delay di 5 secondi. Non salva i PDF, solo il testo.
Uso: python abf/scarica_abf.py <gruppo[,gruppo...]> [minuti_max] (i gruppi uno dopo l'altro). Riprende da dove si era fermato (salta le decisioni già lette)."""
import json, subprocess, sys, tempfile, time
from pathlib import Path
from urllib import robotparser
import requests
sys.path.insert(0, str(Path(__file__).parent)); from gruppi_abf import gruppo
GS = [g.strip() for g in sys.argv[1].split(",") if g.strip()]; fine = time.time() + float(sys.argv[2] if len(sys.argv) > 2 else 330) * 60
D = json.loads(Path("abf/decisioni_abf.json").read_text(encoding="utf-8"))["decisioni"]
UA = {"User-Agent": "compliaince-biblioteca/1.0 (lettura decisioni ABF; contatto via GitHub)"}
rp = robotparser.RobotFileParser(); rp.parse(requests.get("https://www.arbitrobancariofinanziario.it/robots.txt", headers=UA, timeout=30).text.splitlines())
for G in GS:
    if time.time() > fine: break
    OUT = Path(f"abf/testi/{G}.jsonl"); OUT.parent.mkdir(parents=True, exist_ok=True); fatti = set()
    if OUT.exists(): fatti = {(r["numero"], r["anno"]) for r in map(json.loads, OUT.read_text(encoding="utf-8").splitlines())}
    todo = [d for d in D if gruppo(d) == G and (d["numero"], d["anno"]) not in fatti]
    print(f"gruppo {G}: da leggere {len(todo)}, già letti {len(fatti)}")
    n = err = 0
    with OUT.open("a", encoding="utf-8") as fo:
        for d in todo:
            if time.time() > fine: break
            if not rp.can_fetch(UA["User-Agent"], d["pdf"]): print("robots vieta", d["pdf"]); continue
            try:
                r = requests.get(d["pdf"], headers=UA, timeout=60)
                if r.content[:4] != b"%PDF": raise RuntimeError(f"non PDF {r.status_code}")
                with tempfile.NamedTemporaryFile(suffix=".pdf") as t:
                    t.write(r.content); t.flush()
                    txt = subprocess.run(["pdftotext", "-layout", t.name, "-"], capture_output=True, text=True).stdout
                fo.write(json.dumps({"numero": d["numero"], "anno": d["anno"], "testo": txt}, ensure_ascii=False) + "\n"); fo.flush(); n += 1
            except Exception as e:
                err += 1; print("errore", d["numero"], d["anno"], e)
            time.sleep(5)
    print(f"letti {n}, errori {err}, restano {len(todo) - n - err}")
