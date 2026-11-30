# Perimetri DORA (30/11/2026): catalogo delle entità finanziarie dell'art. 2 del Reg. (UE) 2022/2554 più i soggetti italiani
# del d.lgs. 23/2025 (intermediari ex art. 106 TUB, Bancoposta) e il regime del quadro semplificato (art. 16).
# Ogni obbligo della legal inventory DORA riceve: perimetri (id o "tutti"), perimetri_esclusi, condizioni, art_dora.
# Gli id coincidono con quelli del risk assessment dove esistono (banca, assicurazione, sim, sgr, intermediari, bancoposta,
# sedi, fondi_pensione, ccp_csd).
import re

CATALOGO = [
 # id, nome, base giuridica, regime, nota
 ("banca", "Banche (enti creditizi)", "art. 2, par. 1, lett. a)", "completo", "Quadro completo (artt. 5-15); TLPT solo se identificate dalla Banca d'Italia o dalla BCE."),
 ("ip", "Istituti di pagamento", "art. 2, par. 1, lett. b)", "completo", "Gli istituti esentati dalla PSD2 usano il quadro semplificato."),
 ("aisp", "Prestatori di servizi di informazione sui conti", "art. 2, par. 1, lett. c)", "completo", ""),
 ("imel", "Istituti di moneta elettronica (IMEL)", "art. 2, par. 1, lett. d)", "completo", "Gli IMEL esentati usano il quadro semplificato."),
 ("sim", "Imprese di investimento (SIM)", "art. 2, par. 1, lett. e)", "completo", "Le SIM piccole e non interconnesse usano il quadro semplificato."),
 ("casp", "Cripto-attività: prestatori di servizi (CASP) ed emittenti di token collegati ad attività", "art. 2, par. 1, lett. f)-g)", "completo", ""),
 ("ccp_csd", "Controparti centrali e depositari centrali di titoli", "art. 2, par. 1, lett. h)-i)", "completo", ""),
 ("sedi", "Sedi di negoziazione", "art. 2, par. 1, lett. j)", "completo", ""),
 ("tr", "Repertori di dati sulle negoziazioni e sulle cartolarizzazioni", "art. 2, par. 1, lett. k) e t)", "completo", ""),
 ("sgr", "Gestori di FIA e società di gestione di OICVM (SGR, SICAV, SICAF)", "art. 2, par. 1, lett. l)-m)", "completo", ""),
 ("drsp", "Fornitori di servizi di comunicazione dati (APA, ARM)", "art. 2, par. 1, lett. n)", "completo", ""),
 ("assicurazione", "Imprese di assicurazione e riassicurazione", "art. 2, par. 1, lett. o)", "completo", ""),
 ("int_ass", "Intermediari assicurativi, riassicurativi e a titolo accessorio (non micro, piccole o medie imprese)", "art. 2, par. 1, lett. p) e par. 3, lett. e)", "completo", "Sanzioni IVASS: art. 324 Codice delle assicurazioni."),
 ("fondi_pensione", "Enti pensionistici aziendali o professionali (fondi pensione)", "art. 2, par. 1, lett. q)", "completo", "I piccoli enti pensionistici usano il quadro semplificato."),
 ("cra", "Agenzie di rating del credito", "art. 2, par. 1, lett. r)", "completo", ""),
 ("bmk", "Amministratori di indici di riferimento critici", "art. 2, par. 1, lett. s)", "completo", ""),
 ("crowd", "Fornitori di servizi di crowdfunding", "art. 2, par. 1, lett. t)", "completo", ""),
 ("intermediari", "Intermediari finanziari ex art. 106 TUB", "d.lgs. 23/2025, art. 6 (dal 1° gennaio 2027)", "semplificato", "Solo gli articoli elencati dall'art. 6 (quadro semplificato art. 16); la Banca d'Italia può chiedere a una categoria il quadro completo."),
 ("bancoposta", "Bancoposta (Poste Italiane)", "d.lgs. 23/2025, art. 7", "completo", "Solo gli articoli elencati dall'art. 7, in quanto compatibili."),
 ("semplificato", "Entità con quadro semplificato (art. 16)", "art. 16, par. 1", "semplificato", "SIM piccole e non interconnesse, istituti di pagamento e IMEL esentati, piccoli fondi pensione, enti esentati dalla CRD (in Italia la Cassa depositi e prestiti, se non esclusa dallo Stato)."),
]
IDS = [c[0] for c in CATALOGO]
CONDIZIONI = {
 "tlpt": "Solo se l'entità è identificata dall'autorità per i test avanzati (TLPT)",
 "non_micro": "Non si applica alle microimprese",
 "micro": "Solo per le microimprese",
 "capogruppo": "Per la capogruppo o il livello consolidato del gruppo",
 "significativi": "Solo enti creditizi significativi (vigilati dalla BCE)",
 "su_richiesta": "Su richiesta dell'autorità",
 "intragruppo": "Se si usano fornitori TIC intragruppo",
 "succursali": "Se ci sono succursali all'estero",
 "transfrontaliero": "Se l'entità opera in più Stati",
 "esternalizza_segnalazione": "Se la segnalazione degli incidenti è affidata a terzi",
 "perimetro_cyber": "Se l'entità è nel perimetro di sicurezza nazionale cibernetica",
 "brrd": "Enti soggetti a risanamento e risoluzione (BRRD)",
 "mtf_otf": "Se l'entità gestisce un MTF o un OTF",
 "apa_arm": "Se l'entità opera come APA o ARM",
 "bmk": "Se l'entità amministra un indice di riferimento critico",
 "rui_d": "Se l'entità è iscritta nel RUI come intermediario assicurativo",
 "art106": "Se il gruppo comprende intermediari ex art. 106 TUB",
}
# articoli DORA applicabili per i soggetti italiani (d.lgs. 23/2025)
WL = {"intermediari": {4, 16, 17, 18, 19, 22, 24, 25, 28, 29, 30, 31, 45, 51, 54, 55, 56},
      "bancoposta": {4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 17, 18, 19, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 45, 51, 54, 55, 56}}
SUPERVISIONATI_BDI = ["banca", "ip", "aisp", "imel", "sim", "sgr", "intermediari", "bancoposta", "semplificato"]

def art_dora(v):
    """Articolo del DORA a cui si collega la voce (per gli atti attuativi: l'articolo che attuano)."""
    fid, num, t = v.get("fonte_id", ""), str(v.get("num", "")), (v.get("obbligo", "") + " " + v.get("adempimento", "")).lower()
    n = int(re.match(r"\d+", num).group()) if re.match(r"\d+", num) else None
    if fid == "UE-32022R2554": return n
    if fid == "UE-32024R1774": return 16 if n and 28 <= n <= 41 else 15
    if fid == "UE-32024R1772": return 18
    if fid in ("UE-32025R0301", "UE-32025R0302"): return 19
    if fid in ("UE-32024R2956", "UE-32024R1773") or fid.startswith("EBA-DORA"): return 28
    if fid == "UE-32025R0532": return 30
    if fid == "UE-32025R1190": return 26
    if fid == "EBA-8edbe0bc94": return 11
    if fid.startswith("BDI-DORA"):
        if re.search(r"registro|registr", t): return 28
        if re.search(r"costi e perdite|stime", t): return 11
        if re.search(r"tlpt|penetrazione", t): return 26
        if re.search(r"funzione di controllo", t): return 6
        if re.search(r"accord|esternalizz", t): return 28
        if re.search(r"incident|minacc", t): return 19
        return None
    if fid == "IT-decreto.legislativo-2025-03-10-23":
        return 19 if num == "4" else None
    return None

def perimetri(v):
    """Ritorna (perimetri, esclusi, condizioni) della voce."""
    d = (v.get("destinatari") or "").lower(); fid = v.get("fonte_id", ""); num = str(v.get("num", ""))
    a = art_dora(v); cond = []; esc = []
    if "microimprese" in d and ("diverse" in d or "esclusi" in d): cond.append("non_micro")
    elif d.strip() == "microimprese": cond.append("micro")
    if "richiesta" in d: cond.append("su_richiesta")
    if "tlpt" in d or fid == "UE-32025R1190" or a in (26, 27): cond.append("tlpt")
    if re.search(r"capogruppo|impresa madre|imprese madri|consolidat", d): cond.append("capogruppo")
    if "significativ" in d and "enti creditizi" in d: cond.append("significativi")
    if "intragruppo" in d: cond.append("intragruppo")
    if "succursal" in d: cond.append("succursali")
    if "transfrontalier" in d: cond.append("transfrontaliero")
    if "esternalizzano" in d: cond.append("esternalizza_segnalazione")
    if "cibernetica" in d: cond.append("perimetro_cyber")
    if "brrd" in d: cond.append("brrd")
    # perimetri assegnati in lettura (fetta D15 e letture future): prevalgono sulle regole
    if v.get("perimetri"): return list(v["perimetri"]), [], sorted(set(cond))
    # perimetri espliciti
    if "quadro semplificato" in d or (fid == "UE-32022R2554" and num == "16") or (fid == "UE-32024R1774" and a == 16):
        return ["semplificato", "intermediari"], [], cond
    if "mtf" in d or "otf" in d: return ["banca", "sim", "sedi"], [], cond + ["mtf_otf"]
    if "apa" in d and "arm" in d: return ["drsp", "banca", "sim"], [], cond + ["apa_arm"]
    if "indici di riferimento" in d: return ["bmk", "banca"], [], cond + ["bmk"]
    if "rui" in d: return ["int_ass", "banca"], [], cond + ["rui_d"]
    if "art. 106" in d: return ["banca"], [], cond + ["capogruppo", "art106"]
    if "brrd" in d: return ["banca", "sim"], [], cond
    if "istituti di pagamento" in d and "enti creditizi" in d: return ["banca", "ip", "aisp", "imel", "bancoposta"], [], cond
    if "enti creditizi" in d or "esponenti" in d or "gruppi bancari" in d or "gruppo bancario" in d: return ["banca"], [], cond
    if "banca d'italia" in d or "vigilati" in d: per = list(SUPERVISIONATI_BDI)
    else: per = ["tutti"]
    # regole per articolo
    if a is not None and 5 <= a <= 15: esc.append("semplificato")
    if "tlpt" in cond: esc.append("semplificato")
    for p, wl in WL.items():
        if a is not None and a not in wl: esc.append(p)
    if fid == "IT-decreto.legislativo-2005-09-07-209": return ["int_ass", "banca"], [], cond + ["rui_d"]
    esc = sorted(set(esc))
    if per != ["tutti"]: per, esc = [x for x in per if x not in esc], []
    return per, esc, sorted(set(cond))

def si_applica(a, pid, condizioni_attive=()):
    """Vero se l'obbligo `a` vale per il perimetro `pid` (le condizioni restano da verificare)."""
    P = a.get("perimetri") or ["tutti"]
    if pid in (a.get("perimetri_esclusi") or []): return False
    return "tutti" in P or pid in P
