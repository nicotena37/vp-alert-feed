# Come far crescere «Compliance dyAInamic» – consigli di sviluppo

*Agente Sviluppo web – 5 dicembre 2026. Basato sull'esame del file `index.html` pubblicato (versione del 2/12, 1,1 MB, 8.163 righe), del repository GitHub `nicotena37/vp-alert-feed` e dei listini ufficiali dei servizi consultati oggi.*

---

## Raccomandazione in 5 righe

1. **Finché il sito lo usate solo voi del team e le banche vedono dati normativi pubblici, restate su Artifact**, ma da subito spostate il codice in un repository GitHub **privato** e spezzatelo in più file (strada A): costo 0 €, nessun rischio, ordine e storico delle modifiche.
2. **Il giorno in cui una banca cliente deve vedere o inserire dati suoi (processi, risk assessment, evidenze), l'Artifact non basta più**: oggi tutti quelli che hanno il link possono leggere tutte le collezioni del database, comprese quelle di altre banche.
3. A quel punto passate alla **strada B**: Claude Code + GitHub + Cloudflare Pages (gratis) + Supabase Pro in regione UE (circa 25 $/mese, ≈ 23–24 €) con login per cliente e separazione dei dati per banca. Totale realistico: **25–50 €/mese** oltre all'abbonamento Claude.
4. La **strada C** (framework tipo SvelteKit/Next.js con backend proprio) ha senso solo con 5–10+ banche paganti, un contratto che chieda audit/certificazioni e qualcuno (anche esterno, poche ore al mese) che sappia leggere il codice.
5. **Sequenza consigliata**: subito (dicembre–gennaio) fase 0–1 su Artifact; fase 2 (prova in parallelo su B, 4–6 settimane) appena c'è la prima banca «vera» con dati suoi; nessuna migrazione «big bang».

---

## Cosa c'è oggi (quello che ho visto nel codice)

Spiego in breve, perché i consigli partono da qui.

| Elemento | Cosa ho trovato | Perché conta |
|---|---|---|
| Il file del sito | Un solo `index.html` di 1,1 MB e 8.163 righe; una riga sola (la 7.438) è lunga 23.440 caratteri. Dentro: 10 blocchi di stile (`nuovo-stile`, `caratteri-v3`, `perla-v4`, `esterni-v1`, `pr-valuta`, `pr-grafico`, `studio-v1`…), 4 blocchi di programma, ~490 funzioni. | Più il file cresce, più ogni modifica rischia di rompere qualcos'altro e più token costa a Claude rileggerlo. |
| Funzioni doppie | Circa **20 funzioni hanno lo stesso nome definito due volte** (es. `renderHome` alle righe 2275 e 7573, `prSalva`, `prCarica`, `calc`, `eff`, `fw`…). Anche l'«adattatore» del database è copiato due volte (righe 6828 e 7458). | In JavaScript vince l'ultima definizione, senza avvisi: si corregge la prima e «non succede niente». È il segnale tipico di un file che va diviso. |
| Storico delle versioni | Nella cartella di lavoro ci sono **~75 copie** `index_v55.html … index_v128.html` (da 430 KB a 1,1 MB). | È un versionamento «a mano»: funziona, ma non dice *cosa* è cambiato né *perché*, e si perde se la cartella temporanea viene pulita. |
| Database dell'artifact | Collezioni: `voci`, `bozze`, `ambienti` (le banche), `dati/*`, `config`, `processi`, `ra` (risk assessment) con `ra/{id}/adem`, `versioni`, `registro`, `memoria`, `utenti`, `previsioni`. L'unico controllo è `user.canEdit()`: chi può modificare l'artifact è «editor», gli altri leggono. | **Non esiste un concetto di «banca» nei permessi**: chi apre il link può leggere `processi`, `ra`, `ambienti` di tutti. La «Vista cliente» è solo un'impostazione grafica (salvata nel browser, `vp-modo`), non una barriera. |
| Banche | Gli ambienti banca sono documenti `ambienti/banca-<nome>` aperti con l'indirizzo `#banca-...`. | Basta cambiare il nome nell'indirizzo per vedere l'ambiente di un'altra banca. |
| Dati statici | ~130 file JSON in `dati/` e `data/` letti con `fetch` (legal inventory, indice, tassonomia, processi, testi «a pezzi» `data/t/NN.b64.txt`). | Vanno benissimo per dati normativi pubblici; si spostano facilmente su qualsiasi hosting. |
| Funzioni Claude | `db`, `user`, `downloads`, `sample` (chiedere a Claude dalla pagina), `mcp` (lancia il giro). | `sample` e `mcp` **non esistono fuori da claude.ai**: in una migrazione vanno sostituite (vedi sezione 1). |
| Gestione errori | Tanti `try/catch` (≈170), quasi sempre vuoti o con un messaggio a schermo; nessun registro degli errori. | Se qualcosa si rompe da una banca, voi non lo sapete. |
| Accessibilità | Molti attributi `aria-` (265, bene), ma `<html>` senza lingua (`lang="it"`), 1 sola immagine con testo alternativo. | Piccole correzioni, utili se i clienti sono banche (spesso hanno requisiti di accessibilità). |
| Repository GitHub | `vp-alert-feed` è **pubblico**, ~110 MB su GitHub (biblioteca normativa 311 MB nella copia locale, decisioni ABF 65 MB). 15 workflow (feed RSS feriali alle 06:17, ABF, biblioteca, indicatori, sanzioni, storico…); 2 chiavi segrete (MediaCloud, OpenAlex) correttamente in «secrets». Il codice del sito **non** è nel repository. | Va bene per i dati normativi pubblici; **mai** metterci dati delle banche. Il repository si avvicina al limite consigliato di 1 GB se la biblioteca continua a crescere. |

---

## 1. Restare Artifact o passare a Claude Code? Tre strade a confronto

Prima un chiarimento: **Claude Code non è un'alternativa all'Artifact, è uno strumento**. È Claude che lavora su file e cartelle veri (un «progetto»), li salva in un repository (un archivio con lo storico di ogni modifica, tipo «revisioni» di Word ma per il codice) e può pubblicarli dove volete — anche come Artifact. È già incluso nel piano Claude Pro (20 $/mese, cioè circa l'abbonamento che avete) con limiti di utilizzo ogni 5 ore e settimanali ([support.claude.com](https://support.claude.com/en/articles/8325606-what-is-the-pro-plan.md)). Quindi la vera domanda è: **dove vive il sito e dove vivono i dati**.

### Strada A – Restare Artifact, ma con ordine
- **Cosa si fa**: il codice viene messo in un repository GitHub **privato** (nuovo, separato da `vp-alert-feed` che è pubblico) e diviso in file: `index.html` piccolo + `stile.css` + 10–15 file di programma, uno per pagina (`pagine/alert.js`, `pagine/processi.js`, `pagine/dora.js`, `ra/…`). L'Artifact supporta già più file pubblicati insieme (fino a 511 file per versione). Claude pubblica dal repository.
- **Costo mensile**: 0 € in più (GitHub Free consente repository privati).
- **Difficoltà per te**: bassissima; per te non cambia nulla, cambia come lavora Claude.
- **Cosa si guadagna**: storico vero delle modifiche (si può tornare indietro di una versione in un clic), file più piccoli quindi meno errori e meno token, fine delle funzioni doppie, possibilità di test automatici di base.
- **Rischi/limiti che restano**: nessun login per cliente, nessuna separazione dei dati tra banche, il sito dipende da claude.ai (chi lo consulta deve avere un account claude.ai e il link), niente dominio vostro, niente backup automatici del database dell'artifact, nessun contratto di trattamento dati con le banche.

### Strada B – Claude Code + GitHub + hosting statico + database/login gestiti
- **Cosa si fa**: stesso codice della strada A (quasi tutto si riusa: è HTML/JS senza framework), pubblicato su un hosting per siti statici; il database dell'artifact viene sostituito da un servizio gestito con login e regole per banca.
- **Componenti consigliati**:
  - **Hosting**: **Cloudflare Pages** – gratuito, 500 pubblicazioni al mese, fino a 20.000 file per sito e 25 MB per file ([limiti Cloudflare Pages](https://developers.cloudflare.com/pages/platform/limits/index.md)). Più che sufficiente per i vostri ~130 JSON.
    *Alternative*: **GitHub Pages** – gratis solo con repository pubblico (privato richiede GitHub Pro/Team), sito max 1 GB, 100 GB/mese, e soprattutto **vieta l'uso come hosting di un servizio commerciale (SaaS) e il trattamento di dati sensibili come password** ([limiti GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)) → **sconsigliato** per voi. **Vercel** – Hobby gratis, Pro 20 $/utente/mese, la protezione con password costa 20 $/mese a progetto ([Vercel Hobby/Pro](https://vercel.com/docs/accounts/plans/hobby)); il piano gratuito è pensato per uso personale. **Netlify** – Free 0 $ (300 crediti), Personal 9 $, Pro 20 $/mese con banda a consumo ([Netlify pricing](https://netlify.com/pricing.md)).
  - **Database + login**: **Supabase** (database PostgreSQL, cioè un database «classico» a tabelle, con login e regole per riga). Free 0 $: 500 MB, 50.000 utenti/mese, **ma niente backup e progetto sospeso dopo 1 settimana di inattività**. **Pro da 25 $/mese**: 8 GB, 100.000 utenti, backup giornalieri conservati 7 giorni, mai sospeso; il ripristino «a un minuto preciso» costa 100 $/mese in più; la certificazione SOC 2 arriva solo col piano Team a 599 $/mese ([Supabase pricing](https://supabase.com/pricing.md)). Ha regioni UE (Francoforte, Irlanda, Parigi, Stoccolma) ([regioni Supabase](https://supabase.com/regions)) e un accordo di trattamento dati GDPR scaricabile ([DPA Supabase](https://supabase.com/legal/customer-resources/data-processing-addendum)).
    *Alternativa*: **Firebase** (Google) – il database dell'artifact è quasi identico a Firestore (stesse parole: `collection`, `doc`, `onSnapshot`), quindi il codice cambierebbe pochissimo. Gratis: 1 GB, 50.000 letture e 20.000 scritture al giorno, 50.000 utenti/mese; oltre si paga a consumo (Blaze) ([Firebase pricing](https://firebase.google.com/pricing.md.txt)). Svantaggio: costi a consumo meno prevedibili, regole di sicurezza più facili da sbagliare per chi non è sviluppatore, dati più «sparsi» (non a tabelle) e quindi meno adatti a report e controlli.
  - **Protezione extra opzionale**: **Cloudflare Zero Trust/Access** – gratis fino a 50 utenti, poi 7 $/utente/mese ([Cloudflare Zero Trust](https://www.cloudflare.com/plans/sase-zero-trust.md)): mette un «cancello» con login davanti all'area team o all'intero sito prima ancora che si carichi.
- **Cosa va sostituito rispetto all'Artifact**: `window.claude.use("db")` → Supabase (lavoro principale); `user` → login Supabase; `downloads` → download normale del browser (banale); `sample` (Claude dalla pagina) → chiamata all'API di Anthropic tramite una piccola funzione lato server (Supabase Edge Functions o Cloudflare Workers), **a pagamento a consumo** (pochi euro/mese con uso moderato, ma va messo un tetto di spesa); `mcp` (lanciare il giro) → un pulsante che avvia un workflow GitHub Actions o un'attività programmata.
- **Costo mensile**: 0 € in prova; **circa 25–50 €/mese** in produzione (Supabase Pro ≈ 23–24 € + eventuale dominio ≈ 1 €/mese + API Anthropic per le funzioni «chiedi a Claude» 5–20 € con tetto).
- **Difficoltà per te**: media-bassa. Devi creare gli account (con carta), approvare le scelte, provare il sito. Claude Code fa il codice. Serve imparare 4–5 gesti: guardare se una pubblicazione è andata bene, approvare una «pull request» (proposta di modifica), ripristinare una versione.
- **Cosa si guadagna**: login per banca e **separazione vera dei dati** (regole nel database: «la banca X vede solo le righe della banca X»), dominio vostro (es. `app.compliancedyainamic.it`), backup giornalieri, ambiente di prova separato, indipendenza da claude.ai per chi consulta, base per un contratto con le banche.
- **Rischi**: se le regole del database sono scritte male, i dati di una banca possono finire a un'altra (va verificato con test automatici e una revisione esterna); un servizio in più da pagare e tenere aggiornato; vincolo al fornitore (attenuato: Supabase è PostgreSQL standard, esportabile).

### Strada C – Applicazione strutturata con framework e backend
- **Cosa si fa**: riscrittura con un framework (SvelteKit, Next.js o Astro: «impalcature» che organizzano pagine, componenti e codice server), TypeScript (JavaScript con controlli automatici sui tipi di dato), backend proprio (su Supabase/Vercel/Cloudflare Workers o un server), registro degli accessi, ruoli (amministratore, compliance officer banca, lettore), eventualmente accesso aziendale tramite le credenziali della banca (SSO).
- **Costo mensile**: 50–150 €/mese di servizi (es. Vercel Pro 20 $/utente + Supabase Pro 25 $ + ripristino puntuale 100 $ se richiesto + strumenti di monitoraggio); se servono certificazioni (SOC 2 del fornitore) si sale molto (Supabase Team 599 $/mese). Più **ore di uno sviluppatore** per revisione: indicativamente 300–1.000 €/mese se lo si coinvolge con continuità (stima, non listino).
- **Difficoltà per te**: alta. Claude Code sa scriverla, ma una persona non tecnica non riesce più a capire se una modifica è sicura.
- **Cosa si guadagna**: pagine più veloci (si carica solo ciò che serve), codice più robusto, possibilità di superare una due diligence IT di una banca (questionari fornitori, requisiti DORA sulle terze parti ICT…).
- **Rischi**: riscrittura lunga (2–4 mesi) durante la quale il sito attuale resta fermo o va mantenuto in doppio; costi fissi più alti; dipendenza da competenze che oggi non avete.

### Tabella di confronto

| | **A – Artifact ordinato** | **B – Claude Code + Cloudflare Pages + Supabase** | **C – Framework + backend** |
|---|---|---|---|
| Costo servizi/mese | 0 € | 0 € in prova; 25–50 € in produzione | 50–150 € (+ eventuali 300–1.000 € di sviluppatore) |
| Difficoltà per te | Bassissima | Media-bassa | Alta |
| Tempo per arrivarci | 1–2 settimane | 4–6 settimane in parallelo | 2–4 mesi |
| Login per cliente | No (solo account claude.ai) | Sì | Sì, con ruoli e SSO |
| Separazione dati tra banche | **No** | Sì (regole per riga nel database) | Sì, più controllabile |
| Storico del codice | Sì (GitHub privato) | Sì | Sì |
| Backup dati | Manuali (esportazione) | Giornalieri, 7 giorni | Giornalieri + ripristino puntuale |
| Ambiente di prova | Un secondo artifact | Sì, automatico per ogni proposta di modifica | Sì |
| «Chiedi a Claude» dalla pagina | Incluso, gratis | Da rifare via API, a consumo | Da rifare via API, a consumo |
| Dominio proprio | No | Sì | Sì |
| Adatto a dati riservati delle banche | No | Sì, con DPA e test | Sì |
| Riuso del codice attuale | 100 % | 80–90 % | 20–40 % |

---

## 2. Quando iniziare e con quale sequenza

### Segnali concreti (basta **uno** dei primi tre per passare alla strada B)
1. **Una banca deve inserire o vedere dati suoi** (i suoi processi, il suo risk assessment, le sue evidenze di controllo, nomi di persone): oggi le collezioni `processi`, `ra`, `ambienti` sono leggibili da chiunque abbia il link. → **migrazione necessaria prima di consegnare l'accesso**.
2. **Serve un login per cliente** o un contratto/offerta commerciale con la banca (accordo di trattamento dati, questionario fornitore ICT, clausole DORA sui fornitori terzi).
3. **Più di 2–3 banche** o più di ~20 persone che consultano.
4. Il file principale supera **~1,5 MB** o Claude inizia a rompere funzioni in una pagina mentre ne modifica un'altra (succede già: funzioni doppie).
5. Un documento del database supera il limite di 256 KB (succede già: le sanzioni sono spezzate in più documenti, vedi commento alla riga ~1950).
6. Volete che il sito sia raggiungibile da chi non ha un account claude.ai, o con un vostro dominio.

**Fase 0 e 1 (strada A) vanno fatte subito, indipendentemente dai segnali**: costano zero e rendono più sicura qualsiasi scelta futura.

### Piano a fasi (settimane indicative)

| Fase | Quando | Cosa | Chi |
|---|---|---|---|
| **0 – Messa in sicurezza** | Sett. 1 (dicembre) | Repository GitHub **privato** `compliance-dyainamic-sito`; dentro l'attuale `index.html` e i JSON (prima versione = quella pubblicata). Esportazione completa del database dell'artifact in JSON (backup zero) e salvataggio sul PC + OneDrive. Eliminare le 75 copie `index_vNN.html` dopo averle sostituite con lo storico Git. | Claude Code; tu crei il repository e approvi |
| **1 – Ordine (strada A)** | Sett. 2–4 | Divisione del file in moduli (stile, una cartella per pagina, risk assessment separato); eliminazione delle ~20 funzioni doppie; un solo «adattatore dati» (oggi copiato due volte) che parla con il database — **è il punto chiave**: dopo, cambiare database significa riscrivere solo quel file. Test automatici di base (la pagina si apre, ogni voce di menu si apre senza errori) eseguiti da GitHub Actions a ogni modifica. Si combina bene con il nuovo design e il menu orizzontale richiesti. | Claude Code |
| **2 – Prova in parallelo (strada B)** | Quando arriva il primo segnale; 4–6 settimane | Account Cloudflare + Supabase (regione Francoforte). Tabelle: `banche`, `utenti_banca`, `processi`, `risk_assessment`, `evidenze`, con regola «ogni riga ha `banca_id`; si vede solo la propria banca». Copia del sito pubblicata su `prova.…` con dati finti. Test automatici di separazione: «l'utente della banca A prova a leggere la banca B → deve fallire». | Claude Code; tu crei gli account e fai le prove |
| **3 – Banca pilota** | +2–4 settimane | Una banca amica con 2–3 utenti; accordo di trattamento dati firmato; informativa privacy; il team continua a usare l'Artifact per la redazione. | Tu (rapporto e contratti), Claude Code (correzioni) |
| **4 – Passaggio** | +2 settimane | Tutte le banche sul nuovo sito; l'Artifact resta come «redazione interna» o viene ritirato; backup e monitoraggio attivi. | Entrambi |
| **5 – Strada C (solo se serve)** | Tra 6–12 mesi | Valutare framework e backend solo se ci sono 5–10+ banche, richieste di audit o problemi di velocità. | Con uno sviluppatore esterno |

---

## 3. Cosa manca oggi

In ordine di importanza:

1. **Login per cliente e separazione dei dati tra banche** (il buco più serio). La «Vista cliente» è grafica; i permessi sono solo «editor/lettore» di claude.ai.
2. **Versionamento del codice del sito**: oggi copie numerate in una cartella temporanea che può essere cancellata. Il codice del sito non è su GitHub.
3. **Backup del database dell'artifact**: nessuna esportazione periodica. Se una scrittura sbagliata cancella `voci` o `processi`, non c'è ritorno (salvo la collezione `versioni` che copre solo i processi).
4. **Ambiente di prova separato**: ogni modifica va diretta sul sito che vedono tutti (134 versioni pubblicate).
5. **Test automatici**: nessuno. Con 490 funzioni e 20 doppie, un errore in una pagina può passare inosservato.
6. **Registro errori e accessi** (log): non sapete se una banca vede una pagina rotta, né chi ha consultato cosa (utile anche per dimostrare la conformità).
7. **Prestazioni**: il file da 1,1 MB si scarica intero all'apertura, con 10 blocchi di stile sovrapposti e 8 famiglie di caratteri. Su PC aziendali delle banche (spesso lenti o con filtri) l'avvio può essere pesante. Dividendo il file si caricano solo le pagine aperte.
8. **Fogli di stile stratificati**: 10 strati che si sovrascrivono (`nuovo-stile` → `caratteri-v3` → `perla-v4` → `studio-v1`…): ogni ritocco grafico rischia effetti collaterali. Il nuovo design (sfondo nero) è l'occasione per ripartire da uno stile unico.
9. **Accessibilità**: manca `lang="it"`, quasi nessun testo alternativo; da verificare contrasto colori (specie col nuovo tema scuro) e uso da tastiera.
10. **Documentazione**: non c'è una mappa di «quale pagina legge quali dati e da dove» né un manuale per le banche. Il README del repository descrive solo i feed RSS.
11. **Fonte di verità unica per i dati** (vedi sezione 4): oggi lo stesso dato può stare in Excel, in un JSON, nel database e su GitHub.
12. **Repository pubblico**: va bene per i dati normativi, ma bisogna essere certi che non contenga nulla di riservato (nomi di clienti, note interne). Da controllare una volta; la cartella `risk_assessment/` (16 MB) merita uno sguardo.

---

## 4. Dove tenere i dati

### Principio: dividere i dati in tre famiglie

| Famiglia | Esempi | Riservatezza | Dove deve stare (fonte di verità) |
|---|---|---|---|
| **1. Dati normativi pubblici** | Feed RSS, testi EUR-Lex/Gazzette, decisioni ABF, biblioteca, legal inventory, sanzioni pubbliche, indicatori | Pubblici | **Repository GitHub `vp-alert-feed`** (già c'è). Le automazioni (GitHub Actions) li producono, il sito li pubblica come JSON. |
| **2. Lavoro redazionale del team** | Alert in bozza e approvati, valutazioni di utilità, tassonomia, scadenzario, schede | Interni, non personali | **Un solo database** (oggi db dell'artifact; domani Supabase). L'Excel diventa un **export**, non la fonte. |
| **3. Dati dei clienti banca** | Processi della banca, risk assessment, evidenze, nomi e ruoli delle persone, utenti | **Riservati, in parte dati personali (GDPR)** | **Solo nel database con login e separazione per banca, in UE** (Supabase Francoforte), mai su GitHub, mai nel PC in file sparsi, mai nei JSON pubblicati. |

### Il ruolo di ciascun «contenitore» di oggi
- **Excel sul PC** (`VP Alert automatico.xlsx`, `FILTRO LAVORO`): oggi è il cuore del giro. Va bene come **strumento di lavoro** per il filtro iniziale, ma dopo l'approvazione il dato deve finire nel database e da lì si generano Excel di esportazione. Così si evita che una correzione fatta sul sito non torni nell'Excel (e viceversa).
- **Script Python sul PC (`_automazione/`)**: da spostare gradualmente nel repository (quelli che non usano il browser), così girano su GitHub anche a PC spento e hanno uno storico.
- **JSON pubblicati con l'artifact**: diventano un **prodotto** generato automaticamente dal repository o dal database, mai modificato a mano.
- **Database dell'artifact**: va bene per la famiglia 2 finché siete solo voi. Non per la famiglia 3.
- **Repository GitHub pubblico**: solo famiglia 1. Creare un secondo repository **privato** per il codice del sito.

### Schema semplice

```
Fonti pubbliche (Gazzette, EUR-Lex, enti, ABF)
        │  GitHub Actions (già attive)
        ▼
Repository vp-alert-feed (pubblico) ──► JSON normativi ──┐
                                                         │
Giro VP Alert (PC + Claude) ──► bozze ──► DATABASE ◄─────┤ (alert approvati,
                                          (unico)        │  tassonomia, scadenze)
                                             │           │
                     Banche (login) ◄── SITO ┘◄──────────┘
                     vedono solo la propria banca
                                             │
                          export Excel / backup notturno
```

### Privacy / GDPR – punti pratici
- Con dati delle banche voi siete **responsabili del trattamento per conto della banca** (art. 28 GDPR): serve un accordo di trattamento con ogni banca e uno (già pronto, da accettare) con ogni fornitore: Supabase ([DPA](https://supabase.com/legal/customer-resources/data-processing-addendum)), Cloudflare, Anthropic se i dati passano per le funzioni «chiedi a Claude».
- Regione UE (Francoforte) per il database; conservare l'elenco dei fornitori (sub-responsabili).
- **Minimizzazione**: nei processi e nei risk assessment usare ruoli («Responsabile AML») invece di nomi quando possibile.
- Non inviare dati delle banche a Claude dalla pagina senza averlo previsto nel contratto con la banca.
- Per le banche, voi diventate un **fornitore ICT** ai sensi di DORA: è probabile che vi chiedano dove stanno i dati, i backup, il piano di continuità e come uscire dal servizio. La strada B permette di rispondere; l'Artifact no.

### Backup
- **Subito**: esportazione settimanale del database dell'artifact in JSON (Claude lo può fare con lo strumento dati dell'artifact) salvata nel repository privato o su OneDrive.
- **Con Supabase Pro**: backup giornalieri automatici (7 giorni) + un'esportazione notturna extra fatta da GitHub Actions in un archivio separato (regola «3-2-1»: tre copie, due posti diversi, una fuori dal fornitore principale).
- Una **prova di ripristino** ogni trimestre (un backup mai provato non è un backup).

---

## 5. Cosa serve in concreto

### Account
| Account | Costo | Quando |
|---|---|---|
| Claude Pro (già avete) – include Claude Code | ≈ 20 $/mese | Già |
| GitHub (già avete) – repository privato per il sito | 0 € | Fase 0 |
| Cloudflare (Pages + eventualmente Zero Trust per ≤ 50 utenti) | 0 € | Fase 2 |
| Supabase – Free per la prova, **Pro** in produzione (regione UE) | 0 → 25 $/mese | Fase 2 → 3 |
| Dominio (es. `.it`) | ≈ 10–15 €/anno | Fase 3 |
| Console API Anthropic (solo se volete «chiedi a Claude» nel nuovo sito) con tetto di spesa | 5–20 €/mese | Fase 3 |
| Facoltativo: revisione di sicurezza da uno sviluppatore esterno (una tantum, prima della banca pilota) | indicativamente 500–1.500 € una tantum (stima) | Fase 3 |

**Budget totale a regime (strada B)**: circa **25–50 €/mese** oltre a Claude, più una revisione esterna una tantum consigliata.

### Strumenti sul PC
- Per usare Claude Code: o la sessione cloud (come questa, nessuna installazione) o l'app desktop. Facoltativo: **GitHub Desktop** per vedere lo storico in modo grafico.

### Competenze minime da acquisire (2–3 ore in tutto, Claude può farti da tutor)
- Cos'è un repository, un commit (salvataggio con descrizione), una pull request (proposta di modifica da approvare).
- Come leggere il risultato «verde/rosso» dei test automatici prima di approvare.
- Come tornare a una versione precedente del sito.
- Come aggiungere/togliere un utente di una banca e verificare cosa vede.

### Chi fa cosa

| Claude Code può fare da solo | Deve fare l'utente |
|---|---|
| Dividere e riordinare il codice, eliminare i doppioni | Creare gli account e inserire la carta di pagamento |
| Scrivere i test automatici e i workflow GitHub Actions | Decidere i ruoli (chi vede cosa) e quali dati delle banche entrano nel sito |
| Creare tabelle e regole di separazione in Supabase (con le chiavi che gli dai) | Custodire password e chiavi segrete; attivare la verifica in due passaggi su GitHub, Cloudflare, Supabase |
| Migrare i dati dal database dell'artifact al nuovo database | Firmare gli accordi di trattamento dati con banche e fornitori; informativa privacy |
| Pubblicare su Cloudflare Pages, configurare il dominio (con il tuo consenso) | Provare il sito «come una banca» prima di ogni rilascio importante |
| Preparare backup automatici, export Excel, documentazione e manuale banca | Approvare le modifiche (pull request) e decidere quando andare in produzione |
| Spiegare ogni passo in italiano semplice | Coinvolgere uno sviluppatore esterno per una revisione di sicurezza prima di dare accesso ai dati reali |

---

## Fonti web consultate (5 dicembre 2026)

- Claude Pro e Claude Code: https://support.claude.com/en/articles/8325606-what-is-the-pro-plan.md
- Supabase prezzi e limiti: https://supabase.com/pricing.md
- Supabase regioni: https://supabase.com/regions
- Supabase accordo trattamento dati (DPA): https://supabase.com/legal/customer-resources/data-processing-addendum
- Cloudflare Pages limiti: https://developers.cloudflare.com/pages/platform/limits/index.md
- Cloudflare Zero Trust piani: https://www.cloudflare.com/plans/sase-zero-trust.md
- Vercel Hobby e Pro: https://vercel.com/docs/accounts/plans/hobby
- Netlify prezzi: https://netlify.com/pricing.md
- GitHub Pages limiti e usi vietati: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- Firebase prezzi: https://firebase.google.com/pricing.md.txt

**Note sui dati**: i prezzi sono in dollari USA, IVA esclusa; le conversioni in euro sono indicative. Alcune pagine lette erano copie memorizzate tra fine ottobre e inizio dicembre 2026 (GitHub Pages: 27/10/2026). Per Cloudflare Zero Trust la pagina non nomina esplicitamente «Access» nel piano gratuito: da confermare prima di contarci. Le stime su costi di sviluppatori esterni e API Anthropic sono mie valutazioni, non listini.
