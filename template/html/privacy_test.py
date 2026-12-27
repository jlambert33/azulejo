#!/usr/bin/env python3
"""Automatic privacy page: checks, without building the website, that it tells only what the book uses.

    python3 template/html/privacy_test.py
"""
import json
import os
import re
import sys
import tempfile
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
import build  # noqa: E402

BASE = r"\renewcommand{\booktitle}{Sets \& Maps}\renewcommand{\bookauthor}{Ana Silva}"
DADOS = r"\privacycontact{ana@example.com}\suggestionsperiod{until corrected, at most 1 year}"
FORM = {"correction_form": {"url": "https://docs.google.com/forms/d/e/X/formResponse", "fields": {}}}
SYNC = {"google_client_id": "x.apps.googleusercontent.com"}
TUDO = ('<div data-ggb="a"></div><div data-video="yt:a"></div><div data-video="vimeo:1"></div>'
        '<a href="https://colab.research.google.com/x">')
MARCAS = {"sync": "drive.appdata", "form": "<h2>Su", "geogebra": "<b>GeoGebra</b>", "youtube": "youtube-nocookie",
          "vimeo": "<b>Vimeo</b>", "colab": "<b>Google Colab</b>"}
# (name, language, config.tex, site.json, pages, blocks expected, warnings expected)
CASOS = [
    ("template as it comes", "en", "", {}, "", set(), 0),
    ("everything", "en", DADOS, {**FORM, **SYNC}, TUDO, set(MARCAS), 0),
    ("everything, Portuguese", "pt", DADOS, {**FORM, **SYNC}, TUDO, set(MARCAS), 0),
    ("form without contact and period", "pt", "", FORM, "", {"form"}, 2),
    ("only sync and GeoGebra", "en", "", SYNC, '<div data-ggb="a">', {"sync", "geogebra"}, 0),
]


def main():
    falhas = 0

    def confere(ok, texto):
        nonlocal falhas
        if not ok:
            print("FAIL  " + texto)
            falhas += 1

    for nome, lingua, config, site, paginas, esperado, n_avisos in CASOS:
        with tempfile.TemporaryDirectory() as d:
            raiz = Path(d)
            (raiz / "html").mkdir()
            (raiz / "config.tex").write_text(f"\\doclanguage{{{lingua}}}\n{BASE}\n{config}\n", encoding="utf-8")
            build.ROOT, build.PROPRIO = raiz, raiz / "html"

            def le(dados):
                (raiz / "html" / "site.json").write_text(json.dumps(dados), encoding="utf-8")
                for f in (build.ler_config, build.ler_site):
                    getattr(f, "cache_clear", lambda: None)()
                return build.ler_site()["privacy_page"]

            pagina = le(site)
            confere(pagina == {"en": "privacy.html", "pt": "privacidade.html"}[lingua], f"{nome}: page {pagina}")
            for github in (False, True):
                os.environ["GITHUB_ACTIONS"] = "true" if github else ""
                t, avisos = build.texto_privacidade(paginas)
                confere(("GitHub Pages" in t) == github, f"{nome}: host")
                tem = {k for k, m in MARCAS.items() if m in t}
                confere(tem == esperado, f"{nome}: blocks {sorted(tem)}, expected {sorted(esperado)}")
                confere(len(avisos) == n_avisos, f"{nome}: warnings {avisos}")
                confere(not re.search(r"<!--|-->|\{\w+\}|\\", t), f"{nome}: a mark or a placeholder was left in the text")
                confere("Sets &amp; Maps" in t and "Ana Silva" in t, f"{nome}: title or author missing")
                confere(("mailto:ana@example.com" in t) == bool(config), f"{nome}: contact")
                confere(("at most 1 year" in t) == bool(config), f"{nome}: period")
                for e in ("p", "ul", "li", "b", "h2", "a", "code"):
                    confere(len(re.findall(rf"<{e}[ >]", t)) == t.count(f"</{e}>"), f"{nome}: <{e}> not balanced")
            confere(le({**site, "privacy_page": False}) == "", f"{nome}: false must turn the page off")
            (raiz / "html" / "privacy.html").write_text("<body></body>", encoding="utf-8")
            confere(le(site) == "privacy.html", f"{nome}: the author's html/privacy.html must win")
    print(f"privacy page; {falhas} failure(s).")
    sys.exit(1 if falhas else 0)


if __name__ == "__main__":
    main()
