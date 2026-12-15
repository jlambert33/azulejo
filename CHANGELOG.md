# Changelog

Versions follow `MAJOR.MINOR.PATCH`. Books that use Azulejo update `template/` from a published version.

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
