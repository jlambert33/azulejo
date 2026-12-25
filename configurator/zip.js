// zip.js — the .zip of the configuration page: the project zip made by the build, plus the files of the reader's choices.
// Used by the page (in the browser) and by test.py (with node), so the test checks the zip the reader downloads.
(function (root) {
  "use strict";

  var CRC = (function () { var t = new Uint32Array(256); for (var n = 0; n < 256; n++) { var x = n; for (var k = 0; k < 8; k++) x = x & 1 ? 0xEDB88320 ^ (x >>> 1) : x >>> 1; t[n] = x >>> 0; } return t; })();
  function crc32(d) { var x = 0xFFFFFFFF; for (var i = 0; i < d.length; i++) x = CRC[(x ^ d[i]) & 255] ^ (x >>> 8); return (x ^ 0xFFFFFFFF) >>> 0; }

  // file names the build accepts: letters, digits, - and _ ("Gráfico 1.png" -> "Grafico-1.png")
  function cleanName(n) {
    var m = String(n).match(/^(.*?)(\.[A-Za-z0-9]{1,5})?$/), base = m[1], ext = (m[2] || "").toLowerCase().replace(".jpeg", ".jpg");
    base = base.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "image";
    return base + ext;
  }
  // "name.png", or "name-2.png"... when taken(path) says the name is in use
  function uniqueName(dir, n, taken) {
    var base = n, k = 2;
    while (taken(dir + n)) n = base.replace(/(\.[a-z0-9]+)?$/, "-" + (k++) + "$1");
    return dir + n;
  }

  // what a file really is, from its first bytes (an empty file or a renamed one is refused)
  function kind(d, name) {
    if (!d || !d.length) return "";
    var b = function (i) { return d[i]; }, head = "";
    for (var i = 0; i < Math.min(d.length, 512); i++) head += String.fromCharCode(d[i]);
    if (b(0) === 0x89 && head.slice(1, 4) === "PNG") return "png";
    if (b(0) === 0xFF && b(1) === 0xD8 && b(2) === 0xFF) return "jpg";
    if (head.slice(0, 5) === "%PDF-" || head.indexOf("%PDF-") >= 0 && head.indexOf("%PDF-") < 1024) return "pdf";
    if (/<svg[\s>]/i.test(head)) return "svg";
    if (/\.tex$/i.test(name || "") && !/[\x00-\x08\x0E-\x1F]/.test(head)) return "tex";
    return "";
  }
  function extOk(name, k) { var e = (String(name).match(/\.([A-Za-z0-9]+)$/) || ["", ""])[1].toLowerCase().replace("jpeg", "jpg"); return !!k && e === k; }

  // the base zip with only the entries keep(name) accepts (all, without it), minus those that extra replaces, plus extra
  function zipWith(base, extra, keep) {
    var dv = new DataView(base.buffer, base.byteOffset, base.byteLength), e = base.length - 22;
    while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) throw new Error("not a zip");
    var seen = {}, list = [];
    extra.forEach(function (f) { if (!seen[f.name]) { seen[f.name] = 1; list.push(f); } });   // one entry per name: the first wins
    var count0 = dv.getUint16(e + 10, true), cdOff0 = dv.getUint32(e + 16, true);
    var dec = new TextDecoder(), keptL = [], keptC = [], p = cdOff0, pos = 0;
    for (var i = 0; i < count0; i++) {   // each central entry: copy its local record and fix its offset
      var nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), cs = dv.getUint32(p + 20, true);
      var lo = dv.getUint32(p + 42, true), name = dec.decode(base.subarray(p + 46, p + 46 + nl)), size = 46 + nl + xl + cl;
      if ((!keep || keep(name)) && !seen[name]) {
        var ln = 30 + dv.getUint16(lo + 26, true) + dv.getUint16(lo + 28, true) + cs;
        keptL.push(base.subarray(lo, lo + ln));
        var ce = base.slice(p, p + size); new DataView(ce.buffer).setUint32(42, pos, true); keptC.push(ce);
        pos += ln;
      }
      p += size;
    }
    var count = keptC.length, cdSize = keptC.reduce(function (s, x) { return s + x.length; }, 0);
    var now = new Date(), time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1),
        date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
    var enc = new TextEncoder(), locals = [], centrals = [], off = pos;
    list.forEach(function (f) {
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
    ev.setUint32(0, 0x06054b50, true); ev.setUint16(8, count + list.length, true); ev.setUint16(10, count + list.length, true);
    ev.setUint32(12, cdSize + newCd, true); ev.setUint32(16, off, true);
    return keptL.concat(locals, keptC, centrals, [end]);   // parts: new Blob(parts) in the browser, Buffer.concat in node
  }

  // "only what I chose": the figure and the patterns chosen, not the others nor their generators
  function leanKeep(coverfigure, patterns) {
    var figs = {}, tiles = {}; figs[coverfigure] = 1; patterns.forEach(function (n) { tiles[n] = 1; });
    return function (name) {
      var m = name.match(/^template\/figures\/(.+)\.(tex|py)$/);
      if (!m || m[1] === "figures") return true;
      if (m[2] === "py") return false;
      var tl = m[1].match(/^tiles-(.+)$/);
      return tl ? !!tiles[tl[1]] : !!figs[m[1]];
    };
  }

  var api = { crc32: crc32, cleanName: cleanName, uniqueName: uniqueName, kind: kind, extOk: extOk, zipWith: zipWith, leanKeep: leanKeep };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.AzZip = api;
})(this);
