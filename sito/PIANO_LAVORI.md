> **FERMATO ALLA SCADENZA DI MARTEDÌ 13:00** (controlli dell'8/12/2026 12:53, 13:53, 14:53 15:53, 16:53 e 17:53 UTC, già oltre le 12:00 UTC: nessun lavoro nuovo avviato).
> Stato: **fatti** A0, A1, A2, A3, A4, A5 (sito pubblicato fino alla v138). **Da fare**: A6 (Consulenza NIS2/231: in corso dal 07/12 14:40 UTC, fette N1-N6 in fonti/nis2, non concluso), A7, A8, A9, A10, B1.
> Sezione C: 2 ambiti letti (GRI 349 obblighi, OBG 141 obblighi, v137); 1 ambito rimasto «in_corso» dal 07/12 10:25 UTC; 2 segnati per A6; 82 da fare.
> LOCK svuotato (era di attivita-programmata-1353, fermo dal 07/12 14:29 UTC). La disattivazione automatica dell'attività programmata (trig_01NMTxV4h9cRKbNaGTUsC1UY) è stata rifiutata dal sistema: **va disattivata da Nicola**.
> 08/12 17:53 UTC: LOCK trovato a «sessione-nicola-1715 2026-12-08T17:45:45Z» (non dell'attività programmata): lasciato com'è; nuovo tentativo di disattivazione rifiutato di nuovo.

# Piano lavori – sito «Compliance dyAInamic» e letture automatiche

Decisioni dell'utente (Nicola), 07/12/2026. Valgono per chi riprende il lavoro, anche un'attività programmata:
- Stile **Lamina** (sfondo nero, Onest + Spline Sans Mono, grigi a gradini, primario bianco, colore solo per gli stati; valori in `docs/design.md`).
- Menu in alto **E · Ibrida**: Novità · Rischio · Processi e controlli · Adeguamento · **Consulenza** (+ Redazione solo team, Cerca, area utente).
- Correggere **tutto** quello che hanno trovato sviluppo, testing e sicurezza (`docs/*.md`), **restando su Artifact**; repository GitHub **pubblico** (ok dell'utente al codice del sito qui).
- Dall'organizzazione si seguono **solo** la pagina DORA (ora «Consulenza») e il percorso del **risk assessment** in 5 passi.
- Consulenza: DORA (fatto, v135), **NIS2** e **231** costruite come DORA, poi Antiriciclaggio.
- Autovalutazioni **della banca** (condivise tra gli utenti della banca). I clienti **creano e modificano** processi e valutazioni.
  L'utente ha accettato che l'Artifact non separa davvero le banche: va bene finché lo usa il team o una sola banca di prova.
- Home: radio e ticker restano; il **Grafico 3D** della risk heat map va nella pagina del **framework** (non nella home).
- Risk assessment (#ra) e valutazione dei processi: **stessa scala**, ma restano **due strumenti distinti**.
- Dopo il sito: **doppia lettura** (lettura articolo per articolo + revisione indipendente) degli ambiti del framework senza legal inventory,
  in automatico, usando **tutto** il budget, ripartendo da sola dopo il limite. Nessun bisogno del PC.

Sito: https://claude.ai/artifact/9sqiC4C9dquH4deVS3xH4b · sorgente: `sito/index.html` + `sito/app.css`, `sito/app.js`, `sito/ra.js` (dal 07/12/2026).
Pubblicare con lo strumento Artifact: `url` del sito, `file_path` = sito/index.html, `files` = {"app.css":"sito/app.css","app.js":"sito/app.js","ra.js":"sito/ra.js","lamina.css":"sito/lamina.css"} (i file non inviati restano). Prima leggere la pagina live (action read) per intero. Prima di pubblicare: `node sito/qa/controlla.mjs <cartella_dati>` (vedi `sito/qa/LEGGIMI.md`; deve dire «ESITO: OK»).
I dati pubblicati (dati/*.json, data/*) restano nell'artifact: si leggono con Artifact action read (`paths`), non dalle copie vecchie.

> **Blocco di pubblicazione RISOLTO (07/12/2026 10:15 UTC, sessione principale):** pubblicate la versione 136 (A2+A3, sito diviso in index.html + app.css + app.js + ra.js) e la 137 (dati/legal_indice.json, legal_gri.json, legal_obg.json). Da ora per ripubblicare basta leggere la pagina piccola (index.html, 3 KB) con Artifact action read e poi pubblicare con `files`.

## Protocollo per chi riprende (sessione o attività programmata)
1. `git pull`. Se `sito/LOCK` ha meno di 90 minuti e non è tuo, non toccare il sito: passa alle letture (sezione C) oppure termina.
2. Scrivi in `sito/LOCK` «<chi> <ora UTC ISO>», commit e push (se il push è rifiutato: pull --rebase; se nel frattempo il LOCK è di altri, rinuncia).
3. Prendi il primo punto «[ ]» in ordine. Fallo per intero, verifica con i test, pubblica, segna «[x]» con data e versione, commit e push.
4. Aggiorna il LOCK ogni 30 minuti di lavoro. Alla fine svuota il LOCK.
5. Notifica all'utente (PushNotification) solo a fine sezione o se qualcosa è bloccato.

## A. Sito
- [x] A0. DORA come consulenza (10 strumenti), tolta la tendina, tolte le migrazioni «una tantum» (v135, 05/12/2026)
- [x] A1 (07/12/2026, sorgente non ancora ripubblicato: esce con A2). Codice del sito nel repository (questa cartella) e qa riutilizzabile (`sito/qa`, controllo prima di pubblicare)
- [x] A2 (07/12/2026, pubblicato v136). Fatti M1, M2, M4, M5, M6, M7, M8, M9, M10, B1, B2, B4-B8, debounce; M11 solo in parte (il RA carica l'indice solo all'apertura; dividere data/indice.json richiede la pipeline: rinviato ad A8); B3 sparisce con A9; B9 superato da A0. Correzioni testing: M1 date locali · M2 date Excel · M4/M5 doppioni · M6 avvio con riprova · M7 render raggruppati · M8/M9 RA scomponi · M10 punti mancanti · M11 caricamenti pesanti · B1-B9 · ricerche con debounce (A3)
- [x] A3 (07/12/2026, pubblicato v136). Regole db rinviate ad A7 (lì si decidono gli spazi per banca); azioni GitHub non fissate allo SHA (accesso negato: c'è dependabot). Correzioni sicurezza: linkSicuro ovunque, esc con apostrofo, modalità cliente predefinita, «Avvia alert» solo editor, pdf.js isEvalSupported:false, regole db, registro errori, workflow GitHub (versioni fissate, input via env, permessi minimi), leggi_feed solo link http(s), scraper con robots e pause, regole anti prompt injection
- [x] A4 (07/12/2026, nessuna nuova versione del sito: il codice del sito non cambia). lang="it" già presente (v136) · **documentazione** pagine→dati in `docs/mappa_dati.md` (+ CONTESTO aggiornato) · **ambiente di prova** = artifact privato https://claude.ai/artifact/KRjDVs2mUbGk8UeJr8vtNg (stesso codice e file, db separato popolato dal backup, senza mcp; guida `qa/STAGING.md`, script `qa/staging.py`) · **backup del db** in artifact privato https://claude.ai/artifact/XVKRRoGniXP3G4Q58qq6FJ (primo backup 07/12/2026: 1.428 documenti; `backup/LEGGIMI.md`). Backup settimanale: l'attività programmata non si può creare da un'esecuzione automatica → testo pronto in `backup/ATTIVITA_SETTIMANALE.md`, **serve Nicola**; intanto ogni esecuzione di questa attività fa un backup se l'ultimo ha più di 20 ore. · **Stili unificati**: assorbiti da A5 (lo stile Lamina riscrive tutto app.css; unificarli prima sarebbe lavoro buttato). Da riprendere in A7 (trovati dalla mappa dati): RA e Processi scrivono in collezioni dove le regole fanno scrivere solo l'admin (un collega non admin non salva); collezioni `lock`, `ra_cfg`, `ra/<id>/pdf` senza regole proprie; codice morto (pgStatisticheVecchia, pgFrameworkVecchia, renderAmbienti mai chiamata) da togliere in A5; file `data/obblighi_*`, `pilastri_*`, `prescrizioni_*`, `adem_*` senza script che li rigeneri (solo nel backup dei file pubblicati).
- [x] A5 (07/12/2026, pubblicato v138; prima provato sull'artifact di prova). Nuovo foglio `lamina.css` caricato dopo app.css (token Lamina, Onest + Spline Sans Mono, nero/grigi a gradini, primario bianco, colori solo per stati e mappe di calore scure); tolto lo strato «studio-v1» da app.css; Lamina anche nel risk assessment (shadow DOM di ra.js). Barra laterale sostituita dal **menu in alto E**: Novità · Rischio · Processi e controlli · Adeguamento · Consulenza (+ Redazione solo team), tendine con descrizione, **Cerca** (tasto /: pagine, alert, iter), **area utente** (Team/Cliente, guida); su telefono pulsante «Menu» a tutto schermo. Nomi delle pagine allineati al menu e etichette inglesi tradotte (Weekly overview → Riepilogo settimanale, Top fines → Sanzioni più alte, …). Tolto codice morto (pgStatisticheVecchia, pgFrameworkVecchia, renderAmbienti, teamNav, tabellaFw, temiHTML). Pulsante «schermo intero» spostato in basso a destra. Nuovi strumenti di prova: `qa/foto.mjs` (fotografie delle pagine, con dati finti del db via FIX=…, da tenere fuori dal repository). Resta per A10: rivedere a occhio le schermate interne di Processi (schema a corsie) e DORA con dati veri.
- [x] A6 (08/12/2026, pubblicato v139). Legal inventory **NIS2** (91 obblighi: d.lgs. 138/2024 artt. 1-44 e Dir. 2022/2555, fette N1-N6) e **Modello 231** (116 obblighi: d.lgs. 231/2001 artt. 1-85 e d.lgs. 24/2023, fette M1-M4) con doppia lettura (prima lettura in `fonti/<nis2|m231>/lettura1/`, revisioni in `revisione_*.json`), integrate da `adempimenti_nis2_231_analitica.py` → `legal_nis.json`, `legal_m231.json`. **Motore comune** della Consulenza in app.js (`CONS`, `consAttiva`, indirizzi #dora-/#nis2-/#m231-/#aml-): stessi strumenti generici + specifici: NIS2 «NIS2 e DORA», «Registrazione ACN» (calendario annuale art. 7), «Incidente significativo» (24h/72h/un mese, rinvio a DORA per i soggetti DORA); 231 «Mappa dei reati» (rilevanza, presidi, CSV) e «Segnalazioni» (registro whistleblowing con 7 giorni / 3 mesi / 5 anni). Menu Consulenza: DORA · NIS2 · Modello 231 · Antiriciclaggio. Prova interattiva `qa/consulenza.mjs`. Da leggere (annotato in `da_analizzare`): determinazioni ACN (non in biblioteca), artt. 6/17/46/Allegato I della direttiva (estrazione errata), artt. 25-bis.1, 25-quater.1, 25-octies.1, 25-octies.2 del d.lgs. 231/2001 (mancano in biblioteca), linee guida ABI/ANAC.
- [ ] A7. Autovalutazioni della banca (spazio dati per banca, Redazione → Clienti e accessi) e clienti che creano/modificano processi e valutazioni
- [ ] A8. Percorso del rischio in 5 passi (perimetro → mappa → ambito/processo → obblighi/presidi/evidenze → piano); RA e processi sulla stessa scala, distinti
- [ ] A9. Grafico 3D (risk heat map / priorità) nella pagina del framework («Framework e tematiche», nel menu E sotto Adeguamento → «Temi e framework»): tolto dalla home se c'è, presente e funzionante nel framework (indicazione di Nicola del 07/12/2026, sostituisce «Home senza Grafico 3D»)
- [ ] A10. Controllo finale con i 5 agenti (revisione indipendente), correzioni, pubblicazione, notifica

## B. Consulenza Antiriciclaggio (dopo A)
- [x] B1 (08/12/2026, pubblicato v139, anticipato con A6 perché usa lo stesso motore). Consulenza **Antiriciclaggio** (#aml): i 7 file della legal inventory AML (372 obblighi) uniti in un solo insieme, un'area per ambito; autovalutazione, piano, documenti, termini, obblighi, consulente.

## C. Doppia lettura degli ambiti mancanti (coda in `sito/coda_letture.json`)
Per ogni ambito: lettura articolo per articolo delle fonti in biblioteca (come `adempimenti_dora_analitica.py`: obblighi con azioni,
processi, uffici, evidenze, termini, destinatari, conseguenze, perimetri), poi seconda lettura indipendente che corregge, poi
integrazione in `adempimenti_ambiti.py`, rigenerazione di `legal_*.json`/`legal_indice.json`, pubblicazione dei file sul sito.
Se mancano fonti in biblioteca: aggiungerle con i workflow `biblioteca*` (rispettando robots e pause) o annotarle in `da_analizzare`.
