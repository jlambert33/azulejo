# Changelog

Versions follow `MAJOR.MINOR.PATCH`. Books that use Azulejo update `template/` from a published version.

## Unreleased

**Website**
- A "Copy" button on code blocks (`verbatim`); `"copy_code": false` turns it off.
- Faster builds: compiled figures are kept in `.azulejo-cache/` and only the figures that changed are compiled
  again. A book made with an earlier version needs the "Restore the figures compiled by earlier builds" step of
  `.github/workflows/html.yml` (the template update does not change workflows).

**Book**
- `\colab{notebooks/file.ipynb}{title}`: a Jupyter notebook that opens in Google Colab (a box with a QR code in the PDF,
  a card with "Open in Colab" and "View on GitHub" on the website); `\colabrepo` and `\colabbranch` in `config.tex`.
- The page of cover figure samples (`\coverfigures`) no longer fills TeX's memory: it was at the limit, and any
  extra package made the PDF fail with "TeX capacity exceeded".

## 1.1.1 — 2026-12-16

**Book**
- 11 new cover figures (27 in all): `bst`, `lissajous`, `spacetime`, `hilbert`, `ulam`, `trefoil`, `pappus`, `voronoi`, `zsquared`, `zeta`, `skewlines`.
- Palettes `ink` (near black + gold) and `terracotta` (terracotta + petrol blue).
- Tile patterns `portuguese` (Portuguese pattern tiles, now the example's default) and `copacabana` (the waves of the Copacabana promenade).

**Website**
- "Lecture summary" at the end of each lecture and "Copy LaTeX" when holding a formula (both can be turned off; `\nosummary` per lecture).
- Pinch a figure to enlarge only it; figure size as − 100% +; formulas with two options, Fit and Actual size.
- Formulas and images closer to the PDF: `align` lines shrink together, multiple integrals, image sizes from the LaTeX.
- `"showcase": true`: the cover invites readers to try or shuffle the palettes, patterns and figures.
- Fixes: the cover follows the class defaults when `config.tex` leaves an option out, stays white without a pattern,
  and shows its figure on the dark card of `band`; `ulam` and `trefoil` are drawn correctly.

**Repository**
- `AGENTS.md` and `CLAUDE.md`: instructions for AI assistants that edit a book made with the template.

## 1.1.0 — 2026-12-16

**Check after updating**
- New look for lecture openings and the contents (the old contents: `\renewcommand{\contentsstyle}{boxes}`).
- "Hints and answers" is unnumbered, so the appendices after it start at A.
- Exercises with hints show a small mark instead of "Hints, p. N" (`\exercisehints` set to `pages` keeps the line).

**Book**
- Ready-made color palettes, more tile patterns and cover figures from several areas of mathematics.
- `\booktype{book}` for chapters instead of lectures; `\bookversion` for an edition line.
- `\backchapter`, `supplementaryexercises`, and a list of symbols (`\defsymbol`, `\printsymbols`).

**Website**
- Follows the book's palette and figures, in light and dark themes.
- Formulas, tables and videos closer to the PDF and easier to read on phones.
- Search by kind (including symbols), panels that update as you read, a way to report errors.
- Accessibility improvements; `"pdf": false` in `site.json` for a website-only book.

**Repository**
- The example is now a guide to the template, with every option and samples of the palettes, patterns and figures.
- `CONTRIBUTING.md`, issue templates and clearer credits.

## 1.0.0 — 2026-12-15

First version, extracted from the Differential Geometry lecture notes of Jordan Lambert (UFF).

- LaTeX class `azulejo.cls` (from *The Legrand Orange Book* 3.1): boxes for theorems, definitions,
  examples and exercises; cover and lecture openings with tile patterns (hat, Penrose, hexagons,
  triangles); part pages in several styles; hints and answers in an appendix.
- Document language: English and Portuguese (`\doclanguage`), one file per language in `template/languages/`.
- Website from the same LaTeX (LaTeXML): same look as the PDF, search, bookmarks, highlights, notes,
  progress, exercises marked done/question, reading settings, offline reading, installable app,
  optional sync with Google Drive and optional correction form. Interface in English and Portuguese.
- GitHub Actions workflow that builds and publishes the site, with a smoke test.
