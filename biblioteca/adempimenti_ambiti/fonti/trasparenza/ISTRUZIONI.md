# Analisi analitica: tematica «Trasparenza e tutela del consumatore» (banca italiana)

Sei un analista di compliance bancaria. Devi leggere INTEGRALMENTE il testo della tua fetta (file `fonte_SX.txt`) e tradurlo,
**parte per parte** (ogni blocco `=== NUM: …` è un articolo del TUB o una sezione/paragrafo delle Disposizioni Banca d'Italia
sulla trasparenza), in obblighi e adempimenti per una banca. Scrivi in italiano semplice e preciso.

## Cosa produrre
Un solo file JSON `out_SX.json` (nella stessa cartella) con questa forma:
```json
{"fetta": "SX", "voci": [ ... ], "esclusi": [ {"num": "...", "motivo": "..."} ]}
```
Ogni elemento di `voci` è **un obbligo distinto** (un articolo o paragrafo può dare più voci se contiene obblighi diversi, es. commi diversi):
```json
{
 "num": "chiave ESATTA del blocco, copiata da '=== NUM: …' (es. 'Sezione II - par. 3' oppure '118')",
 "comma": "solo per il TUB: numero del comma come appare nel testo (es. '2', '1-bis'), altrimenti ''",
 "ambito": "UNO tra: 'Adempimenti organizzativi in materia di trasparenza' | 'Tutela del consumatore' | 'Servizi al consumatore' | 'Accessibilità e inclusione finanziaria'",
 "macro": "gruppo breve (es. 'Pubblicità e informazione precontrattuale', 'Contratti', 'Comunicazioni alla clientela', 'Servizi di pagamento', 'Credito ai consumatori', 'Credito immobiliare ai consumatori', 'Cessione del quinto', 'Requisiti organizzativi', 'Offerta a distanza e fuori sede', 'Conti di pagamento')",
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
- Ambito: pubblicità, informazioni, contratti, comunicazioni, credito ai consumatori/immobiliare, cessione del quinto, offerta a distanza
  → 'Tutela del consumatore'; servizi e strumenti di pagamento, conti di pagamento, conto di base, trasferimento conti → 'Servizi al consumatore';
  procedure interne, organizzazione, remunerazione, controlli, personale → 'Adempimenti organizzativi in materia di trasparenza';
  accessibilità/inclusione → 'Accessibilità e inclusione finanziaria'.
- Processi: scegli 1-4 codici pertinenti dal file processi.txt (es. P072 Gestione Conto Corrente, P081 Concessione Credito, P082 Perfezionamento
  Credito, P083 Erogazione Credito, P084 Post Erogazione Credito, P068 Gestione Campagne Commerciali, P070/P071 relazione e supporto al cliente,
  P066 Gestione Offerta Fuori Sede, P063/P064 internet e mobile banking, P102 Gestione Bonifici, P007 Definizione Policy Aziendali …).
  Controlla i codici nel file: non inventarli.
- Scrivi il JSON valido (UTF-8, virgolette doppie). Verifica alla fine con `python3 -c "import json;json.load(open('out_SX.json'))"`
  e controlla che tutti i NUM siano coperti con uno script che confronta le chiavi del file fonte con voci+esclusi.
- Non modificare altri file. Rispondi alla fine con una riga: numero di voci, numero di esclusi, eventuali dubbi.
