# Instructions for AI assistants

This repository is a book written with **Azulejo**, a LaTeX template that builds a PDF and a website
from the same sources. Read `README.md` for the full picture; this file lists what is easy to get wrong.

## Where to edit

| Edit | For |
|---|---|
| `chapters/*.tex`, `main.tex` | the text and the order of parts and chapters |
| `config.tex` | title, author, language, colors, cover, patterns, kind of book |
| `macros.tex` | macros used in formulas (the website reads this file too) |
| `preamble.tex` | extra packages (check that the website still builds) |
| `front_matter.tex`, `back_matter.tex` | cover, preface, contents; bibliography |
| `html/site.json` | website options |

**Never edit `template/`** (unless you are working on the template itself; see the last section). It is replaced whenever the template is updated, and the change is lost. If
the template itself needs a change, say so and suggest an issue or pull request at
https://github.com/jlambert33/azulejo instead.

Do not edit or commit generated files: `site/`, `build/`, `main.pdf`, `*.aux`, `*.log` and the like.

## Use the template's commands

Prefer these to plain LaTeX equivalents; they look right in the PDF and work on the website.

    definition, theorem, proposition, lemma, corollary, proof, example, remark, notation, tool
    exercise with hint (one or more) and answer inside it
    supplementaryexercises        % exercises at the end of a part, numbered I.1, I.2...
    \partintro{text}              % before \part, in main.tex: short text on the part page (optional)
    \backchapter{Title}           % unnumbered chapter (references, notation...), not \chapter*
    \defsymbol{\kappa}{curvature} % entry of the list of symbols; \printsymbols prints the list
    \video{url}{title}  \geogebra{url}{title}  \link{url}{title}   (url starts with https://; write # and % in it as \# and \%)
    \nosummary           (website: no "Lecture summary" at the end of this lecture)
    \index{term}                  % remissive index, also searched on the website
    \begin{remark}[warning]       % themes: question, warning, tip, history, application
    \begin{exercises}[2]          % short exercises in 2 columns
    \num{3.14}  \qty{9.8}{m/s^2}  % decimals (a comma in Portuguese); \source{...} under a figure
    \alttext{what the figure shows}  % next to a figure without a caption: read by screen readers on the website
    \abs{K} \card{A} \gen{a,b} \inner{u}{v} \cross \dotprod \boundary R \restrict{f}{U} \iso \dirsum \quot{G}{H} \optional
                                  % math with meaning (same look; spoken right); table in chapters/reference.tex
    \newcommand{\acts}{\mathmeaning{acts on}{\curvearrowright}}   % a symbol of your own, read as these words
    \functions{\gamma, f}   % in config.tex: symbols read as functions ("gamma of t")
    class options in main.tex: twoside (print), draft (fast PDF), watermark, abnt, bleed

Every option of `config.tex` and `html/site.json`, with examples, is in the appendix
"Reference: every option" of the example book (`chapters/reference.tex`). Read it before inventing a
new command or option.

### Math that is spoken wrong

Screen readers guess ambiguous notation. When the book uses one of these, define a macro in
`macros.tex` and use it everywhere:

| Notation | Read as | Say instead |
|---|---|---|
| [X,Y] | interval | Lie bracket of / commutator of |
| (a,b) | pair | open interval / gcd of |
| A \times B | times | cartesian product |
| X \sim N, A \sim B | varies with | distributed as / equivalent to |
| V^* | superscript times | dual |
| A^c | to the power c | complement |
| u \wedge v | and | wedge |

    \newcommand{\cartesian}{\mathmeaning{cartesian product}{\times}}
    \newcommand{\dual}[1]{#1^{\mathmeaning{dual}{*}}}
    \newcommand{\lie}[2]{\mathmeaning{Lie bracket of}{[#1,#2]}}

- Write the words in the language of the book.
- Ask the author what the symbol means; never guess from context.
- Do not add macros for notation the book does not use.
- Letters used as functions go in \functions, not here.
- `\mathmeaning` takes one symbol or one group between delimiters (`[...]`, `(...)`, `\{...\}`,
  `|...|`, `\langle...\rangle`); the build warns about anything else.
- Already read right with no macro: `\pmod`, `\leqslant`/`\geqslant`, `\sin^{-1}` (and cos, tan),
  `\mapsto`, `f\colon A\to B`, `a^+`/`a^-` under `\lim`, `A^{\top}`, `\perp` between two things,
  `\otimes`.

## Things that break the website

- The website is made by LaTeXML. A package that works in the PDF may not be supported there: after
  adding one, build the website and read the warnings.
- Macros used inside formulas must be in `macros.tex`, not in a chapter or in `preamble.tex`.
- TikZ pictures are compiled by real LaTeX into SVG, so they work; plots with `gnuplot` (e.g. `tkz-fct`)
  need `-shell-escape`. An environment or command of yours that draws (a sign table, `\realline{...}`) must be
  listed in `config.tex`, `\figureenvironments{...}` or `\figurecommands{...}`: otherwise the website
  shows its code in red.
- Packages of `preamble.tex` that LaTeXML knows (`gensymb`, `colortbl`, `subfigure`, `comment`...) are
  loaded on the website too; the others are PDF only.
- Images go in `Images/`, with names of letters, digits, `-`, `_` (not `f(x)=2`); the build warns otherwise.
- Colors used in formulas (`\colorbox`, `\textcolor`) are defined in `macros.tex`, both the background
  and the color of the text on it: in the dark theme the text is light, and a light box without its own
  text color becomes unreadable. Do not set the template's colors in the website's CSS.
- Do not use absolute positioning, `\vspace` tricks or manual page breaks to fix the PDF layout:
  the website ignores them.

## Building and checking

    latexmk -pdf -shell-escape main.tex                # the PDF
    python3 template/html/build.py --pdf main.pdf      # the website, in site/ (takes minutes)
    python3 template/html/build.py --only lecture2     # one chapter only, to test quickly (numbers are not the book's)
    python3 template/html/smoke_test.py site           # opens every page in a browser: expect 0 failures
    python3 template/html/intent_test.py               # math with meaning for screen readers: expect 0 failures
    python3 configurator/start/open_book_test.py      # the .zip sent to a new repository is opened safely: expect 0 failures
    python3 template/html/privacy_test.py              # privacy page tells only what the book uses: expect 0 failures
    python3 template/html/figures_test.py              # figures found in a chapter: expect 0 failures

A figure that does not compile does not stop the build: all of them are listed at the end (file, line,
first LaTeX error), the build fails, and the figures that worked are reused next time.
The tests need Python with `playwright` and Chromium. On GitHub, every push to `main` builds and
publishes both versions; a failed build keeps the previous website online.

## Updating the template

Replace the whole `template/` folder with the one from a newer release
(https://github.com/jlambert33/azulejo/releases) and read `CHANGELOG.md`: its first section of each
version lists what may look different in the book. Do not copy single files from a newer template.

## Working on the template itself

If this is the `jlambert33/azulejo` repository and the task is to change the template, then `template/`
is what you edit, and the rest is the example book. Follow `CONTRIBUTING.md`: run the tests listed
there, keep the public names in `config.tex`, `site.json` and the environments working, and add a line
to `CHANGELOG.md`.
