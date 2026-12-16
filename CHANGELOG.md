# Changelog

Versions follow `MAJOR.MINOR.PATCH`. Books that use Azulejo update `template/` from a published version.

## Unreleased

- `AGENTS.md` and `CLAUDE.md`: instructions for AI assistants that edit a book made with the template.
- Website: the lines of an `align` shrink together on phones (they could end up with different sizes).
- Website: double and triple integrals keep their subscript beside the sign, closer to the integrand.
- Website: images from `Images/` keep the size given in the LaTeX (`scale`, `width`), as in the PDF.
- Website: pinch a figure to enlarge only it (Ctrl + wheel on a computer); a tap brings it back.
- Website settings: figure size as − 100% + (100%: as in the PDF); formulas with two options, Fit and Actual size.
- Website: a closed "Lecture summary" at the end of each lecture, with its definitions and results (`"lecture_summary": false` or `\nosummary` turns it off), and "Copy LaTeX" when holding a formula (`"copy_latex": false`).
- 11 new cover figures: `bst`, `lissajous`, `spacetime`, `hilbert`, `ulam`, `trefoil`, `pappus`, `voronoi`, `zsquared`, `zeta`, `skewlines` (27 in all).
- Palettes `ink` (near black + gold) and `terracotta` (terracotta + petrol blue); tile patterns `portuguese` (Portuguese pattern tiles) and `copacabana` (the waves of the Copacabana promenade).
- Website: `"showcase": true` invites readers to try the palettes, patterns and figures of the reference, or to shuffle them from the cover; while trying, every page shows a line to go back to the book's choices.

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
