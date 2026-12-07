# Legal inventory analitica «Vigilanza prudenziale || Obbligazioni garantite» (07/12/2026): doppia lettura (prima lettura + revisione
# indipendente) di legge 130/1999 Titolo I-bis (artt. 7-bis e ss.), d.lgs. 190/2021 artt. 2-4, CRR art. 129, Circ. Banca d'Italia 285/2013
# Parte Terza Cap. 3, direttiva (UE) 2019/2162. Fette e revisioni in biblioteca/adempimenti_ambiti/fonti/obg/.
_AMBO = "Vigilanza prudenziale||Obbligazioni garantite"
_LO = ambito_analitico("obg", "O", _AMBO, "OBG",
    ["Programma di emissione e autorizzazione", "Attivi idonei e aggregato di copertura", "Requisiti di copertura, riserva di liquidità e derivati",
     "Marchio e informativa agli investitori", "Governo, gestione dei rischi e controlli", "Società cessionaria, segregazione e crisi dell'emittente",
     "Vigilanza, segnalazioni e sanzioni", "Trattamento prudenziale (CRR art. 129)"],
    {"IT-legge-1999-04-30-130": "Legge 130/1999 (Titolo I-bis, obbligazioni bancarie garantite)", "IT-decreto.legislativo-2021-11-05-190": "d.lgs. 190/2021",
     "UE-32013R0575": "Reg. (UE) 575/2013 (CRR)", "UE-32019L2162": "Direttiva (UE) 2019/2162 (obbligazioni garantite)"},
    cap285={"O2": "Parte Terza, Cap. 3"})
_LO["condizioni"] = {"emittente_obg": "La banca emette o intende emettere obbligazioni bancarie garantite", "cedente": "Banca che cede gli attivi alla società cessionaria",
    "finanziatrice": "Banca che finanzia la società cessionaria", "capogruppo": "Per la capogruppo o il livello consolidato del gruppo", "su_richiesta": "Su richiesta o decisione dell'autorità",
    "scadenze_estensibili": "Programmi con strutture a scadenza estensibile", "programma_preesistente": "Programmi autorizzati prima dell'8 luglio 2022",
    "obg_legacy": "OBG emesse prima dell'8 luglio 2022 (regime transitorio)", "gruppo_infragruppo": "Strutture di OBG raggruppate infragruppo", "crisi": "In caso di insolvenza o risoluzione dell'emittente"}
_LO["da_analizzare"] = [
    "Legge 130/1999: il testo in biblioteca termina all'art. 7-octiesdecies; verificare su Normattiva eventuali articoli successivi del Titolo I-bis (marchio, sanzioni) e leggerli",
    "DM MEF 14/12/2006 n. 310 (attuazione dell'art. 7-bis): in biblioteca solo i titoli degli articoli; da riscaricare e verificare se ancora vigente dopo il d.lgs. 190/2021",
    "Opzioni nazionali della direttiva 2019/2162 (artt. 13, 15, 16): confermare le scelte italiane sul testo della legge 130/1999 e della Circ. 285",
    "Segnalazioni di vigilanza sulle OBG (Circ. 272/286 Banca d'Italia) e Reg. delegato (UE) 2022/786: da leggere nell'ambito «Obblighi informativi - Vigilanza»",
]
