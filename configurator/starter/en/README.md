# My book

Made with the [Azulejo](https://github.com/jlambert33/azulejo) template.

- **Overleaf:** New project → Upload project → this zip. Compiler: pdfLaTeX; compile `main.tex`.
- **Your computer:** `latexmk -pdf -shell-escape main.tex`.
- **Website:** on the [configuration page](https://jordan.mat.br/azulejo/configure/), "Create the repository" makes a GitHub
  repository that receives this whole zip. Or put these files in a repository of yours and turn on Pages
  (Settings → Pages → Source: GitHub Actions). Every push builds the PDF and the website. With Pages off, a push compiles only the PDF (Actions → the run → Artifacts).

Write in `chapters/`, choose in `config.tex`, define your macros in `macros.tex`. Do not edit `template/`.
