# Ambiente di prova (staging)

Artifact di prova: https://claude.ai/artifact/KRjDVs2mUbGk8UeJr8vtNg (privato). Creato il 07/12/2026 dalla v137 del sito.

- Stesso codice (`index.html` + `app.css`, `app.js`, `ra.js`) e stessi file dati (`dati/`, `data/`, `fonts/`) del sito vero.
- **Database separato**: le prove (bozze, processi, valutazioni, utenti) non toccano il sito vero.
  Popolato il 07/12/2026 dal backup: `dati` (17), `config` (5), `ambienti` (3), `memoria` (1), `processi` (1), `versioni` (2), `ra` (7),
  le 30 `voci` più recenti. Niente `bozze` (restano solo sul sito vero).
- Fascia gialla fissa in basso «AMBIENTE DI PROVA» e `window.VP_AMBIENTE = "prova"` (lo script la aggiunge, il sorgente del sito non cambia).
- Capability: le stesse del sito tranne **mcp** (dalla prova non si può avviare il giro VP Alert vero).

## Come si usa (per Claude, prima di ogni pubblicazione importante)
1. `node sito/qa/controlla.mjs <cartella_dati>` → «ESITO: OK».
2. `python3 -I sito/qa/staging.py <scratchpad>/staging/index.html` e copiare `sito/app.css`, `sito/app.js`, `sito/ra.js` accanto.
3. Pubblicare sulla prova: `file_path` = `<scratchpad>/staging/index.html`, `url` della prova, `root` = `<scratchpad>/staging`,
   `files` = {"app.css":"app.css","app.js":"app.js","ra.js":"ra.js","lamina.css":"lamina.css"} (i file dati restano; non passare `capabilities`).
4. Aprire la prova (o farla provare a Nicola), poi pubblicare sul sito vero con la procedura del piano.
5. Se cambiano i file dati del sito vero, copiarli anche sulla prova con `files` = {"dati/x.json": {"artifact": "<url sito>", "path": "dati/x.json"}}
   (massimo 64 MB copiati per pubblicazione: dividere in più pubblicazioni).
