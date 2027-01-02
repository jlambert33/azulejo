// page.js — the configuration page of Azulejo: choices, live preview, and the project as a .zip made in the browser.
(function () {
  "use strict";
  var D = window.AZ_DATA || { palettes: {}, tiles: {}, figures: [], version: "" };
  var $ = function (id) { return document.getElementById(id); };

  // ---------------------------------------------------------------- interface texts
  // a key ending in _b is used instead of the plain one when the kind of book is "book" (chapters, not lectures)
  var TXT = {
    pt: { pagetitle: "Começar um livro", lead: "Escolha o título e a aparência, veja as páginas e baixe um .zip pronto para o Overleaf ou o GitHub. Tudo pode ser mudado depois.",
      uilang: "Idioma da página", previewa: "Prévia", choosefile: "Escolher arquivo", choosefiles: "Escolher arquivos", imagesd: "PNG, JPG, PDF, SVG ou figura TikZ (.tex); vão para a pasta Images/", onecolor: "uma cor",
      basic: "O básico", title: "Título", supertitle: "Linha acima do título", subtitle: "Subtítulo",
      authors: "Autores", addauthor: "+ adicionar autor", removeauthor: "Remover autor {n}", language: "Idioma do livro", booktype: "Tipo de livro", lectures: "Notas de aula", book: "Livro",
      style: "Estilo", classic: "Clássico", classicd: "ladrilhos, figura na capa, duas cores", plain: "Limpo", plaind: "sem ladrilhos nem figuras, uma cor",
      kept: "Este estilo mantém o que você escolheu à mão em “Mais opções”.", keptreset: "voltar ao padrão do estilo",
      more: "Mais opções", mored: "cores, capa, logo, imagens, papel, site", colors: "Cores", maincolor: "Cor principal", accentcolor: "Destaque",
      custom: "minhas cores", cover: "Capa", coverstyle: "Disposição", cclassic: "centralizada", cfooter: "com rodapé (logo e instituição)", affiliation: "Instituição ou editora", affph: "p. ex. Departamento de Matemática, Universidade X",
      version: "Linha da versão", vdate: "a data", vnone: "nenhuma", vtext: "texto:", vtexta: "Texto da versão", coverpattern: "Padrão do fundo", coverfigure: "Figura da capa",
      figpos: "Posição da figura", above: "acima do título", below: "abaixo do título", logo: "Logo (PNG, JPG ou PDF)", remove: "remover",
      lectures2: "Aulas", lectures2_b: "Capítulos", chapterpattern: "Padrão no alto de cada aula", chapterpattern_b: "Padrão no alto de cada capítulo",
      ornament: "repetir a figura da capa, em tom claro, no fim das aulas que tiverem espaço", ornament_b: "repetir a figura da capa, em tom claro, no fim dos capítulos que tiverem espaço",
      partstyle: "Páginas das partes", parts: "Aulas agrupadas em partes", parts_b: "Capítulos agrupados em partes", partsyes: "sim, com uma página para cada parte",
      partsno: "não, as aulas logo depois do sumário", partsno_b: "não, os capítulos logo depois do sumário",
      ppart: "Uma parte", partw: "PARTE", firstpart: "Primeira parte", ch1: "Um primeiro capítulo", ch2: "Um segundo capítulo", images: "Imagens do livro", paper: "Papel", size: "Tamanho", letter: "Carta", for: "Feito para",
      screen: "leitura na tela", printing: "impressão (frente e verso)", abnt: "referências e legendas pelas normas da ABNT (normas técnicas brasileiras)",
      website: "Site", output: "O que publicar", both: "PDF e site", siteonly: "só o site", license: "Licença do seu texto",
      nolicense: "nenhuma (todos os direitos reservados)", icon: "Ícone do site e do app instalado", icontext: "Letras (1 ou 2; vazio: iniciais do título)",
      iconfiled: "um PNG ou PDF quadrado", ilet: "letras", ifig: "figura da capa", ifile: "+ sua imagem", figfiled: "sua figura: PNG ou JPG aparece no PDF e no site; PDF, só no PDF", figpdf: "Figura em PDF: aparece só no PDF. Para o site, envie também uma versão PNG ou ponha um SVG de mesmo nome em Images/.",
      pcover: "Capa", pchapter: "Uma aula", pchapter_b: "Um capítulo",
      approx: "Uma aproximação: o PDF pode quebrar linhas e páginas de outro jeito.", download: "Baixar meu livro (.zip)",
      includeall: "incluir todas as figuras e padrões, para trocar depois sem baixar de novo",
      advanced: "Avançado: o arquivo de escolhas (config.tex)", copy: "Copiar o config.tex", share: "Copiar link destas escolhas", none: "nenhum", nonef: "nenhuma",
      band: "faixa", lecture: "Aula", chapter: "Capítulo", definition: "Definição", sametile: "igual à capa", versionw: "Versão",
      copiedlink: "Link copiado.", copiedconfig: "config.tex copiado.", copyfail: "Não consegui copiar sozinho. Copie o texto abaixo:",
      making: "Montando o zip…", done: "Pronto: {f}.", toobig: "Passa de 25 MB, o limite do GitHub para envio pelo navegador: reduza as imagens.", failed: "Não consegui montar o zip ({e}).",
      renamed: "renomeado de {o}", big: "grande ({n} MB): reduza se puder", ignored: "tipo não aceito: {o}", notfile: "{o}: não é uma imagem válida (ou está vazio)",
      badchars: "Estes caracteres não saem no PDF e ficam de fora: {c}",
      linkbad: "O link estava incompleto ou alterado: as escolhas inválidas voltaram ao padrão.", linkfiles: "As imagens enviadas não vão no link: envie de novo.",
      restored: "Recuperei as escolhas da sua última visita.", restart: "recomeçar",
      contrastlow: "Pouco contraste com o branco: o texto na cor principal fica difícil de ler.",
      contrastacc: "A cor de destaque tem pouco contraste com o branco: números das seções e links ficam difíceis de ler.",
      next: "<h3>Depois de baixar</h3><p><b>Só o PDF: Overleaf.</b> Novo projeto → envie o zip (Upload Project) e compile o <code>main.tex</code>.</p><p><b>PDF e site: GitHub</b> (grátis)</p><ol><li><a href='https://github.com/signup' target='_blank' rel='noopener'>Crie uma conta no GitHub</a> ou <a href='https://github.com/login' target='_blank' rel='noopener'>entre</a>, e volte aqui.</li><li><a class='botao peq' id='newrepo' target='_blank' rel='noopener'>Criar o repositório</a><br>Na página que abrir, confirme em <b>Create repository</b>. O nome entra no endereço do site.</li><li>O repositório criado mostra os dois passos que faltam: ligar o site e enviar o zip, <b>sem descompactar</b>.</li></ol><p>O site aparece em alguns minutos e se atualiza a cada mudança. No GitHub grátis, o repositório precisa ser público: todos podem ver também os arquivos do livro.</p><p>O Safari, no Mac, descompacta o arquivo ao baixar: clique na pasta com o botão direito e escolha <b>Comprimir</b> para ter o zip de volta.</p>",
      deftitle: "Notas de Aula", deftitle_b: "Título do Livro", defauthor: "Seu Nome", slug: "livro", full: "completo" },
    en: { pagetitle: "Start a book", lead: "Choose the title and the look, see the pages, and download a .zip ready for Overleaf or GitHub. Everything can be changed later.",
      uilang: "Language of this page", previewa: "Preview", choosefile: "Choose a file", choosefiles: "Choose files", imagesd: "PNG, JPG, PDF, SVG or a TikZ figure (.tex); they go in the folder Images/", onecolor: "one color",
      basic: "The basics", title: "Title", supertitle: "Line above the title", subtitle: "Subtitle",
      authors: "Authors", addauthor: "+ add an author", removeauthor: "Remove author {n}", language: "Language of the book", booktype: "Type of book", lectures: "Lecture notes", book: "Book",
      style: "Style", classic: "Classic", classicd: "tiles, a cover figure, two colors", plain: "Plain", plaind: "no tiles or figures, one color",
      kept: "This style keeps what you chose by hand in “More options”.", keptreset: "back to the style's defaults",
      more: "More options", mored: "colors, cover, logo, images, paper, website", colors: "Colors", maincolor: "Main color", accentcolor: "Accent",
      custom: "my colors", cover: "Cover", coverstyle: "Layout", cclassic: "centered", cfooter: "with a footer (logo and institution)", affiliation: "Institution or publisher", affph: "e.g. Department of Mathematics, University X",
      version: "Version line", vdate: "the date", vnone: "none", vtext: "text:", vtexta: "Version text", coverpattern: "Background pattern", coverfigure: "Cover figure",
      figpos: "Figure position", above: "above the title", below: "below the title", logo: "Logo (PNG, JPG or PDF)", remove: "remove",
      lectures2: "Lectures", lectures2_b: "Chapters", chapterpattern: "Pattern at the top of each lecture", chapterpattern_b: "Pattern at the top of each chapter",
      ornament: "repeat the cover figure, in a light tone, at the end of lectures that have room", ornament_b: "repeat the cover figure, in a light tone, at the end of chapters that have room",
      partstyle: "Part pages", parts: "Lectures grouped in parts", parts_b: "Chapters grouped in parts", partsyes: "yes, with a page for each part",
      partsno: "no, the lectures straight after the contents", partsno_b: "no, the chapters straight after the contents",
      ppart: "A part", partw: "PART", firstpart: "First part", ch1: "A first chapter", ch2: "A second chapter", images: "Images of the book", paper: "Paper", size: "Size", letter: "Letter", for: "Made for",
      screen: "reading on screen", printing: "printing (two-sided)", abnt: "references and captions by the ABNT rules (Brazilian standards)",
      website: "Website", output: "What to publish", both: "PDF and website", siteonly: "website only", license: "License of your text",
      nolicense: "none (all rights reserved)", icon: "Icon of the website and of the installed app", icontext: "Letters (1 or 2; empty: initials of the title)",
      iconfiled: "a square PNG or PDF", ilet: "letters", ifig: "cover figure", ifile: "+ your image", figfiled: "your figure: PNG or JPG shows in the PDF and on the site; PDF, only in the PDF", figpdf: "A PDF figure shows only in the PDF. For the site, put a PNG or an SVG of the same name in Images/ too.",
      pcover: "Cover", pchapter: "A lecture", pchapter_b: "A chapter",
      approx: "An approximation: the PDF may break lines and pages differently.", download: "Download my book (.zip)",
      includeall: "include every figure and pattern, to change them later without downloading again",
      advanced: "Advanced: the file of choices (config.tex)", copy: "Copy config.tex", share: "Copy a link to these choices", none: "none", nonef: "none",
      band: "band", lecture: "Lecture", chapter: "Chapter", definition: "Definition", sametile: "same as the cover", versionw: "Version",
      copiedlink: "Link copied.", copiedconfig: "config.tex copied.", copyfail: "Could not copy by myself. Copy the text below:",
      making: "Making the zip…", done: "Done: {f}.", toobig: "It is over 25 MB, GitHub's limit for uploads in the browser: make the images smaller.", failed: "Could not make the zip ({e}).",
      renamed: "renamed from {o}", big: "large ({n} MB): make it smaller if you can", ignored: "type not accepted: {o}", notfile: "{o}: not a valid image (or empty)",
      badchars: "These characters do not print in the PDF and are left out: {c}",
      linkbad: "The link was incomplete or changed: the invalid choices went back to the defaults.", linkfiles: "Uploaded images do not travel in the link: upload them again.",
      restored: "I brought back the choices of your last visit.", restart: "start over",
      contrastlow: "Low contrast with white: text in the main color is hard to read.",
      contrastacc: "The accent color has low contrast with white: section numbers and links are hard to read.",
      next: "<h3>After the download</h3><p><b>Only the PDF: Overleaf.</b> New project → Upload project → the zip, and compile <code>main.tex</code>.</p><p><b>PDF and website: GitHub</b> (free)</p><ol><li><a href='https://github.com/signup' target='_blank' rel='noopener'>Create a GitHub account</a> or <a href='https://github.com/login' target='_blank' rel='noopener'>sign in</a>, and come back here.</li><li><a class='botao peq' id='newrepo' target='_blank' rel='noopener'>Create the repository</a><br>On the page that opens, confirm with <b>Create repository</b>. The name becomes part of the website's address.</li><li>The new repository shows the two steps left: turning on the website and sending the zip, <b>without unzipping it</b>.</li></ol><p>The website appears in a few minutes and is updated at each change. On free GitHub the repository has to be public: everyone can also see the files of the book.</p><p>Safari, on a Mac, unzips the file when it downloads it: right-click the folder and choose <b>Compress</b> to get the zip back.</p>",
      deftitle: "Lecture Notes", deftitle_b: "Book Title", defauthor: "Your Name", slug: "book", full: "full" }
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
  // words left out of the icon's initials: \urlstopwords of template/languages (as build.py)
  var STOP = { pt: "e,de,da,do,das,dos,a,o,em,com,para,por".split(","), en: "a,an,the,of,and,or,in,on,at,to,for,with,by".split(",") };
  var ui = "en";   // English by default; PT in the top bar (a shared link and the last visit keep their language)
  function nome(tipo, k) { return (NOMES[ui][tipo] || {})[k] || k; }
  function pick(tab, k) { var b = c.booktype === "book" && tab[k + "_b"] != null ? k + "_b" : k; return tab[b] != null ? tab[b] : TXT.en[b] != null ? TXT.en[b] : k; }
  function t(k, v) { var s = pick(TXT[ui], k); if (v) for (var x in v) s = s.replace("{" + x + "}", v[x]); return s; }
  function tb(k) { return pick(TXT[c.language === "pt" ? "pt" : "en"], k); }   // texts of the book itself: its language, not the page's
  function esc(s) { return String(s).replace(/[&<>"]/g, function (x) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[x]; }); }
  function mb(n) { return (n / 1e6).toLocaleString(ui === "pt" ? "pt-BR" : "en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 }); }

  // ---------------------------------------------------------------- the choices
  var TILES = ["triangles", "hat", "penrose", "hexagons", "girih", "truchet", "cubes", "cairo", "portuguese", "copacabana", "band", "none"];
  var PARTS = ["mixed-list", "mixed", "side", "dark", "numeral", "center"];
  var c = { title: "", supertitle: "", subtitle: "", affiliation: "", authors: [""], language: "en", booktype: "lectures", style: "classic",
    palette: "azulejo", maincolor: "#0b2a5b", accentcolor: "#c2410c", coverstyle: "footer", version: "date", versiontext: "",
    coverpattern: "portuguese", coverfigure: "hyperbolic", figureposition: "below", chapterpattern: "same", ornament: true,
    partstyle: "mixed-list", parts: true, paper: "a5", print: false, abnt: false, output: "both", license: "", icon: "letters", icontext: "" };
  var DEFAULTS = JSON.parse(JSON.stringify(c));
  var files = { logo: null, icon: null, coverfig: null, images: [] };   // {name (path in the zip), data (Uint8Array), url (for the preview)}
  var touched = {};   // what the author changed by hand, kept when the style changes
  var STYLE_DEF = {
    plain: { palette: "graphite-one", coverpattern: "none", chapterpattern: "same", coverfigure: "none", ornament: false },
    classic: { palette: "azulejo", coverstyle: "footer", coverpattern: "portuguese", chapterpattern: "same", coverfigure: "hyperbolic", figureposition: "below", ornament: true }   // as the template's example
  };

  // what may come from a shared link or the last visit: each value checked, the rest ignored
  function valid(k, v) {
    var one = function (l) { return l.indexOf(v) >= 0; };
    var LEN = { title: 120, supertitle: 60, subtitle: 160, affiliation: 160, versiontext: 60, icontext: 2 };
    if (k in LEN) return typeof v === "string" && v.length <= LEN[k];
    switch (k) {
      case "authors": return Array.isArray(v) && v.length >= 1 && v.length <= 12 && v.every(function (a) { return typeof a === "string" && a.length <= 80; });
      case "language": return one(["pt", "en"]);
      case "booktype": return one(["lectures", "book"]);
      case "style": return one(["classic", "plain"]);
      case "coverstyle": return one(["classic", "footer"]);
      case "version": return one(["date", "none", "text"]);
      case "figureposition": return one(["above", "below"]);
      case "paper": return one(["a5", "a4", "letter"]);
      case "output": return one(["both", "site"]);
      case "icon": return one(["letters", "figure", "file"]);
      case "partstyle": return one(PARTS);
      case "palette": return one(Object.keys(D.palettes).concat(["custom", "graphite-one"]));
      case "coverpattern": return one(TILES);
      case "chapterpattern": return one(TILES.concat(["same"]));
      case "coverfigure": return one(D.figures.concat(["none", "file"]));
      case "maincolor": case "accentcolor": return typeof v === "string" && /^#[0-9a-fA-F]{6}$/.test(v);
      case "license": return one(["", "CC BY 4.0", "CC BY-SA 4.0", "CC BY-NC-SA 4.0", "CC0 1.0"]);
      case "ornament": case "parts": case "print": case "abnt": return typeof v === "boolean";
    }
    return false;
  }
  function restore(o) {   // true when everything in o was valid
    var ok = !!o && typeof o === "object" && !Array.isArray(o);
    if (!ok) return false;
    for (var k in o) {
      if (k in c) { if (valid(k, o[k])) c[k] = k === "authors" ? o[k].slice() : o[k]; else ok = false; }
      else if (k === "ui") { if (o.ui === "pt" || o.ui === "en") ui = o.ui; else ok = false; }
      else if (k === "touched") { if (o.touched && typeof o.touched === "object") for (var x in o.touched) if (x in c && o.touched[x] === true) touched[x] = true; }
    }
    return ok;
  }
  function fixFiles() {   // a choice that points to a file not uploaded (a link, a reload) goes back to the default
    if (c.coverfigure === "file" && !files.coverfig) c.coverfigure = (STYLE_DEF[c.style] || STYLE_DEF.classic).coverfigure;
    if (c.icon === "file" && !files.icon) c.icon = "letters";
  }

  var startNote = "";
  var SAVE = "azulejo-configure";
  (function start() {
    var h = location.hash.slice(1), o = null;
    if (h) {   // choices from a shared link
      try { o = JSON.parse(decodeURIComponent(escape(atob(h)))); } catch (e) { o = null; }
      startNote = restore(o) ? "" : t("linkbad");
      if (o && o.hadfiles) startNote += (startNote ? " " : "") + t("linkfiles");
      try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* file:// */ }
    } else {   // the last visit
      try { o = JSON.parse(localStorage.getItem(SAVE) || "null"); } catch (e) { o = null; }
      if (o && restore(o) && JSON.stringify(c) !== JSON.stringify(DEFAULTS)) startNote = "restored";
    }
    if (!h && !o) c.language = ui;
    fixFiles();
  })();
  function save() { try { localStorage.setItem(SAVE, JSON.stringify(Object.assign({ ui: ui, touched: touched }, c))); } catch (e) { /* private mode */ } }

  function applyStyle(s) {   // the style sets the visual choices the author did not change by hand
    var def = STYLE_DEF[s];
    for (var k in def) if (!touched[k]) c[k] = def[k];
    if (s === "classic" && c.palette === "graphite-one") c.palette = "graphite";   // "one color" exists only in Plain
  }
  function keptByHand() {   // touched choices that differ from the style's defaults
    var def = STYLE_DEF[c.style];
    return Object.keys(def).filter(function (k) { return touched[k] && c[k] !== def[k]; });
  }

  // what config.js needs, from the choices of the page
  function choices() {
    var st = c.style === "plain";
    var chp = c.chapterpattern === "same" ? c.coverpattern : c.chapterpattern;
    var o = {
      language: c.language, booktype: c.booktype, style: c.style, title: c.title.trim() || tb("deftitle"), supertitle: c.supertitle, subtitle: c.subtitle, affiliation: c.affiliation,
      authors: c.authors.filter(function (a) { return a.trim(); }), version: c.version, versiontext: c.versiontext,
      palette: c.palette === "graphite-one" ? (st ? "graphite-one" : "graphite") : c.palette, maincolor: c.maincolor, accentcolor: c.accentcolor,
      coverstyle: c.coverstyle, coverpattern: c.coverpattern, figureposition: c.figureposition,
      coverfigure: c.coverfigure === "file" ? (files.coverfig ? files.coverfig.name : "none") : c.coverfigure,
      chapterpattern: chp, chapterendfigure: c.ornament ? "cover" : "none", partstyle: c.partstyle, parts: c.parts,
      logo: files.logo ? files.logo.name : "", paper: c.paper, print: c.print, abnt: c.abnt, output: c.output, license: c.license,
      icon: c.icon, icontext: c.icontext, iconfile: files.icon ? files.icon.name : ""
    };
    if (!o.authors.length) o.authors = [tb("defauthor")];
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
  function logoHtml() {
    if (!files.logo) return "";
    if (files.logo.url) return '<img class="logo" alt="" src="' + files.logo.url + '">';
    return '<span class="logo-pdf">' + esc(files.logo.name.split("/").pop()) + "</span>";
  }
  function authorsHtml(o) {
    var a = o.authors.map(shown);
    var e = c.language === "pt" ? "e" : "and";
    var txt = a.length < 2 ? a.join("") : a.slice(0, -1).map(function (x, i) { return "<span>" + x + (i < a.length - 2 ? "," : "") + "</span>"; }).join(" ") + " " + e + " <span>" + a[a.length - 1] + "</span>";
    var n = a.join(", ").length;
    return '<p class="aut' + (n > 70 ? " l2" : n > 36 ? " l1" : "") + '">' + txt + "</p>";
  }
  function shown(s) { var bad = AzConfig.unsupported(s); return esc(Array.from(String(s)).filter(function (x) { return bad.indexOf(x) < 0; }).join("")); }   // what the PDF prints
  function preview() {
    var col = colors(), root = document.documentElement;
    root.style.setProperty("--p-tit", col[0]); root.style.setProperty("--p-dest", col[1]);
    var o = choices(), pt = c.language === "pt";
    var cls = "pagina" + (c.paper === "a4" ? " a4" : c.paper === "letter" ? " letter" : "");
    // cover
    var capa = $("pcover"); capa.className = cls;
    var footer = c.coverstyle === "footer", lad = c.coverpattern !== "none" && c.coverpattern !== "band";
    var topo = lad ? '<div class="pg-lad topo-lad">' + tileSvg(c.coverpattern) + "</div>" : "";
    var baixo = c.coverpattern === "band" ? '<div class="pg-faixa-baixo"></div>'   // as the PDF: the band at the foot of the cover
              : !footer && lad ? '<div class="pg-lad baixo-lad">' + tileSvg(c.coverpattern) + "</div>" : "";   // centered: the pattern at the top and the foot
    var vt = c.versiontext.trim();
    var ver = c.version === "none" ? "" : '<p class="ver">' + (c.version === "text" && vt ? shown(vt) : tb("versionw") + ": " + new Date().toLocaleDateString(pt ? "pt-BR" : "en-US", { day: "numeric", month: "long", year: "numeric" })) + "</p>";
    var texto = (footer ? "" : logoHtml()) + (o.supertitle.trim() ? '<p class="sup">' + shown(o.supertitle) + "</p>" : "") + '<p class="tit">' + shown(o.title) + "</p>" +
      (o.subtitle.trim() && (!footer || o.affiliation.trim()) ? '<p class="subt">' + shown(o.subtitle) + "</p>" : "") + authorsHtml(o) +
      (!footer && o.affiliation.trim() ? '<p class="afil">' + shown(o.affiliation) + "</p>" : "") + ver;
    var top = lad ? 24 : 30;
    capa.innerHTML = topo + baixo + '<div class="pg-capa" style="padding-top:' + top + 'cqw"><div class="fig" id="pfig1"></div>' + texto + '<div class="fig" id="pfig2"></div></div>' +
      (footer ? '<div class="pg-rodape' + (c.coverpattern === "band" ? " sobre-faixa" : "") + '"><span>' + logoHtml() + "</span><span>" + shown(o.affiliation.trim() || o.subtitle || "") + "</span></div>" : "");
    var fslot = c.figureposition === "above" ? "pfig1" : "pfig2";
    $(fslot === "pfig1" ? "pfig2" : "pfig1").remove();
    figSvg(c.coverfigure, function (s) { var el = $(fslot); if (el) { el.innerHTML = s; if (!s) el.remove(); } });
    // lecture opening
    var cap = $("pchapter"); cap.className = cls;
    var chp = o.chapterpattern;
    var faixa = chp === "band" ? '<div class="pg-faixa"></div>' : chp !== "none" ? '<div class="pg-lad topo-lad">' + tileSvg(chp) + "</div>" : "";
    var y = chp === "none" ? 13 : chp === "band" ? 22 : 27;
    var rot = c.booktype === "book" ? tb("chapter") : tb("lecture");
    var bar = '<i></i><i></i><i class="c"></i>';
    cap.innerHTML = faixa + '<div class="pg-cap" style="top:' + y + 'cqw"><div class="pg-cab"><span class="num">1</span><div><p class="rot">' + esc(rot) + '</p><p class="ct">' +
      esc(tb("ch1")) + '</p></div></div><div class="pg-txt"><div class="pg-sec"><span>1.1</span>' + (pt ? "Definições e resultados" : "Definitions and results") +
      "</div>" + bar + bar + '<div class="pg-def"><b>' + esc(tb("definition")) + " 1.1</b>" + bar + "</div>" + bar + "<i></i><i class=\"c\"></i></div></div>";
    // part page
    $("ppartf").hidden = !c.parts; $("partstylel").hidden = !c.parts;
    document.querySelector(".previas").classList.toggle("duas", !c.parts);
    if (c.parts) { var pp = $("ppart"); pp.className = cls; pp.innerHTML = partHtml(c.partstyle); }
    // config, notes, and the choices kept for the next visit
    $("configtext").textContent = AzConfig.config(o);
    var bad = AzConfig.unsupported([c.title, c.supertitle, c.subtitle, c.affiliation, c.versiontext].concat(c.authors).join(" "));
    $("badchars").hidden = !bad.length; $("badchars").textContent = t("badchars", { c: bad.join(" ") });
    var k = keptByHand(); $("kept").hidden = !k.length;
    save();
  }

  function partHtml(st) {   // the part page in the style chosen, drawn after the PDF of each style
    var rot = '<p class="rot">' + esc(tb("partw")) + "</p>", num = '<p class="num">I</p>', tit = '<p class="tit">' + esc(tb("firstpart")) + "</p>";
    var lista = "<ol><li><b>1</b><span>" + esc(tb("ch1")) + "</span><i>2</i></li><li><b>2</b><span>" + esc(tb("ch2")) + "</span><i>3</i></li></ol>";
    if (st === "mixed") return '<div class="pp"><div class="bloco" style="top:46cqw">' + rot + num + tit + "</div></div>";
    if (st === "side") return '<div class="pp pp-side"><span class="nside">I</span><div class="bloco"><p class="rot">' + esc(tb("partw")) + " I</p>" + tit + lista + "</div></div>";
    if (st === "dark") return '<div class="pp pp-dark"><div class="bloco"><span class="barra"></span>' + tit + lista + "</div></div>";
    if (st === "numeral") return '<div class="pp pp-num"><span class="grande"></span><div class="bloco">' + tit + lista + "</div></div>";
    if (st === "center") return '<div class="pp pp-center"><div class="bloco" style="top:46cqw">' + rot + num + '<span class="linha"></span>' + tit + "</div></div>";
    return '<div class="pp"><div class="bloco" style="top:28cqw">' + rot + num + tit + '</div><div class="pp-lista">' + lista + "</div></div>";   // mixed-list
  }

  // ---------------------------------------------------------------- form
  // the grids are drawn again after each choice; keyboard focus stays on the same item
  function keepFocus(fn) {
    var a = document.activeElement, sel = null;
    if (a && a !== document.body) {
      if (a.id) sel = "#" + a.id;
      else ["data-pal", "data-v", "data-ui"].forEach(function (x) { if (!sel && a.hasAttribute(x)) { var box = a.parentNode.closest("[id]"); if (box) sel = "#" + box.id + " [" + x + '="' + a.getAttribute(x) + '"]'; } });
    }
    fn();
    if (sel) { var el = document.querySelector(sel); if (el && el !== document.activeElement) el.focus(); }
  }
  function radios(name) { return [].slice.call(document.querySelectorAll('input[name="' + name + '"]')); }
  function checkRadios(name, conv) { radios(name).forEach(function (r) { r.checked = String(c[name]) === r.value || (conv && String(conv(c[name])) === r.value); }); }
  function bindRadio(name, conv) {
    checkRadios(name, conv);
    radios(name).forEach(function (r) {
      r.addEventListener("change", function () { if (!r.checked) return; c[name] = conv ? r.value === "1" : r.value; touched[name] = true;
        if (name === "style") applyStyle(r.value); if (name === "language" || name === "booktype") { defaults(); texts(); } sync(); });
    });
  }
  function bindText(id, key) { var el = $(id); el.value = c[key || id]; el.addEventListener("input", function () { c[key || id] = el.value; touched[key || id] = true; preview(); }); }
  function defaults() {   // placeholders that follow the language and the kind of book
    var pt = c.language === "pt";
    if (!touched.supertitle) { c.supertitle = c.booktype === "book" ? "" : (pt ? "Notas de aula" : "Lecture notes"); $("supertitle").value = c.supertitle; }
    $("title").placeholder = tb("deftitle"); $("affiliation").placeholder = t("affph");
    $("authors").querySelectorAll("input").forEach(function (i) { i.placeholder = tb("defauthor"); });
  }
  function authorsUi(focus) {
    var box = $("authors"); box.innerHTML = "";
    c.authors.forEach(function (a, i) {
      var d = document.createElement("div"); d.className = "autor";
      d.innerHTML = '<input maxlength="80" placeholder="' + esc(tb("defauthor")) + '" aria-label="' + esc(t("authors")) + " " + (i + 1) + '">' +
        (c.authors.length > 1 ? '<button type="button" aria-label="' + esc(t("removeauthor", { n: i + 1 })) + '">×</button>' : "");
      var inp = d.querySelector("input"); inp.value = a;
      inp.addEventListener("input", function () { c.authors[i] = inp.value; preview(); });
      var b = d.querySelector("button"); if (b) b.addEventListener("click", function () {
        c.authors.splice(i, 1); authorsUi(Math.max(0, i - 1)); preview();
      });
      box.appendChild(d);
    });
    if (focus != null) { var l = box.querySelectorAll("input"); (l[focus] || $("addauthor")).focus(); }
  }
  function pressed(box, attr, val) { box.querySelectorAll("button[" + attr + "]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute(attr) === val)); }); }
  function palettesUi() {
    var box = $("palettes"), h = "";
    var lista = Object.keys(D.palettes);
    if (c.style === "plain") h += '<button type="button" class="pal" data-pal="graphite-one"><i style="background:#' + (D.palettes.graphite || ["2B2D42"])[0] + '"></i>' + esc(nome("pal", "graphite")) + " · " + t("onecolor") + "</button>";
    lista.forEach(function (n) { var p = D.palettes[n]; h += '<button type="button" class="pal" data-pal="' + n + '"><i style="background:linear-gradient(135deg,#' + p[0] + ' 55%,#' + p[1] + ' 55%)"></i>' + esc(nome("pal", n)) + "</button>"; });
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
      var vis = n === "band" ? '<svg viewBox="0 0 22 10" aria-hidden="true"><rect width="22" height="7" fill="var(--p-tit)"/><rect y="7" width="22" height="1" fill="var(--p-dest)"/></svg>' : n === "none" ? "" : D.tiles[n] || "";
      h += '<button type="button" class="amostra" data-v="' + n + '">' + vis + "<span>" + esc(lbl) + "</span></button>";
    });
    box.innerHTML = h;
    box.querySelectorAll(".amostra").forEach(function (b) { b.addEventListener("click", function () { c[key] = b.getAttribute("data-v"); touched[key] = true; sync(); }); });
    pressed(box, "data-v", c[key]);
  }
  function figuresUi() {
    var box = $("coverfigure"), h = '<button type="button" class="amostra" data-v="none"><span>' + t("nonef") + "</span></button>";
    D.figures.forEach(function (n) { h += '<button type="button" class="amostra" data-v="' + n + '"><span class="svg"></span><span>' + esc(nome("fig", n)) + "</span></button>"; });
    var f = files.coverfig, sel = !!f && c.coverfigure === "file";
    h += '<label class="amostra' + (sel ? " sel" : "") + '" data-v="file"' + (sel ? ' aria-current="true"' : "") + ' title="' + esc(t("figfiled")) + '"><input type="file" id="coverfigfile" accept=".png,.jpg,.jpeg,.pdf" class="oculto" aria-label="' + esc(t("coverfigure") + ": " + t("ifile")) + '">' +
      (f && f.url ? '<img class="fig-arq" alt="" src="' + f.url + '">' : '<span class="mais" aria-hidden="true">+</span>') + "<span>" + esc(f ? f.orig : t("ifile").replace(/^\+\s*/, "")) + "</span></label>";
    box.innerHTML = h;
    box.querySelectorAll("button.amostra").forEach(function (b) {
      b.addEventListener("click", function () { c.coverfigure = b.getAttribute("data-v"); touched.coverfigure = true; sync(); });
    });
    box.querySelector('label[data-v="file"]').addEventListener("click", function (e) {   // already chosen: a click selects it again
      if (files.coverfig && c.coverfigure !== "file" && e.target.tagName !== "INPUT") { e.preventDefault(); c.coverfigure = "file"; sync(); }
    });
    $("coverfigfile").addEventListener("change", function () {
      var arq = this.files[0]; if (!arq) return;
      readChecked(arq, ["png", "jpg", "pdf"], function (d, k) {
        setFile("coverfig", { name: "Images/cover-figure." + k, orig: arq.name, data: d, url: k !== "pdf" ? URL.createObjectURL(arq) : "" });
        c.coverfigure = "file"; touched.coverfigure = true; $("coverfignote").hidden = true; sync();
      }, function () { $("coverfignote").hidden = false; $("coverfignote").textContent = t("notfile", { o: arq.name }); });
    });
    pressed(box, "data-v", c.coverfigure);
    $("figfilenote").hidden = !(f && c.coverfigure === "file" && !f.url);
  }
  function loadFigureThumbs() {   // only when "More options" is opened: the figures weigh about 2 MB in all
    $("coverfigure").querySelectorAll("button.amostra .svg").forEach(function (s) {
      var n = s.parentNode.getAttribute("data-v"); figSvg(n, function (svg) { s.outerHTML = svg; });
    });
  }
  function iconsUi() {
    var box = $("icons"), letras = c.icontext || initials();
    var cf = files.coverfig, fig = c.coverfigure !== "none" && (c.coverfigure !== "file" || (cf && cf.url)) ? '<span class="ico" id="icofig"></span>' : "";   // the site draws a PDF figure only in the PDF
    var file = files.icon && files.icon.url ? '<span class="ico"><img alt="" src="' + files.icon.url + '"></span>' : '<span class="ico">+</span>';
    box.innerHTML = '<button type="button" class="icone" data-v="letters"><span class="ico ico-letras"><span><span class="l1">' + esc(letras.charAt(0)) + '</span><span class="l2">' + esc(letras.slice(1)) + "</span></span></span>" + t("ilet") + "</button>" +
      (fig ? '<button type="button" class="icone" data-v="figure">' + fig + t("ifig") + "</button>" : "") +
      '<button type="button" class="icone" data-v="file">' + file + esc(t("ifile").replace(/^\+\s*/, "")) + "</button>";
    if (fig) figSvg(c.coverfigure, function (s) { var e = $("icofig"); if (e) e.innerHTML = s; });
    if (c.icon === "figure" && !fig) c.icon = "letters";
    box.querySelectorAll(".icone").forEach(function (b) { b.addEventListener("click", function () { c.icon = b.getAttribute("data-v"); keepFocus(iconsUi); save(); }); });
    pressed(box, "data-v", c.icon);
    $("icontext").placeholder = initials();
    $("icontextl").hidden = c.icon !== "letters"; $("iconfilel").hidden = c.icon !== "file";
  }
  function initials() {   // as build.py: the first letters of the first two words of the title that are not short words ("de", "of")
    var stop = STOP[c.language === "pt" ? "pt" : "en"];
    var all = (c.title.trim() || tb("deftitle")).match(/[\p{L}\p{N}]+/gu) || [];
    var w = all.filter(function (x) { return stop.indexOf(x.toLowerCase()) < 0; });
    if (!w.length) w = all.length ? all : ["A"];
    return w.slice(0, 2).map(function (x) { return x[0]; }).join("").toUpperCase();
  }
  function contrast() {
    var el = $("contrast");
    if (c.palette !== "custom") { el.hidden = true; return; }
    var lum = function (hx) { var v = [1, 3, 5].map(function (i) { var x = parseInt(hx.substr(i, 2), 16) / 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); });
      return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
    var rm = 1.05 / (lum(c.maincolor) + .05), ra = 1.05 / (lum(c.accentcolor) + .05);
    var msg = [rm < 4.5 ? t("contrastlow") : "", ra < 3 ? t("contrastacc") : ""].filter(Boolean).join(" ");
    el.hidden = !msg; el.textContent = msg;
  }
  function sync() {
    keepFocus(function () {
      palettesUi(); tilesUi("coverpattern", "coverpattern"); tilesUi("chapterpattern", "chapterpattern", true); figuresUi(); iconsUi();
    });
    checkRadios("style");
    $("partstyle").innerHTML = PARTS.map(function (k) { return '<option value="' + k + '">' + esc(nome("parte", k)) + "</option>"; }).join("");
    $("ornament").checked = c.ornament; $("partstyle").value = c.partstyle;
    contrast(); preview();
    if ($("mais").open) loadFigureThumbs();
  }
  function texts() {
    document.documentElement.lang = ui === "pt" ? "pt-BR" : "en";
    document.querySelectorAll("[data-t]").forEach(function (el) { el.textContent = t(el.getAttribute("data-t")); });
    document.querySelectorAll("[data-ta]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-ta"))); });
    document.querySelectorAll("[data-ui]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-ui") === ui)); });
    document.title = "Azulejo — " + t("pagetitle");
    $("next").innerHTML = t("next");
    newRepo();
    $("newrepo").addEventListener("click", newRepo);   // the title may have changed
    defaults(); authorsUi();
  }

  // ---------------------------------------------------------------- uploads
  function readFile(f, cb) { var r = new FileReader(); r.onload = function () { cb(new Uint8Array(r.result)); }; r.onerror = function () { cb(new Uint8Array(0)); }; r.readAsArrayBuffer(f); }
  // reads a file and checks that its content is one of the kinds accepted (an empty or renamed file is refused)
  function readChecked(f, kinds, ok, bad) {
    readFile(f, function (d) { var k = AzZip.kind(d, f.name); if (kinds.indexOf(k) >= 0) ok(d, k); else bad(); });
  }
  function setFile(key, v) { var old = files[key]; if (old && old.url) URL.revokeObjectURL(old.url); files[key] = v; }
  var OK = /\.(png|jpe?g|pdf|svg|tex)$/i;
  function takenName(path) {   // names the page writes itself (logo, icon, cover figure) and the images already chosen
    var stem = path.replace(/^Images\//, "").replace(/\.[a-z0-9]+$/, "");
    return ["logo", "icon", "cover-figure", "README"].indexOf(stem) >= 0 || files.images.some(function (x) { return x.name === path; });
  }
  function addImages(list) {
    [].slice.call(list).forEach(function (f) {
      if (!OK.test(f.name)) { files.images.push({ bad: true, orig: f.name, msg: "ignored" }); return imagesUi(); }
      var x = { name: AzZip.uniqueName("Images/", AzZip.cleanName(f.name), takenName), orig: f.name, size: f.size, pending: true };
      files.images.push(x);   // the name is taken now, before the file is read: two files of one selection never get the same name
      readFile(f, function (d) {
        var k = AzZip.kind(d, f.name);
        if (!AzZip.extOk(x.name, k)) { x.bad = true; x.msg = "notfile"; } else x.data = d;
        x.pending = false; imagesUi();
      });
    });
    imagesUi();
  }
  function imagesUi() {
    $("imagelist").innerHTML = files.images.map(function (x, i) {
      if (x.pending) return '<li><code>' + esc(x.name) + "</code> …</li>";
      if (x.bad) return '<li class="aviso">' + esc(t(x.msg, { o: x.orig })) + ' <button type="button" class="link" data-i="' + i + '">' + t("remove") + "</button></li>";
      var nota = [];
      if (x.orig !== x.name.slice(7)) nota.push(esc(t("renamed", { o: x.orig })));
      if (x.size > 2e6) nota.push('<span class="aviso">' + esc(t("big", { n: mb(x.size) })) + "</span>");
      return '<li><code>' + esc(x.name) + "</code> " + nota.join(" · ") + ' <button type="button" class="link" data-i="' + i + '">' + t("remove") + "</button></li>";
    }).join("");
    $("imagelist").querySelectorAll("button").forEach(function (b) { b.addEventListener("click", function () {
      var i = +b.getAttribute("data-i"); files.images.splice(i, 1); imagesUi();
      var l = $("imagelist").querySelectorAll("button"); (l[Math.min(i, l.length - 1)] || $("images")).focus();
    }); });
  }
  function single(input, key, dest, kinds, note, after) {
    input.addEventListener("change", function () {
      var f = input.files[0]; if (!f) return;
      readChecked(f, kinds, function (d, k) {
        setFile(key, { name: dest + "." + k, orig: f.name, data: d, url: k !== "pdf" ? URL.createObjectURL(f) : "" });
        note.classList.remove("aviso"); note.textContent = key === "logo" ? f.name : "";
        after(); preview();
      }, function () { note.classList.add("aviso"); note.textContent = t("notfile", { o: f.name }); input.value = ""; });
    });
  }

  // ---------------------------------------------------------------- zip (adds files to the project zip made by the build)
  function project() {
    var o = choices(), out = [
      { name: "config.tex", data: AzConfig.config(o) }, { name: "main.tex", data: AzConfig.main(o) }, { name: "html/site.json", data: AzConfig.site(o) }];
    if (files.logo) out.push(files.logo);
    if (files.coverfig && c.coverfigure === "file") out.push(files.coverfig);
    if (files.icon && c.icon === "file") out.push(files.icon);
    files.images.forEach(function (x) { if (!x.bad && !x.pending) out.push(x); });
    return out;
  }
  // a new repository on GitHub made from azulejo-start, whose workflow opens the zip (configurator/start/)
  function newRepo() {
    $("newrepo").href = "https://github.com/new?owner=@me&template_owner=jlambert33&template_name=azulejo-start&visibility=public&name=" +
      encodeURIComponent(slug(c.title.trim() || tb("deftitle")).slice(0, -4));
  }
  function slug(s, full) {
    var b = String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40).replace(/-+$/, "") || t("slug");
    return b + (full ? "-" + t("full") : "") + ".zip";
  }
  var busy = false;
  function download() {
    if (busy) return;
    var all = $("includeall").checked, b = $("download");
    busy = true; b.disabled = true; $("status").textContent = t("making");
    fetch("azulejo-start-" + (c.language === "pt" ? "pt" : "en") + ".zip").then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then(function (buf) {
        var o = choices();
        var keep = all ? null : AzZip.leanKeep(o.coverfigure, [o.coverpattern, o.chapterpattern]);
        var blob = new Blob(AzZip.zipWith(new Uint8Array(buf), project(), keep), { type: "application/zip" }), nome = slug(c.title.trim() || tb("deftitle"), all);
        var url = URL.createObjectURL(blob), a = document.createElement("a"); a.href = url; a.download = nome; document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 30000);
        $("status").textContent = t("done", { f: nome + " (" + mb(blob.size) + " MB)" }) + (blob.size > 25 * 1048576 ? " " + t("toobig") : "");
      }).catch(function (e) { $("status").textContent = t("failed", { e: e.message }); })
      .then(function () { busy = false; b.disabled = false; });
  }
  var msgTimer = null;
  function say(txt) { $("status").textContent = txt; clearTimeout(msgTimer); msgTimer = setTimeout(function () { if ($("status").textContent === txt) $("status").textContent = ""; }, 4000); }
  function copy(txt, done) {
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { say(t(done)); }, function () { window.prompt(t("copyfail"), txt); });
  }

  // ---------------------------------------------------------------- start
  texts();
  bindText("title"); bindText("supertitle"); bindText("subtitle"); bindText("affiliation"); bindText("versiontext");
  $("versiontext").addEventListener("input", function () { if (c.version !== "text") { c.version = "text"; touched.version = true; checkRadios("version"); preview(); } });
  $("title").addEventListener("input", function () { if (!c.icontext) iconsUi(); });
  bindRadio("language"); bindRadio("booktype"); bindRadio("style"); bindRadio("coverstyle"); bindRadio("version"); bindRadio("figureposition");
  bindRadio("paper"); bindRadio("print", function (v) { return v ? 1 : 0; }); bindRadio("output");
  $("addauthor").addEventListener("click", function () { if (c.authors.length >= 12) return; c.authors.push(""); authorsUi(c.authors.length - 1); });
  ["maincolor", "accentcolor"].forEach(function (k) { var el = $(k); el.value = c[k]; el.addEventListener("input", function () { c[k] = el.value; contrast(); preview(); }); });
  $("ornament").addEventListener("change", function () { c.ornament = $("ornament").checked; touched.ornament = true; preview(); });
  bindRadio("parts", function (v) { return v ? 1 : 0; });
  $("partstyle").addEventListener("change", function () { c.partstyle = $("partstyle").value; preview(); });
  $("abnt").checked = c.abnt; $("abnt").addEventListener("change", function () { c.abnt = $("abnt").checked; preview(); });
  $("license").value = c.license; $("license").addEventListener("change", function () { c.license = $("license").value; save(); });
  $("icontext").value = c.icontext; $("icontext").addEventListener("input", function () { c.icontext = $("icontext").value.replace(/[^\p{L}\p{N}]/gu, "").slice(0, 2); keepFocus(iconsUi); save(); });
  single($("logo"), "logo", "Images/logo", ["png", "jpg", "pdf"], $("logoname"), function () { $("nologo").hidden = false; });
  $("nologo").addEventListener("click", function () { setFile("logo", null); $("logo").value = ""; $("logoname").textContent = ""; $("nologo").hidden = true; $("logo").focus(); preview(); });
  single($("iconfile"), "icon", "Images/icon", ["png", "pdf"], $("iconnote"), function () { c.icon = "file"; iconsUi(); });
  $("images").addEventListener("change", function () { addImages($("images").files); $("images").value = ""; });
  $("mais").addEventListener("toggle", function () { if ($("mais").open) loadFigureThumbs(); });
  $("download").addEventListener("click", download);
  $("copyconfig").addEventListener("click", function () { copy(AzConfig.config(choices()), "copiedconfig"); });
  $("share").addEventListener("click", function () {
    var o = JSON.parse(JSON.stringify(c)); o.ui = ui; o.touched = touched;
    if (files.logo || files.icon || files.coverfig || files.images.length) o.hadfiles = true;
    copy(location.href.split("#")[0] + "#" + btoa(unescape(encodeURIComponent(JSON.stringify(o)))), "copiedlink");
  });
  $("keptreset").addEventListener("click", function () { Object.keys(STYLE_DEF[c.style]).forEach(function (k) { delete touched[k]; }); applyStyle(c.style); sync(); });
  $("restart").addEventListener("click", function () { try { localStorage.removeItem(SAVE); } catch (e) { /* private mode */ } location.reload(); });
  document.querySelectorAll("[data-ui]").forEach(function (b) { b.addEventListener("click", function () {
    ui = b.getAttribute("data-ui");
    if (!touched.language) { c.language = ui; checkRadios("language"); }   // the book follows the page, until its language is chosen
    texts(); sync();
  }); });
  if (startNote) { $("startnote").hidden = false; $("startmsg").textContent = startNote === "restored" ? t("restored") : startNote; $("restart").hidden = startNote !== "restored"; }
  sync();
})();
