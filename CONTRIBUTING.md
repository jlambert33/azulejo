# Contributing to Azulejo

Thank you for helping! Suggestions and fixes are welcome, in English or Portuguese.

## Before you start

- **Small fixes** (a typo, a broken link, a clearer sentence): open a pull request directly.
- **Anything bigger** (a new option, a change in the look, a new feature of the website): open an
  [issue](https://github.com/jlambert33/azulejo/issues/new/choose) or a
  [discussion](https://github.com/jlambert33/azulejo/discussions) first, so we can agree on it.
- Please talk about it first before changing:
  - the **default look** of the PDF or of the website (books already made with the template change too);
  - the **format of the readers' data** (bookmarks, highlights, progress, the exported backup and the
    Google Drive file): readers must not lose what they saved;
  - the **public names** in `config.tex`, `site.json` and the environments (`theorem`, `exercise`...):
    books written with them must keep compiling.

## Where things are

| Folder | What it is |
|---|---|
| `template/azulejo.cls`, `template/preamble.tex` | the LaTeX class (PDF) |
| `template/figures/` | cover and opening figures; `make_*.py` generate the tile files |
| `template/languages/` | document terms per language (`en.tex`, `pt.tex`) |
| `template/html/build.py` | builds the website with LaTeXML |
| `template/html/app.js`, `style.css`, `sw.js` | the website in the reader's browser |
| `template/html/i18n/` | translations of the website interface |
| the rest (`main.tex`, `chapters/`...) | the example book |

## Testing a change

You need TeX Live, `latexml`, `biber`, `gnuplot` and `poppler-utils`; for the tests, Python with
`playwright` (`pip install playwright && python3 -m playwright install chromium`).

    latexmk -pdf -shell-escape main.tex                 # the PDF compiles without errors
    python3 template/html/build.py --pdf main.pdf       # the website, in site/
    python3 template/html/smoke_test.py site            # opens every page in a browser: 0 failures
    python3 template/html/smoothness_test.py site       # navigation between lectures
    python3 template/html/i18n/check_i18n.py            # every interface text has its translation
    python3 template/html/intent_test.py                # \abs, \cross, \restrict... reach the site with their meaning
    python3 configurator/start/open_book_test.py       # opening the .zip in a repository made from azulejo-start
    python3 template/html/privacy_test.py               # the automatic privacy page tells only what the book uses
    python3 template/html/figures_test.py               # tikzpicture, \figureenvironments, \figurecommands become figures

For a visual change, add screenshots (PDF and website, light and dark theme, phone and computer) to the
pull request.

## Style

- Texts of the website interface are written in English in the code, inside `T("...")`, and translated in
  `template/html/i18n/pt.json`.
- Keep the website working offline and without external requests until the reader asks for them
  (videos, GeoGebra and Google sync load only on demand).
- Colors come from the palette variables (`--p-*` in `style.css`, `maincolor`/`accentcolor` in LaTeX), not
  fixed values.
- Add a line to `CHANGELOG.md`.

## License

By contributing you agree that your contribution is licensed like the part of the template it changes:
CC BY-NC-SA 4.0 for the class and figures, MIT for the website generator (see `template/LICENSE.md`).

## The repository azulejo-start

New books start from the template repository `jlambert33/azulejo-start`. Its content is generated here: edit
`configurator/start/` or `.github/workflows/html.yml`, never that repository. It has no version of its own. When the
CI warns that it is out of date, run

    python3 configurator/make.py --start <clone of azulejo-start>

and push the result there. Repositories already created keep the workflow they were made with.
