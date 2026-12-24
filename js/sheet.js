/* The spreadsheet on the page and the Excel download. Both come from the same
   cells, so the formulas people see are the formulas in the file.
   A cell is { v: value, f: Excel formula, k: format, url: link }.            */
window.SHEET = (() => {
  const L = n => String.fromCharCode(65 + n), t = (v, k = 't') => ({ v, k });
  const m = (v, f) => ({ v, f, k: 'm' }), n = (v, f, k = 'n') => ({ v, f, k });

  function build(D, calc, done) {
    const priced = done.filter(y => D.years[y].items), N = D.items.length, end = N + 1, S = N + 2, X = N + 3, T = N + 4;
    const tabs = priced.map((y, p) => {
      const Y = D.years[y], rows = [['Item', 'Size tracked', 'Shelf price', 'Package sold', 'Size adjustment', 'Adjusted price', 'Tax rate', 'Tax', 'Product detail'].map(h => t(h, 'h'))];
      D.items.forEach((i, r) => { const q = Y.items[i.id], R = r + 2, [a, b] = q.scale, rate = D.tax[i.tax];
        rows.push([t(i.name), t(i.size), m(q.shelf), t(q.pack), n(a / b, a === b ? null : `${a}/${b}`), m(calc.adj(y, i.id), `C${R}*E${R}`), n(rate, null, 'p'), m(calc.adj(y, i.id) * rate, `F${R}*G${R}`), t(q.note || '')]); });
      const line = (label, cell, k = 't') => rows.push([t(label, k), t(''), t(''), t(''), t(''), cell, t(''), t(''), t('')]);
      line('Subtotal', m(calc.sub(y), `SUM(F2:F${end})`)); line('Tax', m(calc.tax(y), `SUM(H2:H${end})`)); line('Total', { ...m(calc.total(y), `F${S}+F${X}`), k: 'mb' }, 'b');
      line('Median weekly earnings, Q3', m(Y.weekly)); line('Median monthly earnings', m(calc.monthly(y), `F${T + 1}*52/12`)); line('Cart as share of monthly earnings', n(calc.share(y) / 100, `F${T}/F${T + 2}`, 'p2'));
      if (p) line(`Change in total from ${priced[p - 1]}`, n(calc.total(y) / calc.total(priced[p - 1]) - 1, `F${T}/'${priced[p - 1]}'!F${T}-1`, 'p2'));
      return { name: String(y), rows };
    });
    // every year side by side
    const base = done[0], rows = [[t('Size-adjusted prices', 'h'), ...done.map(y => t(String(y), 'h')), t('Links', 'h')]];
    const across = (label, fn, k = 't') => rows.push([t(label, k), ...done.map((y, c) => fn(y, L(c + 1), D.years[y])), t('')]);
    const link = url => { rows.at(-1)[done.length + 1] = { v: url, url, k: 't' }; };
    D.items.forEach((i, r) => { across(`${i.name}, ${i.size}`, y => D.years[y].items ? m(calc.adj(y, i.id), `'${y}'!F${r + 2}`) : t('')); link(i.url); });
    across('Total with tax', y => D.years[y].items ? { ...m(calc.total(y), `'${y}'!F${T}`), k: 'mb' } : { ...m(calc.total(y)), k: 'mb' }, 'b');            // row N+2
    across(`Multiple of ${base}`, (y, c) => n(calc.total(y) / calc.total(base), `${c}${S}/$B$${S}`));
    across('Median weekly earnings, Q3', (y, c, Y) => m(Y.weekly)); link(D.links.weekly);
    across('Cart as share of monthly earnings', (y, c) => n(calc.share(y) / 100, `${c}${S}/(${c}${S + 2}*52/12)`, 'p2'));
    across('CPI, all items, November', (y, c, Y) => n(Y.cpi, null, 'n3')); link(D.links.cpi);
    across('CPI, food at home, November', (y, c, Y) => n(Y.foodCpi, null, 'n3')); link(D.links.foodCpi);
    across('Ten pizzas', (y, c, Y) => Y.pizza ? m(Y.pizza) : t('not priced')); link(D.links.pizza);
    across('Pizzas as share of monthly earnings', (y, c, Y) => Y.pizza ? n(Y.pizza / calc.monthly(y), `${c}${S + 6}/(${c}${S + 2}*52/12)`, 'p2') : t(''));
    across('Total at shelf prices, no size adjustment', y => D.years[y].items ? m(calc.sticker(y), `SUMPRODUCT('${y}'!C2:C${end},1+'${y}'!G2:G${end})`) : t(''));
    const R0 = rows.length, c0 = L(done.indexOf(priced[0]) + 1), since = (label, f, r) => across(label, (y, c) => D.years[y].items ? n(f(y) / f(priced[0]) - 1, `${c}${r}/$${c0}$${r}-1`, 'p2') : t(''));
    since(`Change since ${priced[0]}, shelf prices`, calc.sticker, R0); since(`Change since ${priced[0]}, same quantities`, calc.total, S);
    // the numbers behind the opening chart
    const food = { ...D.priorFoodCpi }; Object.keys(D.years).forEach(y => { food[y] = D.years[y].foodCpi; });
    const ch = [['Year', 'CPI food at home, Nov', 'Cart total, Dec', 'Grocery inflation', 'Cart inflation'].map(h => t(h, 'h'))], col = y => L(done.indexOf(y) + 1);
    Object.keys(food).map(Number).filter(y => y >= priced[0] - 1).forEach((y, i) => { const R = i + 2, has = priced.includes(y);
      ch.push([t(String(y)), n(food[y], null, 'n3'), has ? m(calc.total(y), `'All years'!${col(y)}${S}`) : t(''), food[y - 1] && i ? n(food[y] / food[y - 1] - 1, `B${R}/B${R - 1}-1`, 'p2') : t(''), has && priced.includes(y - 1) ? n(calc.total(y) / calc.total(y - 1) - 1, `C${R}/C${R - 1}-1`, 'p2') : t('')]); });
    return [{ name: 'All years', rows }, ...tabs.reverse(), { name: 'Inflation', rows: ch }];
  }

  const show = c => c.v === '' ? '' : ({ m: v => '$' + (Math.round(v * 100 + 1e-6) / 100).toFixed(2), mb: v => '$' + (Math.round(v * 100 + 1e-6) / 100).toFixed(2), n: v => String(+v.toFixed(4)), n3: v => v.toFixed(3), p: v => Math.round(v * 100) + '%', p2: v => (v * 100).toFixed(2) + '%' }[c.k] || String)(c.v);

  // ---- a small .xlsx writer: plain XML parts in an uncompressed zip ----
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const STYLE = { t: 0, h: 1, b: 2, m: 3, mb: 4, n: 5, n3: 6, p: 7, p2: 8, a: 9 };
  function xlsx(tabs) {
    const NS = 'http://schemas.openxmlformats.org/', head = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>', main = `xmlns="${NS}spreadsheetml/2006/main"`;
    const cell = (c, r, i) => { const ref = L(i) + (r + 1), s = c.url ? STYLE.a : STYLE[c.k];
      if (c.v === '') return '';
      if (c.url) return `<c r="${ref}" s="${s}" t="str"><f>${esc(`HYPERLINK("${c.url}","${c.v}")`)}</f><v>${esc(c.v)}</v></c>`;
      return typeof c.v === 'number' ? `<c r="${ref}" s="${s}">${c.f ? `<f>${esc(c.f)}</f>` : ''}<v>${c.v}</v></c>` : `<c r="${ref}" s="${s}" t="inlineStr"><is><t>${esc(c.v)}</t></is></c>`; };
    const files = {
      '[Content_Types].xml': `${head}<Types xmlns="${NS}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${tabs.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`,
      '_rels/.rels': `${head}<Relationships xmlns="${NS}package/2006/relationships"><Relationship Id="rId1" Type="${NS}officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
      'xl/workbook.xml': `${head}<workbook ${main} xmlns:r="${NS}officeDocument/2006/relationships"><sheets>${tabs.map((s, i) => `<sheet name="${esc(s.name)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>`,
      'xl/_rels/workbook.xml.rels': `${head}<Relationships xmlns="${NS}package/2006/relationships">${tabs.map((_, i) => `<Relationship Id="rId${i + 1}" Type="${NS}officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}<Relationship Id="rId99" Type="${NS}officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`,
      'xl/styles.xml': `${head}<styleSheet ${main}><numFmts count="3"><numFmt numFmtId="164" formatCode="&quot;$&quot;#,##0.00"/><numFmt numFmtId="165" formatCode="0.000"/><numFmt numFmtId="166" formatCode="0.0000"/></numFmts><fonts count="4"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font><font><u/><sz val="11"/><color rgb="FFC71E1D"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF1F5C46"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="10">${[[0, 0, 0], [0, 1, 2], [0, 2, 0], [164, 0, 0], [164, 2, 0], [166, 0, 0], [165, 0, 0], [9, 0, 0], [10, 0, 0], [0, 3, 0]].map(([nf, fo, fi]) => `<xf numFmtId="${nf}" fontId="${fo}" fillId="${fi}" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1"/>`).join('')}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`
    };
    tabs.forEach((s, i) => { files[`xl/worksheets/sheet${i + 1}.xml`] = `${head}<worksheet ${main}><sheetViews><sheetView workbookViewId="0"><pane xSplit="1" ySplit="1" topLeftCell="B2" activePane="bottomRight" state="frozen"/></sheetView></sheetViews><cols><col min="1" max="1" width="44" customWidth="1"/>${s.rows[0].map((c, x) => x ? `<col min="${x + 1}" max="${x + 1}" width="${c.v === 'Links' ? 52 : c.v === 'Product detail' ? 42 : 18}" customWidth="1"/>` : '').join('')}</cols><sheetData>${s.rows.map((r, y) => `<row r="${y + 1}">${r.map((c, x) => cell(c, y, x)).join('')}</row>`).join('')}</sheetData></worksheet>`; });
    return zip(files);
  }
  function zip(files) {
    const enc = new TextEncoder(), table = Array.from({ length: 256 }, (_, i) => { for (let k = 0; k < 8; k++) i = i & 1 ? 0xEDB88320 ^ (i >>> 1) : i >>> 1; return i >>> 0; });
    const crc = b => { let c = ~0; for (const x of b) c = table[(c ^ x) & 255] ^ (c >>> 8); return ~c >>> 0; };
    const rec = f => { const b = new DataView(new ArrayBuffer(f.reduce((s, [z]) => s + z, 0))); let o = 0; f.forEach(([z, v]) => { z === 2 ? b.setUint16(o, v, true) : b.setUint32(o, v, true); o += z; }); return new Uint8Array(b.buffer); };
    const out = [], dir = []; let at = 0, dirLen = 0, count = 0;
    for (const [name, text] of Object.entries(files)) {
      const nm = enc.encode(name), d = enc.encode(text), common = [[2, 20], [2, 0x0800], [2, 0], [2, 0], [2, 0x21], [4, crc(d)], [4, d.length], [4, d.length], [2, nm.length], [2, 0]];
      const h = rec([[4, 0x04034b50], ...common]), e = rec([[4, 0x02014b50], [2, 20], ...common, [2, 0], [2, 0], [2, 0], [4, 0], [4, at]]);
      out.push(h, nm, d); dir.push(e, nm); at += h.length + nm.length + d.length; dirLen += e.length + nm.length; count++;
    }
    return new Blob([...out, ...dir, rec([[4, 0x06054b50], [2, 0], [2, 0], [2, count], [2, count], [4, dirLen], [4, at], [2, 0]])], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }

  // ---- the on-page view ----
  function mount(root, tabs) {
    let on = 0, formulas = false, sel = null;
    root.innerHTML = `<div class="sh-tabs" role="group" aria-label="Choose a sheet">${tabs.map((s, i) => `<button type="button" data-t="${i}">${s.name}</button>`).join('')}</div><div class="sh-bar"><b></b><output></output><label><input type="checkbox"> Show formulas</label></div><div class="sh-scroll" tabindex="0" role="region" aria-label="Spreadsheet"></div>`;
    const box = root.querySelector('.sh-scroll'), [ref, out] = [root.querySelector('.sh-bar b'), root.querySelector('output')];
    const draw = () => {
      const { rows } = tabs[on];
      root.querySelectorAll('[data-t]').forEach((b, i) => b.setAttribute('aria-pressed', i === on));
      box.innerHTML = `<table><thead><tr><th></th>${rows[0].map((_, i) => `<th>${L(i)}</th>`).join('')}</tr></thead><tbody>${rows.map((r, y) => `<tr><th>${y + 1}</th>${r.map((c, x) => `<td data-r="${y}" data-c="${x}" class="k-${c.k}${typeof c.v === 'number' ? ' num' : ''}${c.f ? ' calc' : ''}${sel && sel[0] === y && sel[1] === x ? ' sel' : ''}">${c.url ? `<a href="${c.url}" target="_blank" rel="noopener">${c.v}</a>` : formulas && c.f ? '=' + c.f : show(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
      const c = sel && rows[sel[0]]?.[sel[1]];
      ref.textContent = c ? L(sel[1]) + (sel[0] + 1) : ''; out.textContent = !c ? 'Click any cell to see how it is calculated' : c.f ? `=${c.f}` : c.v === '' ? '' : show(c);
    };
    const start = () => { const y = tabs[on].rows.findIndex(r => r[0].k === 'b'); sel = y < 0 ? [tabs[on].rows.findLastIndex(r => r[4].f), 4] : [y, tabs[on].name === 'All years' ? tabs[on].rows[0].length - 2 : 5]; };
    root.addEventListener('click', e => { const b = e.target.closest('[data-t]'), d = e.target.closest('td'); if (b) { on = +b.dataset.t; start(); draw(); box.scrollLeft = 0; } else if (d && !e.target.closest('a')) { sel = [+d.dataset.r, +d.dataset.c]; draw(); } });
    root.querySelector('input').addEventListener('change', e => { formulas = e.target.checked; draw(); });
    on = Math.min(1, tabs.length - 1); start(); draw();
  }
  return { build, mount, xlsx };
})();
