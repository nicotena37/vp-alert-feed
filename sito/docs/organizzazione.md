# Organizzazione del sito «Compliance dyAInamic» – rapporto dell'agente ORGANIZZAZIONE
(05/12/2026 · fonte: `sito/index.html`, 8.163 righe, letto a pezzi; demo: `agenti/menu.html`)

---

## 0. In breve (raccomandazione)
1. **Menu orizzontale «E · Ibrida»**: `Novità · Rischio · Processi e controlli · Adeguamento · Ambienti` (+ `Redazione` solo team), con **Cerca** (tasto `/`) e **area utente** (perimetro, modalità Team/Cliente, guida, tema).
2. **Rischio = un solo percorso in 5 passi**: perimetro → mappa → ambito/processo → obblighi-presidi-evidenze → piano d'azione. Tre heatmap diventano una sola, e i calcoli finiscono in «Dettagli avanzati».
3. **DORA diventa un ambiente di consulenza**: il perimetro si sceglie una volta sola. Ordine degli strumenti: autovalutazione, piano, incidenti (pulsante rosso sempre visibile), fornitori (art. 30 + registro), test/TLPT, documenti, scadenze, biblioteca degli obblighi. «Chiedi al consulente» resta sempre a lato.
4. **Tutti i nomi in italiano**. Un solo scadenzario, un solo piano d'azione, una sola guida. Tools, Data quality, schede di approvazione, pesi e metodo dettagliato restano solo al team.
5. **Home con tre cose**: cosa è uscito, dove rischio di più, cosa devo fare.

---

## 1. Inventario completo (pagina → contenuto → per chi)

Com'è fatto oggi: menu laterale (`GRUPPI`, riga 4485) costruito da `pageNav()`; etichetta «Team / Vista cliente»; selettore modalità (solo per chi ha diritti di modifica); banner; piede laterale. Router `route()` (riga 1967) con hash. Non c'è una ricerca globale.

| # | Pagina (hash) | Funzione | Cosa contiene | Per chi | Come ci si arriva |
|---|---|---|---|---|---|
| 1 | Home (`#`) | `renderHome` (versione effettiva: override alla riga 4560; quella alla 2275 è superata, quella alla 7573 è la home interna del RA) | Ticker delle voci essenziali, «radio» (lettura vocale delle notizie), cruscotto `homeDash` (con una propria **Risk heatmap** delle 8 tematiche principali presa da Analytics), **Compliance team calendar** (`homeCal`), **Action plan per funzione** (`homeTimeline`), Top priority della settimana, Relevance mix | Tutti (i testi cambiano per il team) | Menu |
| 2 | Regulatory alert (`#alert`) | `renderAlert` → `renderBank` (cliente) / `renderTeam` (team) | Interruttore Alert lavoro / Alert automatico. **Cliente**: schede «Da leggere / Letti», filtri (settimana, funzione, tematica, argomento, ente, tipo), dettaglio a scomparsa, «segna come letta». **Team** (`#team-…`): schede Weekly overview (`renderRiepilogo`), Da approvare («Review & sign-off»), Pubblicate («Published items»), Archivio («Archive»), Scartate, Importa e strumenti; controlli di qualità, approvazione in blocco, modifica, avvio del «giro» (config/giro, mcp) | Entrambi, con viste diverse | Menu |
| 3 | Regulatory pipeline (`#iter`) | `pgIter`, `iterDettaglio` | **Key deadlines**, All pipelines (linee del tempo). Dettaglio: tappe, aggiornamenti futuri (previsto/atteso/possibile), atti nell'alert, ambiti RA collegati, navigazione con le frecce | Tutti | Menu |
| 4 | Framework e tematiche (`#framework`) | `pgFramework` (+ `schedaTema`, `schedaFramework`, `fw3dPagina`) | Avviso «dati di prova»; **Risk heatmap per tematica/ambiti** (FW_KPI in 8 gruppi pesati FW_GRUPPI); approfondimento tema → ambiti; Top priority; **Grafico 3D**; solo team: modello Excel e caricamento di audit/reclami/perdite; **Business areas**; pannello area/tema/ambito con cruscotto, **Analisi dell'IA** (sample), rischi più alti, prossimi RA, rimedi, notizie; schede tema e framework (matrice di conformità) | Tutti (caricamento: team) | Menu |
| 5 | Analytics e forecast (`#statistiche`) | `pgStatistiche` | **External data impact per tematica**: vista «priorità» oppure vista «rischio assoluto e probabilità di sanzione»; pesi per tema; dettaglio dell'ambito; Market context / Statistiche ufficiali; solo team: avviso di Data quality | Tutti | Menu |
| 6 | Enforcement («Enforcement monitor», `#sanzioni`) | `pgSanzioni` | Andamento in euro dal 2025 (hotspots), sanzioni più pesanti delle ultime 2 settimane, controlli sulle sanzioni nuove, ricerca e filtri (autorità, violazione, ente, tematica, anno, importo, persone fisiche), Sources | Tutti | Menu |
| 7 | Process mapping («Process mapping e controlli», `#processi`) | `pgProcessi` + circa 160 funzioni `pr*` | **Process library** (creazione da PDF, con IA, da zero, esempio di adeguata verifica). Per processo: schede **Dashboard / Schema / Adempimenti e rischi / Valutazione del rischio (4 passi: inerente, presidi, residuo, giudizio e azioni) / Presidi e controlli / Eventi e incidenti**; **perimetro del processo** (select `data-prper`); legal inventory, **orientamenti ABF**, owner, versioni e registro, scadenze normative, integrità, esportazione | Tutti (modifica: chi ha i diritti) | Menu |
| 8 | Risk assessment (`#ra`, `#ra-norma-…`, `#ra-ambito-…`) | `renderRA` (shadow DOM, `RA_BODY`, righe 7439-8160) | Elenco In corso / Passati; owner, revisore, approvazione; **7 passi**: 1 Perimetro e ambiti (per ambiti oppure per processi ABI Lab), 2 Oggetto, 3 Norme, 4 Parti di testo (proposte da Claude), 5 Livello e metodologia (5 metodologie), 6 Adempimenti e valutazione (presidi, pesi, fondi propri), 7 Riepilogo (confronto delle 5 metodologie, CSV, conclusione); più la richiesta di elaborazione e le impostazioni dei pesi | Tutti | Pulsante «Risk assessment» nel gruppo 3 |
| 9 | Policy management (`#policy`) | `pgPolicy` | Policy inventory e Pending changes (tabelle, oggi solo con righe d'esempio) | Tutti | Menu |
| 10 | Playbook («Playbook operativo», `#guida`) | `pgGuida` | Ciclo in 5 fasi, Framework in action, Users e use case per funzione (9 funzioni), Operating rhythm, Deliverable | Cliente soprattutto | **Solo dalle porte e dai link** (è in `PAGINE` ma non in `GRUPPI`) |
| 11 | Regulatory news (`#notizie`) | `pgNotizie` | Notizie delle autorità per data, filtri per rilevanza, fonte, area | Tutti | **Solo da link** (`ALTRE`) |
| 12 | Compliance calendar (`#scadenzario`) | `pgScadenzario` | Date di applicazione dei framework, scadenze di legge delle voci, tappe degli iter; orizzonte da 3 a 24 mesi | Tutti | **Solo da link** (`ALTRE`) |
| 13 | DORA (`#dora-<perimetro>`) | `renderDora`, `doraNavHTML` | Tendina laterale con 20 perimetri in 4 gruppi; nella pagina: select del perimetro, «microimpresa», numeri (obblighi, specifici, con condizioni, esclusi), condizioni, ricerca, **6 macroaree** (Incidenti TIC; Fornitori TIC e registro; Governance; Sicurezza; Continuità; Test/TLPT) con 50 obblighi (sintesi, cosa fare, processi, uffici, evidenze, termini, conseguenze, testo della norma) | Tutti | Gruppo «Ambienti» |
| 14 | Ambiente banca (`#banca-<id>`) | `renderBank` | Alert filtrato per la singola banca (profilo essenziale/completo, tematiche sottoscritte), senza menu | Cliente esterno | Link inviato dal team |
| 15 | Scegli il tuo ambiente | `renderPicker` | Elenco degli ambienti banca (pagina di riserva) | Cliente | Nessun hash valido |
| 16 | Tools (`#strumenti`) | `renderStrumenti` | Weekly import (Excel), Taxonomy, New entry con Claude, Local workspace (PC) | **Solo team** | Menu «Back office» |
| 17 | Data quality (`#qualita`) | `renderQualita` | Numeri, news valutate senza testo completo, problemi, tabelle per gruppo (sito, banca, ABF, fonti esterne), metodologia delle fonti esterne, Score reliability test, «Aggiorna i dati» | **Solo team** | Menu «Back office» |
| 18 | Accesso negato | `render` | «Accedi per consultare l'alert» | Chi non ha accesso | Automatico |
| – | **Codice morto** | `renderAmbienti` (configurazione degli ambienti banca, mai chiamata), `pgFrameworkVecchia`, `pgStatisticheVecchia` (previsioni per funzione, «Mappa delle priorità per funzione») | Da togliere, oppure da recuperare (Ambienti banca → «Clienti e accessi») | – | – |

**Doppioni trovati**
- **Tre heatmap del rischio** con logiche diverse: Framework (8 componenti, percentili), Analytics (impatto esterno: vista relativa e vista assoluta), Home (le prime 8 da Analytics).
- **Quattro calendari**: Home «Compliance team calendar», Iter «Key deadlines», pagina Compliance calendar, striscia delle scadenze nei processi (più i «termini» in DORA).
- **Due motori di valutazione**: #ra (5 metodologie) e la valutazione del processo (4 passi, inerente/residuo).
- **Tre posti per le azioni**: rimedi del RA (pannello Framework), «Giudizio e azioni» dei processi, Pending changes delle policy, più l'«Action plan per funzione» della home.
- **Due guide**: «Come si lavora con il sito – sei passi» (home precedente) e il Playbook.
- **Tre scelte di perimetro**: tendina DORA, select nei processi, passo 1 del #ra; in più gli ambienti #banca- per la vista cliente.
- **Nomi diversi per la stessa pagina** tra menu e titolo: Enforcement / Enforcement monitor, Process mapping / Process mapping e controlli, Playbook / Playbook operativo. Lingue mescolate: «Review & sign-off», «Search & filter», «Sources», «Business areas», «Top fines», «Weekly import».

---

## 2. Opzioni di menu orizzontale (tutte funzionanti nella demo)

Regole comuni: massimo 5 titoli per il cliente (6 per il team, con `Redazione`). Il nome del sito porta alla home. **Cerca** (tasto `/`) cerca in voci, obblighi, ambiti, processi, sanzioni, iter e pagine, con risultati raggruppati per tipo. **Area utente**: perimetro (scelto una volta sola), dimensione e condizioni, modalità Team/Cliente (solo editor), guida, tema. Su telefono: pulsante «Menu» che apre i titoli a fisarmonica.

### Opzione A · Ciclo di compliance
Barra: **Monitorare · Analizzare · Valutare il rischio · Adeguare · Ambienti · (Redazione)**
- Monitorare: Alert normativo (atti della settimana già classificati) · Notizie dalle autorità · Iter normativi · Scadenzario (calendario unico)
- Analizzare: Temi e framework (matrice di conformità) · Biblioteca degli obblighi (nuova: legal inventory + ricerca «Dove si colloca») · Indicatori esterni e previsioni · Sanzioni del settore
- Valutare il rischio: Mappa dei rischi · Valutazione guidata (#ra) · Processi e controlli · Archivio delle valutazioni
- Adeguare: Piano d'azione (nuovo, unico) · Policy interne · Evidenze e report (nuovo)
- Ambienti: DORA · Antiriciclaggio (in arrivo) · Privacy (in arrivo) · Tutti gli ambiti
- Pro: è il ciclo che il responsabile compliance già conosce; riprende i gruppi 1-4 di oggi, quindi la migrazione è minima.
- Contro: i verbi sono astratti; sanzioni e scadenzario potrebbero stare in due fasi; chi cerca «processi» deve indovinare che stanno sotto «Valutare».

### Opzione B · Per oggetto (stile software GRC)
Barra: **Norme · Rischi · Processi e controlli · Azioni · Ambienti · (Redazione)**
- Norme: Alert · Notizie · Iter · Biblioteca degli obblighi · Temi e framework
- Rischi: Mappa dei rischi · Valutazione guidata · Sanzioni · Indicatori e previsioni
- Processi e controlli: Libreria dei processi · Presidi e test · Eventi e incidenti · Responsabili
- Azioni: Piano d'azione · Scadenzario · Policy interne · Evidenze e report
- Pro: ogni pagina ha una casa sola; i nomi sono stabili; è lo schema che le banche conoscono dai loro software GRC.
- Contro: non dice da dove partire (serve una home che guidi); «Norme» è lunga; il percorso del rischio attraversa tre titoli.

### Opzione C · Per domanda dell'utente
Barra: **Cosa cambia · Quanto rischio · Cosa devo fare · Come siamo messi · Consulenza · (Redazione)**
- Cosa cambia: Questa settimana · Cosa sta arrivando (iter + previsioni) · Cosa dicono le autorità · Dove si colloca una norma
- Quanto rischio: Mappa dei rischi · Perché (sanzioni e segnali) · Valuta un ambito
- Cosa devo fare: Le mie scadenze · Piano d'azione · Policy da aggiornare · Obblighi del mio perimetro
- Come siamo messi: Processi e controlli · Eventi e incidenti · Report per CdA e audit · Temi e framework
- Consulenza: DORA · Antiriciclaggio · Chiedi al consulente
- Pro: chiarissima per il cliente e il CdA; porta all'azione.
- Contro: etichette lunghe (a 1280px la barra è quasi piena); confini sfumati; il team preferisce nomi di oggetti.

### Opzione D · Per ambito normativo
Barra: **Panoramica · DORA · Antiriciclaggio · Privacy · Trasparenza · Tutti gli ambiti · (Redazione)**. Ogni ambito ha la stessa tendina: Novità e iter · Obblighi · Rischio e processi · Piano e documenti · Chiedi al consulente. In «Panoramica» stanno le viste trasversali (alert completo, mappa, scadenzario, sanzioni).
- Pro: rispecchia le funzioni della banca (AML, DPO, ICT); DORA diventa il modello; si presta alla vendita per moduli.
- Contro: oggi solo DORA è completo; gli strumenti si ripetono in ogni tendina; la barra non regge più di 4-5 ambiti (con 7 titoli è al limite).

### Opzione E · Ibrida (CONSIGLIATA)
Barra: **Novità · Rischio · Processi e controlli · Adeguamento · Ambienti · (Redazione)** + Cerca + Area utente
- **Novità**: Alert della settimana (lavoro/automatico diventa un filtro) · Notizie dalle autorità · Iter normativi · Scadenzario · Biblioteca degli obblighi
- **Rischio**: Mappa dei rischi (il percorso in 5 passi) · Valutazione guidata · Sanzioni del settore · Indicatori e previsioni · Come è calcolato
- **Processi e controlli**: Libreria dei processi · Presidi e test · Eventi e incidenti · Responsabili
- **Adeguamento**: Piano d'azione · Policy interne · Evidenze e report · Temi e framework (matrice)
- **Ambienti**: DORA · Antiriciclaggio · Privacy e dati · Tutti gli ambiti
- **Redazione** (team): Approvazione alert · Riepilogo settimanale · Importa e strumenti · Qualità dei dati · Clienti e accessi
- Pro: nomi di oggetti (come B) messi nell'ordine del ciclo (come A); tutto il rischio sta sotto un solo titolo; gli Ambienti crescono senza toccare la barra.
- Contro: vanno costruite due pagine nuove (piano d'azione unico, biblioteca degli obblighi); «Novità» unisce monitoraggio e calendario; cambiano nomi a cui il team è abituato.

**Perché E**: a un responsabile compliance la barra si legge da sinistra a destra come il lavoro (cosa esce → quanto rischio → dove lo presidio → cosa sistemo), con nomi di cose concrete. DORA diventa il primo di più ambienti che seguono lo stesso modello. Se si vuole il minimo sforzo, il ripiego è **A**.

---

## 3. Sezione RISK: un solo percorso

Come lo spiegherei a un responsabile compliance: *«Scegli chi sei, guarda dove sei più esposto, apri quel punto, verifica se è presidiato e decidi cosa fare.»*

| Passo | Cosa vede l'utente | Da dove viene oggi |
|---|---|---|
| **1 · Scelgo il perimetro** | Una volta sola, nell'area utente: tipo di intermediario (i 20 `PERIMETRI_SITO`), dimensione o quadro semplificato, ambiti di interesse. Vale per mappa, processi, RA e DORA. | Tendina DORA, select `prper` nei processi, passo 1 del #ra, ambienti #banca- |
| **2 · Vedo la mappa dei rischi** | Una sola mappa area → tema → ambito, con **un solo indice 0-100** e **4 colonne leggibili**: Rischio valutato (residuo dal RA) · Segnali esterni (sanzioni, novità, ABF, contesto) · Segnali interni (audit, reclami, perdite, incidenti, cambiamenti) · Copertura (adeguamento, presidi, evidenze). In alto: le 3 priorità e «cosa è peggiorato dall'ultima volta». Interruttore per ambiti / per processi. | Heatmap di Framework (8 componenti), tabella di Analytics (relativa/assoluta), heatmap della home |
| **3 · Entro nell'ambito o nel processo** | Scheda unica: «perché è in alto» in 3 frasi, rischio inerente e residuo, andamento, sanzioni del settore sul tema, decisioni ABF, novità e iter in arrivo, analisi dell'IA (a richiesta). | Pannello area/tema di Framework, Enforcement, dashboard del processo, indicatori ABF, iter |
| **4 · Obblighi, presidi, evidenze** | Tabella obbligo → presidio → ultimo test/esito → evidenza, con stato coperto / parziale / scoperto. Pulsante «Valuta o aggiorna»: apre la **valutazione guidata** già compilata con perimetro e ambito (restano: norme e parti proposte, valutazione, riepilogo). | Passi 3-6 del #ra; schede Adempimenti e rischi, Presidi e controlli, Valutazione (4 passi) dei processi |
| **5 · Piano d'azione** | Ogni scoperto diventa un'azione con responsabile, scadenza e stato. Le scadenze vanno nello Scadenzario; il piano si esporta per CdA e audit. | Rimedi del RA, «Giudizio e azioni», Pending changes delle policy, Action plan della home |

**Da togliere**: heatmap di Analytics e della home (diventano colonne o righe della mappa unica); Grafico 3D (oppure lo si sposta nei dettagli avanzati); scelte ripetute del perimetro; `pgFrameworkVecchia`, `pgStatisticheVecchia`, `renderAmbienti` non raggiungibile.
**Da unire**: #ra e valutazione del processo (stessa scala da 1 a 4, stesso archivio, due punti di partenza); sanzioni e ABF dentro la scheda dell'ambito (la pagina Sanzioni resta come archivio); rimedi, azioni dei processi e modifiche alle policy in un solo piano d'azione.
**In «Dettagli avanzati»**: gli 8 componenti, i percentili per indicatore, i pesi FW_GRUPPI e le formule; probabilità di sanzione a 12 mesi, «dati verificati %», test di sensibilità; le 5 metodologie del RA e il loro confronto, il livello di dettaglio; pesi dei presidi e impostazioni (solo team). Gli avvisi «dati di prova» li vede solo il team; il cliente vede una nota breve.

---

## 4. Pagina DORA

**Il perimetro senza tendina**: arriva dall'area utente. Alla prima visita (oppure con «Cambia») compaiono **tre domande**: tipo di entità (20 perimetri) · microimpresa o quadro semplificato art. 16 · ci sono fornitori TIC che supportano funzioni essenziali o importanti? Le risposte attivano le «condizioni» già presenti nella legal inventory. In testa alla pagina resta una riga di chip («Banca · quadro completo · non microimpresa · Cambia»).

**Struttura** (lo stesso modello varrà per AML e Privacy):
- Intestazione con il perimetro e il **pulsante rosso «Ho un incidente TIC»**, sempre visibile.
- Stato di conformità sulle **6 macroaree** della legal inventory (barre calcolate dall'autovalutazione).
- Strumenti, in quest'ordine:
  1. **Autovalutazione e gap analysis**: viene per prima perché tutto il resto nasce dai gap. Per ogni obbligo applicabile: sì / in parte / no / non applicabile, con l'evidenza. Salvataggio nel db (`data/users/{uid}` oppure nella collezione della banca).
  2. **Piano di adeguamento**: i gap diventano azioni (responsabile, scadenza, stato) e confluiscono nel piano d'azione del sito.
  3. **Incidenti TIC: classificazione e notifica**: classificazione guidata con i criteri del Reg. delegato (UE) 2024/1772 e calcolo dei termini (notifica iniziale entro 4 ore dalla classificazione come grave e comunque entro 24 ore da quando se ne viene a conoscenza; intermedia entro 72 ore; finale entro 1 mese. *Da verificare con la legal inventory prima di pubblicare*).
  4. **Fornitori TIC: contratti (art. 30) e registro delle informazioni**: lista di controllo delle clausole (con quelle aggiuntive dell'art. 30, par. 3 per le funzioni essenziali); registro (ITS 2024/2956) e suo invio annuale. Stanno insieme perché descrivono gli stessi fornitori.
  5. **Programma di test e TLPT**: test annuali sui sistemi critici; TLPT ogni 3 anni per le entità designate.
  6. **Documenti e policy richieste**: elenco con stato e data di revisione, collegato a Policy interne (nessun doppio inventario).
  7. **Scadenze DORA**: vista filtrata dello scadenzario unico.
  8. **Obblighi DORA (biblioteca)**: la pagina di oggi, spostata in fondo come consultazione.
- **Chiedi al consulente**: pannello laterale sempre visibile (capability `sample`). Il contesto inviato a Claude comprende perimetro, gap aperti e obblighi applicabili; le risposte citano l'articolo.

Ordine scelto per frequenza e valore: la prima volta si parte da gap e piano; nell'emergenza servono gli incidenti; ogni anno si guardano fornitori, test e documenti; la consultazione delle norme viene per ultima.

---

## 5. Ordine generale

**Lingua**: tutto in italiano. Acronimi (DORA, TLPT, ABF) e nomi propri restano.

| Oggi | Proposto | Chi |
|---|---|---|
| Home | Panoramica (clic sul nome del sito) | Tutti |
| Regulatory alert | Alert della settimana | Tutti |
| Regulatory news | Notizie dalle autorità (entra nel menu) | Tutti |
| Regulatory pipeline | Iter normativi | Tutti |
| Compliance calendar | Scadenzario (unico) | Tutti |
| Framework e tematiche | Mappa dei rischi + Temi e framework | Tutti |
| Analytics e forecast | Indicatori e previsioni | Tutti |
| Enforcement (monitor) | Sanzioni del settore | Tutti |
| Process mapping (e controlli) | Processi e controlli | Tutti (modifica: editor) |
| Risk assessment (#ra) | Valutazione guidata | Tutti |
| Policy management | Policy interne | Tutti |
| Playbook (operativo) | Guida all'uso (area utente) | Tutti |
| Ambienti › DORA | DORA (Ambienti) | Tutti |
| Tools | Importa e strumenti | Team |
| Data quality | Qualità dei dati | Team |
| Weekly overview / Review & sign-off / Published items / Archive / Scartate | Riepilogo · Da approvare · Pubblicate · Archivio · Scartate | Team |
| #banca-… / renderAmbienti | Clienti e accessi | Team |

**Da nascondere ai clienti**: Redazione (approvazione, strumenti, qualità dei dati, clienti), caricamento di audit/reclami/perdite e modello Excel, pesi dei presidi, «News senza full text», Score reliability test, avvio del giro, creazione di processi con l'IA (salvo decisione diversa), formule dettagliate (al cliente arriva solo «Come è calcolato» in forma breve).

**Prime 3 cose che fa chi entra**
- Cliente: 1) legge le voci essenziali della settimana; 2) guarda le 3 priorità della mappa e cosa è peggiorato; 3) controlla scadenze e azioni scadute.
- Team: 1) approva le voci; 2) controlla la qualità dei dati; 3) lancia o verifica il giro.

**Home**: tre blocchi (Cosa è uscito · Dove rischio di più · Cosa devo fare), più la barra di stato DORA se l'ambiente è attivo. Radio e ticker diventano facoltativi (la radio come pulsante nell'Alert). Calendario e Action plan vanno in Scadenzario e Piano d'azione.

---

## 6. Demo
`agenti/menu.html`: un solo file, CSS e JS inline, nessuno script esterno (solo il foglio IBM Plex Sans da Google Fonts, con font di sistema come riserva).
- Selettore Opzione A/B/C/D/E (E segnata con ★) e interruttore «Chi guarda: Team / Cliente» (nasconde Redazione).
- Barra orizzontale: il clic apre la tendina con voci e descrizioni; la voce scelta mostra «Oggi è…». Tastiera: Tab, Invio/Spazio/Freccia giù per aprire, frecce su/giù fra le voci, sinistra/destra fra i titoli, Home/End, Esc chiude e riporta il fuoco sul titolo, il fuoco che esce dalla tendina la chiude, `/` apre la ricerca.
- Ricerca dimostrativa (cerca fra le voci del menu dell'opzione scelta) e area utente.
- Tabella «dove finiscono le pagine di oggi» per ogni opzione; schema del percorso del rischio; wireframe della pagina DORA; tabella dei nomi; home.
- A 900px o meno: pulsante «☰ Menu» e titoli a fisarmonica.
- Verifica con Playwright: nessun errore JS (l'unico errore di console è la richiesta dei font, bloccata apposta nel test); tutte le barre entrano a 1280px; nessuno scroll orizzontale a 390px. Screenshot: `agenti/shot_1280.png`, `shot_1280_full.png`, `shot_390.png`, `shot_390_full.png`.

## 7. Dubbi da chiedere all'utente
1. Quale opzione di menu (consiglio E, ripiego A)? Va bene «Ambienti» come nome, o preferisce «Consulenza»?
2. Il cliente può creare o modificare processi e valutazioni, o solo consultare? (Cambia cosa resta sotto «Redazione».)
3. L'autovalutazione DORA e il piano d'azione: i dati sono della banca (condivisi fra i suoi utenti) o di ogni singolo utente? Serve una collezione per banca nel db.
4. Si possono togliere davvero Grafico 3D, radio e ticker, o vanno tenuti come «extra»?
5. Unificare #ra e valutazione del processo su una sola scala (da 1 a 4) e un solo archivio: d'accordo?
6. Il perimetro va fissato dal team per ogni banca cliente (nell'ambiente #banca-) o lo sceglie l'utente?
7. AML e Privacy come prossimi ambienti: in quale ordine?
