# Design · Compliance dyAInamic · proposte su sfondo nero

Agente designer · 5 dicembre 2026. File dimostrativo: `agenti/design.html` (aprire nel browser; le tendine del menu funzionano, la sezione Rischio è cliccabile).

## 1. Ricerca (11 siti studiati: solo principi, niente marchi o testi copiati)

| Sito | URL | Scelte riutilizzabili |
|---|---|---|
| Linear | https://linear.app · https://linear.app/now/behind-the-latest-design-refresh · sintesi dei valori: https://www.buildmvpfast.com/blog/linear-aesthetic-tokens-density-keyboard-first-ux-2026 | Profondità con piccoli salti di grigio (≈#010102 → #0f1011 → #141516 → #18191a), nessuna ombra; menu attenuato perché risalti il contenuto; righe compatte 32–36 px su griglia di 4 px; meno icone e più piccole. Nota: il loro grigio più debole (#62666d) non passa il 4.5:1, noi non lo usiamo. |
| Vercel | https://vercel.com | Nero puro (#000) con linee di griglia a vista come struttura; menu in alto con tendine a più colonne e gruppi con titolo; pulsante primario bianco, nessun colore di marca. |
| Bloomberg Terminal | https://www.bloomberg.com/company/stories/how-bloomberg-terminal-ux-designers-conceal-complexity | Densità alta ma regolabile; nuove funzioni come schede su schermate già note; intestazioni che portano al dettaglio senza perdere il posto; cambi di stile graduali (gli utenti reagiscono anche a un cambio di carattere). |
| Financial Times | https://github.com/Financial-Times/chart-doctor/blob/main/visual-vocabulary/README.md | Grafico scelto dalla relazione (classifica, andamento, scostamento, parte-tutto); etichette dirette al posto delle legende; tabelle con filetto spesso sopra, niente righe verticali, numeri allineati a destra. |
| Teenage Engineering | https://teenage.engineering | Menu in minuscolo; griglia a celle come un pannello di strumento; contatori a larghezza fissa. |
| Nothing | https://nothing.tech · sintesi: https://www.shadcn.io/design/nothing | Nessuna ombra, superfici definite solo da bordi; mono maiuscolo piccolo solo per menu, pulsanti, etichette; raggi 6 px (pulsanti) e 8 px (card); il carattere speciale (dot matrix) riservato a un solo uso. |
| Stripe Press | https://stripe.press | Scorciatoie da tastiera scritte nel menu; elenchi con contatore («1 di 21»); dettagli che si aprono sul posto («[+]») invece che in nuove pagine. |
| Are.na | https://www.are.na | Un solo carattere per tutto (identità senza decorazioni); contenuti come blocchi in canali ordinabili; passi numerati solo quando la sequenza conta. |
| Raycast | https://raycast.com | Tutto da tastiera, barra comandi; scorciatoie accanto alle azioni; grassetto iniziale nelle descrizioni brevi. |
| Mercury | https://mercury.com | Tendine con titolo + una riga di descrizione per voce; cifre grandi solo dove servono; tono calmo e affidabile per un prodotto finanziario. |
| Rauno Freiberg | https://rauno.me | Microinterazioni curate (copia al clic con conferma); navigazione testuale orizzontale; poche parole, molta aria. |

Lezione comune: un solo accento; tabelle prima delle card; mono solo per numeri, date e codici; nessuna ombra decorativa, gradiente, emoji o icona generica.

## 2. Le cinque proposte (valori esatti)

Tutte: sfondo nero, menu orizzontale in alto con tendine (Monitoraggio · Analisi · Rischio · Adeguamento), focus visibile 2 px nel colore d'accento, testo secondario ≥ 7:1 sul fondo (verificato), nessuno dei caratteri vietati.

### 1 · Registro (CONSIGLIATA)
- Ispirazione: Bloomberg Terminal, tabelle FT, sobrietà di Linear.
- Palette: fondo #000000 · superficie #0B0B0B · riga attiva/hover #161616 · linee #262626 · linee forti #4A4A4A · testo #ECECEC · secondario #9E9E9E (7,4:1) · accento #F5A524 · rischio alto #FF6B5E · in regola #5FD38D.
- Caratteri: Schibsted Grotesk 400/500/700 (testi e titoli) + JetBrains Mono 400/500 (numeri, date, codici, intestazioni di tabella).
- Scala: 13 / 14 / 16 / 20 / 28 px, interlinea 1,45. Spazi: griglia 4 px, righe di tabella 32 px, margini di sezione 24 px.
- Angoli: 0 px (2 px sui pulsanti).
- Tabelle: filetto 1 px #4A4A4A sopra, intestazioni mono maiuscole 11 px, nessuna riga verticale, numeri a destra in cifre tabellari.
- Pulsanti: primario fondo ambra e testo nero, alto 32 px; secondario bordo 1 px #4A4A4A.
- Indicatori: niente card; cifra in mono sotto un filetto ambra di 2 px, separatori verticali di 1 px.
- Menu: filetto ambra 1 px sotto la barra; tendine squadrate con filetto ambra 2 px in alto, voce + descrizione + contatore.
- Grafici: linea a gradini ambra 1,6 px, media tratteggiata grigia, etichetta diretta sull'ultimo punto, nessuna griglia tranne la base.

### 2 · Lamina
- Ispirazione: Vercel (griglia a vista, nero puro, primario bianco), Linear (grigi a gradini).
- Palette: #000000 · #0A0A0A · #141414 · linee #1F1F1F / #333333 · testo e primario #EDEDED · secondario #A1A1A1 · alto #FF6369 · medio #F2C94C · ok #45D483.
- Caratteri: Onest 400/500/600 + Spline Sans Mono 400/500.
- Scala 12,5 / 13,5 / 15 / 18 / 28 px. Griglia 4 px, padding pannelli 14–20 px, righe 34 px.
- Angoli: 8 px pulsanti, 12 px pannelli, pillole per gli stati.
- Tabelle: intestazione su #0A0A0A, righe 1 px, stato a pillola con pallino. Pulsanti: primario bianco con testo #0A0A0A, secondario bordo #333.
- Grafici: barre con angoli 3 px grigio #3A3A3A, ultima barra bianca.

### 3 · Officina
- Ispirazione: Teenage Engineering, Nothing.
- Palette: #000000 · #0D0D0D · #1A1A1A · linee #333333 / #555555 · testo #F2F2F2 · secondario #A8A8A8 · accento e alto #FF5A1F · medio #FFC53D · ok #8BE28B.
- Caratteri: Archivo variabile (larghezza 62–125, peso 400–800: titoli extra-larghi, cifre strette) + Red Hat Mono 400/500 (menu, etichette, pulsanti, in minuscolo).
- Scala 11,5 / 13 / 15 / 34 / 44 px. Griglia 8 px, celle accostate senza spazio con angoli marcati.
- Angoli 0 px; pulsante primario a capsula arancio (testo nero), secondario rettangolare bordo #555.
- Grafici: matrice di punti tipo display LED, ultima colonna arancio.

### 4 · Gazzetta
- Ispirazione: Financial Times, Stripe Press.
- Palette: fondo caldo #0B0A08 · #13110E · #1D1A16 · linee #2E2A24 / #5A5247 · testo carta #EFE8DC · secondario #AAA192 · accento terracotta #E07A52 · ok #8FC1A9 · medio #D9B45A.
- Caratteri: Gloock 400 (solo titoli e cifre grandi) + Familjen Grotesk 400/500/600 (testo, dati con cifre tabellari, menu).
- Scala 13,5 / 15 / 19 / 40 / 44 px. Colonne separate da filetti, non da spazi.
- Angoli 0 px. Tabelle: filetto 3 px color testo sopra, intestazioni in grassetto. Pulsanti: primario terracotta, testo #120A06; secondario bordo #5A5247.
- Grafici: linea con media e annotazione scritta sul picco.

### 5 · Bacheca
- Ispirazione: Are.na, Mercury, Raycast.
- Palette: #050505 · blocco #101010 · #1A1A1A · linee #242424 / #3A3A3A · testo #F0F0F0 · secondario #A3A3A3 · accento lime #D4F36B (testo sopra #101300) · alto #FF8A7A · medio #F4C76B.
- Caratteri: Bricolage Grotesque 600/700 (titoli, cifre) + Golos Text 400/500.
- Scala 13,5 / 15 / 16 / 36 / 38 px. Griglia 8 px, padding blocchi 16–18 px, spazi 12 px.
- Angoli 16 px blocchi, capsule per pulsanti e voci di menu. Tabelle senza intestazione marcata su blocco #101010.
- Grafici: area morbida lime al 14 %.

## 3. Consiglio: Registro

Il sito è uno strumento di lavoro (elenchi di atti, matrici, tabelle lunghe): conta la leggibilità dei dati più dell'effetto. Registro è la più densa e leggibile, ha un solo accento (ambra) che non ricorda i soliti siti fatti con l'IA (niente viola/blu, niente card con gradiente), regge bene le tabelle e i numeri in mono allineati. Variante possibile: prendere da Gazzetta i titoli in Gloock solo per Home cliente e relazioni al CdA.

Nota tecnica: oggi il sito ha molti fogli di stile stratificati (`nuovo-stile`, `caratteri-v3`, `perla-v4`, `studio-v1`…) e 8 famiglie di caratteri locali. Con Registro si scende a 2 famiglie e un unico foglio di variabili (`:root`), togliendo i vecchi strati.

## 4. Esempi per pagina (nello stile Registro; mockup nel file HTML)

Menu proposto: Home · Monitoraggio (Regulatory alert, Regulatory pipeline, Notizie, Scadenzario) · Analisi (Framework e tematiche, Analytics e forecast) · Rischio (Panoramica, Enforcement, Process mapping, Risk assessment) · Adeguamento (Policy, DORA · strumenti). Da coordinare con l'agente di organizzazione.

| Pagina | In alto | Sinistra | Destra | Cosa cambia rispetto a oggi |
|---|---|---|---|---|
| Home «Briefing» | Frase di sintesi con i numeri dentro (es. «Settimana 49: 14 atti, 3 ad alto impatto, 2 scadenze DORA entro 30 giorni») + data aggiornamento | «Da fare» ordinato per scadenza, con azione per riga | Top 5 ambiti a rischio con tendenza; prossime 5 date | Via saluto gigante, «porte» a card e percorso a 6 passi (va nella Guida): la Home diventa una lista di lavoro |
| Regulatory alert «Posta in arrivo» | Titolo, settimana, filtri a gettone; scorciatoie J/K | Elenco compatto (data, autorità, titolo, impatto) | Pannello di lettura fisso: sintesi, obblighi, uffici, policy; «Assegna», «Segna come valutato» | Dal cassetto sovrapposto a elenco + dettaglio affiancati |
| Regulatory pipeline «Linea del tempo» | Periodo 12/24/36 mesi, filtro tematica | Nome dell'atto | Barre temporali con tappe (cerchio = consultazione/pubblicazione, quadrato = applicazione), linea «oggi» | Da elenco di eventi a diagramma tipo Gantt |
| Framework e tematiche «Matrice» | Ricerca, interruttore Tematiche/Ambiti | Matrice tematiche × 8 componenti, celle colorate con il numero | Scheda della tematica: framework, obblighi, uffici, policy | Via heatmap 3D e pannelli multipli; il punteggio complessivo va nella pagina Rischio |
| Analytics e forecast «Piccoli multipli» | Periodo e fonte | Griglia di mini grafici per tematica, stessa scala | Sotto: previsione con ventaglio di incertezza e tabella | Una sola griglia confrontabile al posto di tabelle di priorità e pannelli d'impatto |
| Enforcement «Registro sanzioni» | Totale del periodo, barra per autorità | Colonna di filtri fissa | Tabella-libro, importi a destra, totale filtrato, ambito collegato | Filtri in colonna; ogni sanzione mostra l'ambito che alimenta nella pagina Rischio |
| Process mapping «Corsie e presidi» | Scelta processo + striscia del rischio residuo per fase | Schema a corsie (uffici × fasi): rosso = attività a rischio, ambra = presidio | Pannello dell'attività: obblighi, rischi, presidi, evidenze, eventi, «Proponi con l'IA» | Le 5 schede diventano un solo schema con pannello laterale |
| Policy «Inventario con scadenze» | Totale, revisioni scadute, policy toccate da norme nuove | Tabella con responsabile, prossima revisione, barra di vetustà | «Da aggiornare»: atto → policy → paragrafo | Da elenco statico a registro con scadenze e legame automatico con l'alert |
| DORA «Strumenti di consulenza» | Conformità per i 5 pilastri (gestione rischi TIC artt. 5-16, incidenti 17-23, test 24-27, terze parti 28-44, condivisione info 45) + prossima scadenza | Elenco strumenti: Autovalutazione, Piano di adeguamento, Classificazione incidenti, Contratti fornitori TIC, Test di resilienza, Scadenze, Chiedi al consulente | Strumento aperto (es. classificazione incidente con criteri e tempi di notifica 4 h / 72 h / 1 mese; pulsanti «Prepara la notifica», «Salva nel registro»; domanda al consulente) | Niente tendina dei 20 perimetri (il perimetro si imposta una volta nel profilo della banca): da elenco di obblighi a cassetta degli attrezzi che produce documenti |
| Risk assessment «Quattro passi» | Passi ridotti da 9 a 4: Perimetro, Norme, Valutazione, Riepilogo | Una domanda alla volta, valori proposti dall'IA da confermare | Anteprima dal vivo di rischio inerente e residuo | Tematiche, parti, livelli e metodi fusi in «Valutazione»; il risultato va nella pagina Rischio |

## 5. Sezione rischio: una sola pagina «Rischio» con tre livelli

Oggi il rischio è sparso tra Framework (8 componenti FW_GRUPPI), Enforcement, Process mapping, modulo `#ra` a 9 passi e indicatori ABF. Proposta visiva:

- **Livello 0 · Panoramica** (sempre visibile in alto):
  - Matrice 5×5 probabilità × impatto con gli ambiti come etichette cliccabili (AML, TIC, TRA…); celle rosse = trattare subito.
  - Classifica degli ambiti (indice 0–100, barra, tendenza a 3 mesi), cliccabile.
  - Andamento a 12 mesi: indice medio (grigio) e ambito scelto (ambra), etichette dirette.
  - «Cosa ha mosso l'indice»: ultimi segnali (alert, sanzioni, decisioni ABF, controlli, eventi) con il loro effetto (+2, −3).
- **Livello 1 · Ambito** (si apre accanto, senza cambiare pagina, con percorso «Rischio › Antiriciclaggio»): le 8 componenti con valore e peso (risk assessment 25 %, controlli 15 %, clientela 10 %, sanzioni 15 %, adeguamento 10 %, pressione normativa 10 %, cambiamenti 5 %, copertura 10 % – pesi dimostrativi), la componente che pesa di più.
- **Livello 2 · Obbligo e attività**: tabella degli obblighi più scoperti dell'ambito con processo/attività, presidio, evidenze, segnali esterni (sanzioni, ABF, consultazioni) e azione proposta. È la vecchia vista «rischio per processo» + indicatori ABF, filtrata sull'ambito. Da qui si avvia il risk assessment con l'ambito già impostato.

Enforcement, Process mapping e Risk assessment restano come pagine-fonte nel menu «Rischio» e rimandano alla panoramica. Il perimetro (banca, IP, IMEL…) diventa un'impostazione del profilo, non un menu.

## 6. Verifiche fatte e limiti
- HTML: tag bilanciati (controllo con parser Python); nessun errore JS in Chromium (Playwright) a 1280 e 390 px.
- 390 px: nessuno scorrimento orizzontale della pagina (scrollWidth = 390); le tabelle larghe scorrono dentro il proprio riquadro; tendine riposizionate entro lo schermo.
- Contrasto calcolato: testi secondari 7,1–8,2:1 sui fondi; testo su pulsanti primari 6,6–10,7:1.
- Non verificato: aspetto con i Google Fonts veri (nel sandbox non si caricano: gli screenshot usano caratteri di sistema); prova con lettore di schermo; Safari/iOS reale.
- Dati dimostrativi: sanzioni, punteggi, percentuali e alcune date (es. applicazione AI Act alto rischio, PSD3) sono verosimili ma inventati o indicativi.
