# Meu livro

Feito com o modelo [Azulejo](https://github.com/jlambert33/azulejo).

- **Overleaf:** Novo projeto → envie este zip (Upload Project). Compilador: pdfLaTeX; compile o `main.tex`.
- **No computador:** `latexmk -pdf -shell-escape main.tex`.
- **Site:** ponha estes arquivos num repositório do GitHub e ative o Pages (Settings → Pages → Source: GitHub Actions);
  cada push gera o PDF e o site. Com o Pages desligado, um push compila só o PDF (Actions → a execução → Artifacts).

Escreva em `chapters/`, escolha em `config.tex`, defina suas macros em `macros.tex`. Não edite `template/`.
