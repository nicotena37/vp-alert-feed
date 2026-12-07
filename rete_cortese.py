"""Richieste HTTP «cortesi» per gli scraper della biblioteca (stesse regole di leggi_feed.py).

- rispetta il robots.txt di ogni host (letto una volta e tenuto in memoria);
- aspetta almeno PAUSA secondi tra due richieste allo stesso host (robots.txt compreso);
- si presenta sempre con lo stesso User-Agent chiaro (AGENTE), come leggi_feed.py, senza fingersi un browser.

Dipende solo da requests (installato nei workflow della biblioteca), non da bs4/lxml.
Uso: import rete_cortese as rc;  r = rc.get(url, headers={...}, timeout=60);  r = rc.post(url, json=..., timeout=60)
Se il robots.txt vieta l'indirizzo, get/post sollevano PermissionError (gli scraper lo registrano come errore e vanno avanti).
"""
from __future__ import annotations

import threading
import time
import urllib.robotparser
from urllib.parse import urlparse

import requests

AGENTE = "Mozilla/5.0 (compatible; VP-Alert-Feed/1.0; biblioteca normativa per monitoraggio di compliance)"
UA = {"User-Agent": AGENTE}
PAUSA = 3.0                     # secondi minimi tra due richieste allo stesso host

_ultima: dict[str, float] = {}
_robots: dict[str, urllib.robotparser.RobotFileParser] = {}
_lock = threading.Lock()


def _attendi(host: str) -> None:
    with _lock:
        attesa = _ultima.get(host, 0) + PAUSA - time.time()
    if attesa > 0:
        time.sleep(attesa)


def _segna(host: str) -> None:
    with _lock:
        _ultima[host] = time.time()


def consentito(url: str) -> bool:
    """True se il robots.txt dell'host permette di leggere l'indirizzo con il nostro User-Agent.
    robots.txt assente o 4xx = nessun divieto (RFC 9309); host non raggiungibile o 5xx = non si legge (non si memorizza: si riprova)."""
    p = urlparse(url)
    base = f"{p.scheme}://{p.netloc}"
    if base not in _robots:
        _attendi(p.netloc)
        try:
            r = requests.get(base + "/robots.txt", headers=UA, timeout=30)
        except requests.RequestException:
            return False
        finally:
            _segna(p.netloc)
        if r.status_code >= 500:
            return False
        rp = urllib.robotparser.RobotFileParser()
        rp.parse(r.text.splitlines() if r.status_code == 200 else [])
        _robots[base] = rp
    return _robots[base].can_fetch(AGENTE, url)


def richiesta(metodo: str, url: str, **kw) -> requests.Response:
    if not consentito(url):
        raise PermissionError(f"vietato dal robots.txt (o robots.txt non raggiungibile): {urlparse(url).netloc}")
    kw["headers"] = {**(kw.get("headers") or {}), **UA}     # User-Agent unico per tutti gli scraper
    host = urlparse(url).netloc
    _attendi(host)
    try:
        return requests.request(metodo, url, **kw)
    finally:
        _segna(host)


def get(url: str, **kw) -> requests.Response:
    return richiesta("GET", url, **kw)


def post(url: str, **kw) -> requests.Response:
    return richiesta("POST", url, **kw)
