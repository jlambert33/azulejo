"""configurator/test.py — the projects of the configuration page compile.

    python3 configurator/test.py site/configure

For a few sets of choices, the zip the reader downloads, made with node by config.js and zip.js as the page does in the
browser (the starting zip of make.py, only the chosen figures or all of them, plus config.tex, main.tex, html/site.json
and uploaded images); then latexmk. Fails if the zip is broken or has a name twice, if a value that should have been
refused reaches config.tex, or if a PDF does not compile or has errors.
"""
import json
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

AQUI = Path(__file__).resolve().parent
CASOS = [
    {"language": "pt", "booktype": "lectures", "style": "classic", "title": "Cálculo & Análise: α ≤ β em ℝ 😀", "supertitle": "Notas de aula", "subtitle": "Um curso", "affiliation": "Dep. de Matemática -- UFF",
     "authors": ["Ana Beatriz Ferreira da Silva", "Bruno Costa", "Carla Souza"], "palette": "wine", "coverstyle": "footer",
     "coverpattern": "penrose", "coverfigure": "torus", "chapterpattern": "penrose", "chapterendfigure": "cover", "paper": "a5", "abnt": True},
    {"language": "en", "booktype": "book", "style": "plain", "title": "A Plain Book", "affiliation": "Some Press", "authors": ["Your Name"], "palette": "graphite-one",
     "coverpattern": "none", "coverfigure": "none", "chapterpattern": "none", "chapterendfigure": "none", "paper": "a4", "print": True,
     "parts": False},
    {"language": "en", "booktype": "lectures", "style": "classic", "title": "Custom colors", "authors": ["A"], "palette": "custom",
     "maincolor": "#1b4332", "accentcolor": "#b45309", "coverpattern": "band", "coverfigure": "zeta", "figureposition": "above",
     "chapterpattern": "band", "chapterendfigure": "none", "version": "text", "versiontext": "2nd edition, 2027", "output": "site",
     "all": True},
]
# a tampered shared link: none of this may reach config.tex unescaped
MAU = {"partstyle": "mixed-list}\\immediate\\write18{touch PWNED}\\def\\zz{", "palette": "x}\\typeout{I}%", "coverfigure": "../../index",
       "maincolor": "#12}x", "logo": "a}b", "title": "ok"}
# images uploaded by the reader, as the page adds them (a name equal to one the page writes, and a duplicate)
PNG = bytes.fromhex("89504e470d0a1a0a0000000d4948445200000001000000010806000000"
                    "1f15c4890000000d49444154789c636060f80f0000010401005c7d1c2d0000000049454e44ae426082")

JS = r"""
const a = require(process.argv[1]), z = require(process.argv[2]), fs = require("fs");
const c = JSON.parse(process.argv[3]), base = new Uint8Array(fs.readFileSync(process.argv[4])), png = new Uint8Array(Buffer.from(process.argv[5], "hex"));
const taken = new Set(), extra = [{ name: "config.tex", data: a.config(c) }, { name: "main.tex", data: a.main(c) }, { name: "html/site.json", data: a.site(c) },
  { name: "Images/logo.png", data: png }];
const reserved = p => ["logo", "icon", "cover-figure", "README"].includes(p.replace(/^Images\//, "").replace(/\.[a-z0-9]+$/, "")) || taken.has(p);
for (const n of ["logo.png", "a b.png", "a-b.png", "Gráfico 1.PNG"]) { const p = z.uniqueName("Images/", z.cleanName(n), reserved); taken.add(p); extra.push({ name: p, data: png }); }
extra.push({ name: "Images/a-b.png", data: png });   // the same name again: the zip keeps one
if (z.kind(new Uint8Array(0), "x.png") || z.kind(new TextEncoder().encode("not an image"), "x.png")) throw new Error("kind() accepted a fake image");
const keep = c.all ? null : z.leanKeep(c.coverfigure, [c.coverpattern, c.chapterpattern]);
fs.writeFileSync(process.argv[6], Buffer.concat(z.zipWith(base, extra, keep).map(x => Buffer.from(x))));
"""


def main():
    pasta = Path(sys.argv[1] if len(sys.argv) > 1 else "site/configure")
    falhas = 0
    js = "const a=require(%s);process.stdout.write(a.config(%s)+a.site({icon:'file',iconfile:'../x',icontext:'a&'}))" % (json.dumps(str(AQUI / "config.js")), json.dumps(MAU))
    cfg = subprocess.run(["node", "-e", js], check=True, capture_output=True, text=True).stdout
    vaza = [x for x in ("write18", "typeout", "../", "12}x", "a}b") if x in cfg]
    falhas += bool(vaza)
    print(f"tampered link: {'ok' if not vaza else 'FAILED ' + str(vaza)}")
    for i, c in enumerate(CASOS, 1):
        with tempfile.TemporaryDirectory() as d:
            d = Path(d)
            arq = d / "book.zip"
            subprocess.run(["node", "-e", JS, str(AQUI / "config.js"), str(AQUI / "zip.js"), json.dumps(c),
                            str(pasta / f"azulejo-start-{c['language']}.zip"), PNG.hex(), str(arq)], check=True, capture_output=True, text=True)
            zf = zipfile.ZipFile(arq)
            nomes = zf.namelist()
            repetidos = sorted({n for n in nomes if nomes.count(n) > 1})
            if zf.testzip() is not None or repetidos or "Images/Grafico-1.png" not in nomes or "Images/logo-2.png" not in nomes:
                falhas += 1
                print(f"case {i}: broken zip, names twice {repetidos}, images {[n for n in nomes if n.startswith('Images/')]}")
                continue
            zf.extractall(d / "p")
            d = d / "p"
            json.loads((d / "html" / "site.json").read_text(encoding="utf-8"))
            assert (Path(d) / "latexmkrc").exists(), "latexmkrc missing from the zip"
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
