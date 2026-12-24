#!/usr/bin/env python3
"""Website figures: checks, without compiling, that the build finds the figures of a chapter.

    python3 template/html/figures_test.py

- every tikzpicture, and every environment and command listed in \\figureenvironments / \\figurecommands
  (three environments, one with digits in its name), becomes \\htmlfig{figNNN} on the website;
- a chapter in the root of the book (cap_x.tex, not in chapters/) keeps its numbered figures in the figures document.
"""
import sys
import tempfile
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
import build  # noqa: E402

CONFIG = r"""\functions{f}
\figureenvironments{signtbl, venndiagram2sets, intervaloper}
\figurecommands{\realline, \polylongdiv}
"""

CAPITULO = r"""Text.
\begin{tikzpicture}\draw (0,0) -- (1,1);\end{tikzpicture}
\begin{signtbl}{x}\line{a}\end{signtbl}
\begin{venndiagram2sets}[labelA=A]\fillA\end{venndiagram2sets}
\begin{intervaloper}{0}{1}\end{intervaloper}
A line \realline[a]{$\mathbb{R}$} and a division \polylongdiv
  {x^2+1}{x-1}.
\begin{verbatim}
\begin{tikzpicture} an example, not a figure \end{tikzpicture}
\end{verbatim}
"""


def main():
    falhas = 0
    with tempfile.TemporaryDirectory() as d:
        raiz = Path(d)
        (raiz / "config.tex").write_text(CONFIG, encoding="utf-8")
        (raiz / "cap_x.tex").write_text(CAPITULO, encoding="utf-8")
        (raiz / "macros.tex").write_text("", encoding="utf-8")
        build.ROOT = raiz
        build.ler_config.cache_clear()
        envs, cmds = build.figuras_autor()
        if envs != ["signtbl", "venndiagram2sets", "intervaloper"] or cmds != ["realline", "polylongdiv"]:
            print(f"FAIL  config read as {envs} {cmds}"); falhas += 1
        contador = [0]
        figs, web = build.process_chapter("cap_x", contador)
        if contador[0] != 6:
            print(f"FAIL  {contador[0]} figures found, 6 expected (1 tikzpicture, 3 environments, 2 commands)"); falhas += 1
        if web.count("\\htmlfig{") != 6 or "signtbl" in web or "realline" in web or "polylongdiv" in web:
            print(f"FAIL  the website text still has figure code: {web!r}"); falhas += 1
        if "{x^2+1}{x-1}" in web:
            print("FAIL  the arguments of \\polylongdiv on the next line were left in the text"); falhas += 1
        if "an example, not a figure" not in web:
            print("FAIL  a tikzpicture inside verbatim was taken as a figure"); falhas += 1
        if figs.count("\\tikzsetnextfilename{") != 1 or figs.count("\\tikzexternaldisable") != 5:
            print("FAIL  in the figures document: one named tikzpicture and five figures with externalization off expected"); falhas += 1
        # the figures document: the chapter in the root, written with its figures numbered, is not copied over
        destino = raiz / "build" / "figs"
        destino.mkdir(parents=True)
        (destino / "cap_x.tex").write_text(figs, encoding="utf-8")
        build.copiar_raiz(destino, {"cap_x"})
        if "\\tikzsetnextfilename{" not in (destino / "cap_x.tex").read_text(encoding="utf-8"):
            print("FAIL  the chapter in the root was overwritten by its original in the figures document"); falhas += 1
        if not (destino / "config.tex").is_file():
            print("FAIL  config.tex was not copied into the figures document"); falhas += 1
    print(f"figure detection; {falhas} failure(s).")
    sys.exit(1 if falhas else 0)


if __name__ == "__main__":
    main()
