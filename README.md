# Azulejo

**Write in LaTeX; your students get a study app:** notes, highlights, step-by-step hints and offline reading, plus a
matching PDF.

Azulejo is a template by **Jordan Lambert** for lecture notes and books. The PDF and the website come from the same
source, with the same look. First adapted by hand from *The Legrand Orange Book*, then improved and extended
to the web with the help of Claude (Anthropic) — see [how it was made](#licenses-and-credits).

- **PDF:** boxes for definitions, theorems, examples and exercises; cover and lecture openings with tile
  patterns (hat, Penrose, hexagons, girih, Truchet, cubes, Cairo, triangles); part pages in several styles; hints and answers collected
  at the end, with links both ways. **A5 page** by default (good on a tablet, two pages per A4 sheet);
  A4 or letter is one option in `main.tex`.
- **Website:** built from the same `.tex` files with [LaTeXML](https://dlmf.nist.gov/LaTeXML/). Search,
  bookmarks, highlights and notes, reading progress, exercises marked *done* or *question*, hints that open
  one at a time, dark and sepia themes, offline reading, installable as an app. Optional: sync with Google
  Drive and a "suggest a correction" form.
- **Works on Overleaf** for the PDF; the website is built by GitHub Actions, nothing to install.
- **Languages:** English and Portuguese, for the document and for the site interface.

## Start

### The quickest way: the configuration page
On [jordan.mat.br/azulejo/configure](https://www.jordan.mat.br/azulejo/configure/) choose the title, the authors, the
language and a style (classic or plain), and, if you want, colors, cover, logo, images, paper and website options,
with a preview. It gives a `.zip` with a short book ready to write: upload it to Overleaf or put it in a GitHub
repository. "Only my choices" is smaller; "everything" keeps every figure and pattern, to change them later.

### On Overleaf (PDF only)
1. Download this repository as a ZIP (**Code → Download ZIP**). The files come inside one folder
   (`azulejo-main/`); if Overleaf does not accept it, unzip it and zip the files again without the folder.
2. On Overleaf: **New Project → Upload Project**, choose the ZIP.
3. In the project menu set **Compiler: pdfLaTeX**. Compile.

Plots drawn with gnuplot (for example `tkz-fct`) need *shell escape*, which Overleaf enables by default.

### On GitHub (PDF and website)
1. Click **Use this template** (or fork) to create your repository. Its name becomes part of the site
   address and of the PDF's file name.
2. **Settings → Pages → Source: GitHub Actions.**
3. **Actions → Site → Run workflow** (the first run, made when the repository was created, fails because
   Pages was still off). After a few minutes the site address appears in **Settings → Pages**.
4. Edit `config.tex` (title, author, language, colors) and the files in `chapters/`. Every push to `main`
   builds the PDF and the website again.

Only the PDF? Skip step 2. With Pages off, every push compiles only the PDF, with no error: it is offered on the page
of the run (**Actions → the run → Artifacts**). Turning Pages on later is enough to get the website.

**Overleaf and GitHub together.** This needs Overleaf's premium plan (yours, or your university's). Create the repository
first, then on Overleaf: **New Project → Import from GitHub**. An Overleaf project that already exists cannot be linked to
a repository that already exists. Syncing is not automatic: open the GitHub menu on Overleaf and push your changes.

With a free Overleaf account you can still have the website: edit the files directly on GitHub (open a file, click
the pencil, commit), or write on Overleaf and upload the changed files to the repository.

**Website only, no PDF:** put `"pdf": false` in `html/site.json`. The workflow then skips the PDF and the
site does not offer it for download. You still write in LaTeX, in the same files.

### On your computer
You need TeX Live. For the website, also `latexml`, `biber`, `gnuplot` and `poppler-utils`.

    latexmk -pdf -shell-escape main.tex          # the PDF
    python3 template/html/build.py --pdf main.pdf  # the website, in site/index.html

## Files

| File | What it is |
|---|---|
| `main.tex` | the structure: parts and chapters, in order |
| `config.tex` | **your choices:** language, colors, cover, tile patterns, part pages |
| `preamble.tex` | your own packages |
| `macros.tex` | your macros, used by the PDF and the website |
| `front_matter.tex` | cover, copyright page, preface and contents |
| `back_matter.tex` | bibliography |
| `chapters/` | one file per lecture |
| `html/site.json` | website settings that are not in `config.tex` (optional features) |
| `template/` | the template: do not edit, so you can update it later |

## Writing

    \begin{definition}[Name] ... \end{definition}
    \begin{theorem} ... \end{theorem}     % also proposition, lemma, corollary
    \begin{proof} ... \end{proof}
    \begin{example}[Name] ... \end{example}
    \begin{remark} ... \end{remark}       % also notation, tool
    \begin{exercise}
      Statement.
      \begin{hint} First hint. \end{hint}
      \begin{hint} Second hint. \end{hint}
      \begin{answer} The answer. \end{answer}
    \end{exercise}
    \video{youtube link}{title}   \geogebra{link}{title}   \link{link}{title}
    \colab{notebooks/file.ipynb}{title}   % Jupyter notebook in Google Colab (\colabrepo in config.tex)
    \begin{supplementaryexercises} ... \end{supplementaryexercises}   % end of a part: exercises I.1, I.2...
    \partintro{A short text.}  \part{Curves}   % optional: text on the part page (PDF and website)
    \backchapter{Notation}        % unnumbered chapter: references, notation... (no tile pattern)

TikZ pictures work in both versions: the website gets an SVG made by real LaTeX.
Macros used in formulas go in `macros.tex`, so the website knows them too.

## Customizing (in `config.tex`)

- **Language:** `\doclanguage{en}` or `\doclanguage{pt}`. To change one word, e.g.
  `\renewcommand{\termlecture}{Chapter}`. Other languages: copy `template/languages/en.tex` and
  `template/html/i18n/pt.json` and translate them.
- **Sober look:** `\bookstyle{plain}` at the top of `config.tex` turns off the tiles, the cover figure and the ornament,
  and uses one color (the PDF and the website). The lines after it can still change one item.
- **Colors:** `\colorpalette{...}` picks a ready-made palette: `azulejo` (default), `forest`, `graphite`, `wine`, `petrol`, `plum`, `ink`, `terracotta`. Or define `maincolor` and `accentcolor` yourself; `boxcolor` and `examplecolor` too. The website uses the same colors, with its own versions for the dark theme.
- **Cover:** `\coverpattern` (`hat`, `penrose`, `hexagons`, `girih`, `truchet`, `cubes`, `cairo`, `portuguese`, `copacabana`, `triangles`, `band`, `none` or a PDF file),
  `\coverstyle` (`classic`, `footer`), `\coverfigure` (`hyperbolic`, `torus`, `moebius`, `koch`, `petersen`, `fourier`, `binomial`, `lorenz`, `cayley`, `riemann`, `saddle`, `pythagoras`, `cone`, `sierpinski`, `commutative`, `predatorprey`, `bst`, `lissajous`, `spacetime`, `hilbert`, `ulam`, `trefoil`, `pappus`, `voronoi`, `zsquared`, `zeta`, `skewlines`, `golden`, `none` or a file),
  `\bookversion` (`date`: "Version: today's date"; `none`; or any text, such as `2nd edition, 2026`).
- **Lecture openings:** `\chapterpattern` (or `\chapterimage{penrose}` before one lecture); small figure at the end of lectures: `\chapterendfigure`.
- **Contents:** `\contentsstyle` (`part`, `boxes`).
- **Notebooks:** `\colabrepo{user/repository}` (public), for `\colab{notebooks/file.ipynb}{title}`; `\colabbranch{...}` if the branch is not `main`.
- **Kind of book:** `\booktype` (`lectures`: "Lecture 1"; `book`: "Chapter 1"), in the PDF and on the site.
- **Part pages:** `\partstyle` (`mixed-list`, `mixed`, `side`, `dark`, `numeral`, `center`).
- **New tile colors or layout:** `python3 template/figures/make_tiles.py` (see the file).

## Website settings (`html/site.json`)

| Key | Meaning |
|---|---|
| `short_name`, `name`, `description` | name of the installable app |
| `sidebar_line` | line under the title in the sidebar (empty: `\supertitle`) |
| `credits`, `license`, `license_note` | texts on the site cover (no `license`: none shown) |
| `logo`, `logo_alt` | logo on the site cover (empty: `\coverlogo`, when it is in `Images/`) |
| `theme_color` | color of the browser bar (empty: the book's main color) |
| `icon` | icon of the site and of the app: one square PDF or PNG; `"figure"`: the cover figure on white, with the initials in the small tab icon (empty: initials of the title in your colors) |
| `icon_text` | 1 or 2 letters for that default icon, as written (e.g. `"az"`; empty: initials of the title) |
| `pdf` | file name of the PDF offered for download (empty: the repository name); `false`: website only, no PDF is compiled |
| `storage_prefix`, `id` | by default, from the repository name. Books on the same domain (`user.github.io/…`) share the reader's browser storage, so each needs its own; set them only to keep an old value |
| `google_client_id` | optional: sync readers' data with their Google Drive (needs a Google Cloud OAuth client) |
| `account` | `sync` (default): the account button appears only with `google_client_id`, otherwise Export and Import are in Settings; `always`: always show it |
| `correction_form` | optional: a Google Form for "suggest a correction" |
| `privacy_page` | optional: an HTML file in `html/`; required by Google if you use sync |
| `lecture_summary` | `false`: no "Lecture summary" (definitions and results) at the end of each lecture; `\nosummary` turns it off in one lecture |
| `copy_latex` | `false`: holding a formula no longer offers "Copy LaTeX" |
| `copy_code` | `false`: code blocks (`verbatim`) without the "Copy" button |
| `showcase` | `true`: the home page invites readers to try the palettes, patterns and figures of the reference, or to shuffle them (meant for the template's example) |

Without the optional keys, those features do not appear. For full control of every icon size, put the PNGs in `html/icons/` (as in `template/html/icons/`).

## Accessibility

The website follows WCAG 2.2 at level AA (the reference of the Brazilian eMAG too). Readers can set the text from 80% to
200%, a larger interface, a high-contrast theme, a font for low vision (Atkinson Hyperlegible) and wider spacing; the
Windows high-contrast mode is respected. Formulas are MathML, read as mathematics by screen readers; everything works with
the keyboard; nothing depends on color alone. As an author, give each figure a caption or `\alttext{what it shows}` (the build counts the figures without one), and list in
`\functions{\gamma, f}` (in `config.tex`) the symbols that are functions, so that `\gamma(t)` is read "gamma of t", not "gamma times t". Where a symbol has a meaning a screen reader cannot guess, use
the template's macros (`\abs`, `\card`, `\gen`, `\inner`, `\cross`, `\dotprod`, `\boundary`, `\restrict`, `\iso`, `\dirsum`,
`\quot`, `\optional`; `\pmod` is recognized by itself), or make your own with
`\newcommand{\acts}{\mathmeaning{acts on}{\curvearrowright}}`: same look in the PDF, the meaning on the website. The table,
with what is heard in Portuguese and English, is in the appendix "Reference" of the example.
The PDF is not tagged for screen readers (PDF/UA): point readers who need one to the website.

Each book has an accessibility note of its own: a page on the website (`accessibility.html`, `acessibilidade.html` in
Portuguese), linked from the home page and from Settings, and a short version in the PDF where you put
`\accessibilitynote` (the example has it on the page after the cover). It says what the website offers, how many figures
have a description, who tested the book (`\accessibilitytested{...}` in `config.tex`; empty: "not yet tested") and whom to
write to (`\accessibilitycontact{...}`; empty: no such sentence). The figure count comes from the website build; a PDF
compiled without it (on Overleaf, say) leaves the number out. For the link in the PDF, set `\websiteurl{...}`.

### Figures, images and packages on the website

- A `tikzpicture` becomes an image by itself. An environment or a command of yours that draws (a sign table,
  `\realline{...}`) is listed in `config.tex`: `\figureenvironments{signtbl, venn}`, `\figurecommands{\realline}`.
  Each one is compiled on its own (your preamble, the settings of its chapter written before it) and becomes an image.
- A figure that does not compile does not stop the build: at the end all of them are listed with file, line and the
  first LaTeX error, the build fails, and the figures that worked are kept and reused next time.
- Images go in `Images/`, with names of letters, digits, `-` and `_`; the build warns about any other, with file and line.
- Packages of your `preamble.tex` that LaTeXML supports (`gensymb`, `colortbl`, `subfigure`, `comment`, `siunitx`...)
  are loaded on the website too.
- `python3 template/html/build.py --only lecture2` builds the website of one chapter, to test it quickly
  (lecture, figure and reference numbers are not the book's).

## Suggestions and contributions

Suggestions are welcome, in English or Portuguese: a bug, an idea, a new tile pattern or language,
a question about using the template.

- **Bug or suggestion:** open an [issue](https://github.com/jlambert33/azulejo/issues/new/choose).
- **Questions and ideas to discuss:** [Discussions](https://github.com/jlambert33/azulejo/discussions).
- **Changes to the code:** see [CONTRIBUTING.md](CONTRIBUTING.md).

## Updating the template

Replace the `template/` folder with the one from a newer
[release](https://github.com/jlambert33/azulejo/releases). See `CHANGELOG.md` for what changed.

## Licenses and credits

The class derives from *The Legrand Orange Book* by Vel (LaTeXTemplates.com) and Mathias Legrand, under
CC BY-NC-SA 4.0; the website generator is MIT. Details in [LICENSE.md](LICENSE.md).
Fonts: XCharter, Latin Modern Math, and others listed in `template/html/fonts/`.

Similar projects: [BookML](https://github.com/vlmantova/bookml) (LaTeXML, GitBook style, SCORM),
[Ximera](https://ximera.osu.edu) (LaTeX, online exercises with automatic feedback),
[PreTeXt](https://pretextbook.org) (XML source, many output formats), [lwarp](https://ctan.org/pkg/lwarp)
(LaTeX to HTML, hundreds of packages).

Azulejo started as the template of the *Differential Geometry* lecture notes by Jordan Lambert (UFF).

**How it was made.** Jordan Lambert made the first changes to *The Legrand Orange Book* by hand, for his
*Differential Geometry* lecture notes. He then improved the class and added the website version with
Claude (Anthropic), an AI assistant: Claude wrote most of the new code, including the website generator,
following Jordan Lambert's ideas and choices and under his review.
