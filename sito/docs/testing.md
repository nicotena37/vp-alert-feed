# Rapporto TESTING – sito «Compliance dyAInamic»

Agente: Testing (QA). Data: 05/12/2026.
File esaminato: `scratchpad/sito/index.html`. È identico alla versione pubblicata oggi: 1.109.229 byte, versione 1796298990-46ba.
Dati DORA: ho controllato sia la copia locale sia il file pubblicato, scaricato in sola lettura dall'artifact.

## Come ho lavorato (metodo)

- **Sintassi.** Ho estratto i 4 blocchi `<script>` e li ho controllati con `node --check`. Esito: **nessun errore di sintassi**.
- **Analisi statica.** Ho usato ESLint 10 e il parser TypeScript, trattando i blocchi come script che condividono le stesse variabili globali. Ho cercato variabili non definite, funzioni ridefinite, codice irraggiungibile e nomi di primo livello duplicati.
- **Smoke test reale (Playwright + Chromium).** Ho usato una **copia** di index.html e un finto `window.claude` con un db in memoria (file `scratchpad/qa/stub.js`). Il finto db registra ogni scrittura.
  - Pagine aperte: tutte e 17 (home, alert, iter, framework, statistiche, sanzioni, processi, policy, notizie, scadenzario, strumenti, qualita, dora, dora-semplificato, ra, team-attesa, banca-…).
  - Combinazioni: editor e cliente, schermo 1366 px e telefono 390 px.
  - Controlli: errori JavaScript, pagina che sborda in orizzontale, scritture sul db.
  - Script in `scratchpad/qa/` (smoke.mjs, smoke2.mjs, smoke3.mjs, lint.mjs, top.mjs). **Non ho modificato nessun file esistente.**
- **Esito generale.** Con dati vuoti **nessuna pagina va in errore JavaScript** in nessuna delle 4 combinazioni. Quindi i difetti qui sotto riguardano comportamenti, dati, prestazioni e casi limite, non crash all'avvio.

Legenda: **VERIFICATO** = l'ho fatto emergere eseguendo codice o misurando. **PROBABILE** = lo deduco dalla lettura del codice, senza averlo riprodotto.

---

## Difetti per gravità

### ALTA

**A1. Una migrazione «una tantum» è ancora nella pagina e cancella alert pubblicati – righe 999-1030 – VERIFICATO**
- **Cosa fa il codice.** Il blocco «Caricamento una tantum delle voci della settimana 45» parte da solo quando un editor apre il sito, se manca il documento `config/import_alert_45b`. Allora:
  - legge `dati/alert_45.json` (il file è ancora pubblicato: 79 KB);
  - per ogni voce fa `bozze/<id>.set(...)` con stato `in_attesa` e `voci/<id>.delete()`;
  - archivia le bozze della settimana 44.
- **Prova.** Nello smoke test ho aperto la pagina come editor con il db finto senza quel documento. Il registro delle scritture riporta: `set bozze/v1`, `delete voci/v1`, `set config/import_alert_45b`. L'alert era già pubblicato ed è stato tolto dai pubblicati senza nessun clic.
- **Quando succede davvero:**
  - il documento `config/…` viene cancellato o il db viene ricreato o migrato (copia per test, nuovo artifact, ripristino);
  - il ciclo si interrompe a metà (rete o permessi). Il segnale «fatto» si scrive solo alla fine, quindi all'apertura successiva il ciclo riparte. A quel punto **sovrascrive con `set()` le bozze** che nel frattempo erano state corrette o approvate.
- **Correzione.** Togliere i due blocchi `<script>` alle righe 984-1031 e il file `dati/alert_45.json` dalla pubblicazione. Le migrazioni vanno fatte una volta, da Claude con `ArtifactData`, mai nel codice della pagina.

**A2. Seconda migrazione «una tantum» che riscrive l'importanza delle bozze – righe 984-997 – VERIFICATO (codice presente e file pubblicato) / effetto PROBABILE**
- **Cosa fa.** Se manca `config/utilita_v2_45`, per ogni editor che apre la pagina aggiorna `importanza` e `perche` delle bozze «in attesa» con i valori di `dati/utilita45.json` (pubblicato). Ha lo stesso rischio di ripartire di A1.
- **Effetto.** Riporta le valutazioni di utilità a quelle della settimana 45 anche su bozze riviste a mano.
- **Correzione.** Toglierla insieme ad A1.

**A3. La ricerca DORA ricostruisce tutta la pagina (1,4 MB di HTML) a ogni tasto – riga 4466 (e 4467-4468 per le altre ricerche) – VERIFICATO**
- **Cosa fa il codice.** A ogni carattere digitato in `#dora-q` parte `render()` di tutto il sito. Con una ricerca attiva tutte le macro si aprono, quindi vengono generati fino a 447 obblighi, ciascuno con il testo della norma.
- **Misura.** Digitando «r» o «e» la pagina ha prodotto 1.401.236 caratteri di `innerHTML`, 447 `<details>` e circa **100 ms su un PC desktop** a ogni tasto. Su un telefono di fascia media si stima 0,5-1 s per tasto.
- **Effetti collaterali:**
  - la casella viene distrutta e ricreata a ogni tasto (si recupera il focus con `setSelectionRange`);
  - con le tastiere dei telefoni, i suggerimenti e gli accenti in composizione (IME) si interrompono: non c'è nessun controllo su `isComposing`.
- **Correzione:**
  - attendere 250 ms dopo l'ultimo tasto prima di cercare (debounce);
  - aggiornare solo l'elenco, non tutta la pagina;
  - non aprire tutte le macro: mostrare i primi 50 risultati con «mostra altri»;
  - generare il testo della norma solo quando si apre la singola voce.

### MEDIA

**M1. «Oggi» calcolato in ora UTC: tra mezzanotte e l'1 (le 2 d'estate) il sito è indietro di un giorno – riga 2335 `oggiISO=()=>new Date().toISOString().slice(0,10)` – VERIFICATO**
- **Prova.** Browser con fuso Europe/Rome e orologio fissato al 06/12/2026 alle 00:30. La home scrive «domenica 6 dicembre 2026», ma `oggiISO()` restituisce `2026-12-05`.
- **Effetto.** Scadenze «di oggi», conteggi «entro 30 giorni», tappe future, sanzioni fino a oggi (3683, 3721) e scadenze normative dei processi (6716) sono sbagliati di un giorno in quella fascia oraria.
- **Stesso schema in altri punti:**
  - 1989 e 4388: data di «letto»;
  - 7936 e 7984 (`addGG`), 8074 (azioni scadute) nel modulo RA;
  - 2263: etichette dei mesi nella timeline della home. `new Date(anno, mese, 1)` è la mezzanotte locale e diventa l'ultimo giorno del mese precedente in UTC: **VERIFICATO** con node (1 marzo → `2026-02-28`).
- **Correzione.** Una sola funzione `isoLocale(d)` che compone anno, mese e giorno locali (`getFullYear/getMonth/getDate`), da usare ovunque al posto di `toISOString().slice(0,10)`.

**M2. Date lette da Excel probabilmente spostate di un giorno – righe 5030-5032 (e 4170-4171) – PROBABILE**
- **Cosa fa il codice.** L'import del processo legge il file con `XLSX.read(..., {cellDates:true})`, poi converte con `v.toISOString().slice(0,10)`. SheetJS crea le date alla mezzanotte locale, quindi in Italia `toISOString` dà il giorno prima.
- **Non verificato.** Il download della libreria per la prova è stato bloccato dai permessi dell'ambiente.
- **Correzione.** Usare `isoLocale(v)`, oppure `XLSX.SSF.format("yyyy-mm-dd", seriale)` senza `cellDates`.

**M3. Pagina DORA più larga dello schermo sul telefono – riga 2402 (`<label>` con `<select id="dora-per">`) – VERIFICATO**
- **Prova.** A 390 px la pagina è larga 780 px e si scorre in orizzontale. Il colpevole è l'etichetta «Perimetro» con la tendina (764 px), che si allarga sul nome del perimetro più lungo.
- **Correzione.** Mettere `max-width:100%` sulla tendina e `display:flex; flex-wrap:wrap; min-width:0` sul contenitore `.doraper`. Diventa irrilevante se la tendina dei perimetri viene tolta, come chiede l'utente.

**M4. Otto funzioni del Process mapping definite due volte: vale solo la seconda – VERIFICATO (ESLint `no-redeclare`)**
- **Coppie (prima / seconda riga):** `prCarica` 4652/6535, `prSalva` 4660/6477, `prSalvaOra` 5150/6487, `prValSet` 5223/6574, `prTestTab` 6015/6783, `prMemDove` 6280/6548, `prMemScrivi` 6289/6556, `prValMem` 6296/6567.
- **Perché vince la seconda.** Le dichiarazioni `function` vengono caricate prima dell'esecuzione: per tutto il file vale la versione più in basso. Le prime sono codice morto ma sembrano vive.
- **Rischio.** Chi corregge la prima copia (la più facile da trovare cercando) non cambia nulla. Le versioni sono diverse: la seconda gestisce fusione a tre vie, lock, proposte e chi ha valutato; la prima no.
- **Correzione.** Cancellare le prime copie e aggiungere un controllo automatico che blocchi i nomi duplicati (vedi piano di test).

**M5. Due `renderHome` – riga 2275 (dichiarazione) sovrascritta alla riga 4560 (`renderHome=function(){…}`) – VERIFICATO**
- **Quale vince.** Vince quella di riga 4560: viene assegnata durante l'esecuzione dello script, prima di `boot()` (riga 7189), e `render()` (riga 2059) chiama sempre la nuova.
- **La terza (riga 7573).** È un'altra funzione, interna a `raAvvia()` (elenco dei risk assessment), e non interferisce: **verificato con il parser**.
- **Effetto.** Circa 90 righe morte alle 2275-2334 e confusione durante la manutenzione: chi modifica la 2275 non vede nessun cambiamento.
- **Correzione.** Cancellare la 2275. Rinominare la 7573 in `raRenderElenco` per evitare equivoci.

**M6. Avvio senza gestione degli errori: se `claude.use("db")` fallisce, la pagina resta ferma per sempre – righe 1932-1941 – PROBABILE**
- **Cosa fa il codice.** `await Promise.all([claude.use("db"), claude.use("user")])` non è in un try/catch. Se una delle due promesse viene rifiutata, `boot` si interrompe e dopo 10 s compare «I dati non rispondono ancora… la pagina si aggiorna da sola». Non è vero: nessuno riprova.
- **Correzione.** Mettere un try/catch con 2-3 nuovi tentativi a intervalli crescenti, poi un messaggio «Ricarica la pagina» con un pulsante.

**M7. Troppi render completi all'avvio e a ogni aggiornamento del db – righe 1945-1966 – PROBABILE (dalla lettura del codice)**
- **Cosa fa il codice.** Ci sono circa 25 ascolti sul db (`voci`, `ambienti`, `bozze`, 20 documenti `dati/*`, `previsioni`, `stato`). Ognuno chiama `render()`, che ricostruisce menu e pagina intera. All'apertura sono più di 25 ricostruzioni complete di fila, e lo stesso accade quando l'admin salva.
- **Su Process mapping.** C'è in più la ricostruzione dello schema; si recupera la posizione di scorrimento con `S._tieni`.
- **Correzione.** Raggruppare: `scheduleRender()` con `requestAnimationFrame`, cioè al massimo un render per fotogramma.

**M8. RA, «Scomponi» legge sempre lo stesso file fisso – riga 7942 (e il ripiego alla 7950) – PROBABILE**
- **Cosa fa il codice.** «Scomponi» carica sempre `data/adem_ramweuq26q.json`, qualunque sia il risk assessment aperto. «Ricomponi» ripiega su `data/adem_ramwf8f1hm.json`. Sono file legati a due richieste specifiche.
- **Effetto.** Per un risk assessment generato da un'altra richiesta non trova le parti e mostra «Non riesco a scomporre», oppure prende adempimenti puntuali di un altro perimetro.
- **Correzione.** Usare il file della richiesta corrente (`R.richiesta.file` o un campo dedicato) e mostrare un errore chiaro se manca.

**M9. RA, «Scomponi» scrive un pezzo alla volta senza annullare in caso di errore – riga 7943 – PROBABILE**
- **Cosa fa il codice.** Scrive i figli uno per uno e solo alla fine marca il padre come «esploso». Se una scrittura fallisce a metà, restano alcuni figli e il padre non marcato: l'adempimento risulta contato due volte.
- **Correzione.** Scrivere prima il padre con `espl:true`, poi i figli; in caso di errore cancellare i figli già scritti, oppure usare una scrittura in blocco se il db la offre.

**M10. Una voce DORA senza `punti` blocca tutta la pagina – riga 2394 `const p=a.punti[0]` poi `p.norma` – VERIFICATO (simulato)**
- **Prova.** Svuotando `punti` del primo obbligo e aprendo la sua macro: `Cannot read properties of undefined (reading 'norma')`. La pagina DORA non si disegna più.
- **Oggi non succede.** I dati pubblicati hanno sempre almeno un punto.
- **Correzione.** `const p=a.punti?.[0]||{}`, più il controllo sui JSON prima di pubblicare (piano di test, punto 2).

**M11. File di dati molto grandi caricati dal browser, pesanti sul telefono – VERIFICATO (dimensioni dei file pubblicati)**
- **Dimensioni:**
  - il modulo RA scarica subito `data/indice.json` (4,66 MB) e poi i testi `data/t/NN.b64.txt` (fino a 1,9 MB ciascuno, 48 file);
  - DORA scarica `legal_dora.json` (1,84 MB).
- **Effetto.** Su rete mobile vuol dire diversi secondi prima di vedere qualcosa; su un telefono si aggiunge il tempo per leggere il JSON.
- **Correzione.** Dividere l'indice per ambito o perimetro, comprimere i campi, caricare solo quando serve.

**M12. Le copie locali dei dati sono vecchie rispetto a quelle pubblicate – VERIFICATO**
- **Confronto:**
  - `scratchpad/sito/dati/legal_dora.json`: versione 2026-11-27, 50 obblighi, senza `perimetri`, `condizioni`, `azioni` e altri campi. Il file pubblicato è del 2026-11-30 e ha 513 obblighi.
  - `legal_indice.json`: locale 1,3 KB, pubblicato 25,6 KB.
- **Effetto con la copia locale.** La pagina DORA mostrerebbe tutti gli obblighi per ogni perimetro e scriverebbe «Quadro completo (artt. 5-15)» anche per il perimetro semplificato. Il titolo mostrerebbe la sigla grezza («DORA · banca») invece del nome (riga 2386, `P={id:pid,nome:pid}`).
- **Rischio per i test.** Un test locale con queste copie dà risultati falsi.
- **Correzione.** Prima di ogni lavoro, scaricare i dati dall'artifact. Alla riga 2386 usare `doraPerNome(pid)` come ripiego.

### BASSA

- **B1. `clone` non definita nel blocco `raCalcolo` – righe 6828, 6833, 6834 – VERIFICATO (ESLint `no-undef`).** Il blocco copia il modulo RA (`kv.get/list/watch`) ma `clone` esiste solo dentro `raAvvia()` (riga 7445). Oggi non scatta, perché in quel blocco `DB` resta `null`. Se qualcuno lo attiva, si ha un ReferenceError. Correzione: togliere `kv` da quel blocco, che non lo usa.
- **B2. `raCalcolo` nasconde gli errori – riga 6913.** `try{ return calc(ad) }catch{ return null }`: una valutazione che va in errore appare come «n.d.» nello storico, senza nessun avviso. Correzione: almeno un `console.warn` e un contatore «valutazioni non calcolabili».
- **B3. Codice irraggiungibile – riga 7045 (`mkAssi`: `return;` prima del codice) – VERIFICATO (ESLint).** Da pulire.
- **B4. Il caricamento dei dati DORA non distingue gli errori e non riprova – riga 2373.** Non controlla `r.ok`: se la risposta è 404, il JSON non si legge e `DORA_ERR=true` resta fino al ricaricamento della pagina. Correzione: controllare `r.ok` e mettere un pulsante «Riprova».
- **B5. `prLILib` senza try e senza `r.ok` – riga 5179.** Un file mancante della legal inventory diventa un errore non gestito per chi chiama.
- **B6. Manca la lingua della pagina – VERIFICATO.** `document.documentElement.lang` è vuoto: i lettori di schermo leggono l'italiano con la pronuncia inglese. Correzione: `document.documentElement.lang="it"` all'avvio.
- **B7. Pulsanti con solo un simbolo, senza nome accessibile.**
  - «+» alle righe 7741 (`data-add`, `data-add2`): senza `aria-label`.
  - «×» alla riga 6109 (`data-prarpz`): ha solo `title`.
  - Correzione: aggiungere `aria-label="Aggiungi …"` e `aria-label="Togli presidio"`.
- **B8. Testi misti inglese/italiano – VERIFICATO nello smoke test.**
  - Esempi: «Review & sign-off», «Data import e tools», «Weekly import (Excel)», «PROCESS LIBRARY», «Regulatory pipeline/news», «Enforcement monitor», «Compliance calendar», «Data quality», «Tools» (righe 2312, 2315, 2343, 3017, 3657, 3728).
  - Per un cliente bancario italiano e un utente che vuole «italiano semplice», va scelta una lingua sola o una regola chiara (per esempio: inglese solo nei titoli di sezione).
- **B9. Menu DORA con `role="menu"` – riga 2382.** Le voci hanno `role="menuitem"` ma non c'è la navigazione con le frecce prevista da quel ruolo. Correzione: usare pulsanti semplici, oppure implementare le frecce. Diventa irrilevante se la tendina viene tolta.
- **B10. Cosa funziona bene (VERIFICATO).** Il focus da tastiera è visibile (contorno pieno su tutti i pulsanti del menu). Nessuna `<img>` senza `alt`. I link esterni usano `safeLink` e `rel="noopener noreferrer"`. Il testo dell'IA passa da `descHtml`.

### Note sui dati DORA pubblicati (punto 2 della richiesta)

File: `dati/legal_dora.json`, versione 2026-11-30, 513 obblighi, 9 macro, 20 perimetri, 17 condizioni.

| Campo usato da `renderDora` | Mancante | Vuoto | Note |
|---|---|---|---|
| id, titolo, sintesi, punti, macro, articolo, norma | 0 | 0 | ok |
| punti[0].norma / rif / estratto / url | 0 | 0 | tutti gli URL sono http(s) |
| perimetri | 0 | 0 | tutti gli id esistono in `perimetri` |
| perimetri_esclusi | 0 | 295 | normale (lista vuota) |
| condizioni | 0 | 361 | normale; tutte le chiavi usate hanno un'etichetta in `condizioni` |
| azioni, processi, uffici, evidenze | 0 | 0 | ok |
| termini | 0 | **331** | la riga «Termini» non compare in 331 obblighi su 513 |
| rischio | 0 | **78** | «Conseguenze» assente in 78 |
| perimetri_revisione | 427 | – | presente in 86 (testo «in revisione» mostrato al cliente: da valutare) |
| perimetri[].nota | – | **11 su 20** | aisp, casp, ccp_csd, sedi, tr, sgr, drsp, assicurazione, cra, bmk, crowd |

Altri controlli sui dati DORA:
- Nessun id duplicato e nessun titolo duplicato.
- Tutte le macro usate esistono, ma la macro DO-M8 ha solo 2 obblighi.
- Nessun obbligo ha sia «micro» sia «non_micro».
- Una sintesi contiene parole inglesi.
- I perimetri del menu (`DORA_GRUPPI`, 20) coincidono con quelli del JSON.
- Obblighi per perimetro: si va da 223 (intermediari 106 TUB) a 448 (banche).

**Permessi del db (dichiarazione pubblicata).** `bozze` e `config` sono leggibili **solo dall'admin**. Il contesto comune diceva «tutti leggono»: è vero solo per il resto. La modalità cliente quindi non espone le bozze: **VERIFICATO** che, passando in Vista cliente, home, alert e scadenzario non mostrano una bozza di prova.

---

## Piano di test

### 1. Test automatici (da eseguire prima di ogni ripubblicazione: circa 2 minuti)

**a) Controlli statici sul file (secondi)**
- `node --check` su ogni blocco `<script>` estratto.
- ESLint con le regole `no-undef`, `no-redeclare`, `no-func-assign`, `no-dupe-keys`, `no-unreachable`: **un nuovo duplicato o una variabile non definita blocca la pubblicazione**. Lo script `scratchpad/qa/lint.mjs` è già pronto.
- Ricerca di testi vietati nella pagina:
  - `toISOString().slice(0,10)` (date in UTC);
  - `una tantum` con scritture sul db (`.set(`, `.delete(` dentro blocchi che partono da soli);
  - nomi di file fissi del tipo `adem_ram…`.
- Dimensione della pagina sotto i 16 MB e del singolo file sotto i 16 MB.

**b) Controlli sui JSON prima di pubblicarli (script Python, secondi)**
- Ogni JSON deve essere leggibile.
- Per DORA: campi obbligatori presenti e non vuoti (`id, titolo, sintesi, macro, punti[≥1].norma/rif/url`); `macro`, `perimetri` e `condizioni` presenti nei rispettivi elenchi; nessun id duplicato; URL http(s).
- Ogni file citato in `legal_indice.json` e nel codice (`dati/*.json`, `data/*.json`) deve esistere tra i file pubblicati.
- Confronto con la versione precedente: avviso se il numero di obblighi scende di oltre il 5% o se cambia la `versione` senza nuovi contenuti.

**c) Smoke test con Playwright su una copia locale con dati finti (circa 1 minuto)**
- Base già funzionante: `scratchpad/qa/smoke.mjs`, `stub.js`, `smoke3.mjs`. Il finto `window.claude` ha un db in memoria che registra le scritture.
- Per **4 combinazioni** (editor e cliente × 1366 px e 390 px) apre tutte le pagine e fallisce se:
  - c'è un `pageerror`;
  - la pagina è più larga dello schermo;
  - `#app` è vuoto;
  - **il sito scrive sul db all'apertura senza un clic** (protegge da casi come A1 e A2).
- Usa i dati **scaricati dall'artifact**, non le copie locali vecchie. Aggiungere una fixture «dati sporchi»: obbligo senza punti, voce senza `campi.Data`, iter senza `eventi`, valori `null`.
- Test di fuso orario: orologio fissato alle 00:30 ora di Roma, poi controllo che «oggi» coincida con la data scritta in home.
- Test di prestazioni: la ricerca DORA con «e» deve aggiornarsi in meno di 50 ms; `innerHTML` di `#app` sotto i 300 KB per ogni pagina.

**d) Regressione visiva**
- Playwright `toHaveScreenshot()` su home, DORA, Process mapping e Alert, in tema chiaro e scuro, a 1366 e 390 px, con dati finti fissi e orologio fermo.
- Tolleranza 0,2%. Le immagini di riferimento si aggiornano solo dopo approvazione.

### 2. Checklist manuale prima di ogni pubblicazione (5 minuti)
1. Aprire il sito come **Team**: la home si carica in meno di 5 s, i contatori «da approvare» sono plausibili, nessun messaggio d'errore rosso.
2. Passare a **Vista cliente** dal selettore:
   - spariscono i pulsanti del team, «da approvare», Tools e Data quality;
   - compare il banner «Ambiente cliente»;
   - provare `#strumenti` e `#qualita`: devono portare alla home.
3. Aprire un link `#banca-<id>` reale e uno inesistente («Ambiente non trovato»).
4. DORA: cambiare perimetro, spuntare «microimpresa», cercare «registro», aprire una voce e il link alla fonte.
5. Process mapping: modificare un'attività e ricaricare: la modifica c'è ancora. Provare «Annulla».
6. Risk assessment `#ra`: crearne uno di prova, andare avanti fino al passo 3 ed eliminarlo.
7. Console del browser (F12): nessun errore rosso.
8. Controllare che non siano ricomparsi file o blocchi «una tantum» (`alert_45`, `utilita45`).

### 3. Come provare le due modalità team/cliente
- **Account reali.** Il proprietario dell'artifact (editor) e un secondo account claude.ai di prova con accesso solo in lettura, invitato con il link. Solo così si provano davvero i permessi del db: il cliente non deve leggere `bozze/` e `config/` e non deve poter scrivere fuori da `data/users/{sé}`.
- **Rapidamente nei test automatici.** `window.__EDITOR__=true/false` nel finto `claude.use("user").canEdit()`.
- **Da ricordare.** La «Vista cliente» dell'editor nasconde solo l'interfaccia: i dati del team restano caricati in memoria. Per una prova fedele serve l'account cliente vero.

### 4. Cosa testare sul telefono (iPhone Safari e Android Chrome, reali o emulati)
- Nessuno scorrimento orizzontale della pagina (oggi DORA sborda).
- Menu apribile e chiudibile con il pollice. Bersagli di almeno 44 px.
- Ricerca: digitare con la tastiera del telefono, anche con accenti e suggerimenti. La casella non deve perdere il focus né saltare.
- Tempo di caricamento su 4G: home sotto i 3 s; DORA e RA con indicatore di caricamento.
- Schema dei processi e timeline (`.htlin`, larghezza minima 1100 px): scorrono dentro il proprio riquadro, non con tutta la pagina.
- Rotazione verticale e orizzontale, tema scuro del sistema, testo ingrandito (zoom 200%).
- Lettore di schermo (VoiceOver o TalkBack) su home e DORA: lingua italiana, pulsanti con un nome.
