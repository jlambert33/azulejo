#!/usr/bin/env python3
"""Opens the .zip of the configuration page inside a new repository (made from azulejo-start).

Run by the workflow, in the root of the repository. When there is an Azulejo .zip in the root and no book yet, its files
enter the repository in one commit, which also removes the .zip. Nothing is changed before the whole .zip was checked
and extracted to a temporary folder, so a failure leaves the repository as it was. A book is never overwritten.

Outputs (GITHUB_OUTPUT): book (true: there is a book to build), problem (true: something the reader has to fix).
The source is in github.com/jlambert33/azulejo, configurator/start/.
"""
import hashlib
import os
import re
import shutil
import stat
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path, PurePosixPath

NECESSARIOS = ("main.tex", "config.tex", "template/azulejo.cls")
MAX_TOTAL, MAX_ARQUIVO, MAX_ARQUIVOS = 400 * 2**20, 95 * 2**20, 5000   # GitHub refuses files over 100 MiB
LIXO = re.compile(r"(^|/)(__MACOSX|\.DS_Store|Thumbs\.db|desktop\.ini|\._[^/]*)(/|$)", re.I)


class Recusado(Exception):
    """The .zip cannot be used: (text in English, text in Portuguese)."""


def git(*args, check=True):
    return subprocess.run(["git", *args], check=check, capture_output=True, text=True)


def saida(nome, valor):
    if os.environ.get("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as f:
            f.write(f"{nome}={valor}\n")


def avisa(nivel, en, pt):
    """A message on the page of the run, in both languages (before the book is open, its language is unknown)."""
    limpo = lambda s: re.sub(r"[\x00-\x1f\x7f]", "?", s).replace("%", "%25")
    print(f"::{nivel} title=Azulejo::{limpo(en)} / {limpo(pt)}")
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as f:
            f.write(f"### Azulejo\n\n{en}\n\n{pt}\n")


def arquivos_do_zip(caminho):
    """{path in the repository: ZipInfo}, checked; raises Recusado."""
    try:
        infos = zipfile.ZipFile(caminho).infolist()
    except (zipfile.BadZipFile, OSError, NotImplementedError, ValueError):
        raise Recusado("the .zip is damaged or incomplete; download it again", "o .zip está danificado ou incompleto; baixe de novo")
    out, total, vistos = {}, 0, set()
    for i in infos:
        nome = i.filename.replace("\\", "/")
        partes = nome.rstrip("/").split("/")
        if nome.startswith("/") or ".." in partes or re.match(r"[A-Za-z]:", nome) or re.search(r"[\x00-\x1f\x7f]", nome):
            raise Recusado("the .zip has a file with an unsafe path", "o .zip tem um arquivo com caminho inseguro")
        modo = i.external_attr >> 16
        if stat.S_IFMT(modo) not in (0, stat.S_IFREG, stat.S_IFDIR):
            raise Recusado("the .zip has a link or a special file", "o .zip tem um link ou um arquivo especial")
        if nome.endswith("/") or stat.S_ISDIR(modo) or LIXO.search(nome):
            continue
        if i.flag_bits & 1:
            raise Recusado("the .zip has a password", "o .zip tem senha")
        if "" in partes or "." in partes:
            raise Recusado("the .zip has a file with an unsafe path", "o .zip tem um arquivo com caminho inseguro")
        if nome.lower() in vistos:
            raise Recusado("the .zip has the same file twice", "o .zip tem o mesmo arquivo duas vezes")
        vistos.add(nome.lower())
        total += i.file_size
        if i.file_size > MAX_ARQUIVO or total > MAX_TOTAL or len(vistos) > MAX_ARQUIVOS:
            raise Recusado("the .zip is too large", "o .zip é grande demais")
        out[nome] = i
    # everything inside one folder (a Mac or "compress folder"): the folder is dropped
    raizes = {n.split("/")[0] for n in out}
    if "main.tex" not in out and len(raizes) == 1 and all("/" in n for n in out):
        out = {n.split("/", 1)[1]: i for n, i in out.items()}
    if any(n not in out for n in NECESSARIOS):
        raise Recusado("it is not a book of the Azulejo configuration page (main.tex, config.tex and template/ are missing)",
                       "não é um livro da página de configuração do Azulejo (faltam main.tex, config.tex e template/)")
    # .github stays as it is in the repository (the workflow's token cannot change workflows); .git is never written
    return {n: i for n, i in out.items() if n.split("/")[0].lower() != ".github" and ".git" not in n.lower().split("/")}


def extrai(caminho, arquivos, destino):
    """Writes the files in `destino`; the real size is checked too, not only the one the .zip declares."""
    total = 0
    try:
        with zipfile.ZipFile(caminho) as z:
            for nome, info in arquivos.items():
                alvo = destino / PurePosixPath(nome)
                alvo.parent.mkdir(parents=True, exist_ok=True)
                with z.open(info) as de, open(alvo, "wb") as para:
                    while bloco := de.read(2**20):
                        total += len(bloco)
                        if total > MAX_TOTAL:
                            raise Recusado("the .zip is too large", "o .zip é grande demais")
                        para.write(bloco)
    except (zipfile.BadZipFile, OSError, EOFError, NotImplementedError, RuntimeError, ValueError, __import__("zlib").error):
        raise Recusado("the .zip is damaged or incomplete; download it again", "o .zip está danificado ou incompleto; baixe de novo")


def endereco():
    """(owner/name, address of the website on GitHub Pages)."""
    repo = os.environ.get("GITHUB_REPOSITORY", "owner/book")
    dono, nome = repo.split("/", 1)
    site = f"https://{dono.lower()}.github.io/"
    return repo, site if nome.lower() == f"{dono.lower()}.github.io" else site + nome + "/"


def leiame(pasta):
    """Puts the address of the website and the state of the last build in the book's README, after its title."""
    repo, site = endereco()
    pt = re.search(r"^[^%\n]*\\doclanguage\{pt\}", (pasta / "config.tex").read_text(encoding="utf-8", errors="replace"), re.M)
    selo = f"https://github.com/{repo}/actions/workflows/html.yml"
    if pt:
        bloco = (f"**Site:** <{site}>  \n**Estado:** [![Site]({selo}/badge.svg)]({selo})\n\n"
                 "O site leva alguns minutos para aparecer, na primeira vez e depois de cada mudança. Se ele não abrir, confira se em\n"
                 "[Settings → Pages](../../settings/pages) está escrito **Source: GitHub Actions**; se não estava, escolha essa opção e\n"
                 "depois mude qualquer arquivo (por exemplo, `config.tex`): cada mudança publica o site de novo.\n\n"
                 "Para escrever: abra um arquivo de `chapters/`, toque no lápis, mude o texto e confirme em **Commit changes**.\n")
    else:
        bloco = (f"**Website:** <{site}>  \n**State:** [![Site]({selo}/badge.svg)]({selo})\n\n"
                 "The website takes a few minutes to appear, the first time and after each change. If it does not open, check that\n"
                 "[Settings → Pages](../../settings/pages) says **Source: GitHub Actions**; if it did not, choose it and then change any\n"
                 "file (for example, `config.tex`): each change publishes the website again.\n\n"
                 "To write: open a file in `chapters/`, click the pencil, change the text and confirm with **Commit changes**.\n")
    arq = pasta / "README.md"
    s = arq.read_text(encoding="utf-8", errors="replace") if arq.exists() else "# " + repo.split("/")[1] + "\n"
    m = re.match(r"\s*#[^\n]*\n", s)
    corte = m.end() if m else 0
    arq.write_text(s[:corte] + "\n" + bloco + "\n" + s[corte:].lstrip("\n"), encoding="utf-8")


def guarda(zips, arquivos, pasta, ramo):
    """One commit: the files of the book in, the .zip out. False if someone else changed the repository meanwhile."""
    antes = git("rev-parse", "HEAD").stdout.strip()
    for nome in arquivos:
        alvo = Path(nome)
        alvo.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(pasta / nome, alvo)
    git("rm", "-q", "--", *[f":(literal){z}" for z in zips])
    git("add", "-f", "--", *[f":(literal){n}" for n in arquivos])   # -f: the book's .gitignore does not leave files out
    git("-c", "user.name=github-actions[bot]", "-c", "user.email=41898282+github-actions[bot]@users.noreply.github.com",
        "commit", "-q", "-m", f"Azulejo: book opened from {zips[0]}")
    r = git("push", "-q", "origin", f"HEAD:refs/heads/{ramo}", check=False)
    if r.returncode == 0:
        return True
    git("fetch", "-q", "origin", ramo, check=False)
    agora = git("rev-parse", "FETCH_HEAD", check=False).stdout.strip()
    git("reset", "-q", "--hard", antes)
    if agora and agora != antes:
        return False
    print(r.stderr)
    raise Recusado("GitHub did not accept the files of the book (is the branch protected?)",
                   "o GitHub não aceitou os arquivos do livro (o branch está protegido?)")


def main():
    ramo = os.environ.get("GITHUB_REF_NAME") or "main"
    tem_livro = Path("main.tex").exists()
    zips = sorted(p.name for p in Path(".").iterdir() if p.is_file() and p.suffix.lower() == ".zip")
    bons, erros = {}, []
    for z in zips:
        try:
            bons[z] = arquivos_do_zip(z)
        except Recusado as e:
            erros.append((z, *e.args))

    if tem_livro:   # never overwritten; a .zip that is not an Azulejo book is the author's own file
        saida("book", "true")
        if bons:
            z = next(iter(bons))
            saida("problem", "true")
            avisa("error", f"This repository already has a book, so {z} was not opened and nothing was changed. For another book, create "
                           f"another repository. To stop this message, delete {z}.",
                  f"Este repositório já tem um livro, então {z} não foi aberto e nada foi mudado. Para outro livro, crie outro "
                  f"repositório. Para este aviso sumir, apague {z}.")
        return
    saida("book", "false") if not bons else None
    if not zips:
        pastas = [p.parent.name for p in Path(".").glob("*/main.tex")]
        if pastas:
            saida("problem", "true")
            avisa("error", f"The files of the book are inside the folder {pastas[0]}. Delete this folder and upload the .zip itself, without "
                           "unzipping it (on a Mac: right-click the folder, Compress, and upload the .zip it makes).",
                  f"Os arquivos do livro estão dentro da pasta {pastas[0]}. Apague essa pasta e envie o próprio .zip, sem descompactar (no Mac: "
                  "clique com o botão direito na pasta, Comprimir, e envie o .zip criado).")
            return
        avisa("notice", "No book yet. Next step: follow the README of this repository and upload the .zip of the configuration page.",
              "Ainda não há livro. Próximo passo: siga o README deste repositório e envie o .zip da página de configuração.")
        return
    if not bons:
        saida("problem", "true")
        z, en, pt = erros[0]
        avisa("error", f"{z} was not opened: {en}. Nothing was changed. Delete it and upload the .zip of the configuration page again.",
              f"{z} não foi aberto: {pt}. Nada foi mudado. Apague-o e envie de novo o .zip da página de configuração.")
        return
    if len({hashlib.sha256(Path(z).read_bytes()).hexdigest() for z in bons}) > 1:
        saida("book", "false"); saida("problem", "true")
        avisa("error", f"There are {len(bons)} different books here ({', '.join(bons)}). Nothing was changed. Delete all but one.",
              f"Há {len(bons)} livros diferentes aqui ({', '.join(bons)}). Nada foi mudado. Apague todos menos um.")
        return

    z = next(iter(bons))
    try:
        with tempfile.TemporaryDirectory() as d:
            pasta = Path(d)
            extrai(z, bons[z], pasta)
            leiame(pasta)
            feito = guarda(list(bons), [p.relative_to(pasta).as_posix() for p in sorted(pasta.rglob("*")) if p.is_file()], pasta, ramo)
    except Recusado as e:
        saida("book", "false"); saida("problem", "true")
        avisa("error", f"{z} was not opened: {e.args[0]}. Nothing was changed.", f"{z} não foi aberto: {e.args[1]}. Nada foi mudado.")
        return
    saida("book", "true" if feito else "false")
    if feito:
        _, site = endereco()
        avisa("notice", f"Book opened. The website will be at {site}", f"Livro aberto. O site vai ficar em {site}")
    else:
        avisa("notice", "The repository changed meanwhile: the next run opens the book.", "O repositório mudou enquanto isso: a próxima execução abre o livro.")


if __name__ == "__main__":
    main()
