#!/usr/bin/env python3
"""The .zip sent to a new repository is opened safely (open_book.py), with real git repositories in a temporary folder.

    python3 configurator/start/open_book_test.py
"""
import io
import os
import stat
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

SCRIPT = Path(__file__).resolve().parent / "open_book.py"
LIVRO = {"main.tex": b"\\documentclass{template/azulejo}", "config.tex": b"\\doclanguage{pt}\n", "template/azulejo.cls": b"% cls",
         "README.md": "# Meu livro\n\nTexto do autor.\n".encode(), ".gitignore": b"*.pdf\nsite/\n", "chapters/chapter1.tex": b"1",
         "Images/logo.png": b"\x89PNG", "Images/figura.pdf": b"%PDF-", "Images/gr\u00e1fico 1.png": b"\x89PNG",
         ".github/workflows/html.yml": b"from the zip"}
INICIAL = {"README.md": b"start", ".github/workflows/html.yml": b"from the repository", ".github/open_book.py": b"x"}
falhas = 0


def confere(ok, texto):
    global falhas
    if not ok:
        print("FAIL  " + texto)
        falhas += 1


def faz_zip(arquivos, extra=()):
    b = io.BytesIO()
    with zipfile.ZipFile(b, "w", zipfile.ZIP_DEFLATED) as z:
        for n, d in arquivos.items():
            z.writestr(n, d)
        for info, d in extra:
            z.writestr(info, d)
    return b.getvalue()


def git(pasta, *a):
    return subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@example.com", *a], cwd=pasta, check=True, capture_output=True, text=True).stdout


def roda(arquivos, antes_de_enviar=None, vezes=1):
    """Repository with INICIAL + arquivos; runs the script; returns (outputs, {path: content} on the server, commits, text)."""
    with tempfile.TemporaryDirectory() as d:
        d = Path(d)
        git(d, "init", "-q", "--bare", "-b", "main", "srv.git")
        git(d, "clone", "-q", "srv.git", "a")
        a = d / "a"
        git(a, "checkout", "-q", "-B", "main")
        for n, c in {**INICIAL, **arquivos}.items():
            (a / n).parent.mkdir(parents=True, exist_ok=True)
            (a / n).write_bytes(c)
        git(a, "add", "-Af"); git(a, "commit", "-qm", "start"); git(a, "push", "-q", "origin", "main")
        for _ in range(vezes):
            git(d, "clone", "-q", "--depth", "1", f"file://{d}/srv.git", f"b{_}")
            if antes_de_enviar:
                antes_de_enviar(a)
            env = {**os.environ, "GITHUB_OUTPUT": str(d / f"out{_}"), "GITHUB_STEP_SUMMARY": str(d / f"sum{_}"), "GITHUB_REF_NAME": "main",
                   "GITHUB_REPOSITORY": "Ana/calculo-1"}
            r = subprocess.run([sys.executable, str(SCRIPT)], cwd=d / f"b{_}", env=env, capture_output=True, text=True)
            confere(r.returncode == 0, f"the script stopped: {r.stderr[-400:]}")
            ultimo = f"{_}"
        out = dict(l.split("=", 1) for l in (d / f"out{ultimo}").read_text().splitlines()) if (d / f"out{ultimo}").exists() else {}
        git(d, "clone", "-q", "srv.git", "c")
        lidos = {p.relative_to(d / "c").as_posix(): p.read_bytes() for p in (d / "c").rglob("*") if p.is_file() and ".git" not in p.relative_to(d / "c").parts}
        limpo = git(d / f"b{ultimo}", "status", "--porcelain", "--ignored").strip()
        confere(not limpo, f"files left behind in the run: {limpo[:200]}")
        return out, lidos, int(git(d / "c", "rev-list", "--count", "HEAD")), r.stdout


def aberto(nome, zips, **k):
    out, f, n, txt = roda(zips, **k)
    confere(out == {"book": "true"}, f"{nome}: outputs {out} {txt}")
    confere(n == 2, f"{nome}: {n - 1} commits, 1 expected")
    for c, d in LIVRO.items():
        if c.startswith(".github/"):
            confere(f.get(c) == INICIAL[c], f"{nome}: the workflow of the repository was changed")
        elif c == "README.md":
            t = f[c].decode()
            confere(t.startswith("# Meu livro\n") and "https://ana.github.io/calculo-1/" in t and "Texto do autor." in t, f"{nome}: README")
        else:
            confere(f.get(c) == d, f"{nome}: {c} missing or different")
    confere(not any(c.endswith(".zip") for c in f), f"{nome}: the .zip was not removed")
    confere(not any("MACOSX" in c or "DS_Store" in c for c in f), f"{nome}: files of the Mac were kept")
    return f


def recusado(nome, arquivos, palavra, book="false", problem="true"):
    out, f, n, txt = roda(arquivos)
    confere(out == {"book": book, **({"problem": problem} if problem else {})}, f"{nome}: outputs {out}")
    confere(n == 1 and f == {**INICIAL, **arquivos}, f"{nome}: the repository was changed")
    confere(palavra in txt, f"{nome}: message {txt!r}")


def link():
    i = zipfile.ZipInfo("Images/x"); i.create_system = 3; i.external_attr = (stat.S_IFLNK | 0o777) << 16
    return i


def main():
    bom = faz_zip(LIVRO)
    aberto("plain", {"calculo-1.zip": bom})
    aberto("spaces, accents, (1)", {"Cálculo 1 (1).zip": bom})
    aberto("capital extension", {"LIVRO.ZIP": bom})
    aberto("name like an option", {"-rf.zip": bom})
    aberto("inside one folder, made by a Mac", {"Arquivo.zip": faz_zip({**{f"calculo-1/{n}": c for n, c in LIVRO.items()}, "__MACOSX/calculo-1/._main.tex": b"x", "calculo-1/.DS_Store": b"x"})})
    aberto("the same .zip twice", {"calculo-1.zip": bom, "calculo-1 (1).zip": bom})
    aberto("run again after opening", {"calculo-1.zip": bom}, vezes=2)
    f = roda({"calculo-1.zip": bom, "dados.zip": faz_zip({"a.csv": b"1"})})[1]
    confere("main.tex" in f and "dados.zip" in f and "calculo-1.zip" not in f, "a .zip of something else must stay")

    recusado("new repository", {}, "Next step", problem="")
    recusado("two different books", {"a.zip": bom, "b.zip": faz_zip({**LIVRO, "macros.tex": b"2"})}, "2 different books")
    recusado("not Azulejo", {"fotos.zip": faz_zip({"a.jpg": b"1"})}, "not a book")
    recusado("damaged", {"a.zip": bom[:len(bom) // 2]}, "damaged")
    i = bom.index(LIVRO["config.tex"][:0] + b"config.tex") + 12
    recusado("damaged inside", {"a.zip": bom[:i] + bytes([bom[i] ^ 255]) + bom[i + 1:]}, "damaged")
    recusado("empty file", {"a.zip": b""}, "damaged")
    for ruim in ("../fora.tex", "/etc/x", "a/../../x", "C:/x", "..\\x", "a//b", "./x"):
        recusado(f"path {ruim}", {"a.zip": faz_zip({**LIVRO, ruim: b"x"})}, "unsafe path")
    recusado("symbolic link", {"a.zip": faz_zip(LIVRO, [(link(), b"/etc/passwd")])}, "a link")
    recusado("too large", {"a.zip": faz_zip({**LIVRO, "zeros": bytes(96 * 2**20)})}, "too large")
    recusado("same file twice", {"a.zip": faz_zip({**LIVRO, "MAIN.tex": b"x"})}, "twice")
    recusado("file and folder with one name", {"a.zip": faz_zip({**LIVRO, "main.tex/x": b"x"})}, "damaged")
    recusado("unzipped folder", {f"calculo-1/{n}": c for n, c in LIVRO.items()}, "inside the folder")
    livro = {k: v for k, v in LIVRO.items() if not k.startswith(".github/")}
    recusado("second book", {**livro, "main.tex": b"mine", "outro.zip": bom}, "already has a book", book="true")
    recusado("book with a .zip of its own", {**livro, "dados.zip": faz_zip({"a.csv": b"1"})}, "", book="true", problem="")
    recusado("book, no .zip", livro, "", book="true", problem="")

    f = aberto("files of git in the .zip", {"a.zip": faz_zip({**LIVRO, ".git/hooks/pre-commit": b"x", "sub/.GIT/config": b"x"})})
    confere(not any("hooks" in c or ".GIT" in c for c in f), "a .git folder of the .zip was written")

    def muda(a):
        (a / "novo.txt").write_bytes(b"1"); git(a, "add", "-A"); git(a, "commit", "-qm", "edit"); git(a, "push", "-q", "origin", "main")
    out, f, n, txt = roda({"a.zip": bom}, antes_de_enviar=muda)
    confere(out == {"book": "false"} and "a.zip" in f and "novo.txt" in f and "main.tex" not in f, f"changed meanwhile: {out} {sorted(f)}")
    print(f"opening the .zip; {falhas} failure(s).")
    sys.exit(1 if falhas else 0)


if __name__ == "__main__":
    main()
