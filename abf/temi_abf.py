"""Collegamento decisione ABF -> obbligo senza contaminazione (2/12/2026).
Una decisione conta per un obbligo SOLO se rispetta due criteri insieme: la materia del ricorso (dall'elenco ABF) e il motivo
della decisione (dalla lettura della parte finale) devono riguardare proprio il tema di quell'obbligo. Le decisioni che non
rispettano entrambi i criteri non entrano nei numeri dell'obbligo, anche se sono dello stesso gruppo.
I criteri sul motivo sono NEUTRI rispetto all'esito: ogni tema comprende sia i motivi per cui la banca perde sia quelli per cui
vince (es. «SCA non provata» e «colpa grave del cliente» stanno nello stesso tema), altrimenti il tasso di accoglimento sarebbe
falsato dalla scelta stessa delle decisioni.
Attendibilità del dato per obbligo: >= 30 decisioni nel merito attendibile; 10-29 indicativo; < 10 insufficiente (non usato)."""
import re
FRODE = r"Bonifico|Bancomat|Carte di credito|Carte prepagate|Operazioni non autorizzate|Utilizzo fraudolento|Disconoscimento|Phishing"
TEMI = {
 "estinzione_costi": ("Estinzione anticipata: rimborso di costi e commissioni", r"Estinzione anticipata", r"estinz|up-?front|costi|commission|ricalcol|rimbors|quote", ["TUC-215", "TUC-080", "TUC-227"]),
 "estinzione_indennizzo": ("Estinzione anticipata: indennizzo e penali", r"Mutuo|Credito ai consumatori|Estinzione anticipata", r"indennizz|penal", ["TUC-216", "TUC-145"]),
 "frodi_credenziali": ("Frodi: autenticazione forte e custodia delle credenziali", FRODE, r"sca|autentic|colpa-grave|pin|custodia|credenzial|codici|log|furto|3d|secure|accesso-remoto|franchigia", ["PAG-013", "PAG-017", "PAG-018", "PAG-023", "PAG-024", "PAG-132"]),
 "frodi_raggiro_presidi": ("Frodi con raggiro del cliente: presidi antifrode, alert e recupero fondi", FRODE, r"autorizzat|truffa|raggir|spoofing|canali-estranei|alert|anomal|indic|monitor|presidi|blocco|dm-112|concorso|colpa-concorrente|recall|recuper|indice-di-frode", ["PAG-020", "PAG-051", "PAG-055", "PAG-127", "PAG-128"]),
 "preavviso_sic": ("Preavviso della segnalazione nei SIC e in Centrale rischi", r"informazione creditizia|Centrale dei rischi|SIC", r"preavviso", ["TUC-198", "TUC-108", "PRS-001"]),
 "esattezza_segnalazioni": ("Esattezza e rettifica delle segnalazioni", r"informazione creditizia|Centrale dei rischi|SIC", r"segnalaz|illegittim|rettific|cancell|sofferenz|centrale", ["TUC-199"]),
 "bfp_informazione": ("Buoni fruttiferi postali: informazione e prescrizione", r"BFP", r"prescri|informaz|foglio|omess", ["TUC-005", "TRO-003"]),
 "documentazione_90": ("Copia della documentazione entro 90 giorni", r".", r"documentaz|copia|119|estratti", ["TUC-042", "TUC-143"]),
 "recesso_conto": ("Recesso e chiusura del conto senza oneri", r"Conto corrente", r"chiusur|recesso", ["TUC-024", "TUC-144"]),
 "mutui_valuta": ("Mutui in valuta: clausole e conversione", r"Mutuo|Operazioni in valuta", r"valuta|conversion|franchi", ["TUC-168", "TUC-112"]),
 "erogazione_sal": ("Erogazione delle tranche del mutuo", r"Mutuo", r"tranche|sal|erogaz", ["TUC-177"]),

 # temi nuovi (3/12/2026): trovati tra le decisioni senza tema e confermati leggendo per intero la sezione Diritto di 5 decisioni ciascuno.
 # Il motivo si cerca anche nel testo del motivo letto (non solo nell'etichetta).
 "fornitore_inadempiente": ("Credito collegato: inadempimento del fornitore", r"Inadempimento del fornitore|Contratti collegati", r"125-quinquies|fornitor|messa in mora|collegat|risoluzione|non scarsa importanza", ["TUC-212", "TUC-123"]),
 "pignoramento_blocco": ("Blocco o pignoramento del conto oltre il necessario", r"Pignoramento/blocco/sequestro", r"blocc|pignor|sblocc|rinuncia|antiriciclaggio|operativit|indisponibilit", ["PAG-010", "ABF-SEC-01"]),
 "precontrattuale_merito": ("Responsabilità precontrattuale e merito creditizio", r"Responsabilità precontrattuale", r"merito creditizio|1337|buona fede|affidamento|trattative|interesse negativo", ["TUC-073"]),
 "atm_difettoso": ("Malfunzionamento ATM e prova dell'erogazione", r"Funzionamento difettoso ATM", r"giornale di fondo|quadratura|atm|banconot|malfunzion|prelievo|erogaz", ["ABF-PAG-01"]),
 "successioni": ("Successioni: liquidazione ai successori", r"Successione ereditaria|Decesso dell'intestatario", r"success|erede|coered|legat|quietanza|de cuius|decedut|defunt", ["TUC-143", "ABF-SEC-02"]),
 "chargeback": ("Chargeback e contestazioni verso l'esercente", r"Charge back", r"charge|esercente|irrevocabil|regolament|storno|riaddebit", ["ABF-PAG-02"]),
}
NUOVI = {"fornitore_inadempiente", "pignoramento_blocco", "precontrattuale_merito", "atm_difettoso", "successioni", "chargeback"}
def temi_di(dec):
    mat = " | ".join(dec.get("materie", [])); mot = (dec.get("motivo_cod") or "") + " " + (dec.get("motivo_std") or "").lower()
    mot_est = mot + " " + (dec.get("motivo") or "").lower()
    if re.search(r"cessa", dec.get("motivo_cod") or "") and not re.search(r"documentaz|segnalaz", mot): return []
    ts = [k for k, (_, rm, rc, _) in TEMI.items() if re.search(rm, mat, re.I) and re.search(rc, mot_est if k in NUOVI else mot, re.I)]
    if "preavviso_sic" in ts and "esattezza_segnalazioni" in ts: ts.remove("esattezza_segnalazioni")   # verifica del 2/12/2026: erano casi di preavviso
    return ts
def indicatori(decisioni):
    """KPI per tema e per obbligo, solo sulle decisioni che rispettano i due criteri."""
    out_t, out_o = {}, {}
    for k, (nome, _, _, obb) in TEMI.items():
        xs = [d for d in decisioni if k in temi_di(d)]
        mer = [d for d in xs if d["esito"] in ("accolto", "accolto in parte", "respinto")]
        acc = [d for d in mer if d["esito"] != "respinto"]
        imp = [d["importo_riconosciuto"] for d in acc if d.get("importo_riconosciuto")]
        n = len(mer); att = "attendibile" if n >= 30 else "indicativo" if n >= 10 else "insufficiente"
        t = {"tema": k, "nome": nome, "decisioni": len(xs), "nel_merito": n, "accolte": len(acc), "tasso": round(len(acc) / n, 3) if n else None,
             "importo_medio": round(sum(imp) / len(imp)) if imp else 0, "attendibilita": att,
             "esempi": [f'{d["numero"]}/{d["anno"]}' for d in acc[:3]] + [f'{d["numero"]}/{d["anno"]}' for d in mer if d["esito"] == "respinto"][:2]}
        t["precisione_verificata"] = precisione(k)
        out_t[k] = t
        for o in obb: out_o.setdefault(o, []).append(t)
    return out_t, out_o
import json as _json
from pathlib import Path as _P
_VAL = _json.loads((_P(__file__).parent / "validazione_abf.json").read_text(encoding="utf-8")) if (_P(__file__).parent / "validazione_abf.json").exists() else {"temi": {}}
def precisione(tema): return _VAL["temi"].get(tema)
def probabilita(t):
    """Probabilità suggerita (1-4) per il rischio di non conformità dell'obbligo: solo se il campione è almeno indicativo
    e, quando il tema è stato verificato a campione, solo se l'assegnazione è corretta almeno nel 90% dei casi."""
    if not t or t["attendibilita"] == "insufficiente" or t["tasso"] is None: return None
    pr = precisione(t["tema"])
    if pr is not None and pr < 0.9: return None
    p = 4 if t["tasso"] >= 0.6 else 3 if t["tasso"] >= 0.35 else 2 if t["tasso"] >= 0.15 else 1
    return p
