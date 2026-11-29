# Legal inventory, 29/11/2026: completamento dell'Antiriciclaggio (7 ambiti del framework del risk assessment) e Gestione reclami (2 ambiti).
# Eseguito da adempimenti_ambiti.py (usa P, A, lib, LIB, SRC, carica, estratto, pulisci). Tassonomia: SOLO gli ambiti del framework del sito.
AUT = SP / "biblioteca" / "testi_autorita"
for k, i, nome in [("R", "UE-32023R1113", "Reg. (UE) 2023/1113"), ("T", "IT-DLGS-1993-385", "TUB (d.lgs. 385/1993)"),
                   ("M", "UE-32017R0565", "Reg. delegato (UE) 2017/565"), ("D", "IT-DLGS-2010-28", "d.lgs. 28/2010")]:
    d, A_ = carica(i); SRC[k] = {"id": i, "nome": nome, "A": A_, "url": d.get("url", ""), "scaricato": d.get("scaricato_il", "")[:10]}
_AC = {}
def PA(fid, num, nome, sintesi, rif=None):
    """Punto normativo da un testo delle autorità (sezione/paragrafo/articolo), con estratto dal testo scaricato."""
    if fid not in _AC: _AC[fid] = json.loads((AUT / f"{fid}.json").read_text(encoding="utf-8"))
    d = _AC[fid]; a = next((x for x in d["articoli"] if x["num"] == num), None)
    r = rif or (re.sub(r" \(\d+\)", "", num) + (f" – {a.get('rubrica','').strip()}" if a and a.get("rubrica") and not a["rubrica"].startswith(".") else ""))
    return {"norma": nome, "rif": r, "testo": sintesi, "estratto": pulisci(a["testo"])[:1500] if a else "", "url": d.get("url", ""), "fonte_id": fid}
def PX(nome, rif, sintesi, url=""):
    """Punto senza testo in biblioteca (da scaricare): resta citato, l'estratto si aggiunge al prossimo scarico."""
    return {"norma": nome, "rif": rif, "testo": sintesi, "estratto": "", "url": url, "fonte_id": ""}
ORGD = "Disposizioni Banca d'Italia su organizzazione, procedure e controlli antiriciclaggio (26/3/2019)"
CONS = "Disposizioni Banca d'Italia sulla conservazione e messa a disposizione dei dati (24/3/2020)"
SOSI = "Istruzioni UIF per la rilevazione e segnalazione delle operazioni sospette"
IND = "Provvedimento UIF sugli indicatori di anomalia (12/5/2023)"
COGG = "Istruzioni UIF sulle comunicazioni oggettive (28/3/2019)"
EBAR = "Orientamenti EBA su politiche e controlli per le misure restrittive (EBA/GL/2024/14 e 15)"
TRASP = "Disposizioni Banca d'Italia sulla trasparenza, Sezione XI"
GLR = "Orientamenti congiunti ESMA/EBA sulla gestione dei reclami"
ABF = "Disposizioni Banca d'Italia sull'Arbitro Bancario Finanziario"
CICR = "Delibera CICR n. 275/2008"
ORG2019, CONS2020, UIFSOS, UIFIND, UIFCO, EBAGL = "CONSOB-a79d71a190", "CONSOB-1f4163206b", "UIF-1d9be5dd44", "UIF-66b4c9bf0f", "UIF-14af5b2eb9", "EBA-662af4a682"
TRASPID, GLRID, ABFID, CICRID, IVASSID = "BDI-e1d607dd5f", "EBA-91366213c9", "BDI-a86e1fdf30", "BDI-a0316f9f96", "IVASS-5b0593034a"

def estendi(amb, macro, ad):
    L = LIB[amb]; L["macro"] += [{"id": m, "titolo": t} for m, t in macro]; L["adempimenti"] += ad; L["versione"] = "2026-11-29"

# ---------------- Obblighi di conservazione: le disposizioni Banca d'Italia del 2020 ----------------
estendi("Antiriciclaggio||Obblighi di conservazione", [("CO-M2", "Dati da conservare e da mettere a disposizione delle autorità"), ("CO-M3", "Esternalizzazione e vicende societarie")], [
  A("CO-04", "CO-M2", "Conservare i dati di rapporti e operazioni richiesti dalla Banca d'Italia", "conserva|archivio", [], [
     PA(CONS2020, "Art. 3", CONS, "Copia dei documenti di adeguata verifica e, per rapporti e operazioni, punto operativo, date, importo, divisa, causale e mezzo di pagamento")]),
  A("CO-05", "CO-M2", "Conservare con sistemi informatizzati accessibili, integri e non alterabili", "conserva|archivio", [], [
     PA(CONS2020, "Art. 4", CONS, "Sistemi informatizzati: accessibilità completa e tempestiva alle autorità, acquisizione tempestiva, integrità, non alterabilità, prevenzione delle perdite")]),
  A("CO-06", "CO-M2", "Rendere disponibili i dati a Banca d'Italia e UIF secondo gli standard (estrazioni o archivio standardizzato)", "archivio|conserva", [], [
     PA(CONS2020, "Art. 5", CONS, "Dati da rendere disponibili: rapporti (numero, settore) e operazioni da 5.000 euro con causale, importo, contante, punto operativo"),
     PA(CONS2020, "Art. 6", CONS, "Modalità scelta (estrazioni o archivio standardizzato) indicata nella policy antiriciclaggio; variazioni comunicate alla Banca d'Italia entro 30 giorni")]),
  A("CO-07", "CO-M3", "Esternalizzare la conservazione solo con un accordo scritto e restandone responsabili", "esternalizz|conserva", [], [
     PA(CONS2020, "Art. 9", CONS, "Fornitori idonei, responsabilità che resta alla banca, accordo con livelli di servizio e continuità; possibile centro servizi di gruppo")]),
  A("CO-08", "CO-M3", "Garantire la conservazione in caso di cessioni, fusioni, scissioni o cessazione dell'attività", "conserva", [], [
     PA(CONS2020, "Art. 10", CONS, "Obblighi in capo al cedente fino all'efficacia dell'operazione; disponibilità dei dati per dieci anni anche se si cessa l'attività")]),
])

# ---------------- Gestione Operazioni Sospette: processo, responsabile, istruzioni e indicatori UIF ----------------
estendi("Antiriciclaggio||Gestione Operazioni Sospette", [("SOS-M2", "Procedura interna e responsabile delle segnalazioni"), ("SOS-M3", "Individuazione e valutazione delle anomalie"), ("SOS-M4", "Rapporti con la UIF")], [
  A("SOS-04", "SOS-M2", "Comunicare senza ritardo le operazioni anomale al responsabile delle segnalazioni", "segnalazione|anomal", [], [
     P("L", "36", "2", None, "Il responsabile della dipendenza o dell'ufficio comunica senza ritardo le operazioni sospette al titolare della funzione o al delegato"),
     PA(UIFSOS, "Sezione II (5)", SOSI, "Procedura interna di segnalazione: obbligatoria per chi non è persona fisica, proporzionata e documentata")]),
  A("SOS-05", "SOS-M2", "Nominare il responsabile delle segnalazioni con requisiti adeguati e comunicarlo alla UIF", "responsabile.*segnalaz|delegat", [], [
     PA(ORG2019, "Sezione II (10)", ORGD, "Delega deliberata dall'organo di supervisione strategica, sentito l'organo di controllo; indipendenza, nessuna responsabilità operativa; nomina e revoca comunicate alla UIF"),
     PA(UIFSOS, "Sezione I (4)", SOSI, "Referente SOS sul portale Infostat-UIF: conserva i documenti, risponde alla UIF, è disponibile ai controlli")]),
  A("SOS-06", "SOS-M3", "Individuare le anomalie con criteri basati sul rischio e, per i canali a distanza, con procedure automatiche", "anomal|monitoragg|alert", [], [
     PA(UIFSOS, "Sezione II (4)", SOSI, "Criteri di selezione dell'operatività basati sul rischio, uso di tutte le informazioni disponibili ed esame continuo dell'operatività"),
     PA(UIFIND, "Art. 6", IND, "Procedure interne tempestive e riservate; strumenti di selezione automatica; obbligatori per i canali telefonici e telematici")]),
  A("SOS-07", "SOS-M3", "Esaminare le anomalie con gli indicatori UIF e documentare l'esito della valutazione", "anomal|valutaz", [], [
     PA(UIFSOS, "Sezione III (4)", SOSI, "Vaglio preliminare, correlazione tra soggetto, operatività e controparti; la valutazione può escludere il sospetto"),
     PA(UIFIND, "Art. 3", IND, "Gli indicatori aiutano ma non bastano da soli: né la loro presenza obbliga a segnalare né la loro assenza esclude il sospetto")]),
  A("SOS-08", "SOS-M3", "Segnalare a prescindere dall'importo, anche operazioni rifiutate, tentate o regolate presso altri intermediari", "segnalazione", [], [
     PA(UIFIND, "Art. 5", IND, "Segnalazione a prescindere dall'importo, anche per operazioni non concluse, tentate o regolate presso altri; analisi per tutta la durata del rapporto")]),
  A("SOS-09", "SOS-M4", "Compilare segnalazioni complete e pertinenti e collaborare con la UIF con la massima tempestività", "segnalazione", [], [
     PA(UIFSOS, "Sezione IV (2)", SOSI, "La segnalazione rappresenta in modo completo gli elementi soggettivi e oggettivi del sospetto, con dati chiari, coerenti e aggiornati"),
     PA(UIFSOS, "Sezione VI (2)", SOSI, "Massima tempestività, niente condotte dilatorie; valutare se reiterare una segnalazione su soggetti già segnalati")]),
  A("SOS-10", "SOS-M2", "Mantenere riservate le comunicazioni interne e l'identità di chi partecipa alla segnalazione", "riservat|segnalazione", [], [
     PA(UIFSOS, "Sezione V (2)", SOSI, "Riservatezza delle comunicazioni interne anche in caso di esternalizzazione; nessun riferimento che identifichi le persone coinvolte")]),
  A("SOS-11", "SOS-M4", "Gestire le sospensioni disposte dalla UIF e i flussi di ritorno", "segnalazione|sospension", [], [
     PA(UIFSOS, "Sezione VII (2)", SOSI, "La UIF può sospendere operazioni sospette non ancora eseguite: la banca fornisce subito le informazioni necessarie"),
     PA(UIFSOS, "Sezione VIII (2)", SOSI, "Esiti delle segnalazioni e schede di feedback via PEC, almeno semestrali: da usare per migliorare la collaborazione"),
     P("L", "41", "3", None, "Il flusso di ritorno è coperto dallo stesso divieto di comunicazione ai clienti e ai terzi")]),
  A("SOS-12", "SOS-M2", "Nel gruppo, conferire e gestire la delega accentrata delle segnalazioni", "segnalazione|gruppo", [], [
     PA(ORG2019, "Sezione III (11)", ORGD, "Delega al responsabile SOS della capogruppo formalizzata e comunicata alla UIF; pochi livelli intermedi, celerità e riservatezza")]),
])

# ---------------- Contrasto al finanziamento del terrorismo: trasferimenti di fondi e misure restrittive ----------------
estendi("Antiriciclaggio||Contrasto al finanziamento del terrorismo", [("FT-M2", "Dati che accompagnano i trasferimenti di fondi"), ("FT-M3", "Presidi sulle misure restrittive")], [
  A("FT-03", "FT-M2", "Accompagnare i trasferimenti di fondi con i dati completi dell'ordinante e del beneficiario", "bonific|trasferiment|pagament", [], [
     P("R", "4", None, None, "Il prestatore dell'ordinante assicura nome, conto, indirizzo/documento (o data e luogo di nascita) ed eventuale LEI dell'ordinante e i dati del beneficiario")]),
  A("FT-04", "FT-M2", "Controllare i trasferimenti in arrivo e decidere se eseguire, rifiutare o sospendere quelli con dati mancanti", "bonific|trasferiment|pagament", [], [
     P("R", "7", None, None, "Procedure efficaci per accertare campi incompleti o dati mancanti, anche con monitoraggio durante o dopo i trasferimenti"),
     P("R", "8", None, None, "Procedure basate sul rischio per eseguire, rifiutare o sospendere; richiesta dei dati mancanti; misure verso i prestatori inadempienti ricorrenti"),
     PA(ORG2019, "Sezione II (12)", ORGD, "Procedure conformi agli orientamenti congiunti sui trasferimenti di fondi e segnalazioni alla Banca d'Italia")]),
  A("FT-05", "FT-M2", "Considerare i dati mancanti nella valutazione del sospetto e nella segnalazione alla UIF", "segnalazione|bonific", [], [
     P("R", "9", None, None, "La mancanza o incompletezza dei dati è un elemento da valutare ai fini della segnalazione di operazione sospetta")]),
  A("FT-06", "FT-M3", "Governare il rischio di violare le misure restrittive: ruolo degli organi e valutazione dell'esposizione", "liste|sanzion|embargo", [], [
     PA(EBAGL, "par. 4.1", EBAR, "L'organo di amministrazione approva e controlla il quadro di governo sulle misure restrittive e nomina un responsabile"),
     PA(EBAGL, "par. 4.2", EBAR, "Valutazione periodica dell'esposizione alle misure restrittive per clienti, prodotti, aree geografiche e canali")]),
  A("FT-07", "FT-M3", "Filtrare clienti e trasferimenti sulle liste, analizzare gli alert e sospendere o congelare quando serve", "liste|screening|alert|sanzion", [], [
     PA(EBAGL, "par. 4.1 (2)", EBAR, "Screening della clientela e dei trasferimenti di fondi sulle liste aggiornate, con sistema calibrato e dati definiti"),
     PA(EBAGL, "par. 4.2 (2)", EBAR, "Analisi degli alert con due diligence, verifica di proprietà e controllo indiretti, tentativi di aggiramento"),
     PA(EBAGL, "par. 4.3.1", EBAR, "Sospensione dei trasferimenti e congelamento quando l'alert è confermato; comunicazioni alle autorità")]),
])

# ---------------- Organizzazione e presidi antiriciclaggio (ambito nuovo) ----------------
lib("Antiriciclaggio||Organizzazione e presidi antiriciclaggio", "ORG", [
  ("ORG-M1", "Policy, approccio basato sul rischio e presidi minimi"), ("ORG-M2", "Ruolo degli organi aziendali"), ("ORG-M3", "Funzione antiriciclaggio"),
  ("ORG-M4", "Revisione interna, rete distributiva e formazione"), ("ORG-M5", "Autovalutazione dei rischi"), ("ORG-M6", "Gruppo")], [
  A("ORG-01", "ORG-M1", "Adottare presidi, controlli e procedure proporzionati per mitigare i rischi di riciclaggio", "presidi|procedur", [], [
     P("L", "16", "1", None, "Presidi, controlli e procedure adeguati alla natura e dimensione; approccio globale di gruppo"),
     PA(ORG2019, "Sezione I (10)", ORGD, "Sistema organizzativo e di controllo con ruoli chiari e procedure per adeguata verifica, segnalazione e conservazione")]),
  A("ORG-02", "ORG-M1", "Approvare e aggiornare la policy antiriciclaggio", "policy", [], [
     PA(ORG2019, "Sezione II (8)", ORGD, "Policy motivata sulle scelte organizzative, di adeguata verifica e di conservazione; autovalutazione periodica; misure coerenti con l'esposizione")]),
  A("ORG-03", "ORG-M1", "Garantire i presidi minimi: funzione antiriciclaggio, responsabile delle segnalazioni, revisione interna", "presidi|funzione antiriciclaggio", [], [
     PA(ORG2019, "Sezione III (8)", ORGD, "Funzione di controllo per i presidi AML, responsabilità SOS formalizzata, revisione interna sull'assetto antiriciclaggio")]),
  A("ORG-04", "ORG-M2", "Organo di supervisione strategica: indirizzi, policy, alto rischio e nomine", "organ|consiglio", [], [
     PA(ORG2019, "Sezione II (9)", ORGD, "Approva indirizzi e policy, istituisce la funzione, fissa i principi per la clientela ad alto rischio, nomina i responsabili AML e SOS")]),
  A("ORG-05", "ORG-M2", "Organo di gestione: attuare le politiche, le procedure, i sistemi informativi e la procedura di segnalazione", "organ|direzione", [], [
     PA(ORG2019, "Sezione III (9)", ORGD, "Attua gli indirizzi, cura i controlli e i sistemi informativi, definisce la procedura SOS e gli strumenti per le operazioni anomale")]),
  A("ORG-06", "ORG-M2", "Organo di controllo: vigilare sui presidi e far correggere le carenze", "collegio|organ", [], [
     PA(ORG2019, "Sezione IV (4)", ORGD, "Valuta le procedure di adeguata verifica, conservazione e segnalazione, analizza le carenze ed è sentito sulle nomine")]),
  A("ORG-07", "ORG-M3", "Istituire una funzione antiriciclaggio indipendente, con risorse adeguate e accesso a tutte le informazioni", "funzione antiriciclaggio", [], [
     P("L", "16", "2", "b", "Funzione antiriciclaggio, responsabile e revisione indipendente secondo i requisiti delle autorità"),
     PA(ORG2019, "Sezione I - par. 1.1", ORGD, "Funzione indipendente, riferisce agli organi, non attribuibile alla revisione interna, personale adeguato e formato")]),
  A("ORG-08", "ORG-M3", "Svolgere i compiti della funzione: verifiche continue, nuovi prodotti, sistemi informativi, dati aggregati e relazione annuale", "funzione antiriciclaggio|verific", [], [
     PA(ORG2019, "Sezione I - par. 1.2", ORGD, "Identifica le norme, verifica processi e controlli, valuta in anticipo i nuovi prodotti, verifica i sistemi informativi, conduce l'autovalutazione")]),
  A("ORG-09", "ORG-M3", "Nominare un responsabile antiriciclaggio indipendente e senza responsabilità operative", "responsabile antiriciclaggio", [], [
     PA(ORG2019, "Sezione I - par. 1.3", ORGD, "Requisiti di indipendenza, autorevolezza e professionalità; nomina e revoca motivate; riporta direttamente agli organi")]),
  A("ORG-10", "ORG-M3", "Esternalizzare i controlli antiriciclaggio solo con un accordo scritto e un referente interno", "esternalizz", [], [
     PA(ORG2019, "Sezione I - par. 1.4", ORGD, "La responsabilità resta alla banca; referente interno; accordo con livelli di servizio, flussi informativi e riservatezza")]),
  A("ORG-11", "ORG-M4", "Revisione interna: verificare periodicamente adeguata verifica, conservazione e segnalazioni e seguire le correzioni", "revisione interna|audit", [], [
     PA(ORG2019, "Sezione III (10)", ORGD, "Controlli sistematici anche ispettivi, pianificati in base al rischio, follow-up e relazione annuale agli organi")]),
  A("ORG-12", "ORG-M4", "Presidiare la rete distributiva: regole di condotta, strumenti, formazione e monitoraggio", "rete|agent|consulent", [], [
     PA(ORG2019, "Sezione IV (5)", ORGD, "Regole antiriciclaggio nei contratti, strumenti operativi, formazione specifica e monitoraggio costante della rete")]),
  A("ORG-13", "ORG-M4", "Formare il personale in modo continuo e approvare ogni anno la relazione sulla formazione", "formazione", [], [
     PA(ORG2019, "Sezione V (3)", ORGD, "Programmi organici, preparazione specifica per chi è a contatto con i clienti e per la funzione AML, relazione annuale all'organo di gestione")]),
  A("ORG-14", "ORG-M5", "Condurre l'autovalutazione: rischio inerente, vulnerabilità e rischio residuo per linea di business", "autovalutazione|risk assessment", [], [
     P("L", "15", "2", None, "Procedure oggettive per analizzare e valutare i rischi, considerando clientela, aree geografiche, canali e prodotti"),
     PA(ORG2019, "Sezione I (14)", ORGD, "Metodologia: rischio inerente, vulnerabilità, rischio residuo e azioni di rimedio"),
     PA(ORG2019, "Sezione III (15)", ORGD, "Fattori minimi di rischio inerente e fonti esterne (valutazioni nazionali e sovranazionali, GAFI, liste)"),
     PA(ORG2019, "Sezione IV (6)", ORGD, "Vulnerabilità dei presidi su scala di quattro valori, anche con le indicazioni delle funzioni di controllo"),
     PA(ORG2019, "Sezione V (4)", ORGD, "Rischio residuo dalla matrice inerente × vulnerabilità e livello complessivo ponderato")]),
  A("ORG-15", "ORG-M5", "Approvare e attuare le azioni di rimedio sui rischi residui", "autovalutazione|rimedio", [], [
     PA(ORG2019, "Sezione VII (2)", ORGD, "Azioni proposte dall'organo di gestione e approvate dall'organo di supervisione strategica, attuate tramite la funzione AML")]),
  A("ORG-16", "ORG-M5", "Aggiornare l'autovalutazione ogni anno e inviarla alla Banca d'Italia entro il 30 aprile", "autovalutazione", [], [
     PA(ORG2019, "Sezione VIII (2)", ORGD, "Aggiornamento annuale, invio entro il 30 aprile dell'anno successivo, aggiornamento tempestivo per nuovi rischi o cambiamenti rilevanti")]),
  A("ORG-17", "ORG-M6", "Capogruppo: approccio globale al rischio, metodologia e standard comuni di gruppo", "gruppo|capogruppo", [], [
     PA(ORG2019, "Sezione I (11)", ORGD, "Metodologia di gruppo, condivisione delle informazioni, standard comuni di adeguata verifica, conservazione e segnalazione"),
     PA(ORG2019, "Sezione II (11)", ORGD, "Funzione antiriciclaggio accentrata o flussi verso il responsabile di gruppo e accesso alle banche dati")]),
])

# ---------------- Obblighi di comunicazione (ambito nuovo) ----------------
lib("Antiriciclaggio||Obblighi di comunicazione", "COM", [("COM-M1", "Comunicazioni oggettive alla UIF"), ("COM-M2", "Comunicazioni degli organi di controllo"), ("COM-M3", "Dati aggregati alla UIF")], [
  A("COM-01", "COM-M1", "Inviare ogni mese alla UIF le comunicazioni oggettive sulle operazioni in contante", "comunicazion.*oggettiv|contant", [], [
     P("L", "47", "1", None, "Trasmissione periodica alla UIF di dati su operazioni a rischio individuate con criteri oggettivi"),
     PX(COGG, "Art. 3", "Comunicazione mensile delle movimentazioni in contante da 10.000 euro nel mese solare (anche con più operazioni da 1.000 euro); comunicazione negativa se non ce ne sono", "https://uif.bancaditalia.it")]),
  A("COM-02", "COM-M1", "Usare le comunicazioni oggettive nelle valutazioni sul sospetto e conoscere quando escludono la segnalazione", "comunicazion.*oggettiv|segnalazione", [], [
     P("L", "47", "3", None, "La UIF individua le operazioni, le modalità e i casi in cui la comunicazione oggettiva esclude la segnalazione di operazione sospetta"),
     PX(COGG, "Art. 4", "La comunicazione oggettiva esclude la segnalazione solo se l'operazione non è collegata ad altre operatività sospette e il cliente non è ad alto rischio")]),
  A("COM-03", "COM-M2", "Organo di controllo: comunicare le operazioni sospette e le violazioni gravi alle autorità", "collegio|organ", [], [
     P("L", "46", "1", "a", "Comunicare senza ritardo al legale rappresentante o al delegato le operazioni potenzialmente sospette"),
     P("L", "46", "1", "b", "Comunicare senza ritardo alle autorità di vigilanza le violazioni gravi, ripetute, sistematiche o plurime")]),
  A("COM-04", "COM-M3", "Trasmettere ogni mese alla UIF i dati aggregati sull'operatività (S.AR.A.)", "segnalazioni aggregate|SARA", [], [
     PA(ORG2019, "Sezione I - par. 1.2", ORGD, "Tra i compiti della funzione antiriciclaggio: trasmettere mensilmente alla UIF i dati aggregati sull'operatività complessiva")]),
])

# ---------------- Gestione del contante (ambito nuovo) ----------------
lib("Antiriciclaggio||Gestione del contante", "CONT", [("CONT-M1", "Limiti al contante, assegni e libretti"), ("CONT-M2", "Divieto di conti e prodotti anonimi"), ("CONT-M3", "Comunicazione delle infrazioni al MEF")], [
  A("CONT-01", "CONT-M1", "Eseguire i trasferimenti di contante oltre soglia solo con le modalità di legge e rilevare i frazionamenti", "contant|versament|prelev", [], [
     P("L", "49", "1", None, "Divieto di trasferire contante o titoli al portatore da 3.000 euro tra soggetti diversi, anche frazionando; ammesso solo tramite banche e intermediari con disposizione accettata per iscritto")]),
  A("CONT-02", "CONT-M1", "Rispettare le regole su assegni e libretti: non trasferibilità, girate e libretti nominativi", "assegn|librett", [], [
     P("L", "49", "5", None, "Assegni da 1.000 euro con beneficiario e clausola di non trasferibilità"),
     P("L", "49", "6", None, "Assegni all'ordine del traente girabili solo per l'incasso a banca o Poste"),
     P("L", "49", "7", None, "Assegni circolari e vaglia con beneficiario e clausola di non trasferibilità"),
     P("L", "49", "12", None, "Solo libretti di deposito nominativi; vietato trasferire libretti al portatore")]),
  A("CONT-03", "CONT-M2", "Non aprire né usare conti, libretti o moneta elettronica anonimi o con intestazione fittizia", "anonim|intestazion", [], [
     P("L", "50", "1", None, "Divieto di aprire conti o libretti anonimi o con intestazione fittizia e di emettere moneta elettronica anonima"),
     P("L", "50", "2", None, "Divieto di usare conti, libretti o moneta elettronica anonimi aperti all'estero")]),
  A("CONT-04", "CONT-M3", "Comunicare al MEF entro 30 giorni le infrazioni su contante, assegni e libretti", "infrazion|MEF|contant", [], [
     P("L", "51", "1", None, "Comunicazione al MEF entro 30 giorni delle infrazioni agli artt. 49 e 50 di cui si ha notizia, anche da parte dell'organo di controllo"),
     P("L", "51", "2", None, "Per assegni e libretti comunica la banca che li accetta in versamento e quella che li estingue")]),
])

# ---------------- Gestione reclami: Disposizioni per la gestione dei reclami (ambito nuovo) ----------------
lib("Gestione reclami||Disposizioni per la gestione dei reclami", "REC", [("REC-M1", "Politica e organizzazione"), ("REC-M2", "Trattazione e risposta al cliente"), ("REC-M3", "Analisi, rendicontazione e reporting"), ("REC-M4", "Servizi di investimento e distribuzione assicurativa")], [
  A("REC-01", "REC-M1", "Approvare e riesaminare la politica di trattazione dei reclami", "reclam.*polic|polic.*reclam", [], [
     PA(TRASPID, "Sezione XI - par. 3", TRASP, "Politica approvata e riesaminata dall'organo di supervisione strategica, formalizzata e accessibile al personale"),
     PA(GLRID, "Orientamento 1", GLR, "Politica scritta, approvata dall'alta direzione e messa a disposizione del personale")]),
  A("REC-02", "REC-M1", "Affidare i reclami a un ufficio indipendente dalle funzioni commerciali e gestire i conflitti di interesse", "ufficio reclami|reclam", [], [
     PA(TRASPID, "Sezione XI - par. 3", TRASP, "Responsabile o ufficio indipendente dalla commercializzazione; interazione con le altre funzioni e presidi sui conflitti di interesse"),
     PA(GLRID, "Orientamento 2", GLR, "Funzione di gestione dei reclami che indaga in modo equo e individua i conflitti di interesse"),
     PA(CICRID, "Art. 4", CICR, "Presso l'intermediario opera un ufficio reclami o un responsabile della funzione")]),
  A("REC-03", "REC-M2", "Offrire canali gratuiti (posta, e-mail, PEC), confermare la ricezione e pubblicare le informazioni sul sito", "reclam|sito", [], [
     PA(TRASPID, "Sezione XI - par. 3", TRASP, "Inoltro con posta ordinaria, e-mail e PEC, conferma di ricezione, informazioni sul sito, gratuità dell'interazione"),
     PA(GLRID, "Orientamento 6", GLR, "Informazioni scritte sul processo, pubblicate in modo accessibile, chiare e aggiornate; cliente tenuto informato")]),
  A("REC-04", "REC-M2", "Registrare ogni reclamo e documentare l'istruttoria e le misure adottate", "registr|reclam", [], [
     PA(TRASPID, "Sezione XI - par. 3", TRASP, "Registrazione degli elementi essenziali di ogni reclamo e delle misure a favore del cliente; documentazione del processo"),
     PA(GLRID, "Orientamento 3", GLR, "Registro interno dei reclami, ad esempio elettronico e sicuro")]),
  A("REC-05", "REC-M2", "Rispondere entro 60 giorni (15 giornate lavorative per i pagamenti), con linguaggio chiaro e l'indicazione di ABF e ADR", "rispost|reclam", [], [
     PA(TRASPID, "Sezione XI - par. 3", TRASP, "Tempi massimi 60 giorni (pagamenti 15 giornate lavorative, al massimo 35 con risposta interlocutoria); se infondato, motivazioni e indicazione dell'ABF"),
     PA(GLRID, "Orientamento 7", GLR, "Raccolta di tutte le evidenze, linguaggio semplice, risposta senza ritardi e spiegazione completa con le vie di ricorso")]),
  A("REC-06", "REC-M3", "Analizzare i reclami nel continuo per individuare e rimuovere le cause ricorrenti, anche su altri prodotti", "reclam|analisi", [], [
     PA(TRASPID, "Sezione XI - par. 3", TRASP, "Analisi continua dei dati per individuare criticità ricorrenti e valutare se riguardano anche altri prodotti"),
     PA(GLRID, "Orientamento 5", GLR, "Analisi delle cause profonde, estensione ad altri processi e prodotti, correzione")]),
  A("REC-07", "REC-M3", "Relazione annuale dell'ufficio reclami, riferire agli organi e pubblicare il rendiconto annuale", "relazion|rendicont|reclam", [], [
     PA(TRASPID, "Sezione XI - par. 3", TRASP, "Relazione annuale dell'ufficio; la funzione di conformità riferisce agli organi su reclami, pronunce ABF, criticità e adeguatezza; rendiconto pubblicato sul sito"),
     PA(GLRID, "Orientamento 4", GLR, "Informazioni su reclami e loro gestione alle autorità o all'ombudsman")]),
  A("REC-08", "REC-M1", "Formare il personale che gestisce i reclami e i call center", "formazione|reclam", [], [
     PA(TRASPID, "Sezione XI - par. 3", TRASP, "Formazione adeguata del personale preposto ai reclami e ai call center")]),
  A("REC-09", "REC-M4", "Servizi di investimento: politica, funzione e registro dei reclami secondo MiFID", "reclam|investiment", [], [
     P("M", "26", None, None, "Politiche e procedure efficaci e trasparenti, registro dei reclami, funzione dedicata, comunicazione chiara e indicazione delle vie di ricorso")]),
  A("REC-10", "REC-M4", "Distribuzione assicurativa: gestire i reclami come intermediario (sezione D) e informare le compagnie", "reclam|assicurat|polizz", [], [
     PA(IVASSID, "Art. 10 sexies (2)", "Regolamento ISVAP n. 24/2008", "La banca intermediaria gestisce i reclami di sua competenza secondo la politica e trasmette alle compagnie i dati su numero, oggetto ed esito", rif="Art. 10-sexies")]),
])

# ---------------- Gestione reclami: Disciplina delle Alternative Dispute Resolution (ambito nuovo) ----------------
lib("Gestione reclami||Disciplina delle Alternative Dispute Resolution", "ADR", [("ADR-M1", "Adesione ai sistemi e informativa ai clienti"), ("ADR-M2", "Procedimento ed esecuzione delle decisioni")], [
  A("ADR-01", "ADR-M1", "Aderire all'Arbitro Bancario Finanziario e comunicarlo alla Banca d'Italia", "ABF|arbitr", [], [
     P("T", "128-bis", "1", None, "Le banche aderiscono a sistemi di risoluzione stragiudiziale delle controversie con la clientela"),
     PA(ABFID, "Sezione II (2)", ABF, "Adesione obbligatoria, condizione per l'attività; comunicazione scritta alla Banca d'Italia, anche tramite l'associazione")]),
  A("ADR-02", "ADR-M1", "Informare i clienti del diritto di ricorrere all'ABF nella documentazione e nei contratti", "ABF|trasparenza|contratt", [], [
     PA(ABFID, "Sezione VII - par. 3", ABF, "Informativa sulle procedure di ricorso nei documenti di trasparenza; diritto non rinunciabile, da prevedere nel contratto se ci sono clausole compromissorie")]),
  A("ADR-03", "ADR-M2", "Gestire il reclamo che precede il ricorso all'ABF", "reclam|ABF", [], [
     PA(CICRID, "Art. 4", CICR, "Il ricorso all'ABF è preceduto da un reclamo all'intermediario")]),
  A("ADR-04", "ADR-M2", "Partecipare al procedimento ABF con controdeduzioni e documentazione nei termini", "ABF|ricors", [], [
     PA(ABFID, "Sezione VI - par. 1", ABF, "Avvio del procedimento: ricorso del cliente, trasmissione all'intermediario e termini per le controdeduzioni")]),
  A("ADR-05", "ADR-M2", "Eseguire le decisioni dell'ABF e comunicarne l'attuazione, per evitare la pubblicità dell'inadempimento", "ABF|decision", [], [
     PA(ABFID, "Sezione VI - par. 4", ABF, "Comunicazione delle azioni di attuazione entro il termine; l'inadempimento o la mancata cooperazione sono pubblicati sul sito ABF per 5 anni e sulla home page della banca per 6 mesi")]),
  A("ADR-06", "ADR-M1", "Servizi di investimento: aderire all'Arbitro per le Controversie Finanziarie e informarne i clienti", "ACF|arbitr|investiment", [], [
     PX("Regolamento Consob n. 19602/2016 (ACF)", "artt. 15-16", "Obbligo di adesione all'ACF per gli intermediari e di informare i clienti nella documentazione e nel sito (testo da aggiungere alla biblioteca)", "https://www.acf.consob.it/")]),
  A("ADR-07", "ADR-M2", "Tenere conto della mediazione obbligatoria per le controversie bancarie e finanziarie", "mediazion|controvers", [], [
     P("D", "5", "1", None, "Per i contratti bancari, finanziari e assicurativi il tentativo di mediazione è condizione di procedibilità della causa")]),
])
