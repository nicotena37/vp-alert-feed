<title>Proposte del team</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&family=Bricolage+Grotesque:opsz,wght@12..96,500..700&family=Familjen+Grotesk:wght@400;500;600&family=Gloock&family=Golos+Text:wght@400;500&family=JetBrains+Mono:wght@400;500&family=Onest:wght@400;500;600&family=Red+Hat+Mono:wght@400;500&family=Schibsted+Grotesk:wght@400;500;600;700&family=Spline+Sans+Mono:wght@400;500&display=swap">
<style>
/* VOICE work: a decision memo for one person, read in a pane beside the chat
   IDEA a choice board on a studio table: the real options laid out side by side, each one a live sample
   PICTURE the board itself: five style samples and five menu bars, clickable into the full demos
   COLOUR black ground, near-white ink, amber #F5A524 for the recommended pick and links, red only for the alarm line
   TYPE Schibsted Grotesk for text and titles, JetBrains Mono for figures and codes
   LAYOUT laptop: modest title row with the ask, then the board full width; phone: title, board stacked, then sections */
:root{color-scheme:dark;--bg:#000;--s1:#0b0b0b;--s2:#141414;--ln:#262626;--ln2:#4a4a4a;--ink:#ececec;--mut:#a3a3a3;--ac:#f5a524;--hi:#ff6b5e;--ok:#5fd38d}
*{box-sizing:border-box;min-width:0}
body{background:var(--bg);color:var(--ink);font:16px/1.55 "Schibsted Grotesk",system-ui,sans-serif;margin:0;overflow-x:clip}
a{color:var(--ac)}
a:focus-visible,summary:focus-visible{outline:2px solid var(--ac);outline-offset:3px}
.band{padding-block:clamp(26px,4vw,56px);padding-left:max(5vw,16px,env(safe-area-inset-left,0px));padding-right:max(5vw,16px,env(safe-area-inset-right,0px))}
.in{max-width:1240px;margin:0 auto}
.top{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:28px;align-items:end;border-bottom:1px solid var(--ln);padding-bottom:22px}
h1{font-size:clamp(32px,4.6vw,50px);line-height:1.05;letter-spacing:-.02em;margin:0 0 12px;font-weight:700}
.ask{font-size:18px;margin:0;max-width:62ch;color:var(--ink)}
.ask b{color:var(--ac);font-weight:600}
.figs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0;border-top:2px solid var(--ac)}
.figs div{padding:10px 12px 4px 0;border-right:1px solid var(--ln)}
.figs div:nth-child(2n){border-right:0;padding-left:12px}
.figs b{display:block;font:500 28px/1.1 "JetBrains Mono",monospace}
.figs span{font-size:13px;color:var(--mut)}
h2{font-size:24px;line-height:1.15;letter-spacing:-.01em;margin:0 0 6px}
.lead{color:var(--mut);margin:0 0 16px;max-width:70ch}
.board{display:grid;gap:28px;margin-top:26px}
.row h2 small{font:400 14px "JetBrains Mono",monospace;color:var(--mut);margin-left:8px}
.sws{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}
.sw{display:grid;gap:8px;text-decoration:none;color:var(--tx);background:var(--b0);border:1px solid var(--ln);padding:12px;border-radius:var(--r);transition:border-color .15s,transform .15s}
.sw:hover{border-color:var(--ac);transform:translateY(-2px)}
.swt{font:600 17px var(--f1),"Schibsted Grotesk",sans-serif;display:flex;gap:8px;align-items:baseline;flex-wrap:wrap}
.swt em,.mnh em{font:500 11px "JetBrains Mono",monospace;font-style:normal;color:#000;background:var(--ac);padding:1px 6px}
.swdemo{display:grid;gap:4px;background:var(--b1);border:1px solid var(--ln);padding:9px;border-radius:calc(var(--r)*.6);font:13px var(--f1),sans-serif}
.swdemo b{font-weight:600;font-size:13px;color:var(--tx)}
.swrow{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:6px;border-top:1px solid var(--ln);padding-top:4px;color:var(--tx);font-size:12.5px}
.swrow span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.swrow i{font:normal 12px var(--f2),monospace;opacity:.8}
.swrow i.ac{color:var(--ac);opacity:1}
.swbtn{justify-self:start;margin-top:4px;background:var(--ac);color:#0b0b0b;font:600 12px var(--f1),sans-serif;padding:3px 10px;border-radius:calc(var(--r)*.5)}
.swpal{display:flex;height:10px}
.swpal i{flex:1}
.swf{font:12px var(--f2),monospace;color:var(--tx);opacity:.85}
.swd{font-size:13px;color:#a8a8a8;line-height:1.4;font-family:"Schibsted Grotesk",sans-serif}
.mns{display:grid;gap:8px}
.mn{display:grid;grid-template-columns:220px minmax(0,1fr) minmax(0,.9fr);gap:16px;align-items:center;text-decoration:none;color:var(--ink);border:1px solid var(--ln);background:var(--s1);padding:12px 14px;transition:border-color .15s}
.mn:hover{border-color:var(--ac)}
.mn.rec{border-color:var(--ac)}
.mnh{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap}
.mnh b{font:500 14px "JetBrains Mono",monospace;color:var(--ac)}
.mnbar{display:flex;flex-wrap:wrap;gap:4px 14px;border-bottom:1px solid var(--ac);padding-bottom:6px;font-size:14px;font-weight:500}
.mnbar span{white-space:nowrap}
.mnbar i{font-style:normal;font-size:10px;color:var(--mut);margin-left:3px}
.mnd{font-size:13.5px;color:var(--mut)}
.done{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;border-top:1px solid var(--ln2)}
.done>div{padding:14px 18px 6px 0;border-right:1px solid var(--ln)}
.done>div+div{padding-left:18px}
.done>div:last-child{border-right:0}
.done h3{font-size:16px;margin:0 0 6px}
.done p{margin:0 0 8px;color:var(--mut);font-size:14.5px}
.tag{display:inline-block;font:500 12px "JetBrains Mono",monospace;color:#000;background:var(--ok);padding:1px 7px;margin-bottom:8px}
.tag.warn{background:var(--hi)}
.path{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));counter-reset:p}
.path li{position:relative;padding:14px 16px 4px 0;border-top:2px solid var(--ac);display:grid;gap:6px;align-content:start}
.path li+li{padding-left:16px}
.path li+li::before{content:"";position:absolute;left:0;top:-7px;width:12px;height:12px;background:var(--bg);border:2px solid var(--ac);border-radius:50%;transform:translateX(-50%)}
.path b{font:500 26px/1 "JetBrains Mono",monospace;color:var(--ac)}
.path strong{display:block;font-size:16px;margin-bottom:2px}
.path span{color:var(--mut);font-size:14px}
.ags{display:grid;gap:0;border-top:1px solid var(--ln2)}
.ag{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:8px 28px;padding:18px 0;border-bottom:1px solid var(--ln)}
.agh h3{font-size:18px;margin:0 0 6px}
.agh p{margin:0;font-size:15px}
.ag ul{margin:0;padding-left:18px;color:var(--mut);font-size:14px}
.ag ul li+li{margin-top:4px}
.ag details{grid-column:1/-1}
summary{cursor:pointer;color:var(--ac);font-size:14px;font-weight:500}
.md{margin-top:12px;padding:16px 18px;background:var(--s1);border:1px solid var(--ln);font-size:15px;max-width:none}
.md h1{font-size:22px}.md h2{font-size:19px;margin-top:22px}.md h3{font-size:16px;margin-top:18px}.md h4{font-size:15px}
.md p,.md li{max-width:78ch}
.md code{font:13px "JetBrains Mono",monospace;background:var(--s2);padding:1px 4px;overflow-wrap:anywhere}
.md pre{overflow-x:auto;background:var(--s2);padding:10px}
.md hr{border:0;border-top:1px solid var(--ln)}
.scroll{overflow-x:auto;margin:10px 0}
table{border-collapse:collapse;font-size:13.5px;min-width:560px}
th{text-align:left;font:500 11.5px "JetBrains Mono",monospace;text-transform:uppercase;color:var(--mut);border-top:1px solid var(--ln2);padding:8px 10px}
td{border-top:1px solid var(--ln);padding:8px 10px;vertical-align:top}
.dom{columns:2;column-gap:32px;padding-left:20px;margin:0}
.dom li{break-inside:avoid;margin-bottom:8px}
.foot{color:var(--mut);font-size:13px;border-top:1px solid var(--ln);padding-top:14px}
@media(max-width:1100px){.sws{grid-template-columns:repeat(3,minmax(0,1fr))}.mn{grid-template-columns:minmax(0,1fr)}}
@media(max-width:820px){.top{grid-template-columns:1fr}.done{grid-template-columns:1fr}.done>div,.done>div+div{border-right:0;padding-left:0;border-bottom:1px solid var(--ln)}.path{grid-template-columns:1fr}.path li,.path li+li{padding-left:22px;border-top:0;border-left:2px solid var(--ac)}.path li+li::before{left:-1px;top:16px}.ag{grid-template-columns:1fr}.dom{columns:1}}
@media(max-width:560px){.sws{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(prefers-reduced-motion:reduce){.sw{transition:none}.sw:hover{transform:none}}
</style>

<header class="band"><div class="in">
  <div class="top">
    <div><h1>Proposte del team per il sito</h1>
      <p class="ask">Cinque agenti hanno rivisto il sito. Per andare avanti servono <b>due scelte</b>: uno stile e un menu. Poi li applico a tutte le pagine, compreso il percorso del rischio.</p></div>
    <div class="figs" aria-label="In numeri"><div><b>5</b><span>stili su nero</span></div><div><b>5</b><span>menu in alto</span></div><div><b>10</b><span>strumenti DORA già online</span></div><div><b>~30</b><span>difetti trovati, il più grave già tolto</span></div></div>
  </div>
  <div class="board">
    <section class="row" aria-labelledby="t-stile"><h2 id="t-stile">1 · Lo stile <small>clic per il campione completo</small></h2>
      <div class="sws">{{STILI}}</div></section>
    <section class="row" aria-labelledby="t-menu"><h2 id="t-menu">2 · Il menu in alto <small>clic per provare le tendine</small></h2>
      <div class="mns">{{MENU}}</div></section>
  </div>
</div></header>

<section class="band" style="padding-top:0"><div class="in">
  <h2>Già fatto oggi sul sito</h2><p class="lead">Questi cambiamenti sono già pubblicati (versione 135): potete aprire il sito e provarli.</p>
  <div class="done">
    <div><span class="tag">online</span><h3>DORA diventa consulenza</h3><p>Niente più tendina dei perimetri nel menu. Il profilo (tipo di entità, microimpresa, TLPT, condizioni) si sceglie una volta sola; poi 10 strumenti: panoramica, autovalutazione, piano di adeguamento, incidente TIC, fornitori e contratti (art. 30), test di resilienza, documenti richiesti, termini, obblighi e «Chiedi al consulente».</p></div>
    <div><span class="tag">online</span><h3>Incidenti TIC e termini</h3><p>Pulsante rosso «Ho un incidente TIC»: classificazione con le soglie del Reg. (UE) 2024/1772 (servizi critici + accesso doloso, oppure due soglie) e calcolo di notifica iniziale, relazione intermedia e finale (Reg. (UE) 2025/301, verificati sulla legal inventory).</p></div>
    <div><span class="tag warn">tolto</span><h3>Codice rischioso</h3><p>Due vecchie migrazioni della settimana 45 erano ancora nella pagina: in un caso limite potevano rimettere in bozza e cancellare alert pubblicati. Erano già state eseguite: le ho eliminate.</p></div>
  </div>
</div></section>

<section class="band" style="padding-top:0"><div class="in">
  <h2>Il rischio, in un solo percorso</h2><p class="lead">Oggi il rischio sta in cinque posti (Framework, Analytics, Enforcement, Process mapping, risk assessment). La proposta comune di organizzazione e design: un unico percorso, con formule e pesi nei «dettagli avanzati».</p>
  <ol class="path">{{PASSI}}</ol>
</div></section>

<section class="band" style="padding-top:0"><div class="in">
  <h2>Cosa dicono gli agenti</h2><p class="lead">In sintesi, con il rapporto completo di ciascuno da aprire.</p>
  <div class="ags">{{AGENTI}}</div>
</div></section>

<section class="band" style="padding-top:0"><div class="in">
  <h2>Da decidere</h2><p class="lead">Le domande che gli agenti non possono risolvere da soli.</p>
  <ol class="dom">{{DOMANDE}}</ol>
  <p class="foot" style="margin-top:26px">Nei campioni di stile e nelle demo dei menu i numeri sono verosimili ma inventati. I caratteri vengono da Google Fonts: se non si caricano, la pagina usa quelli di sistema.</p>
</div></section>
