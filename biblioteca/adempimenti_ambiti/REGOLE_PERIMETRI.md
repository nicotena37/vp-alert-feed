# Regole sui perimetri (decise dall'utente il 30/11/2026)

1. **Il sito non è solo per le banche.** Ogni lettura, inventario, risk assessment e valutazione di processo ragiona per perimetri:
   banca, ip, aisp, imel, bancoposta, sim, sgr, sedi, ccp_csd, tr, drsp, casp, crowd, cra, bmk, assicurazione, int_ass,
   fondi_pensione, intermediari (art. 106 TUB), semplificato (quadro semplificato DORA, art. 16). Catalogo e basi giuridiche:
   `perimetri_dora.py` (CATALOGO). Gli id coincidono con quelli del risk assessment dove esistono.
2. **Prima si sceglie il perimetro.** Prima di iniziare un risk assessment, una valutazione per processo o per ambito, o qualsiasi
   lavoro in cui il perimetro cambia il risultato, si decide quale perimetro usare. Nel sito: risk assessment (scelta obbligatoria),
   modulo Processi (campo «Perimetro» nel riquadro della legal inventory, predefinito banca), ambiente DORA (tendina dei perimetri).
3. **In lettura si assegnano i perimetri.** Ogni obbligo letto riceve il campo `perimetri` (lista di id, oppure "tutti"), con
   `perimetri_esclusi` e `condizioni` quando servono (es. non_micro, tlpt, capogruppo). Un obbligo può valere per più perimetri.
   Le parti rivolte solo a soggetti diversi dalla banca NON si saltano: si leggono e si assegnano al loro perimetro.
4. **Revisione indipendente.** Dopo l'assegnazione un revisore che non ha visto il lavoro ricontrolla perimetri, esclusioni e
   condizioni sul testo; le correzioni si salvano con il motivo (per DORA: `fonti/dora/perimetri_revisione.json`).
5. **Controllo automatico.** `adempimenti_ambiti.py` segnala in «Da analizzare» ogni ambito con obblighi senza perimetro.
6. **DORA**: regole per articolo in `perimetri_dora.py` (artt. 5-15 esclusi per il quadro semplificato; art. 16 e RTS 2024/1774
   artt. 28-41 solo quadro semplificato e intermediari ex art. 106; elenchi di articoli del d.lgs. 23/2025 art. 6 per gli
   intermediari ex art. 106 e art. 7 per Bancoposta; TLPT con condizione «tlpt»).
