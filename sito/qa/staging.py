#!/usr/bin/env python3
"""Crea la pagina dell'artifact di PROVA a partire da sito/index.html.
Uso: python3 -I sito/qa/staging.py <file_uscita.html>
Aggiunge una fascia fissa «AMBIENTE DI PROVA» e window.VP_AMBIENTE='prova'. Il resto è identico al sito."""
import sys, os
qui = os.path.dirname(os.path.abspath(__file__))
s = open(os.path.join(qui, '..', 'index.html'), encoding='utf-8').read()
fascia = ('<div id="vp-prova" role="note" style="position:fixed;left:0;right:0;bottom:0;z-index:99999;'
          'background:#ffd400;color:#000;font:600 12px/1.2 system-ui,sans-serif;text-align:center;'
          'padding:5px 16px calc(5px + env(safe-area-inset-bottom,0px));pointer-events:none">'
          'AMBIENTE DI PROVA · database separato dal sito vero · le modifiche qui non arrivano ai clienti</div>\n'
          '<script>window.VP_AMBIENTE="prova";</script>\n')
assert '<script src="app.js"></script>' in s
s = s.replace('<title>Compliance dyAInamic</title>', '<title>Compliance dyAInamic prova</title>', 1)
s = s.replace('<script src="app.js"></script>', fascia + '<script src="app.js"></script>', 1)
open(sys.argv[1], 'w', encoding='utf-8').write(s)
print('scritto', sys.argv[1])
