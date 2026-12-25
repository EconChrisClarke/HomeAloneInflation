/* The opening chart: annual inflation, grocery CPI against Kevin's cart.
   The bottom of the plot is the snow. The house stands under the first year,
   where the cart has no rate because there is no earlier cart to compare.    */
window.CHART = (root, art, rates) => {
  const S = [{ name: 'Grocery CPI', color: '#F6C667', pts: rates.cpi }, { name: "Kevin's cart", color: '#FF7468', pts: rates.cart, cart: true }];
  const years = rates.cpi.map(p => p[0]), a = years[0], z = years.at(-1), all = S.flatMap(s => s.pts.map(p => p[1]));
  const hi = Math.ceil(Math.max(...all) + .3), low = Math.min(-1, Math.floor(Math.min(...all)) - 1), lo = hi - low > 9 ? low - 1 : low, step = hi - lo > 9 ? 2 : 1;
  const pct = (v, d = 1) => { const r = Number(v.toFixed(d)); return (r > 0 ? '+' : r < 0 ? '−' : '') + Math.abs(r).toFixed(d) + '%'; };

  function draw() {
    const W = root.clientWidth, small = W < 640, H = small ? 430 : Math.min(500, Math.max(400, W * .42));
    const m = { l: small ? 60 : 130, r: small ? 86 : 170, t: 26, b: 62 }, floor = H - m.b, gap = (W - m.l - m.r) / Math.max(1, z - a), sw = small ? 3 : 5, r = small ? 7 : 10;
    const X = y => m.l + (y - a) * gap, Y = v => floor - (v - lo) / (hi - lo) * (floor - m.t);
    const ticks = []; for (let v = Math.ceil((lo + .5) / step) * step; v <= hi; v += step) ticks.push(v);
    const hw = Math.min(small ? 100 : 290, gap * .92), hx = small ? 34 : 54;
    const dot = (s, [y, v]) => { const x = X(y), q = Y(v); return s.cart
      ? `<rect x="${x - 3}" y="${q - r - 5}" width="6" height="6" rx="1" fill="#F6C667"/><circle cx="${x}" cy="${q}" r="${r}" fill="#E5383B" stroke="#fff" stroke-width="2"/><path d="M${x - r * .5} ${q - r * .15}a${r * .55} ${r * .55} 0 0 1 ${r * .5} ${-r * .4}" stroke="#fff" stroke-width="1.500" fill="none" stroke-linecap="round"/>`
      : `<circle cx="${x}" cy="${q}" r="${r * .7}" fill="${s.color}" stroke="#10233A" stroke-width="2"/>`; };
    const other = s => S[1 - S.indexOf(s)], above = (s, y, v) => { const o = other(s).pts.find(p => p[0] === y); return o ? v > o[1] || (v === o[1] && !s.cart) : !s.cart; };
    // name + value at the end of each line: keep clear of the zero line and of each other
    const ends = S.map(s => { const [y, v] = s.pts.at(-1), z0 = Y(0); let q = Y(v) - 3; if (q - 16 < z0 && q + 32 > z0) q = v >= 0 ? z0 - 36 : z0 + 22; return { s, y, v, q }; });
    if (ends[0].y === ends[1].y) { const [u, d] = ends[0].v >= ends[1].v ? ends : [ends[1], ends[0]], short = 54 - (d.q - u.q); if (short > 0) { u.q -= short / 2; d.q += short / 2; } }
    const label = (s, [y, v], i) => { const x = X(y), q = Y(v), end = i === s.pts.length - 1;
      return end ? `<text x="${x + r + 8}" y="${ends.find(e => e.s === s).q}" class="end" fill="${s.color}">${s.name}<tspan x="${x + r + 8}" dy="1.1em" class="big">${pct(v)}</tspan></text>`
        : `<text x="${x}" y="${q + (above(s, y, v) ? -r - 8 : r + 22)}" text-anchor="middle" class="val" fill="${s.color}">${pct(v)}</text>`; };
    const say = S.map(s => `${s.name}: ${s.pts.map(([y, v]) => `${y}, ${pct(v)}`).join('; ')}`).join('. ');

    root.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart of annual inflation. ${say}.">
      ${ticks.map(v => `<path d="M${small ? 34 : 44} ${Y(v)}H${W}" stroke="#fff" opacity="${v ? .15 : .75}" stroke-width="${v ? 1 : 2}"/><text x="${small ? 28 : 36}" y="${Y(v) + 4}" text-anchor="end" class="ax">${v ? pct(v, 0) : '0%'}</text>`).join('')}
      <g transform="translate(${hx} ${floor - hw * 372 / 640}) scale(${hw / 640})">${art}</g>
      <rect x="-2000" y="${floor}" width="${W + 4000}" height="${m.b + 2}" fill="#D3E7F2"/>
      ${years.map(y => `<text x="${X(y)}" y="${floor + 32}" text-anchor="middle" class="yr">${y}</text>`).join('')}
      ${S.map(s => `<path class="ln" pathLength="1" d="M${s.pts.map(([y, v]) => `${X(y)} ${Y(v)}`).join('L')}" fill="none" stroke="${s.color}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`).join('')}
      ${S.map(s => s.pts.map(p => dot(s, p)).join('') + s.pts.map((p, i) => label(s, p, i)).join('')).join('')}</svg>`;
  }
  draw(); let w = root.clientWidth;
  addEventListener('resize', () => { if (root.clientWidth !== w) { w = root.clientWidth; draw(); } });
};

/* The pizza chart: median monthly pay against ten pizzas, both as percent change
   since the first year. The first gap is shortened and dashed; later years are to scale. */
window.PIZZA = (root, rows) => {
  const RED = '#C71E1D', PINE = '#1F5C46', first = rows[0], last = rows.at(-1), next = rows[1];
  const ch = (r, k) => 100 * (r[k] / first[k] - 1), money = (v, d) => '$' + v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const pie = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#F6C667" stroke="#B86F28" stroke-width="${r * .22}"/>${[[-.35, -.3], [.35, -.2], [0, .4]].map(([a, b]) => `<circle cx="${x + a * r}" cy="${y + b * r}" r="${r * .2}" fill="${RED}"/>`).join('')}`;
  function draw() {
    const W = root.clientWidth, small = W < 640, H = small ? 470 : 540, m = { l: small ? 42 : 110, r: small ? 38 : 100, t: small ? 74 : 70, b: small ? 104 : 128 };
    const span = W - m.l - m.r, jump = small ? .3 : .34, unit = (1 - jump) / (last.year - next.year), X = r => m.l + span * (r === first ? 0 : jump + unit * (r.year - next.year));
    const top = Math.max(...rows.map(r => ch(r, 'pay'))), bot = Math.min(...rows.map(r => ch(r, 'pizza'))), floor = H - m.b, lo = bot - (small ? 56 : 62), Y = v => floor - (v - lo) / (top - lo) * (floor - m.t);
    const line = (k, c) => `<path d="M${X(first)} ${Y(0)}L${X(next)} ${Y(ch(next, k))}" stroke="${c}" stroke-width="${small ? 3 : 5}" stroke-dasharray="${small ? '3 8' : '4 12'}" stroke-linecap="round" fill="none"/><path d="M${rows.slice(1).map(r => `${X(r)} ${Y(ch(r, k))}`).join('L')}" stroke="${c}" stroke-width="${small ? 4 : 6}" stroke-linejoin="round" stroke-linecap="round" fill="none"/>`;
    const grid = []; for (let v = 0; v <= top; v += 100) grid.push(v);
    const say = rows.map(r => `${r.year}: monthly pay ${money(r.pay, 0)}, ten pizzas ${money(r.pizza, 2)}, ${(100 * r.pizza / r.pay).toFixed(2)}% of a month's pay`).join('; ');
    root.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart. ${say}.">
      ${grid.map(v => `<path d="M0 ${Y(v)}H${W}" stroke="#B9A2A6" opacity="${v ? .45 : 1}" stroke-width="${v ? 1 : 2}"/><text x="0" y="${Y(v) - 7}" class="pax">${v ? '+' + v + '%' : '0%'}</text>`).join('')}
      <rect x="0" y="${floor}" width="${W}" height="${m.b}" rx="14" fill="#fff"/>
      ${rows.map(r => `<path d="M${X(r)} ${Y(ch(r, 'pay'))}V${floor}" stroke="#B9A2A6" stroke-dasharray="2 5"/>`).join('')}
      ${line('pay', PINE)}${line('pizza', RED)}
      ${rows.map(r => { const x = X(r), a = Y(ch(r, 'pay')), b = Y(ch(r, 'pizza')), R = small ? 12 : 18;
        return `${r === first ? '' : `<circle cx="${x}" cy="${a}" r="${small ? 6 : 9}" fill="${PINE}" stroke="#FFF1F2" stroke-width="3"/>`}<text x="${x}" y="${a - (r === first ? R + 12 : small ? 15 : 22)}" class="pay">${money(r.pay, 0)}</text>${pie(x, b, R)}<text x="${x}" y="${b + R + (small ? 23 : 38)}" class="cost">${money(r.pizza, 2)}</text>
        <text x="${x}" y="${floor + (small ? 30 : 38)}" class="pyr">${r.year}</text><text x="${x}" y="${floor + (small ? 57 : 78)}" class="shr">${(100 * r.pizza / r.pay).toFixed(2)}%</text>${small ? '' : `<text x="${x}" y="${floor + 104}" class="of">of a month's pay</text>`}`; }).join('')}
      ${small ? `<text x="${W / 2}" y="${floor + 84}" class="of">of a month's pay</text>` : ''}
      <text x="${X(next) + (last.year - next.year) * unit * span / 2}" y="${Y(ch(next, 'pay')) + (small ? 42 : 58)}" class="nm" fill="${PINE}">Median monthly pay</text>
      <text x="${X(next) + (last.year - next.year) * unit * span / 2}" y="${Y(ch(next, 'pizza')) - (small ? 30 : 42)}" class="nm" fill="${RED}">10 large pizzas</text></svg>`;
  }
  draw(); let w = root.clientWidth;
  addEventListener('resize', () => { if (root.clientWidth !== w) { w = root.clientWidth; draw(); } });
};
