# Legal inventory analitica «IT e Digital || Cybersicurezza» (NIS2) e «Responsabilità amministrativa … D. Lgs. 231/01 || Modello
# Organizzativo 231» (08/12/2026, punto A6 del piano): doppia lettura (prima lettura + revisione indipendente) di
# - d.lgs. 138/2024 (artt. 1-44) e direttiva (UE) 2022/2555 (artt. 1-46 e allegati), fette N1-N6 in fonti/nis2/
# - d.lgs. 231/2001 (artt. 1-85) e d.lgs. 24/2023 (whistleblowing, artt. 1-25), fette M1-M4 in fonti/m231/
# Eseguito da adempimenti_ambiti.py dopo adempimenti_vigilanza_comune.py (usa ambito_analitico).
_PERI_BASE = {"banca": "Banche (enti creditizi)", "ip": "Istituti di pagamento", "aisp": "Prestatori di servizi di informazione sui conti",
    "imel": "IMEL", "bancoposta": "Bancoposta", "sim": "SIM", "sgr": "SGR e gestori", "sedi": "Sedi di negoziazione", "ccp_csd": "CCP e depositari centrali",
    "tr": "Repertori di dati", "drsp": "Fornitori di servizi di comunicazione dati", "casp": "Prestatori di servizi per le cripto-attività",
    "crowd": "Fornitori di servizi di crowdfunding", "cra": "Agenzie di rating", "bmk": "Amministratori di indici di riferimento",
    "assicurazione": "Imprese di assicurazione", "int_ass": "Intermediari assicurativi", "fondi_pensione": "Fondi pensione", "intermediari": "Intermediari finanziari (art. 106 TUB)"}

_AMBN = "IT e Digital||Cybersicurezza"
_LN = ambito_analitico("nis2", "N", _AMBN, "NIS",
    ["Ambito di applicazione, registrazione e rapporti con l'ACN", "Coordinamento con DORA e altre norme settoriali", "Governance e responsabilità degli organi",
     "Misure di gestione dei rischi per la sicurezza informatica", "Catena di approvvigionamento e fornitori", "Gestione e notifica degli incidenti",
     "Condivisione delle informazioni e vulnerabilità", "Vigilanza, esecuzione e sanzioni"],
    {"IT-decreto.legislativo-2024-09-04-138": "d.lgs. 138/2024 (recepimento NIS2)", "UE-32022L2555": "Direttiva (UE) 2022/2555 (NIS2)"}, versione="2026-12-08")
# Correzioni della revisione finale (A10, 08/12/2026: terza lettura indipendente sul testo delle fonti)
for _a in _LN["adempimenti"]:
    _r = _a.get("articolo", "")
    if _r.startswith("art. 3, c. 15"): _a["perimetri"] = ["banca", "sedi", "ccp_csd"]; _a["condizioni"] = []          # vale per tutti: è la verifica dell'esenzione
    if _r.startswith("art. 26"): _a["condizioni"] = list(dict.fromkeys((_a.get("condizioni") or []) + ["non_dora"]))  # art. 26 è nel Capo IV, escluso per i soggetti DORA (art. 3, c. 14)
    if _r.startswith("art. 43, c. 2") and not (_a.get("condizioni") or []): _a["condizioni"] = ["perimetro_non_nis"]  # nuovo art. 1, c. 8-bis d.l. 105/2019: solo soggetti del perimetro non essenziali/importanti
    if _r.startswith("art. 41, c. 2") and "su_individuazione_acn" in (_a.get("condizioni") or []): _a["condizioni"] = ["regime_transitorio_nis1"]
_LN["perimetri"] = [{"id": k, "nome": _PERI_BASE[k], "base": b, "regime": "completo", "nota": n} for k, b, n in [
    ("banca", "Allegato I, settore 3 (settore bancario)", "Enti creditizi: soggetti a DORA, che prevale per misure di sicurezza e notifiche (art. 3, c. 14, d.lgs. 138/2024)."),
    ("sedi", "Allegato I, settore 4 (infrastrutture dei mercati finanziari)", "Gestori di sedi di negoziazione: soggetti a DORA, che prevale per misure e notifiche."),
    ("ccp_csd", "Allegato I, settore 4 (infrastrutture dei mercati finanziari)", "Solo le controparti centrali: i depositari centrali non risultano nel settore 4 dell'Allegato I (da verificare sul testo dell'Allegato). Soggette a DORA.")]]
_LN["condizioni"] = {"soggetto_essenziale": "Soggetto essenziale (grande impresa dei settori dell'Allegato I o individuato dall'ACN)",
    "soggetto_importante": "Soggetto importante (soggetti NIS2 che non sono essenziali)",
    "non_dora": "Solo se DORA non si applica (per banche, sedi e CCP soggette a DORA prevalgono le regole DORA: art. 3, c. 14)",
    "soggetto_dora": "Per i soggetti a cui si applica DORA", "su_richiesta": "Su richiesta o decisione dell'ACN o dell'autorità",
    "indiretto": "Obbligo indiretto: la norma è rivolta all'autorità ma crea un onere per il soggetto",
    "facoltativo": "Facoltà (non un obbligo): da valutare", "su_individuazione_acn": "Solo se il soggetto è individuato dall'ACN",
    "perimetro_non_nis": "Soggetti del perimetro di sicurezza nazionale cibernetica non individuati come essenziali o importanti",
    "regime_transitorio_nis1": "Ex operatori di servizi essenziali (d.lgs. 65/2018), finché l'ACN non adotta i provvedimenti attuativi (art. 41, c. 2)"}
_LN["condizioni_spente"] = ["perimetro_non_nis", "regime_transitorio_nis1"]
_LN["da_analizzare"] = [
    "Direttiva (UE) 2022/2555: i blocchi art. 6 (definizioni), art. 17, art. 46 e Allegato I in biblioteca contengono la tavola di concordanza e non il testo: riscaricare da EUR-Lex e rileggere (la voce sui soggetti finanziari dell'Allegato I è coperta dall'Allegato I del d.lgs. 138/2024)",
    "Determinazioni del Direttore generale dell'ACN (registrazione, elenco dei soggetti, obblighi di base, notifica degli incidenti): non ancora in biblioteca; da scaricare dal sito ACN rispettando robots.txt e leggere con doppia lettura",
    "Regolamento di esecuzione (UE) 2024/2690 (misure tecniche e incidenti significativi per i fornitori digitali): non rilevante per banche soggette a DORA, da valutare per le società ICT del gruppo",
    "Imprese collegate (art. 3, c. 10, d.lgs. 138/2024): la deroga DORA del c. 14 non è estesa espressamente alle società strumentali ICT dei gruppi bancari: da valutare caso per caso",
]
_LN["nota"] = "Per banche, sedi di negoziazione e controparti centrali soggette a DORA non si applicano l'art. 17 e i Capi IV e V del d.lgs. 138/2024 (governance, misure, notifiche, elenco delle attività, vigilanza e sanzioni NIS: art. 3, c. 14); restano identificazione, registrazione sulla piattaforma ACN, aggiornamento dei dati e rapporti con l'ACN. Chi è esentato da DORA è escluso dall'intero decreto (art. 3, c. 15)."

_AMBM = "Responsabilità amministrativa delle persone giuridiche - D. Lgs. 231/01||Modello Organizzativo 231"
_ALIAS_M = {"modello_adottato": "enti_con_modello_231"}
_LM = ambito_analitico("m231", "M", _AMBM, "M231",
    ["Responsabilità dell'ente e presupposti", "Modello di organizzazione, gestione e controllo", "Organismo di vigilanza", "Reati presupposto: aree di rischio e presidi",
     "Sanzioni, misure cautelari e procedimento", "Whistleblowing: canali di segnalazione interni e gestione", "Whistleblowing: tutela del segnalante e riservatezza",
     "Whistleblowing: segnalazioni esterne, divulgazione e sanzioni"],
    {"IT-decreto.legislativo-2001-06-08-231": "d.lgs. 231/2001 (responsabilità amministrativa degli enti)", "IT-decreto.legislativo-2023-03-10-24": "d.lgs. 24/2023 (whistleblowing)"},
    alias=_ALIAS_M, versione="2026-12-08")
# Whistleblowing: banche e intermediari dei settori UE dei servizi finanziari sono tenuti anche sotto i 50 lavoratori (art. 2, c. 1, lett. q, n. 2,
# d.lgs. 24/2023): per i perimetri del sito le tre soglie alternative (almeno 50 lavoratori, settori UE, modello 231) sono sempre soddisfatte.
for _a in _LM["adempimenti"]:
    _c = _a.get("condizioni") or []
    if "settori_ue" in _c: _a["condizioni"] = [c for c in _c if c not in ("settori_ue", "almeno_50_lavoratori", "enti_con_modello_231")]
for _a in _LM["adempimenti"]:
    # gli artt. 6 e 7 sono due regimi di esonero che il modello deve coprire entrambi: non sono situazioni da spegnere (revisione finale A10)
    _a["condizioni"] = [c for c in (_a.get("condizioni") or []) if c not in ("soggetti_apicali", "soggetti_sottoposti")]
    if "25-octiesdecies" in _a.get("articolo", ""):   # il testo in biblioteca intitola l'articolo «Art. 25-duodevicies»
        _a["articolo"] = _a["articolo"].replace("25-octiesdecies", "25-duodevicies")
        for _p in _a.get("punti", []): _p["rif"] = _p.get("rif", "").replace("25-octiesdecies", "25-duodevicies")
_LM["perimetri"] = [{"id": k, "nome": n, "base": "art. 1, c. 2, d.lgs. 231/2001", "regime": "completo", "nota": "Ente fornito di personalità giuridica o società; soggetto del settore privato dei servizi finanziari ai fini del d.lgs. 24/2023."} for k, n in _PERI_BASE.items()]
_LM["condizioni"] = {"soggetti_apicali": "Reato commesso da soggetti in posizione apicale (art. 6)", "soggetti_sottoposti": "Reato commesso da soggetti sottoposti all'altrui direzione (art. 7)",
    "enti_con_modello_231": "L'ente ha adottato il modello 231", "ente_piccole_dimensioni": "Ente di piccole dimensioni (compiti dell'OdV all'organo dirigente)",
    "procedimento_231_pendente": "È in corso un procedimento per un illecito 231", "sentenza_di_condanna": "Dopo una sentenza di condanna dell'ente",
    "interdizione_applicata": "È stata applicata una sanzione interdittiva o una misura cautelare", "commissario_nominato": "Il giudice ha nominato un commissario giudiziale",
    "trasformazione": "Operazioni di trasformazione dell'ente", "fusione": "Operazioni di fusione", "scissione": "Operazioni di scissione",
    "cessione_azienda": "Cessione dell'azienda o di un ramo", "conferimento_azienda": "Conferimento dell'azienda", "sequestro_disposto": "È stato disposto un sequestro",
    "sanzione_pecuniaria_applicata": "È stata applicata una sanzione pecuniaria", "delitto_tentato": "Delitti tentati (art. 26)", "responsabilita_accertata": "Responsabilità dell'ente accertata",
    "sede_principale_in_italia": "Ente con sede principale in Italia", "operativita_estera": "Reati commessi all'estero (art. 4)", "societa_di_capitali": "Società di capitali",
    "su_richiesta": "Su richiesta dell'autorità o del giudice", "indiretto": "Obbligo indiretto: la norma è rivolta ad altri ma crea un onere per l'ente",
    "facoltativo": "Facoltà (non un obbligo): da valutare", "fino_249_lavoratori": "Enti fino a 249 lavoratori (canale condiviso)", "almeno_50_lavoratori": "Enti con almeno 50 lavoratori",
    "procedimento_disciplinare": "In caso di procedimento disciplinare basato sulla segnalazione", "risorse_condivise": "Canale o risorse condivise tra enti",
    "segnalazione_orale": "Segnalazioni raccolte in forma orale o con incontro diretto"}
_LM["condizioni_spente"] = ["procedimento_231_pendente", "sentenza_di_condanna", "interdizione_applicata", "commissario_nominato", "trasformazione", "fusione", "scissione",
    "cessione_azienda", "conferimento_azienda", "sequestro_disposto", "sanzione_pecuniaria_applicata", "delitto_tentato", "responsabilita_accertata", "operativita_estera", "fino_249_lavoratori"]
_LM["da_analizzare"] = [
    "d.lgs. 231/2001: verificare l'eventuale art. 25-undevicies (delitti contro gli animali, l. 82/2025) e la numerazione 25-octiesdecies/25-duodevicies sul testo vigente",
    "d.lgs. 231/2001: in biblioteca mancano gli artt. 25-bis.1 (industria e commercio), 25-quater.1 (mutilazione genitale), 25-octies.1 (strumenti di pagamento diversi dai contanti e trasferimento fraudolento di valori) e 25-octies.2 (richiamato dall'art. 13): riscaricare da Normattiva e leggere; il 25-octies.1 è molto rilevante per le banche",
    "Linee guida ABI per l'adozione dei modelli 231 nel settore bancario e Linee guida ANAC sui canali di segnalazione (delibera 311/2023): non ancora in biblioteca",
    "Circolare Banca d'Italia 285/2013, Parte Prima, Titolo IV, Cap. 3, Sez. VIII (sistemi interni di segnalazione delle violazioni, art. 52-bis TUB) e art. 48 d.lgs. 231/2007: coordinare con il whistleblowing del d.lgs. 24/2023",
]
