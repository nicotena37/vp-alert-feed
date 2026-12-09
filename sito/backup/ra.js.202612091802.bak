
/* ===================== Risk assessment dentro il sito (27/11/2026) ===================== */
const RA_CSS="\n:host{\n  --bg:#f4f6f8; --panel:#ffffff; --ink:#14243a; --muted:#5b6a7d; --line:#d9dfe7; --accent:#1d6670; --accent-weak:#e2eff0;\n  --b:#2f7d4f; --mb:#8a7a12; --ma:#c26a14; --a:#b3261e;\n  --b-bg:#e6f2ea; --mb-bg:#f5f0d6; --ma-bg:#fbe9d8; --a-bg:#f9e1df;\n  --f-display:\"Literata\",Georgia,\"Times New Roman\",serif; --f-body:\"Public Sans\",system-ui,-apple-system,\"Segoe UI\",sans-serif; --f-mono:\"JetBrains Mono\",ui-monospace,Menlo,Consolas,monospace;\n}\n@media (prefers-color-scheme:dark){:host(:not([data-theme=\"light\"])){\n  --bg:#0f1720; --panel:#16212d; --ink:#e5ebf2; --muted:#9aa8b8; --line:#2a3847; --accent:#5fb3bc; --accent-weak:#18343a;\n  --b:#6cc28f; --mb:#d6c55a; --ma:#f0a05a; --a:#f08077; --b-bg:#173226; --mb-bg:#33301a; --ma-bg:#3a2a19; --a-bg:#3d1f1d; color-scheme:dark}}\n:host([data-theme=\"dark\"]){\n  --bg:#0f1720; --panel:#16212d; --ink:#e5ebf2; --muted:#9aa8b8; --line:#2a3847; --accent:#5fb3bc; --accent-weak:#18343a;\n  --b:#6cc28f; --mb:#d6c55a; --ma:#f0a05a; --a:#f08077; --b-bg:#173226; --mb-bg:#33301a; --ma-bg:#3a2a19; --a-bg:#3d1f1d; color-scheme:dark}\n*{box-sizing:border-box}\n[hidden]{display:none!important}\n.rabody{background:var(--bg);color:var(--ink);font-family:var(--f-body);font-size:15px;line-height:1.5;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));padding-block:0 40px;margin:0}\n.wrap{max-width:1120px;margin:0 auto}\nheader.top{padding-block:24px 10px;display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end;justify-content:space-between}\nh1{font-family:var(--f-display);font-weight:650;font-size:28px;margin:0;text-wrap:balance}\nh1 small{display:block;font-family:var(--f-body);font-size:12px;font-weight:600;color:var(--muted);letter-spacing:.08em;text-transform:uppercase;margin-bottom:4px}\nh2{font-family:var(--f-display);font-weight:650;font-size:21px;margin:0;display:flex;gap:10px;align-items:baseline;text-wrap:balance}\nh2 .n{font-family:var(--f-mono);font-size:13px;color:var(--accent);font-weight:500}\nh3.groupt{font-family:var(--f-display);font-size:17px;font-weight:650;margin:14px 0 0}\np.hint{margin:0;color:var(--muted);max-width:75ch}\n.row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}\n.btn{border:1px solid var(--accent);background:var(--accent);color:var(--panel);border-radius:7px;padding:8px 14px;font:600 14px var(--f-body);cursor:pointer}\n.btn.ghost{background:transparent;color:var(--accent)}\n.btn.sm{padding:3px 9px;font-size:12px}\n.btn:disabled{opacity:.45;cursor:not-allowed}\n.btn:focus-visible,.steps button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,summary:focus-visible,.rac:focus-visible,.plus:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\ninput[type=text],input[type=number],textarea,select{font:inherit;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:7px;padding:8px 10px;min-width:0}\ntextarea{width:100%;min-height:90px;resize:vertical}\n.status{font-size:13px;color:var(--muted);min-height:1.3em}.status.err{color:var(--a)}\n.small{font-size:12px;color:var(--muted)}.mono{font-family:var(--f-mono)}\nsection.step,.panel{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:20px;display:grid;gap:14px;min-width:0}\n.win{max-height:58vh;overflow:auto;border:1px solid var(--line);border-radius:8px;padding:8px;background:var(--bg);display:grid;gap:8px;align-content:start;min-width:0}\n.win.tall{max-height:64vh}\n.steps{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 14px}\n.steps button{border:1px solid var(--line);background:var(--panel);color:var(--muted);border-radius:999px;padding:5px 12px;font:500 13px var(--f-body);cursor:pointer}\n.steps button[aria-current=\"step\"]{background:var(--accent);border-color:var(--accent);color:var(--panel)}\n.steps button.done{color:var(--accent);border-color:var(--accent)}\n.steps button:disabled{opacity:.5;cursor:not-allowed}\n/* home */\n.split{display:grid;grid-template-columns:1fr auto 1fr;gap:16px;align-items:stretch;margin-top:8px}\n.split .panel{align-content:start;grid-template-rows:auto 1fr}\n.split .win{max-height:none;height:62vh;background:var(--panel)}\n.plusc{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;font-size:12px;font-weight:600;color:var(--accent);width:104px}\n.plus{width:68px;height:68px;border-radius:50%;border:2px solid var(--accent);background:var(--accent);color:var(--panel);font-size:40px;line-height:1;cursor:pointer;display:grid;place-items:center;padding-bottom:5px}\n.plus:hover{background:var(--panel);color:var(--accent)}\n@media (max-width:780px){.split{grid-template-columns:1fr}.split .win{height:34vh}.plusc{width:auto;flex-direction:row;justify-content:center;order:2}.split>.panel:first-child{order:1}.split>.panel:last-child{order:3}}\n.rac{border:1px solid var(--line);border-radius:8px;padding:10px 12px;background:var(--bg);display:grid;gap:3px;cursor:pointer;text-align:left;font:inherit;color:var(--ink);width:100%;min-width:0}\n.rac:hover{border-color:var(--accent)}\n.rw{display:grid;gap:4px;min-width:0}.rw .rdel{justify-self:end}.rw .rdel.ok{border-color:var(--bad,#b3261e);color:var(--bad,#b3261e)}\n.rac b{overflow-wrap:anywhere}.rac span{font-size:12px;color:var(--muted)}\n/* temi */\ndetails.tem{border:1px solid var(--line);border-radius:8px;padding:6px 12px;background:var(--panel);min-width:0}\ndetails.tem>summary{cursor:pointer;font-weight:600;display:flex;justify-content:space-between;gap:8px;align-items:center}\ndetails.tem>summary label{display:flex;gap:8px;align-items:center;font-weight:600}\ndetails.tem .c{font-family:var(--f-mono);font-size:12px;color:var(--muted);font-weight:400}\ndetails.tem label.ai{display:flex;gap:8px;align-items:flex-start;padding:3px 0 3px 22px;font-size:14px}\ndetails.tem label.ai .c{margin-left:auto}\n.new{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--accent)}\n.act{border:1px solid var(--line);border-radius:8px;padding:10px 12px;display:grid;grid-template-columns:auto 1fr;gap:4px 10px;align-items:start;min-width:0;background:var(--panel)}\n.act .t{font-weight:600;min-width:0;overflow-wrap:anywhere}\n.act .m{grid-column:2;color:var(--muted);font-size:13px;min-width:0;overflow-wrap:anywhere}\n.chip{display:inline-block;font-size:12px;border-radius:999px;padding:1px 8px;border:1px solid var(--line);color:var(--muted);margin-right:4px;white-space:nowrap}\n.chip.P{border-color:var(--accent);color:var(--accent)}.chip.ab{border-color:var(--ma);color:var(--ma)}\n.chip.ok{background:var(--b-bg);color:var(--b);border-color:transparent}\n.parte{display:flex;gap:8px;align-items:center;padding:3px 0 3px 4px;font-size:14px;border-top:1px dashed var(--line)}\n.parte label{display:flex;gap:8px;align-items:flex-start;flex:1;min-width:0;overflow-wrap:anywhere}\n/* livelli */\n.opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px}\n.opt{border:1px solid var(--line);border-radius:8px;padding:12px;display:grid;gap:8px;cursor:pointer;background:var(--bg);align-content:start;min-width:0}\n.opt:has(input:checked){border-color:var(--accent);background:var(--accent-weak)}\n.opt b{font-size:15px}.opt>span{font-size:13px;color:var(--muted)}\n.ex{border-top:1px dashed var(--line);padding-top:8px;display:grid;gap:6px;font-size:13px}\n.ex .e{border-left:3px solid var(--accent);padding-left:8px}.ex .e i{display:block;font-style:normal;color:var(--muted);font-size:12px}\n.ex .tag{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--accent)}\n.lvl{display:inline-block;font-size:12px;font-weight:700;border-radius:5px;padding:2px 8px;white-space:nowrap}\n.l0{background:var(--b-bg);color:var(--b)}.l1{background:var(--mb-bg);color:var(--mb)}.l2{background:var(--ma-bg);color:var(--ma)}.l3{background:var(--a-bg);color:var(--a)}.lx{background:var(--bg);color:var(--muted)}\n.tw{overflow-x:auto;border:1px solid var(--line);border-radius:8px}\ntable{border-collapse:collapse;width:100%;font-size:13px}\nth,td{padding:7px 9px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}\nth{font-weight:600;color:var(--muted);background:var(--bg);position:sticky;top:0}\ntd.num,th.num{text-align:right;font-variant-numeric:tabular-nums;font-family:var(--f-mono)}\n/* adempimenti */\n.ar{border:1px solid var(--line);border-radius:8px;padding:9px 12px;display:grid;grid-template-columns:1fr auto;gap:2px 12px;align-items:center;cursor:pointer;background:var(--panel);text-align:left;font:inherit;color:var(--ink);width:100%;min-width:0}\n.ar:hover{border-color:var(--accent)}.ar b{overflow-wrap:anywhere}.ar .s{font-size:12px;color:var(--muted);grid-column:1;overflow-wrap:anywhere}\n.ar .r{grid-column:2;grid-row:1/3;display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:flex-end}\nq{display:block;font-size:13px;color:var(--muted);border-left:3px solid var(--line);padding-left:10px;quotes:none}\nq.ok{border-left-color:var(--b)}q.ko{border-left-color:var(--a)}\n.fx{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px 12px;font-size:13px}\n.fx label{display:grid;gap:2px;color:var(--muted)}.fx select,.fx input{padding:5px 7px;width:100%}\n.pr{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:13px;border-top:1px dashed var(--line);padding-top:6px}.pr .nm{flex:1 1 200px;min-width:0}\n.res{display:flex;flex-wrap:wrap;gap:12px;align-items:center;font-size:13px}\n.box{border:1px solid var(--line);border-radius:8px;padding:10px 12px;background:var(--bg);display:grid;gap:8px}\n.box h4{margin:0;font-size:12px;letter-spacing:.07em;text-transform:uppercase;color:var(--muted)}\ndialog{border:1px solid var(--line);border-radius:10px;background:var(--panel);color:var(--ink);max-width:min(860px,calc(100vw - 24px));width:100%;padding:18px;max-height:92vh}\ndialog::backdrop{background:rgb(0 0 0 / .4)}\ndialog .body{display:grid;gap:12px;max-height:68vh;overflow:auto;padding-right:4px}\npre.testo{white-space:pre-wrap;font:13px/1.55 var(--f-body);margin:0;overflow-wrap:anywhere}\n.bar{height:6px;border-radius:3px;background:var(--accent);min-width:2px}\n@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}\n#bAd{padding:6px 6px 0}.adesc p{margin:0 0 8px;line-height:1.55}ul.dl{margin:4px 0 10px;padding-left:20px;display:grid;gap:3px}ul.dl li{line-height:1.45}\nul.comp{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:8px}ul.comp li{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 10px;border:1px solid var(--line);border-radius:10px}ul.comp li>div{display:grid;gap:2px;min-width:0}ul.comp li .small{color:var(--muted)}\n.tx p{margin:0 0 .8em;line-height:1.6;max-width:70ch}\n#pTesto mark{background:#ffe08a;color:#222;padding:1px 2px;border-radius:3px}\n\n/* ===== stile Compliance dyAInamic ===== */\n\n:host{--bg:#E6DFD3;--panel:#EFEAE0;--ink:#111111;--muted:#5E574F;--line:rgba(0,0,0,.12);--accent:#A63F00;--accent-weak:#E6D2BE;--fill:#F47A20;--fill-ink:#1A0F0C;\n --b:#2E6B45;--mb:#7A6200;--ma:#A04A00;--a:#9E2A1E;--b-bg:#D5E2D2;--mb-bg:#EDE3BF;--ma-bg:#F0D6BE;--a-bg:#EFD0CA;\n --f-display:\"Geist\",ui-sans-serif,system-ui,-apple-system,\"Segoe UI\",sans-serif;--f-body:\"Geist\",ui-sans-serif,system-ui,-apple-system,\"Segoe UI\",sans-serif;--f-mono:ui-monospace,\"SF Mono\",Menlo,Consolas,monospace}\n@media (prefers-color-scheme:dark){:host(:not([data-theme=\"light\"])){--bg:#1A0F0C;--panel:#241611;--ink:#F2F0EC;--muted:#9C928A;--line:rgba(242,240,236,.14);--accent:#F47A20;--accent-weak:#3B2216;\n --b:#7FBF96;--mb:#E3C35A;--ma:#F0A05A;--a:#EF7F76;--b-bg:#1F3226;--mb-bg:#38301A;--ma-bg:#3B2A18;--a-bg:#3E211E;color-scheme:dark}}\n:host([data-theme=\"dark\"]){--bg:#1A0F0C;--panel:#241611;--ink:#F2F0EC;--muted:#9C928A;--line:rgba(242,240,236,.14);--accent:#F47A20;--accent-weak:#3B2216;\n --b:#7FBF96;--mb:#E3C35A;--ma:#F0A05A;--a:#EF7F76;--b-bg:#1F3226;--mb-bg:#38301A;--ma-bg:#3B2A18;--a-bg:#3E211E;color-scheme:dark}\n.rabody{line-height:1.6;-webkit-font-smoothing:antialiased}\nh1,h2,h3.groupt{font-family:var(--f-display);font-weight:700;letter-spacing:-.02em;line-height:1.08}\nh1{font-size:clamp(28px,4vw,40px)}\nsection.step,.panel,.box,.opt,.act,.ar,.rac,details.tem,dialog,.tw{border-radius:16px}\n.btn{border-radius:999px;padding:9px 20px;font-weight:500;background:var(--fill);border-color:var(--fill);color:var(--fill-ink)}\n.btn.ghost{background:transparent;color:var(--ink);border-color:var(--line)}.btn.ghost:hover{border-color:var(--accent);color:var(--accent)}\n.btn.sm{padding:4px 12px}\n.steps button{border-radius:999px}.steps button[aria-current=\"step\"]{background:var(--fill);border-color:var(--fill);color:var(--fill-ink)}\n.plus{background:var(--fill);border-color:var(--fill);color:var(--fill-ink)}\n/* semaforo */\n.sem{display:inline-flex;align-items:center;gap:7px;font-size:12px;white-space:nowrap}\n.sem .lamps{display:inline-flex;gap:3px;padding:3px 5px;border-radius:999px;background:#1A0F0C}\n.sem .lamps i{width:9px;height:9px;border-radius:50%;opacity:.22}\n.sem .lamps i.g{background:#3FB16B}.sem .lamps i.y{background:#F2C230}.sem .lamps i.r{background:#E5483B}\n.sem .lamps i.on{opacity:1;box-shadow:0 0 6px currentColor}\n.sem .lamps i.g.on{color:#3FB16B}.sem .lamps i.y.on{color:#F2C230}.sem .lamps i.r.on{color:#E5483B}\n.sem b.t0{color:var(--b)}.sem b.t1{color:var(--mb)}.sem b.t2{color:var(--ma)}.sem b.t3{color:var(--a)}\n.sem.lg{font-size:17px;font-weight:700}.sem.lg .lamps{padding:5px 8px;gap:5px}.sem.lg .lamps i{width:14px;height:14px}\n/* rimedi */\n.rimbox{border-left:4px solid var(--ma)}.rimbox.l3{border-left-color:var(--a)}.rimbox.l1{border-left-color:var(--mb)}\n.rim{display:grid;grid-template-columns:160px minmax(0,1fr) 140px 120px 130px auto;gap:6px;align-items:center;padding:8px 0;border-top:1px dashed var(--line)}\n.rim .az{min-width:0;grid-column:1/-1;grid-row:1;font-weight:600}\n.ver .sem{white-space:normal;flex-wrap:wrap}\n.rim .cst{display:flex;align-items:center;gap:4px}.rim .cst input{width:90px}\n.rim .copre{grid-column:1/-1;font-size:12.5px;color:var(--accent);font-weight:600}\n.esito{padding:12px 16px;border-radius:14px;background:var(--accent-weak);font-size:15px;line-height:1.5}\ntr.multi td{background:color-mix(in srgb,var(--fill) 8%,transparent)}\nul.mini{list-style:none;margin:4px 0 0;padding:0;display:grid;gap:4px;font-size:12.5px}ul.mini li{display:flex;gap:8px;align-items:flex-start}ul.mini li .sem{padding-top:3px}\n\n@media (max-width:820px){.rim{grid-template-columns:1fr 1fr}.rim .az{grid-column:1/-1}}\n/* report */\n.report{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:22px;display:grid;gap:14px;margin-bottom:22px}\n.rhead{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:flex-start}\n.rhead small,.ver small{font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}\n.rhead h2{font-size:clamp(24px,3vw,32px);margin:4px 0}\n.verdetti{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}\n@media (max-width:820px){.verdetti{grid-template-columns:1fr}}\n.ver{background:var(--bg);border:1px solid var(--line);border-radius:16px;padding:16px;display:grid;gap:8px;align-content:start}\n.ver p{margin:0;font-size:14px;color:var(--muted)}.ver .big{font-family:var(--f-display);font-size:30px;font-weight:700;letter-spacing:-.02em}\n.cause{display:flex;flex-wrap:wrap;gap:6px}\n.warn{margin:0;padding:10px 14px;border-radius:12px;background:var(--a-bg);color:var(--a);font-size:14px}\n.fasi{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}@media (max-width:820px){.fasi{grid-template-columns:1fr}}\n.fase{background:var(--bg);border:1px solid var(--line);border-radius:16px;padding:14px}.fase ul{margin:8px 0 0;padding-left:18px;display:grid;gap:6px;font-size:14px}.fase small{display:block;color:var(--muted);font-size:12px}\nol.procs,ol.strat{margin:0;padding-left:20px;display:grid;gap:8px;max-width:90ch}\n/* ===== Caratteri v3: Bodoni Moda (titoli), Hanken Grotesk (testo e interfaccia), Martian Mono (codici e numeri). Tutti SIL OFL, ospitati nel sito ===== */\n\n\n\n\n:host{--f-display:\"Bodoni Moda\",\"Didot\",\"Bodoni 72\",Georgia,serif;--f-title:var(--f-display);\n --f-body:\"Hanken Grotesk\",ui-sans-serif,system-ui,-apple-system,\"Segoe UI\",sans-serif;\n --f-mono:\"Martian Mono\",ui-monospace,\"SF Mono\",Menlo,Consolas,monospace}\n.rabody{font-family:var(--f-body);font-size:15.5px;font-feature-settings:\"ss01\",\"cv11\";letter-spacing:.003em}\nh1,h2,h3,.brand b,.stat .n,.kpi .v,.fase4 h3,.fase4 .big,.ver .big,.empty strong,.drawer h2,.panel h2,.sett h3,.iterpick b{font-family:var(--f-display);font-weight:600;letter-spacing:-.012em;font-optical-sizing:auto;text-wrap:balance}\nh1,.homehero h1{font-weight:700;letter-spacing:-.02em}\n.card h4{font-family:var(--f-body);font-weight:700;letter-spacing:-.01em}\n.fgroup h3,.drawer h3,dl.fields dt,th{font-family:var(--f-body);font-weight:700;letter-spacing:.06em}\n.stat .n,.kpi .v,.fase4 .big,.ver .big{font-variant-numeric:lining-nums;font-weight:700}\n.eyebrow,.fase4 .fn,.navgrp,.rhead small,.ver small{font-family:var(--f-body);font-weight:700;letter-spacing:.09em}\n.id,.mono,.n,.nav .n,.tabs .n,code{font-family:var(--f-mono);font-size:.82em;letter-spacing:0;font-variant-numeric:tabular-nums}\np,.lede,.desc{text-wrap:pretty}\n::selection{background:#F47A20;color:#1A0F0C}\n@media (prefers-color-scheme:dark){:host(:not([data-theme=\"light\"])) .rabody{letter-spacing:.008em}}\n:host([data-theme=\"dark\"]) .rabody{letter-spacing:.008em}\n.fase4 .righe span{font-family:var(--f-body);font-variant-numeric:tabular-nums;font-size:13px}\nh2 .n{font-family:var(--f-mono)}\n.ar b,.act .t,.rac b{font-family:var(--f-body)}\n\n\n/* ===== Perla v4: bianco, nero, palette Perla; Literata + Mona Sans + Azeret Mono (SIL OFL, file del sito) ===== */\n\n\n\n:host{\n  --p50:#FCFAF7;--p100:#F9F6EE;--p200:#F4F0E4;--p300:#F0E9D8;--perla:#EAE0C8;--p500:#BBB3A0;--p600:#8C8678;--p700:#5E5A50;--p800:#2F2D28;\n  --rosa:#FB7185;--giallo:#FACC15;--acqua:#2DD4BF;--cielo:#38BDF8;\n  --ease-out:cubic-bezier(.23,1,.32,1);\n  --f-display:\"Literata\",Georgia,\"Times New Roman\",serif;--f-title:var(--f-display);\n  --f-body:\"Mona Sans\",ui-sans-serif,system-ui,-apple-system,\"Segoe UI\",sans-serif;\n  --f-mono:\"Azeret Mono\",ui-monospace,\"SF Mono\",Menlo,Consolas,monospace;\n  --sel-bg:#FACC15;--sel-ink:#000;--focus:#2F2D28}\n@media (prefers-color-scheme:dark){:host(:not([data-theme=\"light\"])){--sel-bg:#FACC15;--sel-ink:#000;--focus:#EAE0C8}}\n:host([data-theme=\"dark\"]){--focus:#EAE0C8}\n\n/* testo */\n.rabody{font-family:var(--f-body);font-size:16px;line-height:1.6;letter-spacing:0;font-feature-settings:normal;font-optical-sizing:auto;-webkit-font-smoothing:antialiased;caret-color:var(--focus)}\nh1,h2,h3,.brand b,.stat .n,.kpi .v,.fase4 h3,.fase4 .big,.ver .big,.empty strong,.drawer h2,.panel h2,.sett h3,.iterpick b,.legend3 b{\n  font-family:var(--f-display);font-weight:600;letter-spacing:-.015em;text-wrap:balance}\nh1,.homehero h1{font-weight:650;letter-spacing:-.022em;line-height:1.08}\nh2{line-height:1.15}h3{line-height:1.2}\n.stat .n,.kpi .v,.fase4 .big,.ver .big,.legend3 b,.big{font-variant-numeric:lining-nums tabular-nums;font-weight:600;letter-spacing:-.02em}\n.card h4,.toplist b{font-family:var(--f-body);font-weight:650;letter-spacing:-.006em;line-height:1.3}\np,.lede,.desc,li{text-wrap:pretty}\n.lede{max-width:68ch}\nth,dl.fields dt,.fgroup h3,.drawer h3{font-family:var(--f-body);font-weight:650;letter-spacing:.04em}\n.navgrp,.fase4 .fn,.rhead small,.ver small{font-family:var(--f-body);font-weight:650;letter-spacing:.07em}\n.id,.mono,code,kbd,.nav .n,.tabs .n,.fase4 .righe span{font-family:var(--f-mono);font-size:.8em;letter-spacing:0;font-variant-numeric:tabular-nums;font-weight:500}\n/* etichetta sopra i titoli: diventa un percorso discreto, non un richiamo */\n.eyebrow,.homehero .eyebrow{font-family:var(--f-body)!important;font-size:13px!important;font-weight:500!important;letter-spacing:0!important;text-transform:none!important;color:var(--muted)!important}\n.homehero .eyebrow{color:var(--hero-mut)!important}\n\n/* superfici del browser */\n::selection{background:var(--sel-bg);color:var(--sel-ink)}\n:focus-visible{outline:2px solid var(--focus);outline-offset:2px}\n:host{scrollbar-color:var(--p500) transparent}\na{text-underline-offset:.18em}\n\n/* pulsanti: piccolo schiacciamento, transizioni precise */\nbutton,.btn,.iconbtn,.opt,a.ext{transition:transform 160ms var(--ease-out),background-color 160ms ease,border-color 160ms ease,color 160ms ease}\nbutton:active:not(:disabled),.btn:active,.iconbtn:active,a.ext:active{transform:scale(.97)}\n@media (prefers-reduced-motion:reduce){button:active:not(:disabled),.btn:active,.iconbtn:active,a.ext:active{transform:none}}\n/* colori Perla: risk assessment */\n:host{--bg:#FFFFFF;--panel:#FCFAF7;--ink:#000000;--muted:#5E5A50;--line:rgba(47,45,40,.14);--accent:#2F2D28;--accent-weak:#F4F0E4;--fill:#2F2D28;--fill-ink:#FFFFFF;\n --b:#0F766E;--mb:#854D0E;--ma:#C2410C;--a:#BE123C;--b-bg:#CCFBF1;--mb-bg:#FEF3C7;--ma-bg:#FFE8DC;--a-bg:#FFE4E8;--bad:#BE123C}\n@media (prefers-color-scheme:dark){:host(:not([data-theme=\"light\"])){--bg:#141310;--panel:#1C1B17;--ink:#F9F6EE;--muted:#BBB3A0;--line:rgba(249,246,238,.12);--accent:#EAE0C8;--accent-weak:#2F2D28;--fill:#EAE0C8;--fill-ink:#141310;\n --b:#2DD4BF;--mb:#FACC15;--ma:#FDBA74;--a:#FB7185;--b-bg:#123530;--mb-bg:#3A3216;--ma-bg:#3A2616;--a-bg:#3A1C22;--bad:#FB7185;color-scheme:dark}}\n:host([data-theme=\"dark\"]){--bg:#141310;--panel:#1C1B17;--ink:#F9F6EE;--muted:#BBB3A0;--line:rgba(249,246,238,.12);--accent:#EAE0C8;--accent-weak:#2F2D28;--fill:#EAE0C8;--fill-ink:#141310;\n --b:#2DD4BF;--mb:#FACC15;--ma:#FDBA74;--a:#FB7185;--b-bg:#123530;--mb-bg:#3A3216;--ma-bg:#3A2616;--a-bg:#3A1C22;--bad:#FB7185;color-scheme:dark}\n.rabody{background:var(--bg);color:var(--ink)}\nh2 .n{font-family:var(--f-mono)}\n.ar b,.act .t,.rac b{font-family:var(--f-body)}\n/* semaforo con i colori della palette */\n.sem .lamps{background:#2F2D28}\n.sem .lamps i.g{background:#2DD4BF}.sem .lamps i.y{background:#FACC15}.sem .lamps i.r{background:#FB7185}\n.sem .lamps i.g.on{color:#2DD4BF}.sem .lamps i.y.on{color:#FACC15}.sem .lamps i.r.on{color:#FB7185}\n.sem .lamps i.on{box-shadow:0 0 5px currentColor}\n\nh1 small,.rhead small{font-family:var(--f-body)!important;font-size:13px!important;font-weight:500!important;letter-spacing:0!important;text-transform:none!important;color:var(--muted)!important}\nh3.groupt{font-weight:600!important;letter-spacing:-.008em!important;font-size:18px!important;line-height:1.25!important}\nh3.groupt strong{font-weight:inherit}\nth.num,th.num *{font-family:var(--f-body)!important;font-variant-numeric:normal}\ntd.num{font-family:var(--f-body);font-variant-numeric:tabular-nums lining-nums;font-weight:500}\n\n:host{display:block}\n.rabody{min-height:60vh;padding-top:8px;padding-right:max(24px,env(safe-area-inset-right,0px))!important}\nheader.top #bHome{display:none!important}\n.raown{gap:10px;margin:2px 0 10px;flex-wrap:wrap}.raown label{display:flex;flex-direction:column;gap:3px;flex:1 1 180px;color:var(--muted)}.raown input{font:inherit}\n:host,:host(:not([data-theme=\"light\"])),:host([data-theme=\"dark\"]),:host([data-theme=\"light\"]){--bg:#000000;--panel:#0A0A0A;--ink:#EDEDED;--muted:#A1A1A1;--line:#1F1F1F;--accent:#EDEDED;--accent-weak:#141414;--fill:#EDEDED;--fill-ink:#0A0A0A;--b:#45D483;--mb:#F2C94C;--ma:#F59E5B;--a:#FF6369;--b-bg:#0F2619;--mb-bg:#2A2410;--ma-bg:#2A1A0E;--a-bg:#2A1214;--bad:#FF6369;--focus:#EDEDED;--sel-bg:#1C1C1C;--sel-ink:#EDEDED;--f-display:\"Onest\",ui-sans-serif,system-ui,sans-serif;--f-title:var(--f-display);--f-body:\"Onest\",ui-sans-serif,system-ui,sans-serif;--f-mono:\"Spline Sans Mono\",ui-monospace,Menlo,monospace;color-scheme:dark}.rabody{letter-spacing:0!important;background:#000;color:#EDEDED}.rabody h1{font-family:var(--f-display)!important;font-size:28px!important;font-weight:600!important;letter-spacing:-.02em!important}.rabody h2,.rabody h3{font-family:var(--f-display)!important;letter-spacing:-.01em!important}.rabody *{box-shadow:none!important}\n/* Lamina (A5, 07/12/2026) */\n";
const RA_BODY="\n<div class=\"wrap\">\n<header class=\"top\">\n  <h1><small>Compliance dyAInamic<\/small>Risk assessment normativo<\/h1>\n  <div class=\"row\"><span class=\"status\" id=\"stSalv\"><\/span><a class=\"btn ghost\" id=\"bHome\" href=\"https://claude.ai/artifact/9sqiC4C9dquH4deVS3xH4b\" target=\"_blank\" rel=\"noopener\" style=\"text-decoration:none\">← Compliance dyAInamic<\/a><button class=\"btn ghost\" id=\"bSet\" type=\"button\">Impostazioni pesi<\/button><\/div>\n<\/header>\n\n<!-- HOME -->\n<main id=\"vHome\">\n  <p class=\"hint\">Qui trovi i risk assessment in corso e quelli passati. Con il tasto + ne inizi uno nuovo.<\/p>\n  <p class=\"status\" id=\"stHome\">Carico l'archivio…<\/p>\n  <div class=\"split\">\n    <section class=\"panel\"><h2>In corso <span class=\"n\" id=\"nCorso\"><\/span><\/h2><div class=\"win\" id=\"lCorso\"><\/div><\/section>\n    <div class=\"plusc\"><button class=\"plus\" id=\"bNuovo\" type=\"button\" aria-label=\"Crea nuovo risk assessment\">+<\/button><span>Crea nuovo risk assessment<\/span><\/div>\n    <section class=\"panel\"><h2>Passati <span class=\"n\" id=\"nPass\"><\/span><\/h2><div class=\"win\" id=\"lPass\"><\/div><\/section>\n  <\/div>\n<\/main>\n\n<!-- WIZARD -->\n<main id=\"vWiz\" hidden>\n  <div class=\"row\" style=\"justify-content:space-between;margin-bottom:6px\">\n    <div class=\"row\"><button class=\"btn ghost sm\" id=\"bHome\" type=\"button\">← Elenco<\/button><input type=\"text\" id=\"titolo\" aria-label=\"Titolo del risk assessment\" style=\"min-width:260px;font-weight:600\"><\/div>\n    <div class=\"row\"><span class=\"status\" id=\"stSalv2\"><\/span><button class=\"btn\" id=\"bSalva\" type=\"button\">Salva<\/button><\/div>\n  <\/div>\n  <div class=\"row raown\"><label class=\"small\">Owner del risk assessment<input id=\"raOwner\" list=\"dlUff\" placeholder=\"es. Funzione Antiriciclaggio\"></label><label class=\"small\">Revisore<input id=\"raRev\" list=\"dlUff\" placeholder=\"es. Risk Management\"></label><label class=\"small\">Approvato da<input id=\"raAppr\" list=\"dlUff\" placeholder=\"es. Consiglio di amministrazione\"></label><label class=\"small\">Data di approvazione<input type=\"date\" id=\"raApprD\"></label></div>\n  <nav class=\"steps\" id=\"steps\" aria-label=\"Passi\"><\/nav>\n\n  <section class=\"step\" data-s=\"1\" id=\"s1\">\n    <h2><span class=\"n\">1<\/span>Perimetro e ambiti da analizzare<\/h2>\n    <p class=\"hint\">Spunta gli ambiti, oppure parti dai processi della banca. La finestra scorre: ci sono tutte le tematiche. Il numero è quante norme in vigore hanno quella voce come principale.<\/p>\n    <div class=\"row\" role=\"radiogroup\" aria-label=\"Perimetro\" id=\"perRow\"><\/div><p class=\"hint\" id=\"perHint\"><\/p>\n    <div class=\"row\" role=\"radiogroup\" aria-label=\"Punto di partenza\"><label><input type=\"radio\" name=\"modo\" value=\"amb\"> Per ambiti<\/label><label><input type=\"radio\" name=\"modo\" value=\"proc\"> Per processi (tassonomia ABI Lab)<\/label>\n      <input type=\"text\" id=\"fAmb\" placeholder=\"Filtra (es. outsourcing, DORA, reclami)\" style=\"flex:1 1 220px\"><span class=\"status\" id=\"selAmb\"><\/span><\/div>\n    <div class=\"win tall\" id=\"tem\"><p class=\"status\">Carico la biblioteca…<\/p><\/div>\n    <div class=\"row\"><button class=\"btn\" id=\"go2\" type=\"button\" disabled>Avanti<\/button><\/div>\n  <\/section>\n\n  <section class=\"step\" data-s=\"2\" id=\"s2\" hidden>\n    <h2><span class=\"n\">2<\/span>Cosa vuoi analizzare <span class=\"small\">(facoltativo)<\/span><\/h2>\n    <p class=\"hint\">Se vuoi restringere a una materia precisa, descrivila qui; se lasci vuoto, si analizzano gli ambiti scelti per intero.<\/p>\n    <textarea id=\"ogg\" placeholder=\"Es. Esternalizzazione di funzioni ICT essenziali a un fornitore cloud: contratto, registro delle informazioni, piano di uscita.\"><\/textarea>\n    <div class=\"row\">\n      <label class=\"row small\"><input type=\"checkbox\" id=\"incS\"> includi anche le norme con ambito secondario<\/label>\n      <label class=\"row small\"><input type=\"checkbox\" id=\"incAb\"> includi gli atti abrogati<\/label>\n    <\/div>\n    <div class=\"row\"><button class=\"btn ghost\" id=\"back1\" type=\"button\">Indietro<\/button><button class=\"btn\" id=\"go3\" type=\"button\">Avanti<\/button><span class=\"status\" id=\"st2\"><\/span><\/div>\n  <\/section>\n\n  <section class=\"step\" data-s=\"3\" id=\"s3\" hidden>\n    <h2><span class=\"n\">3<\/span>Norme da analizzare<\/h2>\n    <p class=\"hint\">Sono spuntate le norme con l'ambito scelto come principale; quelle con ambito secondario, se le hai incluse, sono proposte senza spunta. Restano fuori le norme senza adempimenti. Se una norma che ti aspetti non c'è, aggiungila con il tasto sotto.<\/p>\n    <span class=\"status\" id=\"st3\"><\/span>\n    <div class=\"win tall\" id=\"norme\"><\/div>\n    <div class=\"row\"><button class=\"btn ghost\" id=\"bAddNorma\" type=\"button\">+ Aggiungi norma<\/button><\/div>\n    <div class=\"row\"><button class=\"btn ghost\" id=\"back2\" type=\"button\">Indietro<\/button><button class=\"btn\" id=\"go4\" type=\"button\">Avanti<\/button><\/div>\n  <\/section>\n\n  <section class=\"step\" data-s=\"4\" id=\"s4\" hidden>\n    <h2><span class=\"n\">4<\/span>Parti di testo da analizzare<\/h2>\n    <p class=\"hint\">Gli adempimenti nasceranno solo dalle parti spuntate (le definizioni sono escluse). Con «Leggi testo intero» apri l'articolo completo. Ogni parte può dare più adempimenti.<\/p>\n    <div class=\"row\"><button class=\"btn ghost\" id=\"bParti\" type=\"button\">Proponi le parti con Claude (bozza veloce)<\/button><button class=\"btn ghost\" id=\"bStop3\" type=\"button\" hidden>Ferma<\/button><span class=\"status\" id=\"stParti\"><\/span><\/div>\n    <div class=\"win tall\" id=\"parti\"><\/div>\n    <div class=\"row\"><button class=\"btn ghost\" id=\"back3\" type=\"button\">Indietro<\/button><button class=\"btn\" id=\"go5\" type=\"button\">Avanti<\/button><\/div>\n  <\/section>\n\n  <section class=\"step\" data-s=\"5\" id=\"s5\" hidden>\n    <h2><span class=\"n\">5<\/span>Livello di dettaglio<\/h2>\n    <p class=\"hint\">Il livello cambia solo il numero di righe: più il livello è alto, più adempimenti simili sono riassunti in uno. Sotto ogni livello c'è l'esempio sulla stessa norma, il Regolamento DORA (artt. 28 e 30 sui fornitori di servizi TIC).<\/p>\n    <div class=\"opts\" id=\"livelli\"><\/div>\n    <h3 class=\"groupt\">Metodologia di valutazione<\/h3>\n    <p class=\"hint\">La metodologia cambia come è fatta la riga di valutazione di ogni adempimento.<\/p>\n    <div class=\"opts\" id=\"metodi\"><\/div>\n    <div class=\"row\"><button class=\"btn ghost\" id=\"back4\" type=\"button\">Indietro<\/button><button class=\"btn\" id=\"go6\" type=\"button\">Avanti<\/button><\/div>\n  <\/section>\n\n  <section class=\"step\" data-s=\"6\" id=\"s6\" hidden>\n    <h2><span class=\"n\">6<\/span>Adempimenti e valutazione<\/h2>\n    <div class=\"box\" id=\"richiesta\"><\/div>\n    <div class=\"row\"><label class=\"small\">Fondi propri della banca (€) <input type=\"number\" id=\"fp\" min=\"0\" step=\"1000000\" placeholder=\"es. 250000000\" style=\"width:170px\"><\/label><label class=\"small\">Fatturato annuo (€) <input type=\"number\" id=\"fat\" min=\"0\" step=\"1000000\" placeholder=\"es. 1000000000\" style=\"width:170px\"><\/label><span class=\"small\">Fondi propri e fatturato servono solo alla metodologia 4.<\/span><span class=\"status\" id=\"st5\"><\/span><\/div>\n    <div class=\"row small\" id=\"ordRow\" style=\"margin:6px 0\"><label>Ordina i singoli adempimenti per <select id=\"ord\"><option value=\"macro\">macroargomento<\/option><option value=\"norma\">norma<\/option><\/select><\/label><\/div>\n    <div class=\"win tall\" id=\"adem\"><\/div>\n    <div class=\"row\"><button class=\"btn ghost\" id=\"back5\" type=\"button\">Indietro<\/button><button class=\"btn\" id=\"go7\" type=\"button\">Vai al riepilogo<\/button><\/div>\n  <\/section>\n\n  <section class=\"step\" data-s=\"7\" id=\"s7\" hidden>\n    <h2><span class=\"n\">7<\/span>Riepilogo<\/h2>\n    <div class=\"row\"><label class=\"row small\"><input type=\"checkbox\" id=\"conf\"> Confronta le 5 metodologie<\/label><button class=\"btn ghost\" id=\"bCsv\" type=\"button\">Copia la tabella (CSV)<\/button><button class=\"btn\" id=\"bConcludi\" type=\"button\">Concludi il risk assessment<\/button><span class=\"status\" id=\"st6\"><\/span><\/div>\n    <div id=\"riep\"><\/div>\n    <div class=\"row\"><button class=\"btn ghost\" id=\"back6\" type=\"button\">Indietro<\/button><\/div>\n  <\/section>\n<\/main>\n<\/div>\n\n<datalist id=\"dlUff\"><\/datalist>\n<dialog id=\"dNorma\"><h2 style=\"margin:0 0 8px\">Aggiungi norma<\/h2>\n  <div class=\"body\">\n    <div class=\"box\"><h4>Cerca in biblioteca<\/h4><input type=\"text\" id=\"cerca\" placeholder=\"TUB, DORA, Circ. 285, D.Lgs. 231/2007, Reg. UE 2022/2554…\"><div class=\"win\" id=\"risCerca\" style=\"max-height:30vh\"><\/div><\/div>\n    <div class=\"box\"><h4>Altre norme delle tematiche scelte<\/h4><p class=\"small\" style=\"margin:0\">Norme con la tematica ma non proposte (ambito secondario o non incluse).<\/p><div id=\"tendine\" style=\"display:grid;gap:8px\"><\/div><\/div>\n    <div class=\"box\"><h4>Da PDF o dal web<\/h4><div class=\"row\"><label class=\"btn ghost\" for=\"pdf\">Carica un PDF<\/label><input type=\"file\" id=\"pdf\" accept=\"application/pdf\" hidden><button class=\"btn ghost\" type=\"button\" disabled title=\"Non ancora disponibile\">Ricerca web (in arrivo)<\/button><\/div><span class=\"status\" id=\"stPdf\"><\/span><\/div>\n  <\/div>\n  <div class=\"row\" style=\"margin-top:12px\"><button class=\"btn\" id=\"cNorma\" type=\"button\">Chiudi<\/button><\/div>\n<\/dialog>\n\n<dialog id=\"dTesto\"><h2 id=\"tTesto\" style=\"margin:0 0 8px;font-size:17px\"><\/h2><div class=\"body\"><div id=\"pTesto\"><\/div><\/div><div class=\"row\" style=\"margin-top:12px\"><button class=\"btn\" id=\"cTesto\" type=\"button\">Chiudi<\/button><\/div><\/dialog>\n\n<dialog id=\"dFonti\"><h2 id=\"tFonti\" style=\"margin:0 0 8px;font-size:17px\">Obblighi da cui è ricavato l'adempimento<\/h2><div class=\"body\"><div id=\"pFonti\"><\/div><\/div><div class=\"row\" style=\"margin-top:12px\"><button class=\"btn\" id=\"cFonti\" type=\"button\">Chiudi<\/button><\/div><\/dialog>\n\n<dialog id=\"dAd\"><div class=\"body\" id=\"bAd\"><\/div>\n  <div class=\"row\" style=\"margin-top:12px\"><button class=\"btn\" id=\"saveAd\" type=\"button\">Salva valutazione<\/button><button class=\"btn ghost\" id=\"cAd\" type=\"button\">Chiudi senza salvare<\/button><input type=\"text\" id=\"nrMot\" placeholder=\"Motivo (facoltativo)\" style=\"flex:1 1 150px;min-width:0\"><button class=\"btn ghost\" id=\"nrAd\" type=\"button\" title=\"Questo adempimento non riguarda la banca: non viene valutato ed esce dal riepilogo\">Non rilevante<\/button><button class=\"btn ghost\" id=\"risali\" type=\"button\" hidden title=\"Ricompone gli adempimenti puntuali nell'adempimento di livello superiore\">Torna al livello superiore<\/button><button class=\"btn ghost\" id=\"espl\" type=\"button\" hidden title=\"Sostituisce questo adempimento con gli adempimenti puntuali da cui deriva\">Scomponi in adempimenti più precisi<\/button><span class=\"status\" id=\"stAd\"><\/span><\/div>\n<\/dialog>\n\n<dialog id=\"dSet\">\n  <h2 style=\"font-family:var(--f-display);margin:0 0 6px\">Impostazioni pesi dei presidi<\/h2>\n  <p class=\"small\">Ogni peso resta nella fascia della sua natura: sistema 0,65–1,00 · procedura 0,50–0,85 · persona 0,45–0,70.<\/p>\n  <div class=\"tw\" style=\"max-height:55vh\"><table id=\"tSet\"><\/table><\/div>\n  <div class=\"row\" style=\"margin-top:12px\"><input type=\"text\" id=\"motSet\" placeholder=\"Motivo della modifica\" style=\"flex:1 1 240px\"><button class=\"btn ghost\" id=\"bStd\" type=\"button\">Ripristina standard<\/button><button class=\"btn\" id=\"bSave\" type=\"button\">Salva<\/button><button class=\"btn ghost\" id=\"bClose\" type=\"button\">Chiudi<\/button><\/div>\n<\/dialog>\n\n<dialog id=\"dPres\">\n  <h2 style=\"font-family:var(--f-display);margin:0 0 6px\">Aggiungi presidio<\/h2>\n  <div class=\"row\" style=\"margin-bottom:8px\"><select id=\"selPres\" style=\"flex:1 1 300px\"><\/select><button class=\"btn\" id=\"bAddPres\" type=\"button\">Aggiungi<\/button><\/div>\n  <p class=\"small\" style=\"margin:8px 0 4px\">Oppure scrivi un presidio nuovo:<\/p>\n  <div class=\"row\"><input type=\"text\" id=\"npNome\" placeholder=\"Nome del presidio\" style=\"flex:1 1 220px\">\n    <select id=\"npNat\"><option value=\"Sistema\">Sistema<\/option><option value=\"Procedura\" selected>Procedura<\/option><option value=\"Persona\">Persona<\/option><\/select>\n    <select id=\"npTipo\"><option>Preventivo<\/option><option>Rilevativo<\/option><\/select>\n    <input type=\"number\" id=\"npPeso\" step=\"0.05\" min=\"0.45\" max=\"1\" value=\"0.7\" style=\"width:80px\" aria-label=\"Peso\"><\/div>\n  <div class=\"row\" style=\"margin-top:8px\"><label class=\"row small\"><input type=\"checkbox\" id=\"npLib\" checked> salva nella libreria della banca<\/label><button class=\"btn\" id=\"bNewPres\" type=\"button\">Aggiungi presidio nuovo<\/button><button class=\"btn ghost\" id=\"bClosePres\" type=\"button\">Chiudi<\/button><\/div>\n  <p class=\"status\" id=\"stPres\"><\/p>\n<\/dialog>\n\n";
function raAvvia(ROOT){

"use strict";
const $=s=>ROOT.querySelector(s), $$=s=>[...ROOT.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const clone=o=>JSON.parse(JSON.stringify(o));
const LIV=["Basso","Medio-basso","Medio-alto","Alto"];
const lv=i=>i==null?'<span class="lvl lx">n.d.</span>':`<span class="lvl l${i}">${LIV[i]}</span>`;
const f2=x=>x==null?"—":(+x).toLocaleString("it-IT",{maximumFractionDigits:2});
const eur=x=>x==null?"—":Math.round(x).toLocaleString("it-IT")+" €";
const ora=()=>new Date().toLocaleTimeString("it-IT",{hour:"2-digit",minute:"2-digit"});
const data=iso=>{try{return new Date(iso).toLocaleDateString("it-IT",{day:"numeric",month:"short",year:"numeric"})}catch{return""}};
const NUOVI=new Set(["Credito al consumo","Valutazione del merito creditizio","Resilienza operativa digitale (DORA)","Intelligenza artificiale","Data governance","Servizi di accesso ai conti (PISP/AISP)","Requisiti patrimoniali e di liquidità","Risanamento e risoluzione","Vigilanza su gruppi e conglomerati","Riserve tecniche e solvibilità assicurativa","Succursali di paesi terzi","Sanzioni amministrative e reati societari","Gruppi bancari cooperativi e BCC","Infrastrutture di post-trading","Negoziazione algoritmica e internalizzazione sistematica","Salvaguardia dei beni dei clienti","Crowdfunding","Derivati su merci e quote di emissione","Commercializzazione di OICR","Trasferimenti di dati verso paesi terzi","Accessibilità e inclusione finanziaria","Revisione legale dei conti","Gestione sinistri RC auto","Whistleblowing"]);

/* ================= archivio: db condiviso, con ripiego sul browser ================= */
let DB=null; const wq={}, bus={};
const LS={g(k){try{return JSON.parse(localStorage.getItem("kv:"+k))}catch{return null}},s(k,v){try{localStorage.setItem("kv:"+k,JSON.stringify(v))}catch{}}};
const kv={
  async get(p){if(DB){const s=await DB.doc(p).get();return s.exists?clone(s.data()):null}return LS.g(p)},
  set(p,d){const run=async()=>{if(DB){await DB.doc(p).set(d)}else{LS.s(p,d);const c=p.split("/").slice(0,-1).join("/"),ix=LS.g("ix:"+c)||[],id=p.split("/").pop();if(!ix.includes(id)){ix.push(id);LS.s("ix:"+c,ix)}(bus[c]||[]).forEach(f=>f())}};
    return wq[p]=(wq[p]||Promise.resolve()).catch(()=>{}).then(run)},
  del(p){const run=async()=>{if(DB){await DB.doc(p).delete()}else{try{localStorage.removeItem("kv:"+p)}catch{}const c=p.split("/").slice(0,-1).join("/"),id=p.split("/").pop();LS.s("ix:"+c,(LS.g("ix:"+c)||[]).filter(x=>x!==id));(bus[c]||[]).forEach(f=>f())}};
    return wq[p]=(wq[p]||Promise.resolve()).catch(()=>{}).then(run)},
  async list(c){if(DB){const s=await DB.collection(c).get();return s.docs.map(d=>({...clone(d.data()),_id:d.id}))}return(LS.g("ix:"+c)||[]).map(id=>({...LS.g(c+"/"+id),_id:id}))},
  watch(c,cb,err){if(DB)return DB.collection(c).onSnapshot(s=>cb(s.docs.map(d=>({...clone(d.data()),_id:d.id}))),err);
    const f=()=>kv.list(c).then(cb);(bus[c]=bus[c]||[]).push(f);f();return()=>{bus[c]=bus[c].filter(x=>x!==f)}}};

/* ================= costanti metodologia ================= */
const FATT=[
 ["sanz","Sanzionatorio","I",.4,["nessuna o richiamo","fino a 500.000 €","fino a 5 mln € o % fatturato","oltre, penali o interdittive"]],
 ["rep","Reputazionale","I",.2,["solo interno","noto alle autorità","tocca la clientela","pubblicazione o caso mediatico"]],
 ["oper","Operativo","I",.2,["un ufficio","più uffici","processi core o IT","continuità operativa"]],
 ["econ","Economico e di rimedio","I",.2,["trascurabile","fino a 100.000 €","fino a 1 mln €","oltre"]],
 ["compl","Complessità","P",.3,["azione semplice","più azioni","più uffici o eccezioni","molti soggetti, soglie, rinvii"]],
 ["freq","Frequenza e volumi","P",.2,["una tantum","annuale","mensile o per operazione","continua, volumi alti"]],
 ["nov","Novità della norma","P",.2,["oltre 3 anni","modificata < 3 anni","nell'ultimo anno","nuova o in arrivo"]],
 ["ctrl","Esiti controlli passati","P",.2,["nessun rilievo","rilievi minori","audit o reclami ricorrenti","rilievi ispettivi o sanzioni"]],
 ["att","Attenzione dell'autorità","P",.1,["nessun segnale","Q&A o chiarimenti","priorità di vigilanza","indagine o richiamo in corso"]]];
const FASCIA={Sistema:[.65,1],Procedura:[.5,.85],Persona:[.45,.7]};
const PRES_STD=[
 ["Blocco automatico dell'operazione","Sistema",1.00,"Preventivo"],["Controllo automatico di coerenza e quadratura","Sistema",.90,"Preventivo"],
 ["Profilazione degli accessi e delle autorizzazioni","Sistema",.85,"Preventivo"],["Alert e monitoraggio automatico","Sistema",.80,"Rilevativo"],
 ["Tracciabilità e conservazione dei log","Sistema",.65,"Rilevativo"],["Doppia firma e separazione dei compiti","Procedura",.85,"Preventivo"],
 ["Procedura operativa scritta","Procedura",.75,"Preventivo"],["Checklist e modulistica obbligatoria","Procedura",.70,"Preventivo"],
 ["Piano di continuità testato","Procedura",.70,"Preventivo"],["Contratto e SLA con il fornitore, monitorati","Procedura",.65,"Rilevativo"],
 ["Policy o regolamento approvato dal CdA","Procedura",.60,"Preventivo"],["Reporting periodico agli organi","Procedura",.50,"Rilevativo"],
 ["Controllo di secondo livello","Persona",.70,"Rilevativo"],["Revisione interna (terzo livello)","Persona",.60,"Rilevativo"],
 ["Controllo manuale di primo livello","Persona",.55,"Rilevativo"],["Referente nominato","Persona",.50,"Preventivo"],["Formazione del personale","Persona",.45,"Preventivo"]];
const ADEG=[["Adeguato",1],["Parzialmente adeguato",.6],["Debole",.3],["Inadeguato o assente",0]];
const TEST=[["Testato, senza rilievi",1],["Non testato",.6],["Testato con rilievi",.5]];
/* scheda di test dei presidi: disegno (D), funzionamento (O), fiducia nel test (c) */
const TIPOT=[["Autovalutazione della prima linea",.5],["Controllo di secondo livello",.75],["Audit interno o test indipendente",1],["Verifica esterna o certificazione",1]];
const PROCT=[["Solo domande al responsabile",.3],["Osservazione del controllo",.55],["Ispezione dei documenti",.75],["Rielaborazione o test automatico",1]];
const FREQ=[["Annuale",1],["Trimestrale",2],["Mensile",5],["Settimanale",15],["Giornaliero",25],["Continuo o a ogni operazione",40]];
const GRAV=[["Lievi",0],["Significativi",.5],["Critici",.3]];
const DISC=[["cop","Copertura dell'obbligo",["solo una parte minima","circa metà","quasi tutti i punti","tutti i punti"],.4],["nat","Natura del controllo",["informale o occasionale","manuale","manuale con supporto del sistema","automatico"],.2],["tem","Tempestività",["rilevativo tardivo","rilevativo periodico","rilevativo tempestivo","preventivo"],.2],["for","Formalizzazione",["nessun responsabile né procedura","responsabile o procedura","responsabile e procedura scritta","anche separazione dei compiti e riesame"],.2]];
const ESITT=[["Nessun rilievo",1],["Rilievi lievi",.85],["Rilievi significativi",.5],["Rilievi critici",.2]];
const VOTI=[["Non rispettato",1],["Rispettato in parte",2],["Largamente rispettato",3],["Pienamente rispettato",4]];
const mesiDa=d=>{const t=new Date(d);if(isNaN(t))return 99;const n=new Date();return (n.getFullYear()-t.getFullYear())*12+(n.getMonth()-t.getMonth())+(n.getDate()<t.getDate()?-.5:0)};
const validita=m=>m<=12?1:m<=24?.7:.4;
/* D: media pesata dei quattro criteri di disegno (0,25-1); senza valutazione si usa l'adeguatezza storica */
function dispD(p){if(!p.dis)return ADEG[p.adeg??0][1];return DISC.reduce((s,[k,,,w])=>s+w*(p.dis[k]??3),0)/4}
/* O: funzionamento da casi provati ed eccezioni; test vecchi senza casi usano l'esito */
function testO(t){const fr=FREQ[t.freq??2][1];let O;
  if(t.n>0&&t.ecc!=null){const r=100*t.ecc/t.n;O=t.ecc===0?1:(!t.sist&&r<=(+t.tol||0))?.85:!t.sist?.5:.2;if(t.n<fr)O=Math.min(O,.85)}
  else O=ESITT[t.esito??0][1];
  if((t.proc??2)===0)O=Math.min(O,.5);return O}
const testC=t=>.5*PROCT[t.proc??2][1]+.3*TIPOT[t.tipo??2][1]+.2*validita(mesiDa(t.data));
/* fattore del presidio: (1-c)*0,6 + c*D*O sul test più affidabile; esiti negativi e rilievi aperti lo limitano; mai testato: 0,6*D */
function fattoreTest(p){const T=p.tests||[],D=dispD(p);
  if(!T.length)return p.dis?(.6*D):(p.test===0?1:p.test===2?.5:.6);
  let best=null;for(const t of T){const c=testC(t);if(!best||c>best.c)best={c,t}}
  const O=testO(best.t);let f=(1-best.c)*.6+best.c*D*O;
  for(const t of T){const m=mesiDa(t.data);if(m>24)continue;const o=testO(t);if(o<=.5&&(t.proc??2)>0)f=Math.min(f,D*o);
    if(t.aperti){const g=t.gr??(t.esito>=2?(t.esito===3?2:1):0);if(g>0)f=Math.min(f,GRAV[g][1])}}
  return f}
/* probabilità dai voti sugli obblighi: metà caso peggiore + metà media; la valutazione complessiva, se c'è, prevale */
function Pvoti(ad){const ids=(ad.fonti&&ad.fonti.length>1)?ad.fonti.map(f=>f.pid):[ad._id],V=ad.voti||{},ps=ids.filter(i=>V[i]).map(i=>5-V[i]);
  const calc_=ps.length?.5*Math.max(...ps)+.5*ps.reduce((s,x)=>s+x,0)/ps.length:null,over=ad.vtot?5-ad.vtot:null;
  return (calc_==null&&over==null)?null:{calc:calc_,over,eff:over??calc_,n:ps.length,tot:ids.length}}
const STATI=["Conforme","Largamente conforme","Parzialmente conforme","Non conforme o non valutato"];
const ESEMPIO={norma:"Reg. (UE) 2022/2554 (DORA), artt. 28 e 30",
 puntuali:{n:41,ex:[["art. 28 c. 3","Mantenere e aggiornare il registro delle informazioni su tutti gli accordi contrattuali per servizi TIC prestati da terzi."],["art. 28 c. 4 lett. d","Svolgere la due diligence sul potenziale fornitore prima di stipulare il contratto."],["art. 30 c. 2 lett. b","Indicare nel contratto le località di svolgimento e conservazione dei dati e l'obbligo del fornitore di avvisare prima di cambiarle."]]},
 prescrizioni:{n:7,ex:[["art. 28 c. 3","Tenere il registro dei contratti TIC e comunicare i dati alle autorità.","riassume 5 adempimenti puntuali: registro, distinzione per funzioni essenziali, comunicazione annuale, accesso su richiesta, avviso tempestivo"],["art. 28 c. 4–5","Valutare ogni fornitore e ogni accordo prima della firma.","riassume 6 adempimenti puntuali: funzione essenziale, condizioni di vigilanza, rischi e concentrazione, due diligence, conflitti d'interessi, standard di sicurezza"]]},
 obblighi:{n:2,ex:[["art. 28 c. 1–5","Governare il rischio dei fornitori TIC e valutarli prima del contratto.","riassume 16 adempimenti puntuali (3 prescrizioni)"],["art. 28 c. 6–8; art. 30","Costruire contratti idonei, controllare il fornitore e prepararne l'uscita.","riassume 25 adempimenti puntuali (4 prescrizioni)"]]},
 pilastri:{n:1,ex:[["artt. 28–30","Gestione del rischio derivante dai fornitori terzi di servizi TIC.","riassume tutti i 41 adempimenti puntuali (7 prescrizioni, 2 obblighi)"]]}};
const LIVELLI=[
 ["puntuali","Elementi puntuali","Ogni singola parte di testo con un comportamento richiesto crea un adempimento. Una parte può crearne più di uno."],
 ["prescrizioni","Prescrizioni","Dal 25% al 35% del totale: da 2 a 5 adempimenti simili, della stessa norma e dello stesso articolo, diventano un unico adempimento."],
 ["obblighi","Obblighi","Dal 7% al 20% del totale: gli adempimenti collegati dello stesso tema diventano un unico adempimento."],
 ["pilastri","Pilastri","Poche aree di compliance (dall\'1,2% al 6% del totale): ogni area è un unico adempimento."]];
const METODI=[
 ["m1","1 · Matrice inerente × vulnerabilità","Riga con impatto (4 fattori) e probabilità (5 fattori); i presidi danno la vulnerabilità e il residuo esce dalla matrice 4×4 (schema antiriciclaggio Banca d'Italia)."],
 ["m2","2 · Riduzione percentuale","Riga con i fattori del rischio inerente e l'elenco dei presidi con peso, adeguatezza e test: l'efficacia complessiva riduce il rischio in percentuale."],
 ["m3","3 · Fattori ponderati (predefinita)","Riga con 9 fattori, ciascuno col suo peso e il suo contributo al punteggio, più i presidi."],
 ["m4","4 · Perdita attesa in euro","Riga con la probabilità annua, la sanzione in euro e i costi di rimedio, più i presidi: esce una perdita attesa in euro rispetto ai fondi propri."],
 ["m5","5 · Regole a soglia","Riga con lo stato di conformità e i presidi: il residuo scende di 0, 1 o 2 livelli rispetto all'inerente."]];

/* ================= stato ================= */
/* adempimenti non riferiti alle banche (autorità, fornitori TIC, Stati membri…): mai mostrati */
const ESCL=new Set(["a012", "a013", "a014", "a017", "a020", "a026", "a027", "a043", "a044", "a102", "a141", "a157", "a160", "a196", "a197", "a199", "a200", "a203", "a227", "a228", "a423", "a424", "a425", "a426", "a427", "a428", "a429", "a430", "a431", "a432", "a433", "a444", "a459", "a475", "a479", "a480"]);
const MACRO_ORD=["Valutazione del rischio e organizzazione antiriciclaggio","Adeguata verifica della clientela","Titolare effettivo","Adeguata verifica rafforzata e semplificata","Esecuzione da parte di terzi","Obbligo di astensione","Conservazione dei dati e delle informazioni","Segnalazione delle operazioni sospette e comunicazioni alla UIF","Limitazioni all'uso del contante e dei titoli al portatore","Organi di controllo, formazione e segnalazioni interne","Governance e gestione dei rischi TIC","Sicurezza dei sistemi, dei dati e degli accessi","Continuità operativa e ripristino","Incidenti TIC: gestione, classificazione e segnalazione","Test di resilienza operativa digitale e TLPT","Rischi da fornitori terzi di servizi TIC e registro degli accordi","Ambito di applicazione per tipo di entità"];
let MACROMAP={};
let PERMAP={};let AL=[];
function filtraA(){A=AL.filter(a=>!a.espl&&!(a.lv==="puntuali"&&ESCL.has(a._id))&&perOk(a)).sort((a,b)=>String(a._id).localeCompare(String(b._id)));if(!$("#s6").hidden)renderAdem();if(!$("#s7").hidden)renderRiep();renderSteps()}
const PERIM=[["banca","Banche"],["assicurazione","Imprese di assicurazione"],["sim","SIM"],["sgr","SGR"],["intermediari","Intermediari finanziari (art. 106 TUB)"],["bancoposta","Bancoposta"],["sedi","Sedi di negoziazione"],["fondi_pensione","Fondi pensione"],["ccp_csd","CCP e depositari centrali"]];
const perDi=a=>{if(a.per&&a.per.length)return a.per;
  if(a.lv==="puntuali")return PERMAP[a._id]||["tutti"];
  if(a.da)return PERMAP[String(a._id).split("_").pop()]||["tutti"];
  if(a.fonti&&a.fonti.length){const sp=new Set(a.fonti.flatMap(f=>PERMAP[f.pid]||["tutti"]));sp.delete("tutti");return sp.size?[...sp]:["tutti"]}
  return["tutti"]};
const perOk=a=>{const p=(R&&R.per)||"banca",x=perDi(a);return x.includes("tutti")||x.includes(p)};
function renderPer(){const el=$("#perRow");if(!el||!R)return;const blocc=!!(R.richiesta&&R.richiesta.stato);
  el.innerHTML=PERIM.map(([k,n])=>`<label><input type="radio" name="per" value="${k}" ${(R.per||"banca")===k?"checked":""} ${blocc?"disabled":""}> ${n}</label>`).join("");
  $$("input[name=per]").forEach(r=>r.onchange=()=>{if(!r.checked)return;R.per=r.value;persist();renderPer();filtraA()});
  const k=R.per||"banca",nm=PERIM.find(x=>x[0]===k)[1];
  $("#perHint").textContent=blocc?`Perimetro fissato: ${nm}. È stato scelto alla creazione degli adempimenti; per cambiarlo crea un nuovo risk assessment.`:`Il perimetro scelto decide quali adempimenti vengono creati: quelli trasversali (validi per tutte le entità finanziarie) e quelli propri di ${nm}. Gli altri non vengono creati${k==="banca"?"":"; i testi sono scritti per le banche e per ora non sono adattati"}.`}

const raggruppato=a=>!!(a.fonti&&a.fonti.length>1);
const macroDi=a=>a.macro||MACROMAP[a._id]||"Altri adempimenti";
function chiave(a){if(raggruppato(a)||(R&&R.ord!=="norma"))return{k:"M:"+macroDi(a),t:macroDi(a),o:(i=>i<0?99:i)(MACRO_ORD.indexOf(macroDi(a))),m:true};return{k:"N:"+a.norma,t:att(a.norma).tit,o:100,m:false}}
function gruppi(lista,get=x=>x){const g=new Map();for(const x of lista){const c=chiave(get(x));if(!g.has(c.k))g.set(c.k,{...c,v:[]});g.get(c.k).v.push(x)}return[...g.values()].sort((p,q)=>p.o-q.o||p.t.localeCompare(q.t))}
let IDX={}, TAX={}, PROC=[], SHARDS={}, PDFARTS={}, HOME=[], A=[], R=null, unsubA=null, W=null, adTarget=null;
let pesiOverride={}, libreria=[], sample=null, cfgLoaded=false;
const nuovoRA=()=>({id:"ra"+Date.now().toString(36),titolo:"Nuovo risk assessment",stato:"in_corso",creato:new Date().toISOString(),agg:new Date().toISOString(),modo:"amb",per:"banca",amb:[],oggetto:"",incS:false,incAb:false,sig:"",norme:{},livello:"prescrizioni",metodo:"m3",prob:"voti",fp:"",richiesta:null,extra:{},step:1,nAdem:0,nVal:0});
let tmr=null;
function persist(subito){clearTimeout(tmr);const f=async()=>{if(!R)return;R.agg=new Date().toISOString();R.nAdem=A.length;R.nVal=A.filter(a=>a.val).length;R.nNr=A.filter(a=>a.nr).length;
    try{if(R.richiesta?.stato==="inviata"){const c=await kv.get("ra/"+R.id);if(c?.richiesta?.stato==="pronta")R.richiesta=c.richiesta}await kv.set("ra/"+R.id,clone(R));$("#stSalv").textContent=$("#stSalv2").textContent="Salvato alle "+ora();$("#stSalv").className=$("#stSalv2").className="status"}
    catch(e){$("#stSalv").textContent=$("#stSalv2").textContent="Salvataggio non riuscito: "+(e?.message||e);$("#stSalv").className=$("#stSalv2").className="status err"}};
  if(subito)return f();tmr=setTimeout(f,700)}
(async()=>{try{sample=await window.claude?.use?.("sample")}catch{}})();

/* ================= elenco ================= */
function raRenderElenco(){
  const corso=HOME.filter(r=>r.stato!=="concluso").sort((a,b)=>String(b.agg).localeCompare(a.agg)), pass=HOME.filter(r=>r.stato==="concluso").sort((a,b)=>String(b.agg).localeCompare(a.agg));
  const card=r=>`<button class="rac" type="button" data-open="${esc(r._id)}"><b>${esc(r.titolo||"Senza titolo")}</b><span>${esc((r.oggetto||"").slice(0,110)||"intero ambito")}</span><span>${Object.values(r.norme||{}).filter(n=>n.sel).length} norme · ${r.nAdem||0} adempimenti (${r.nVal||0} valutati) · ${esc((METODI.find(m=>m[0]===r.metodo)||[0,""])[1].split(" · ")[0]?("metodologia "+r.metodo.slice(1)):"")} · aggiornato ${data(r.agg)}</span></button>`;
  const conDel=r=>`<div class="rw">${card(r)}<button class="btn ghost sm rdel" type="button" data-del="${esc(r._id)}">Elimina</button></div>`;
  $("#lCorso").innerHTML=corso.map(conDel).join("")||'<p class="status">Nessun risk assessment in corso.</p>';
  $("#lPass").innerHTML=pass.map(card).join("")||'<p class="status">Nessun risk assessment passato.</p>';
  $("#nCorso").textContent=corso.length||"";$("#nPass").textContent=pass.length||"";}
ROOT.addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(b)apriRA(b.dataset.open)});
ROOT.addEventListener("click",async e=>{const b=e.target.closest("[data-del]");if(!b)return;
  if(!b.classList.contains("ok")){b.classList.add("ok");b.textContent="Conferma: elimina per sempre";setTimeout(()=>{if(b.isConnected&&!b.dataset.busy){b.classList.remove("ok");b.textContent="Elimina"}},6000);return}
  b.dataset.busy="1";b.disabled=true;b.textContent="Elimino…";const id=b.dataset.del;
  try{for(const c of ["adem","pdf"]){const l=await kv.list("ra/"+id+"/"+c);for(let i=0;i<l.length;i+=25){await Promise.all(l.slice(i,i+25).map(x=>kv.del("ra/"+id+"/"+c+"/"+x._id)));b.textContent="Elimino… "+Math.min(i+25,l.length)+"/"+l.length}}await kv.del("ra/"+id)}catch(err){b.disabled=false;b.dataset.busy="";b.classList.remove("ok");b.textContent="Non riuscito: riprova";return}
});
$("#bNuovo").onclick=()=>{R=nuovoRA();A=[];entra()};
async function apriRA(id){const d=await kv.get("ra/"+id);if(!d)return;R={...nuovoRA(),...d,amb:d.amb||[],norme:d.norme||{},extra:d.extra||{}};A=[];entra()}
function entra(){
  if(unsubA){unsubA();unsubA=null}
  $("#vHome").hidden=true;$("#vWiz").hidden=false;$("#titolo").value=R.titolo;$("#raOwner").value=R.owner||"";$("#raRev").value=R.revisore||"";$("#raAppr").value=R.approvatore||"";$("#raApprD").value=R.approvato||"";$("#ogg").value=R.oggetto||"";$("#incS").checked=!!R.incS;$("#incAb").checked=!!R.incAb;$("#fp").value=R.fp||"";$("#fat").value=R.fat||"";
  $$("input[name=modo]").forEach(r=>r.checked=r.value===R.modo);
  FILEDESC={};if(R.richiesta?.file&&/prescri/.test(R.livello||""))fetch(R.richiesta.file,{cache:"no-store"}).then(r=>r.json()).then(arr=>{for(const x of arr)FILEDESC[x._id]=x.desc}).catch(()=>{});
  unsubA=kv.watch("ra/"+R.id+"/adem",l=>{AL=l;A=l.filter(a=>!a.espl&&!(a.lv==="puntuali"&&ESCL.has(a._id))&&perOk(a)).sort((a,b)=>String(a._id).localeCompare(String(b._id)));importaAdem();if(!$("#s6").hidden)renderAdem();if(!$("#s7").hidden)renderRiep();renderSteps()},()=>{});
  kv.get("ra/"+R.id).then(d=>{if(d?.richiesta&&(!R.richiesta||d.richiesta.stato!==R.richiesta.stato)){R.richiesta=d.richiesta;if(!$("#s6").hidden)renderRichiesta()}});
  renderPer();renderTem();renderLivelli();renderSteps();vai(R.step||1,true);avviaPoll();window.scrollTo(0,0)}
let pollTmr=null;function avviaPoll(){clearInterval(pollTmr);pollTmr=setInterval(async()=>{if(!R||R.richiesta?.stato!=="inviata")return;try{const d=await kv.get("ra/"+R.id);if(d?.richiesta?.stato==="pronta"){R.richiesta=d.richiesta;if(!$("#s6").hidden)renderRichiesta();importaAdem()}}catch{}},4000)}
$("#bHome").onclick=async()=>{clearInterval(pollTmr);await persist(true);if(unsubA){unsubA();unsubA=null}R=null;$("#vWiz").hidden=true;$("#vHome").hidden=false}
$("#titolo").addEventListener("input",()=>{R.titolo=$("#titolo").value;persist()});
[["#raOwner","owner"],["#raRev","revisore"],["#raAppr","approvatore"],["#raApprD","approvato"]].forEach(([sel,k])=>$(sel).addEventListener("change",()=>{if(!R)return;R[k]=$(sel).value.trim();persist()}));
$("#bSalva").onclick=()=>persist(true);

/* ================= dati biblioteca ================= */
async function shard(s){if(SHARDS[s])return SHARDS[s];const r=await fetch(`data/t/${String(s).padStart(2,"0")}.b64.txt`);if(!r.ok)throw new Error("testo non trovato");
  const bin=atob((await r.text()).trim()),buf=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)buf[i]=bin.charCodeAt(i);
  const txt=await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
  return SHARDS[s]=JSON.parse(txt)}
async function testoAtto(id){if(R.extra[id]){if(PDFARTS[id])return PDFARTS[id];const l=(await kv.list("ra/"+R.id+"/pdf")).filter(x=>x.pid===id).sort((a,b)=>a.i-b.i);return PDFARTS[id]=l.flatMap(x=>x.arts)}
  const sh=await shard(IDX[id][5]);return sh[id]||[]}
const att=id=>R&&R.extra[id]?{tit:R.extra[id].tit,est:"PDF caricato",ab:0,n:R.extra[id].n}:IDX[id]?{tit:IDX[id][0],est:IDX[id][1],ab:IDX[id][3],n:IDX[id][6]}:{tit:id,est:"",ab:0,n:0};
const modArts=id=>new Set(((IDX[id]&&IDX[id][11])?IDX[id][11].a:[]).map(String));
const modTarget=id=>(IDX[id]&&IDX[id][11])?IDX[id][11].t.map(t=>IDX[t]?IDX[t][0].slice(0,70):t).join("; "):"";
const modDa=id=>(IDX[id]&&IDX[id][12])?IDX[id][12]:[];
const modDaTxt=id=>modDa(id).map(([m,a])=>(IDX[m]?IDX[m][1]+" "+IDX[m][0].slice(0,60):m)+(a.length?" (art. "+a.join(", ")+")":"")).join(" · ");
/* ---- note: via dal testo ("Note all'art." delle leggi e note a piè di pagina dei PDF) ---- */
const FOOT=/^\s*(\d{1,2})\s+(?![.)\-–])\S/,PAGE=/(\bPag\.?\s*\d|^\s*\d+\s+Pag\.?\s*$|^\s*\d+\s*\/\s*\d+\s*$|^\s*Pag\.?\s*$|^\s*\d{3,}\/\d{2}\s*$|^\s*Page\s+\d)/i;
function senzaNote(t,nid){t=String(t||"");const m0=t.match(/\n\s*Note (all'art\.|alle premesse|al titolo|all'allegato)/);if(m0)t=t.slice(0,m0.index);
  if(/^(UE|IT)-/.test(nid||""))return t;
  const righe=t.split("\n"),out=[],nums=[];let last=0;
  for(let i=0;i<righe.length;){const m=FOOT.exec(righe[i]);
    if(m&&i>0&&(+m[1]===last+1||+m[1]===1)){let j=i,n=0;while(j<righe.length){if(n>0&&PAGE.test(righe[j]))break;if(n>=60)break;const mm=FOOT.exec(righe[j]);if(mm){last=+mm[1];nums.push(last)}n++;j++}i=j;continue}
    out.push(righe[i]);i++}
  let s=out.filter(r=>!PAGE.test(r)).join("\n");
  for(const n of [...new Set(nums)].sort((a,b)=>b-a)){try{s=s.replace(new RegExp("(?<=[A-Za-zÀ-ÿ.;:,)”»])"+n+"(?=[\\s.;:,)]|$)","g"),"").replace(new RegExp("\\b((?:19|20)\\d\\d)"+n+"\\b","g"),"$1")}catch{}}
  return s}
/* ---- lettura del testo: paragrafi leggibili, passaggio dell'adempimento evidenziato ---- */
function paragrafi(t,nid){const righe=senzaNote(t,nid).replace(/▼B\s*/g,"").replace(/▼M(\d+)/g,"【modificato da atto successivo, M$1】").replace(/▼C(\d+)/g,"【rettifica C$1】").split(/\r?\n/).map(x=>x.trim());
  const out=[];let cur="";const nuovo=/^(\(?\d{1,3}[\).]|\(?[a-z]{1,2}\)|[•\-–—]|Articolo\s+\d|Art\.\s*\d|Allegato|CAPO|SEZIONE|TITOLO)/;
  for(const r of righe){if(!r){if(cur)out.push(cur);cur="";continue}
    if(cur&&(nuovo.test(r)||(/[.;:]$/.test(cur)&&/^[A-Z0-9«"(]/.test(r)&&cur.length>40))){out.push(cur);cur=r}else cur=cur?(cur.endsWith("-")&&!/\s-$/.test(cur)?cur.slice(0,-1)+r:cur+" "+r):r}
  if(cur)out.push(cur);return out}
const nz=s=>String(s||"").replace(/[’‘]/g,"'").replace(/[“”«»]/g,'"').replace(/\s+/g," ").trim().toLowerCase();
function evidenzia(par,cit){const c=nz(cit);if(!c)return esc(par);
  const re=c.slice(0,160).split(" ").map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("\\s+");
  try{const m=new RegExp(re,"i").exec(par.replace(/[’‘]/g,"'").replace(/[“”«»]/g,'"'));if(m){const a=m.index,b=a+Math.max(m[0].length,Math.min(par.length-a,cit.length));return esc(par.slice(0,a))+"<mark>"+esc(par.slice(a,b))+"</mark>"+esc(par.slice(b))}}catch{}return esc(par)}
function trovaPar(pars,cit){const c=nz(cit).slice(0,60);if(!c)return -1;let i=pars.findIndex(p=>nz(p).includes(c));if(i<0){const w=c.split(" ").slice(0,5).join(" ");i=pars.findIndex(p=>nz(p).includes(w))}return i}
const linkNorma=nid=>{const u=IDX[nid]&&IDX[nid][7];return safeLink(u)?`<a class="btn ghost sm" href="${linkSicuro(u)}" target="_blank" rel="noopener">Apri la norma completa ↗</a>`:""};
async function apriTesto(nid,art,ad){const arts=await testoAtto(nid).catch(()=>[]);const a=arts.find(x=>String(x[0])===String(art));
  const sede=`${/^Allegato/i.test(art)?"":"Art. "}${art}`;
  const pars=a?paragrafi(a[2],nid):[];let tutto=!ad;
  const nota=(modArts(nid).has(String(art))?`<p class="small"><span class="chip">modifica di altri atti</span> ${esc(modTarget(nid))}. Nessun adempimento.</p>`:"")+(modDa(nid).length?`<p class="small"><span class="chip">testo aggiornato</span> Modificata da: ${esc(modDaTxt(nid))}.</p>`:"");
  const disegna=()=>{
    const k=ad?trovaPar(pars,ad.cit):-1;
    let corpo;
    if(!a)corpo='<p class="small">Testo non disponibile in biblioteca per questa parte.</p>';
    else if(ad&&!tutto&&k>=0)corpo=`<div class="tx"><p>${evidenzia(pars[k],ad.cit)}</p></div><p class="small">Passaggio da cui nasce l'adempimento. <button class="btn ghost sm" type="button" id="bTutto">Mostra tutto ${/^Allegato/i.test(art)?"l'allegato":"l'articolo"}</button></p>`;
    else corpo=`<div class="tx">${pars.map((q,i)=>`<p>${i===k?evidenzia(q,ad.cit):esc(q)}</p>`).join("")}</div>`+(ad&&k<0?'<p class="small">Non trovo il passaggio esatto: ecco tutta la parte.</p>':"");
    $("#pTesto").innerHTML=nota+corpo+`<div class="row" style="margin-top:8px">${linkNorma(nid)}</div>`;
    const bt=$("#bTutto");if(bt)bt.onclick=()=>{tutto=true;disegna()};
    const mk=$("#pTesto mark");if(mk&&tutto)mk.scrollIntoView({block:"center"})};
  $("#tTesto").textContent=ad?`${sede}${ad.comma?" c. "+ad.comma:""} — ${ad.titolo}`:`${att(nid).tit.slice(0,120)} — ${sede}${a&&a[1]?" – "+a[1]:""}`;
  disegna();if(!$("#dTesto").open)$("#dTesto").showModal()}
$("#cTesto").onclick=()=>$("#dTesto").close();
ROOT.addEventListener("click",e=>{const b=e.target.closest("[data-leggi]");if(b){e.preventDefault();e.stopPropagation();const [n,a]=b.dataset.leggi.split("|");apriTesto(n,a,b.dataset.fonte!=null?{...W.fonti[+b.dataset.fonte],titolo:W.titolo}:b.dataset.ad?W:undefined)}});

/* ---- apertura da una scadenza del sito (link con #ra-norma-<id> o #ra-ambito-<id>) ---- */
const SCAD_RA={"ccd2": {"t": "Si applicano le nuove regole sul credito ai consumatori", "d": "2026-11-20", "norme": ["IT-decreto.legislativo-2025-12-31-212", "UE-DIR-2023-2225"], "amb": ["Credito||Credito al consumo"], "an": "Credito al consumo"}, "aiact-marcatura": {"t": "AI Act: contenuti generati riconoscibili anche per i sistemi già in uso", "d": "2026-12-02", "norme": ["UE-32024R1689", "IT-decreto.legislativo-2026-09-09-160"], "amb": ["IT e Digital||Intelligenza artificiale"], "an": "Intelligenza artificiale"}, "csdr-rts": {"t": "Nuove norme tecniche CSDR contro i mancati regolamenti", "d": "2026-12-07", "norme": ["UE-32026R1536", "UE-32023R2845"], "amb": ["Mercati finanziari||Obblighi di informazione/comunicazione/conservazione", "Mercati finanziari||Disposizioni in materia di gestione dei mercati"], "an": "Mercati finanziari (post-trading)"}, "frtb": {"t": "Rischio di mercato: parte la FRTB con le misure temporanee", "d": "2027-01-01", "norme": ["UE-32024R1623"], "amb": ["Vigilanza prudenziale||Requisiti patrimoniali e di liquidità"], "an": "Requisiti patrimoniali e di liquidità"}, "csrd-omnibus": {"t": "Termine per recepire in Italia la CSRD semplificata (Omnibus I)", "d": "2027-03-19", "norme": ["UE-32026L0470", "UE-32022L2464", "IT-decreto.legislativo-2024-09-06-125"], "amb": ["ESG e Sostenibilità||Disposizioni in materia ambientale e sostenibilità"], "an": "ESG e sostenibilità"}, "amlr": {"t": "Si applica il regolamento europeo antiriciclaggio (AMLR)", "d": "2027-07-10", "norme": ["UE-32024R1624", "IT-decreto.legislativo-2007-11-21-231"], "amb": ["Antiriciclaggio||Gestione di adeguata verifica", "Antiriciclaggio||Contrasto al finanziamento del terrorismo"], "an": "Antiriciclaggio"}, "t1": {"t": "Il regolamento dei titoli passa a T+1", "d": "2027-10-11", "norme": ["UE-32023R2845", "UE-32026R1536"], "amb": ["Mercati finanziari||Disposizioni in materia di gestione dei mercati"], "an": "Mercati finanziari (post-trading)"}, "aiact-altorischio": {"t": "AI Act: obblighi per i sistemi ad alto rischio, tra cui il merito di credito", "d": "2027-12-02", "norme": ["UE-32024R1689", "IT-decreto.legislativo-2026-09-09-160"], "amb": ["IT e Digital||Intelligenza artificiale"], "an": "Intelligenza artificiale"}};
function daScadenza(){
  const mk=/^#ra-k-(.+)$/.exec(location.hash||"");
  if(mk&&IDX){ let k=""; try{k=decodeURIComponent(mk[1])}catch{} try{history.replaceState(null,"",location.pathname+location.search+"#ra")}catch{}
    if(k&&k.includes("||")){ R=nuovoRA();A=[]; const an=k.split("||")[1]; R.titolo="Ambito "+an; R.oggetto="Rischio di non conformità sull'intero ambito "+an; R.amb=[k]; R.origine={percorso:k,perimetro:"ambito"}; entra(); vai(1); setTimeout(()=>$("#go3")?.click(),0); }
    return; }
  const m=/^#ra-(norma|ambito)-([a-z0-9-]+)$/.exec(location.hash||""); if(!m)return; if(!IDX)return;
  const x=SCAD_RA[m[2]]; try{history.replaceState(null,"",location.pathname+location.search+"#ra")}catch{}
  if(!x)return;
  R=nuovoRA();A=[];
  R.titolo=(m[1]==="norma"?"Scadenza ":"Ambito ")+(m[1]==="norma"?x.t:x.an)+" · "+x.d.split("-").reverse().join("/");
  R.oggetto=m[1]==="norma"?"Impatto della scadenza del "+x.d.split("-").reverse().join("/")+": "+x.t:"Rischio di non conformità sull'intero ambito "+x.an;
  R.amb=[...x.amb]; R.origine={scadenza:m[2],perimetro:m[1]};
  if(m[1]==="norma"){
    const n={};for(const id of x.norme)if(IDX[id])n[id]={sel:true,pert:"aggiunta",motivo:"norma della scadenza scelta nel sito"};
    R.norme=n;R.sig=JSON.stringify([[...R.amb].sort(),R.modo,R.incS,R.incAb]);
    entra();vai(3);
  } else { entra(); vai(1); setTimeout(()=>$("#go3")?.click(),0); }
}
async function init(){
  try{DB=await window.claude?.use?.("db")||null}catch{DB=null}
  try{[IDX,TAX,PROC]=await Promise.all([fetch("data/indice.json").then(r=>r.json()),fetch("data/tax.json").then(r=>r.json()),fetch("data/proc.json").then(r=>r.json())])}
  catch{ $("#stHome").textContent="Non riesco a caricare la biblioteca. Ricarica la pagina.";$("#stHome").className="status err";return}
  fetch("data/per.json").then(r=>r.json()).then(m=>{PERMAP=m;renderPer();filtraA()}).catch(()=>{});
  fetch("data/macro.json").then(r=>r.json()).then(m=>{MACROMAP=m;if(R&&!$("#s6").hidden)renderAdem()}).catch(()=>{});
  try{const p=await kv.get("ra_cfg/pesi");pesiOverride=p?.pesi||{};const l=await kv.get("ra_cfg/presidi");libreria=l?.lista||[]}catch{}
  const t=setTimeout(()=>{$("#stHome").textContent="L'archivio non risponde: i dati potrebbero non essere aggiornati.";$("#stHome").className="status err"},10000);
  $("#stHome").textContent=DB?"Archivio condiviso attivo.":"Archivio condiviso non disponibile in questa vista: salvo solo in questo browser.";
  daScadenza();
  kv.watch("ra",l=>{clearTimeout(t);HOME=l;raRenderElenco();$("#stHome").className="status"},e=>{$("#stHome").textContent="Archivio non raggiungibile.";$("#stHome").className="status err"});
}

/* ================= passi ================= */
const NOMI=["Perimetro e ambiti","Oggetto","Norme","Parti di testo","Livello e metodologia","Adempimenti","Riepilogo"];
let cur=1;
function maxStep(){if(A.length)return 7;if(Object.values(R.norme).some(n=>n.sel&&n.parti?.length))return 6;if(Object.values(R.norme).some(n=>n.sel))return 5;if(R.sig)return 3;if(R.amb.length)return 2;return 1}
function vai(n,noPersist){cur=n;R.step=n;$$("section.step").forEach(s=>s.hidden=+s.dataset.s!==n);renderSteps();
  if(n===1)renderTem();if(n===3)renderNorme();if(n===4)renderParti();if(n===5)renderLivelli();if(n===6){renderRichiesta();renderAdem()}if(n===7)renderRiep();
  if(!noPersist)persist()}
function renderSteps(){if(!R)return;const mx=maxStep();$("#steps").innerHTML=NOMI.map((t,i)=>`<button type="button" data-go="${i+1}" ${i+1===cur?'aria-current="step"':''} class="${i+1<cur?'done':''}" ${i+1>mx?'disabled':''}>${i+1} · ${t}</button>`).join("")}
$("#steps").addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b&&!b.disabled)vai(+b.dataset.go)});
[["back1",1],["back2",2],["back3",3],["back4",4],["back5",5],["back6",6]].forEach(([b,n])=>$("#"+b).onclick=()=>vai(n));

/* ---- passo 1 ---- */
const kk=(t,a)=>R.modo==="proc"?"§"+t+" > "+a:t+"||"+a;
function chiavi(v){return R.modo==="proc"?(v[8]||[]).map(([p,e,r])=>["§"+p,r||"P",e]):v[4].map(([t,a,r,e])=>[t+"||"+a,r,e])}
function conteggi(){const c={},tot={};for(const id in IDX){if(IDX[id][10])continue;for(const [k,r] of chiavi(IDX[id])){tot[k]=(tot[k]||0)+1;if(r==="P"&&!IDX[id][3])c[k]=(c[k]||0)+1}}c.__tot=tot;return c}
function albero(){if(R.modo!=="proc")return TAX;const t={};for(const p of PROC){const [m,...r]=p.split(" > ");(t[m]=t[m]||[]).push(r.join(" > "))}return t}
function renderTem(){
  if(!R||!Object.keys(IDX).length)return;const c=conteggi(),f=$("#fAmb").value.trim().toLowerCase(),T=albero(),S=new Set(R.amb);
  const html=Object.keys(T).sort((a,b)=>a.localeCompare(b,"it")).map(t=>{
    const am=T[t].filter(a=>!f||(t+" "+a).toLowerCase().includes(f));if(!am.length)return"";
    const tot=am.reduce((s,a)=>s+(c[kk(t,a)]||0),0),nsel=am.filter(a=>S.has(kk(t,a))).length;
    return `<details class="tem"><summary><label><input type="checkbox" data-tt="${esc(t)}" ${nsel===am.length?"checked":""}> ${esc(t)}</label><span class="c">${tot}</span></summary>${am.map(a=>{const k=kk(t,a),vuoto=!c.__tot[k];return `<label class="ai" ${vuoto?'title="Nessuna norma in biblioteca per questa voce" style="opacity:.5"':""}><input type="checkbox" data-amb="${esc(k)}" ${S.has(k)?"checked":""} ${vuoto&&!S.has(k)?"disabled":""}> <span>${esc(a)} ${NUOVI.has(a)?'<span class="new">nuovo</span>':''}</span><span class="c">${c[k]||0}</span></label>`}).join("")}</details>`}).join("");
  $("#tem").innerHTML=html||'<p class="status">Nessuna voce con questo nome.</p>';updAmb()}
function updAmb(){const n=candidati().length;$("#selAmb").textContent=R.amb.length?`${R.amb.length} ${R.modo==="proc"?"processi scelti":"ambiti scelti"} · ${n} norme candidate`:"";$("#go2").disabled=!R.amb.length;renderSteps()}
$("#fAmb").addEventListener("input",renderTem);
$$("input[name=modo]").forEach(r=>r.addEventListener("change",()=>{if(r.checked&&R){R.modo=r.value;R.amb=[];persist();renderTem()}}));
$("#tem").addEventListener("change",e=>{const t=e.target;
  if(t.dataset.tt){const am=albero()[t.dataset.tt].filter(a=>{const k=kk(t.dataset.tt,a);return !(conteggi().__tot[k]===undefined)});const S=new Set(R.amb);am.forEach(a=>t.checked?S.add(kk(t.dataset.tt,a)):S.delete(kk(t.dataset.tt,a)));R.amb=[...S];renderTem();persist();return}
  if(t.dataset.amb){const S=new Set(R.amb);t.checked?S.add(t.dataset.amb):S.delete(t.dataset.amb);R.amb=[...S];persist();updAmb()}});
$("#go2").onclick=()=>vai(2);

/* ---- passo 2 ---- */
$("#ogg").addEventListener("input",()=>{R.oggetto=$("#ogg").value.trim();persist()});
$("#incS").addEventListener("change",()=>{R.incS=$("#incS").checked;persist()});$("#incAb").addEventListener("change",()=>{R.incAb=$("#incAb").checked;persist()});
function candidati(){const incS=R.incS,incAb=R.incAb,S=new Set(R.amb),out=[];
  for(const id in IDX){if(IDX[id][10])continue;if(IDX[id][3]&&!incAb)continue;const hit=chiavi(IDX[id]).filter(([k,r])=>S.has(k)&&(r==="P"||incS));
    if(hit.length)out.push({id,ruolo:hit.some(h=>h[1]==="P")?"P":"S",art:[...new Set(hit.flatMap(h=>h[2]))]})}
  return out.sort((a,b)=>(a.ruolo>b.ruolo)-(a.ruolo<b.ruolo))}
$("#go3").onclick=()=>{const sig=JSON.stringify([[...R.amb].sort(),R.modo,R.incS,R.incAb]);
  if(sig!==R.sig){const C=candidati(),n={};for(const id in R.norme)if(R.norme[id].pert==="aggiunta")n[id]=R.norme[id];
    for(const c of C){const ab=IDX[c.id][3];n[c.id]={sel:c.ruolo==="P"&&!ab,pert:c.ruolo==="P"?"si":"contorno",motivo:c.ruolo==="P"?(R.modo==="proc"?"la norma impone adempimenti sul processo scelto":"l'ambito scelto è un tema principale della norma"):"ambito secondario: spuntala se vuoi includerla",art:c.art,ruolo:c.ruolo}}
    R.norme=n;R.sig=sig}
  vai(3)};

/* ---- passo 3 ---- */
function renderNorme(){
  const ids=Object.keys(R.norme).sort((a,b)=>{const o={si:0,aggiunta:1,contorno:2};return (o[R.norme[a].pert]??3)-(o[R.norme[b].pert]??3)});
  $("#st3").textContent=`${ids.filter(i=>R.norme[i].sel).length} norme selezionate su ${ids.length} proposte.`;
  $("#norme").innerHTML=ids.map(id=>{const n=R.norme[id],a=att(id);return `<label class="act"><input type="checkbox" data-nor="${esc(id)}" ${n.sel?"checked":""}>
   <span class="t">${esc(a.tit)}</span><span class="m">${n.pert==="aggiunta"?'<span class="chip">aggiunta</span>':""}${n.ruolo?`<span class="chip ${n.ruolo}">${n.ruolo==="P"?"ambito principale":"ambito secondario"}</span>`:""}${a.ab?'<span class="chip ab">abrogato</span>':""}${modArts(id).size?'<span class="chip" title="'+esc(modTarget(id))+'">modifica altri atti</span>':""}${modDa(id).length?'<span class="chip" title="'+esc(modDaTxt(id))+'">modificata da '+modDa(id).length+' atti</span>':""} ${esc(a.est)}${(n.art||[]).length?" · art. "+esc(n.art.slice(0,12).join(", ")):""}<br>${esc(n.motivo)}</span></label>`}).join("")||'<p class="status">Nessuna norma: aggiungine con il tasto sotto.</p>';
  renderSteps()}
$("#norme").addEventListener("change",e=>{const id=e.target.dataset.nor;if(id){R.norme[id].sel=e.target.checked;persist();renderNorme()}});
function aggiungi(id,motivo){if(!R.norme[id])R.norme[id]={sel:true,pert:"aggiunta",motivo,art:[],ruolo:""};else R.norme[id].sel=true;persist();renderNorme();renderDialogNorma()}
$("#bAddNorma").onclick=()=>{renderDialogNorma();$("#dNorma").showModal()};$("#cNorma").onclick=()=>$("#dNorma").close();
function renderDialogNorma(){
  const tems=R.modo==="proc"?[...new Set(Object.keys(IDX).filter(id=>chiavi(IDX[id]).some(([k])=>R.amb.includes(k))).flatMap(id=>IDX[id][4].filter(x=>x[2]==="P").map(x=>x[0])))].slice(0,12):[...new Set(R.amb.map(k=>k.split("||")[0]))];
  $("#tendine").innerHTML=tems.map(t=>{const altri=Object.keys(IDX).filter(id=>!R.norme[id]&&!IDX[id][3]&&!IDX[id][10]&&IDX[id][4].some(x=>x[0]===t));
    return `<details class="tem"><summary>${esc(t)} <span class="c">${altri.length}</span></summary><div class="win" style="max-height:26vh">${altri.slice(0,300).map(id=>`<div class="parte"><button class="btn ghost sm" type="button" data-add="${esc(id)}" aria-label="Aggiungi questa parte">+</button><span>${esc(IDX[id][0])}</span></div>`).join("")}</div></details>`}).join("")||'<p class="status">Scegli prima degli ambiti.</p>'}
$("#tendine").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)aggiungi(b.dataset.add,"aggiunta dall'elenco della tematica")});
const ALIAS={tub:"385/1993",tuf:"58/1998",cap:"209/2005",dora:"2022/2554",gdpr:"2016/679","ai act":"2024/1689",micar:"2023/1114",mica:"2023/1114",crr:"575/2013",crd:"2013/36",brrd:"2014/59",srmr:"806/2014",psd2:"2015/2366",mifid:"2014/65",mifir:"600/2014",emir:"648/2012",idd:"2016/97",solvency:"2009/138",antiriciclaggio:"231/2007",aml:"231/2007","231":"231/2001",priips:"1286/2014",sfdr:"2019/2088",csrd:"2022/2464",nis2:"2022/2555",mar:"596/2014",ucits:"2009/65",aifmd:"2011/61",ifr:"2019/2033",ifd:"2019/2034"};
function cerca(q){q=q.toLowerCase().trim();if(q.length<2)return[];let num=null;const m=q.match(/(\d{1,4})\s*\/\s*(\d{2,4})/);if(m)num=m[1]+"/"+m[2];
  for(const k in ALIAS)if(q===k||q.split(/\s+/).includes(k))num=ALIAS[k];
  const circ=q.match(/circ\w*\.?\s*(\d+)/),toks=q.split(/[^a-zà-ù0-9]+/).filter(w=>w.length>2&&!/^\d+$/.test(w)),out=[];
  for(const id in IDX){if(IDX[id][10])continue;const t=(IDX[id][0]+" "+IDX[id][1]).toLowerCase();let s=0;
    if(num){const [a,b]=num.split("/");if(new RegExp(`\\b${a}\\s*/\\s*${b}\\b`).test(t)||new RegExp(`\\b${b}\\s*/\\s*${a}\\b`).test(t)||t.includes(`n. ${a} del ${b}`))s+=10;
      if(new RegExp(`[-.]${b}(-\\d\\d-\\d\\d)?-0*${a}$`).test(id.toLowerCase())||new RegExp(`${a}[rld]0*${b}$`,"i").test(id))s+=30;else if(new RegExp(`\\b${b}\\b`).test(t)&&new RegExp(`n\\.\\s*${a}\\b`).test(t))s+=8}
    if(circ&&new RegExp(`circolare[^0-9]{0,15}${circ[1]}\\b`).test(t))s+=10;
    for(const w of toks)if(t.includes(w))s+=1;
    if(s>0)out.push([s,id])}
  return out.sort((a,b)=>b[0]-a[0]).slice(0,10).map(x=>x[1])}
$("#cerca").addEventListener("input",()=>{const r=cerca($("#cerca").value);$("#risCerca").innerHTML=r.map(id=>`<div class="parte"><button class="btn ghost sm" type="button" data-add2="${esc(id)}" aria-label="Aggiungi questa parte">+</button><span>${esc(IDX[id][0])} <span class="small">${esc(IDX[id][1])}${R.norme[id]?" · già presente":""}</span></span></div>`).join("")||($("#cerca").value.length>1?'<p class="status">Nessuna norma trovata in biblioteca: puoi caricarla in PDF.</p>':"")});
$("#risCerca").addEventListener("click",e=>{const b=e.target.closest("[data-add2]");if(b)aggiungi(b.dataset.add2,"aggiunta con la ricerca")});
$("#pdf").addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;const st=$("#stPdf");st.className="status";
  if(window.pdfjsLib&&!pdfjsLib.GlobalWorkerOptions.workerSrc)pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";if(!window.pdfjsLib){st.className="status err";st.textContent="Lettore PDF non disponibile.";return}
  try{st.textContent="Leggo il PDF…";const doc=await pdfjsLib.getDocument({data:await f.arrayBuffer(),isEvalSupported:false}).promise;let t="";
    for(let p=1;p<=doc.numPages;p++){const c=await (await doc.getPage(p)).getTextContent();t+=c.items.map(i=>i.str+(i.hasEOL?"\n":" ")).join("")+"\n"}
    if(t.replace(/\s/g,"").length<300){st.className="status err";st.textContent="Il PDF sembra una scansione senza testo: non posso leggerlo.";return}
    const parts=t.split(/\n(?=\s*(?:Articolo|Art\.)\s+\d+)/),arts=[];
    parts.forEach((p,i)=>{const m=p.match(/^\s*(?:Articolo|Art\.)\s+(\d+[\w-]*)/);arts.push([m?m[1]:(i?String(i):"Premessa"),"",p.trim().slice(0,30000)])});
    const id="PDF-"+Date.now();R.extra[id]={tit:f.name.replace(/\.pdf$/i,""),n:arts.length};PDFARTS[id]=arts;
    let ch=[],len=0,i=0;const salvaCh=async()=>{if(ch.length)await kv.set(`ra/${R.id}/pdf/${id}-${i++}`,{pid:id,i,arts:ch});ch=[];len=0};
    for(const a of arts){if(len+a[2].length>180000)await salvaCh();ch.push(a);len+=a[2].length}await salvaCh();
    aggiungi(id,`PDF caricato, ${arts.length} parti`);st.textContent=`Aggiunto: ${f.name} (${arts.length} parti).`;
  }catch(err){st.className="status err";st.textContent="Non riesco a leggere o salvare questo PDF."}
  e.target.value=""});
$("#go4").onclick=()=>{if(!Object.values(R.norme).some(n=>n.sel)){$("#st3").textContent="Seleziona almeno una norma.";return}vai(4)};

/* ---- passo 4 ---- */
let ctl3=null;
function renderParti(){const ids=Object.keys(R.norme).filter(i=>R.norme[i].sel);
  $("#parti").innerHTML=ids.map(id=>{const n=R.norme[id];return `<details class="tem" data-pd="${esc(id)}"><summary>${esc(att(id).tit.slice(0,150))} <span class="c" id="cnt-${esc(id)}">${n.parti?n.parti.length+" parti":"apri per scegliere"}</span></summary><div data-pb="${esc(id)}" class="small">Carico il testo…</div></details>`}).join("")||'<p class="status">Nessuna norma selezionata.</p>';renderSteps()}
$("#parti").addEventListener("toggle",async e=>{const d=e.target;if(!d.dataset?.pd||!d.open)return;const id=d.dataset.pd,box=d.querySelector("[data-pb]");
  const arts=await testoAtto(id).catch(()=>[]);const n=R.norme[id];if(!n.parti)n.parti=defaultParti(id,arts);const mo=modArts(id),ps=new Set(n.parti.map(String).filter(x=>!mo.has(x)));n.parti=n.parti.filter(x=>!mo.has(String(x)));
  box.className="";box.innerHTML=(n.partiMotivo?`<p class="small">${esc(n.partiMotivo)}</p>`:"")+(mo.size?`<p class="small"><span class="chip">modifica di altri atti</span> Le parti segnate così modificano ${esc(modTarget(id))}: la modifica è già nel testo aggiornato di quell'atto, quindi qui non generano adempimenti.</p>`:"")+(modDa(id).length?`<p class="small"><span class="chip">testo aggiornato</span> Modificata da: ${esc(modDaTxt(id))}. Le modifiche sono già nel testo (▼M = punto modificato); gli adempimenti nascono da un unico testo.</p>`:"")+(arts.map(a=>mo.has(String(a[0]))?`<div class="parte"><label style="opacity:.6"><input type="checkbox" disabled> <span>${/^Allegato/i.test(a[0])?"":"Art. "}${esc(a[0])}${a[1]?" – "+esc(a[1].slice(0,100)):""} <span class="chip">modifica di altri atti · nessun adempimento</span></span></label><button class="btn ghost sm" type="button" data-leggi="${esc(id)}|${esc(a[0])}">Leggi testo intero</button></div>`:`<div class="parte"><label><input type="checkbox" data-pn="${esc(id)}" data-pp="${esc(a[0])}" ${ps.has(String(a[0]))?"checked":""}> <span>${/^Allegato/i.test(a[0])?"":"Art. "}${esc(a[0])}${a[1]?" – "+esc(a[1].slice(0,100)):""}</span></label><button class="btn ghost sm" type="button" data-leggi="${esc(id)}|${esc(a[0])}">Leggi testo intero</button></div>`).join("")||'<p class="status err">Testo non disponibile in biblioteca.</p>');persist()},true);
function defaultParti(id,arts){const mo=modArts(id),guida=IDX[id]?.[9]&&R.norme[id].art?.length?R.norme[id].art.map(String):null;const v=new Set(arts.map(a=>String(a[0])));
  if(guida){const g=guida.filter(x=>v.has(x)&&!mo.has(x));if(g.length)return g}return arts.map(a=>String(a[0])).filter(x=>!mo.has(x))}
$("#parti").addEventListener("change",e=>{const id=e.target.dataset.pn;if(!id)return;const n=R.norme[id],p=e.target.dataset.pp;n.parti=n.parti.filter(x=>String(x)!==p);if(e.target.checked)n.parti.push(p);
  $("#cnt-"+CSS.escape(id)).textContent=n.parti.length+" parti";persist();renderSteps()});
function errMsg(e){const m={cancelled:"Lettura fermata.",not_granted:"Non hai autorizzato la pagina a usare Claude.",rate_limited:"Troppe richieste o limite di utilizzo raggiunto: riprova più tardi.",prompt_too_large:"Testo troppo lungo per una richiesta.",invalid_json:"Risposta di Claude non leggibile: riprova.",sampling_disabled:"Claude non è disponibile per questo account."};return m[e?.code]||("Errore: "+(e?.message||e))}
$("#bParti").onclick=async()=>{const st=$("#stParti");st.className="status";const ids=Object.keys(R.norme).filter(i=>R.norme[i].sel);
  if(!R.oggetto||!sample){st.textContent=!sample?"Claude non è disponibile in questa vista: scegli le parti a mano.":"Senza oggetto le parti sono tutte quelle delle norme: restringi a mano.";return}
  ctl3=new AbortController();$("#bStop3").hidden=false;$("#bParti").disabled=true;
  try{for(let k=0;k<ids.length;k++){const id=ids[k],n=R.norme[id],arts=await testoAtto(id);if(!arts.length)continue;
      st.textContent=`Claude legge: norma ${k+1} di ${ids.length} — ${att(id).tit.slice(0,60)}…`;const scelte=[],motivi=[];
      const lotti=[];let cL=[],len=0;for(const a of arts){const t=`[${a[0]}] ${a[1]||""}\n${a[2]}\n\n`;if(len+t.length>150000&&cL.length){lotti.push(cL);cL=[];len=0}cL.push(t.slice(0,150000));len+=Math.min(t.length,150000)}if(cL.length)lotti.push(cL);
      for(let i=0;i<lotti.length;i++){const r=await sample.json(REGOLA_DATI+`Sei un esperto di compliance bancaria. Oggetto del risk assessment: "${R.oggetto}".\nNorma: "${att(id).tit}".\nLeggi il testo (articoli e allegati, ognuno preceduto dal numero tra parentesi quadre) e scegli SOLO le parti con regole, obblighi o divieti sull'oggetto. Escludi definizioni, ambito di applicazione, entrata in vigore e parti non pertinenti. Se nessuna parte tocca l'oggetto restituisci lista vuota.\nRispondi SOLO con JSON: {"parti":["5","6","Allegato I"],"motivo":"una frase"}\n\n${lotti[i].join("")}`,{modelTier:"quick",signal:ctl3.signal});
        for(const p of (r?.parti||[]))scelte.push(String(p).replace(/^(art\.?|articolo)\s*/i,""));if(r?.motivo)motivi.push(String(r.motivo))}
      const valide=new Set(arts.map(a=>String(a[0])));n.parti=[...new Set(scelte)].filter(p=>valide.has(p));n.partiMotivo=motivi.join(" ");persist()}
    st.textContent="Fatto: controlla e correggi le parti.";renderParti()}
  catch(e){st.className="status err";st.textContent=errMsg(e)}
  finally{$("#bStop3").hidden=true;$("#bParti").disabled=false}};
$("#bStop3").onclick=()=>ctl3?.abort();
$("#go5").onclick=async()=>{for(const id of Object.keys(R.norme).filter(i=>R.norme[i].sel&&!R.norme[i].parti)){const arts=await testoAtto(id).catch(()=>[]);R.norme[id].parti=defaultParti(id,arts)}
  if(!Object.values(R.norme).some(n=>n.sel&&n.parti?.length)){$("#stParti").textContent="Nessuna parte di testo scelta.";$("#stParti").className="status err";return}vai(5)};

/* ---- passo 5 ---- */
function renderLivelli(){if(!R)return;
  const exHtml=k=>{const e=ESEMPIO[k];const prefix=`<div class="tag">Esempio · ${esc(ESEMPIO.norma)}</div><div class="small">${k==="puntuali"?`${e.n} righe in tutto, tra cui:`:`${e.n} ${e.n===1?"riga":"righe"} in tutto${k==="prescrizioni"?", tra cui":""}:`}</div>`;
    return prefix+e.ex.map(x=>`<div class="e">${esc(x[1])}<i>${esc(x[0])}${x[2]?" · "+esc(x[2]):""}</i></div>`).join("")};
  $("#livelli").innerHTML=LIVELLI.map(([k,n,d])=>`<label class="opt"><span class="row"><input type="radio" name="liv" value="${k}" ${R.livello===k?"checked":""}><b>${n}</b></span><span>${d}</span><div class="ex">${exHtml(k)}</div></label>`).join("");
  renderMetodi()}
function renderMetodi(){if(!R)return;
  const tipo=R.metodo==="m4"?"e":"q",mq=R.mq||(R.metodo==="m4"?"m3":R.metodo)||"m3",pr=R.prob||"fattori";
  $("#metodi").innerHTML=`<label class="opt"><span class="row"><input type="radio" name="mt" value="q" ${tipo==="q"?"checked":""}><b>Qualitativa a livelli (predefinita)</b></span><span>Impatto e probabilità danno il rischio inerente su 4 livelli; i presidi lo riducono fino al residuo. Si personalizza con le impostazioni sotto.</span></label>
   <label class="opt"><span class="row"><input type="radio" name="mt" value="e" ${tipo==="e"?"checked":""}><b>Quantitativa: perdita attesa in euro</b></span><span>Probabilità annua, sanzione in euro e costi di rimedio: esce una perdita attesa in euro rispetto ai fondi propri.</span></label>
   <div class="box" style="margin-top:8px"><h4>Impostazioni della metodologia</h4>
   <div class="fx"><label>Come si ricava la probabilità<select name="mprob"><option value="voti" ${pr!=="fattori"?"selected":""}>Dai voti da 1 a 4 sul rispetto degli obblighi (con valutazione complessiva facoltativa)</option><option value="fattori" ${pr==="fattori"?"selected":""}>Dai fattori di probabilità ponderati</option></select></label>
   ${tipo==="q"?`<label>Come i presidi riducono il rischio<select name="mq"><option value="m3" ${mq==="m3"?"selected":""}>Fattori ponderati (predefinita)</option><option value="m1" ${mq==="m1"?"selected":""}>Matrice impatto × vulnerabilità</option><option value="m2" ${mq==="m2"?"selected":""}>Riduzione percentuale</option><option value="m5" ${mq==="m5"?"selected":""}>Regole a soglia: scende di 0, 1 o 2 livelli</option></select></label>`:""}</div>
   <p class="small" style="margin:6px 0 0">Le impostazioni si possono cambiare anche a RA avviato: gli adempimenti già valutati si ricalcolano.</p></div>`}
ROOT.addEventListener("change",e=>{if(!R)return;if(e.target.name==="liv"){R.livello=e.target.value;persist()}const nm=e.target.name;if(nm==="mt"||nm==="mq"||nm==="mprob"){if(nm==="mq")R.mq=e.target.value;if(nm==="mprob")R.prob=e.target.value;if(nm==="mt"&&e.target.value==="q")R.metodo=R.mq||"m3";
    const mq=R.mq||(R.metodo!=="m4"?R.metodo:"m3");R.mq=mq;R.metodo=(nm==="mt"?e.target.value==="e":R.metodo==="m4")?"m4":mq;persist();renderMetodi();if(!$("#s6").hidden){renderAdem()}}});
$("#go6").onclick=()=>vai(6);

/* ---- passo 6 ---- */
function copia(t,st){navigator.clipboard.writeText(t).then(()=>{st.textContent="Copiato."}).catch(()=>{st.textContent="Copia non consentita: seleziona il testo."})}
/* selezione completa = tutte le norme in vigore con l'ambito scelto come principale, nessuna aggiunta né PDF: solo allora i livelli aggregati si salvano in biblioteca */
function completezza(){const C=candidati().filter(c=>c.ruolo==="P"&&!IDX[c.id][3]).map(c=>c.id),sel=Object.keys(R.norme).filter(i=>R.norme[i].sel);
  const mancano=C.filter(i=>!sel.includes(i)),extra=sel.filter(i=>!C.includes(i));return {completa:!mancano.length&&!extra.length&&!R.oggetto,mancano,extra}}
function renderRichiesta(){const q=R.richiesta,sel=Object.keys(R.norme).filter(i=>R.norme[i].sel),np=sel.reduce((s,i)=>s+(R.norme[i].parti?.length||0),0);
  const liv=LIVELLI.find(l=>l[0]===R.livello)[1],met=METODI.find(m=>m[0]===R.metodo)[1];
  const cmd=`Elabora gli adempimenti del risk assessment ${R.id}`;
  if(!q){$("#richiesta").innerHTML=`<h4>Richiesta a Claude</h4><div>${sel.length} norme · ${np} parti di testo · livello <b>${esc(liv)}</b> · metodologia <b>${esc(met)}</b>.</div>${(()=>{const c=completezza();return R.livello==="puntuali"?"":c.completa?'<p class="small" style="margin:0"><span class="chip ok">norme complete</span> Hai scelto tutte le norme della tematica: il livello «'+esc(liv)+'» verrà salvato in biblioteca e riusato.</p>':'<p class="small" style="margin:0"><span class="chip ab">selezione parziale</span> '+(c.mancano.length?c.mancano.length+" norme della tematica escluse":"")+(c.mancano.length&&c.extra.length?", ":"")+(c.extra.length?c.extra.length+" norme aggiunte":"")+(R.oggetto?(c.mancano.length||c.extra.length?", ":"")+"oggetto ristretto":"")+': il livello «'+esc(liv)+'» si genera solo per questo risk assessment e non si salva in biblioteca.</p>'})()}
   <p class="small" style="margin:0">Claude legge le parti con doppia lettura e arbitro, crea gli adempimenti, ne ricava i riferimenti e le sanzioni dalla norma. Dopo l'invio avvisalo in chat: la pagina si aggiorna da sola.</p><div class="row"><button class="btn" id="bInvia" type="button">Invia la richiesta</button><span class="status" id="stInv"></span></div>`;
    $("#bInvia").onclick=async()=>{const cz=completezza();R.richiesta={completa:cz.completa,salvaInBiblioteca:cz.completa&&R.livello!=="puntuali",stato:"inviata",per:R.per||"banca",quando:new Date().toISOString(),livello:R.livello,metodo:R.metodo,norme:sel.map(i=>({id:i,tit:att(i).tit,parti:R.norme[i].parti||[]}))};await persist(true);renderRichiesta()}}
  else if(q.stato==="inviata"){$("#richiesta").innerHTML=`<h4>Richiesta inviata</h4><div>In attesa di Claude (${data(q.quando)} ${new Date(q.quando).toLocaleTimeString("it-IT",{hour:"2-digit",minute:"2-digit"})}). Scrivi in chat: <span class="mono">${esc(cmd)}</span></div><div class="row"><button class="btn ghost sm" id="bCopia" type="button">Copia il messaggio</button><button class="btn ghost sm" id="bAnn" type="button">Annulla la richiesta</button><span class="status" id="stInv"></span></div>`;
    $("#bCopia").onclick=()=>copia(cmd,$("#stInv"));$("#bAnn").onclick=async()=>{R.richiesta=null;await persist(true);renderRichiesta()}}
  else{$("#richiesta").innerHTML=`<h4>Adempimenti pronti</h4><div class="small">Creati da Claude il ${data(q.pronta||q.quando)}: livello ${esc((LIVELLI.find(l=>l[0]===(q.livello||R.livello))||[0,""])[1])}. Se cambi livello o metodologia, puoi chiedere una nuova elaborazione.</div><div class="row"><button class="btn ghost sm" id="bRif" type="button">Chiedi una nuova elaborazione</button></div>`;
    $("#bRif").onclick=async()=>{R.richiesta=null;await persist(true);renderRichiesta()}}}
function renderAdem(){
  if(!R)return;$("#ord").value=R.ord==="norma"?"norma":"macro";$("#ordRow").hidden=!A.some(a=>!raggruppato(a));const per=gruppi(A);
  $("#st5").textContent=A.length?`${A.length} adempimenti · ${A.filter(a=>a.val).length} valutati · ${METODI.find(m=>m[0]===R.metodo)[1]}`:"";
  const senza=R.richiesta?.senza||[];
  $("#adem").innerHTML=per.map(({t,m,v:ads})=>`<h3 class="groupt" style="margin:10px 0 0">${m?"<strong>"+esc(t)+"</strong>":esc(t)}</h3>`+ads.map(a=>{const r=calc(a);return `<button class="ar" type="button" data-ad="${esc(a._id)}" ${a.nr?'style="opacity:.55"':""}><b>${esc(a.titolo)}</b><span class="s">${raggruppato(a)?a.fonti.length+" adempimenti uniti":"Art. "+esc(a.art)+(a.comma?" c. "+esc(a.comma):"")} · ${esc(a.natura||"")}</span><span class="r">${window.__raChip?window.__raChip(R,a):""}${a.nr?'<span class="chip">non rilevante</span>':a.val?semaforo(r.sel)+((r.sel>=1&&!(a.rimedi||[]).length)?'<span class="chip ab" title="Rischio non basso senza azioni di rimedio">senza rimedi</span>':(a.rimedi||[]).length?'<span class="chip">'+a.rimedi.length+' rimedi</span>':''):'<span class="chip">da valutare</span>'}</span></button>`}).join("")).join("")
   +(senza.length?`<p class="small">Norme senza adempimenti per la banca (archiviate dalla scelta delle norme): ${senza.map(s=>esc(s.tit||s.id)).join("; ")}.</p>`:"")
   ||(R.richiesta?.stato==="inviata"?'<p class="status">In attesa degli adempimenti di Claude…</p>':'<p class="status">Nessun adempimento ancora: invia la richiesta qui sopra.</p>');}
$("#ord").addEventListener("change",()=>{R.ord=$("#ord").value;persist();renderAdem();if(!$("#s7").hidden)renderRiep()});
$("#adem").addEventListener("click",e=>{const b=e.target.closest("[data-ad]");if(b)apriAd(b.dataset.ad)});
$("#fp").addEventListener("input",()=>{R.fp=$("#fp").value;persist()});
$("#fat").addEventListener("input",()=>{R.fat=$("#fat").value;persist()});
$("#go7").onclick=()=>vai(7);

/* ---- calcoli ---- */
function pesoPres(nome,nat,base){const o=pesiOverride[nome];const [lo,hi]=FASCIA[nat]||[0,1];return Math.min(hi,Math.max(lo,o??base))}
function eff(ad){let q=1;for(const p of ad.pres||[]){const nuovo=!!p.dis||(p.tests||[]).length>0;q*=1-pesoPres(p.nome,p.nat,p.peso)*(nuovo?1:(p.tipo==="Rilevativo"?.8:1)*ADEG[p.adeg][1])*fattoreTest(p)}return Math.min(.9,1-q)}
function IP(ad){let I=0,P=0;for(const [k,,g,w] of FATT){const v=ad.f?.[k]??3;g==="I"?I+=w*v:P+=w*v}if(R&&R.prob!=="fattori"){const pv=Pvoti(ad);if(pv&&pv.eff!=null)P=pv.eff}return {I,P}}
const lvRI=x=>x<4?0:x<7?1:x<12?2:3, lv3=x=>x<1.75?0:x<2.5?1:x<3.25?2:3;
const MAT=[[0,0,0,0],[0,0,1,1],[1,1,2,2],[1,2,3,3]];
const vuln=E=>E>=.75?0:E>=.5?1:E>=.25?2:3;
const statoAuto=(ad,E)=>E>=.75?((ad.pres||[]).every(p=>p.test===0)?0:1):E>=.5?1:E>=.25?2:3;
function sAuto(ad){const f=+R.fat||0;if(!f)return 0;const t=ad.sanz_txt||"",m=t.match(/banche[^;]*?(\d+(?:[.,]\d+)?)\s*%/i)||t.match(/(\d+(?:[.,]\d+)?)\s*%\s*(?:del\s*)?fatturato/i);return m?f*parseFloat(m[1].replace(",","."))/100:0}
const sEff=ad=>ad.S||sAuto(ad);
function calc(ad){const {I,P}=IP(ad),RI=I*P,E=eff(ad),li=lvRI(RI),fp=+R.fp||0,r={I,P,RI,E,inLv:li};
  r.m1=Math.min(li,MAT[li][vuln(E)]);r.m2v=RI*(1-E);r.m2=Math.min(li,lvRI(r.m2v));
  const RI3=.5*I+.5*P;r.RI3=RI3;r.m3v=RI3-(RI3-1)*E;r.m3=Math.min(lv3(RI3),lv3(r.m3v));r.in3=lv3(RI3);
  const pmap=[0,.02,.10,.30,.60],pf=Math.floor(P),p=pmap[Math.min(4,pf)]+(pf<4?(pmap[pf+1]-pmap[pf])*(P-pf):0),imp=sEff(ad)+(ad.C||0);r.pann=p;
  if(imp>0){r.m4in=p*imp;r.m4v=r.m4in*(1-E);const th=fp>0?[fp*.0001,fp*.001,fp*.01]:[1e4,1e5,1e6];const L=x=>x<th[0]?0:x<th[1]?1:x<th[2]?2:3;r.in4=L(r.m4in);r.m4=L(r.m4v)}else r.m4=null;
  const st=ad.stato??statoAuto(ad,E);r.stato=st;const sp=(ad.pres||[]).some(x=>x.nat!=="Persona"&&ADEG[x.adeg][1]>0);r.m5=Math.max(0,li-(st===0?2:st===1?1:st===2?(sp?1:0):0));
  r.sel=r[R.metodo];r.selIn=R.metodo==="m3"?r.in3:R.metodo==="m4"?(r.in4??null):li;return r}

/* ---- popup di valutazione ---- */
let importando=false;
async function importaAdem(){const q=R&&R.richiesta;if(importando||!q||q.stato!=="pronta"||!q.file||q.importato||A.length)return;importando=true;
  try{const arr0=await (await fetch(q.file,{cache:"no-store"})).json();const pp=q.per||R.per||"banca";const arr=arr0.filter(d=>{const x=d.per&&d.per.length?d.per:perDi(d);return x.includes("tutti")||x.includes(pp)});const st=$("#stInv");let n=0;
    for(const d of arr){const id=d._id;const x={...d};delete x._id;await kv.set("ra/"+R.id+"/adem/"+id,x);n++;if(st&&n%25===0)st.textContent="Importo gli adempimenti… "+n+"/"+arr.length}
    R.richiesta={...q,importato:true,nAdem:arr.length};R.nAdem=arr.length;await persist(true)}catch(e){const st=$("#stInv");if(st)st.textContent="Importazione non riuscita: ricarica la pagina."}finally{importando=false}}
function apriAd(id){const a=A.find(x=>x._id===id);if(!a)return;W=clone(a);W.pres=W.pres||[];W.f=W.f||{};$("#stAd").textContent="";corpoAd();$("#nrMot").value=W.nrMot||"";$("#nrAd").textContent=W.nr?"Rimetti in valutazione":"Non rilevante";const eb=$("#espl");eb.hidden=!raggruppato(W);delete eb.dataset.ok;eb.textContent="Scomponi in adempimenti più precisi";const rb=$("#risali");rb.hidden=!W.da;delete rb.dataset.ok;rb.textContent="Torna al livello superiore";$("#dAd").showModal()}
const fsel=(a,k)=>{const F=FATT.find(x=>x[0]===k);return `<label>${F[1]} <span class="small">(peso ${Math.round(F[3]*100)}%)</span><select data-f="${k}">${F[4].map((t,i)=>`<option value="${i+1}" ${(a.f[k]??3)===i+1?"selected":""}>${i+1} · ${t}</option>`).join("")}</select></label>`};
function presHtml(a){const li=lvRI(IP(a).I*IP(a).P),lim=li>=2?12:24;
  const sel=(att,arr,v)=>`<select ${att}>${arr.map((x,j)=>`<option value="${j}" ${v===j?"selected":""}>${x[0]}</option>`).join("")}</select>`;
  const num=(att,v,ph,w)=>`<label class="small" style="display:flex;flex-direction:column;gap:2px">${ph}<input type="number" min="0" ${att} value="${v??""}" style="width:${w||78}px"></label>`;
  const disegno=(p,i)=>p.dis?`<details class="small"><summary>Disegno del presidio · D ${f2(dispD(p))}</summary>${DISC.map(([k,n,ops])=>`<div class="row" style="gap:8px;align-items:center;margin:3px 0"><span style="flex:0 0 150px">${n}</span><select data-df="${i}.${k}">${ops.map((o,j)=>`<option value="${j+1}" ${(p.dis[k]??3)===j+1?"selected":""}>${j+1} · ${o}</option>`).join("")}</select></div>`).join("")}</details>`
    :`<span class="small">Disegno: non valutato (adeguatezza storica ${esc(ADEG[p.adeg??0][0])}). <button class="btn ghost sm" type="button" data-dnew="${i}">Valuta il disegno</button></span>`;
  const testi=(p,i)=>{const T=p.tests||[],ult=T.map(t=>mesiDa(t.data)).sort((x,y)=>x-y)[0];
    const avv=!T.length?`<span class="small">Mai testato: conta ${f2(fattoreTest(p))}.</span>`:ult>lim?`<span class="chip" style="color:var(--bad,#b3261e)">ultimo test di ${Math.floor(ult)} mesi fa: oltre ${lim} mesi, da ripetere</span>`:"";
    return `<details class="small" ${T.length?"open":""}><summary>Test del presidio (${T.length}) · fattore ${f2(fattoreTest(p))}</summary>${avv}
     ${T.map((t,j)=>{const fr=FREQ[t.freq??2][1],ins=t.n>0&&t.n<fr,rate=t.n>0&&t.ecc!=null?Math.round(1000*t.ecc/t.n)/10:null,O=testO(t),c=testC(t);
      return `<div class="box" style="margin:6px 0;padding:8px"><div class="row" style="gap:6px;align-items:center"><input type="date" data-tf="${i}.${j}.data" value="${esc(t.data||"")}" aria-label="Data del test">${sel(`data-tf="${i}.${j}.tipo" aria-label="Indipendenza"`,TIPOT,t.tipo??2)}${sel(`data-tf="${i}.${j}.proc" aria-label="Procedura"`,PROCT,t.proc??2)}<button class="btn ghost sm" type="button" data-tdel="${i}.${j}">Togli</button></div>
       <div class="row" style="gap:6px;align-items:center;margin-top:4px">${sel(`data-tf="${i}.${j}.freq" aria-label="Frequenza del controllo"`,FREQ,t.freq??2)}${num(`data-tf="${i}.${j}.n"`,t.n,"Casi provati")}${num(`data-tf="${i}.${j}.ecc"`,t.ecc,"Eccezioni")}${num(`data-tf="${i}.${j}.tol" step="0.5"`,t.tol,"Soglia tollerata %",110)}<label class="small"><input type="checkbox" data-tf="${i}.${j}.sist" ${t.sist?"checked":""}> eccezioni sistematiche</label></div>
       <div class="row" style="gap:6px;align-items:center;margin-top:4px"><label class="small"><input type="checkbox" data-tf="${i}.${j}.aperti" ${t.aperti?"checked":""}> rilievi aperti</label>${t.aperti?sel(`data-tf="${i}.${j}.gr" aria-label="Gravità"`,GRAV,t.gr??1):""}<input type="text" data-tf="${i}.${j}.nota" value="${esc(t.nota||"")}" placeholder="Nota o evidenza" style="flex:1 1 140px"></div>
       <div class="small">${rate!=null?`Tasso di deviazione ${rate}% · `:""}${ins?`<b>campione insufficiente</b> (minimo indicativo ${fr}) · `:""}funzionamento ${f2(O)} · fiducia nel test ${f2(c)}</div></div>`}).join("")}
     <div class="row"><button class="btn ghost sm" type="button" data-tadd="${i}">+ Test</button></div></details>`};
  return `<div class="box"><h4>Presidi</h4>${(a.pres||[]).map((p,i)=>`<div class="pr"><span class="nm">${esc(p.nome)} <span class="chip">${p.nat} · ${f2(pesoPres(p.nome,p.nat,p.peso))} · ${p.tipo}</span></span>
   <button class="btn ghost sm" type="button" data-pdel="${i}">Togli</button><div style="flex:1 1 100%">${disegno(p,i)}</div><div style="flex:1 1 100%">${testi(p,i)}</div></div>`).join("")||'<span class="small">Nessun presidio: il residuo coincide con l\'inerente.</span>'}
   <div class="row"><button class="btn ghost sm" type="button" data-padd="1">+ Presidio</button></div></div>`}
const descHtml=t=>{const righe=String(t||"").split("\n"),out=[];let ul=null;for(const r of righe){if(/^\s*-\s+/.test(r)){(ul=ul||[]).push(r.replace(/^\s*-\s+/,""));continue}if(ul){out.push("<ul class=\"dl\">"+ul.map(x=>"<li>"+esc(x)+"</li>").join("")+"</ul>");ul=null}if(r.trim())out.push("<p>"+esc(r)+"</p>")}if(ul)out.push("<ul class=\"dl\">"+ul.map(x=>"<li>"+esc(x)+"</li>").join("")+"</ul>");return out.join("")};
function temAmb(a){const sel=R.amb||[],ids=[a.norma,...(a.fonti||[]).map(f=>f.norma)];for(const i of ids){const e=((IDX[i]&&IDX[i][4])||[]).find(x=>sel.includes(x[0]+"||"+x[1]));if(e)return[e[0],e[1]]}if(sel[0]){const p=sel[0].split("||");return[p[0],p[1]||""]}const e=IDX[a.norma]&&IDX[a.norma][4]&&IDX[a.norma][4][0];return e?[e[0],e[1]]:["",""]}
let FILEDESC={};
function votiHtml(a){if(R.prob==="fattori")return"";const pv=Pvoti(a),gr=raggruppato(a),V=a.voti||{};
  const opt=v=>`<option value="">—</option>`+VOTI.map(([n,x])=>`<option value="${x}" ${v===x?"selected":""}>${x} · ${n}</option>`).join("");
  const diff=pv&&pv.calc!=null&&pv.over!=null&&Math.abs(pv.calc-pv.over)>1;
  return `<div class="box"><h4>Rispetto degli obblighi (da 1 a 4)</h4><p class="small" style="margin:0 0 6px">4 = pienamente rispettato, 1 = non rispettato. La probabilità di accadimento è l'inverso. Il calcolo conta per metà il caso peggiore e per metà la media.</p>
   ${gr?a.fonti.map(f=>`<div class="row" style="gap:8px;align-items:center;margin:3px 0"><span style="flex:1 1 260px">${esc(f.titolo||"")}</span><select data-vo="${esc(f.pid)}" aria-label="Rispetto dell'obbligo">${opt(V[f.pid])}</select></div>`).join(""):""}
   <div class="row" style="gap:8px;align-items:center;margin-top:6px"><b class="small">${gr?"Valutazione complessiva (facoltativa)":"Rispetto dell'obbligo"}</b><select data-vt="1" aria-label="Valutazione complessiva">${opt(a.vtot)}</select></div>
   ${gr&&a.vtot?`<label class="small">Motivo della valutazione complessiva${diff?" (obbligatorio: differisce di oltre un livello dal calcolo)":""}<textarea data-v="vmot" style="min-height:44px">${esc(a.vmot||"")}</textarea></label>`:""}
   <div class="small">${pv?`Probabilità ${f2(pv.eff)} (${pv.over!=null?"da valutazione complessiva":"calcolata su "+pv.n+" di "+pv.tot+" obblighi"}${pv.calc!=null&&pv.over!=null?" · dal calcolo sarebbe "+f2(pv.calc):""})`:"Nessun voto: la probabilità resta quella dei fattori."}</div></div>`}
function corpoAd(){const a=W,r=calc(a),m=R.metodo,I=["sanz","rep","oper","econ"],P=["compl","freq","nov","ctrl","att"];
  let blocco="";
  if(m==="m1")blocco=`<div class="box"><h4>Impatto (4 fattori)</h4><div class="fx">${I.map(k=>fsel(a,k)).join("")}</div></div><div class="box"><h4>Probabilità (5 fattori)</h4><div class="fx">${P.map(k=>fsel(a,k)).join("")}</div></div>${presHtml(a)}<div class="small">Impatto ${f2(r.I)} × probabilità ${f2(r.P)} = ${f2(r.RI)} → inerente ${LIV[r.inLv]} · vulnerabilità ${["bassa","medio-bassa","medio-alta","alta"][vuln(r.E)]} (presidi ${Math.round(r.E*100)}%)</div>`;
  else if(m==="m2")blocco=`<div class="box"><h4>Rischio inerente (fattori)</h4><div class="fx">${[...I,...P].map(k=>fsel(a,k)).join("")}</div></div>${presHtml(a)}<div class="small">Inerente ${f2(r.RI)} × (1 − ${Math.round(r.E*100)}%) = residuo ${f2(r.m2v)}</div>`;
  else if(m==="m3")blocco=`<div class="box"><h4>Nove fattori ponderati</h4><div class="fx">${[...I,...P].map(k=>fsel(a,k)).join("")}</div><div class="small">Contributo al punteggio: ${FATT.map(([k,n,g,w])=>`${n} ${f2(w*(a.f[k]??3))}`).join(" · ")}</div></div>${presHtml(a)}<div class="small">Inerente ${f2(r.RI3)} → residuo ${f2(r.m3v)}</div>`;
  else if(m==="m4")blocco=`<div class="box"><h4>Probabilità annua</h4><div class="fx">${P.map(k=>fsel(a,k)).join("")}</div><div class="small">Probabilità annua stimata: ${Math.round(r.pann*100)}%</div></div><div class="box"><h4>Importi</h4><div class="fx"><label>Sanzione massima (€)<input type="number" data-v="S" value="${a.S||""}" min="0" placeholder="${sAuto(a)?"auto: "+Math.round(sAuto(a)).toLocaleString("it-IT"):""}"></label><label>Costi di rimedio (€)<input type="number" data-v="C" value="${a.C||""}" min="0"></label></div>${R.fat?"":'<span class="small">Indica il fatturato annuo al passo 6: la sanzione in percentuale diventa un importo in euro.</span> '}${R.fp?"":'<span class="small">Indica i fondi propri al passo 6 per soglie in proporzione.</span>'}</div>${presHtml(a)}<div class="small">Perdita attesa inerente ${eur(r.m4in)} → residua ${eur(r.m4v)}</div>`;
  else blocco=`<div class="box"><h4>Stato di conformità</h4><div class="fx"><label>Stato<select data-v="stato"><option value="">automatico: ${STATI[statoAuto(a,r.E)]}</option>${STATI.map((s,i)=>`<option value="${i}" ${a.stato===i?"selected":""}>${s}</option>`).join("")}</select></label></div></div>${presHtml(a)}<details class="box"><summary class="small">Rischio inerente (fattori)</summary><div class="fx" style="margin-top:8px">${[...I,...P].map(k=>fsel(a,k)).join("")}</div></details><div class="small">Il residuo scende di 0, 1 o 2 livelli rispetto all'inerente (${LIV[r.inLv]}).</div>`;
  const [tem,amb]=temAmb(a),flat=gruppi(A).flatMap(g=>g.v),riga=flat.findIndex(x=>x._id===a._id)+1;
  const desc=raggruppato(a)?(FILEDESC[a._id]||a.desc):a.desc;
  $("#bAd").innerHTML=`<div class="small" style="color:var(--muted);letter-spacing:.02em">${esc(tem)}${amb?" · "+esc(amb):""} · riga ${riga||"—"} di ${flat.length}</div>
   <h2 style="font-size:22px;margin:4px 0 8px;line-height:1.25">${esc(a.titolo)}</h2>
   ${raggruppato(a)?`<div class="row" style="margin:0 0 10px"><button class="btn sm" type="button" id="bFonti">Vedi i ${a.fonti.length} obblighi da cui è ricavato</button></div>`:""}
   <div class="adesc">${descHtml(desc)}</div>
   ${raggruppato(a)?"":`<div class="row small"><span>${esc(att(a.norma).tit.slice(0,110))}</span><span class="mono">Art. ${esc(a.art)}${a.comma?" c. "+esc(a.comma):""}</span><button class="btn ghost sm" type="button" data-leggi="${esc(a.norma)}|${esc(String(a.art))}" data-ad="1">Leggi il passaggio</button></div>`}
   ${!raggruppato(a)&&a.cit?`<q class="${a.citOk?"ok":"ko"}">${esc(a.cit)}${a.citOk?"":" — citazione da verificare"}</q>`:""}
   <div class="box"><h4>Sanzioni (inserite da Claude in base alla norma)</h4><div>${esc(a.sanz_txt||"Non indicate dalla norma.")}</div></div>
   ${votiHtml(a)}${blocco}
   <div class="res"><span>Inerente ${lv(r.selIn)}</span><span>Residuo ${semaforo(r.sel,1)}</span><span class="small mono">presidi ${Math.round(r.E*100)}%</span></div>
   ${rimediHtml(a,r)}
   <label class="small">Note<textarea data-v="nota" style="min-height:56px">${esc(a.nota||"")}</textarea></label>`}
$("#bAd").addEventListener("click",e=>{if(e.target.id!=="bFonti"||!W||!raggruppato(W))return;
  $("#pFonti").innerHTML=`<ul class="comp">${W.fonti.map((f,i)=>`<li><div><b>${esc(f.titolo||"")}</b><span class="small">${esc(att(f.norma).tit.slice(0,70))}… · ${/^(Allegato|Premessa)/.test(f.art)?esc(f.art):"Art. "+esc(f.art)}${f.comma?" c. "+esc(f.comma):""}</span></div><button class="btn ghost sm" type="button" data-leggi="${esc(f.norma)}|${esc(String(f.art))}" data-fonte="${i}">Leggi il passaggio</button></li>`).join("")}</ul>`;
  $("#tFonti").textContent=`${W.fonti.length} obblighi: ${W.titolo}`;$("#dFonti").showModal()});
$("#cFonti").onclick=()=>$("#dFonti").close();
$("#bAd").addEventListener("change",e=>{const t=e.target;if(!W)return;
  if(t.dataset.rm){const [i,k]=t.dataset.rm.split(".");W.rimedi[+i][k]=k==="costo"?(+t.value||0):t.value;if(k==="az"||k==="resp"||k==="costo")return;if(k==="tipo")W.rimedi[+i].costo=COSTI[t.value];corpoAd();return}
  if(t.dataset.f)W.f[t.dataset.f]=+t.value;else if(t.dataset.v==="stato")W.stato=t.value===""?null:+t.value;else if(t.dataset.v==="nota"){W.nota=t.value;return}else if(t.dataset.v==="vmot"){W.vmot=t.value;return}else if(t.dataset.v)W[t.dataset.v]=+t.value||0;
  else if(t.dataset.pa!=null)W.pres[+t.dataset.pa].adeg=+t.value;
  else if(t.dataset.df){const [i,k]=t.dataset.df.split(".");W.pres[+i].dis[k]=+t.value}
  else if(t.dataset.tf){const [i,j,k]=t.dataset.tf.split(".");const x=W.pres[+i].tests[+j];if(k==="data"||k==="nota"){x[k]=t.value;if(k==="nota")return}else if(k==="aperti"||k==="sist")x[k]=t.checked;else if(k==="n"||k==="ecc"||k==="tol"){if(t.value==="")delete x[k];else x[k]=+t.value}else x[k]=+t.value}
  else if(t.dataset.vo){W.voti=W.voti||{};if(t.value==="")delete W.voti[t.dataset.vo];else W.voti[t.dataset.vo]=+t.value}
  else if(t.dataset.vt!=null){if(t.value==="")delete W.vtot;else W.vtot=+t.value}
  corpoAd()});
$("#bAd").addEventListener("click",e=>{if(e.target.dataset.pdel!=null){W.pres.splice(+e.target.dataset.pdel,1);corpoAd()}
  if(e.target.dataset.rmadd){const r=calc(W);(W.rimedi=W.rimedi||[]).push({tipo:"Altro",az:"",resp:"Compliance",scad:addGG(GG_PRIO[r.sel??2]),stato:"Da avviare",costo:COSTI.Altro});corpoAd();return}
  if(e.target.dataset.rmdel!=null){W.rimedi.splice(+e.target.dataset.rmdel,1);corpoAd();return}
  if(e.target.dataset.rmprop){const r=calc(W),old=W.rimedi||[],nuove=proposteRimedi(W,r).filter(p=>!old.some(o=>chiaveRim(o)===chiaveRim(p)||o.az===p.az));W.rimedi=old.concat(nuove);$("#stAd").textContent=nuove.length?`Proposte ${nuove.length} azioni: controlla responsabili e date.`:"Nessuna nuova proposta.";corpoAd();return}
  if(e.target.dataset.tadd!=null){const p=W.pres[+e.target.dataset.tadd];(p.tests=p.tests||[]).push({data:isoLocale(),tipo:2,proc:2,freq:2,tol:0,sist:false,aperti:false,nota:""});corpoAd()}
  if(e.target.dataset.dnew!=null){W.pres[+e.target.dataset.dnew].dis={cop:3,nat:3,tem:3,for:3};corpoAd()}
  if(e.target.dataset.tdel!=null){const [i,j]=e.target.dataset.tdel.split(".");W.pres[+i].tests.splice(+j,1);corpoAd()}if(e.target.dataset.padd){adTarget=W;apriPres()}});
$("#espl").onclick=async()=>{if(!W||!raggruppato(W))return;const b=$("#espl");
  if(!b.dataset.ok){b.dataset.ok="1";b.textContent=`Conferma: sostituisci con ${W.fonti.length} adempimenti${W.val?" (la valutazione fatta andrà persa)":""}`;return}
  delete b.dataset.ok;$("#stAd").textContent="Scompongo…";
  const padre=W._id,scritti=[];let pdOrig=null;
  try{// file degli adempimenti puntuali: quello della richiesta, se indicato; altrimenti la libreria comune
    const fileP=R.richiesta?.filePuntuali||"data/adem_ramweuq26q.json";const rp=await fetch(fileP,{cache:"no-store"});if(!rp.ok)throw new Error("file "+fileP+" non trovato");
    const arr=await rp.json(),byId=Object.fromEntries(arr.map(x=>[x._id,x]));
    const figli=W.fonti.map(f=>[f,byId[f.pid]]).filter(x=>x[1]);
    if(!figli.length){$("#stAd").textContent="Il file degli adempimenti puntuali non contiene le parti di questo adempimento: chiedi al team di rigenerarlo.";return}
    pdOrig=clone(A.find(x=>x._id===padre)||W);delete pdOrig._id;
    await kv.set("ra/"+R.id+"/adem/"+padre,{...pdOrig,espl:true});              // prima il padre (non conta più), poi i figli
    for(const [f,p] of figli){const d={...p};delete d._id;d.da=padre;d.lv="puntuali";const pth="ra/"+R.id+"/adem/"+padre+"_"+f.pid;await kv.set(pth,d);scritti.push(pth)}
    $("#stAd").textContent=figli.length<W.fonti.length?`Scomposto in ${figli.length} adempimenti su ${W.fonti.length}: alcune parti mancano nel file.`:"";if(figli.length===W.fonti.length)$("#dAd").close()}
  catch(e){console.warn("Scomponi:",e);                                       // annulla: togli i figli scritti e rimetti il padre com'era
    for(const pth of scritti){try{await kv.del(pth)}catch{}}
    if(pdOrig){try{await kv.set("ra/"+R.id+"/adem/"+padre,pdOrig)}catch{}}
    $("#stAd").textContent="Non riesco a scomporre ("+(e.message||"errore")+"): non ho cambiato nulla, riprova."}};
$("#risali").onclick=async()=>{if(!W||!W.da)return;const b=$("#risali"),padre=W.da,sib=A.filter(x=>x.da===padre);
  if(!b.dataset.ok){b.dataset.ok="1";b.textContent=`Conferma: ricomponi (le valutazioni di ${sib.length} adempimenti andranno perse)`;return}
  delete b.dataset.ok;$("#stAd").textContent="Ricompongo…";
  try{const pth="ra/"+R.id+"/adem/"+padre;let par=await kv.get(pth);
    if(!par){const arr=await(await fetch(R.richiesta?.file||"data/adem_ramwf8f1hm.json",{cache:"no-store"})).json();par=arr.find(x=>x._id===padre);if(par){par={...par};delete par._id}}
    if(!par)throw new Error("padre non trovato");delete par.espl;await kv.set(pth,par);
    for(const x of sib)await kv.del("ra/"+R.id+"/adem/"+x._id);$("#stAd").textContent="";$("#dAd").close()}
  catch{$("#stAd").textContent="Non riesco a ricomporre: ricarica la pagina e riprova."}};
$("#nrAd").onclick=async()=>{if(!W)return;W.nr=!W.nr;W.nrMot=W.nr?$("#nrMot").value.trim():"";if(W.nr)W.val=false;const id=W._id;const d=clone(W);delete d._id;
  try{await kv.set(`ra/${R.id}/adem/${id}`,d);const i=A.findIndex(x=>x._id===id);if(i>=0)A[i]={...d,_id:id};$("#stAd").textContent=W.nr?"Segnato non rilevante.":"Rimesso in valutazione.";persist();renderAdem();renderSteps();setTimeout(()=>$("#dAd").close(),400)}
  catch(e){$("#stAd").textContent="Salvataggio non riuscito.";$("#stAd").className="status err"}};
$("#saveAd").onclick=async()=>{if(!W)return;{const r=calc(W);if(r.sel>=1&&!(W.rimedi||[]).length&&!W._avv){W._avv=1;$("#stAd").textContent=`Rischio residuo ${LIV[r.sel].toLowerCase()}: aggiungi le azioni di rimedio, oppure premi di nuovo Salva per salvarla senza.`;$("#stAd").className="status err";return}}delete W._avv;$("#stAd").className="status";W.nr=false;W.nrMot="";W.val=true;const id=W._id;const d=clone(W);delete d._id;
  try{await kv.set(`ra/${R.id}/adem/${id}`,d);const i=A.findIndex(x=>x._id===id);if(i>=0)A[i]={...d,_id:id};try{if(d.val&&window.__raMem)window.__raMem(R,{...d,_id:id},calc({...d,_id:id}))}catch(e){}$("#stAd").textContent="Salvato.";persist();renderAdem();renderSteps();setTimeout(()=>$("#dAd").close(),400)}
  catch(e){$("#stAd").textContent="Salvataggio non riuscito.";$("#stAd").className="status err"}};
$("#cAd").onclick=()=>$("#dAd").close();

/* ---- presidi e pesi ---- */
function tuttiPresidi(){return PRES_STD.map(p=>({nome:p[0],nat:p[1],peso:p[2],tipo:p[3],lib:false})).concat(libreria.map(p=>({...p,lib:true})))}
function apriPres(){$("#selPres").innerHTML=tuttiPresidi().map((p,i)=>`<option value="${i}">${esc(p.nome)} — ${p.nat}, ${f2(pesoPres(p.nome,p.nat,p.peso))}${p.lib?" (libreria)":""}</option>`).join("");$("#stPres").textContent="";$("#dPres").showModal()}
$("#bAddPres").onclick=()=>{const p=tuttiPresidi()[+$("#selPres").value];adTarget.pres.push({nome:p.nome,nat:p.nat,peso:p.peso,tipo:p.tipo,adeg:0,tests:[]});corpoAd();$("#stPres").textContent="Aggiunto: "+p.nome};
$("#bNewPres").onclick=async()=>{const nome=$("#npNome").value.trim();if(!nome){$("#stPres").textContent="Scrivi il nome del presidio.";return}
  const nat=$("#npNat").value,[lo,hi]=FASCIA[nat],peso=Math.min(hi,Math.max(lo,+$("#npPeso").value||lo)),p={nome,nat,peso,tipo:$("#npTipo").value};
  if($("#npLib").checked&&!libreria.some(x=>x.nome===nome)){libreria.push(p);try{await kv.set("ra_cfg/presidi",{lista:libreria})}catch{}}
  adTarget.pres.push({...p,adeg:0,tests:[]});corpoAd();$("#stPres").textContent=`Aggiunto: ${nome} (peso ${f2(peso)})`;$("#npNome").value=""};
$("#bClosePres").onclick=()=>$("#dPres").close();
$("#bSet").onclick=()=>{const all=tuttiPresidi();$("#tSet").innerHTML=`<tr><th>Presidio</th><th>Natura</th><th class="num">Standard</th><th class="num">Peso</th></tr>`+all.map((p,i)=>`<tr><td>${esc(p.nome)}${p.lib?' <span class="chip">libreria</span>':''}</td><td>${p.nat}</td><td class="num">${f2(p.peso)}</td><td class="num"><input type="number" step="0.05" min="${FASCIA[p.nat][0]}" max="${FASCIA[p.nat][1]}" value="${pesoPres(p.nome,p.nat,p.peso)}" data-sw="${i}" style="width:80px"></td></tr>`).join("");$("#dSet").showModal()};
$("#bSave").onclick=async()=>{const all=tuttiPresidi();$$("[data-sw]").forEach(inp=>{const p=all[+inp.dataset.sw],v=+inp.value;if(Math.abs(v-p.peso)>1e-9)pesiOverride[p.nome]=v;else delete pesiOverride[p.nome]});
  try{const old=await kv.get("ra_cfg/pesi");const log=(old?.log||[]).concat([{quando:new Date().toISOString(),motivo:$("#motSet").value||"",pesi:{...pesiOverride}}]);await kv.set("ra_cfg/pesi",{pesi:pesiOverride,log})}catch{}
  $("#dSet").close();if(R&&!$("#s6").hidden)renderAdem();if(R&&!$("#s7").hidden)renderRiep()};
$("#bStd").onclick=async()=>{pesiOverride={};try{await kv.set("ra_cfg/pesi",{pesi:{},log:[]})}catch{}$("#dSet").close()};
$("#bClose").onclick=()=>$("#dSet").close();

/* ================= semaforo, azioni di rimedio, report finale ================= */
const semaforo=(i,big)=>i==null?'<span class="chip">da valutare</span>':`<span class="sem${big?" lg":""}" title="Rischio residuo ${LIV[i]}"><span class="lamps"><i class="g ${i===0?"on":""}"></i><i class="y ${i===1?"on":""}"></i><i class="r ${i>=2?"on":""}"></i></span><b class="t${i}">${LIV[i]}</b></span>`;
const UFFICI=["Compliance","Funzione Antiriciclaggio","Risk Management","Internal Audit","Organizzazione","IT e Sicurezza","Operations","Legale e Societario","Rete commerciale","Risorse umane","Amministrazione e Bilancio","Crediti","Finanza e Tesoreria"];
const TIPI_RIM=["Nuovo presidio","Rafforzare un presidio","Testare un presidio","Procedura scritta","Formazione","Chiusura rilievi","Altro"];
const STATI_RIM=["Da avviare","In corso","Completata"];
const GG_PRIO=[180,180,90,30];
const addGG=n=>{const d=new Date();d.setDate(d.getDate()+n);return isoLocale(d)};
/* proposte di rimedio ricavate dalle lacune della valutazione */
/* costo indicativo di un'azione (€, una tantum): modificabile nella riga */
const COSTI={"Nuovo presidio":25000,"Rafforzare un presidio":10000,"Testare un presidio":3000,"Procedura scritta":6000,"Formazione":4000,"Chiusura rilievi":5000,"Altro":5000};
const COSA_CAMBIA={"Nuovo presidio":"Si introduce un controllo che oggi manca: chi lo fa, quando, con quale evidenza; se automatico, va sviluppato in procedura.",
 "Rafforzare un presidio":"Il controllo esistente va esteso o corretto: più punti dell'obbligo coperti, causa delle eccezioni rimossa.",
 "Testare un presidio":"Si pianifica e si esegue il test (campione, soglia, esito registrato) per dimostrare che il controllo funziona.",
 "Procedura scritta":"Si scrive o si aggiorna la procedura: ruoli, passi, controlli di primo livello, evidenze; approvazione e diffusione.",
 "Formazione":"Corso per il personale coinvolto, con test finale e registro delle presenze.",
 "Chiusura rilievi":"Si chiudono i rilievi aperti con un piano, poi si verifica la chiusura.","Altro":"Adeguamento del processo all'obbligo."};
const nk=s=>String(s||"").toLowerCase().replace(/\s+/g," ").trim();
const chiaveRim=x=>x.chiave||("t:"+nk(x.az));
function proposteRimedi(a,r){const out=[],P=a.pres||[],liv=r.sel??r.selIn??2,scad=addGG(GG_PRIO[liv]),M=macroDi(a),
  add=(tipo,az,resp,chiave,costo)=>{if(!out.some(x=>chiaveRim(x)===chiave))out.push({tipo,az,resp:resp||"Compliance",scad,stato:"Da avviare",chiave,costo:costo??COSTI[tipo]})};
  /* le azioni di area (procedura, controllo automatico, formazione, test di un presidio) hanno la stessa chiave per tutti gli adempimenti del macroargomento: una sola azione copre più rischi */
  if(!P.length)add("Nuovo presidio",`Introdurre i controlli di primo livello e la procedura per «${M}»`,"Organizzazione","nuovo:"+nk(M));
  if(P.length&&!P.some(p=>p.nat==="Procedura"))add("Procedura scritta",`Scrivere o aggiornare la procedura operativa per «${M}»`,"Organizzazione","proc:"+nk(M));
  if(P.length&&!P.some(p=>p.nat==="Sistema")&&liv>=2)add("Nuovo presidio",`Introdurre un controllo automatico (blocco o alert) in procedura per «${M}»`,"IT e Sicurezza","sis:"+nk(M),40000);
  for(const p of P){const T=p.tests||[];
    if(!T.length)add("Testare un presidio",`Testare il presidio «${p.nome}» per «${M}» con un controllo di secondo livello su campione`,"Compliance","test:"+nk(p.nome)+":"+nk(M));
    else{const m=Math.min(...T.map(t=>mesiDa(t.data)));if(m>(liv>=2?12:24))add("Testare un presidio",`Ripetere il test del presidio «${p.nome}» per «${M}»`,"Compliance","test:"+nk(p.nome)+":"+nk(M));
      if(T.some(t=>t.aperti))add("Chiusura rilievi",`Chiudere i rilievi aperti sul presidio «${p.nome}»`,"Internal Audit","ril:"+nk(p.nome));
      if(T.some(t=>t.n>0&&t.ecc>0&&t.sist))add("Rafforzare un presidio",`Correggere la causa delle eccezioni sistematiche del presidio «${p.nome}»`,"Organizzazione","ecc:"+nk(p.nome))}
    if(p.dis){if((p.dis.cop??3)<=2)add("Rafforzare un presidio",`Estendere il presidio «${p.nome}» a tutti i punti dell'obbligo: ${a.titolo}`,"Organizzazione","cop:"+nk(p.nome)+":"+a._id);
      if((p.dis.for??3)<=2)add("Procedura scritta",`Scrivere o aggiornare la procedura operativa per «${M}»`,"Organizzazione","proc:"+nk(M))}}
  const V=a.voti||{};for(const f of (a.fonti||[]))if(V[f.pid]&&V[f.pid]<=2)add("Altro",`Adeguare il processo all'obbligo: ${f.titolo}`,"Compliance","obb:"+f.pid);
  if(!a.fonti?.length&&a.vtot&&a.vtot<=2)add("Altro",`Adeguare il processo all'obbligo: ${a.titolo}`,"Compliance","obb:"+a._id);
  if(liv>=3&&!P.some(p=>/formazione/i.test(p.nome)))add("Formazione",`Formare il personale su «${M}»`,"Risorse umane","form:"+nk(M));
  if(!out.length)add("Altro",`Definire le azioni per riportare a basso il rischio di: ${a.titolo}`,"Compliance","alt:"+a._id);
  return out}
/* quanti altri adempimenti copre la stessa azione */
function altriCoperti(x,id){const k=chiaveRim(x);return A.filter(a=>a._id!==id&&!a.nr&&(a.rimedi||[]).some(y=>chiaveRim(y)===k))}
function rimediHtml(a,r){const liv=r.sel;if(liv==null||liv===0)return (a.rimedi||[]).length?`<div class="box"><h4>Azioni di rimedio</h4><p class="small" style="margin:0">Il rischio residuo è basso: le azioni salvate restano qui sotto.</p>${righeRim(a)}</div>`:"";
  return `<div class="box rimbox l${liv}"><h4>Azioni di rimedio · rischio residuo ${LIV[liv].toLowerCase()}</h4>
   <p class="small" style="margin:0">Il residuo non è basso: indica cosa fare, chi lo fa, entro quando e quanto costa (scadenza proposta: ${GG_PRIO[liv]} giorni). Le azioni di area valgono per tutto il macroargomento: se coprono altri adempimenti è indicato sotto la riga.</p>
   ${righeRim(a)}
   <div class="row"><button class="btn sm" type="button" data-rmprop="1">Proponi le azioni dalle lacune</button><button class="btn ghost sm" type="button" data-rmadd="1">+ Azione</button></div></div>`}
function righeRim(a){return (a.rimedi||[]).map((x,i)=>{const alt=altriCoperti(x,a._id);return `<div class="rim"><select data-rm="${i}.tipo" aria-label="Tipo">${TIPI_RIM.map(t=>`<option ${x.tipo===t?"selected":""}>${t}</option>`).join("")}</select>
   <input type="text" data-rm="${i}.az" value="${esc(x.az)}" placeholder="Azione" aria-label="Azione" class="az">
   <input type="text" data-rm="${i}.resp" value="${esc(x.resp||"")}" list="dlUff" placeholder="Responsabile" aria-label="Responsabile">
   <input type="date" data-rm="${i}.scad" value="${esc(x.scad||"")}" aria-label="Scadenza">
   <label class="small cst">€ <input type="number" min="0" step="500" data-rm="${i}.costo" value="${x.costo??COSTI[x.tipo]??""}" aria-label="Costo stimato in euro"></label>
   <select data-rm="${i}.stato" aria-label="Stato">${STATI_RIM.map(t=>`<option ${x.stato===t?"selected":""}>${t}</option>`).join("")}</select>
   <button class="btn ghost sm" type="button" data-rmdel="${i}" aria-label="Togli">Togli</button>
   ${alt.length?`<span class="copre">Questa azione copre anche ${alt.length} ${alt.length===1?"altro adempimento":"altri adempimenti"}: ${alt.slice(0,3).map(y=>esc(y.titolo)).join("; ")}${alt.length>3?"…":""}</span>`:""}</div>`}).join("")}
/* azioni del piano raggruppate: una stessa azione che mitiga più rischi conta una volta sola */
function azioniPiano(X){const G=new Map();
  for(const {a,r} of A.filter(a=>!a.nr&&a.val).map(a=>({a,r:calc(a)})))for(const x of (a.rimedi||[])){const k=chiaveRim(x);
    if(!G.has(k))G.set(k,{x,rischi:[],costo:+(x.costo??COSTI[x.tipo]??0),stati:new Set(),resp:new Set()});const g=G.get(k);
    g.rischi.push({a,r});g.stati.add(x.stato);if(x.resp)g.resp.add(x.resp);const c=+(x.costo??COSTI[x.tipo]??0);if(c>g.costo)g.costo=c}
  const out=[...G.values()].map(g=>{const nb=g.rischi.filter(z=>z.r.sel>=1),sanz=nb.reduce((s,z)=>s+sanzMax(z.a).base,0),liv=Math.max(-1,...nb.map(z=>z.r.sel)),
      dopo=nb.map(z=>Math.max(0,z.r.sel-((g.x.tipo==="Formazione"&&z.r.sel<3)?0:1))),tornaBasso=dopo.filter(v=>v===0).length;
      return {...g,nb,liv,sanz,tornaBasso,stato:g.stati.has("Da avviare")?"Da avviare":g.stati.has("In corso")?"In corso":"Completata",eff:g.costo?nb.length/(g.costo/10000):nb.length}})
    .sort((p,q)=>q.nb.length-p.nb.length||q.liv-p.liv||p.costo-q.costo);
  return out}

/* ---- sanzioni: importo massimo ricavato dal testo delle sanzioni ---- */
function sanzMax(a){const t=String(a.sanz_txt||"").replace(/ /g," ");let eu=0,pc=0,m;
  const reE=/(\d{1,3}(?:[.\s]\d{3})+|\d+(?:,\d+)?)\s*(milioni|mln|mila)?\s*(?:di\s*)?(?:€|euro)/gi;
  while((m=reE.exec(t))){let v=parseFloat(m[1].replace(/[.\s]/g,"").replace(",","."));if(/milioni|mln/i.test(m[2]||""))v*=1e6;else if(/mila/i.test(m[2]||""))v*=1e3;if(v>eu)eu=v}
  const reP=/(\d+(?:[,.]\d+)?)\s*(?:%|per\s*cento)(?=[^.;]{0,40}fatturato)/gi;while((m=reP.exec(t))){const v=parseFloat(m[1].replace(",","."));if(v<=100&&v>pc)pc=v}
  const fat=+R.fat||0;return {eu,pc,max:Math.max(eu,pc&&fat?fat*pc/100:0),base:eu||(pc&&fat?fat*pc/100:0)}}
const eurK=x=>!x?"—":x>=1e6?(x/1e6).toLocaleString("it-IT",{maximumFractionDigits:1})+" mln €":Math.round(x).toLocaleString("it-IT")+" €";

/* ---- report finale ---- */
function analisi(){const V=A.filter(a=>!a.nr),Rr=V.map(a=>({a,r:calc(a),val:!!a.val})),valut=Rr.filter(x=>x.val),N=V.length;
  const cnt=[0,1,2,3].map(i=>valut.filter(x=>x.r.sel===i).length),pct=i=>valut.length?cnt[i]/valut.length:0,cop=N?valut.length/N:0;
  let conf=cnt[3]===0&&cnt[2]===0&&pct(1)<=.1?0:cnt[3]===0&&pct(2)<=.1?1:(pct(3)<=.05&&pct(2)+pct(3)<=.3)?2:3;
  const fin=[];  /* lacune */
  for(const {a,r} of valut){if(r.sel==null||r.sel<1)continue;const P=a.pres||[],c=[];
    if(!P.length)c.push("nessun presidio");else{if(P.every(p=>!(p.tests||[]).length))c.push("presidi mai testati");
      if(P.some(p=>(p.tests||[]).some(t=>t.aperti)))c.push("rilievi aperti");
      if(P.some(p=>(p.tests||[]).length&&Math.min(...p.tests.map(t=>mesiDa(t.data)))>24))c.push("test scaduti");
      if(!P.some(p=>p.nat==="Procedura"))c.push("manca una procedura scritta");if(r.E<.5)c.push(`presidi deboli (${Math.round(r.E*100)}%)`)}
    const pv=Pvoti(a);if(pv&&pv.eff>=2.5)c.push("obblighi rispettati in parte o non rispettati");
    const s=sanzMax(a);fin.push({a,r,c,s,exp:r.pann*s.base*(1-r.E),rim:(a.rimedi||[])})}
  fin.sort((x,y)=>y.r.sel-x.r.sel||y.s.max-x.s.max);
  const cause={};fin.forEach(f=>f.c.forEach(c=>{const k=c.replace(/ \(\d+%\)/,"");cause[k]=(cause[k]||0)+1}));
  const macro=gruppi(Rr,x=>x.a).map(g=>{const vs=g.v.filter(x=>x.val&&x.r.sel!=null),mx=vs.length?Math.max(...vs.map(x=>x.r.sel)):null,sm=Math.max(0,...g.v.map(x=>sanzMax(x.a).max)),ex=g.v.filter(x=>x.val&&x.r.sel>=1).reduce((s,x)=>s+x.r.pann*sanzMax(x.a).base*(1-x.r.E),0);
    const pres=new Set(g.v.flatMap(x=>(x.a.pres||[]).map(p=>p.nat)));
    return {t:g.t,n:g.v.length,val:vs.length,mx,sm,ex,txt:(g.v.find(x=>x.a.sanz_txt)||{a:{}}).a.sanz_txt||"",noProc:!pres.has("Procedura"),noSis:!pres.has("Sistema"),noTest:g.v.every(x=>(x.a.pres||[]).every(p=>!(p.tests||[]).length)),alti:vs.filter(x=>x.r.sel>=2).length}});
  const rischio=cnt[3]>0&&(pct(3)>=.1||macro.some(m=>m.mx===3&&m.sm>=5e6))?3:cnt[3]>0||pct(2)+pct(3)>=.15?2:cnt[2]>0||pct(1)>=.25?1:0;
  const rim=valut.flatMap(x=>(x.a.rimedi||[]).map(m=>({...m,adem:x.a.titolo,liv:x.r.sel}))),senzaRim=fin.filter(f=>!f.rim.length).length;
  const espTot=fin.reduce((s,f)=>s+f.exp,0),sanzTop=Math.max(0,...macro.map(m=>m.sm));
  return {N,cop,cnt,conf,rischio,fin,cause,macro,rim,senzaRim,espTot,sanzTop}}
const CONF=["Conforme","Largamente conforme","Parzialmente conforme","Non conforme"];
function proceduraDi(m){const out=[];if(m.noProc)out.push(`Procedura operativa per «${m.t}»: ruoli, passi, controlli di primo livello, evidenze da conservare`);
  if(m.noTest)out.push(`Piano dei controlli di secondo livello per «${m.t}» (campione, frequenza, soglie di tolleranza, rendicontazione)`);
  if(m.noSis&&m.mx>=2)out.push(`Controllo automatico in procedura per «${m.t}» (blocchi o alert)`);return out}
function reportHtml(){const X=analisi();if(!X.N)return"";const val=Math.round(X.cop*100),prov=X.cop<.8;
  const azAperte=X.rim.filter(m=>m.stato!=="Completata"),scadute=azAperte.filter(m=>m.scad&&m.scad<isoLocale()).length;
  const fasi=[["Entro 30 giorni",x=>x.liv>=3],["Entro 90 giorni",x=>x.liv===2],["Entro 180 giorni",x=>x.liv<=1]];
  const procs=[...new Set(X.macro.flatMap(proceduraDi))];
  const top=X.fin.slice(0,8);
  const AZ=azioniPiano(X),multi=AZ.filter(g=>g.nb.length>1),costoTot=AZ.reduce((t,g)=>t+g.costo,0),cop=new Map();AZ.forEach(g=>g.nb.forEach(z=>{const d=Math.max(0,z.r.sel-((g.x.tipo==="Formazione"&&z.r.sel<3)?0:1));cop.set(z.a._id,Math.min(cop.get(z.a._id)??9,d))}));
  const copertiTot=cop.size,tornaB=[...cop.values()].filter(v=>v===0).length;
  return `<section class="report" id="report">
  <div class="rhead"><div><small>Report finale del risk assessment</small><h2>${esc(R.titolo||"Risk assessment")}</h2><p class="small">${X.N} adempimenti · ${val}% valutati · ${esc(PERIM.find(p=>p[0]===(R.per||"banca"))[1])} · ${new Date().toLocaleDateString("it-IT",{day:"numeric",month:"long",year:"numeric"})}${prov?" · <b>giudizio provvisorio: valutati meno dell'80%</b>":""}</p></div>
   <div class="row"><button class="btn ghost sm" type="button" id="bCopRep">Copia il report</button>${sample?'<button class="btn sm" type="button" id="bParere">Scrivi il parere con Claude</button>':""}</div></div>
  <div class="verdetti">
   <div class="ver"><small>Dirigente Compliance · giudizio di conformità</small>${semaforo(X.conf,1).replace(LIV[X.conf]+"</b>",CONF[X.conf]+"</b>")}<p>${X.cnt[0]} adempimenti a rischio basso, ${X.cnt[1]} medio-basso, ${X.cnt[2]} medio-alto, ${X.cnt[3]} alto.</p></div>
   <div class="ver"><small>Dirigente Rischi · rischio residuo complessivo</small>${semaforo(X.rischio,1)}<p>${X.rischio>=2?"Oltre la tolleranza: serve un piano di rientro approvato.":X.rischio===1?"Entro la tolleranza, con punti da monitorare.":"Entro la tolleranza."}${X.cnt[3]?" Segnalazione al CdA obbligatoria per i rischi alti.":""}</p></div>
   <div class="ver"><small>Rischio di sanzione</small><div class="big">${eurK(X.sanzTop)}</div><p>sanzione massima teorica per singola violazione nelle norme analizzate${R.fat?" (con la percentuale sul fatturato)":" (indica il fatturato per tradurre le percentuali in euro)"}. Perdita attesa sui rischi non bassi, sugli importi massimi in euro: <b>${eurK(X.espTot)}</b> l'anno.</p></div>
  </div>
  <div id="parere">${R.parere?`<div class="box"><h4>Parere di sintesi</h4>${descHtml(R.parere)}</div>`:""}</div>
  <h3 class="groupt">Cosa non va</h3>
  ${Object.keys(X.cause).length?`<div class="cause">${Object.entries(X.cause).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`<span class="chip">${esc(k)} · ${n}</span>`).join("")}</div>`:'<p class="small">Nessuna lacuna sugli adempimenti valutati.</p>'}
  ${top.length?`<div class="tw"><table><tr><th>Adempimento</th><th>Residuo</th><th>Perché</th><th class="num">Sanzione max</th><th>Rimedi</th></tr>${top.map(f=>`<tr><td>${esc(f.a.titolo)}</td><td>${semaforo(f.r.sel)}</td><td>${esc(f.c.join("; ")||"valutazione")}</td><td class="num">${eurK(f.s.max)}</td><td>${f.rim.length?f.rim.length+" azioni":'<span class="chip ab">mancano</span>'}</td></tr>`).join("")}</table></div>`:""}
  ${X.senzaRim?`<p class="warn">${X.senzaRim} adempimenti con rischio non basso non hanno ancora azioni di rimedio: aprili e usa «Proponi le azioni dalle lacune».</p>`:""}
  <h3 class="groupt">Risultato: azioni di mitigazione e rischi coperti</h3>
  ${AZ.length?`<div class="esito"><b>${AZ.length} azioni</b> per un costo stimato di <b>${eurK(costoTot)}</b> coprono <b>${copertiTot}</b> adempimenti a rischio non basso${multi.length?`; <b>${multi.length}</b> di queste azioni mitigano più rischi insieme (${multi.reduce((s,g)=>s+g.nb.length,0)} rischi con ${eurK(multi.reduce((s,g)=>s+g.costo,0))})`:""}. Dopo il piano, ${tornaB} rischi su ${copertiTot} tornerebbero bassi (stima: ogni azione abbassa di un livello i rischi che copre).</div>
  <div class="tw"><table><tr><th>Azione</th><th>Rischi che mitiga</th><th>Cosa cambia</th><th class="num">Costo stimato</th><th>Effetto atteso</th><th>Stato</th></tr>${AZ.map(g=>`<tr${g.nb.length>1?' class="multi"':""}><td><b>${esc(g.x.az)}</b><small class="small" style="display:block">${esc(g.x.tipo)} · ${esc([...g.resp].join(", ")||"—")}</small></td>
    <td>${g.nb.length>1?`<span class="chip P">mitiga ${g.nb.length} rischi</span>`:""}<ul class="mini">${g.nb.slice(0,6).map(z=>`<li>${semaforo(z.r.sel).replace(/<b[^>]*>[^<]*<\/b>/,"")} <span>${esc(z.a.titolo)}</span></li>`).join("")}${g.nb.length>6?`<li class="small">e altri ${g.nb.length-6}</li>`:""}</ul>${!g.nb.length?'<span class="small">nessun rischio non basso</span>':""}</td>
    <td class="small">${esc(COSA_CAMBIA[g.x.tipo]||"")}</td><td class="num">${eurK(g.costo)}</td>
    <td class="small">${g.nb.length?`${g.tornaBasso} su ${g.nb.length} tornano a rischio basso; sanzioni evitabili fino a ${eurK(g.sanz)}`:"—"}</td><td>${esc(g.stato)}</td></tr>`).join("")}</table></div>`:'<p class="small">Nessuna azione di mitigazione ancora definita: apri gli adempimenti a rischio non basso e usa «Proponi le azioni dalle lacune».</p>'}
  <h3 class="groupt">Cosa fare: piano delle azioni</h3>
  ${X.rim.length?`<div class="fasi">${fasi.map(([n,f])=>{const l=AZ.filter(g=>f({liv:g.liv})).map(g=>({...g.x,az:g.x.az+(g.nb.length>1?` (mitiga ${g.nb.length} rischi)`:""),resp:[...g.resp].join(", ")}));return `<div class="fase"><b>${n}</b><span class="small">${l.length} azioni</span><ul>${l.slice(0,8).map(m=>`<li>${esc(m.az)}<small>${esc(m.resp||"—")} · ${m.scad?data(m.scad):"senza data"} · ${esc(m.stato)}</small></li>`).join("")}${l.length>8?`<li class="small">e altre ${l.length-8}</li>`:""}</ul></div>`}).join("")}</div><p class="small">${azAperte.length} azioni aperte${scadute?`, <b>${scadute} già scadute</b>`:""}.</p>`:'<p class="small">Nessuna azione ancora definita.</p>'}
  <h3 class="groupt">Procedure da implementare</h3>
  ${procs.length?`<ol class="procs">${procs.map(p=>`<li>${esc(p)}</li>`).join("")}</ol>`:'<p class="small">I macroargomenti hanno già procedure scritte e controlli testati.</p>'}
  <h3 class="groupt">Rischio di sanzione per macroargomento</h3>
  <div class="tw"><table><tr><th>Macroargomento / norma</th><th>Residuo</th><th class="num">Sanzione max</th><th class="num">Perdita attesa</th><th>Fonte</th></tr>${X.macro.map(m=>`<tr><td>${esc(m.t)}</td><td>${semaforo(m.mx)}</td><td class="num">${eurK(m.sm)}</td><td class="num">${eurK(m.ex)}</td><td class="small">${esc(m.txt.slice(0,160))}${m.txt.length>160?"…":""}</td></tr>`).join("")}</table></div>
  <h3 class="groupt">Strategia finale</h3>
  <ol class="strat">
   <li><b>Governo.</b> ${X.cnt[3]?"Portare in CdA il report con i rischi alti e il piano di rientro; nominare un responsabile per ciascun macroargomento a rischio alto.":"Portare il report al Comitato rischi e al CdA nella prima relazione utile della funzione Compliance."}</li>
   <li><b>Budget.</b> ${AZ.length?`Il piano costa circa ${eurK(costoTot)}; partire dalle ${Math.min(3,AZ.length)} azioni che coprono più rischi (${AZ.slice(0,3).map(g=>esc(g.x.az)).join("; ")}).`:"Definire le azioni e il loro costo."}</li>
   <li><b>Rientro dei rischi.</b> ${X.cnt[3]+X.cnt[2]?`Prima i ${X.cnt[3]+X.cnt[2]} adempimenti a rischio alto o medio-alto (entro 30-90 giorni), partendo da quelli con la sanzione più alta.`:"Nessun rischio alto o medio-alto: mantenere i presidi."}</li>
   <li><b>Procedure e controlli.</b> ${procs.length?`Scrivere o aggiornare ${procs.length} procedure e piani di controllo (elenco sopra) e collegarli ai presidi nel prossimo risk assessment.`:"Confermare procedure e controlli in essere."}</li>
   <li><b>Prove dei presidi.</b> Testare entro 12 mesi i presidi dei rischi non bassi e entro 24 mesi gli altri; registrare campione, eccezioni ed esito.</li>
   <li><b>Monitoraggio.</b> Indicatori: quota di adempimenti a rischio basso (oggi ${X.cnt[0]} su ${X.cnt.reduce((s,x)=>s+x,0)}), azioni scadute (oggi ${scadute}), rilievi aperti (${X.cause["rilievi aperti"]||0}). Riesame a ogni nuova norma dell'alert sul perimetro e almeno una volta l'anno.</li>
  </ol></section>`}
function reportTesto(){const el=$("#report");return el?el.innerText:""}
ROOT.addEventListener("click",async e=>{
  if(e.target.id==="bCopRep"){copia(reportTesto(),$("#st6"));return}
  if(e.target.id==="bParere"&&sample){const b=e.target,X=analisi();b.disabled=true;b.textContent="Claude scrive…";
    const dati={titolo:R.titolo,adempimenti:X.N,valutati:Math.round(X.cop*100)+"%",livelli:{basso:X.cnt[0],medio_basso:X.cnt[1],medio_alto:X.cnt[2],alto:X.cnt[3]},giudizio:CONF[X.conf],rischio:LIV[X.rischio],sanzione_max:eurK(X.sanzTop),perdita_attesa:eurK(X.espTot),
      lacune:X.cause,peggiori:X.fin.slice(0,10).map(f=>({adempimento:f.a.titolo,residuo:LIV[f.r.sel],perche:f.c,sanzione:f.a.sanz_txt?.slice(0,200)})),azioni:X.rim.length,senza_azioni:X.senzaRim,macro:X.macro.map(m=>({t:m.t,residuo:m.mx==null?"n.d.":LIV[m.mx],sanzione:eurK(m.sm)}))};
    try{const r=await sample(REGOLA_DATI+`Sei insieme il responsabile Compliance e il Chief Risk Officer di una banca italiana. Scrivi in italiano, per il CdA, un parere di sintesi su questo risk assessment di conformità: 1) giudizio complessivo (conformità e rischio residuo) in 3 frasi; 2) le 3-5 criticità principali e perché contano (sanzione, reputazione, operatività); 3) cosa la banca deve fare, con priorità e tempi; 4) una frase finale di raccomandazione. Usa solo i dati sotto, non inventare numeri. Paragrafi brevi, elenchi con "- ". Niente titoli markdown.\n\n${JSON.stringify(dati)}`,{modelTier:"default",cache:false});
      R.parere=r.text;persist(true);$("#parere").innerHTML=`<div class="box"><h4>Parere di sintesi</h4>${descHtml(R.parere)}</div>`}
    catch(err){$("#st6").textContent=errMsg(err)}b.disabled=false;b.textContent="Scrivi il parere con Claude"}});

/* ---- riepilogo ---- */
function renderRiep(){if(!R)return;if(!A.length){$("#riep").innerHTML='<p class="status">Nessun adempimento da riepilogare.</p>';return}
  const conf=$("#conf").checked,Rr=A.filter(a=>!a.nr).map(a=>{const r=calc(a);return {a,r:a.val?r:{...r,sel:null,selIn:null,m1:null,m2:null,m3:null,m4:null,m5:null}}}),per=gruppi(Rr,x=>x.a);
  const sintesi=per.map(({t,v:xs})=>{const vals=xs.map(x=>x.r.sel).filter(v=>v!=null),mx=vals.length?Math.max(...vals):null,cnt=[0,1,2,3].map(i=>vals.filter(v=>v===i).length);
    return `<tr><td>${esc(t)}</td><td>${lv(mx)}</td>${cnt.map(c=>`<td class="num">${c}</td>`).join("")}<td>${mx>=3?"Piano di mitigazione + segnalazione al CdA":mx===2?"Piano di mitigazione obbligatorio":"—"}</td></tr>`}).join("");
  const head=conf?METODI.map(m=>`<th>${m[1].split(" · ")[0]}</th>`).join(""):`<th>Residuo</th>`;
  const det=Rr.map(({a,r})=>`<tr><td>${esc(raggruppato(a)?macroDi(a):att(a.norma).tit.slice(0,60))}</td><td class="mono">${raggruppato(a)?"vari":esc(a.art)+(a.comma?"."+esc(a.comma):"")}</td><td>${esc(a.titolo)}${a.val?"":' <span class="chip">da valutare</span>'}</td><td>${lv(r.selIn)}</td><td class="num">${Math.round(r.E*100)}%</td>${conf?["m1","m2","m3","m4","m5"].map(k=>`<td>${lv(r[k])}</td>`).join(""):`<td>${lv(r.sel)}</td>`}</tr>`).join("");
  const nNr=A.filter(a=>a.nr).length;$("#riep").innerHTML=(nNr?`<p class="small">${nNr} ${nNr===1?"adempimento segnato non rilevante":"adempimenti segnati non rilevanti"}: esclusi dal riepilogo.</p>`:"")+`<h3 class="groupt">Per macroargomento / norma</h3><div class="tw"><table><tr><th>Macroargomento / norma</th><th>Livello</th><th class="num">B</th><th class="num">MB</th><th class="num">MA</th><th class="num">A</th><th>Azione richiesta</th></tr>${sintesi}</table></div>
  <h3 class="groupt">Adempimenti</h3><div class="tw" style="max-height:60vh"><table><tr><th>Norma</th><th>Art.</th><th>Adempimento</th><th>Inerente</th><th class="num">Presidi</th>${head}</tr>${det}</table></div>`;
  $("#riep").insertAdjacentHTML("afterbegin",reportHtml());
  $("#st6").textContent=`Metodologia: ${METODI.find(m=>m[0]===R.metodo)[1]} · livello: ${LIVELLI.find(l=>l[0]===R.livello)[1]}.`}
$("#conf").addEventListener("change",renderRiep);
$("#bCsv").onclick=()=>{const q=s=>'"'+String(s??"").replace(/"/g,'""')+'"';
  const csv=["Norma;Articolo;Adempimento;Natura;Sanzione;Inerente;Efficacia presidi;Met1;Met2;Met3;Met4;Met5"].concat(A.filter(a=>!a.nr).map(a=>{const r=calc(a);return [raggruppato(a)?macroDi(a):att(a.norma).tit,raggruppato(a)?"vari":a.art+(a.comma?"."+a.comma:""),a.titolo,a.natura,a.sanz_txt||"",LIV[r.inLv],Math.round(r.E*100)+"%",...["m1","m2","m3","m4","m5"].map(k=>r[k]==null?"":LIV[r[k]])].map(q).join(";")})).join("\n");
  copia(csv,$("#st6"))};
$("#bConcludi").onclick=async()=>{R.stato=R.stato==="concluso"?"in_corso":"concluso";await persist(true);$("#bConcludi").textContent=R.stato==="concluso"?"Riapri il risk assessment":"Concludi il risk assessment";$("#st6").textContent=R.stato==="concluso"?"Spostato tra i passati.":"Riportato tra quelli in corso."};

$("#dlUff").innerHTML=UFFICI.map(u=>`<option value="${esc(u)}">`).join("");
window.__raScad=()=>{try{daScadenza()}catch(e){console.warn(e)}};
init();

}
let RA_HOST=null;
function raTema(){ if(!RA_HOST) return; const t=document.documentElement.getAttribute("data-theme"); if(t) RA_HOST.setAttribute("data-theme",t); else RA_HOST.removeAttribute("data-theme"); }
function renderRA(){
  pageNav("ra");
  const app=$("#app"), deep=/^#ra-(norma|ambito|k)-/.test(location.hash);
  if(RA_HOST && app.contains(RA_HOST)){ if(deep) window.__raScad?.(); return; }
  app.innerHTML=`<div class="wrap rawrap"></div><div id="raslot"></div>`;
  if(RA_HOST){ $("#raslot").appendChild(RA_HOST); if(deep) window.__raScad?.(); return; }
  RA_HOST=document.createElement("div"); RA_HOST.id="rahost";
  const sh=RA_HOST.attachShadow({mode:"open"});
  sh.innerHTML=`<style>${RA_CSS}
</style><div class="rabody">${RA_BODY}</div>`;
  raTema(); try{ new MutationObserver(raTema).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]}); }catch(e){}
  $("#raslot").appendChild(RA_HOST);
  try{ raAvvia(sh); }catch(e){ console.error("risk assessment",e); sh.querySelector(".rabody").insertAdjacentHTML("afterbegin",`<p style="color:#b00">Il risk assessment non si è avviato: ${esc(String(e.message||e))}</p>`); }
}
if(S.view==="ra") render();
