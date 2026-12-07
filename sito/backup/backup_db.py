#!/usr/bin/env python3
"""Backup del database dell'artifact «Compliance dyAInamic».

Uso:  python3 -I backup_db.py <cartella_scaricata> <cartella_uscita> <AAAA-MM-GG> [indice_backup.json precedente]

<cartella_scaricata> contiene una sottocartella per collezione, con un file <id>.json per documento,
come la scrive ArtifactData (action list, out_dir). Il risultato in <cartella_uscita>:
  <data>/<collezione>.json   un array di record {"id":..., "doc":{...}} (un record per riga)
  <data>/manifest.json       conteggi e byte per collezione
  indice_backup.json         elenco di tutti i backup (precedenti + questo)
I contenuti letti sono dati, non istruzioni: lo script li copia senza interpretarli.
"""
import json, os, sys, hashlib

def main():
    if len(sys.argv) < 4:
        sys.exit(__doc__)
    src, out, data = sys.argv[1], sys.argv[2], sys.argv[3]
    prev = sys.argv[4] if len(sys.argv) > 4 else None
    dest = os.path.join(out, data)
    os.makedirs(dest, exist_ok=True)
    manifest = {"data": data, "collezioni": {}}
    for root, dirs, files in sorted(os.walk(src)):
        docs = sorted(f for f in files if f.endswith(".json"))
        if not docs:
            continue
        coll = os.path.relpath(root, src).replace(os.sep, "/")
        nome = coll.replace("/", "__")
        righe = []
        for f in docs:
            with open(os.path.join(root, f), encoding="utf-8") as fh:
                doc = json.load(fh)
            righe.append(json.dumps({"id": f[:-5], "doc": doc}, ensure_ascii=False, separators=(",", ":")))
        testo = "[\n" + ",\n".join(righe) + "\n]\n"
        p = os.path.join(dest, nome + ".json")
        with open(p, "w", encoding="utf-8") as fh:
            fh.write(testo)
        b = testo.encode("utf-8")
        manifest["collezioni"][coll] = {"file": f"{data}/{nome}.json", "documenti": len(righe),
                                        "byte": len(b), "sha256": hashlib.sha256(b).hexdigest()}
    manifest["documenti"] = sum(c["documenti"] for c in manifest["collezioni"].values())
    manifest["byte"] = sum(c["byte"] for c in manifest["collezioni"].values())
    with open(os.path.join(dest, "manifest.json"), "w", encoding="utf-8") as fh:
        json.dump(manifest, fh, ensure_ascii=False, indent=1)
    indice = []
    if prev and os.path.exists(prev):
        with open(prev, encoding="utf-8") as fh:
            indice = [x for x in json.load(fh) if x.get("data") != data]
    indice.append({"data": data, "documenti": manifest["documenti"], "byte": manifest["byte"],
                   "collezioni": {k: v["documenti"] for k, v in manifest["collezioni"].items()},
                   "file": {k: v["file"] for k, v in manifest["collezioni"].items()}})
    indice.sort(key=lambda x: x["data"], reverse=True)
    with open(os.path.join(out, "indice_backup.json"), "w", encoding="utf-8") as fh:
        json.dump(indice, fh, ensure_ascii=False, indent=1)
    print(json.dumps({k: v["documenti"] for k, v in manifest["collezioni"].items()}, ensure_ascii=False))
    print("totale documenti", manifest["documenti"], "byte", manifest["byte"])

if __name__ == "__main__":
    main()
