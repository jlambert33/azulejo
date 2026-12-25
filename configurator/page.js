// page.js — the configuration page of Azulejo: choices, live preview, and the project as a .zip made in the browser.
(function () {
  "use strict";
  var D = window.AZ_DATA || { palettes: {}, tiles: {}, figures: [], version: "" };
  var $ = function (id) { return document.getElementById(id); };

  // ---------------------------------------------------------------- interface texts
  var TXT = {
    pt: { pagetitle: "Começar um livro", choosefile: "Escolher arquivo", choosefiles: "Escolher arquivos", imagesd: "PNG, JPG, PDF, SVG ou TikZ (.tex); vão para Images/", onecolor: "uma cor", basic: "O básico", title: "Título", supertitle: "Linha acima do título", subtitle: "Subtítulo",
      authors: "Autores", addauthor: "+ adicionar autor", language: "Idioma do livro", booktype: "Tipo", lectures: "Notas de aula", book: "Livro",
      style: "Estilo", classic: "Clássico", classicd: "ladrilhos, figura na capa, duas cores", plain: "Limpo", plaind: "sem ladrilhos nem figuras, uma cor",
      more: "Mais opções", mored: "cores, capa, logo, imagens, papel, site", colors: "Cores", maincolor: "Cor principal", accentcolor: "Destaque",
      custom: "minhas cores", cover: "Capa", coverstyle: "Disposição", cclassic: "centralizada", cfooter: "com rodapé (logo e filiação)", affiliation: "Filiação ou editora", affph: "p. ex. Departamento de Matemática, Universidade X",
      version: "Linha da versão", vdate: "a data", vnone: "nenhuma", vtext: "texto:", coverpattern: "Padrão do fundo", coverfigure: "Figura da capa",
      figpos: "Posição da figura", above: "acima do título", below: "abaixo do título", logo: "Logo (PNG, JPG ou PDF)", remove: "remover",
      lectures2: "Aulas", chapterpattern: "Padrão no alto de cada aula", ornament: "a figura da capa, clara, no fim das aulas que deixam espaço",
      partstyle: "Páginas das partes", parts: "Aulas agrupadas em partes", partsyes: "sim, com uma página para cada parte", partsno: "não, as aulas logo depois do sumário", ppart: "Uma parte", partw: "PARTE", firstpart: "Primeira parte", ch1: "Um primeiro capítulo", ch2: "Um segundo capítulo", images: "Imagens do livro", paper: "Papel", size: "Tamanho", letter: "Carta", for: "Para",
      screen: "a tela", printing: "impressão (frente e verso)", abnt: "referências e legendas pelas normas da ABNT",
      website: "Site", output: "O que publicar", both: "PDF e site", siteonly: "só o site", license: "Licença do seu texto",
      nolicense: "nenhuma (todos os direitos reservados)", icon: "Ícone do site e do app instalado", icontext: "Letras (1 ou 2; vazio: iniciais do título)",
      iconfiled: "um PNG ou PDF quadrado", ilet: "letras", ifig: "figura da capa", ifile: "arquivo", figfiled: "sua figura: PNG ou JPG aparece no PDF e no site; PDF, só no PDF", figpdf: "Figura em PDF: aparece só no PDF. Para o site, envie também uma versão PNG ou ponha um SVG de mesmo nome em Images/.", pcover: "Capa", pchapter: "Uma aula",
      approx: "Uma aproximação: o PDF pode quebrar linhas e páginas de outro jeito.", download: "Baixar só o que escolhi (.zip)", downloadall: "Baixar tudo (.zip)",
      downloadd: "<b>Só o que escolhi</b>: menor, com a figura e os padrões escolhidos; para trocar, baixe de novo. <b>Tudo</b>: todas as figuras e padrões, para mudar depois no config.tex.",
      copy: "Copiar o config.tex", share: "Copiar link destas escolhas", showconfig: "Ver o config.tex", none: "nenhum", nonef: "nenhuma",
      band: "faixa", lecture: "Aula", chapter: "Capítulo", definition: "Definição", sametile: "igual à capa",
      copied: "Copiado.", making: "Montando o zip…", done: "Pronto: {f}.", failed: "Não consegui montar o zip ({e}).",
      renamed: "renomeado de {o}", big: "grande ({n} MB): reduza se puder", ignored: "tipo não aceito: {o}",
      contrastlow: "Pouco contraste com o branco: o texto na cor principal fica difícil de ler.",
      next: "<h3>Depois de baixar</h3><ol><li><b>Overleaf:</b> Novo projeto → Enviar projeto → o zip. Compile o <code>main.tex</code>.</li><li><b>Site:</b> ponha os arquivos num repositório do GitHub e ative o Pages (Settings → Pages → GitHub Actions).</li><li>Escreva em <code>chapters/</code>; o <code>README.md</code> do zip explica o resto.</li></ol>",
      deftitle: "Notas de Aula", defauthor: "Seu Nome" },
    en: { pagetitle: "Start a book", choosefile: "Choose a file", choosefiles: "Choose files", imagesd: "PNG, JPG, PDF, SVG or TikZ (.tex); they go in Images/", onecolor: "one color", basic: "The basics", title: "Title", supertitle: "Line above the title", subtitle: "Subtitle",
      authors: "Authors", addauthor: "+ add an author", language: "Language of the book", booktype: "Kind", lectures: "Lecture notes", book: "Book",
      style: "Style", classic: "Classic", classicd: "tiles, a cover figure, two colors", plain: "Plain", plaind: "no tiles or figures, one color",
      more: "More options", mored: "colors, cover, logo, images, paper, website", colors: "Colors", maincolor: "Main color", accentcolor: "Accent",
      custom: "my colors", cover: "Cover", coverstyle: "Layout", cclassic: "centered", cfooter: "with a footer (logo and affiliation)", affiliation: "Affiliation or publisher", affph: "e.g. Department of Mathematics, University X",
      version: "Version line", vdate: "the date", vnone: "none", vtext: "text:", coverpattern: "Background pattern", coverfigure: "Cover figure",
      figpos: "Figure position", above: "above the title", below: "below the title", logo: "Logo (PNG, JPG or PDF)", remove: "remove",
      lectures2: "Lectures", chapterpattern: "Pattern at the top of each lecture", ornament: "the cover figure, light, at the end of lectures that leave room",
      partstyle: "Part pages", parts: "Lectures grouped in parts", partsyes: "yes, with a page for each part", partsno: "no, the lectures straight after the contents", ppart: "A part", partw: "PART", firstpart: "First part", ch1: "A first chapter", ch2: "A second chapter", images: "Images of the book", paper: "Paper", size: "Size", letter: "Letter", for: "For",
      screen: "the screen", printing: "printing (two-sided)", abnt: "references and captions by the ABNT rules (Brazil)",
      website: "Website", output: "What to publish", both: "PDF and website", siteonly: "website only", license: "License of your text",
      nolicense: "none (all rights reserved)", icon: "Icon of the website and of the installed app", icontext: "Letters (1 or 2; empty: initials of the title)",
      iconfiled: "a square PNG or PDF", ilet: "letters", ifig: "cover figure", ifile: "file", figfiled: "your figure: PNG or JPG shows in the PDF and on the site; PDF, only in the PDF", figpdf: "A PDF figure shows only in the PDF. For the site, put a PNG or an SVG of the same name in Images/ too.", pcover: "Cover", pchapter: "A lecture",
      approx: "An approximation: the PDF may break lines and pages differently.", download: "Download only my choices (.zip)", downloadall: "Download everything (.zip)",
      downloadd: "<b>Only my choices</b>: smaller, with the figure and patterns you chose; to change them, download again. <b>Everything</b>: every figure and pattern, to change them later in config.tex.",
      copy: "Copy config.tex", share: "Copy a link to these choices", showconfig: "See config.tex", none: "none", nonef: "none",
      band: "band", lecture: "Lecture", chapter: "Chapter", definition: "Definition", sametile: "same as the cover",
      copied: "Copied.", making: "Making the zip…", done: "Done: {f}.", failed: "Could not make the zip ({e}).",
      renamed: "renamed from {o}", big: "large ({n} MB): make it smaller if you can", ignored: "type not accepted: {o}",
      contrastlow: "Low contrast with white: text in the main color is hard to read.",
      next: "<h3>After the download</h3><ol><li><b>Overleaf:</b> New project → Upload project → the zip. Compile <code>main.tex</code>.</li><li><b>Website:</b> put the files in a GitHub repository and turn on Pages (Settings → Pages → GitHub Actions).</li><li>Write in <code>chapters/</code>; the <code>README.md</code> in the zip explains the rest.</li></ol>",
      deftitle: "Lecture Notes", defauthor: "Your Name" }
  };
  var NOMES = {
    pt: { pal: { azulejo: "azulejo", forest: "floresta", graphite: "grafite", wine: "vinho", petrol: "petróleo", plum: "ameixa", ink: "tinta", terracotta: "terracota" },
      lad: { triangles: "triângulos", hat: "chapéu", penrose: "Penrose", hexagons: "hexágonos", girih: "girih", truchet: "Truchet", cubes: "cubos", cairo: "Cairo", portuguese: "português", copacabana: "Copacabana" },
      fig: { hyperbolic: "plano hiperbólico", torus: "toro", moebius: "faixa de Möbius", koch: "floco de Koch", petersen: "grafo de Petersen", fourier: "série de Fourier",
        binomial: "binomial", lorenz: "atrator de Lorenz", cayley: "tabela de Cayley", riemann: "soma de Riemann", saddle: "sela", pythagoras: "Pitágoras", cone: "cônica",
        sierpinski: "Sierpiński", commutative: "diagrama comutativo", predatorprey: "predador e presa", bst: "árvore binária", lissajous: "Lissajous", spacetime: "espaço-tempo",
        hilbert: "curva de Hilbert", ulam: "espiral de Ulam", trefoil: "nó trevo", pappus: "Pappus", voronoi: "Voronoi", zsquared: "z²", zeta: "função zeta", skewlines: "retas reversas", golden: "razão áurea" },
      parte: { "mixed-list": "misto, com a lista das aulas", mixed: "misto", side: "faixa lateral", dark: "escuro", numeral: "numeral grande", center: "centralizado" } },
    en: { pal: { azulejo: "azulejo", forest: "forest", graphite: "graphite", wine: "wine", petrol: "petrol", plum: "plum", ink: "ink", terracotta: "terracotta" },
      lad: { triangles: "triangles", hat: "hat", penrose: "Penrose", hexagons: "hexagons", girih: "girih", truchet: "Truchet", cubes: "cubes", cairo: "Cairo", portuguese: "Portuguese", copacabana: "Copacabana" },
      fig: { hyperbolic: "hyperbolic plane", torus: "torus", moebius: "Möbius strip", koch: "Koch snowflake", petersen: "Petersen graph", fourier: "Fourier series",
        binomial: "binomial", lorenz: "Lorenz attractor", cayley: "Cayley table", riemann: "Riemann sum", saddle: "saddle", pythagoras: "Pythagoras", cone: "conic section",
        sierpinski: "Sierpiński", commutative: "commutative diagram", predatorprey: "predator and prey", bst: "binary tree", lissajous: "Lissajous", spacetime: "spacetime",
        hilbert: "Hilbert curve", ulam: "Ulam spiral", trefoil: "trefoil knot", pappus: "Pappus", voronoi: "Voronoi", zsquared: "z²", zeta: "zeta function", skewlines: "skew lines", golden: "golden ratio" },
      parte: { "mixed-list": "mixed, with the list of lectures", mixed: "mixed", side: "side band", dark: "dark", numeral: "large numeral", center: "centered" } }
  };
  function nome(tipo, k) { return (NOMES[ui][tipo] || {})[k] || k; }
  var ui = "en";   // English by default; PT in the top bar (and a shared link keeps its language)
  function t(k, v) { var s = (TXT[ui][k] != null ? TXT[ui][k] : TXT.en[k]) || k; if (v) for (var x in v) s = s.replace("{" + x + "}", v[x]); return s; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // ---------------------------------------------------------------- the choices
  var TILES = ["triangles", "hat", "penrose", "hexagons", "girih", "truchet", "cubes", "cairo", "portuguese", "copacabana", "band", "none"];
  var c = { title: "", supertitle: "", subtitle: "", affiliation: "", authors: [""], language: ui, booktype: "lectures", style: "classic",
    palette: "azulejo", maincolor: "#0b2a5b", accentcolor: "#c2410c", coverstyle: "footer", version: "date", versiontext: "",
    coverpattern: "portuguese", coverfigure: "hyperbolic", figureposition: "below", chapterpattern: "same", ornament: true,
    partstyle: "mixed-list", parts: true, paper: "a5", print: false, abnt: false, output: "both", license: "", icon: "letters", icontext: "" };
  var files = { logo: null, icon: null, coverfig: null, images: [] };   // {name (path in the zip), data (Uint8Array), url (for the preview)}
  var touched = {};   // what the author changed by hand, kept when the style changes

  try {   // choices from a shared link
    var h = location.hash.slice(1);
    if (h) { var o = JSON.parse(decodeURIComponent(escape(atob(h)))); for (var k in o) if (k in c) c[k] = o[k]; ui = o.ui || ui; touched = o.touched || {}; }
  } catch (e) { /* a broken link: start from the defaults */ }

  function applyStyle(s) {   // the style sets the visual choices the author did not change by hand
    var def = s === "plain" ? { palette: "graphite-one", coverpattern: "none", chapterpattern: "same", coverfigure: "none", ornament: false }
                            : { palette: "azulejo", coverstyle: "footer", coverpattern: "portuguese", chapterpattern: "same", coverfigure: "hyperbolic", figureposition: "below", ornament: true };   // as the template's example
    for (var k in def) if (!touched[k]) c[k] = def[k];
  }

  // what config.js needs, from the choices of the page
  function choices() {
    var st = c.style === "plain";
    var chp = c.chapterpattern === "same" ? c.coverpattern : c.chapterpattern;
    var o = {
      language: c.language, booktype: c.booktype, style: c.style, title: c.title || t("deftitle"), supertitle: c.supertitle, subtitle: c.subtitle, affiliation: c.affiliation,
      authors: c.authors.filter(function (a) { return a.trim(); }), version: c.version, versiontext: c.versiontext,
      palette: c.palette === "graphite-one" ? (st ? "graphite-one" : "graphite") : c.palette, maincolor: c.maincolor, accentcolor: c.accentcolor,
      coverstyle: c.coverstyle, coverpattern: c.coverpattern, figureposition: c.figureposition,
      coverfigure: c.coverfigure === "file" ? (files.coverfig ? files.coverfig.name : "none") : c.coverfigure,
      chapterpattern: chp, chapterendfigure: c.ornament ? "cover" : "none", partstyle: c.partstyle, parts: c.parts,
      logo: files.logo ? files.logo.name : "", paper: c.paper, print: c.print, abnt: c.abnt, output: c.output, license: c.license,
      icon: c.icon, icontext: c.icontext, iconfile: files.icon ? files.icon.name : ""
    };
    if (!o.authors.length) o.authors = [t("defauthor")];
    return o;
  }

  // colors of the preview
  function colors() {
    if (c.palette === "custom") return [c.maincolor, c.accentcolor];
    if (c.palette === "graphite-one") { var g = D.palettes.graphite || ["2B2D42", "C1121F"]; return ["#" + g[0], c.style === "plain" ? "#" + g[0] : "#" + g[1]]; }
    var p = D.palettes[c.palette] || D.palettes.azulejo || ["0B2A5B", "C2410C"];
    return ["#" + p[0], "#" + p[1]];
  }

  // ---------------------------------------------------------------- figures (loaded on demand)
  var figCache = {};
  function figSvg(n, cb) {
    if (!n || n === "none") return cb("");
    if (n === "file") {   // the book's own figure: shown if it is an image the browser can draw; a PDF only by name
      var f = files.coverfig;
      return cb(!f ? "" : f.url ? '<img class="fig-arq" alt="" src="' + f.url + '">' : '<span class="fig-nome">' + esc(f.orig) + "</span>");
    }
    if (figCache[n] != null) return cb(figCache[n]);
    fetch("figs/" + n + ".svg").then(function (r) { return r.ok ? r.text() : ""; }).then(function (s) { figCache[n] = s; cb(s); }, function () { cb(""); });
  }

  // ---------------------------------------------------------------- preview
  function tileSvg(n) { return n === "band" ? "" : (D.tiles[n] || ""); }
  function logoHtml(where) {
    if (!files.logo) return "";
    if (files.logo.url) return '<img class="logo" alt="" src="' + files.logo.url + '">';
    return '<span class="logo-pdf">' + esc(files.logo.name.split("/").pop()) + "</span>";
  }
  function authorsHtml() {
    var a = choices().authors.map(esc);
    var e = c.language === "pt" ? "e" : "and";
    var txt = a.length < 2 ? a.join("") : a.slice(0, -1).map(function (x, i) { return "<span>" + x + (i < a.length - 2 ? "," : "") + "</span>"; }).join(" ") + " " + e + " <span>" + a[a.length - 1] + "</span>";
    var n = a.join(", ").length;
    return '<p class="aut' + (n > 70 ? " l2" : n > 36 ? " l1" : "") + '">' + txt + "</p>";
  }
  function preview() {
    var col = colors(), root = document.documentElement;
    root.style.setProperty("--p-tit", col[0]); root.style.setProperty("--p-dest", col[1]);
    var o = choices(), pt = c.language === "pt";
    var cls = "pagina" + (c.paper === "a4" ? " a4" : c.paper === "letter" ? " letter" : "");
    // cover
    var capa = $("pcover"); capa.className = cls;
    var footer = c.coverstyle === "footer";
    var topo = c.coverpattern === "band" ? '<div class="pg-faixa"></div>' : c.coverpattern !== "none" ? '<div class="pg-lad topo-lad">' + tileSvg(c.coverpattern) + "</div>" : "";
    var baixo = !footer && c.coverpattern !== "none" && c.coverpattern !== "band" && c.coverfigure !== "none" ? '<div class="pg-lad baixo-lad">' + tileSvg(c.coverpattern) + "</div>" : "";
    var ver = c.version === "none" ? "" : '<p class="ver">' + (c.version === "text" && c.versiontext ? esc(c.versiontext) : (pt ? "Versão: " : "Version: ") + new Date().toLocaleDateString(pt ? "pt-BR" : "en-US", { day: "numeric", month: "long", year: "numeric" })) + "</p>";
    var texto = (footer ? "" : logoHtml()) + (o.supertitle ? '<p class="sup">' + esc(o.supertitle) + "</p>" : "") + '<p class="tit">' + esc(o.title) + "</p>" +
      (o.subtitle && (!footer || o.affiliation) ? '<p class="subt">' + esc(o.subtitle) + "</p>" : "") + authorsHtml() +
      (!footer && o.affiliation ? '<p class="afil">' + esc(o.affiliation) + "</p>" : "") + ver;
    var top = c.coverpattern === "none" ? 30 : c.coverpattern === "band" ? 22 : 24;
    capa.innerHTML = topo + baixo + '<div class="pg-capa" style="padding-top:' + top + 'cqw"><div class="fig" id="pfig1"></div>' + texto + '<div class="fig" id="pfig2"></div></div>' +
      (footer ? '<div class="pg-rodape"><span>' + logoHtml() + "</span><span>" + esc(o.affiliation || o.subtitle || "") + "</span></div>" : "");
    var fslot = c.figureposition === "above" ? "pfig1" : "pfig2";
    $(fslot === "pfig1" ? "pfig2" : "pfig1").remove();
    figSvg(c.coverfigure, function (s) { var el = $(fslot); if (el) { el.innerHTML = s; if (!s) el.remove(); } });
    // lecture opening
    var cap = $("pchapter"); cap.className = cls;
    var chp = o.chapterpattern;
    var faixa = chp === "band" ? '<div class="pg-faixa"></div>' : chp !== "none" ? '<div class="pg-lad topo-lad">' + tileSvg(chp) + "</div>" : "";
    var y = chp === "none" ? 13 : chp === "band" ? 22 : 27;
    var rot = c.booktype === "book" ? t("chapter") : t("lecture");
    var bar = '<i></i><i></i><i class="c"></i>';
    cap.innerHTML = faixa + '<div class="pg-cap" style="top:' + y + 'cqw"><div class="pg-cab"><span class="num">1</span><div><p class="rot">' + esc(rot) + '</p><p class="ct">' +
      (pt ? "Um primeiro capítulo" : "A first chapter") + '</p></div></div><div class="pg-txt"><div class="pg-sec"><span>1.1</span>' + (pt ? "Definições e resultados" : "Definitions and results") +
      "</div>" + bar + bar + '<div class="pg-def"><b>' + t("definition") + " 1.1</b>" + bar + "</div>" + bar + "<i></i><i class=\"c\"></i></div></div>";
    // part page
    $("ppartf").hidden = !c.parts; $("partstylel").hidden = !c.parts;
    document.querySelector(".previas").classList.toggle("duas", !c.parts);
    if (c.parts) { var pp = $("ppart"); pp.className = cls; pp.innerHTML = partHtml(c.partstyle); }
    // config
    $("configtext").textContent = AzConfig.config(o);
    $("mainview") && ($("mainview").textContent = AzConfig.main(o));
  }

  function partHtml(st) {   // the part page in the style chosen, drawn after the PDF of each style
    var rot = '<p class="rot">' + t("partw") + "</p>", num = '<p class="num">I</p>', tit = '<p class="tit">' + esc(t("firstpart")) + "</p>";
    var lista = "<ol><li><b>1</b><span>" + esc(t("ch1")) + "</span><i>2</i></li><li><b>2</b><span>" + esc(t("ch2")) + "</span><i>3</i></li></ol>";
    if (st === "mixed") return '<div class="pp"><div class="bloco" style="top:46cqw">' + rot + num + tit + "</div></div>";
    if (st === "side") return '<div class="pp pp-side"><span class="nside">I</span><div class="bloco"><p class="rot">' + t("partw") + " I</p>" + tit + lista + "</div></div>";
    if (st === "dark") return '<div class="pp pp-dark"><div class="bloco"><span class="barra"></span>' + tit + lista + "</div></div>";
    if (st === "numeral") return '<div class="pp pp-num"><span class="grande"></span><div class="bloco">' + tit + lista + "</div></div>";
    if (st === "center") return '<div class="pp pp-center"><div class="bloco" style="top:46cqw">' + rot + num + '<span class="linha"></span>' + tit + "</div></div>";
    return '<div class="pp"><div class="bloco" style="top:28cqw">' + rot + num + tit + '</div><div class="pp-lista">' + lista + "</div></div>";   // mixed-list
  }

  // ---------------------------------------------------------------- form
  function radios(name) { return [].slice.call(document.querySelectorAll('input[name="' + name + '"]')); }
  function bindRadio(name, conv) {
    radios(name).forEach(function (r) {
      r.checked = String(c[name]) === r.value || (conv && String(conv(c[name])) === r.value);
      r.addEventListener("change", function () { if (!r.checked) return; c[name] = conv ? r.value === "1" : r.value; touched[name] = true;
        if (name === "style") applyStyle(r.value); if (name === "language" || name === "booktype") defaults(); sync(); });
    });
  }
  function bindText(id, key) { var el = $(id); el.value = c[key || id]; el.addEventListener("input", function () { c[key || id] = el.value; touched[key || id] = true; preview(); }); }
  function defaults() {   // placeholders that follow the language and the kind of book
    var pt = c.language === "pt";
    if (!touched.supertitle) { c.supertitle = c.booktype === "book" ? "" : (pt ? "Notas de aula" : "Lecture notes"); $("supertitle").value = c.supertitle; }
    $("title").placeholder = t("deftitle"); $("affiliation").placeholder = t("affph");
  }
  function authorsUi() {
    var box = $("authors"); box.innerHTML = "";
    c.authors.forEach(function (a, i) {
      var d = document.createElement("div"); d.className = "autor";
      d.innerHTML = '<input maxlength="80" placeholder="' + esc(t("defauthor")) + '" aria-label="' + esc(t("authors")) + " " + (i + 1) + '">' +
        (c.authors.length > 1 ? '<button type="button" aria-label="' + esc(t("remove")) + '">×</button>' : "");
      var inp = d.querySelector("input"); inp.value = a;
      inp.addEventListener("input", function () { c.authors[i] = inp.value; preview(); });
      var b = d.querySelector("button"); if (b) b.addEventListener("click", function () { c.authors.splice(i, 1); authorsUi(); preview(); });
      box.appendChild(d);
    });
  }
  function pressed(box, attr, val) { box.querySelectorAll("[" + attr + "]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute(attr) === val)); }); }
  function palettesUi() {
    var box = $("palettes"), h = "";
    var lista = Object.keys(D.palettes);
    if (c.style === "plain") h += '<button type="button" class="pal" data-pal="graphite-one"><i style="background:#' + (D.palettes.graphite || ["2B2D42"])[0] + '"></i>' + esc(nome("pal", "graphite")) + " · " + t("onecolor") + "</button>";
    lista.forEach(function (n) { var p = D.palettes[n]; h += '<button type="button" class="pal" data-pal="' + n + '" title="' + n + '"><i style="background:linear-gradient(135deg,#' + p[0] + ' 55%,#' + p[1] + ' 55%)"></i>' + esc(nome("pal", n)) + "</button>"; });
    h += '<button type="button" class="pal" data-pal="custom"><i style="background:conic-gradient(red,yellow,lime,cyan,blue,magenta,red)"></i>' + t("custom") + "</button>";
    box.innerHTML = h;
    box.querySelectorAll(".pal").forEach(function (b) { b.addEventListener("click", function () { c.palette = b.getAttribute("data-pal"); touched.palette = true; sync(); }); });
    pressed(box, "data-pal", c.palette);
    $("custom").hidden = c.palette !== "custom";
  }
  function tilesUi(id, key, withSame) {
    var box = $(id), h = "";
    if (withSame) h += '<button type="button" class="amostra" data-v="same"><span>' + t("sametile") + "</span></button>";
    TILES.forEach(function (n) {
      var lbl = n === "none" ? t("none") : n === "band" ? t("band") : nome("lad", n);
      var vis = n === "band" ? '<svg viewBox="0 0 22 10"><rect width="22" height="7" fill="var(--p-tit)"/><rect y="7" width="22" height="1" fill="var(--p-dest)"/></svg>' : n === "none" ? "" : D.tiles[n] || "";
      h += '<button type="button" class="amostra" data-v="' + n + '">' + vis + "<span>" + esc(lbl) + "</span></button>";
    });
    box.innerHTML = h;
    box.querySelectorAll(".amostra").forEach(function (b) { b.addEventListener("click", function () { c[key] = b.getAttribute("data-v"); touched[key] = true; sync(); }); });
    pressed(box, "data-v", c[key]);
  }
  function figuresUi() {
    var box = $("coverfigure"), h = '<button type="button" class="amostra" data-v="none"><span>' + t("nonef") + "</span></button>";
    D.figures.forEach(function (n) { h += '<button type="button" class="amostra" data-v="' + n + '" title="' + n + '"><span class="svg"></span><span>' + esc(nome("fig", n)) + "</span></button>"; });
    var f = files.coverfig;
    h += '<label class="amostra" data-v="file" title="' + esc(t("figfiled")) + '"><input type="file" id="coverfigfile" accept=".png,.jpg,.jpeg,.pdf" class="oculto">' +
      (f && f.url ? '<img class="fig-arq" alt="" src="' + f.url + '">' : '<span class="svg mais">+</span>') + "<span>" + esc(f ? f.orig : t("ifile")) + "</span></label>";
    box.innerHTML = h;
    box.querySelectorAll("button.amostra").forEach(function (b) {
      b.addEventListener("click", function () { c.coverfigure = b.getAttribute("data-v"); touched.coverfigure = true; sync(); });
    });
    box.querySelector('label[data-v="file"]').addEventListener("click", function (e) {   // already chosen: a click selects it again
      if (files.coverfig && c.coverfigure !== "file" && e.target.tagName !== "INPUT") { e.preventDefault(); c.coverfigure = "file"; sync(); }
    });
    $("coverfigfile").addEventListener("change", function () {
      var arq = this.files[0]; if (!arq) return;
      var ext = (arq.name.match(/\.[A-Za-z0-9]+$/) || [""])[0].toLowerCase().replace(".jpeg", ".jpg");
      readFile(arq, function (d) {
        files.coverfig = { name: "Images/cover-figure" + ext, orig: arq.name, data: d, url: /\.(png|jpg)$/.test(ext) ? URL.createObjectURL(arq) : "" };
        c.coverfigure = "file"; touched.coverfigure = true; figuresUi(); loadFigureThumbs(); sync();
      });
    });
    pressed(box, "data-v", c.coverfigure);
    $("figfilenote").hidden = !(files.coverfig && c.coverfigure === "file" && !files.coverfig.url);
  }
  function loadFigureThumbs() {   // only when "More options" is opened: the figures weigh about 2 MB in all
    $("coverfigure").querySelectorAll(".amostra .svg").forEach(function (s) {
      var n = s.parentNode.getAttribute("data-v"); figSvg(n, function (svg) { s.outerHTML = svg; });
    });
  }
  function iconsUi() {
    var box = $("icons"), letras = c.icontext || initials();
    var fig = c.coverfigure !== "none" && (c.coverfigure !== "file" || files.coverfig) ? '<span class="ico" id="icofig"></span>' : "";
    var file = files.icon && files.icon.url ? '<span class="ico"><img alt="" src="' + files.icon.url + '"></span>' : '<span class="ico">…</span>';
    box.innerHTML = '<button type="button" class="icone" data-v="letters"><span class="ico ico-letras"><span><span class="l1">' + esc(letras.charAt(0)) + '</span><span class="l2">' + esc(letras.slice(1)) + "</span></span></span>" + t("ilet") + "</button>" +
      (fig ? '<button type="button" class="icone" data-v="figure">' + fig + t("ifig") + "</button>" : "") +
      '<button type="button" class="icone" data-v="file">' + file + t("ifile") + "</button>";
    if (fig) figSvg(c.coverfigure, function (s) { var e = $("icofig"); if (e) e.innerHTML = s; });
    if (c.icon === "figure" && !fig) c.icon = "letters";
    box.querySelectorAll(".icone").forEach(function (b) { b.addEventListener("click", function () { c.icon = b.getAttribute("data-v"); iconsUi(); }); });
    pressed(box, "data-v", c.icon);
    $("icontext").placeholder = initials();
    $("icontextl").hidden = c.icon !== "letters"; $("iconfilel").hidden = c.icon !== "file";
  }
  function initials() {
    var w = (c.title || t("deftitle")).replace(/[^\p{L}\p{N}\s]/gu, "").split(/\s+/).filter(function (x) { return x.length > 2; });
    return ((w[0] || "A")[0] + (w[1] ? w[1][0] : "")).toUpperCase();   // as build.py: the initials of the title, upper case
  }
  function contrast() {
    var el = $("contrast");
    if (c.palette !== "custom") { el.hidden = true; return; }
    var lum = function (hx) { var v = [1, 3, 5].map(function (i) { var x = parseInt(hx.substr(i, 2), 16) / 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); });
      return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
    var r = 1.05 / (lum(c.maincolor) + .05);
    el.hidden = r >= 4.5; el.textContent = t("contrastlow");
  }
  function sync() {
    palettesUi(); tilesUi("coverpattern", "coverpattern"); tilesUi("chapterpattern", "chapterpattern", true); figuresUi(); iconsUi();
    radios("style").forEach(function (r) { r.checked = r.value === c.style; });
    $("partstyle").innerHTML = ["mixed-list", "mixed", "side", "dark", "numeral", "center"].map(function (k) { return '<option value="' + k + '">' + esc(nome("parte", k)) + "</option>"; }).join("");
    $("ornament").checked = c.ornament; $("partstyle").value = c.partstyle;
    contrast(); preview();
    if ($("mais").open) loadFigureThumbs();
  }
  function texts() {
    document.documentElement.lang = ui === "pt" ? "pt-BR" : "en";
    document.querySelectorAll("[data-t]").forEach(function (el) { el.textContent = t(el.getAttribute("data-t")); });
    document.querySelectorAll("[data-ui]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-ui") === ui)); });
    document.title = "Azulejo — " + t("pagetitle");
    $("next").innerHTML = t("next"); $("downloadd").innerHTML = t("downloadd");
    defaults(); authorsUi();
  }

  // ---------------------------------------------------------------- uploads
  function cleanName(n) {   // the build accepts letters, digits, - and _ only: "Gráfico 1.png" -> "Grafico-1.png"
    var m = n.match(/^(.*?)(\.[A-Za-z0-9]+)?$/), base = m[1], ext = (m[2] || "").toLowerCase();
    base = base.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "image";
    return base + ext;
  }
  function readFile(f, cb) { var r = new FileReader(); r.onload = function () { cb(new Uint8Array(r.result)); }; r.readAsArrayBuffer(f); }
  var OK = /\.(png|jpe?g|pdf|svg|tex)$/i;
  function addImages(list) {
    [].slice.call(list).forEach(function (f) {
      if (!OK.test(f.name)) { files.images.push({ bad: true, orig: f.name }); return imagesUi(); }
      var n = cleanName(f.name), base = n, k = 2;
      while (files.images.some(function (x) { return x.name === "Images/" + n; })) n = base.replace(/(\.[a-z0-9]+)?$/, "-" + (k++) + "$1");
      readFile(f, function (d) { files.images.push({ name: "Images/" + n, data: d, orig: f.name, size: f.size }); imagesUi(); });
    });
  }
  function imagesUi() {
    $("imagelist").innerHTML = files.images.map(function (x, i) {
      if (x.bad) return '<li class="aviso">' + esc(t("ignored", { o: x.orig })) + "</li>";
      var nota = [];
      if (x.orig !== x.name.slice(7)) nota.push(esc(t("renamed", { o: x.orig })));
      if (x.size > 2e6) nota.push('<span class="aviso">' + esc(t("big", { n: (x.size / 1e6).toFixed(1) })) + "</span>");
      return '<li><code>' + esc(x.name) + "</code> " + nota.join(" · ") + ' <button type="button" class="link" data-i="' + i + '">' + t("remove") + "</button></li>";
    }).join("");
    $("imagelist").querySelectorAll("button").forEach(function (b) { b.addEventListener("click", function () { files.images.splice(+b.getAttribute("data-i"), 1); imagesUi(); }); });
  }
  function single(input, key, dest, after) {
    input.addEventListener("change", function () {
      var f = input.files[0]; if (!f) return;
      var ext = (f.name.match(/\.[A-Za-z0-9]+$/) || [""])[0].toLowerCase().replace(".jpeg", ".jpg");
      readFile(f, function (d) {
        files[key] = { name: dest + ext, data: d, url: /\.(png|jpg)$/.test(ext) ? URL.createObjectURL(f) : "" };
        if (key === "logo") $("logoname").textContent = f.name;
        after(); preview();
      });
    });
  }

  // ---------------------------------------------------------------- zip (adds files to the project zip made by the build)
  var CRC = (function () { var t = new Uint32Array(256); for (var n = 0; n < 256; n++) { var x = n; for (var k = 0; k < 8; k++) x = x & 1 ? 0xEDB88320 ^ (x >>> 1) : x >>> 1; t[n] = x >>> 0; } return t; })();
  function crc32(d) { var x = 0xFFFFFFFF; for (var i = 0; i < d.length; i++) x = CRC[(x ^ d[i]) & 255] ^ (x >>> 8); return (x ^ 0xFFFFFFFF) >>> 0; }
  function zipWith(base, extra, keep) {   // keep(name): the entries of the base zip to keep (all, without it)
    var dv = new DataView(base.buffer, base.byteOffset, base.byteLength), e = base.length - 22;
    while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) throw new Error("not a zip");
    var count0 = dv.getUint16(e + 10, true), cdSize0 = dv.getUint32(e + 12, true), cdOff0 = dv.getUint32(e + 16, true);
    var dec = new TextDecoder(), keptL = [], keptC = [], p = cdOff0, pos = 0;
    for (var i = 0; i < count0; i++) {   // each central entry: copy its local record and fix its offset
      var nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), cs = dv.getUint32(p + 20, true);
      var lo = dv.getUint32(p + 42, true), name = dec.decode(base.subarray(p + 46, p + 46 + nl)), size = 46 + nl + xl + cl;
      if (!keep || keep(name)) {
        var ln = 30 + dv.getUint16(lo + 26, true) + dv.getUint16(lo + 28, true) + cs;
        keptL.push(base.subarray(lo, lo + ln));
        var ce = base.slice(p, p + size); new DataView(ce.buffer).setUint32(42, pos, true); keptC.push(ce);
        pos += ln;
      }
      p += size;
    }
    var count = keptC.length, cdSize = keptC.reduce(function (s, x) { return s + x.length; }, 0), cdOff = pos;
    var now = new Date(), time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1),
        date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
    var enc = new TextEncoder(), locals = [], centrals = [], off = cdOff;
    extra.forEach(function (f) {
      var name = enc.encode(f.name), data = typeof f.data === "string" ? enc.encode(f.data) : f.data, crc = crc32(data);
      var lh = new Uint8Array(30 + name.length), l = new DataView(lh.buffer);
      l.setUint32(0, 0x04034b50, true); l.setUint16(4, 20, true); l.setUint16(6, 0x0800, true); l.setUint16(8, 0, true);
      l.setUint16(10, time, true); l.setUint16(12, date, true); l.setUint32(14, crc, true); l.setUint32(18, data.length, true);
      l.setUint32(22, data.length, true); l.setUint16(26, name.length, true); lh.set(name, 30);
      var ch = new Uint8Array(46 + name.length), cv = new DataView(ch.buffer);
      cv.setUint32(0, 0x02014b50, true); cv.setUint16(4, 20, true); cv.setUint16(6, 20, true); cv.setUint16(8, 0x0800, true);
      cv.setUint16(12, time, true); cv.setUint16(14, date, true); cv.setUint32(16, crc, true); cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true); cv.setUint16(28, name.length, true); cv.setUint32(38, (0o100644 << 16) >>> 0, true); cv.setUint32(42, off, true); ch.set(name, 46);
      locals.push(lh, data); centrals.push(ch); off += lh.length + data.length;
    });
    var newCd = centrals.reduce(function (s, x) { return s + x.length; }, 0);
    var end = new Uint8Array(22), ev = new DataView(end.buffer);
    ev.setUint32(0, 0x06054b50, true); ev.setUint16(8, count + extra.length, true); ev.setUint16(10, count + extra.length, true);
    ev.setUint32(12, cdSize + newCd, true); ev.setUint32(16, off, true);
    return new Blob(keptL.concat(locals, keptC, centrals, [end]), { type: "application/zip" });
  }
  function project() {
    var o = choices(), out = [
      { name: "config.tex", data: AzConfig.config(o) }, { name: "main.tex", data: AzConfig.main(o) }, { name: "html/site.json", data: AzConfig.site(o) }];
    if (files.logo) out.push(files.logo);
    if (files.coverfig && c.coverfigure === "file") out.push(files.coverfig);
    if (files.icon && c.icon === "file") out.push(files.icon);
    files.images.forEach(function (x) { if (!x.bad) out.push(x); });
    return out;
  }
  function leanKeep() {   // "only what I chose": the figure and the patterns chosen, not the others nor their generators
    var o = choices(), figs = {}, tiles = {};
    [o.coverfigure].forEach(function (n) { figs[n] = 1; });
    [o.coverpattern, o.chapterpattern].forEach(function (n) { tiles[n] = 1; });
    return function (name) {
      var m = name.match(/^template\/figures\/(.+)\.(tex|py)$/);
      if (!m || m[1] === "figures") return true;
      if (m[2] === "py") return false;
      var tl = m[1].match(/^tiles-(.+)$/);
      return tl ? !!tiles[tl[1]] : !!figs[m[1]];
    };
  }
  function slug(s) { return (cleanName((s || "book").slice(0, 40)).toLowerCase() || "book").replace(/\.$/, ""); }
  function download(lean) {
    var b = $(lean ? "download" : "downloadall"); b.disabled = true; $("status").textContent = t("making");
    fetch("azulejo-start-" + (c.language === "pt" ? "pt" : "en") + ".zip").then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then(function (buf) {
        var blob = zipWith(new Uint8Array(buf), project(), lean ? leanKeep() : null), nome = slug(c.title || t("deftitle")) + ".zip";
        var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nome; document.body.appendChild(a); a.click(); a.remove();
        $("status").textContent = t("done", { f: nome + " (" + (blob.size / 1e6).toFixed(1) + " MB)" });
      }).catch(function (e) { $("status").textContent = t("failed", { e: e.message }); })
      .then(function () { b.disabled = false; });
  }
  function copy(txt) {
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { $("status").textContent = t("copied"); }, function () { window.prompt("", txt); });
  }

  // ---------------------------------------------------------------- start
  texts();
  bindText("title"); bindText("supertitle"); bindText("subtitle"); bindText("affiliation"); bindText("versiontext");
  $("title").addEventListener("input", function () { if (!c.icontext) iconsUi(); });
  bindRadio("language"); bindRadio("booktype"); bindRadio("style"); bindRadio("coverstyle"); bindRadio("version"); bindRadio("figureposition");
  bindRadio("paper"); bindRadio("print", function (v) { return v ? 1 : 0; }); bindRadio("output");
  $("addauthor").addEventListener("click", function () { c.authors.push(""); authorsUi(); var l = $("authors").querySelectorAll("input"); l[l.length - 1].focus(); });
  ["maincolor", "accentcolor"].forEach(function (k) { var el = $(k); el.value = c[k]; el.addEventListener("input", function () { c[k] = el.value; contrast(); preview(); }); });
  $("ornament").addEventListener("change", function () { c.ornament = $("ornament").checked; touched.ornament = true; preview(); });
  bindRadio("parts", function (v) { return v ? 1 : 0; });
  $("partstyle").addEventListener("change", function () { c.partstyle = $("partstyle").value; preview(); });
  $("abnt").checked = c.abnt; $("abnt").addEventListener("change", function () { c.abnt = $("abnt").checked; preview(); });
  $("license").value = c.license; $("license").addEventListener("change", function () { c.license = $("license").value; });
  $("icontext").value = c.icontext; $("icontext").addEventListener("input", function () { c.icontext = $("icontext").value.trim(); iconsUi(); });
  single($("logo"), "logo", "Images/logo", function () { $("nologo").hidden = false; });
  $("nologo").addEventListener("click", function () { files.logo = null; $("logo").value = ""; $("logoname").textContent = ""; $("nologo").hidden = true; preview(); });
  single($("iconfile"), "icon", "Images/icon", function () { c.icon = "file"; iconsUi(); });
  $("images").addEventListener("change", function () { addImages($("images").files); $("images").value = ""; });
  $("mais").addEventListener("toggle", function () { if ($("mais").open) loadFigureThumbs(); });
  $("download").addEventListener("click", function () { download(true); });
  $("downloadall").addEventListener("click", function () { download(false); });
  $("copyconfig").addEventListener("click", function () { copy(AzConfig.config(choices())); });
  $("share").addEventListener("click", function () {
    var o = JSON.parse(JSON.stringify(c)); o.ui = ui; o.touched = touched;
    copy(location.href.split("#")[0] + "#" + btoa(unescape(encodeURIComponent(JSON.stringify(o)))));
  });
  document.querySelectorAll("[data-ui]").forEach(function (b) { b.addEventListener("click", function () { ui = b.getAttribute("data-ui"); texts(); sync(); }); });
  sync();
})();
