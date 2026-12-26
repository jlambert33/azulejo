"""configurator/make.py — builds the configuration page of the Azulejo site.

    python3 configurator/make.py site/configure

Run from the root of the template's repository, after template/html/build.py (it reuses its figures).
Writes index.html (with the palettes, the tile patterns and the list of figures), figs/<name>.svg, and the
starting projects azulejo-start-en.zip and azulejo-start-pt.zip: the template and a short book, without
config.tex, main.tex and html/site.json, which the page writes from the reader's choices (config.js).
"""
import json
import re
import shutil
import sys
import zipfile
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(RAIZ / "template" / "html"))
import build  # noqa: E402

FIGURAS = ["hyperbolic", "torus", "moebius", "koch", "petersen", "fourier", "binomial", "lorenz", "cayley", "riemann", "saddle",
           "pythagoras", "cone", "sierpinski", "commutative", "predatorprey", "bst", "lissajous", "spacetime", "hilbert", "ulam",
           "trefoil", "pappus", "voronoi", "zsquared", "zeta", "skewlines", "golden"]
LADRILHOS = ["triangles", "hat", "penrose", "hexagons", "girih", "truchet", "cubes", "cairo", "portuguese", "copacabana"]


def versao():
    m = re.search(r"^## (\d+\.\d+\.\d+)", (RAIZ / "CHANGELOG.md").read_text(encoding="utf-8"), re.M)
    return m.group(1) if m else ""


def workflow():
    """The site workflow of the example, without the steps that test the template itself."""
    s = (RAIZ / ".github" / "workflows" / "html.yml").read_text(encoding="utf-8")
    # the steps from "Math with meaning" to the smoke test test the template (and build this page): not for a book
    return re.sub(r"      - name: Math with meaning.*?(?=      - name: Smoke test)", "", s, flags=re.S)


def projeto(lang, destino):
    pular = re.compile(r"(__pycache__|\.pyc$)")
    with zipfile.ZipFile(destino, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for f in sorted((RAIZ / "template").rglob("*")):
            if f.is_file() and not pular.search(str(f)):
                z.write(f, f.relative_to(RAIZ).as_posix())
        for pasta in (AQUI / "starter" / lang,):
            for f in sorted(pasta.rglob("*")):
                if f.is_file():
                    z.write(f, f.relative_to(pasta).as_posix())
        z.write(RAIZ / "biblio.bib", "biblio.bib")
        z.write(RAIZ / "latexmkrc", "latexmkrc")   # latexmk settings (Overleaf reads it too)
        z.writestr(".gitignore", (RAIZ / ".gitignore").read_text(encoding="utf-8"))
        z.writestr(".github/workflows/html.yml", workflow())


def main():
    dest = Path(sys.argv[1] if len(sys.argv) > 1 else "site/configure")
    dest.mkdir(parents=True, exist_ok=True)
    (dest / "figs").mkdir(exist_ok=True)
    for n in FIGURAS:
        svg = build.hiperbolico_svg() if n == "hyperbolic" else build.tikz_svg(build.MODELO / "figures" / f"{n}.tex")
        (dest / "figs" / f"{n}.svg").write_text(svg, encoding="utf-8")
    dados = {"palettes": {k: list(v) for k, v in build.PALETAS.items()},
             "tiles": {n: build.ladrilho_svg(n) for n in LADRILHOS},
             "figures": FIGURAS, "version": versao()}
    pagina = (AQUI / "page.html").read_text(encoding="utf-8").replace("/*DATA*/null", json.dumps(dados, separators=(",", ":")).replace("</", "<\\/"))
    (dest / "index.html").write_text(pagina, encoding="utf-8")
    for f in ("page.css", "page.js", "config.js", "zip.js"):
        shutil.copy(AQUI / f, dest / f)
    for lang in ("en", "pt"):
        projeto(lang, dest / f"azulejo-start-{lang}.zip")
    tam = sum(f.stat().st_size for f in dest.rglob("*") if f.is_file())
    print(f"configuration page: {dest} ({tam / 1e6:.1f} MB)")


if __name__ == "__main__":
    main()
