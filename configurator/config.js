// config.js — writes config.tex, main.tex and html/site.json from the choices of the configuration page.
// Used by the page (in the browser) and by test.py (with node), so both write the same files.
(function (root) {
  "use strict";

  // the defaults of each style: what \bookstyle sets; a choice equal to these is not written (the line stays a comment)
  var STYLES = {
    classic: { palette: "azulejo", coverpattern: "triangles", chapterpattern: "triangles", coverfigure: "none", chapterendfigure: "none" },
    plain:   { palette: "graphite-one", coverpattern: "none", chapterpattern: "none", coverfigure: "none", chapterendfigure: "none" }
  };

  // text typed by the author, safe inside a LaTeX argument
  function tex(s) {
    return String(s == null ? "" : s).trim()
      .replace(/\\/g, "\u0000")
      .replace(/([&%$#_{}])/g, "\\$1")
      .replace(/~/g, "\\textasciitilde{}").replace(/\^/g, "\\textasciicircum{}")
      .replace(/\u0000/g, "\\textbackslash{}")
      .replace(/\s+/g, " ");
  }

  function line(cmd, value, comment, keep) {   // \renewcommand{\cmd}{value}, commented out when it is the default
    var l = "\\renewcommand{\\" + cmd + "}{" + value + "}";
    if (comment) l += "   % " + comment;
    return keep ? l : "% " + l;
  }

  function config(c) {
    var st = STYLES[c.style] || STYLES.classic;
    var pt = c.language === "pt", k = function (en, p) { return pt ? p : en; };
    var authors = (c.authors || []).map(tex).filter(Boolean);
    var out = [];
    out.push(k("% config.tex — the choices of your book. The template (template/) is not edited.",
               "% config.tex — as escolhas do seu livro. O modelo (template/) não é editado."));
    out.push(k("% Made with the Azulejo configuration page. Every option: the appendix \"Reference\" of the template's example.",
               "% Feito na página de configuração do Azulejo. Todas as opções: o apêndice \"Reference\" do exemplo do modelo."));
    out.push("");
    out.push("\\doclanguage{" + (pt ? "pt" : "en") + "}   % " + k("language of the document (PDF and site): en | pt", "idioma do documento (PDF e site): en | pt"));
    out.push("\\renewcommand{\\booktype}{" + (c.booktype === "book" ? "book" : "lectures") + "}  % " +
             k("lectures (each chapter is a \"Lecture\") | book (a \"Chapter\")", "lectures (cada capítulo é uma \"Aula\") | book (um \"Capítulo\")"));
    out.push("\\bookstyle{" + (c.style === "plain" ? "plain" : "classic") + "}  % " +
             k("classic | plain (no tiles, no cover figure, no ornament, one color)", "classic | plain (sem ladrilhos, sem figura na capa, sem ornamento, uma cor)"));
    out.push("");
    out.push("\\addbibresource{biblio.bib}");
    out.push("");
    out.push(k("%%% COLORS (also used by the website) %%%", "%%% CORES (o site também usa) %%%"));
    var pals = "azulejo, forest, graphite, wine, petrol, plum, ink " + k("or", "ou") + " terracotta";
    if (c.palette === "custom" && c.maincolor && c.accentcolor) {
      out.push("\\definecolor{maincolor}{HTML}{" + c.maincolor.replace("#", "").toUpperCase() + "}    % " + k("titles, frames, numbers", "títulos, molduras, números"));
      out.push("\\definecolor{accentcolor}{HTML}{" + c.accentcolor.replace("#", "").toUpperCase() + "}  % " + k("section numbers, marks, links", "números das seções, marcas, links"));
    } else if (c.palette && c.palette !== st.palette) {
      out.push("\\colorpalette{" + c.palette + "}   % " + pals);
    } else {
      out.push("% \\colorpalette{azulejo}   % " + pals);
    }
    out.push(k("% or your own colors: \\definecolor{maincolor}{HTML}{0B2A5B} and \\definecolor{accentcolor}{HTML}{C2410C}",
               "% ou suas cores: \\definecolor{maincolor}{HTML}{0B2A5B} e \\definecolor{accentcolor}{HTML}{C2410C}"));
    out.push("");
    out.push(k("%%% COVER (the website reads it too) %%%", "%%% CAPA (o site também lê) %%%"));
    out.push("\\renewcommand{\\supertitle}{" + tex(c.supertitle) + "}   % " + k("small line above the title (empty = none)", "linha pequena acima do título (vazio = nenhuma)"));
    out.push("\\renewcommand{\\booktitle}{" + (tex(c.title) || k("Title", "Título")) + "}");
    out.push("\\renewcommand{\\booksubtitle}{" + tex(c.subtitle) + "}   % " + k("under the title (empty = none)", "abaixo do título (vazio = nenhum)"));
    out.push("\\renewcommand{\\bookaffiliation}{" + tex(c.affiliation) + "}   % " + k("institution or publisher (empty = none)", "instituição ou editora (vazio = nenhuma)"));
    out.push("\\renewcommand{\\bookauthor}{" + (authors.join(" \\and ") || k("Your Name", "Seu Nome")) + "}   % " +
             k("several: A \\and B (or \\\\ for one per line)", "vários: A \\and B (ou \\\\ para um por linha)"));
    var v = c.version === "none" ? "none" : c.version === "text" ? tex(c.versiontext) || "date" : "date";
    out.push("\\renewcommand{\\bookversion}{" + v + "}    % " + k("date (\"Version: <today>\") | none | any text, e.g. 2nd edition, 2026",
                                                              "date (\"Versão: <hoje>\") | none | qualquer texto, p. ex. 2ª edição, 2026"));
    out.push("\\renewcommand{\\coverlogo}{" + (c.logo || "") + "}  % " + k("image file, e.g. Images/logo.png (empty = none)", "arquivo de imagem, p. ex. Images/logo.png (vazio = nenhum)"));
    out.push("\\renewcommand{\\coverlogosize}{0.6cm}       % " + k("height of the logo", "altura do logo"));
    out.push("");
    out.push(k("%%% FIGURES %%%", "%%% FIGURAS %%%"));
    out.push(k("% patterns: ", "% padrões: ") + "triangles | hat | penrose | hexagons | girih | truchet | cubes | cairo | portuguese | copacabana | band | none | " + k("file.pdf", "arquivo.pdf"));
    out.push(k("% cover figures: hyperbolic | torus | moebius | koch | ... (the appendix \"Reference\" shows them all) | none | file.pdf",
               "% figuras da capa: hyperbolic | torus | moebius | koch | ... (o apêndice \"Reference\" mostra todas) | none | arquivo.pdf"));
    var pos = c.figureposition === "below" ? "below" : "above";
    out.push(line("coverstyle", c.coverstyle === "footer" ? "footer" : "classic", k("classic | footer", "classic (centralizada) | footer (com rodapé)"), c.coverstyle === "footer"));
    out.push(line("coverpattern", c.coverpattern || st.coverpattern, k("cover background", "fundo da capa"), (c.coverpattern || st.coverpattern) !== st.coverpattern));
    out.push(line("coverfigure", c.coverfigure || st.coverfigure, k("the figure of the cover", "a figura da capa"), (c.coverfigure || st.coverfigure) !== st.coverfigure));
    out.push(line("coverfigureposition", pos, k("above | below (the title)", "above (acima) | below (abaixo do título)"), pos === "below"));
    out.push(line("chapterpattern", c.chapterpattern || st.chapterpattern, k("the top of each lecture", "o alto de cada aula"), (c.chapterpattern || st.chapterpattern) !== st.chapterpattern));
    out.push(line("chapterendfigure", c.chapterendfigure || st.chapterendfigure,
      k("end of lecture: cover (= cover figure) | a figure name | none", "fim da aula: cover (= figura da capa) | nome de uma figura | none"),
      (c.chapterendfigure || st.chapterendfigure) !== st.chapterendfigure));
    out.push("");
    out.push(k("% Website, for screen readers: symbols that are functions (\\gamma(t) is read \"gamma of t\"). The PDF does not change.",
               "% Site, para leitores de tela: símbolos que são funções (\\gamma(t) é lido \"gama de t\"). O PDF não muda."));
    out.push("\\functions{f}");
    out.push("\\figureenvironments{}   % " + k("your environments that draw a figure, e.g. \\figureenvironments{signtbl}", "seus ambientes que desenham uma figura, p. ex. \\figureenvironments{signtbl}"));
    out.push("\\figurecommands{}");
    out.push("");
    out.push(k("%%% EXERCISES %%%", "%%% EXERCÍCIOS %%%"));
    out.push("\\renewcommand{\\exerciselabel}{number}   % " + k("number (\"2.1\", in the margin) | word (\"Exercise 2.1.\")", "number (\"2.1\", na margem) | word (\"Exercício 2.1.\")"));
    out.push("\\renewcommand{\\exercisehints}{mark}   % " + k("mark (a small link) | pages (\"Hints, p. 16\")", "mark (um link pequeno) | pages (\"Dicas, p. 16\")"));
    out.push("\\renewcommand{\\exerciseanswers}{show} % " + k("show | hide", "show (mostrar) | hide (esconder)"));
    out.push("");
    out.push(k("%%% ACCESSIBILITY NOTE %%%", "%%% NOTA DE ACESSIBILIDADE %%%"));
    out.push("\\websiteurl{}             % " + k("address of the website (empty: the PDF has no link)", "endereço do site (vazio: o PDF fica sem link)"));
    out.push("\\accessibilitycontact{}   % " + k("e-mail for barriers found by readers (empty: no such sentence)", "e-mail para barreiras encontradas pelos leitores (vazio: sem essa frase)"));
    out.push("\\accessibilitytested{}    % " + k("who tested it and how (empty: \"not yet tested\")", "quem testou e como (vazio: \"ainda não testado\")"));
    out.push("");
    out.push(k("%%% PART PAGES %%%", "%%% PÁGINAS DAS PARTES %%%"));
    out.push("\\renewcommand{\\partstyle}{" + (c.partstyle || "mixed-list") + "}       % mixed-list | mixed | side | dark | numeral | center");
    return out.join("\n") + "\n";
  }

  function main(c) {
    var pt = c.language === "pt", k = function (en, p) { return pt ? p : en; };
    var paper = { a4: "a4paper", letter: "letterpaper" }[c.paper] || "a5paper";
    var opts = ["\t11pt,      % " + k("font size: 10pt, 11pt or 12pt", "tamanho da fonte: 10pt, 11pt ou 12pt"),
                "\t" + paper + ",  % " + k("paper: a5paper, a4paper or letterpaper", "papel: a5paper, a4paper ou letterpaper"),
                "\t" + (c.print ? "twoside" : "oneside") + ",    % " + k("oneside for the screen; twoside for print", "oneside para a tela; twoside para imprimir")];
    if (c.abnt) opts.push("\tabnt,      % " + k("references and captions by the ABNT rules", "referências e legendas pelas normas da ABNT"));
    opts.push("\t% draft,   % " + k("fast PDF to write in: figures as frames, no tiles", "PDF rápido para escrever: figuras como molduras, sem ladrilhos"));
    return [
      k("% main.tex — the structure of your book. Compile with:  latexmk -pdf -shell-escape main.tex",
        "% main.tex — a estrutura do seu livro. Compile com:  latexmk -pdf -shell-escape main.tex"),
      "\\documentclass[", opts.join("\n"), "]{template/azulejo}", "",
      "\\input{config}            % " + k("your choices: language, colors, cover, figures, parts", "suas escolhas: idioma, cores, capa, figuras, partes"),
      "\\input{template/preamble} % " + k("the template (do not edit)", "o modelo (não edite)"),
      "\\input{preamble}          % " + k("your own packages", "seus pacotes"),
      "\\input{macros}            % " + k("your macros and environments, shared with the website", "suas macros e ambientes, usados também pelo site"), "",
      "\\begin{document}", "",
      "\\include{front_matter}    % " + k("cover, copyright page, preface and contents", "capa, verso da capa, prefácio e sumário"),
      "\\enablechapterend         % " + k("small figure at the end of lectures that leave room for it", "figura pequena no fim das aulas que deixam espaço"),
      "\\pagestyle{fancy}", "",
      "\\chapterimage{\\chapterpattern}",
      "\\chapterspaceabove{6.75cm}",
      "\\chapterspacebelow{7.25cm}", "",
      c.parts === false ? "" : "\\part{" + k("First part", "Primeira parte") + "}",
      c.parts === false ? "% " + k("parts: \\part{Name} before the lectures it groups", "partes: \\part{Nome} antes das aulas que ela agrupa") : "", "",
      "\\include{chapters/chapter1}", "",
      "\\include{back_matter}     % " + k("bibliography", "bibliografia"),
      "\\printsymbols             % " + k("list of symbols (\\defsymbol)", "lista de símbolos (\\defsymbol)"), "",
      "\\appendix",
      "\\printhints               % " + k("\"Hints and answers\" (only if there are hints)", "\"Dicas e respostas\" (só se houver dicas)"), "",
      "\\printindex               % " + k("index", "índice remissivo"), "",
      "\\end{document}", ""].join("\n");
  }

  function site(c) {
    var s = { "_comment": "Website settings; every key: README.md of the template." };
    if (c.license) s.license = c.license;
    if (c.icon === "figure") s.icon = "figure";
    else if (c.icon === "file" && c.iconfile) s.icon = c.iconfile;
    else if (c.icontext) s.icon_text = c.icontext;
    if (c.output === "site") s.pdf = false;
    s.lecture_summary = true;
    return JSON.stringify(s, null, 2) + "\n";
  }

  var api = { STYLES: STYLES, tex: tex, config: config, main: main, site: site };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.AzConfig = api;
})(this);
