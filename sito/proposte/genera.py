import markdown, re, html, json
A='agenti/'
def md(f):
    t=open(A+f,encoding='utf-8').read()
    h=markdown.markdown(t,extensions=['tables','sane_lists'])
    h=re.sub(r'<table>','<div class="scroll"><table>',h); h=h.replace('</table>','</table></div>')
    h=re.sub(r'<a href="(?!https?://)[^"]*">(.*?)</a>',r'\1',h)
    h=re.sub(r'<a href="(https?://[^"]+)"',r'<a href="\1" target="_blank" rel="noopener noreferrer"',h)
    return h
STILI=[("p1","Registro","Tabelle dense, un solo accento ambra, angoli vivi",["#000000","#0B0B0B","#262626","#ECECEC","#F5A524","#FF6B5E","#5FD38D"],"Schibsted Grotesk","JetBrains Mono",True,0),
 ("p2","Lamina","Grigi a gradini, griglia a vista, primario bianco",["#000000","#141414","#333333","#EDEDED","#A1A1A1","#FF6369","#45D483"],"Onest","Spline Sans Mono",False,12),
 ("p3","Officina","Pannello di strumento, etichette minuscole, arancio",["#000000","#1A1A1A","#555555","#F2F2F2","#FF5A1F","#FFC53D","#8BE28B"],"Archivo","Red Hat Mono",False,0),
 ("p4","Gazzetta","Giornale finanziario, titoli in serif, terracotta",["#0B0A08","#1D1A16","#5A5247","#EFE8DC","#E07A52","#D9B45A","#8FC1A9"],"Gloock","Familjen Grotesk",False,0),
 ("p5","Bacheca","Blocchi arrotondati, molta aria, accento lime",["#050505","#1A1A1A","#3A3A3A","#F0F0F0","#D4F36B","#FF8A7A","#F4C76B"],"Bricolage Grotesque","Golos Text",False,16)]
MENU=[("A","Ciclo di compliance",["Monitorare","Analizzare","Valutare il rischio","Adeguare","Ambienti"],False,"Riprende i gruppi 1-4 di oggi: il cambiamento più piccolo."),
 ("B","Per oggetto",["Norme","Rischi","Processi e controlli","Azioni","Ambienti"],False,"Come i software GRC delle banche: ogni pagina ha una casa sola."),
 ("C","Per domanda",["Cosa cambia","Quanto rischio","Cosa devo fare","Come siamo messi","Consulenza"],False,"Chiarissima per cliente e CdA, ma etichette lunghe."),
 ("D","Per ambito normativo",["Panoramica","DORA","Antiriciclaggio","Privacy","Trasparenza","Tutti gli ambiti"],False,"Rispecchia le funzioni della banca; oggi solo DORA è completo."),
 ("E","Ibrida",["Novità","Rischio","Processi e controlli","Adeguamento","Ambienti"],True,"Nomi di oggetti nell'ordine del lavoro; tutto il rischio sotto un titolo.")]
AGENTI=[("sviluppo","Sviluppo web","sviluppo.md","Restate su Artifact finché le banche vedono solo dati normativi pubblici, ma mettete subito il codice in un repository GitHub privato e dividetelo in più file. Quando una banca deve inserire dati suoi, passate a Claude Code + Cloudflare Pages + Supabase in UE (circa 25-50 € al mese).",
   ["Claude Code è già incluso nel vostro piano: è lo strumento, non il posto dove vive il sito.","Mancano: login per banca, separazione dei dati, storico del codice, test automatici, registro degli errori.","Tre famiglie di dati, una fonte ciascuna: norme pubbliche (GitHub), lavoro del team, dati delle banche (database UE)."]),
 ("organizzazione","Organizzazione","organizzazione.md","Menu in alto «E · Ibrida»: Novità · Rischio · Processi e controlli · Adeguamento · Ambienti, più Cerca e area utente. Il rischio diventa un solo percorso in 5 passi; nomi tutti in italiano; 4 calendari diventano uno, 3-4 elenchi di azioni diventano un piano unico.",
   ["18 viste censite; 3 heatmap del rischio, 4 calendari, 2 motori di valutazione, 3 posti dove si sceglie il perimetro.","Il perimetro si sceglie una volta sola, nell'area utente.","La home risponde a tre domande: cosa è uscito, dove rischio di più, cosa devo fare."]),
 ("design","Design","design.md","Cinque sistemi visivi su nero, nessuno con i caratteri «da IA». Consigliato «Registro»: nero pieno, un solo accento ambra, tabelle dense con numeri in mono, angoli vivi. Da 8 famiglie di caratteri e 10 fogli di stile stratificati si scende a 2 caratteri e un solo foglio.",
   ["Ricerca su 11 siti noti per il design scuro o editoriale: solo principi, niente copie.","Per ogni pagina: cosa sta in alto, a sinistra, a destra, e cosa cambia rispetto a oggi.","Una sola pagina «Rischio» a tre livelli: mappa, ambito scomposto, obblighi scoperti con l'azione."]),
 ("testing","Testing","testing.md","Circa 30 difetti, nessuno blocca le pagine con dati vuoti. Il più grave (due migrazioni «una tantum» ancora nella pagina, che in un caso limite potevano cancellare alert pubblicati) l'ho già tolto oggi.",
   ["La data di «oggi» è calcolata in UTC: tra mezzanotte e l'una le scadenze sono sbagliate di un giorno.","Otto funzioni del Process mapping sono scritte due volte: vale solo la seconda copia.","Piano di test: controlli automatici prima di ogni pubblicazione, smoke test, checklist di 5 minuti, prova sul telefono."]),
 ("sicurezza","Sicurezza","sicurezza.md","Nessun segreto in chiaro nel codice o nella storia git. Il punto critico è l'architettura: il database del sito è unico e il piano Claude personale non è adatto a ospitare dati delle banche clienti. Finché il sito lo usa il team va bene; prima di aprirlo a più banche servono separazione dei dati e contratti adeguati.",
   ["Alcuni link presi dai feed entrano nella pagina senza il controllo safeLink: correzione semplice.","Il pulsante «Avvia alert» va mostrato solo agli editor; la capability mcp va limitata al solo avvio.","Workflow GitHub: fissare versioni e permessi minimi; regole contro le istruzioni nascoste nei testi letti dall'IA."])]
def sw(s):
    pid,n,desc,pal,f1,f2,rec,r=s
    return f'''<a class="sw" href="design.html#{pid}" style="--b0:{pal[0]};--b1:{pal[1]};--ln:{pal[2]};--tx:{pal[3]};--ac:{pal[4]};--r:{r}px;--f1:'{f1}';--f2:'{f2}'">
<span class="swt">{html.escape(n)}{'<em>consigliato</em>' if rec else ''}</span>
<span class="swdemo"><b>Alert della settimana</b><span class="swrow"><i>02/12</i><span>AMLA · orientamenti rischio</span><i class="ac">72</i></span><span class="swrow"><i>01/12</i><span>EIOPA · IRRD</span><i>42</i></span><span class="swbtn">Apri</span></span>
<span class="swpal">{''.join(f'<i style="background:{c}"></i>' for c in pal)}</span>
<span class="swf">{html.escape(f1)} + {html.escape(f2)}</span><span class="swd">{html.escape(desc)}</span></a>'''
def mn(m):
    k,n,t,rec,d=m
    return f'''<a class="mn{' rec' if rec else ''}" href="menu.html#opz-{k}"><span class="mnh"><b>{k}</b> {html.escape(n)}{'<em>consigliata</em>' if rec else ''}</span><span class="mnbar">{''.join(f'<span>{html.escape(x)}<i aria-hidden="true">▾</i></span>' for x in t)}</span><span class="mnd">{html.escape(d)}</span></a>'''
PASSI=[("1","Perimetro","Una volta sola: tipo di entità, dimensione, condizioni."),("2","Mappa dei rischi","Un indice 0-100 e 4 colonne: valutato, segnali esterni, interni, copertura."),("3","Ambito o processo","Perché è in alto, andamento, sanzioni, ABF, novità."),("4","Obblighi e presidi","Obbligo → presidio → test → evidenza: coperto, parziale, scoperto."),("5","Piano d'azione","Ogni scoperto diventa un'azione con responsabile e scadenza.")]
ag=''.join(f'''<article class="ag" id="ag-{k}"><div class="agh"><h3>{n}</h3><p>{html.escape(v)}</p></div><ul>{''.join(f"<li>{html.escape(x)}</li>" for x in pts)}</ul><details><summary>Rapporto completo</summary><div class="md">{md(f)}</div></details></article>''' for k,n,f,v,pts in AGENTI)
DOM=["Quale stile? (consigliato: Registro)","Quale menu? (consigliato: E · Ibrida; ripiego: A)","«Ambienti» o «Consulenza» come nome della sezione con DORA?","Le autovalutazioni DORA sono del singolo utente (come ora) o della banca, condivise tra i suoi utenti? Nel secondo caso serve uno spazio dati per banca.","Il cliente può creare e modificare processi e valutazioni, o solo consultarli?","Si possono togliere Grafico 3D, radio e ticker della home?","Va bene unire il risk assessment (#ra) e la valutazione dei processi su una sola scala?","Dopo DORA, quale ambiente prima: Antiriciclaggio o Privacy?"]
page=open('proposte/pagina.tpl',encoding='utf-8').read()
page=page.replace('{{STILI}}',''.join(sw(s) for s in STILI)).replace('{{MENU}}',''.join(mn(m) for m in MENU)).replace('{{PASSI}}',''.join(f'<li><b>{a}</b><span><strong>{html.escape(b)}</strong>{html.escape(c)}</span></li>' for a,b,c in PASSI)).replace('{{AGENTI}}',ag).replace('{{DOMANDE}}',''.join(f'<li>{html.escape(x)}</li>' for x in DOM))
open('proposte/index.html','w',encoding='utf-8').write(page)
print(len(page))
