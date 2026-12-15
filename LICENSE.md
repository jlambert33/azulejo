# Licenses

Azulejo has two parts with different licenses.

| Part | Files | License |
|---|---|---|
| LaTeX class and PDF layout | `template/` (`azulejo.cls`, `preamble.tex`, `hints.sty`, `index.ist`, `languages/`, `figures/*.tex`, `images/`) | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) |
| Site generator | `template/html/` (except `fonts/`), `template/figures/*.py` | [MIT](template/html/LICENSE) |
| Web fonts | `template/html/fonts/` | their own licenses, in `template/html/fonts/LICENSE-*` |

**Why two licenses.** The class derives from *The Legrand Orange Book* (version 3.1) by Vel
(LaTeXTemplates.com) and Mathias Legrand, released under CC BY-NC-SA 4.0. Derived work must keep that
license: you may share and adapt it, with credit, for non-commercial purposes, under the same license.
The site generator is new code and uses the more permissive MIT license.

**Your own document** (chapters, `config.tex`, figures you draw) is yours: choose any license you like.

The example book in this repository (`main.tex`, `config.tex`, `front_matter.tex`, `back_matter.tex`,
`chapters/`, `macros.tex`, `preamble.tex`) is in the public domain (CC0): copy it freely to start your own.
