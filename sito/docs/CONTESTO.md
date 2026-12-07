# Contesto comune per gli agenti – sito «Compliance dyAInamic»

## Chi è l'utente
Nicola, compliance in ambito bancario (Italia). Non è uno sviluppatore. Scrive in italiano e vuole risposte in italiano semplice.
Usa Claude (Cowork, app) con un piano da circa 23 €/mese. Regola fissa: non risparmiare token salvo sua richiesta.

## Cos'è il sito
Un sito web per la compliance bancaria, pubblicato come «Artifact» di claude.ai (pagina HTML privata ospitata da Anthropic):
https://claude.ai/artifact/9sqiC4C9dquH4deVS3xH4b
- Un solo file `index.html` di 1,1 MB (HTML + CSS + JavaScript scritti a mano, nessun framework), più ~130 file di dati JSON
  pubblicati accanto (cartelle `dati/` e `data/`) e alcuni font locali in `fonts/`.
- Copia locale dell'ultima versione pubblicata: `/tmp/claude-0/-home-claude-vp-alert-feed/c7149642-3484-5a5b-a1a7-2736f1f0475f/scratchpad/sito/index.html`
  (leggila con grep/Read a pezzi: è enorme). Dati DORA: `.../scratchpad/sito/dati/legal_dora.json`.
- Database dell'artifact (capability `db`, stile documenti/collezioni): collezioni `bozze` (alert da approvare), `voci` (alert pubblicati),
  `dati/*` (novita, sanzioni, ecc.), `config`, `data/users/{uid}` (spazio privato di ogni utente). Regole: tutti leggono, scrive solo l'admin;
  ogni utente scrive solo in `data/users/{self}`.
- Altre capability dichiarate: downloads (file da scaricare), user (chi sta guardando), sample (chiedere a Claude dalla pagina), tts,
  mcp (può lanciare un'attività programmata «Giro VP Alert dal sito» via Claude Code Remote).
- Due modalità: «Team» (editor, back office) e «Vista cliente» (la banca che consulta).

## Da dove arrivano i dati (pipeline)
- Sul PC dell'utente (Windows, cartella `Desktop/VP Alert`): file Excel «VP Alert automatico.xlsx» e «FILTRO LAVORO - Alert.xlsx» + ~50
  script Python in `_automazione/` (filtro Gazzette UE/IT, lettura feed RSS di ~48 enti, valutazione con IA, pulizia, libreria alert,
  caricamento sul sito). Il giro si fa su richiesta, guidato da Claude in Cowork che usa il PC e il browser integrato.
- Repository GitHub `nicotena37/vp-alert-feed`: workflow GitHub Actions che leggono i feed RSS, scaricano testi (EUR-Lex, decisioni ABF,
  biblioteca normativa), costruiscono la legal inventory (obblighi per ambito: DORA, AML, trasparenza, privacy, pagamenti, usura, reclami...).
- Claude ricostruisce i JSON e ripubblica l'artifact a ogni modifica (oggi ~134 versioni).

## Struttura attuale del sito (menu laterale a sinistra, verde)
`GRUPPI` (riga ~4485 di index.html):
- Home
- 1 · Monitoring: Regulatory alert (`alert`), Regulatory pipeline (`iter`)
- 2 · Analysis: Framework e tematiche (`framework`), Analytics e forecast (`statistiche`)
- 3 · Risk assessment: Enforcement (`sanzioni`), Process mapping (`processi`)
- 4 · Remediation: Policy management (`policy`)
- Redazione/Back office (solo team): Tools (`strumenti`), Data quality (`qualita`)
- Ambienti: DORA (oggi apre una tendina di 20 perimetri; l'utente NON la vuole più)
- Raggiungibili solo da link: Regulatory news (`notizie`), Compliance calendar (`scadenzario`), risk assessment `#ra` (modulo a passi:
  scelta perimetro, tematiche, norme, parti, livelli, metodi, richiesta, adempimenti, riepilogo – funzioni renderSteps/renderTem/... righe ~7440-8160),
  ambienti per banca `#banca-...`.
Funzioni di pagina: renderHome (2275 e 7573), pgIter 2463, pgStatistiche 2915, pgFramework 3451, pgNotizie 3655, pgSanzioni 3726,
pgPolicy 3752, pgScadenzario 3773, renderBank 3805, renderTeam 3879, renderStrumenti 4112, renderAmbienti 4300, pgGuida 4488,
pgProcessi 5049 (schema dei processi con attività, rischi, presidi, grafici), renderDora 2381, renderRA 8148, renderQualita 3013.
Stile attuale: sfondo chiaro #f2f5f6, superfici bianche, accento #0b5c78, barra laterale verde acqua, tema scuro opzionale; font locali
Geist, Hanken Grotesk, Mona Sans, Fraunces, Bodoni Moda, Literata, Martian Mono, Azeret Mono; più fogli di stile stratificati nel tempo
(`nuovo-stile`, `caratteri-v3`, `perla-v4`, `studio-v1`...).

## Sezione «risk» (da semplificare)
Il rischio oggi è sparso in più posti: Framework e tematiche (rischio per ambito con 8 componenti pesati FW_GRUPPI: rischio dal RA,
evidenze di controllo, clientela, sanzioni, adeguamento, pressione normativa, cambiamenti interni, copertura), Enforcement (sanzioni),
Process mapping (rischio per processo/attività, presidi, andamento del rischio lungo il processo), il modulo `#ra` a 9 passi, indicatori ABF
(decisioni dell'Arbitro Bancario Finanziario collegate agli obblighi), perimetri (banca, IP, IMEL, SIM, SGR, assicurazioni... 20 in tutto).

## Richieste dell'utente (05/12/2026), in parole sue
- Menu a tendina in alto, orizzontale: titoli, e al clic si apre la tendina con le opzioni. Vuole diverse opzioni di raggruppamento.
- Design moderno, sfondo nero, che non sembri fatto con l'IA (niente caratteri e schermate «soliti»), ispirato a siti famosi ben fatti.
  5 esempi di elementi di layout tra cui scegliere, e per ogni pagina esempi di design diversi da quello attuale.
- La pagina DORA: niente tendina dei perimetri, ma funzioni di consulenza che aiutino a svolgere gli obblighi DORA ed essere compliant.
- Rivedere la sezione risk perché sia più ordinata e meno complicata; rivedere tutto il sito perché sia ordinato.
- Consigli di sviluppo: conviene sviluppare con Claude Code? Quando iniziare? Cosa manca? Dove tenere i dati? Cosa serve?

## Vincoli tecnici di un Artifact claude.ai
- Script esterni solo da cdnjs.cloudflare.com, cdn.jsdelivr.net/npm, unpkg.com, cdn.tailwindcss.com, code.jquery.com (versione esatta);
  fogli di stile esterni solo da Google Fonts; tutto il resto inline o come file pubblicato accanto.
- Pagina ≤ 16 MB, file ≤ 16 MB; fino a 511 file per versione.
- localStorage per comodità del singolo utente; dati condivisi solo nel db dell'artifact.
- Privato per default; condivisibile con link/permessi claude.ai.
