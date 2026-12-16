# Changelog

Versions follow `MAJOR.MINOR.PATCH`. Books that use Azulejo update `template/` from a published version.

## 1.1.0 — 2026-12-16

**What may change in your book when you update**
- Lecture openings and contents have a new look (old contents: `\renewcommand{\contentsstyle}{boxes}` in `config.tex`).
- "Hints and answers" has no appendix letter any more: the appendices after it start at A.
- The default `triangles` pattern is drawn again, in the same style as the other patterns.
- Part pages come without the side band.
- Exercises with hints show a small mark at the end instead of the line "Hints, p. N"
  (set `\exercisehints` to `pages` to keep the line).

**PDF**
- Color palettes ready to use: `\colorpalette{azulejo|forest|graphite|wine|petrol|plum}`.
- New tile patterns: `girih`, `truchet`, `cubes`, `cairo`; `\chapterimage{name}` changes it for one lecture.
- Cover figures from several areas of mathematics (`\coverfigure`, 16 in all, e.g. `hyperbolic`, `lorenz`, `cone`).
- `\booktype` set to `book` ("Chapter" instead of "Lecture"); `\bookversion` for the line under the author.
- `\backchapter{Title}` for references and other unnumbered chapters; `supplementaryexercises` environment.
- `\defsymbol{symbol}{meaning}` and `\printsymbols`: a list of symbols at the end; on the website, in the search.

**Website**
- Follows the book's colors and figures, with dark-theme versions; app icon from the initials or the cover figure.
- `\video` plays inside the page (YouTube, Vimeo); links become cards.
- Formulas closer to the PDF (spacing, fractions, roots, accents, alignment); wide formulas and tables scroll sideways.
- Accessibility: skip link, landmarks, figure descriptions, keyboard scrolling, reduced motion.
- Options in `site.json`: `"pdf": false` (website only), `"account"`, `"icon"`.
- The reader's language is synced across devices.

**Example and repository**
- The example is a guide: Lecture 2 shows how to use the template and the appendix lists every option,
  with samples of the palettes, patterns and figures (on the website you can try them).
- `CONTRIBUTING.md` and issue templates; clearer credits.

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
