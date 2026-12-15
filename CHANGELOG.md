# Changelog

Versions follow `MAJOR.MINOR.PATCH`. Books that use Azulejo update `template/` from a published version.

## 1.1.0 — unreleased

- The example ends with an appendix, "Reference: every option", with every choice and its values and a page of the cover figures (`\coverfigures`, also on the website).
- Part style `numeral`: the large numeral no longer touches the page edge.
- `"icon": "figure"` in `site.json`: the app icon shows the cover figure on white; the small tab icon keeps the initials.
- Cover figures from several areas: `koch`, `petersen`, `fourier`, `binomial`, `lorenz`, `cayley`, `riemann`, `saddle`, `pythagoras`, `cone`, `sierpinski`, `commutative`, `predatorprey` (`make_covers.py`); `torus` and `moebius` gain white edges and an accent band. The website draws the same figures, in the palette.
- `\bookversion`: the line under the author on the cover (PDF and website) shows the date, nothing, or any text such as "2nd edition".
- Portuguese interface: neutral words ("conteúdo", "material") instead of "apostila".
- First use: the website takes the logo, the line under the title and the PDF's name from `config.tex`/the repository unless `site.json` says otherwise; the example's `site.json` keeps only what is not in `config.tex`.
- GitHub Actions: Portuguese installed; when the PDF does not compile, the run shows an error with the first LaTeX errors.
- `CONTRIBUTING.md`, issue templates, and a "Suggestions and contributions" section in the README.
- `\video` with a YouTube or Vimeo address plays inside the website page when the reader taps it (privacy-enhanced player, nothing loads before).
- Color palettes: `\colorpalette{azulejo|forest|graphite|wine|petrol|plum}`; the website now follows the book's colors (also its own colors), with versions for the dark theme.
- Site: `account` key; by default the account button shows only when Google sync is set up, and Export/Import move to Settings.
- New lecture opening: the tile pattern fades into the page; large number in the accent color, a rule,
  "LECTURE n" and the title. Numberless chapters show the title only.
- Contents in the style of the part pages (`\contentsstyle{part}`, the default; `boxes` keeps the old look).
  The accent rule follows `\partruleposition`.
- `\chapterimage{name}` accepts a pattern name, to change the pattern for one lecture.
- New patterns: `girih` (8-pointed stars and crosses), `truchet` (quarter-circle arcs that join into curves),
  `cubes` (tumbling blocks) and `cairo` (Cairo pentagonal tiling).
- `triangles` (the default) is now generated like the other patterns: tiles separated by thin gaps, a few in
  the accent color, and the fading done by the colors themselves instead of a transparency (cleaner
  thumbnails in file browsers).
- Part pages: default without the side band.
- Website only: `"pdf": false` in `html/site.json` skips the PDF in the workflow and on the site.
- Accessibility: "Skip to content" link; the text is the main region and the navigation has names;
  figures are described by their captions; theorem and paragraph titles at the right heading level;
  no smooth scrolling or animations when the system asks for less motion; wide code and tables can be
  scrolled with the keyboard; hint button says whether it is open and moves to the hint; Esc on the
  phone closes a popover and returns to its button; more contrast for "Part I" in the sepia theme.
- "Hints and answers" (`\printhints`) is an unnumbered chapter: the appendices after it start at A, in the
  PDF and on the website (which shows the hints under each exercise instead of on a page of their own).
- `\backchapter{Title}`: an unnumbered back-matter chapter (references, notation) in one line;
  `\printindex` takes the same look by itself. `\chapterclear` (1.0) still works.
- Website: the reader's interface language is synced across devices.
- Website formulas closer to the PDF: spacing of `\mid`, `|`, `\|`, `/` and of fractions; room under the
  radical; one rule thickness for all fractions; tilde centered on each letter; `\text` upright;
  aligned `=` in `align`; an opening parenthesis is not left alone at the end of a line.
- Website: a link to the open page (e.g. a search result) scrolls to the top instead of reloading.
- `\booktype{book}`: chapters are "Chapter" (PDF and website), not "Lecture".
- Cover figure `hyperbolic`: the {6,4} tiling of the Poincaré disk (`template/figures/make_hyperbolic.py`);
  the website cover now shows the same figure as the PDF (or none).
- Website icon: `"icon"` in `site.json` (one square PDF or PNG, all sizes made by the build); without it,
  up to two initials of the title (`"icon_text"`) in the book's colors instead of the torus.
- Website: the tips on the home page follow the reader's interface language.
- Example book: text logo, detailed preface, Lecture 2 is a guide to the template.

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
