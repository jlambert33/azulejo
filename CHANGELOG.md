# Changelog

Versions follow `MAJOR.MINOR.PATCH`. Books that use Azulejo update `template/` from a published version.

## Unreleased

**Configuration page** (`configure/` on the template's website)
- Choose title, authors, language, kind (lecture notes or book) and style (classic or plain); and, if you want, colors,
  cover (layout, pattern, figure, logo), lecture openings, with or without parts (and the style of the part pages),
  images of the book, paper, ABNT, website
  (PDF and site or site only, license, icon). A preview of the cover, of a lecture and of a part page follows every choice.
- Download a `.zip` with a short book ready to write, for Overleaf or a GitHub repository: only the chosen figure and
  patterns (smaller) or everything; or copy `config.tex` alone; or a link that reopens the same choices.
  A cover figure of your own can be uploaded (PNG or JPG: PDF and site; PDF: only the PDF).
  The zip is made in the browser; nothing is sent anywhere. The page is in English or Portuguese, and so are the comments
  of the files of a Portuguese book. The CI compiles projects of three sets of choices.
- "Create the repository" on the page: a new GitHub repository made from `azulejo-start`, whose README shows the two steps
  left (turn on Pages, upload the `.zip` without unzipping it). Its workflow opens the `.zip`, saves the files in one commit
  and publishes the PDF and the website in the same run. A book is never overwritten, and a `.zip` that cannot be used
  leaves the repository as it was, with the reason on the page of the run (`configurator/start/`).
- Checked by hand and with a sweep of agents (code, careless use, accessibility), then fixed:
  - a shared link carries only known values: before, a link made on purpose could put LaTeX commands in `config.tex`
    (even one that runs a program when the book is compiled with `-shell-escape`); a broken link says so instead of
    leaving the page blank;
  - the book follows the language of the page until its own is chosen, and the default title, author and the words of
    the preview are in the book's language;
  - on a phone the preview comes first and the download stays at the foot of the screen;
  - typing a version text selects it; the choices are kept for the next visit ("start over" clears them);
  - an empty or renamed file is refused when uploaded; an image never takes the name of the logo, the icon, the cover
    figure or another image;
  - characters the PDF cannot print (emoji, Hebrew...) are left out, with a note; keyboard focus stays on the item chosen;
  - the band pattern is at the foot of the cover, as in the PDF; one download button, with a box to include every figure;
    clearer words; the contrast of the accent color is checked too; the icon's initials follow the site's rule.
  The CI now builds the zip as the browser does (with node) and checks it: no name twice, no fake image, no value of a
  tampered link reaching `config.tex`.

**Privacy** (websites with Google sync or the correction form)
- Automatic privacy page, in English or Portuguese, only with what the book uses: sync, correction form, YouTube, Vimeo,
  GeoGebra, Colab. `\privacycontact{...}` and `\suggestionsperiod{...}` in `config.tex` complete it, and the build warns
  when the correction form is on without them. Your own `html/privacy.html` still wins; `"privacy_page": false`: no page.
- Google's script loads only when the reader taps "Sign in with Google" (or is already signed in), no longer on opening
  the account panel.
- "Erase the data on this device" also erases the study session, the list of devices and the suggestions not sent yet.
- "Disconnect" says so when the permission could not be removed from the Google account (expired session, no connection)
  and where to remove it.
- The "suggest a correction" box says where the text goes and links to the privacy page.

**Book**
- `\bookaffiliation{...}`: institution or publisher, at the foot of the `footer` cover and under the authors on the
  `classic` one (PDF and site). `\booksubtitle` is now a real subtitle, under the title. A `footer` cover with no
  `\bookaffiliation` keeps the subtitle at the foot, as before.
- `\bookstyle{plain}` in `config.tex`: a sober book in one command. No tiles on the cover or at the lecture openings, no
  cover figure, no ornament, one color; the website follows. With no pattern at the top (`\chapterpattern{none}`), the
  lecture title and its text move up instead of leaving the empty place of the pattern.
- Several authors: `\renewcommand{\bookauthor}{Ana Silva \and Bruno Costa \and Carla Souza}`. The cover (PDF and
  website) writes "Ana Silva, Bruno Costa and Carla Souza" with the language's word, and breaks lines between names,
  not inside one (before, a long name was hyphenated); `\\` puts one name per line. `\bookauthors` prints the joined
  names anywhere. A long list is set in smaller type (one or two sizes down). The PDF properties (title and
  authors) now come from the cover, unless `\hypersetup` gives others.
- Part page (`mixed-list` style): with a long `\partintro`, the list of lectures follows the text instead of being
  drawn over it.
- Greek letters and common math symbols typed directly (α, β, ≤, ≠, ∞, ∈, ℝ, →...) print in the PDF with pdflatex, in a
  title or in the text; before, each one stopped the compile ("Unicode character not set up for use with LaTeX").
- First compile with latexmk (Overleaf, GitHub, your computer): 3 runs of pdflatex instead of 4. A new `latexmkrc` file
  stops latexmk from compiling once more only because biblatex marked its control file as done. Same PDF.
- Faster compiles with latexmk: `latexmkrc` keeps the loaded preamble in `azulejo-preamble.fmt` and reuses it, about half
  the time per run in a short book. Same PDF. It is made again when the preamble changes; if a package cannot be kept
  in it, the compile goes the usual way. To turn it off, delete that block of `latexmkrc`.
- Portuguese books: babel's language name is now `brazilian` (Overleaf warned that `brazil` is deprecated). A book
  compiled before keeps the old name in its auxiliary files; it is read as the new one, so the first compile after
  the update does not stop. ABNT references keep "[S. l.]" and "[s. n.]".
- The cover's footer no longer gives an "Underfull \\hbox" warning.
- `footer` cover: a long institution wraps on the right instead of running off the page, and stays above the band
  pattern (before, its last line was hidden behind the band).

**Website**
- The appendices have a page of their own, like a part: one card on the home page, an entry in the contents and a place
  in the previous/next sequence. Before, each appendix was a loose card, out of order (B, C, A) because the list was
  read from only part of a page. A book with a single appendix keeps its card.
- Part and lecture titles: the label ("Part", "Lecture") and the title start at the same distance from the rule; before,
  the title stood about 12 px further right.
- `\alttext`: inside a `figure` it now reaches the figure (before, "@alttext: ..." showed on the page and the figure had
  no description); outside one, it no longer leaves a box open that took in the rest of the section. A `<` in a formula
  no longer cuts the text (`$0<a<1$` was read "0"). `\cap` and `\cup` are read "intersection" and "union".
- The home page of the template's example shows the two ways to start a book: the configuration page or straight from GitHub.
- A cover figure given as a PNG or JPG file (`\coverfigure{Images/fig.png}`) now shows on the site too (before, only an SVG
  of the same name did); the app icon can use it.
- Search finds a word that is only in a chapter title (one result for the chapter); `\colon` reads ":" in the
  search text (it showed "colon").
- The smoke test fails on an `\alttext` left in the text and on unbalanced `<div>`.
- `\overline{12}` over a number of several digits stretches over all of them (before, a short bar over the gap
  between the digits).
- A root inside a root: the inner sign keeps the font of the others (it came out heavier, with a step in the bar) and
  its index no longer touches the outer sign.
- Workflow: installs `librsvg2-bin` (without it, LaTeXML gave one error per SVG figure and stopped after 100, so a book
  with many figures was not published) and asks for `pages: read` (configure-pages failed in a private repository).
- A term changed in `config.tex` (`\renewcommand{\termtool}{...}`) now changes the website too (before, only the PDF),
  and `\renewcommand` works there as the comment says (before, only `\newcommand` did; both work now).
- Workflow: with GitHub Pages off, a push compiles only the PDF and offers it on the page of the run (Actions → the run
  → Artifacts), with no error; before, the run failed when it tried to publish. Turning Pages on later brings the
  website. The configuration page and the README say that the website is optional.
- Workflow: the GitHub actions in their versions for Node.js 24 (checkout v7, cache v6, configure-pages v6,
  upload-pages-artifact v5, deploy-pages v5); before, GitHub warned that Node.js 20 is being retired.

## 1.2.3 — 2026-12-24

**Website**
- Phone: the "⋯" button carries the account badge (✓ synced, ! paused), and its account item shows the photo or
  initials, the name and the sync state. Before, on the phone, nothing showed whether you were signed in.
- Contents: part titles have the size of the other entries, with the part number in the accent color; before, they
  were small capitals, smaller than the lectures, with a gap above each part.
- Accessibility (WCAG 2.2 AA): a high-contrast theme (black on white, links underlined, 7:1 or more); a font drawn for
  low vision (Atkinson Hyperlegible, "Legible"); wider letter and word spacing ("Spacing: Wide"); borders kept in the
  Windows high-contrast mode.
- `\functions{\gamma, f}` in `config.tex`: on the website, screen readers read `\gamma(t)` as "gamma of t"; before, LaTeX
  marked it as a product ("gamma times t"). Only the symbols listed, since `a(b+c)` is a product.
- Math with meaning: `\abs{K}`, `\card{A}`, `\gen{a,b}`, `\inner{u}{v}`, `\cross`, `\dotprod`, `\boundary`,
  `\restrict{f}{U}`, `\iso`, `\dirsum`, `\quot{G}{H}` and `\optional` look the same in the PDF and reach the website as
  MathML `intent`, so screen readers say "absolute value of K", "cardinality of A", "cross product", "boundary of R",
  "isomorphic to"... (in the book's language) instead of "determinant of K", "times", "partial derivative R", "black
  star". `\pmod{n}` is read "congruent to ... modulo n" by itself (before: "identical to 1 times, open paren mod").
  `\mathmeaning{words}{symbol}` makes a macro of your own. The table is in the appendix "Reference" of the example. An `\abs` of your own keeps its look and gains the meaning. "Copy LaTeX" gives
  back the macros as written. New test: `template/html/intent_test.py` (in the CI); with MathCAT it also checks the
  speech in Portuguese and English.
- Functions of `\functions`: `\sigma^{-1}(p)` is read "inverse of sigma, of p" (before: "the minus 1 power of sigma of p",
  which sounds like 1/σ(p)); `\dot\gamma(t)` and `\ddot\gamma(t)` count as functions too; `\restrict{f}{U}(x)` is read
  "f restricted to U, of x" (before: "times x").
- Website figures: `\figureenvironments{...}` and `\figurecommands{...}` in `config.tex` list your environments and
  commands that draw; each becomes an image (before: its code in red, or a failed build). A figure that does not compile
  no longer stops the build: all are listed at the end with file, line and error, the others are kept and reused.
  Environment names may have digits (`venndiagram2sets`). A chapter in the root of the book (not in `chapters/`) keeps
  its figures.
- `build.py --only <chapter>`: the website of one chapter, to test quickly.
- Website: the packages of `preamble.tex` that LaTeXML supports are loaded (`\degree`, `\rowcolor`, `\subfigure`, the
  `comment` environment were red); "<" and ">" in the text no longer come out as "¡" and "¿".
- The build warns, with file and line, about an image outside `Images/` or with a name such as `f(x)=2`.
- Speech: `\underbrace{...}_{label}` is read "... with a brace below marking label" (before: "modified modified");
  `\{x \mid P\}` is read "such that" (before: "divides").
- Fixed: a formula with several `\abs` (`\abs{a.b}<\abs{a}\abs{b}`) stopped the website build. Each bar now closes its
  own `\abs`, and every one is read; a reading that fails gives a warning and leaves the formula as it was.
- Home page: "Continue reading" shows "Lecture 2 · 37% · Title" (before: "2LectureTitle", glued together, and the
  lecture label was looked for only in Portuguese). Positions saved by an older version are shown the new way. With
  large text the button no longer passes the edge of the card; the title takes up to two lines.
- `\mathmeaning` also takes a group between delimiters: `\mathmeaning{Lie bracket of}{[#1,#2]}` is read "Lie bracket
  of X, Y" (before: an interval); the build warns when the second argument is neither one symbol nor such a group.
  Read right with no macro: `\sin^{-1}` (and cos, tan) as "arcsine", `\mapsto` "maps to", `f\colon A\to B` "f from A to
  B", `a^+`/`a^-` under `\lim` "from the right/left", `A^{\top}` "transpose", `u\perp v` "perpendicular to" (not in
  `V^\perp`), `\otimes` "tensor". AGENTS.md has a table of notation that screen readers read wrong.
- Accessibility note of each book: a page on the website (`accessibility.html`/`acessibilidade.html`), linked from the
  home page next to the privacy policy and from Settings, and a short version in the PDF with `\accessibilitynote`. New
  in `config.tex`: `\websiteurl{}`, `\accessibilitycontact{}` and `\accessibilitytested{}`. The figure count comes from
  the website build (in the CI, one more LaTeX pass puts it in the PDF); without it, the number is left out.
- `\mathmeaning{words}{symbol}` keeps the words in order and with punctuation ("não é, em geral, igual a"); before, LaTeXML
  split and reordered them, and a comma made screen readers ignore the meaning. `\leqslant` and `\geqslant` (⩽ ⩾) are
  read "less than or equal to"/"greater than or equal to" (before: "slanted"). `(\sigma\circ\phi)^{-1}(p)` is read
  "inverse of (σ∘φ), of p" when the group has a symbol of `\functions`. "Copy LaTeX" gives back `\inner{f(x,y)}{g}`
  (before, it cut at the comma inside f(x,y)).
- The list of figures without a description shows the final page name and, for TikZ, the file and line of the figure.
- `intent_test.py` fails when the speech program hears nothing (before, a broken reader passed with 0 failures).
- Example: in the appendix "Reference", the tile patterns and the cover figures come right after the colors, since all
  three can be tried on the website.
- With text at 160% or more, display formulas no longer shrink to fit: they keep the size and scroll sideways.
- `\alttext`: warnings when it is longer than 500 characters (the rest is cut), when two fall on the same figure (the
  second is ignored) or when there is no figure near it; at the end of the build, "Figures with a description: n of m",
  with the ones without.
- Settings: Text, Theme, Font and Language stay in view; the other options are under "More options", closed by
  default (it stays open if the reader leaves it open, and a dot on it says that one of them is changed).
- The guide (lecture 2), the README and the site's home page describe the accessibility options.
- Settings → Interface: Large makes menus, panels and the contents bigger (about 13% on a computer, 20% on a phone),
  without changing the text size. With text at 160% or more, boxes on a phone have thinner margins.
- Computer: in the sidebar, the settings put each label above its buttons (four themes did not fit and were cut). A preview
  open in the sidebar keeps working on the next page; before, it showed "Could not find this passage".
- `\alttext{...}` next to a figure: what it shows, read by screen readers on the website (nothing in the PDF). A figure
  without a caption was read only as "Figure".
- The gold of the `ink` palette is a little darker, so links pass the AA contrast (4.5:1) on every background.
- Text size goes from 80% to 200% in steps of 10% (before: 82% to 150%, in steps of 6%, so after the maximum the
  minus button no longer came back to 100% but to 102%). A size saved by an older version is rounded to the nearest step.
- A book without parts has a card for each lecture on the home page; before, the home page had cards only for the
  preface, references, symbols, appendices and index, and the lectures were reached only from the contents.
- An image in `Images/` that is a link to a file outside the folder is not copied to the website (with a warning).
- Part page: the title is drawn like the lecture title, with the roman numeral big in the accent color, a rule, the
  label "Part" and the title; before, "Part I" was a small grey line above the title.

## 1.2.2 — 2026-12-23

**Website**
- Images in folders inside `Images/` (`Images/portraits/x.jpg`) reach the website; before, only the files directly in
  `Images/` were copied and the others showed as broken.
- `smoke_test.py` opens the account from the "⋯" menu on the phone. In books with the account button it looked for the
  button in the bar and failed, which stopped the publication.

## 1.2.1 — 2026-12-23

**Book**
- `\partintro{...}` before `\part{...}` in `main.tex`: a short text on the part page, justified and indented
  like the body text, in every part style, and on the part page of the website. Optional: a part without it
  looks exactly as before.
- `\exerciseanswers` in `config.tex`: `show` (default) or `hide`. With `hide`, answers are left out of the PDF
  and the website and the hints stay; the answers remain in the source, for a teacher's copy compiled with `show`.
  The end chapter is then called "Hints" instead of "Hints and answers".
- `\printhints[Title]`: a title of your own, and `\printhints` can be used more than once. Each one prints the hints
  and answers given since the last one: after the exercises of each part, for example. `\printhints` alone is as before.

**Website**
- Sans-serif font on the website is now Source Sans 3 (the dots on the i and j in Fira Sans were too heavy on a computer screen). The PDF still uses Fira Sans.
- The label of a theorem, definition, etc. has the same size as the text.
- Bibliography previews show the whole reference number (the "[" was cut off at the left edge).
- A long book title wraps in the side menu instead of being cut off.
- On the first lecture, the "Previous" card says just "Home".
- A remark theme made with `\remarktheme` in `preamble.tex` (or `config.tex`, `macros.tex`) keeps its bar,
  fill and title colors and its icon on the website (the icon is drawn by real LaTeX and becomes an SVG). Before,
  it was a grey remark with the key as title. Colors the website does not know keep the grey look.
- Accents and other non-ASCII characters inside `verbatim` and `\verb` are kept (LaTeXML dropped them:
  "número" became "nmero" in a code block).
- The privacy page shows its own text again (since 1.2.0 it was a copy of the References page).
- Search reads only the text of each page again (since 1.2.0 it also read the menu, so menu titles matched on every page).
- The privacy link is always in Settings, also in books without the account button.
- "Share this page": the system share sheet (or the link is copied), with the link of the section on the screen.
  On the computer, a button of the left rail; on the phone, in a new "⋯" menu with "Account and sync" (in the bar
  itself when the book has no account button).
- Phone: the top bar in a tint of the secondary color, buttons without a circle.
- A long formula written inline (`$\displaystyle ...$`) that does not fit the text width scrolls sideways with the
  fade, as display formulas do; before, it ran past the edge of its box.
- An inline double or triple integral with a subscript (`$\iint_R K\,dA$`): the integrand stays after the
  subscript; before, it was drawn over it.
- A reference to a numbered line of `align` (and to equations numbered on their row) opens the preview of that line,
  like other references; before, it jumped to the equation. The preview is titled "Equation (1.2)".
- Previews of references get the same treatment as the text: figures sized to the box and zoomable (pinch, or
  Ctrl + wheel), wide tables and formulas that fit or scroll sideways with the fade. Before, a wide table from
  another lecture made the whole box scroll, and figures could not be zoomed.
- Contents: the appendices are grouped under one entry, "Appendices" (`\termappendices`), that opens the list, like a
  part without a page of its own. Before, each appendix was a separate line among the references and the index.
- Phone: the menu button is marked while the contents are open (with the new bar it lost its color).
- `minipage` and `\parbox` are never wider than the text; before, on the phone, the text ran past the screen and was cut.
  A box that opens with two columns (a portrait and its text) has the title on a line of its own; on the phone the
  columns go one under the other, the first one centered.

## 1.2.0 — 2026-12-18

**What looks different in your book** (PDF and website, no change needed in the text)
- New look, the same in the PDF and on the website: titles, labels, captions and the header in Fira Sans; boxes
  with rounded corners, a soft fill and a bar on the left (theorems in the main color, definitions in the accent
  color, in different tones so they differ in black and white too); examples and tools with a bar only.
- Exercises without a box: the number in the accent color, in the margin of the text; less space between them.
- Notation, vocabulary and problem without a box; proof label in sans and the end mark in the accent color.
- Header without the rule; the page number in the accent color. Code and link boxes without a border.
- Lecture openings: the title lines up with the foot of the big number.
- Theorem text is upright on the website, as in the PDF.
- Lecture title on the website: the rule runs along the whole block and the number is centered on it (titles of two or more lines).
- On the website the title of an exercise shows only the number, as in the PDF (`\exerciselabel{word}` brings the word back).

**Book**
- Remark themes: `\begin{remark}[question]`, `warning`, `tip`, `history`, `application`, each with an icon;
  `\begin{remark}[warning][Another title]`; `\begin{remark}[Any title]`; `\remarktheme` for a new theme.
- `\begin{exercises}[2]`: short exercises in 2 or 3 columns (one column on a phone).
- `\num{3.14}` (3,14 in Portuguese) and `\qty{9.8}{m/s^2}`; `\source{...}` under a figure or table.
- Class options: `twoside` (print: wider inner margin, page number outside), `draft` (fast PDF to write in;
  figures and images become frames of their real size, so the pages break as in the final PDF), `watermark`
  ("DRAFT" and the date on the edge of every page), `abnt` (references and captions by the ABNT rules),
  `bleed` (3 mm of bleed, crop marks and TrimBox for a print shop).
- A section title no longer stays alone at the foot of a page.
- `\exerciselabel` in `config.tex`: `number` (default, only "2.1" in the margin, as in the PDF now) or `word` ("Exercise 2.1." in
  the line), in the PDF and on the website.
- `\colab{notebooks/file.ipynb}{title}`: a Jupyter notebook that opens in Google Colab (a box with a QR code in the PDF,
  a card with "Open in Colab" and "View on GitHub" on the website); `\colabrepo` and `\colabbranch` in `config.tex`.
- The page of cover figure samples (`\coverfigures`) no longer fills TeX's memory: it was at the limit, and any
  extra package made the PDF fail with "TeX capacity exceeded".
- New cover figure `golden` (28 in all): Euclid's golden rectangle and its spiral.
- Cover figures: `petersen` shows a largest independent set; `saddle` the saddle point and its two parabolas;
  `bst` numbers on the leaves too; `trefoil` its three arcs in three colors (a 3-coloring); `skewlines` the plane
  holds the first line, centered at the foot of the common perpendicular.
- Warnings in the log for a `hint` or `answer` before the first exercise of a chapter, and for an `\exerciselabel`
  that is not `number` or `word`.
- Addresses in `\link`, `\video`, `\geogebra` and `\colab`: write `#` and `%` as `\#` and `\%`.

**Website**
- A "Copy" button on code blocks (`verbatim`); `"copy_code": false` turns it off.
- Faster builds: compiled figures are kept in `.azulejo-cache/` and only the figures that changed are compiled
  again. A book made with an earlier version needs the "Restore the figures compiled by earlier builds" step of
  `.github/workflows/html.yml` (the template update does not change workflows).
- Removing a bookmark in the bookmarks panel (×) now clears its mark on the page at once.
- The build stops with an error when a figure did not compile (before, the page was published without it) or
  when `\link`, `\video` or `\colab` has an address that is not `http://` or `https://`.
- `\num{1e5}` shows 1 × 10⁵, as in the PDF; a remark with an empty title shows "Remark"; the lecture label has
  enough contrast; the end-of-proof mark after `\qedhere` is no longer cut; corrupt saved bookmarks no longer
  stop the bookmarks panel from opening.
- Offline copy: after an update, figures saved by the old version are used only without internet, and
  "Download everything" fetches every file again (before, an old figure could stay and be called current).
- Figure cache: a change in any file of the book folder that a figure can read (`.tex`, `.bib`, `.sty`...)
  compiles the figures again; a figure with `\ref`, `\cite` or a counter is always compiled again.
- Browser tab titles: "Lecture 2: How to Use Azulejo ‣ Part I: Curves ‣ Title", without the subtitle.
- The color, tile and figure samples of the reference are kept per book (two books on one domain no longer mix).
- The small cover of the reference, when it floats in a corner, goes back to its place when its place is on the screen again.
- `.github/workflows/html.yml`: the rights to publish on GitHub Pages go to the publishing step only. A book
  made with an earlier version can copy this file (the template update does not change workflows).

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
