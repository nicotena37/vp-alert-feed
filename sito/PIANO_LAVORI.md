# Piano lavori – sito «Compliance dyAInamic» e letture automatiche

Decisioni dell'utente (Nicola), 07/12/2026. Valgono per chi riprende il lavoro, anche un'attività programmata:
- Stile **Lamina** (sfondo nero, Onest + Spline Sans Mono, grigi a gradini, primario bianco, colore solo per gli stati; valori in `docs/design.md`).
- Menu in alto **E · Ibrida**: Novità · Rischio · Processi e controlli · Adeguamento · **Consulenza** (+ Redazione solo team, Cerca, area utente).
- Correggere **tutto** quello che hanno trovato sviluppo, testing e sicurezza (`docs/*.md`), **restando su Artifact**; repository GitHub **pubblico** (ok dell'utente al codice del sito qui).
- Dall'organizzazione si seguono **solo** la pagina DORA (ora «Consulenza») e il percorso del **risk assessment** in 5 passi.
- Consulenza: DORA (fatto, v135), **NIS2** e **231** costruite come DORA, poi Antiriciclaggio.
- Autovalutazioni **della banca** (condivise tra gli utenti della banca). I clienti **creano e modificano** processi e valutazioni.
  L'utente ha accettato che l'Artifact non separa davvero le banche: va bene finché lo usa il team o una sola banca di prova.
- Home: togliere **solo** il Grafico 3D (radio e ticker restano).
- Risk assessment (#ra) e valutazione dei processi: **stessa scala**, ma restano **due strumenti distinti**.
- Dopo il sito: **doppia lettura** (lettura articolo per articolo + revisione indipendente) degli ambiti del framework senza legal inventory,
  in automatico, usando **tutto** il budget, ripartendo da sola dopo il limite. Nessun bisogno del PC.

Sito: https://claude.ai/artifact/9sqiC4C9dquH4deVS3xH4b · sorgente: `sito/index.html` + `sito/app.css`, `sito/app.js`, `sito/ra.js` (dal 07/12/2026).
Pubblicare con lo strumento Artifact: `url` del sito, `file_path` = sito/index.html, `files` = {"app.css":"sito/app.css","app.js":"sito/app.js","ra.js":"sito/ra.js"} (i file non inviati restano). Prima leggere la pagina live (action read) per intero. Prima di pubblicare: `node sito/qa/controlla.mjs <cartella_dati>` (vedi `sito/qa/LEGGIMI.md`; deve dire «ESITO: OK»).
I dati pubblicati (dati/*.json, data/*) restano nell'artifact: si leggono con Artifact action read (`paths`), non dalle copie vecchie.

> **BLOCCO PUBBLICAZIONE (07/12/2026, attività programmata) – serve Nicola.** Le correzioni A2 e A3 sono nel repository ma NON
> sono pubblicate. Lo strumento Artifact accetta una ripubblicazione solo dopo aver letto per intero la versione live
> (1796511045-97f3, index.html di 1,16 MB ≈ 360.000 token): nessuna sessione automatica ha abbastanza contesto per farlo
> (provato anche con subagenti: la lettura conta solo per chi pubblica). La versione live è identica byte per byte al commit
> b72bd1e (sha256 719e9ab3…), quindi pubblicare la nuova versione non perde nulla.
> Per sbloccare, una di queste: (1) in una sessione con Claude scrivi «autorizzo a sovrascrivere la versione live 1796511045-97f3
> del sito con sito/index.html del repository (force)»; oppure (2) aggiungi qui sotto una riga tua: «AUTORIZZO force per 1796511045-97f3».
> Da questa versione il sito è diviso in `index.html` (3 KB) + `app.css`, `app.js`, `ra.js` (pubblicati con `files`): così le
> prossime pubblicazioni richiedono di leggere solo la pagina piccola e il blocco non si ripresenta.
> Finché il blocco resta, anche i file della sezione C (legal_gri.json, legal_obg.json) non si possono pubblicare.

## Protocollo per chi riprende (sessione o attività programmata)
1. `git pull`. Se `sito/LOCK` ha meno di 90 minuti e non è tuo, non toccare il sito: passa alle letture (sezione C) oppure termina.
2. Scrivi in `sito/LOCK` «<chi> <ora UTC ISO>», commit e push (se il push è rifiutato: pull --rebase; se nel frattempo il LOCK è di altri, rinuncia).
3. Prendi il primo punto «[ ]» in ordine. Fallo per intero, verifica con i test, pubblica, segna «[x]» con data e versione, commit e push.
4. Aggiorna il LOCK ogni 30 minuti di lavoro. Alla fine svuota il LOCK.
5. Notifica all'utente (PushNotification) solo a fine sezione o se qualcosa è bloccato.

## A. Sito
- [x] A0. DORA come consulenza (10 strumenti), tolta la tendina, tolte le migrazioni «una tantum» (v135, 05/12/2026)
- [x] A1 (07/12/2026, sorgente non ancora ripubblicato: esce con A2). Codice del sito nel repository (questa cartella) e qa riutilizzabile (`sito/qa`, controllo prima di pubblicare)
- [x] A2 (07/12/2026, nel repository, DA PUBBLICARE: vedi blocco). Fatti M1, M2, M4, M5, M6, M7, M8, M9, M10, B1, B2, B4-B8, debounce; M11 solo in parte (il RA carica l'indice solo all'apertura; dividere data/indice.json richiede la pipeline: rinviato ad A8); B3 sparisce con A9; B9 superato da A0. Correzioni testing: M1 date locali · M2 date Excel · M4/M5 doppioni · M6 avvio con riprova · M7 render raggruppati · M8/M9 RA scomponi · M10 punti mancanti · M11 caricamenti pesanti · B1-B9 · ricerche con debounce (A3)
- [x] A3 (07/12/2026, nel repository, DA PUBBLICARE: vedi blocco). Regole db rinviate ad A7 (lì si decidono gli spazi per banca); azioni GitHub non fissate allo SHA (accesso negato: c'è dependabot). Correzioni sicurezza: linkSicuro ovunque, esc con apostrofo, modalità cliente predefinita, «Avvia alert» solo editor, pdf.js isEvalSupported:false, regole db, registro errori, workflow GitHub (versioni fissate, input via env, permessi minimi), leggi_feed solo link http(s), scraper con robots e pause, regole anti prompt injection
- [ ] A4. Sviluppo: lang="it", documentazione pagine→dati, ambiente di prova (artifact di staging), backup periodico del db in un artifact privato, stili unificati
- [ ] A5. Stile Lamina su tutto il sito + menu in alto E (al posto della barra laterale)
- [ ] A6. Consulenza: motore comune (DORA, NIS2, 231); nome «Consulenza»; legal inventory NIS2 (d.lgs. 138/2024, Dir. 2022/2555, determinazioni ACN) e 231 (d.lgs. 231/2001, reati presupposto, d.lgs. 24/2023) con doppia lettura; pagine NIS2 e 231
- [ ] A7. Autovalutazioni della banca (spazio dati per banca, Redazione → Clienti e accessi) e clienti che creano/modificano processi e valutazioni
- [ ] A8. Percorso del rischio in 5 passi (perimetro → mappa → ambito/processo → obblighi/presidi/evidenze → piano); RA e processi sulla stessa scala, distinti
- [ ] A9. Home senza Grafico 3D
- [ ] A10. Controllo finale con i 5 agenti (revisione indipendente), correzioni, pubblicazione, notifica

## B. Consulenza Antiriciclaggio (dopo A)
- [ ] B1. Pagina Consulenza Antiriciclaggio sulla legal inventory AML esistente (7 ambiti)

## C. Doppia lettura degli ambiti mancanti (coda in `sito/coda_letture.json`)
Per ogni ambito: lettura articolo per articolo delle fonti in biblioteca (come `adempimenti_dora_analitica.py`: obblighi con azioni,
processi, uffici, evidenze, termini, destinatari, conseguenze, perimetri), poi seconda lettura indipendente che corregge, poi
integrazione in `adempimenti_ambiti.py`, rigenerazione di `legal_*.json`/`legal_indice.json`, pubblicazione dei file sul sito.
Se mancano fonti in biblioteca: aggiungerle con i workflow `biblioteca*` (rispettando robots e pause) o annotarle in `da_analizzare`.
