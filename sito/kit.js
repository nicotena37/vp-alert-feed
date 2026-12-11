/* ===================== Consulenza · Modelli da compilare (10/12/2026) =====================
   Per DORA, NIS2, Modello 231 e Antiriciclaggio: i documenti che la banca deve avere come evidenza, con base normativa,
   chi li redige e approva, cadenza e invio all'autorità. Ogni documento si compila qui (campi, sezioni o righe) e si
   scarica in Word (.docx) o Excel (.xlsx). Le bozze restano nello stato della consulenza (st.kit), come le altre risposte.
   I file scaricati sono modelli di lavoro: i formati ufficiali di invio (es. xBRL-CSV del registro DORA, moduli INFOSTAT,
   piattaforma ACN) restano quelli delle autorità. */

/* tipo "docx": sez = [[id, titolo, traccia]]; tipo "xlsx": col = [[id, intestazione, larghezza, valori ammessi?]] */
const KIT_TESTA = [["banca", "Banca / entità"], ["owner", "Owner del documento"], ["appr", "Approvato da"], ["data", "Data di approvazione", "date"], ["ver", "Versione"]];
const KIT_SN = ["Sì", "No"], KIT_SNP = ["Sì", "In parte", "No"], KIT_LIV = ["Basso", "Medio-basso", "Medio-alto", "Alto"], KIT_ST = ["Da avviare", "In corso", "Completata"];

const KIT = {
  dora: [
    { id: "roi", t: "Registro delle informazioni sugli accordi TIC", tipo: "xlsx", base: "Art. 28, par. 3 Reg. (UE) 2022/2554; Reg. di esecuzione (UE) 2024/2956", chi: "ICT Risk / Procurement", appr: "Organo di gestione (informativa)", cad: "Aggiornamento continuo; invio annuale alla Banca d'Italia entro il 15 marzo con dati al 31 dicembre", invio: "Banca d'Italia (formato xBRL-CSV dei template ITS)",
      desc: "Tutti gli accordi con fornitori terzi di servizi TIC, i fornitori, le funzioni supportate e la valutazione dei servizi. Il file è la copia di lavoro: per l'invio i dati vanno riportati nei template ufficiali (B_01–B_07).",
      fogli: [
        ["Accordi (B_02)", [["ref", "Riferimento accordo", 18], ["forn", "Fornitore TIC", 26], ["lei", "Codice LEI o identificativo", 22], ["serv", "Tipo di servizio TIC", 26], ["funz", "Funzione supportata", 26], ["ess", "Funzione essenziale o importante", 14, KIT_SN], ["inizio", "Data inizio", 12], ["fine", "Data fine o rinnovo", 14], ["costo", "Costo annuo stimato (€)", 14], ["paese", "Paese di prestazione / dati", 16], ["sub", "Subappalto rilevante", 12, KIT_SN], ["uscita", "Piano di uscita", 12, KIT_SNP]]],
        ["Fornitori (B_05)", [["forn", "Fornitore TIC", 26], ["lei", "Codice LEI o identificativo", 22], ["tipo", "Tipo di persona", 14, ["Persona giuridica", "Persona fisica"]], ["paese", "Paese della sede", 14], ["gruppo", "Capogruppo del fornitore", 24], ["intra", "Fornitore infragruppo", 12, KIT_SN], ["sostit", "Sostituibilità", 16, ["Facile", "Difficile", "Non sostituibile"]]]],
        ["Funzioni (B_06)", [["funz", "Funzione aziendale", 28], ["ess", "Essenziale o importante", 14, KIT_SN], ["motivo", "Motivazione della classificazione", 34], ["rto", "RTO (ore)", 10], ["rpo", "RPO (ore)", 10], ["impatto", "Impatto di un'interruzione", 18, KIT_LIV]]]
      ] },
    { id: "qrt", t: "Quadro di gestione del rischio TIC", tipo: "docx", base: "Artt. 5-6 Reg. (UE) 2022/2554; Reg. delegato (UE) 2024/1774", chi: "Funzione di controllo dei rischi TIC", appr: "Organo di gestione", cad: "Riesame almeno annuale e dopo gravi incidenti o rilievi", invio: "Su richiesta della Banca d'Italia (con la relazione di riesame)",
      sez: [["ruoli", "Ruoli e responsabilità", "Organo di gestione, funzione di controllo dei rischi TIC (indipendente, art. 6, par. 4), prima linea ICT, audit interno. Chi approva, chi riesamina, chi riferisce."],
        ["perimetro", "Perimetro e principi", "Sistemi, funzioni e dati coperti; collegamento con il RAF e la tolleranza al rischio TIC; proporzionalità."],
        ["strumenti", "Strategie, politiche, procedure e strumenti", "Elenco delle politiche del RTS 2024/1774 adottate (sicurezza delle informazioni, gestione delle risorse TIC, crittografia, sicurezza delle reti, accessi, change management, sicurezza fisica, continuità) con owner e data."],
        ["ciclo", "Ciclo di gestione del rischio", "Identificazione (art. 8), protezione e prevenzione (art. 9), individuazione (art. 10), risposta e ripristino (art. 11), apprendimento (art. 13)."],
        ["metriche", "Indicatori e soglie", "KRI e soglie di tolleranza, frequenza di misurazione, escalation verso l'organo di gestione."],
        ["riesame", "Riesame, audit e rimedi", "Riesame annuale documentato, audit interno periodico, gestione dei rilievi con tempi di rimedio."]] },
    { id: "riesame", t: "Relazione di riesame del quadro di gestione del rischio TIC", tipo: "docx", base: "Art. 6, par. 5 Reg. (UE) 2022/2554", chi: "Funzione di controllo dei rischi TIC", appr: "Organo di gestione", cad: "Annuale e dopo gravi incidenti TIC, istruzioni dell'autorità o conclusioni di audit", invio: "Alla Banca d'Italia su richiesta",
      sez: [["periodo", "Periodo e perimetro del riesame", "Anno di riferimento, entità e sistemi considerati, fonti (incidenti, test, audit, ispezioni)."],
        ["esiti", "Esiti principali", "Cosa ha funzionato, carenze emerse, incidenti gravi e insegnamenti tratti."],
        ["test", "Test e verifiche dell'anno", "Sintesi del programma di test (art. 24), esiti e vulnerabilità aperte."],
        ["rimedi", "Azioni di miglioramento", "Azioni decise, responsabili, scadenze e stato di avanzamento."],
        ["giudizio", "Giudizio complessivo", "Adeguatezza del quadro rispetto alla tolleranza al rischio TIC."]] },
    { id: "strategia", t: "Strategia di resilienza operativa digitale", tipo: "docx", base: "Art. 6, par. 8 Reg. (UE) 2022/2554", chi: "CIO / ICT Risk", appr: "Organo di gestione", cad: "Revisione almeno annuale", invio: "—",
      sez: [["obiettivi", "Obiettivi di sicurezza delle informazioni", "Obiettivi misurabili, collegati alla strategia aziendale."], ["tolleranza", "Tolleranza al rischio TIC", "Livello di tolleranza e indicatori (art. 6, par. 8, lett. b)."], ["architettura", "Architettura TIC di riferimento", "Cambiamenti necessari per raggiungere gli obiettivi."], ["fornitori", "Strategia multi-fornitore e concentrazione", "Dipendenza da fornitori TIC, rischio di concentrazione, eventuale strategia multi-fornitore."], ["kpi", "Indicatori di efficacia", "Metriche di efficacia della resilienza e loro monitoraggio."], ["comunicazione", "Comunicazione e formazione", "Come la strategia è comunicata al personale e all'organo di gestione."]] },
    { id: "polsic", t: "Politica di sicurezza delle informazioni", tipo: "docx", base: "Art. 9 Reg. (UE) 2022/2554; art. 2 Reg. delegato (UE) 2024/1774", chi: "CISO", appr: "Organo di gestione", cad: "Riesame almeno annuale", invio: "—",
      sez: [["scopo", "Scopo e ambito", "Protezione di disponibilità, autenticità, integrità e riservatezza di dati e risorse TIC."], ["ruoli", "Ruoli", "Responsabilità di CISO, owner dei dati e dei sistemi, utenti."], ["classificazione", "Classificazione delle informazioni", "Livelli di classificazione e regole di trattamento."], ["accessi", "Gestione degli accessi", "Minimo privilegio, need-to-know, revisione periodica delle utenze, utenze privilegiate."], ["crittografia", "Crittografia e chiavi", "Regole di cifratura e gestione del ciclo di vita delle chiavi (artt. 6-7 RTS)."], ["eccezioni", "Eccezioni e deroghe", "Come si chiedono, chi le approva, come si tracciano."]] },
    { id: "inventario", t: "Inventario delle risorse TIC e delle funzioni", tipo: "xlsx", base: "Art. 8 Reg. (UE) 2022/2554; art. 4 Reg. delegato (UE) 2024/1774", chi: "ICT / ICT Risk", appr: "Funzione di controllo dei rischi TIC", cad: "Aggiornamento a ogni cambiamento rilevante; riesame annuale", invio: "—",
      col: [["id", "Codice risorsa", 12], ["nome", "Nome della risorsa TIC", 26], ["tipo", "Tipo", 14, ["Applicazione", "Infrastruttura", "Rete", "Dati", "Hardware", "Servizio cloud"]], ["funz", "Funzione aziendale supportata", 26], ["ess", "Supporta funzione essenziale", 12, KIT_SN], ["owner", "Owner", 18], ["forn", "Fornitore TIC", 20], ["luogo", "Ubicazione / regione", 16], ["crit", "Criticità", 12, KIT_LIV], ["dip", "Dipendenze principali", 26], ["eol", "Fine supporto (EOL)", 14]] },
    { id: "bcp", t: "Politica di continuità operativa TIC e piani di risposta e ripristino", tipo: "docx", base: "Artt. 11-12 Reg. (UE) 2022/2554; artt. 24-26 Reg. delegato (UE) 2024/1774", chi: "Business Continuity / ICT", appr: "Organo di gestione", cad: "Test almeno annuale dei piani; riesame dopo test e incidenti", invio: "—",
      sez: [["bia", "Analisi d'impatto (BIA)", "Funzioni essenziali, scenari di interruzione, RTO e RPO."], ["strategie", "Strategie di continuità", "Siti alternativi, ridondanze, accordi con fornitori."], ["backup", "Backup e ripristino", "Frequenza, segregazione, test di ripristino (art. 12)."], ["crisi", "Gestione della crisi e comunicazione", "Comitato di crisi, catena di escalation, comunicazione interna ed esterna (art. 14)."], ["test", "Programma di test", "Test annuali, scenari estremi plausibili, switchover tra siti."], ["riesame", "Riesame", "Lezioni apprese e aggiornamento dei piani."]] },
    { id: "registroinc", t: "Registro degli incidenti TIC", tipo: "xlsx", base: "Artt. 17-19 Reg. (UE) 2022/2554; Reg. delegato (UE) 2024/1772", chi: "ICT / ICT Risk", appr: "—", cad: "A ogni incidente", invio: "Gravi incidenti: Banca d'Italia via INFOSTAT (notifica iniziale entro 4 ore dalla classificazione e 24 dalla scoperta, intermedia entro 72 ore, finale entro un mese)",
      col: [["id", "Codice incidente", 12], ["scoperta", "Data e ora della scoperta", 18], ["classif", "Data e ora della classificazione", 18], ["desc", "Descrizione", 34], ["clienti", "Clienti colpiti (n.)", 12], ["durata", "Durata (ore)", 10], ["servizi", "Servizi o funzioni colpiti", 24], ["dati", "Perdita di dati", 10, KIT_SN], ["grave", "Grave secondo il Reg. 2024/1772", 14, KIT_SN], ["notifiche", "Notifiche inviate (date)", 24], ["costo", "Costi e perdite stimati (€)", 14], ["causa", "Causa principale", 24]] },
    { id: "costi", t: "Stima annuale dei costi e delle perdite dei gravi incidenti TIC", tipo: "xlsx", base: "Art. 11, par. 10 Reg. (UE) 2022/2554; Orientamenti ESA JC/GL/2024/34", chi: "ICT Risk / Amministrazione", appr: "Funzione di controllo dei rischi TIC", cad: "Annuale", invio: "Banca d'Italia via INFOSTAT entro il 31 maggio (per il 2026 entro il 30 giugno)",
      col: [["id", "Codice incidente grave", 14], ["data", "Data", 12], ["lordi", "Costi e perdite lordi (€)", 16], ["recuperi", "Recuperi finanziari (€)", 16], ["netti", "Netto (€)", 14], ["voce", "Voce contabile collegata", 22], ["note", "Note e metodo di stima", 30]] },
    { id: "test", t: "Programma dei test di resilienza operativa digitale", tipo: "xlsx", base: "Artt. 24-25 Reg. (UE) 2022/2554 (TLPT: art. 26)", chi: "ICT Risk / Sicurezza", appr: "Organo di gestione", cad: "Annuale; test almeno annuali sui sistemi delle funzioni essenziali", invio: "—",
      col: [["sist", "Sistema o applicazione", 24], ["funz", "Funzione essenziale", 12, KIT_SN], ["tipo", "Tipo di test", 22, ["Scansione vulnerabilità", "Penetration test", "Test basato su scenari", "Prestazioni", "End-to-end", "Esame del codice", "Sicurezza delle reti", "Sicurezza fisica"]], ["chi", "Chi lo esegue", 16, ["Interno", "Esterno"]], ["quando", "Periodo previsto", 14], ["esito", "Esito", 16, ["Da eseguire", "Superato", "Rilievi"]], ["rilievi", "Rilievi aperti", 26], ["scad", "Scadenza rimedio", 14]] },
    { id: "polterzi", t: "Politica sull'uso di servizi TIC di terzi", tipo: "docx", base: "Art. 28, par. 2 Reg. (UE) 2022/2554; Reg. delegato (UE) 2024/1773", chi: "ICT Risk / Procurement / Legale", appr: "Organo di gestione", cad: "Riesame periodico", invio: "—",
      sez: [["ambito", "Ambito", "Servizi TIC coperti, distinzione per funzioni essenziali o importanti."], ["ciclo", "Ciclo di vita dell'accordo", "Valutazione preliminare, due diligence, conflitti di interesse, contratto, monitoraggio, uscita."], ["clausole", "Clausole contrattuali minime", "Clausole dell'art. 30 (par. 2 e, per funzioni essenziali, par. 3)."], ["concentrazione", "Rischio di concentrazione", "Valutazione prima della stipula (art. 29)."], ["ruoli", "Ruoli e responsabilità", "Chi approva, chi monitora, informativa all'organo di gestione."], ["registro", "Collegamento con il registro", "Aggiornamento del registro delle informazioni e invio annuale."]] },
    { id: "uscita", t: "Strategie e piani di uscita dai fornitori TIC", tipo: "docx", base: "Art. 28, par. 8 Reg. (UE) 2022/2554", chi: "ICT Risk / owner del servizio", appr: "Organo di gestione (per funzioni essenziali)", cad: "Per ogni servizio che supporta funzioni essenziali; test periodico", invio: "—",
      sez: [["servizio", "Servizio e fornitore", "Servizio, fornitore, funzione supportata."], ["inneschi", "Eventi che attivano l'uscita", "Inadempienze gravi, cambio di controllo, rischi per la sicurezza, istruzioni dell'autorità."], ["alternative", "Alternative", "Fornitore alternativo, reinternalizzazione, tempi."], ["transizione", "Piano di transizione", "Fasi, periodo di transizione contrattuale, restituzione e cancellazione dei dati."], ["test", "Verifica del piano", "Come e quando il piano è testato."]] },
    { id: "formazione", t: "Piano di formazione e sensibilizzazione sulla sicurezza TIC", tipo: "xlsx", base: "Art. 13, par. 6 e art. 5, par. 4 Reg. (UE) 2022/2554", chi: "Risorse umane / CISO", appr: "Organo di gestione", cad: "Annuale", invio: "—",
      col: [["corso", "Corso", 28], ["destinatari", "Destinatari", 22, ["Tutto il personale", "Organo di gestione", "Personale ICT", "Fornitori TIC"]], ["ore", "Ore", 8], ["periodo", "Periodo", 14], ["previsti", "Partecipanti previsti", 12], ["formati", "Formati", 10], ["verifica", "Test di verifica", 12, KIT_SN]] }
  ],
  nis2: [
    { id: "applicab", t: "Nota di applicabilità NIS2 e raccordo con DORA", tipo: "docx", base: "Art. 3, commi 14-15 d.lgs. 138/2024; art. 4 dir. (UE) 2022/2555", chi: "Compliance / ICT Risk", appr: "Organo di gestione", cad: "Alla prima valutazione e a ogni cambiamento del gruppo", invio: "—",
      sez: [["soggetto", "Soggetto e settore", "Settore e sottosettore dell'Allegato I o II, dimensione d'impresa."], ["dora", "Rapporto con DORA", "Per le entità soggette a DORA non si applicano l'art. 17 e i Capi IV e V (art. 3, c. 14): restano registrazione e rapporti con l'ACN."], ["gruppo", "Società del gruppo", "Quali società del gruppo rientrano nella NIS2 senza essere soggette a DORA e cosa devono fare."], ["obblighi", "Obblighi residui", "Registrazione, aggiornamento annuale, punto di contatto, risposta alle richieste dell'ACN."], ["conclusione", "Conclusione", "Qualifica (essenziale o importante) e piano degli adempimenti."]] },
    { id: "registrazione", t: "Scheda dati per la registrazione sulla piattaforma ACN", tipo: "xlsx", base: "Art. 7, commi 1-2 d.lgs. 138/2024; determinazioni ACN sulla piattaforma digitale", chi: "Punto di contatto NIS", appr: "Legale rappresentante", cad: "Dal 1° gennaio al 28 febbraio, quando i dati sono cambiati rispetto alla dichiarazione precedente", invio: "Piattaforma digitale ACN (accesso con SPID, CIE, CNS o eIDAS)",
      col: [["voce", "Dato", 34], ["valore", "Valore", 40], ["fonte", "Fonte o documento", 26], ["verif", "Verificato", 10, KIT_SN]],
      righeBase: [["Denominazione e codice fiscale"], ["Settore e sottosettore (Allegati I-II)"], ["Dimensione d'impresa (autodichiarazione, Racc. 2003/361/CE)"], ["Punto di contatto: nome, ruolo, recapiti"], ["Sostituto del punto di contatto"], ["Domicilio digitale (PEC)"], ["Utenti abilitati alla piattaforma"], ["Società del gruppo da considerare"]] },
    { id: "aggiornamento", t: "Aggiornamento annuale delle informazioni (15 aprile – 31 maggio)", tipo: "xlsx", base: "Art. 7, comma 4 d.lgs. 138/2024; determinazioni ACN", chi: "Punto di contatto NIS / ICT", appr: "Punto di contatto", cad: "Ogni anno dal 15 aprile al 31 maggio", invio: "Piattaforma digitale ACN",
      desc: "Per le entità finanziarie soggette a DORA l'ACN ha escluso la designazione del referente CSIRT e la categorizzazione di attività e servizi (salvo adesione volontaria); verificate di volta in volta cosa chiede la piattaforma.",
      col: [["voce", "Informazione", 34], ["valore", "Valore", 40], ["cambiato", "Cambiato dall'anno scorso", 12, KIT_SN], ["note", "Note", 26]],
      righeBase: [["Recapiti aggiornati (indirizzo, e-mail, telefono)"], ["Indirizzi IP pubblici"], ["Nomi di dominio"], ["Stati membri in cui sono forniti i servizi"], ["Responsabili e organi di amministrazione"], ["Fornitori rilevanti (se richiesto)"]] },
    { id: "gruppo", t: "Mappa delle società del gruppo ai fini NIS2", tipo: "xlsx", base: "Art. 3 d.lgs. 138/2024", chi: "Compliance", appr: "—", cad: "Annuale e a ogni operazione societaria", invio: "—",
      col: [["soc", "Società", 28], ["cf", "Codice fiscale", 16], ["settore", "Settore NIS2", 22], ["dim", "Dimensione", 12, ["Micro", "Piccola", "Media", "Grande"]], ["dora", "Soggetta a DORA", 10, KIT_SN], ["qual", "Qualifica", 14, ["Essenziale", "Importante", "Esclusa"]], ["reg", "Registrata sulla piattaforma", 12, KIT_SN]] },
    { id: "acn", t: "Registro delle comunicazioni con l'ACN", tipo: "xlsx", base: "Artt. 7 e 37 d.lgs. 138/2024", chi: "Punto di contatto NIS", appr: "—", cad: "A ogni comunicazione", invio: "—",
      col: [["data", "Data", 12], ["verso", "Direzione", 12, ["Ricevuta", "Inviata"]], ["oggetto", "Oggetto", 34], ["termine", "Termine di risposta", 14], ["risposta", "Data della risposta", 14], ["prot", "Protocollo / ricevuta", 18], ["resp", "Responsabile", 18]] },
    { id: "procnot", t: "Procedura di notifica degli incidenti significativi (società non soggette a DORA)", tipo: "docx", base: "Art. 25 d.lgs. 138/2024", chi: "CISO della società", appr: "Organo di amministrazione della società", cad: "Riesame annuale", invio: "CSIRT Italia: pre-notifica entro 24 ore, notifica entro 72 ore, relazione finale entro un mese",
      sez: [["ambito", "Ambito", "Società del gruppo a cui si applica (quelle soggette a DORA notificano alla Banca d'Italia)."], ["criteri", "Quando un incidente è significativo", "Criteri dell'art. 25 e delle determinazioni ACN."], ["flusso", "Flusso e termini", "Pre-notifica 24 ore, notifica 72 ore, relazione intermedia su richiesta, relazione finale entro un mese."], ["ruoli", "Ruoli", "Chi decide, chi notifica, sostituti."], ["registro", "Registrazione", "Registro degli incidenti e delle notifiche."]] }
  ],
  m231: [
    { id: "pg", t: "Modello di organizzazione, gestione e controllo – Parte generale", tipo: "docx", base: "Artt. 6-7 d.lgs. 231/2001", chi: "Compliance / Legale", appr: "Consiglio di amministrazione", cad: "Aggiornamento a ogni modifica normativa o organizzativa rilevante e dopo violazioni", invio: "—",
      sez: [["ente", "La banca e il suo modello di governance", "Struttura, deleghe e procure, sistema dei controlli interni."], ["decreto", "Il d.lgs. 231/2001", "Responsabilità dell'ente, reati presupposto, condizioni di esonero (art. 6)."], ["costruzione", "Come è stato costruito il modello", "Risk assessment 231, attività sensibili, protocolli."], ["odv", "Organismo di vigilanza", "Composizione, requisiti, poteri, flussi informativi."], ["whistle", "Segnalazioni", "Canali interni (d.lgs. 24/2023) e tutela del segnalante."], ["disciplinare", "Sistema disciplinare", "Sanzioni per dipendenti, dirigenti, amministratori e terzi."], ["formazione", "Formazione e comunicazione", "Diffusione del modello e formazione obbligatoria."], ["aggiornamento", "Aggiornamento del modello", "Chi propone, chi approva, quando."]] },
    { id: "ra231", t: "Risk assessment 231 – mappa delle attività sensibili", tipo: "xlsx", base: "Art. 6, comma 2, lett. a d.lgs. 231/2001", chi: "Compliance con le strutture", appr: "Consiglio di amministrazione (con il modello)", cad: "Aggiornamento almeno annuale o a ogni nuovo reato presupposto", invio: "—",
      col: [["famiglia", "Famiglia di reati", 26], ["articolo", "Articolo d.lgs. 231/2001", 14], ["attivita", "Attività sensibile", 30], ["struttura", "Struttura coinvolta", 20], ["prob", "Probabilità", 12, KIT_LIV], ["impatto", "Impatto", 12, KIT_LIV], ["presidi", "Protocolli e presidi", 30], ["residuo", "Rischio residuo", 12, KIT_LIV], ["azioni", "Azioni di miglioramento", 26]] },
    { id: "codice", t: "Codice etico", tipo: "docx", base: "Linee guida ABI e Confindustria sul modello 231", chi: "Compliance / Risorse umane", appr: "Consiglio di amministrazione", cad: "Riesame periodico", invio: "Pubblicazione sul sito e consegna al personale",
      sez: [["valori", "Valori e principi", "Legalità, correttezza, trasparenza, riservatezza."], ["destinatari", "Destinatari", "Esponenti, dipendenti, collaboratori, fornitori."], ["condotte", "Regole di comportamento", "Rapporti con clienti, pubblica amministrazione, autorità di vigilanza, fornitori; conflitti di interesse; regali."], ["violazioni", "Segnalazione delle violazioni", "Canali di segnalazione e tutela del segnalante."], ["sanzioni", "Sanzioni", "Rinvio al sistema disciplinare."]] },
    { id: "odv", t: "Delibera di nomina e regolamento dell'Organismo di vigilanza", tipo: "docx", base: "Art. 6, comma 1, lett. b e comma 4-bis d.lgs. 231/2001", chi: "Segreteria societaria", appr: "Consiglio di amministrazione", cad: "Alla nomina e a ogni rinnovo", invio: "—",
      sez: [["composizione", "Composizione e durata", "Membri, eventuale attribuzione al collegio sindacale (art. 6, c. 4-bis), durata del mandato."], ["requisiti", "Requisiti", "Autonomia, indipendenza, professionalità, continuità d'azione; cause di ineleggibilità."], ["poteri", "Poteri e budget", "Accesso alle informazioni, budget annuo, ricorso a consulenti."], ["funzionamento", "Funzionamento", "Riunioni, verbali, quorum."], ["flussi", "Flussi informativi", "Verso l'OdV e dall'OdV verso il CdA."]] },
    { id: "flussi", t: "Matrice dei flussi informativi verso l'OdV", tipo: "xlsx", base: "Art. 6, comma 2, lett. d d.lgs. 231/2001", chi: "Compliance", appr: "Organismo di vigilanza", cad: "Revisione annuale", invio: "—",
      col: [["flusso", "Informazione da inviare", 34], ["struttura", "Struttura che invia", 20], ["frequenza", "Frequenza", 14, ["Ad evento", "Mensile", "Trimestrale", "Semestrale", "Annuale"]], ["termine", "Termine", 14], ["famiglia", "Reati collegati", 22], ["canale", "Canale", 16]] },
    { id: "pianoodv", t: "Piano annuale delle verifiche dell'OdV", tipo: "xlsx", base: "Art. 6, comma 1, lett. b d.lgs. 231/2001", chi: "Organismo di vigilanza", appr: "Organismo di vigilanza", cad: "Annuale", invio: "Informativa al CdA",
      col: [["verifica", "Verifica", 30], ["area", "Area o processo", 22], ["famiglia", "Reati collegati", 22], ["trimestre", "Trimestre", 10, ["I", "II", "III", "IV"]], ["chi", "Chi la svolge", 18], ["esito", "Esito", 14, ["Da svolgere", "Senza rilievi", "Con rilievi"]], ["azioni", "Azioni richieste", 26]] },
    { id: "relodv", t: "Relazione periodica dell'OdV al Consiglio di amministrazione", tipo: "docx", base: "Art. 6 d.lgs. 231/2001; regolamento dell'OdV", chi: "Organismo di vigilanza", appr: "—", cad: "Almeno annuale (spesso semestrale)", invio: "Consiglio di amministrazione e collegio sindacale",
      sez: [["attivita", "Attività svolte", "Riunioni, verifiche, flussi ricevuti."], ["segnalazioni", "Segnalazioni", "Numero e tipo (in forma aggregata, senza dati del segnalante)."], ["criticita", "Criticità emerse", "Violazioni, carenze dei protocolli, rilievi."], ["aggiornamenti", "Aggiornamenti proposti al modello", "Nuovi reati, cambi organizzativi."], ["piano", "Piano per il periodo successivo", "Verifiche e formazione previste."]] },
    { id: "disc", t: "Sistema disciplinare 231", tipo: "docx", base: "Art. 6, comma 2, lett. e e art. 7, comma 4, lett. b d.lgs. 231/2001; art. 21 d.lgs. 24/2023", chi: "Risorse umane / Legale", appr: "Consiglio di amministrazione", cad: "Con il modello", invio: "Affissione e diffusione al personale",
      sez: [["violazioni", "Violazioni sanzionabili", "Violazioni del modello, del codice etico e della disciplina whistleblowing (ritorsioni, violazione della riservatezza, segnalazioni in malafede)."], ["dipendenti", "Dipendenti e dirigenti", "Sanzioni secondo il CCNL e procedura (art. 7 Statuto dei lavoratori)."], ["esponenti", "Amministratori e sindaci", "Misure verso gli esponenti."], ["terzi", "Terzi", "Clausole contrattuali e risoluzione."], ["procedimento", "Procedimento", "Accertamento, contestazione, decisione, ruolo dell'OdV."]] },
    { id: "form231", t: "Piano di formazione 231 e whistleblowing", tipo: "xlsx", base: "Art. 6 d.lgs. 231/2001; art. 4 d.lgs. 24/2023", chi: "Risorse umane / Compliance", appr: "Organismo di vigilanza", cad: "Annuale", invio: "—",
      col: [["corso", "Corso", 28], ["destinatari", "Destinatari", 22, ["Tutto il personale", "Apicali", "Strutture a rischio", "Gestori delle segnalazioni", "Neoassunti"]], ["modalita", "Modalità", 14, ["Aula", "E-learning", "Webinar"]], ["ore", "Ore", 8], ["periodo", "Periodo", 14], ["test", "Test finale", 10, KIT_SN], ["copertura", "Copertura (%)", 12]] },
    { id: "wbproc", t: "Procedura whistleblowing e informativa ai segnalanti", tipo: "docx", base: "Artt. 4-5, 12-14 d.lgs. 24/2023; art. 6, comma 2-bis d.lgs. 231/2001", chi: "Compliance / DPO", appr: "Consiglio di amministrazione, sentite le rappresentanze sindacali", cad: "Riesame annuale", invio: "Pubblicazione sul sito e in bacheca",
      sez: [["canali", "Canali di segnalazione", "Canale scritto (anche informatico) e orale, incontro diretto su richiesta."], ["gestore", "Gestore delle segnalazioni", "Persona o ufficio autonomo e formato."], ["termini", "Termini", "Avviso di ricevimento entro 7 giorni, riscontro entro 3 mesi."], ["riservatezza", "Riservatezza e dati personali", "Tutela dell'identità, DPIA del canale, conservazione massima 5 anni dall'esito."], ["ritorsioni", "Divieto di ritorsioni", "Tutele per segnalanti e facilitatori."], ["esterni", "Canali esterni", "Condizioni per la segnalazione ad ANAC e la divulgazione pubblica."]] },
    { id: "clausola", t: "Clausola 231 per i contratti con terzi", tipo: "docx", base: "Art. 6 d.lgs. 231/2001 (presidio verso i terzi)", chi: "Legale", appr: "—", cad: "In ogni nuovo contratto rilevante", invio: "—",
      sez: [["impegno", "Impegno del terzo", "Rispetto dei principi del codice etico e del modello."], ["dichiarazioni", "Dichiarazioni", "Assenza di procedimenti 231 e di condanne rilevanti."], ["risoluzione", "Risoluzione e penali", "Clausola risolutiva espressa in caso di violazione."], ["audit", "Diritto di verifica", "Possibilità di verifiche e richieste di informazioni."]] }
  ],
  aml: [
    { id: "policy", t: "Documento di policy antiriciclaggio", tipo: "docx", base: "Disposizioni Banca d'Italia su organizzazione, procedure e controlli antiriciclaggio (26 marzo 2019, aggiornate nel 2023)", chi: "Funzione antiriciclaggio", appr: "Organo con funzione di supervisione strategica", cad: "Riesame periodico e a ogni cambiamento rilevante", invio: "—",
      sez: [["scelte", "Scelte di fondo", "Approccio basato sul rischio, assetto organizzativo, eventuale esternalizzazione della funzione."], ["ruoli", "Ruoli", "Organi, esponente responsabile antiriciclaggio, responsabile della funzione, delegato SOS, rete."], ["av", "Adeguata verifica", "Profilatura, misure semplificate e rafforzate, controllo costante."], ["conservazione", "Conservazione dei dati", "Modalità e tempi (dieci anni)."], ["sos", "Segnalazione delle operazioni sospette", "Processo, livelli, tempestività."], ["controlli", "Controlli e flussi", "Controlli di primo e secondo livello, flussi agli organi."]] },
    { id: "autoval", t: "Autovalutazione dei rischi di riciclaggio", tipo: "xlsx", base: "Disposizioni Banca d'Italia del 26 marzo 2019, Parte VII", chi: "Funzione antiriciclaggio", appr: "Organo con funzione di supervisione strategica", cad: "Annuale", invio: "Banca d'Italia entro il 30 aprile, con la relazione annuale della funzione",
      col: [["linea", "Linea di business", 26], ["inerente", "Rischio inerente", 14, KIT_LIV], ["clienti", "Fattori clienti", 22], ["prodotti", "Fattori prodotti e canali", 22], ["aree", "Fattori geografici", 18], ["vuln", "Vulnerabilità dei presidi", 14, KIT_LIV], ["residuo", "Rischio residuo", 14, KIT_LIV], ["azioni", "Azioni di mitigazione", 30]] },
    { id: "relaz", t: "Relazione annuale della funzione antiriciclaggio", tipo: "docx", base: "Disposizioni Banca d'Italia del 26 marzo 2019, Parte III", chi: "Funzione antiriciclaggio", appr: "Organi aziendali (informativa)", cad: "Annuale", invio: "Banca d'Italia entro il 30 aprile",
      sez: [["verifiche", "Verifiche svolte", "Controlli effettuati, esiti, carenze."], ["iniziative", "Iniziative intraprese", "Interventi organizzativi e procedurali."], ["disfunzioni", "Disfunzioni accertate e rimedi", "Carenze e azioni correttive con tempi."], ["formazione", "Formazione", "Attività svolte e programmate."], ["autoval", "Esiti dell'autovalutazione", "Sintesi del rischio residuo per linea di business."], ["piano", "Piano delle attività", "Programma per l'anno successivo."]] },
    { id: "profil", t: "Matrice di profilatura del rischio della clientela", tipo: "xlsx", base: "Art. 17 d.lgs. 231/2007; Disposizioni Banca d'Italia sull'adeguata verifica (30 luglio 2019)", chi: "Funzione antiriciclaggio", appr: "Organo con funzione di gestione", cad: "Revisione annuale della taratura", invio: "—",
      col: [["fattore", "Fattore di rischio", 30], ["categoria", "Categoria", 16, ["Cliente", "Prodotto o servizio", "Canale", "Area geografica", "Operatività"]], ["valori", "Valori possibili", 30], ["punteggio", "Punteggio", 10], ["peso", "Peso (%)", 10], ["fonte", "Fonte normativa", 24]] },
    { id: "procav", t: "Procedura di adeguata verifica della clientela", tipo: "docx", base: "Artt. 17-25 d.lgs. 231/2007; Disposizioni Banca d'Italia sull'adeguata verifica", chi: "Funzione antiriciclaggio / Organizzazione", appr: "Organo con funzione di gestione", cad: "Riesame annuale", invio: "—",
      sez: [["identificazione", "Identificazione e verifica", "Cliente, esecutore, titolare effettivo; verifica a distanza."], ["scopo", "Scopo e natura del rapporto", "Informazioni da acquisire."], ["rafforzata", "Adeguata verifica rafforzata", "Casi obbligatori (art. 24-25), PEP, paesi ad alto rischio; autorizzazione dell'alta dirigenza."], ["semplificata", "Adeguata verifica semplificata", "Casi ammessi e limiti."], ["costante", "Controllo costante e aggiornamento", "Frequenze per classe di rischio."], ["astensione", "Obbligo di astensione", "Quando non si può completare l'adeguata verifica (art. 42)."]] },
    { id: "sos", t: "Procedura per la segnalazione delle operazioni sospette", tipo: "docx", base: "Artt. 35-41 d.lgs. 231/2007; indicatori di anomalia UIF (12 maggio 2023)", chi: "Delegato SOS", appr: "Organo con funzione di gestione", cad: "Riesame annuale", invio: "UIF tramite il portale Infostat-UIF",
      sez: [["delegato", "Delegato e struttura", "Nomina del delegato SOS e suoi sostituti."], ["individuazione", "Individuazione delle anomalie", "Indicatori UIF, alert del monitoraggio, segnalazioni della rete."], ["valutazione", "Valutazione e decisione", "Istruttoria, tempi, motivazione delle archiviazioni."], ["invio", "Invio alla UIF", "Contenuti e tempestività."], ["riservatezza", "Riservatezza", "Divieto di comunicazione al cliente e tutela del segnalante."]] },
    { id: "liste", t: "Registro dei controlli sulle liste delle sanzioni finanziarie", tipo: "xlsx", base: "D.lgs. 109/2007; art. 5-quinquies Reg. (UE) 260/2012 come modificato dal Reg. (UE) 2024/886", chi: "Funzione antiriciclaggio", appr: "—", cad: "Controllo almeno giornaliero e subito dopo ogni nuova misura", invio: "Comunicazioni alla UIF in caso di congelamento",
      col: [["data", "Data del controllo", 14], ["lista", "Lista controllata", 22, ["UE", "ONU", "OFAC", "UK", "Altra"]], ["esito", "Esito", 14, ["Nessuna corrispondenza", "Falso positivo", "Corrispondenza confermata"]], ["cliente", "Cliente o operazione", 26], ["azione", "Azione", 22, ["Nessuna", "Congelamento", "Blocco operazione", "Comunicazione UIF"]], ["chi", "Chi ha controllato", 18]] },
    { id: "formaml", t: "Piano di formazione antiriciclaggio", tipo: "xlsx", base: "Art. 16, comma 3 d.lgs. 231/2007", chi: "Funzione antiriciclaggio / Risorse umane", appr: "Organo con funzione di gestione", cad: "Annuale", invio: "—",
      col: [["corso", "Corso", 28], ["destinatari", "Destinatari", 22, ["Rete commerciale", "Funzione antiriciclaggio", "Organi aziendali", "Neoassunti"]], ["ore", "Ore", 8], ["periodo", "Periodo", 14], ["test", "Test finale", 10, KIT_SN], ["copertura", "Copertura (%)", 12]] },
    { id: "uif", t: "Calendario delle comunicazioni alla UIF", tipo: "xlsx", base: "Istruzioni UIF su segnalazioni antiriciclaggio aggregate (SARA) e comunicazioni oggettive", chi: "Funzione antiriciclaggio", appr: "—", cad: "Secondo le istruzioni UIF (in genere mensile)", invio: "UIF tramite Infostat-UIF",
      col: [["comunicazione", "Comunicazione", 26, ["SARA (aggregate)", "Comunicazioni oggettive", "Congelamenti", "Altra"]], ["periodo", "Periodo di riferimento", 16], ["scadenza", "Scadenza", 14], ["inviata", "Inviata il", 14], ["esito", "Esito / rilievi UIF", 24], ["resp", "Responsabile", 18]] }
  ]
};

/* in quali strumenti della consulenza compare ogni modello (oltre a «Modelli da compilare») */
const KIT_IN = {
  dora: { roi: ["fornitori", "scadenze"], polterzi: ["fornitori"], uscita: ["fornitori"], registroinc: ["incidente"], costi: ["incidente", "scadenze"], test: ["test"], bcp: ["test"],
    qrt: ["panoramica", "piano"], riesame: ["panoramica", "scadenze"], strategia: ["panoramica"], polsic: ["panoramica"], inventario: ["panoramica"], formazione: ["panoramica"] },
  nis2: { applicab: ["applicabilita"], gruppo: ["applicabilita"], registrazione: ["registrazione", "scadenze"], aggiornamento: ["registrazione", "scadenze"], acn: ["registrazione"], procnot: ["incidente"] },
  m231: { pg: ["panoramica"], codice: ["panoramica"], odv: ["panoramica"], flussi: ["panoramica"], pianoodv: ["panoramica"], relodv: ["panoramica"], form231: ["panoramica"], clausola: ["panoramica"],
    ra231: ["reati"], disc: ["reati", "segnalazioni"], wbproc: ["segnalazioni"] },
  aml: { policy: ["panoramica"], procav: ["panoramica"], profil: ["panoramica", "autovalutazione"], sos: ["panoramica"], liste: ["panoramica"], formaml: ["panoramica"],
    autoval: ["autovalutazione", "scadenze"], relaz: ["autovalutazione", "scadenze"], uif: ["scadenze"] }
};
/* riquadro «Modelli di questa sezione» dentro gli altri strumenti */
function kitBox(tab) {                                        // 11/12: una riga chiusa in fondo alla sezione; si apre come tabella
  const M = KIT_IN[CX.id] || {}, L = kitDocs().filter(d => (M[d.id] || []).includes(tab)); if (!L.length || !DX.st) return "";
  const K = DX.st.kit || {}, pronti = L.filter(d => ["pronto", "appr"].includes(K[d.id]?.stato)).length, ap = !!(DX.kitRow || {})[CX.id + "|" + tab];
  return `<details class="kit-row1" data-kitrow="${dxE(CX.id + "|" + tab)}" ${ap ? "open" : ""}><summary><b>Modelli da compilare</b><span class="tv-n">${L.length}</span><span class="kit-rn">${L.map(d => dxE(d.t)).join(" · ")}</span><span class="kit-rp ${pronti === L.length ? "ok" : ""}">${pronti}/${L.length} pronti</span></summary>
    <div class="kit-rows">${L.map(d => { const s = K[d.id]?.stato || "", p = kitPct(d);
      return `<div class="kit-r"><span class="kit-tipo ${d.tipo}">${d.tipo === "xlsx" ? "Excel" : "Word"}</span><b title="${dxE(d.cad)}">${dxE(d.t)}</b><span class="kit-st ${s || "nuovo"}">${(KIT_STATI.find(x => x[0] === s) || KIT_STATI[0])[1]}${p && !s ? ` · ${p}%` : ""}</span><span class="kit-ra"><button type="button" class="btn sm" data-kitact="apri|${d.id}">${p ? "Continua" : "Compila"}</button><button type="button" class="btn sm ghost" data-kitact="dl|${d.id}" title="Scarica ${d.tipo === "xlsx" ? "Excel" : "Word"}" aria-label="Scarica ${d.tipo === "xlsx" ? "Excel" : "Word"}">↓</button></span></div>`; }).join("")}
      <button type="button" class="linkbtn" data-dxgo="modelli">Tutti i modelli ›</button></div></details>`;
}
document.addEventListener("toggle", e => { const d = e.target; if (!d.dataset || !d.dataset.kitrow || typeof DX === "undefined") return; DX.kitRow = DX.kitRow || {}; DX.kitRow[d.dataset.kitrow] = d.open; }, true);

/* ---------- stato ---------- */
const kitDocs = () => KIT[CX.id] || [];
const kitSt = id => { const st = DX.st; st.kit = st.kit || {}; return st.kit[id] = st.kit[id] || {}; };
const kitCols = d => d.fogli ? d.fogli : [["Dati", d.col]];
const KIT_STATI = [["", "Da preparare"], ["bozza", "In bozza"], ["pronto", "Pronto"], ["appr", "Approvato"]];
function kitPct(d) {                                        // quanto è compilato: testata + sezioni o righe
  const s = (DX.st.kit || {})[d.id] || {}; let n = 0, k = 0;
  for (const [f] of KIT_TESTA) { n++; if ((s.campi || {})[f]) k++; }
  if (d.tipo === "docx") for (const [x] of d.sez) { n += 2; if (((s.sez || {})[x] || "").trim()) k += 2; }
  else kitCols(d).forEach((_, fi) => { n += 3; const r = ((s.righe || {})[fi] || []).filter(rr => rr.some(v => String(v || "").trim())); k += Math.min(3, r.length); });
  return n ? Math.round(100 * k / n) : 0;
}

/* ---------- vista ---------- */
function dxModelli() {
  const L = kitDocs(); if (!L.length) return `<p class="sub">Nessun modello per questo ambito.</p>`;
  const ap = DX.kitApri && L.find(d => d.id === DX.kitApri);
  if (ap) return kitEditor(ap);
  const q = (DX.kq || "").trim().toLowerCase(), V = L.filter(d => !q || (d.t + " " + d.base + " " + (d.desc || "")).toLowerCase().includes(q));
  const stato = d => (DX.st.kit || {})[d.id]?.stato || "", pronti = L.filter(d => ["pronto", "appr"].includes(stato(d))).length;
  return `<div class="dx-intro"><p>I documenti che la banca deve avere per dimostrare di essere conforme a ${dxE(CX.nome)}: per ognuno trovate la base normativa, chi lo redige e lo approva, la cadenza e se va inviato a un'autorità. Compilatelo qui e scaricatelo in Word o in Excel; il modello vuoto si scarica anche senza compilare nulla.</p>
      <div class="dx-tot">${dxBar(L.length ? Math.round(100 * pronti / L.length) : 0, "acc")}<span>${pronti} su ${L.length} pronti o approvati</span></div></div>
    <div class="toolbar"><div class="search"><input id="kit-q" type="search" placeholder="Cerca un documento…" aria-label="Cerca un documento" value="${dxE(DX.kq || "")}"></div><div class="count">${V.length}</div>
      <button type="button" class="btn sm" data-kitact="indice">Scarica l'elenco in Excel</button></div>
    <div class="kit-grid">${V.map(d => { const s = stato(d), p = kitPct(d);
      return `<article class="kit-card"><div class="kit-top"><span class="kit-tipo ${d.tipo}">${d.tipo === "xlsx" ? "Excel" : "Word"}</span><span class="kit-st ${s || "nuovo"}">${(KIT_STATI.find(x => x[0] === s) || KIT_STATI[0])[1]}</span></div>
        <h3>${dxE(d.t)}</h3>${d.desc ? `<p class="kit-desc">${dxE(d.desc)}</p>` : ""}
        <dl class="kit-dl"><dt>Norma</dt><dd>${dxE(d.base)}</dd><dt>Chi lo redige</dt><dd>${dxE(d.chi)}</dd><dt>Chi approva</dt><dd>${dxE(d.appr)}</dd><dt>Cadenza</dt><dd>${dxE(d.cad)}</dd>${d.invio && d.invio !== "—" ? `<dt>Invio</dt><dd>${dxE(d.invio)}</dd>` : ""}</dl>
        <div class="kit-bar" title="Compilato al ${p}%"><i style="width:${p}%"></i></div>
        <div class="kit-act"><button type="button" class="btn sm" data-kitact="apri|${d.id}">${p ? "Continua a compilare" : "Compila"}</button><button type="button" class="btn sm ghost" data-kitact="dl|${d.id}">Scarica ${d.tipo === "xlsx" ? "Excel" : "Word"}</button></div></article>`; }).join("") || `<p class="sub">Nessun documento con questo nome.</p>`}</div>
    <p class="sub kit-nota">I file sono modelli di lavoro da completare e approvare. Per gli invii valgono i formati ufficiali delle autorità (registro DORA in xBRL-CSV, moduli INFOSTAT della Banca d'Italia, piattaforma ACN, portale UIF).</p>`;
}
function kitEditor(d) {
  const s = kitSt(d.id), c = s.campi || {}, p = kitPct(d);
  const testa = KIT_TESTA.map(([f, l, ty]) => `<label>${l}<input ${ty === "date" ? 'type="date"' : ""} data-kitf="${d.id}|${f}" value="${dxE(c[f] || (f === "banca" ? (S.acc?.nome || "") : ""))}"></label>`).join("");
  let corpo;
  if (d.tipo === "docx") corpo = d.sez.map(([x, tit, tr], i) => `<div class="kit-sez"><label for="kit-${d.id}-${x}"><b>${i + 1}. ${dxE(tit)}</b><small>${dxE(tr)}</small></label>
      <textarea id="kit-${d.id}-${x}" data-kits="${d.id}|${x}" rows="4" placeholder="Scrivete qui. Se lasciate vuoto, nel Word resta la traccia da completare.">${dxE((s.sez || {})[x] || "")}</textarea></div>`).join("");
  else corpo = kitCols(d).map(([nome, col], fi) => { const R = kitRighe(d, s, fi);
    return `<div class="kit-foglio"><h4>${dxE(nome)} <small>${R.length} ${R.length === 1 ? "riga" : "righe"}</small></h4><div class="kit-tw"><table class="kit-t"><thead><tr>${col.map(([, h]) => `<th>${dxE(h)}</th>`).join("")}<th></th></tr></thead><tbody>
      ${R.map((r, ri) => `<tr>${col.map(([, h, , opz], ci) => `<td>${opz ? `<select data-kitc="${d.id}|${fi}|${ri}|${ci}" aria-label="${dxE(h)}"><option value=""></option>${opz.map(o => `<option ${r[ci] === o ? "selected" : ""}>${dxE(o)}</option>`).join("")}</select>` : `<input data-kitc="${d.id}|${fi}|${ri}|${ci}" value="${dxE(r[ci] || "")}" aria-label="${dxE(h)}">`}</td>`).join("")}<td><button type="button" class="kit-del" data-kitact="delriga|${d.id}|${fi}|${ri}" aria-label="Elimina la riga">×</button></td></tr>`).join("")}
      </tbody></table></div><button type="button" class="btn sm" data-kitact="riga|${d.id}|${fi}">+ Aggiungi riga</button></div>`; }).join("");
  return `<div class="kit-ed"><div class="kit-edh"><button type="button" class="linkbtn" data-kitact="chiudi">← ${DX.kitDa ? "Torna a «" + dxE((cxTools().find(t => t[0] === DX.kitDa) || [, "sezione"])[1]) + "»" : "Tutti i modelli"}</button>
      <div class="kit-edt"><span class="kit-tipo ${d.tipo}">${d.tipo === "xlsx" ? "Excel" : "Word"}</span><h2>${dxE(d.t)}</h2></div>
      <p class="sub">${dxE(d.base)} · redige: ${dxE(d.chi)} · approva: ${dxE(d.appr)} · ${dxE(d.cad)}${d.invio && d.invio !== "—" ? " · invio: " + dxE(d.invio) : ""}</p>${d.desc ? `<p class="kit-desc">${dxE(d.desc)}</p>` : ""}</div>
    <div class="kit-row"><label>Stato<select data-kitstato="${d.id}">${KIT_STATI.map(([k, l]) => `<option value="${k}" ${(s.stato || "") === k ? "selected" : ""}>${l}</option>`).join("")}</select></label><div class="kit-bar big" title="Compilato al ${p}%"><i style="width:${p}%"></i></div><span class="sub" id="kit-pct">${p}% compilato</span>
      <span class="kit-sp"></span><button type="button" class="btn" data-kitact="dl|${d.id}">Scarica ${d.tipo === "xlsx" ? "Excel" : "Word"}</button><button type="button" class="btn ghost" data-kitact="vuoto|${d.id}">Modello vuoto</button></div>
    <fieldset class="kit-testa"><legend>Dati del documento</legend>${testa}</fieldset>
    ${corpo}
    <p class="sub kit-nota">Le bozze si salvano da sole${DX.banca ? " nello spazio della banca, visibili ai colleghi" : " su questo dispositivo e nel vostro profilo"}.</p></div>`;
}
function kitRighe(d, s, fi) {                               // righe salvate; se il modello ha righe di base (es. scheda ACN) partono da quelle
  s.righe = s.righe || {}; if (!s.righe[fi]) { const base = fi === 0 && d.righeBase ? d.righeBase.map(r => [...r]) : []; s.righe[fi] = base.length ? base : [[]]; }
  return s.righe[fi];
}

/* ---------- file: Excel con SheetJS, Word con un piccolo zip fatto qui ---------- */
const kitNomeFile = (d, ext, vuoto) => `${CX.nome.replace(/\W+/g, "_")} - ${d.t.replace(/[\\/:*?"<>|–]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 80)}${vuoto ? " (modello vuoto)" : ""}.${ext}`;
async function kitSalvaFile(nome, blob) {
  try { const dl = window.claude && await window.claude.use("downloads"); if (!dl) { toast("Il download non è disponibile in questa vista."); return; } await dl.save({ filename: nome, data: blob }); }
  catch (e) { if (e && e.code !== "dismissed" && e.code !== "declined") toast("Download non riuscito."); }
}
function kitXlsx(d, vuoto) {
  if (!window.XLSX) { toast("La libreria per Excel non si è caricata: ricaricate la pagina."); return null; }
  const s = vuoto ? {} : ((DX.st.kit || {})[d.id] || {}), c = s.campi || {}, wb = XLSX.utils.book_new();
  const istr = [[d.t], [], ["Base normativa", d.base], ["Chi lo redige", d.chi], ["Chi lo approva", d.appr], ["Cadenza", d.cad], ["Invio", d.invio || "—"], [],
    ...KIT_TESTA.map(([f, l]) => [l, c[f] || ""]), ["Stato", (KIT_STATI.find(x => x[0] === (s.stato || "")) || KIT_STATI[0])[1]], [],
    ["Come si compila", d.desc || "Una riga per elemento. Le colonne con valori ammessi sono elencate nel foglio «Valori ammessi»."], ["Nota", "Modello di lavoro generato da Compliance dyAInamic: da verificare, completare e approvare. Per gli invii valgono i formati ufficiali dell'autorità."]];
  const wi = XLSX.utils.aoa_to_sheet(istr); wi["!cols"] = [{ wch: 26 }, { wch: 90 }]; XLSX.utils.book_append_sheet(wb, wi, "Istruzioni");
  const amm = [["Foglio", "Colonna", "Valori ammessi"]];
  kitCols(d).forEach(([nome, col], fi) => {
    const R = vuoto ? (fi === 0 && d.righeBase ? d.righeBase : []) : ((s.righe || {})[fi] || []).filter(r => r.some(v => String(v || "").trim()));
    const ws = XLSX.utils.aoa_to_sheet([col.map(x => x[1]), ...R.map(r => col.map((_, i) => r[i] || ""))]);
    ws["!cols"] = col.map(x => ({ wch: x[2] || 16 })); ws["!autofilter"] = { ref: XLSX.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: Math.max(1, R.length), c: col.length - 1 } }) };
    XLSX.utils.book_append_sheet(wb, ws, nome.replace(/[\\/?*[\]:]/g, " ").slice(0, 31));
    col.forEach(x => { if (x[3]) amm.push([nome, x[1], x[3].join(" · ")]); });
  });
  if (amm.length > 1) { const wa = XLSX.utils.aoa_to_sheet(amm); wa["!cols"] = [{ wch: 20 }, { wch: 30 }, { wch: 80 }]; XLSX.utils.book_append_sheet(wb, wa, "Valori ammessi"); }
  return new Blob([XLSX.write(wb, { type: "array", bookType: "xlsx" })], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}
/* zip senza compressione (metodo store) con CRC32: basta per un .docx valido */
const KIT_CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const kitCrc = u => { let c = 0xFFFFFFFF; for (let i = 0; i < u.length; i++) c = KIT_CRC[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
function kitZip(files) {
  const enc = new TextEncoder(), parti = [], centr = []; let off = 0;
  const u16 = v => [v & 255, (v >>> 8) & 255], u32 = v => [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255];
  for (const [nome, testo] of files) {
    const n = enc.encode(nome), dati = enc.encode(testo), crc = kitCrc(dati);
    const loc = [...u32(0x04034b50), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(crc), ...u32(dati.length), ...u32(dati.length), ...u16(n.length), ...u16(0)];
    parti.push(new Uint8Array(loc), n, dati);
    centr.push(new Uint8Array([...u32(0x02014b50), ...u16(20), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(crc), ...u32(dati.length), ...u32(dati.length), ...u16(n.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(off)]), n);
    off += loc.length + n.length + dati.length;
  }
  const lc = centr.reduce((a, x) => a + x.length, 0);
  const fine = new Uint8Array([...u32(0x06054b50), ...u16(0), ...u16(0), ...u16(files.length), ...u16(files.length), ...u32(lc), ...u32(off), ...u16(0)]);
  return new Blob([...parti, ...centr, fine], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
}
function kitDocx(d, vuoto) {
  const s = vuoto ? {} : ((DX.st.kit || {})[d.id] || {}), c = s.campi || {};
  const x = t => String(t ?? "").replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "");
  const run = (t, o = {}) => `<w:r><w:rPr>${o.b ? "<w:b/>" : ""}${o.i ? "<w:i/>" : ""}${o.col ? `<w:color w:val="${o.col}"/>` : ""}<w:sz w:val="${o.sz || 22}"/></w:rPr><w:t xml:space="preserve">${x(t)}</w:t></w:r>`;
  const par = (t, o = {}) => `<w:p><w:pPr><w:spacing w:after="${o.dopo ?? 120}"/>${o.ind ? '<w:ind w:left="360"/>' : ""}</w:pPr>${run(t, o)}</w:p>`;
  const cella = (t, b, w) => `<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/></w:tcPr><w:p>${run(t, { b, sz: 20 })}</w:p></w:tc>`;
  const meta = [["Base normativa", d.base], ["Redige", d.chi], ["Approva", d.appr], ["Cadenza", d.cad], ...(d.invio && d.invio !== "—" ? [["Invio", d.invio]] : []), ...KIT_TESTA.map(([f, l]) => [l, c[f] || "…………………………"])];
  const bordi = '<w:tblBorders><w:top w:val="single" w:sz="4" w:color="BFBFBF"/><w:left w:val="single" w:sz="4" w:color="BFBFBF"/><w:bottom w:val="single" w:sz="4" w:color="BFBFBF"/><w:right w:val="single" w:sz="4" w:color="BFBFBF"/><w:insideH w:val="single" w:sz="4" w:color="BFBFBF"/><w:insideV w:val="single" w:sz="4" w:color="BFBFBF"/></w:tblBorders>';
  let body = par(d.t, { b: true, sz: 36, dopo: 200 }) + par(c.banca || "", { sz: 24, col: "555555", dopo: 240 })
    + `<w:tbl><w:tblPr><w:tblW w:w="9000" w:type="dxa"/>${bordi}</w:tblPr>${meta.map(([k, v]) => `<w:tr>${cella(k, true, 2600)}${cella(v, false, 6400)}</w:tr>`).join("")}</w:tbl>` + par("", { dopo: 120 });
  d.sez.forEach(([id, tit, tr], i) => {
    body += par(`${i + 1}. ${tit}`, { b: true, sz: 26, dopo: 80 });
    const testo = ((s.sez || {})[id] || "").trim();
    if (testo) testo.split(/\n/).forEach(r => { const b = /^\s*[-•*]\s+/.test(r); body += par(b ? "• " + r.replace(/^\s*[-•*]\s+/, "") : r, { ind: b }); });
    else body += par(`[Da compilare] ${tr}`, { i: true, col: "808080" });
  });
  body += par("", {}) + par("Modello generato da Compliance dyAInamic: da verificare, completare e approvare secondo le regole interne.", { i: true, sz: 18, col: "808080" });
  const doc = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1300" w:right="1300" w:bottom="1300" w:left="1300" w:header="700" w:footer="700" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  return kitZip([
    ["[Content_Types].xml", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'],
    ["_rels/.rels", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'],
    ["word/document.xml", doc]
  ]);
}
async function kitScarica(id, vuoto) {
  const d = kitDocs().find(x => x.id === id); if (!d) return;
  const blob = d.tipo === "xlsx" ? kitXlsx(d, vuoto) : kitDocx(d, vuoto); if (!blob) return;
  await kitSalvaFile(kitNomeFile(d, d.tipo, vuoto), blob);
}
async function kitIndice() {
  if (!window.XLSX) { toast("La libreria per Excel non si è caricata: ricaricate la pagina."); return; }
  const K = DX.st.kit || {}, rows = [["Documento", "Formato", "Base normativa", "Chi lo redige", "Chi lo approva", "Cadenza", "Invio all'autorità", "Stato", "Compilato %", "Owner", "Data di approvazione"],
    ...kitDocs().map(d => [d.t, d.tipo === "xlsx" ? "Excel" : "Word", d.base, d.chi, d.appr, d.cad, d.invio || "—", (KIT_STATI.find(x => x[0] === (K[d.id]?.stato || "")) || KIT_STATI[0])[1], kitPct(d), K[d.id]?.campi?.owner || "", K[d.id]?.campi?.data || ""])];
  const ws = XLSX.utils.aoa_to_sheet(rows); ws["!cols"] = [{ wch: 46 }, { wch: 9 }, { wch: 50 }, { wch: 26 }, { wch: 26 }, { wch: 40 }, { wch: 46 }, { wch: 14 }, { wch: 11 }, { wch: 22 }, { wch: 16 }];
  ws["!autofilter"] = { ref: XLSX.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: rows.length - 1, c: rows[0].length - 1 } }) };
  const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, "Documenti " + CX.nome.slice(0, 20));
  await kitSalvaFile(`${CX.nome.replace(/\W+/g, "_")} - elenco dei documenti richiesti.xlsx`, new Blob([XLSX.write(wb, { type: "array", bookType: "xlsx" })], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
}

/* ---------- eventi ---------- */
document.addEventListener("click", e => {
  const t = e.target.closest?.("[data-kitact]"); if (!t || !DX.st) return; const [a, id, fi, ri] = t.dataset.kitact.split("|");
  if (a === "apri") { DX.kitApri = id; DX.kitDa = DX.tab !== "modelli" ? DX.tab : null; window.scrollTo(0, 0); if (DX.tab === "modelli") render(); else location.hash = CX.id + "-modelli"; return; }
  if (a === "chiudi") { DX.kitApri = null; const da = DX.kitDa; DX.kitDa = null; if (da) { location.hash = CX.id + "-" + da; window.scrollTo(0, 0); } else render(); return; }
  if (a === "dl") { kitScarica(id, false); return; }
  if (a === "vuoto") { kitScarica(id, true); return; }
  if (a === "indice") { kitIndice(); return; }
  const d = kitDocs().find(x => x.id === id); if (!d) return; const s = kitSt(id);
  if (a === "riga") { kitRighe(d, s, +fi).push([]); dxSave(); render(); return; }
  if (a === "delriga") { const R = kitRighe(d, s, +fi); R.splice(+ri, 1); if (!R.length) R.push([]); dxSave(); render(); return; }
});
function kitAggPct() { const d = DX.kitApri && kitDocs().find(x => x.id === DX.kitApri); const el = document.getElementById("kit-pct"); if (d && el) { const p = kitPct(d); el.textContent = p + "% compilato"; const b = el.previousElementSibling?.querySelector("i"); if (b) b.style.width = p + "%"; } }
document.addEventListener("input", e => {
  const t = e.target, dd = t.dataset || {}; if (!DX.st) return;
  if (t.id === "kit-q") { DX.kq = t.value; const pos = t.selectionStart; render(); const n = document.getElementById("kit-q"); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (er) {} } return; }
  if (dd.kitf) { const [id, f] = dd.kitf.split("|"); const s = kitSt(id); (s.campi = s.campi || {})[f] = t.value; if (!s.stato) s.stato = "bozza"; dxSave(); kitAggPct(); return; }
  if (dd.kits) { const [id, x] = dd.kits.split("|"); const s = kitSt(id); (s.sez = s.sez || {})[x] = t.value; if (!s.stato) s.stato = "bozza"; dxSave(); kitAggPct(); return; }
  if (dd.kitc) { const [id, fi, ri, ci] = dd.kitc.split("|").map((v, i) => i ? +v : v); const d = kitDocs().find(x => x.id === id); if (!d) return; const s = kitSt(id), R = kitRighe(d, s, fi); (R[ri] = R[ri] || [])[ci] = t.value; if (!s.stato) s.stato = "bozza"; dxSave(); kitAggPct(); return; }
});
document.addEventListener("change", e => {
  const t = e.target, dd = t.dataset || {}; if (!DX.st) return;
  if (dd.kitstato) { kitSt(dd.kitstato).stato = t.value || undefined; dxSave(); render(); return; }
  if (dd.kitc && t.tagName === "SELECT") { kitAggPct(); }
  if (dd.kitf && t.type === "date") { const [id, f] = dd.kitf.split("|"); const s = kitSt(id); (s.campi = s.campi || {})[f] = t.value; dxSave(); kitAggPct(); }
});
