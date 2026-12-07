# Controlli prima di pubblicare il sito

Un solo comando, da eseguire dalla radice del repository:

```bash
node sito/qa/controlla.mjs <cartella_dati>
```

`<cartella_dati>` è una copia locale dei file pubblicati nell'artifact (dati/, data/, fonts/), da scaricare con lo
strumento Artifact: `action: "read"`, `url` del sito, `paths` = le righe di `file_dati.txt` (escluso data/t/ tranne 00),
`out_dir` = una cartella dello scratchpad. **Non** usare copie vecchie dei dati per ripubblicarli: servono solo ai test.

Il comando fa:
1. **Sintassi**: estrae gli script inline di `sito/index.html` e li controlla con `node --check`.
2. **Lint** (ESLint): variabili non definite, chiavi doppie, assegnazioni a costanti, ecc. Gli script inline condividono
   lo spazio globale: i nomi dichiarati al primo livello di uno valgono anche per gli altri.
3. **Smoke test** (Playwright, finto `window.claude` di `stub.js`): tutte le pagine principali, in modalità editor e
   cliente, a 1366 e 390 px. Blocca su errori JavaScript, errori in console e scorrimento orizzontale.

Esito `OK` → si può pubblicare. Esito `NON PUBBLICARE` → correggere i problemi elencati.

Variabili utili: `SOLO=statico` (salta il browser), `VISTE=dora,ra` (solo alcune pagine).

Gli altri script (`smoke*.mjs`, `dora.mjs`, `lint.mjs`, `top.mjs`) sono i test usati dagli agenti di revisione
del 05/12/2026: restano come esempi di prove mirate (fuso orario, modalità cliente, flusso DORA).
