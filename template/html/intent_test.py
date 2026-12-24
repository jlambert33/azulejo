#!/usr/bin/env python3
"""Math with meaning: checks that \\abs, \\cross, \\dotprod, \\boundary, \\restrict, \\optional and \\functions reach the
website as MathML "intent" and that "Copy LaTeX" gives back the macros as written.

    python3 template/html/intent_test.py

With MATHCAT_FALA set to a program that reads one MathML per line and prints its speech (argument 1: language,
argument 2: MathCAT's Rules folder in MATHCAT_RULES), it also checks what a screen reader says, in pt and en.
"""
import html
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
import build  # noqa: E402

# (LaTeX, intent expected in the MathML, "Copy LaTeX" expected, speech pt, speech en)
CASOS = [
    (r"\abs{K}", "absolute-value($a)", r"\abs{K}", "valor absoluto de", "absolute value of"),
    (r"\abs{K+1}\le\abs{x}", "absolute-value($a)", r"\abs{K+1}\leq\abs{x}", "valor absoluto de", "absolute value of"),
    (r"\sigma_u\cross\sigma_v", "cross-product", r"\sigma_{u}\cross\sigma_{v}", "produto vetorial", "cross product"),
    (r"v\dotprod w", "dot-product", r"v\dotprod w", "produto escalar", "dot product"),
    (r"\boundary R", "_boundary-of", r"\boundary R", "bordo de", "boundary of"),
    (r"\restrict{\sigma}{U}", "_restricted-to:infix($f,$u)", r"\restrict{\sigma}{U}", "restrita a", "restricted to"),
    (r"\restrict{f\circ g}{U}", "_restricted-to:infix($f,$u)", r"\restrict{f\circ g}{U}", "restrita a", "restricted to"),
    (r"\int_{\boundary R}\abs{H}\,ds", "absolute-value($a)", r"\int_{\boundary R}\abs{H}\,ds", "bordo de", "boundary of"),
    (r"\gamma(t)", None, r"\gamma(t)", "gama de", "gamma of"),
    (r"a(b+c)", None, r"a(b+c)", "vezes", "times"),
]
TERMOS = {"pt": {"termspokenboundary": "bordo de", "termspokenrestricted": "restrita a", "termspokenoptional": "opcional"},
          "en": {"termspokenboundary": "boundary of", "termspokenrestricted": "restricted to", "termspokenoptional": "optional"}}


def main():
    pre = (AQUI / "preamble.tex").read_text(encoding="utf-8")
    pre = re.sub(r"\\input\{macros\}", r"\\newcommand*\\abs[1]{\\left|#1\\right|}", pre)   # an \abs of the author's, as in the example
    pre += "\\lxDeclare[role=FUNCTION]{$\\gamma$}\n"
    corpo = "\n\n".join(f"${c[0]}$" for c in CASOS)
    falhas = 0
    with tempfile.TemporaryDirectory() as d:
        (Path(d) / "t.tex").write_text(pre + "\\begin{document}\n" + corpo + "\n\\end{document}\n", encoding="utf-8")
        r = subprocess.run(["latexmlc", "--quiet", "--format=html5", "--nodefaultresources", "--dest=t.html", "t.tex"],
                           cwd=d, capture_output=True, text=True)
        if not (Path(d) / "t.html").exists():
            print(r.stderr[-2000:]); sys.exit("ERROR: LaTeXML did not produce the test page")
        bruto = (Path(d) / "t.html").read_text(encoding="utf-8")
    saidas = {}
    for lang in ("pt", "en"):
        h = build.intencao(bruto, TERMOS[lang])
        saidas[lang] = re.findall(r"<math\b.*?</math>", h, flags=re.S)
    if len(saidas["en"]) != len(CASOS):
        sys.exit(f"ERROR: {len(saidas['en'])} formulas in the test page, {len(CASOS)} expected")
    for (tex, intent, alt, _, _), m in zip(CASOS, saidas["en"]):
        a = html.unescape(re.search(r'alttext="([^"]*)"', m).group(1))
        if intent and f'intent="{intent}"' not in m:
            print(f"FAIL  {tex}: no intent=\"{intent}\""); falhas += 1
        if "azi-" in m:
            print(f"FAIL  {tex}: an azi-* mark was left in the page"); falhas += 1
        if a != alt:
            print(f"FAIL  {tex}: Copy LaTeX gives {a!r}, expected {alt!r}"); falhas += 1
    fala, regras = os.environ.get("MATHCAT_FALA"), os.environ.get("MATHCAT_RULES", "")
    if fala:
        for lang, col in (("pt", 3), ("en", 4)):
            linhas = "\n".join(re.sub(r"\s+", " ", m) for m in saidas[lang]) + "\n"
            ditas = subprocess.run([fala, lang, regras], input=linhas, capture_output=True, text=True).stdout.splitlines()
            for c, dita in zip(CASOS, ditas):
                if c[col] not in dita:
                    print(f"FAIL  [{lang}] {c[0]}: heard {dita!r}, expected {c[col]!r} in it"); falhas += 1
    print(f"{len(CASOS)} formulas{' (with speech in pt and en)' if fala else ''}; {falhas} failure(s).")
    sys.exit(1 if falhas else 0)


if __name__ == "__main__":
    main()
