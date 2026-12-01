"""Gruppi di lettura delle decisioni ABF (1/12/2026): ogni decisione va nel gruppo della sua prima materia.
Ogni gruppo ha l'ambito del framework a cui collegarla e i perimetri (l'ABF vale per banche, IP, IMEL, intermediari ex art. 106, Bancoposta)."""
GRUPPI = {
 "pagamenti": ("Pagamenti, carte e assegni", "Incassi e pagamenti||Sistemi e mezzi di pagamento",
   ["Bonifico", "Bancomat e carte di debito", "Carte di credito", "Carte prepagate", "Assegno bancario e postale", "Assegno circolare",
    "CAI Centrale di allarme interbancaria", "Altri servizi di pagamento", "Vaglia Cambiario della Banca d'Italia", "Ricevuta bancaria", "Cambiale", "Incasso di effetti"]),
 "conti": ("Conti, depositi e contratti", "Trasparenza e tutela del consumatore||Tutela del consumatore",
   ["Conto corrente bancario e postale", "Conto corrente semplice", "Contratti bancari in genere", "Depositi a risparmio", "Deposito di titoli in amministrazione",
    "Cassette di sicurezza", "Servizi di investimento", "Prodotto composto", "Operazioni in valuta", "Misure Covid"]),
 "credito": ("Credito ai consumatori, cessione del quinto e mutui", "Trasparenza e tutela del consumatore||Tutela del consumatore",
   ["Cessione del quinto e delegazione di pagamento", "Credito ai consumatori", "Mutuo", "Apertura di credito", "Anticipazione bancaria", "Leasing", "Factoring",
    "Sconto bancario", "Credito su pegno", "Garanzie a favore dell'intermediario", "Garanzie concesse dall'intermediario", "Cartolarizzazione"]),
 "segnalazioni": ("Centrale dei rischi e sistemi di informazione creditizia", "Privacy||Codice di Deontologia e Buona Condotta per i SIC",
   ["Sistemi di informazione creditizia (SIC)", "Centrale dei rischi", "Segnalazioni Prefettizie"]),
 "bfp": ("Buoni fruttiferi postali", "Trasparenza e tutela del consumatore||Tutela del consumatore", ["BFP"]),
 "procedura": ("Questioni di procedura", "Gestione reclami||Disciplina delle Alternative Dispute Resolution",
   ["Incompetenza", "Procedimento", "Cessazione materia del contendere", "Legittimazione", "Prova", "Altri mezzi di prova", "Danno"]),
}
PERIMETRI = ["banca", "ip", "imel", "intermediari", "bancoposta"]
def gruppo(dec):
    c = dec["oggetti"][0]["categoria"] if dec.get("oggetti") else ""
    return next((k for k, (_, _, cs) in GRUPPI.items() if c in cs), "procedura")
