# Legal inventory, 29/11/2026: Trasparenza e tutela del consumatore (4 ambiti del framework) e Contrasto all'usura (2 ambiti).
# Eseguito da adempimenti_ambiti.py dopo adempimenti_aml_reclami.py (usa P, PA, PX, A, lib, LIB, SRC, carica).
for k, i, nome in [("U", "IT-L-1996-108", "L. 108/1996 (usura)"), ("E", "IT-decreto.legislativo-2022-05-27-82", "d.lgs. 82/2022 (accessibilità)")]:
    d, A_ = carica(i); SRC[k] = {"id": i, "nome": nome, "A": A_, "url": d.get("url", ""), "scaricato": d.get("scaricato_il", "")[:10]}
TR = "Disposizioni Banca d'Italia sulla trasparenza (testo integrale)"; TRI = "BDI-TRASP-2009-TESTO"
TEGM = "Istruzioni Banca d'Italia per la rilevazione dei TEGM (usura)"; TEGMI = "BDI-USURA-ISTR-TEGM"

lib("Trasparenza e tutela del consumatore||Adempimenti organizzativi in materia di trasparenza", "TRO", [
  ("TRO-M1", "Principi e procedure interne"), ("TRO-M2", "Prodotti, personale e controlli")], [
  A("TRO-01", "TRO-M1", "Informare i clienti in modo corretto, chiaro ed esauriente in ogni documento", "trasparenz|document", [], [
     PA(TRI, "Sezione I - par. 1.2", TR, "Informazioni corrette, chiare, esaurienti e adeguate al mezzo di comunicazione"),
     PA(TRI, "Sezione I - par. 1.3", TR, "Documenti redatti in modo chiaro, con caratteri leggibili e struttura che agevola la comprensione")]),
  A("TRO-02", "TRO-M1", "Presidiare trasparenza e correttezza con accorgimenti organizzativi in ogni fase del rapporto", "trasparenz|procedur", [], [
     P("T", "127", None, None, "Le Autorità esercitano i poteri avendo riguardo a trasparenza e correttezza e possono dettare disposizioni su organizzazione e controlli"),
     PA(TRI, "Sezione XI", TR, "Accorgimenti organizzativi per un'attenzione costante a trasparenza e correttezza, anche nelle politiche di remunerazione del personale")]),
  A("TRO-03", "TRO-M2", "Valutare i prodotti prima dell'offerta e aggiornare documenti, procedure e controlli", "prodott|catalogo|POG", [], [
     PA(TRI, "Sezione XI - par. 2", TR, "Valutazione dei prodotti (comprensibilità, conformità, coerenza dei costi), controlli sul rispetto delle regole, aggiornamento della documentazione")]),
  A("TRO-04", "TRO-M2", "Formare il personale e allineare la remunerazione della rete alla correttezza verso i clienti", "formazione|remunerazion|rete", [], [
     PA(TRI, "Sezione XI", TR, "Politiche e prassi di remunerazione del personale e degli intermediari del credito coerenti con la tutela dei clienti")]),
  A("TRO-05", "TRO-M2", "Assicurare la verificabilità del rispetto delle regole per i controlli della Banca d'Italia", "controll|ispezion", [], [
     P("T", "128", "1", None, "La Banca d'Italia può acquisire informazioni e documenti ed eseguire ispezioni sul rispetto del Titolo VI"),
     PA(TRI, "Sezione X", TR, "Poteri di controllo della Banca d'Italia sul rispetto della disciplina di trasparenza")]),
])

lib("Trasparenza e tutela del consumatore||Tutela del consumatore", "TUC", [
  ("TUC-M1", "Pubblicità e informazione precontrattuale"), ("TUC-M2", "Contratti"), ("TUC-M3", "Comunicazioni alla clientela"), ("TUC-M4", "Offerta a distanza e fuori sede"), ("TUC-M5", "Credito ai consumatori e immobiliare")], [
  A("TUC-01", "TUC-M1", "Pubblicizzare tassi, prezzi e condizioni, compreso il TEGM per i finanziamenti", "pubblicit|foglio informativo|condizion", [], [
     P("T", "116", "1", None, "Rendere noti in modo chiaro tassi, prezzi e condizioni economiche, incluse mora e valute; pubblicizzare il TEGM per i finanziamenti")]),
  A("TUC-02", "TUC-M1", "Mettere a disposizione guide pratiche e fogli informativi datati, aggiornati e coerenti con il contratto", "foglio informativo|guida", [], [
     PA(TRI, "Sezione II - par. 2", TR, "Guide pratiche (es. conto corrente, mutuo, ABF) a disposizione dei clienti"),
     PA(TRI, "Sezione II - par. 3", TR, "Fogli informativi con informazioni sull'intermediario e sul prodotto, datati, aggiornati e coerenti con il contratto")]),
  A("TUC-03", "TUC-M1", "Rendere riconoscibili gli annunci pubblicitari e rinviare ai fogli informativi", "pubblicit|annunc", [], [
     PA(TRI, "Sezione II - par. 5", TR, "Annunci riconoscibili come tali, con il rinvio ai fogli informativi per le condizioni contrattuali")]),
  A("TUC-04", "TUC-M1", "Consegnare su richiesta copia del contratto e il documento di sintesi prima della firma", "contratt|copia|sintesi", [], [
     PA(TRI, "Sezione II - par. 6", TR, "Copia completa del contratto o documento di sintesi prima della conclusione, su richiesta del cliente"),
     PA(TRI, "Sezione II - par. 7", TR, "Documento di sintesi personalizzato, frontespizio del contratto, con le condizioni nello stesso ordine del foglio informativo")]),
  A("TUC-05", "TUC-M2", "Redigere i contratti per iscritto, consegnarne un esemplare e indicarvi tutti i tassi e le condizioni", "contratt", [], [
     P("T", "117", "1", None, "Contratti per iscritto con esemplare al cliente (a pena di nullità, c. 3)"),
     P("T", "117", "4", None, "Indicare tasso, ogni prezzo e condizione, compresi gli oneri di mora"),
     PA(TRI, "Sezione III - par. 2", TR, "Forma e conclusione dei contratti, anche con firma elettronica"),
     PA(TRI, "Sezione III - par. 3", TR, "Contenuto: tassi, commissioni, spese anche per le comunicazioni; nulle le clausole di rinvio agli usi")]),
  A("TUC-06", "TUC-M2", "Garantire il recesso senza penalità dai contratti a tempo indeterminato e l'estinzione anticipata dei mutui senza penali", "recesso|estinzion|portabilit", [], [
     P("T", "120-bis", None, None, "Recesso in ogni momento dai contratti a tempo indeterminato, senza penalità e senza spese"),
     P("T", "120-ter", None, None, "Nulle le penali di estinzione anticipata dei mutui per l'acquisto o la ristrutturazione dell'abitazione"),
     P("T", "120-quater", None, None, "Portabilità: surrogazione senza oneri per il cliente e nei tempi di legge"),
     PA(TRI, "Sezione III - par. 5", TR, "Recesso dai contratti a tempo indeterminato e tempi massimi di chiusura del rapporto")]),
  A("TUC-07", "TUC-M3", "Proporre le modifiche unilaterali solo con giustificato motivo e con la formula «Proposta di modifica unilaterale del contratto»", "modific|variazion", [], [
     P("T", "118", "1", None, "Modifica unilaterale solo se pattuita con clausola specifica e con giustificato motivo; nei contratti di durata non sui tassi"),
     P("T", "118", "2", None, "Comunicazione espressa con la formula evidenziata e preavviso minimo di due mesi; diritto di recesso senza spese"),
     PA(TRI, "Sezione IV - par. 2", TR, "Variazioni contrattuali secondo l'art. 118 TUB")]),
  A("TUC-08", "TUC-M3", "Inviare almeno una volta l'anno le comunicazioni periodiche e consegnare entro 90 giorni la documentazione richiesta", "comunicazion|rendicont|estratto conto", [], [
     P("T", "119", "4", None, "Diritto del cliente di ottenere copia della documentazione sulle operazioni degli ultimi dieci anni, entro novanta giorni"),
     PA(TRI, "Sezione IV - par. 3.1", TR, "Comunicazione analitica almeno annuale con rendiconto e documento di sintesi; approvata se non contestata entro 60 giorni"),
     PA(TRI, "Sezione IV - par. 4", TR, "Richiesta di documentazione su singole operazioni"),
     P("T", "127-bis", "1", None, "Nessuna spesa per le comunicazioni di legge inviate con strumenti telematici o su supporto durevole non cartaceo")]),
  A("TUC-09", "TUC-M4", "Offerta a distanza e fuori sede: pubblicare documenti sul sito, informare prima della stipula, niente comunicazioni non richieste", "distanza|online|fuori sede", [], [
     PA(TRI, "Sezione II - par. 4", TR, "Offerta fuori sede: consegna dei documenti informativi e informazioni sul soggetto incaricato"),
     PA(TRI, "Sezione V - par. 2.2", TR, "Guide e fogli informativi pubblicati sul sito e informativa precontrattuale con le tecniche a distanza"),
     PA(TRI, "Sezione V - par. 2.3", TR, "Limiti alle comunicazioni non richieste"),
     PA(TRI, "Sezione V - par. 3", TR, "Stipula del contratto a distanza")]),
  A("TUC-10", "TUC-M5", "Credito ai consumatori: pubblicità con esempio rappresentativo, informazioni precontrattuali (SECCI), TAEG e merito creditizio", "credito al consumo|SECCI|TAEG|prestit", [], [
     PA(TRI, "Sezione VII - par. 4.1", TR, "Pubblicità con le informazioni di base e l'esempio rappresentativo"),
     PA(TRI, "Sezione VII - par. 4.2.2", TR, "Informazioni europee di base sul credito ai consumatori (SECCI) prima della conclusione"),
     PA(TRI, "Sezione VII - par. 4.3", TR, "Valutazione del merito creditizio del consumatore")]),
  A("TUC-11", "TUC-M5", "Credito immobiliare ai consumatori: PIES, assistenza al consumatore, merito creditizio e gestione dell'inadempimento", "mutuo|PIES|immobiliar", [], [
     PA(TRI, "Sezione VI-bis - par. 5.2.2", TR, "Informazioni personalizzate tramite il PIES"),
     PA(TRI, "Sezione VI-bis - par. 5.2.3", TR, "Assistenza al consumatore per comprendere il contratto"),
     PA(TRI, "Sezione VI-bis - par. 5.3", TR, "Valutazione del merito creditizio"),
     PA(TRI, "Sezione VI-bis - par. 8", TR, "Inadempimento del consumatore: procedure e tolleranza prima dell'escussione")]),
])

lib("Trasparenza e tutela del consumatore||Servizi al consumatore", "SEC", [("SEC-M1", "Conti di pagamento e conto di base"), ("SEC-M2", "Servizi di pagamento")], [
  A("SEC-01", "SEC-M1", "Conti di pagamento: Documento informativo sulle spese, ICC e riepilogo annuale delle spese", "conto|ICC|spese", [], [
     PA(TRI, "Sezione II - par. 8.1", TR, "Indicatore dei costi complessivi nel Documento informativo sulle spese e nel Riepilogo delle spese")]),
  A("SEC-02", "SEC-M1", "Offrire il conto di base ai consumatori con le caratteristiche di legge", "conto di base|conto", [], [
     P("T", "126-noviesdecies", None, None, "Obbligo di offrire ai consumatori il conto di base"),
     PA(TRI, "Sezione III - par. 4", TR, "Conto di base con le caratteristiche del TUB e del decreto MEF; offerta anche tramite un conto gratuito equivalente")]),
  A("SEC-03", "SEC-M2", "Servizi di pagamento: informazioni prima del contratto quadro e sulle singole operazioni", "pagament|bonific|carte", [], [
     P("T", "126-quater", "1", None, "Contenuti e modalità delle informazioni sui servizi di pagamento, chiare e comprensibili, comprese tutte le spese"),
     PA(TRI, "Sezione VI - par. 4.1.1", TR, "Informazioni precontrattuali minime su intermediario, servizio, spese, comunicazioni, tutela e reclami")]),
  A("SEC-04", "SEC-M2", "Modificare il contratto quadro con proposta e preavviso di due mesi", "modific|pagament", [], [
     P("T", "126-sexies", "1", None, "Modifiche del contratto quadro proposte con almeno due mesi di anticipo"),
     PA(TRI, "Sezione II - par. 5.2", TR, "Proposta scritta con la formula «Proposta di modifica del contratto» e diritto di recesso")]),
  A("SEC-05", "SEC-M2", "Inviare le comunicazioni sulle operazioni di pagamento e applicare solo le spese ammesse", "pagament|comunicazion|spese", [], [
     PA(TRI, "Sezione II - par. 6 (2)", TR, "Comunicazioni alla clientela sulle operazioni di pagamento"),
     PA(TRI, "Sezione II - par. 8", TR, "Spese ammesse per i servizi di pagamento")]),
])

lib("Trasparenza e tutela del consumatore||Accessibilità e inclusione finanziaria", "ACC", [("ACC-M1", "Accessibilità dei servizi bancari (European Accessibility Act)")], [
  A("ACC-01", "ACC-M1", "Progettare e fornire i servizi bancari ai consumatori in modo accessibile alle persone con disabilità", "accessibil|disabil|sito|app", [], [
     P("E", "3", "2", None, "I servizi devono rispettare i requisiti di accessibilità delle sezioni III e IV dell'allegato I"),
     P("E", "12", None, None, "Il fornitore progetta i servizi accessibili, pubblica le informazioni sull'accessibilità e corregge le non conformità")]),
  A("ACC-02", "ACC-M1", "Documentare l'eventuale onere sproporzionato o modifica sostanziale", "accessibil", [], [
     P("E", "13", None, None, "Deroghe solo per modifica sostanziale o onere sproporzionato, valutati e documentati dall'operatore")]),
  A("ACC-03", "ACC-M1", "Conoscere le sanzioni per i servizi non accessibili", "accessibil|sanzion", [], [
     P("E", "24", "1", None, "Sanzione amministrativa da 5.000 a 40.000 euro per i servizi non conformi")]),
])

lib("Contrasto all'usura||Disposizioni in materia di usura", "USU", [("USU-M1", "Soglia d'usura e verifiche sui tassi")], [
  A("USU-01", "USU-M1", "Non pattuire né applicare tassi oltre la soglia d'usura della categoria di operazione", "usura|tass|soglia", [], [
     P("U", "1", None, None, "Reato di usura (art. 644 c.p.): interessi o vantaggi usurari; la legge fissa il limite oltre il quale sono sempre usurari"),
     P("U", "2", "4", None, "La soglia è data dal TEGM della categoria aumentato secondo la legge (un quarto più quattro punti, con margine massimo di otto punti)")]),
  A("USU-02", "USU-M1", "Verificare con procedure e controlli che tutti gli oneri del finanziamento restino sotto soglia, anche in caso di mora", "usura|controll|tass", [], [
     PA(TEGMI, "Sezione I (2)", TEGM, "Oneri da includere nel calcolo del tasso effettivo globale secondo le istruzioni della Banca d'Italia")]),
])

lib("Contrasto all'usura||Obblighi informativi - Usura", "USI", [("USI-M1", "Pubblicità e segnalazione dei tassi")], [
  A("USI-01", "USI-M1", "Affiggere in ogni dipendenza l'avviso con le categorie di operazioni e i TEGM in vigore", "usura|avviso|TEGM", [], [
     P("U", "2", "3", None, "Avviso ben visibile in sede e in ogni dipendenza con la classificazione delle operazioni e i tassi rilevati"),
     P("T", "116", "1", None, "Pubblicizzare il TEGM per le operazioni di finanziamento")]),
  A("USI-02", "USI-M1", "Segnalare ogni trimestre alla Banca d'Italia i tassi effettivi globali praticati", "usura|segnalaz|TEGM", [], [
     PA(TEGMI, "Sezione I (2)", TEGM, "Rilevazione trimestrale dei tassi per categoria omogenea e classe di importo"),
     PA(TEGMI, "Sezione II (2)", TEGM, "Invio tramite INFOSTAT con le regole tecniche di segnalazione")]),
])


# ---------------- Approfondimento 29/11/2026 (sera): Codice del consumo, credito ai consumatori nel TUB, servizi di pagamento, ADR del consumo ----------------
for k, i, nome in [("C", "IT-DLGS-2005-206", "Codice del consumo (d.lgs. 206/2005)"), ("S", "IT-DLGS-2010-11", "d.lgs. 11/2010 (servizi di pagamento)")]:
    d, A_ = carica(i); SRC[k] = {"id": i, "nome": nome, "A": A_, "url": d.get("url", ""), "scaricato": d.get("scaricato_il", "")[:10]}
estendi("Trasparenza e tutela del consumatore||Tutela del consumatore", [("TUC-M6", "Pratiche commerciali e clausole contrattuali (Codice del consumo)")], [
  A("TUC-12", "TUC-M6", "Non adottare pratiche commerciali scorrette, ingannevoli o aggressive", "vendit|commercial|campagn|pubblicit", [], [
     P("C", "20", None, None, "Divieto di pratiche commerciali scorrette: contrarie alla diligenza professionale e idonee a falsare le scelte del consumatore"),
     P("C", "21", None, None, "Pratiche ingannevoli: informazioni false o presentate in modo da indurre in errore"),
     P("C", "24", None, None, "Pratiche aggressive: molestie, coercizione o indebito condizionamento"),
     P("C", "26", None, None, "Pratiche considerate in ogni caso aggressive")]),
  A("TUC-13", "TUC-M6", "Eliminare dai contratti con i consumatori le clausole vessatorie", "contratt|clausol", [], [
     P("C", "33", None, None, "Clausole vessatorie: significativo squilibrio a carico del consumatore; elenco delle clausole presunte vessatorie"),
     P("C", "34", None, None, "Criteri di valutazione della vessatorietà"),
     P("C", "36", None, None, "Nullità delle clausole vessatorie, contratto valido per il resto")]),
  A("TUC-14", "TUC-M5", "Credito ai consumatori nel TUB: informazioni per il confronto, merito creditizio approfondito, contratto, recesso e rimborso anticipato", "credito al consumo|prestit|finanziament", [], [
     P("T", "124", "1", None, "Informazioni precontrattuali per confrontare le offerte"),
     P("T", "124-bis", "1", None, "Valutazione approfondita del merito creditizio prima del contratto"),
     P("T", "125-bis", "1", None, "Contratto su supporto durevole con le informazioni stabilite dalla Banca d'Italia"),
     P("T", "125-quater", "1", None, "Recesso in ogni momento dai contratti a tempo indeterminato, preavviso massimo di un mese"),
     P("T", "125-sexies", "1", None, "Rimborso anticipato con riduzione del costo totale del credito")]),
  A("TUC-15", "TUC-M5", "Pubblicità del credito corretta, chiara e non ingannevole", "pubblicit|credito", [], [
     P("T", "120-octies", "1", None, "Annunci sui contratti di credito corretti, chiari e non ingannevoli")]),
  A("TUC-16", "TUC-M3", "Cessione di crediti: informare i debitori ceduti secondo le regole del 2025 (direttiva SMD)", "cession|debitor", [], [
     PA(TRI, "Sezione VII - par. 4 (2)", TR, "Informativa ai debitori ceduti dopo la cessione del credito e comunicazioni del gestore"),
     PA("BDI-TRASP-2025-PROVV", "Premessa", "Provvedimento Banca d'Italia dell'11/2/2025 (trasparenza)", "Modifiche alle disposizioni per recepire la direttiva (UE) 2021/2167 su gestori e acquirenti di crediti")]),
])
estendi("Trasparenza e tutela del consumatore||Servizi al consumatore", [("SEC-M3", "Operazioni non autorizzate e strumenti di pagamento")], [
  A("SEC-06", "SEC-M3", "Proteggere le credenziali e gestire il blocco degli strumenti di pagamento", "carte|credenzial|blocco|frod", [], [
     P("S", "8", None, None, "Obblighi del prestatore: credenziali non accessibili a terzi, nessun invio non richiesto, strumenti per la comunicazione e il blocco"),
     P("S", "7", None, None, "Obblighi dell'utente: uso conforme e comunicazione senza indugio di smarrimento, furto o uso non autorizzato")]),
  A("SEC-07", "SEC-M3", "Rimborsare entro la giornata operativa successiva le operazioni non autorizzate e provare l'autenticazione", "frod|disconosc|rimbors", [], [
     P("S", "9", None, None, "Diritto alla rettifica se l'utente comunica senza indugio (entro 13 mesi)"),
     P("S", "10", None, None, "Onere della prova a carico del prestatore: autenticazione, registrazione, assenza di malfunzionamenti"),
     P("S", "11", None, None, "Rimborso immediato, al più tardi entro la giornata operativa successiva, salvo sospetto fondato di frode comunicato alla Banca d'Italia"),
     P("S", "12", None, None, "Limiti di responsabilità dell'utente: nessuna perdita dopo la comunicazione, franchigia salvo dolo o colpa grave")]),
  A("SEC-08", "SEC-M1", "Trasferire i conti di pagamento nei tempi e con le modalità di legge", "trasferiment|portabilit|conto", [], [
     P("T", "126-quinquiesdecies", None, None, "Servizio di trasferimento del conto di pagamento tra prestatori")]),
])
estendi("Gestione reclami||Disciplina delle Alternative Dispute Resolution", [], [
  A("ADR-08", "ADR-M1", "Indicare sul sito e nelle condizioni generali gli organismi ADR a cui la banca aderisce", "ADR|sito|condizion", [], [
     P("C", "141-sexies", None, None, "Obbligo di informare i consumatori sugli organismi ADR, con l'indirizzo del sito, sul sito web e nelle condizioni generali")]),
])

# ---------------- Cosa resta da analizzare (si vede nel sito, riquadro Legal inventory) ----------------
DA_ANALIZZARE = {
  "Antiriciclaggio||Obblighi di comunicazione": ["Istruzioni UIF sulle comunicazioni oggettive: il testo scaricato è illeggibile (codifica del PDF), da riscaricare", "Provvedimento UIF sulle segnalazioni antiriciclaggio aggregate (S.AR.A.): non in biblioteca"],
  "Antiriciclaggio||Organizzazione e presidi antiriciclaggio": ["Aggiornamento 2023 delle disposizioni Banca d'Italia (esponente responsabile per l'antiriciclaggio): non in biblioteca", "Orientamenti EBA sul responsabile antiriciclaggio (EBA/GL/2022/05)"],
  "Antiriciclaggio||Contrasto al finanziamento del terrorismo": ["d.lgs. 109/2007: letti solo gli artt. 5 e 7; restano gli obblighi su risorse economiche e segnalazioni al Comitato"],
  "Antiriciclaggio||Gestione del contante": ["Comunicazioni e FAQ del MEF sui limiti al contante"],
  "Gestione reclami||Disciplina delle Alternative Dispute Resolution": ["Regolamento Consob n. 19602/2016 sull'ACF: non in biblioteca"],
  "Gestione reclami||Disposizioni per la gestione dei reclami": ["Orientamenti EIOPA sulla gestione dei reclami da parte degli intermediari assicurativi: il testo scaricato è incompleto (solo le pagine iniziali)"],
  "Trasparenza e tutela del consumatore||Tutela del consumatore": ["TUB artt. 120-quinquies ss. (credito immobiliare): letti tramite le disposizioni Banca d'Italia, manca la lettura diretta degli articoli", "Provvedimento Banca d'Italia dell'11/2/2025: in biblioteca c'è solo la premessa, non le singole modifiche"],
  "Trasparenza e tutela del consumatore||Servizi al consumatore": ["TUB art. 126-noviesdecies (conto di base): articolo non presente nel testo del TUB in biblioteca", "d.lgs. 11/2010: restano gli obblighi su esecuzione, tempi e responsabilità per operazioni non eseguite (artt. 20-25)"],
  "Trasparenza e tutela del consumatore||Accessibilità e inclusione finanziaria": ["Allegato I del d.lgs. 82/2022 (requisiti tecnici) e linee guida AgID"],
  "Contrasto all'usura||Disposizioni in materia di usura": ["Istruzioni TEGM: letto solo l'impianto generale, non il dettaglio degli oneri inclusi ed esclusi", "Orientamenti della Banca d'Italia su interessi di mora e usura"],
}
for amb, xs in DA_ANALIZZARE.items():
    if amb in LIB: LIB[amb]["da_analizzare"] = xs
