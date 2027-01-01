/* Calculadora de ganancia: boton "Exportar a Excel".
   Lo carga index.html y usa sus variables L, calc y toast. */
(function () {
  "use strict";

  // ---------- Productos guardados (L y calc vienen de index.html) ----------
  function leer() {
    return L.map(function (o) {
      var c = calc(o);
      return { nombre: o.nom || "Producto", cant: c.ca, real: c.pr, dc: c.dc / 100, dv: c.dv / 100 };
    });
  }

  // ---------- Crear el archivo .xlsx (sin librerias externas) ----------
  function esc(s) {
    return String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  var COLS = [
    ["Producto", 28], ["Cantidad", 10], ["Precio real (Bs)", 13], ["% desc. de compra", 12],
    ["Precio de compra (Bs)", 13], ["% desc. de venta", 12], ["Precio de venta (Bs)", 13],
    ["Ganancia por unidad (Bs)", 14], ["% ganancia sobre la compra", 14], ["% ganancia sobre la venta", 14],
    ["Total comprado (Bs)", 14], ["Total vendido (Bs)", 14], ["Ganancia total (Bs)", 14]
  ];
  // estilos: 1 encabezado, 2 texto, 3 cantidad, 4 dinero, 5 %, 6 texto total, 7 cantidad total, 8 dinero total, 9 % total
  function hoja(filas) {
    var L = "ABCDEFGHIJKLM";
    function txt(c, r, s, v) { return '<c r="' + c + r + '" s="' + s + '" t="inlineStr"><is><t xml:space="preserve">' + esc(v) + "</t></is></c>"; }
    function val(c, r, s, v) { return '<c r="' + c + r + '" s="' + s + '"><v>' + v + "</v></c>"; }
    function fx(c, r, s, f, v) { return '<c r="' + c + r + '" s="' + s + '"><f>' + f + "</f><v>" + v + "</v></c>"; }
    var x = '<row r="1" ht="45" customHeight="1">' + COLS.map(function (c, i) { return txt(L[i], 1, 1, c[0]); }).join("") + "</row>";
    var tq = 0, tc = 0, tv = 0;
    filas.forEach(function (p, i) {
      var r = i + 2, pc = p.real * (1 - p.dc), pv = p.real * (1 - p.dv), g = pv - pc;
      tq += p.cant; tc += p.cant * pc; tv += p.cant * pv;
      x += '<row r="' + r + '">' + txt("A", r, 2, p.nombre) + val("B", r, 3, p.cant) + val("C", r, 4, p.real) +
        val("D", r, 5, p.dc) + fx("E", r, 4, "C" + r + "*(1-D" + r + ")", pc) +
        val("F", r, 5, p.dv) + fx("G", r, 4, "C" + r + "*(1-F" + r + ")", pv) +
        fx("H", r, 4, "G" + r + "-E" + r, g) +
        fx("I", r, 5, "IF(E" + r + "=0,0,H" + r + "/E" + r + ")", pc ? g / pc : 0) +
        fx("J", r, 5, "IF(G" + r + "=0,0,H" + r + "/G" + r + ")", pv ? g / pv : 0) +
        fx("K", r, 4, "B" + r + "*E" + r, p.cant * pc) + fx("L", r, 4, "B" + r + "*G" + r, p.cant * pv) +
        fx("M", r, 4, "L" + r + "-K" + r, p.cant * g) + "</row>";
    });
    var u = filas.length + 1, t = u + 1, gt = tv - tc;
    function suma(c, s, v) { return fx(c, t, s, "SUM(" + c + "2:" + c + u + ")", v); }
    x += '<row r="' + t + '">' + txt("A", t, 6, "TOTAL") + suma("B", 7, tq) +
      ["C", "D", "E", "F", "G", "H"].map(function (c) { return '<c r="' + c + t + '" s="6"/>'; }).join("") +
      fx("I", t, 9, "IF(K" + t + "=0,0,M" + t + "/K" + t + ")", tc ? gt / tc : 0) +
      fx("J", t, 9, "IF(L" + t + "=0,0,M" + t + "/L" + t + ")", tv ? gt / tv : 0) +
      suma("K", 8, tc) + suma("L", 8, tv) + suma("M", 8, gt) + "</row>";
    return '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>' +
      '<sheetViews><sheetView workbookViewId="0" showGridLines="0"><pane xSplit="1" ySplit="1" topLeftCell="B2" activePane="bottomRight" state="frozen"/></sheetView></sheetViews>' +
      "<cols>" + COLS.map(function (c, i) { return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + c[1] + '" customWidth="1"/>'; }).join("") + "</cols>" +
      "<sheetData>" + x + '</sheetData><autoFilter ref="A1:M' + u + '"/>' +
      '<pageSetup orientation="landscape" fitToWidth="1" fitToHeight="0"/></worksheet>';
  }
  function estilos() {
    var b = 'applyBorder="1" applyFont="1" applyFill="1" applyNumberFormat="1"';
    function xf(n, f, l, a) { return '<xf numFmtId="' + n + '" fontId="' + f + '" fillId="' + l + '" borderId="1" xfId="0" ' + b + (a ? ' applyAlignment="1">' + a + "</xf>" : "/>"); }
    return '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      '<numFmts count="2"><numFmt numFmtId="164" formatCode="#,##0.00;[Red]\\-#,##0.00"/><numFmt numFmtId="165" formatCode="0.0%;[Red]\\-0.0%"/></numFmts>' +
      '<fonts count="3"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts>' +
      '<fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF0B5E4D"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE6F4EE"/></patternFill></fill></fills>' +
      '<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left/><right/><top/><bottom style="thin"><color rgb="FFD5DCDA"/></bottom><diagonal/></border></borders>' +
      '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="10"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
      xf(0, 1, 2, '<alignment horizontal="center" vertical="center" wrapText="1"/>') +
      xf(0, 0, 0) + xf(3, 0, 0) + xf(164, 0, 0) + xf(165, 0, 0) + xf(0, 2, 3) + xf(3, 2, 3) + xf(164, 2, 3) + xf(165, 2, 3) +
      "</cellXfs></styleSheet>";
  }
  function crc(d) {
    var c = -1;
    for (var i = 0; i < d.length; i++) { c ^= d[i]; for (var k = 0; k < 8; k++) c = (c >>> 1) ^ (0xEDB88320 & -(c & 1)); }
    return (c ^ -1) >>> 0;
  }
  function zip(archivos) {
    var te = new TextEncoder(), partes = [], central = [], pos = 0, largo = 0;
    function cab(tam, lista) {
      var v = new DataView(new ArrayBuffer(tam)), o = 0;
      lista.forEach(function (e) { if (e[0] === 2) v.setUint16(o, e[1], true); else v.setUint32(o, e[1], true); o += e[0]; });
      return new Uint8Array(v.buffer);
    }
    archivos.forEach(function (a) {
      var n = te.encode(a[0]), d = te.encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' + a[1]), c = crc(d);
      var com = [[2, 20], [2, 0x800], [2, 0], [2, 0], [2, 33], [4, c], [4, d.length], [4, d.length], [2, n.length], [2, 0]];
      partes.push(cab(30, [[4, 0x04034b50]].concat(com)), n, d);
      central.push(cab(46, [[4, 0x02014b50], [2, 20]].concat(com, [[2, 0], [2, 0], [2, 0], [4, 0], [4, pos]])), n);
      pos += 30 + n.length + d.length; largo += 46 + n.length;
    });
    var fin = cab(22, [[4, 0x06054b50], [2, 0], [2, 0], [2, archivos.length], [2, archivos.length], [4, largo], [4, pos], [2, 0]]);
    return new Blob(partes.concat(central, [fin]), { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  }
  function libro(filas) {
    var R = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", P = "http://schemas.openxmlformats.org/package/2006/", T = "application/vnd.openxmlformats-officedocument.spreadsheetml.";
    return zip([
      ["[Content_Types].xml", '<Types xmlns="' + P + 'content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="' + T + 'sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="' + T + 'worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="' + T + 'styles+xml"/></Types>'],
      ["_rels/.rels", '<Relationships xmlns="' + P + 'relationships"><Relationship Id="rId1" Type="' + R + '/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
      ["xl/workbook.xml", '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="' + R + '"><sheets><sheet name="Ganancias" sheetId="1" r:id="rId1"/></sheets><definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">Ganancias!$A$1:$M$' + (filas.length + 1) + '</definedName></definedNames><calcPr fullCalcOnLoad="1"/></workbook>'],
      ["xl/_rels/workbook.xml.rels", '<Relationships xmlns="' + P + 'relationships"><Relationship Id="rId1" Type="' + R + '/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="' + R + '/styles" Target="styles.xml"/></Relationships>'],
      ["xl/styles.xml", estilos()],
      ["xl/worksheets/sheet1.xml", hoja(filas)]
    ]);
  }

  // ---------- Boton ----------
  function exportar() {
    var filas = leer();
    if (!filas.length) { toast("Aún no guardaste productos"); return; }
    var h = new Date(), dd = function (n) { return ("0" + n).slice(-2); };
    var a = document.createElement("a");
    a.href = URL.createObjectURL(libro(filas));
    a.download = "ganancias_" + h.getFullYear() + "-" + dd(h.getMonth() + 1) + "-" + dd(h.getDate()) + ".xlsx";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 10000);
  }
  document.getElementById("excel").addEventListener("click", exportar);
})();
