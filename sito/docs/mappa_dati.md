# Mappa dei dati del sito – quale pagina legge/scrive cosa, e da dove

Per chi sviluppa il sito «Compliance dyAInamic» (Nicola e gli agenti Claude). Stato del codice al 07/12/2026.
I numeri di riga sono **indicativi** (`app.js ~N` = riga circa N di `sito/app.js`; `ra.js ~N` = di `sito/ra.js`):
cambiano a ogni modifica, quindi cercate sempre il nome della funzione.

> Attenzione: `docs/CONTESTO.md` descrive ancora il sito come un solo `index.html` da 1,1 MB con altri numeri di riga.
> Oggi il codice è diviso in `index.html` (scheletro), `app.js` (tutte le pagine), `ra.js` (risk assessment), `app.css`.

## 1. Le tre fonti di dati, in breve

| Fonte | Come si legge | Chi può scrivere | Esempi |
|---|---|---|---|
| **File pubblicati** accanto alla pagina (`dati/`, `data/`, `fonts/`) | `fetch("dati/…")` | Nessuno dal sito: li carica Claude quando ripubblica l'artifact | `dati/legal_*.json`, `data/indice.json` |
| **Database dell'artifact** (`window.claude.use("db")`) | `S.db.doc(...)`, `S.db.collection(...)` (in `ra.js` tramite `kv`) | Regole: tutti leggono, scrive **solo l'admin**; `data/users/{self}` lo scrive il singolo utente | `voci`, `bozze`, `dati/sanzioni` |
| **localStorage** del browser | `localStorage` / helper `ls` | Solo quel browser, solo comodità | `vp-modo`, `vp-letti` |

Altre capability usate: `user` (chi guarda, `canEdit()` = admin), `sample` (chiedere a Claude), `downloads` (file da
scaricare), `tts` (voce della Radio), `mcp` (avvio del giro con `fire_trigger`). Librerie esterne in `index.html`:
XLSX 0.18.5 (import Excel), pdf.js 3.11.174 (PDF), three 0.160.0 (grafico 3D).

## 2. Avvio e caricatori condivisi (`app.js`)

| Funzione | Riga | Cosa fa |
|---|---|---|
| `boot()` | ~135 | Apre `db` e `user` (3 tentativi), imposta `S.isEditor` e `S.uid`, poi `route()` e `subscribe()` |
| `subscribe()` | ~156 | **Caricatore centrale**: ascolta in tempo reale (`onSnapshot`) le collezioni e i documenti elencati sotto e li mette in `S.voci`, `S.bozze`, `S.ambienti`, `S.dati[k]`, `S.previsioniTeam`, `S.letti` |
| lista `dati/<k>` in `subscribe` | ~165 | `notiziario, novita, attivita, esterni, kpi_interni, ra_prova, scadenze, iter, framework, notizie, sanzioni, policy, statistiche, schede, attualita, quadro, indice_1…indice_4` → `S.dati[k]` (se manca: `{vuoto:true}`) |
| ripiego su file | ~166 | Se nel db mancano `dati/ra_prova`, `dati/esterni`, `dati/attivita` → legge `dati/<k>.json` |
| `datoFresco(k)` | ~320 | Solo per `attualita`: confronta db e `dati/attualita.json`, tiene il più recente (campo `aggiornato`) |
| `uniscSanzioni(d)` | ~155 | `dati/sanzioni` ha il campo `parti` (es. `["sanzioni_2"]`): legge anche quei documenti e unisce le `righe` (limite 256 KB per documento) |
| `caricaSchede()` | ~322 | Legge una volta `dati/utilita45.json` → `S.schede` (schede utilità delle voci) |
| `giroSub()` | ~342 | Ascolta `config/giro` (solo quando si apre l'alert in modalità team) |
| `doraCarica()` | ~549 | Legge `dati/legal_dora.json` (una volta) → `DORA_D` |
| `prCarica()` | ~5084 | Processi: ascolta `processi`, poi `prMemCarica()` (`memoria`) e `prUtentiCarica()` (`utenti`) |
| `prLIIndice()` / `prLILib()` | ~3740 | Legal inventory: `dati/legal_indice.json`, poi `dati/<file>` per ambito (cache in `PR_LI`) |
| `qlAggiorna()` | ~1576 | Ricarica a mano esterni, ra_prova (file) e 7 documenti `dati/*` (db), poi scrive `config/aggiornamento` |
| `ra.js init()` | ra.js ~236 | `data/indice.json`, `data/tax.json`, `data/proc.json` (obbligatori), `data/per.json`, `data/macro.json`; `ra_cfg/pesi`, `ra_cfg/presidi`; ascolta `ra` |
| `ra.js kv` | ra.js ~19 | Archivio del RA: usa il db; **se il db non c'è** salva in localStorage (`kv:<percorso>`, `ix:<collezione>`) |

Cache in memoria: `S.dati` (documenti), `S.schede`, `DORA_D`, `PR_LI` (legal inventory), `PR.mem`, `SHARDS` (testi in `ra.js`),
`RE_CACHE`. Nessuna cache su disco oltre a localStorage.

## 3. Rotte (hash) e menu

`route()` (~176) legge `location.hash`; `render()` (~254) chiama la funzione della pagina; `renderPagina(k)` (~532) smista le
pagine di `PAGINE` (~488) e `ALTRE` (~491). Menu laterale: `GRUPPI` (~3061) disegnato da `pageNav()` (~516).

| Hash | Voce di menu (gruppo) | Funzione principale | Chi la vede |
|---|---|---|---|
| (vuoto) / `#home` | Home | `renderHome` ~3136 | tutti |
| `#alert`, `#team-attesa/approvate/archivio/scartate/riepilogo` | Regulatory alert (1 · Monitoring) | `renderAlert` ~997 → `renderTeam` ~2460 (team) o `renderBank` ~2386 (cliente); `renderRiepilogo` ~2526 | tutti; team solo admin |
| `#iter` | Regulatory pipeline (1) | `pgIter` ~1043 | tutti |
| `#framework` | Framework e tematiche (2 · Analysis) | `pgFramework` ~2032 | tutti |
| `#statistiche` | Analytics e forecast (2) | `pgStatistiche` ~1495 | tutti |
| `#sanzioni` | Enforcement (3 · Risk assessment) | `pgSanzioni` ~2307 | tutti |
| `#processi` | Process mapping (3) | `pgProcessi` ~3614 | tutti |
| `#ra`, `#ra-norma-…`, `#ra-ambito-…` | Risk assessment (3, bottone `data-raapri`) | `renderRA` ra.js ~723 → `raAvvia` ra.js ~5 | tutti |
| `#policy` | Policy management (4 · Remediation) | `pgPolicy` ~2333 | tutti |
| `#strumenti`, `#team-strumenti` | Tools (Back office) | `renderStrumenti` ~2693 | solo admin |
| `#qualita` | Data quality (Back office) | `renderQualita` ~1593 | solo admin |
| `#dora`, `#dora-<strumento>` | DORA (in fondo al menu, `doraNavHTML`) | `renderDora` ~632 | tutti |
| `#guida` | nessuna (da link) | `pgGuida` ~3064 | tutti |
| `#notizie` | nessuna (da link) | `pgNotizie` ~2236 | tutti |
| `#scadenzario` | nessuna (da link) | `pgScadenzario` ~2354 | tutti |
| `#banca-<id>` | nessuna (link per la banca) | `renderBank` ~2386 | tutti |
| altro | – | `renderPicker` ~2368 (scelta ambiente) | – |

## 4. Pagina per pagina

Legenda scrittura: **A** = solo admin (regole del db); **U** = il singolo utente nel suo spazio `data/users/{uid}`.

### Home – `renderHome` ~3136
- **db letti**: `voci`, `bozze` (team), `dati/iter`, `dati/framework`, `dati/sanzioni`(+`sanzioni_2`), `dati/policy`; in `homeDash` ~404:
  `dati/ra_prova`, `dati/esterni`, `dati/attivita`, `dati/scadenze`, `dati/sanzioni`; `homeCal` ~456 / `homeTimeline` ~470: `dati/attivita`;
  `radioBar`: `dati/notiziario`; `homeTicker`: `voci`; badge qualità: `qlRighe` (vedi Qualità).
- **file**: `dati/utilita45.json` (tramite `caricaSchede`, per il peso delle voci).
- **scrive**: niente. **Capability**: `tts` (Radio, ~4286). **localStorage**: `vp-modo`.

### Regulatory alert – team (`renderTeam` ~2460) e cliente (`renderBank` ~2386)
- **db letti**: `bozze` (solo admin), `voci`, `ambienti`, `config/giro` (barra «Avvia alert», `giroBar` ~343), `config/tassonomia`,
  `data/users/{uid}/stato` (voci lette), `dati/notiziario` (Radio nel riepilogo settimanale).
- **file**: `dati/utilita45.json` (utilità 1-100 delle voci).
- **scrive**: `bozze/<id>` (`salvaBozza` ~2579, `approva` ~2580, `ritira` ~2587) **A**; `voci/<id>` (set in `approva`, delete in
  `ritira`) **A**; `config/giro` (`avviaGiro` ~359, stato «richiesto») **A**; `data/users/{uid}/stato` (`flushLetti` ~201) **U**.
- **Capability**: `mcp` → `fire_trigger` sull'attività programmata `GIRO_TRIG` (~324); `tts`.
- **localStorage**: `vp-letti` (copia locale delle voci lette), `vp_funz` (filtro per funzione), `vp_filtri_chiusi`, `vp-modo`.

### Regulatory pipeline – `pgIter` ~1043
- **db letti**: `dati/iter`, `dati/scadenze` (`listaScadenze` ~1061, `scadenzeTop` ~1068), `dati/notizie` (`iterDettaglio` ~1107). Scrive: niente.

### Framework e tematiche – `pgFramework` ~2032
- **db letti**: `dati/ra_prova` (rischio per ambito), `dati/kpi_interni`, `dati/attualita`, `dati/iter`, `dati/framework` (`fwRiga`),
  `dati/policy` (`policyBanca`), `dati/statistiche` (`funzioniDi`), `dati/quadro` (`QD`), `dati/schede`, `dati/notizie`,
  `previsioni` (tramite `calcolaStat2` ~1218 → `tuttePrevisioni`), `voci`.
- **scrive**: `dati/kpi_interni` (import Excel dei KPI interni, `fwCarica` ~2172) **A**.
- **Capability**: `sample` (`fwAi` ~2183, analisi con Claude), `downloads` (`fwModello` ~2161, modello Excel).
- **localStorage**: `vp_fw3d_pesi`, `vp_fw3d_aperti` (grafico 3D, `fw3dMonta` ~5504).

### Analytics e forecast – `pgStatistiche` ~1495
- **db letti**: `dati/esterni` (`esD` ~1332; se manca → file `dati/esterni.json`), `dati/ra_prova`, `dati/statistiche`, `dati/attualita`,
  `dati/novita`, `dati/iter`, `dati/sanzioni`, `dati/indice_1…4` (`indiceStorico` ~1779). Scrive: niente.

### Enforcement – `pgSanzioni` ~2307
- **db letti**: `dati/sanzioni` + documenti in `parti` (`sanzioni_2`), incluso il blocco `controlli` (`szControlli` ~2256). Scrive: niente.

### Process mapping – `pgProcessi` ~3614 (blocco ~3174-5497)
- **db letti**: `processi` (ascolto), `memoria`, `utenti`, `versioni` (`prVersioniLista` ~5293), `registro` (~5294), `ra` e
  `ra/<id>/adem` (storico dei risk assessment, `prRaCarica` ~5465), `dati/ra_prova` (`prPrompt` ~3551).
- **file**: `dati/legal_indice.json` + `dati/legal_<sigla>.json` (legal inventory per ambito), `dati/processo_adeguata_verifica.json`
  (nuovo processo d'esempio, `prNuovoVuoto` ~3582), `dati/Esempio_risultati_controlli_AV.csv` (solo link di download).
- **scrive**: `processi/<id>` (`prScrivi` ~5043, con fusione a tre vie) **A**; `registro/<id>--<ora>` (~5076) **A**; `versioni/<id>--<data>`
  (~5081) **A**; `memoria/<ambito>` (~5105, e ~4839 conversione scala) **A**; `utenti/<uid>` (profilo, ~5158) **A**;
  `lock/proc-<id>`, `lock/mem-<ambito>` (lucchetti brevi `acquire`, ~5038) **A**.
- **Capability**: `sample` (`prGeneraIA` ~3565), `downloads` (`prEsporta` ~5306), `user` (~4967). **localStorage**: `vp_pr_auto`, `vp_acc2`.

### Risk assessment – `renderRA` (ra.js ~723), modulo in Shadow DOM
- **file**: `data/indice.json`, `data/tax.json`, `data/proc.json`, `data/per.json`, `data/macro.json` (init); `data/t/NN.b64.txt`
  (testi delle norme compressi, `shard` ra.js ~168); `data/adem_ramweuq26q.json` (adempimenti puntuali, o `richiesta.filePuntuali`) e
  `data/adem_ramwf8f1hm.json` (o `richiesta.file`) per «Scomponi/Torna su» (ra.js ~509-525); **`richiesta.file`** scelto da Claude
  (es. `data/prescrizioni_<perimetro>.json`, `data/obblighi_…`, `data/pilastri_…`) per importare gli adempimenti (`importaAdem` ra.js ~430).
- **db letti/scritti** (tramite `kv`): `ra/<id>` (testata, richiesta a Claude, stato), `ra/<id>/adem/<id>` (adempimenti e valutazioni),
  `ra/<id>/pdf/<id>-<n>` (PDF caricati divisi), `ra_cfg/pesi`, `ra_cfg/presidi`. Nessun controllo admin nel codice: con le regole attuali
  scrive solo l'admin. Collegamenti con Processi: `window.__raMem` (scrive `memoria/<ambito>` **A**), `window.__raChip` (legge `memoria`).
- **Flusso con Claude**: il sito scrive `ra/<id>.richiesta` con `stato:"inviata"` (ra.js ~392); Claude (skill elabora-risk-assessment)
  risponde con `stato:"pronta"` e `file`; il sito controlla ogni 4 s (`avviaPoll`) e importa.
- **Capability**: `sample` (scelta delle parti, parere). **localStorage**: `kv:*`, `ix:*` solo se il db non c'è.

### Policy management – `pgPolicy` ~2333
- **db letti**: `dati/policy` (`righe`, `modifiche`). Scrive: niente.

### Tools – `renderStrumenti` ~2693 (solo admin)
- **db letti**: `config/tassonomia`, `bozze`, `voci`.
- **scrive**: `bozze/<id>` (import Excel settimanale `caricaImport` ~2795; nuova voce `aggiungiNuova` ~2859) **A**; `config/tassonomia`
  (`importTassonomia` ~2805) **A**.
- **Capability**: `sample` (`preparaVoce` ~2827), `downloads` (`esporta` ~2866).

### Data quality – `renderQualita` ~1593 (solo admin)
- **db letti**: `voci`, `config/aggiornamento`, `dati/novita, sanzioni, iter, scadenze, attualita, statistiche, quadro, ra_prova, kpi_interni,
  esterni, indice_1…4` (`qlRighe` ~1530); file `dati/legal_indice.json` (riepilogo decisioni ABF).
- **scrive**: `config/aggiornamento` (richiesta di aggiornamento per Claude, `qlAggiorna`) **A**.
- **localStorage**: `vp-errori` (ultimi 30 errori JavaScript, letti e cancellati qui).

### DORA – `renderDora` ~632
- **file**: `dati/legal_dora.json`. **db**: legge e scrive `data/users/{uid}/dora` (`dxLoad` ~596, `dxSave` ~603) **U**.
- **Capability**: `sample` (`dxChiedi` ~913), `downloads` (`dxScarica` ~934). **localStorage**: `vp_dora_st` (stato), `vp_dora_per` (perimetro).

### Guida – `pgGuida` ~3064 · Notizie – `pgNotizie` ~2236 · Scadenzario – `pgScadenzario` ~2354
- Guida: legge `dati/policy, iter, framework, sanzioni, statistiche`, `voci`.
- Notizie: legge `dati/notizie`.
- Scadenzario: `scadenze()` ~2347 legge `dati/iter`, `dati/framework` e il campo «Scadenza di legge» di `voci`.
  **Non** legge `dati/scadenze` (lo usano invece Home e Iter).

### Ambiente banca `#banca-<id>` – `renderBank` ~2386 e `renderPicker` ~2368
- Legge `ambienti`, `voci`, `data/users/{uid}/stato`; scrive `data/users/{uid}/stato` **U**; localStorage `vp-letti`.

## 5. Dati → pagine (indice inverso)

### 5.1 File pubblicati

| File | Usato da | Prodotto da |
|---|---|---|
| `dati/legal_indice.json` | Processi, Qualità (ABF) | `adempimenti_ambiti.py` → `biblioteca/adempimenti_ambiti/` (a mano/Claude, nessun workflow); copiato in `sito/dati/` alla pubblicazione |
| `dati/legal_<sigla>.json` (29 file) | Processi (per ambito) | `adempimenti_ambiti.py` + `adempimenti_*_analitica.py`; `legal_dora` anche `genera_dora.py` (non più richiamato dal 30/11) |
| `dati/legal_dora.json` | DORA, Processi | come sopra (DORA analitica) |
| `dati/utilita45.json` | Home, Alert (utilità e peso delle voci) | giro VP Alert (schede utilità della settimana 45); nessuno script nel repository |
| `dati/attualita.json` | Framework, Statistiche, Qualità (con `datoFresco`) | `previsioni/costruisci_attualita.py` (da `archivio/` scritto dal workflow `indicatori.yml`) |
| `dati/esterni.json`, `dati/ra_prova.json`, `dati/attivita.json` | ripiego se manca il documento db omonimo (Home, Statistiche, Framework, Qualità) | preparati da Claude; nessuno script nel repository |
| `dati/processo_adeguata_verifica.json` | Processi (esempio) | preparato da Claude |
| `dati/Esempio_risultati_controlli_AV.csv` | Processi (link di download) | preparato da Claude |
| `dati/alert_45.json` | **nessuna pagina** | vecchia migrazione settimana 45 |
| `data/indice.json`, `data/tax.json`, `data/proc.json`, `data/t/NN.b64.txt` | Risk assessment | `risk_assessment/costruisci_dati.py` (+ `aggiungi_processi.py`, `aggiungi_modifiche.py` su `indice.json`) |
| `data/per.json` | Risk assessment (perimetri) | build locale del RA (`/home/claude/ra_build`); `risk_assessment/copertura/copertura.py` lo legge |
| `data/macro.json`, `data/adem_ramweuq26q.json`, `data/adem_ramwf8f1hm.json` | Risk assessment | `risk_assessment/strumenti/build.py` |
| `data/adem_ramwgfmvxh.json`, `data/adem_ramwgfzt5i.json` | solo se indicati in `ra/<id>.richiesta.file` | Claude (skill elabora-risk-assessment); nessuno script nel repository |
| `data/obblighi_*`, `data/pilastri_*`, `data/prescrizioni_*` (9 perimetri ciascuno) | Risk assessment, solo tramite `richiesta.file` | Claude; nessuno script nel repository |
| `fonts/*.woff2` | `app.css` | copiati a mano |

### 5.2 Database: collezioni e documenti

| Percorso | Letto da | Scritto da (sito) | Prodotto fuori dal sito |
|---|---|---|---|
| `voci` | Home, Alert, Banca, Framework, Guida, Scadenzario, Qualità, Statistiche | Alert team (`approva`/`ritira`) **A** | giro VP Alert (caricamento) |
| `bozze` | Home (team), Alert team, Tools | Alert team, Tools **A** | giro VP Alert (FILTRO AUTO e LAVORO) |
| `ambienti` | Banca, scelta ambiente | gestori eventi `add-amb`, `patchAmb` ~2901 **A** (pagina non raggiungibile, vedi §6) | – |
| `config/giro` | Alert team | `avviaGiro` **A** | il giro sul PC aggiorna stato e riepilogo |
| `config/tassonomia` | Alert team, Tools | Tools **A** | – |
| `config/aggiornamento` | Qualità | Qualità **A** | letto da Claude per sapere cosa aggiornare |
| `dati/novita` | Statistiche, Qualità | – | giro VP Alert |
| `dati/notiziario` | Home, Alert (Radio) | – | giro VP Alert («scritto a ogni giro dalla routine», ~4282) |
| `dati/iter`, `dati/scadenze`, `dati/notizie`, `dati/policy`, `dati/framework` | vedi §4 (Home, Iter, Framework, Guida, Notizie, Policy, Scadenzario) | – | giro VP Alert / Claude con ArtifactData |
| `dati/sanzioni`, `dati/sanzioni_2` | Home, Sanzioni, Statistiche, Guida, Qualità | – | workflow `sanzioni.yml` → `archivio/sanzioni/` → Claude unisce e carica |
| `dati/statistiche` | Statistiche, Framework, Guida, Qualità | – | `previsioni/costruisci_statistiche.py` (da `storico_lungo.yml`) |
| `dati/attualita` | Framework, Statistiche, Qualità | – | `previsioni/costruisci_attualita.py` |
| `dati/schede` | Framework (schede tema, previsioni) | – | `previsioni/costruisci_schede.py` |
| `dati/quadro`, `dati/indice_1…4` | Framework, Statistiche, Qualità | – | `quadro/costruisci_quadro.py` (lo script dichiara solo `indice_1/2`; `indice_3/4` sono in `quadro/` senza script che li generi) |
| `dati/kpi_interni` | Framework, Qualità | Framework (`fwCarica`) **A** | – |
| `dati/esterni`, `dati/ra_prova`, `dati/attivita` | Home, Statistiche, Framework, Processi, Qualità | – | Claude (altrimenti file `dati/*.json`) |
| `previsioni` | Framework (schede tema) | `salvaPrevisione`/`delprev` **A** (modulo non raggiungibile, vedi §6) | – |
| `processi`, `registro`, `versioni`, `utenti`, `lock/*` | Processi | Processi **A** | – |
| `memoria` | Processi, Risk assessment (chip) | Processi, Risk assessment (`__raMem`) **A** | – |
| `ra`, `ra/<id>/adem`, `ra/<id>/pdf` | Risk assessment, Processi (storico) | Risk assessment **A** | Claude risponde alle richieste in `ra/<id>.richiesta` e può scrivere `ra/<id>/adem` |
| `ra_cfg/pesi`, `ra_cfg/presidi` | Risk assessment | Risk assessment **A** | – |
| `data/users/{uid}/stato` | Alert, Banca | ogni utente **U** | – |
| `data/users/{uid}/dora` | DORA | ogni utente **U** | – |

### 5.3 localStorage (solo comodità del singolo browser)

| Chiave | Pagina | Contenuto |
|---|---|---|
| `vp-modo` | tutte | modalità Team/Cliente |
| `vp-letti` | Alert, Banca | voci lette (copia di `data/users/{uid}/stato`) |
| `vp_funz`, `vp_filtri_chiusi` | Alert | filtro per funzione, pannello filtri chiuso |
| `vp-errori` | tutte (scrittura), Qualità (lettura) | ultimi 30 errori JavaScript |
| `vp_acc2` | tutte (sezioni apribili, ~4366) | sezioni aperte/chiuse |
| `vp_pr_auto` | Processi | salvataggio automatico sì/no |
| `vp_fw3d_pesi`, `vp_fw3d_aperti` | Framework (3D) | pesi e gruppi aperti |
| `vp_dora_st`, `vp_dora_per` | DORA | stato degli strumenti, perimetro |
| `kv:*`, `ix:*` | Risk assessment | archivio di riserva se il db non risponde |

## 6. Incongruenze trovate

1. **File pubblicato mai letto**: `dati/alert_45.json` (nessun riferimento in `app.js`/`ra.js`; già segnalato in `docs/testing.md`).
   Anche `fonts/fraunces.woff2` e `fonts/fraunces-italic.woff2` non sono usati da `app.css`.
2. **File letti solo in modo indiretto**: `data/obblighi_*`, `data/pilastri_*`, `data/prescrizioni_*`, `data/adem_ramwgfmvxh.json`,
   `data/adem_ramwgfzt5i.json` non compaiono nel codice: arrivano solo se Claude li scrive in `ra/<id>.richiesta.file`. Nessuno
   script del repository li produce: se si perdono non si possono rigenerare.
3. **Nessun file letto manca dall'elenco pubblicato** (`qa/file_dati.txt`): i 29 `legal_*` coincidono con `legal_indice.json`.
4. **Pagina orfana**: `renderAmbienti` (~2881) non è mai chiamata. I gestori di eventi che scrivono `ambienti` (crea, profilo,
   tematiche) esistono ma l'interfaccia non si vede: oggi gli ambienti banca si possono solo leggere.
5. **Scrittura irraggiungibile**: `previsioni` si scrive solo dal modulo `formPrevisione` (~1285), mostrato solo da
   `pgStatisticheVecchia` (~1614), che non è mai chiamata. Codice morto anche: `pgFrameworkVecchia` (~2217), `tabellaFw` (~1880),
   `temiHTML` (~1728), e in `app.js ~5373` una copia dell'archivio `kv` del RA dentro `raCalcolo` (non usata per scrivere).
6. **Permessi**: Risk assessment (`ra`, `ra_cfg`) e Processi (`processi`, `memoria`, `utenti`, `registro`, `versioni`, `lock`) scrivono
   per qualunque utente, ma le regole consentono di scrivere solo all'admin: un collega non admin (es. «banche simulate») non riesce a
   salvare. `utenti/<uid>` è un profilo personale: andrebbe in `data/users/{uid}`, oppure servono regole dedicate.
7. **Collezioni non elencate nelle regole/documentazione**: `lock/*`, `ra_cfg/*`, `ra/<id>/pdf`; documenti `dati/esterni`,
   `dati/ra_prova`, `dati/attivita` (letti dal db con ripiego sul file).
8. **Doppia fonte**: `attualita`, `esterni`, `ra_prova`, `attivita` esistono sia come file sia come documento db, con regole diverse
   (solo `attualita` sceglie il più recente). Lo Scadenzario non legge `dati/scadenze`, che Home e Iter invece usano: le due liste
   di scadenze possono non coincidere.
9. **Documenti scritti ma letti solo fuori dal sito**: `config/aggiornamento` (la legge Claude); `config/giro` lo scrive anche il PC.
   Non risultano collezioni scritte dal sito e mai lette.
10. **Documentazione superata**: `docs/CONTESTO.md` parla di un solo `index.html` e di numeri di riga che non valgono più.


## Aggiornamento 08/12/2026 (A6-A10, B1)
- **Consulenza** (DORA, NIS2, Modello 231, Antiriciclaggio; app.js `CONS`): file `dati/legal_dora.json`, `legal_nis.json`, `legal_m231.json`, i 7 `legal_*.json` AML. Stato: senza banca `data/users/<uid>/<dora|nis2|m231|aml>` (+ copia nel browser, senza il registro whistleblowing); con banca `banche/<id>/cons/<ambito>` (update dei soli campi cambiati); il registro `segn` del 231 resta sempre in `data/users/<uid>/m231`.
- **Banche e accessi**: `banche/<id>` {nome, perimetro}, `accessi/<uid>` {banca, ruolo} (solo team), `richieste/<uid>` (l'utente chiede l'accesso). Pagina Redazione → Clienti e accessi (#clienti).
- **Processi**: libreria del team in `processi` (+ `registro`, `versioni`, `lock`, solo team); processi delle banche in `banche/<id>/processi` (+ `registro`, `versioni`, `lock` sotto la banca).
- **Percorso del rischio** (#percorso): legge `dati/ra_prova`, `dati/quadro`, `legal_indice.json` e i legal_*, gli stati della Consulenza e i processi; scrive solo `banche/<id>.perimetro`.
- **Regole db (10)**: root read view/write admin; bozze, config admin; data/users/{self} write interact; banche read/write interact; accessi read interact/write admin; richieste admin + richieste/{self} interact; utenti admin + utenti/{self} interact.
