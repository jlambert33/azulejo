"""configurator/test.py — the projects of the configuration page compile.

    python3 configurator/test.py site/configure

For a few sets of choices: the starting zip made by make.py, plus config.tex, main.tex and html/site.json written by
config.js (with node, as the page does in the browser); then latexmk. Fails if a PDF does not compile or has errors.
"""
import json
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

AQUI = Path(__file__).resolve().parent
CASOS = [
    {"language": "pt", "booktype": "lectures", "style": "classic", "title": "Cálculo & Análise", "supertitle": "Notas de aula", "subtitle": "Um curso", "affiliation": "Dep. de Matemática -- UFF",
     "authors": ["Ana Beatriz Ferreira da Silva", "Bruno Costa", "Carla Souza"], "palette": "wine", "coverstyle": "footer",
     "coverpattern": "penrose", "coverfigure": "torus", "chapterpattern": "penrose", "chapterendfigure": "cover", "paper": "a5", "abnt": True},
    {"language": "en", "booktype": "book", "style": "plain", "title": "A Plain Book", "affiliation": "Some Press", "authors": ["Your Name"], "palette": "graphite-one",
     "coverpattern": "none", "coverfigure": "none", "chapterpattern": "none", "chapterendfigure": "none", "paper": "a4", "print": True,
     "parts": False},
    {"language": "en", "booktype": "lectures", "style": "classic", "title": "Custom colors", "authors": ["A"], "palette": "custom",
     "maincolor": "#1b4332", "accentcolor": "#b45309", "coverpattern": "band", "coverfigure": "zeta", "figureposition": "above",
     "chapterpattern": "band", "chapterendfigure": "none", "version": "text", "versiontext": "2nd edition, 2027", "output": "site"},
]


def main():
    pasta = Path(sys.argv[1] if len(sys.argv) > 1 else "site/configure")
    falhas = 0
    for i, c in enumerate(CASOS, 1):
        with tempfile.TemporaryDirectory() as d:
            d = Path(d)
            zipfile.ZipFile(pasta / f"azulejo-start-{c['language']}.zip").extractall(d)
            js = ("const a=require(%s);const c=%s;process.stdout.write(JSON.stringify({config:a.config(c),main:a.main(c),site:a.site(c)}))"
                  % (json.dumps(str(AQUI / "config.js")), json.dumps(c)))
            out = json.loads(subprocess.run(["node", "-e", js], check=True, capture_output=True, text=True).stdout)
            (d / "config.tex").write_text(out["config"], encoding="utf-8")
            (d / "main.tex").write_text(out["main"], encoding="utf-8")
            (d / "html").mkdir(exist_ok=True)
            (d / "html" / "site.json").write_text(out["site"], encoding="utf-8")
            json.loads(out["site"])
            subprocess.run(["latexmk", "-pdf", "-shell-escape", "-interaction=nonstopmode", "main.tex"], cwd=d, capture_output=True, timeout=1200)
            log = (d / "main.log").read_text(errors="ignore") if (d / "main.log").exists() else ""
            erros = [l for l in log.splitlines() if l.startswith("!")]
            ok = (d / "main.pdf").exists() and not erros
            falhas += not ok
            print(f"case {i} ({c['language']}, {c['style']}, {c['palette']}): {'ok' if ok else 'FAILED'} {erros[:3]}")
    print(f"{len(CASOS)} projects; {falhas} failure(s).")
    sys.exit(1 if falhas else 0)


if __name__ == "__main__":
    main()
