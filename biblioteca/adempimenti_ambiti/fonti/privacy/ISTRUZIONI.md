# Analisi analitica: tematica «{TEMA}» (banca italiana)

Sei un analista di compliance bancaria. Devi leggere INTEGRALMENTE il testo della tua fetta (file `fonte_SX.txt`) e tradurlo,
**parte per parte** (ogni blocco `=== NUM: …` è un articolo, una sezione o un paragrafo; un file può contenere più fonti: ogni fonte
inizia con una riga `FONTE_ID:`), in obblighi e adempimenti per una banca. Scrivi in italiano semplice e preciso.

## Cosa produrre
Un solo file JSON `out_SX.json` (nella stessa cartella) con questa forma:
```json
{"fetta": "SX", "voci": [ ... ], "esclusi": [ {"num": "...", "motivo": "..."} ]}
```
Ogni elemento di `voci` è **un obbligo distinto** (un articolo o paragrafo può dare più voci se contiene obblighi diversi, es. commi diversi):
```json
{
 "fonte_id": "il FONTE_ID della fonte a cui appartiene il blocco",
 "num": "chiave ESATTA del blocco, copiata da '=== NUM: …'",
 "comma": "per le leggi e i regolamenti (decreti, regolamenti UE): numero del comma/paragrafo come appare nel testo (es. '2', '1-bis'); per i provvedimenti delle autorità ''",
 "ambito": "UNO degli ambiti indicati nel compito (copiato esattamente)",
 "macro": "gruppo breve (es. 'Approccio basato sul rischio', 'Identificazione del cliente', 'Titolare effettivo', 'Misure rafforzate', 'Controllo costante', 'Segnalazione', 'Conservazione', 'Comunicazioni oggettive', 'Congelamento', 'Trasferimenti di fondi', 'Limiti al contante', 'Organi aziendali', 'Funzione antiriciclaggio', 'Autovalutazione', 'Formazione', 'Gruppo')",
 "obbligo": "cosa prescrive la norma, fedele al testo, 1-3 frasi, con numeri/termini esatti (giorni, importi, formule)",
 "adempimento": "titolo imperativo di cosa deve fare la banca (max 14 parole), es. 'Inviare almeno una volta l'anno il rendiconto e il documento di sintesi'",
 "azioni": ["2-5 azioni operative concrete (procedura, modulo, sistema, controllo, formazione)"],
 "processi": ["codici dei processi bancari impattati, SOLO dal file processi.txt, es. 'P072'"],
 "uffici": ["funzioni coinvolte, es. 'Compliance', 'Organizzazione', 'Rete commerciale', 'IT', 'Legale', 'Marketing', 'Crediti', 'Sistemi di pagamento'"],
 "evidenze": ["documenti o controlli che dimostrano l'adempimento, es. 'fogli informativi datati e archiviati', 'log di invio delle comunicazioni'"],
 "termini": "scadenze/tempi previsti dalla norma (es. 'almeno annuale', 'preavviso 2 mesi'), oppure ''",
 "destinatari": "a chi si applica: 'tutti i clienti' | 'consumatori' | 'consumatori e microimprese' | 'clienti al dettaglio' | altro",
 "parole": "espressione regolare semplice (minuscole, alternative con |) per riconoscere le attività di processo collegate, es. 'foglio informativo|pubblicit'",
 "rischio": "conseguenza dell'inosservanza se la norma la indica (es. nullità del contratto, sanzione), altrimenti ''"
}
```
`esclusi`: le parti senza obblighi per la banca (definizioni, fonti normative, abrogazioni, indici, rinvii, frammenti duplicati o
illeggibili, norme rivolte solo ad altri soggetti come i confidi o la Banca d'Italia), ciascuna con il motivo in poche parole.
**Ogni NUM della fetta deve comparire o in `voci` o in `esclusi`.**

## Regole
- Leggi tutto il testo, non solo l'inizio dei blocchi. Non inventare obblighi che il testo non contiene; se una parte rinvia ad altra
  norma, scrivi l'obbligo come rinvio e mettilo comunque.
- Il testo può contenere note a piè di pagina e numeri di pagina mescolati: ignorali, ma usa le note se aggiungono obblighi.
- Alcuni blocchi hanno chiavi strane per errori di lettura del PDF (es. 'Sezione II - par. 4.1.2' dentro la Sezione VI): usa comunque la
  chiave esatta e deduci il contenuto dal testo.
- Ambito: usa solo gli ambiti elencati nel compito, con le regole lì indicate.
- Escludi con il motivo le norme rivolte solo ad autorità, organismi o altri soggetti; tieni ciò che obbliga una banca.
- Testi in inglese (orientamenti EBA): scrivi tutto in italiano.
- Processi: scegli 1-4 codici pertinenti dal file processi.txt (es. P007 definizione policy aziendali, P069 anagrafe clienti, P070/P071 relazione e supporto al cliente, P068 campagne commerciali, P063/P064 internet e mobile banking, P120 progettazione e sviluppo ICT, P155 acquisti, P161 distribuzione dei dati,
  P129-P133 risorse umane, P131 formazione: controlla sempre i nomi esatti in processi.txt …).
  Controlla i codici nel file: non inventarli.
- Scrivi il JSON valido (UTF-8, virgolette doppie). Verifica alla fine con `python3 -c "import json;json.load(open('out_SX.json'))"`
  e controlla che tutti i NUM siano coperti con uno script che confronta le chiavi del file fonte con voci+esclusi.
- Non modificare altri file. Rispondi alla fine con una riga: numero di voci, numero di esclusi, eventuali dubbi.
