"""Motivi delle decisioni ABF: raggruppa le etichette libere della lettura in motivi standard (2/12/2026)."""
import re
REGOLE = [
 ("Cessata materia (la banca cede dopo il ricorso)", r"cessa"),
 ("Procedura: incompetenza, ricorso tardivo o senza reclamo, legittimazione", r"incompeten|competenza|tardiv|prematur|senza-reclamo|reclamo-preventivo|reclamo-non|legittimazione|inammissib|domanda-nuova|fuori-competenza|consulenza"),
 ("Prova insufficiente (danno o inadempimento non provati)", r"difetto-di-prova|non-provat|prova"),
 ("Autenticazione forte (SCA) non provata dalla banca", r"sca|autentic"),
 ("Operazione regolare: nessuna anomalia, banca diligente", r"nessun-indice|log-operazione|eseguite-correttamente|recall-diligente|recupero-tempestivo|documentazione-inviata|modulo-firmato|regolar"),
 ("Presidi antifrode o alert della banca insufficienti", r"sms-alert|presidi|alert|frode-banca|monitoragg|blocco|anomalia-non|indici-frode|dm-112"),
 ("Concorso di colpa tra banca e cliente", r"concorso|colpa-concorrente"),
 ("Clausole o contratto nulli, collocamento irregolare", r"null|doppia-conversione|collocamento|vessator"),
 ("Successioni ed eredi", r"erede|eredi|successione"),
 ("Spese legali e risarcimenti accessori", r"spese-legali|esborsi|risarciment"),
 ("Colpa grave del cliente (codici, PIN, credenziali ceduti)", r"colpa-grave|pin|custodia|credenzial|codici"),
 ("Operazione autorizzata dal cliente raggirato (truffa, spoofing)", r"autorizzat|truffa|spoofing|canali-estranei|raggir"),
 ("Estinzione anticipata: costi non rimborsati o rimborsati male", r"estinzione|up-?front|indennizzo|costi|commissione-estinzione-eccedente|ricalcol"),
 ("Buoni fruttiferi postali prescritti", r"bfp-prescritt|prescri"),
 ("Buoni fruttiferi postali: interessi e rendimenti", r"bfp"),
 ("Segnalazione SIC o Centrale rischi senza preavviso o illegittima", r"preavviso-sic-mancante|preavviso-mancante|segnalazione-illegittim|sic-illegittim|cr-illegittim"),
 ("Segnalazione SIC o Centrale rischi legittima", r"preavviso|sic|segnalazion|centrale"),
 ("Chargeback e rapporti con l'esercente", r"chargeback|esercente"),
]
def motivo_std(cod):
    c = (cod or "").lower()
    for nome, rx in REGOLE:
        if re.search(rx, c): return nome
    return "Altro"
