/* The second chart: annual inflation, grocery CPI against Kevin's cart.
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
    const hw = small ? Math.min(180, m.l + gap + 10) : Math.min(290, gap * .92), hx = small ? -16 : 54;
    const dot = (s, [y, v]) => { const x = X(y), q = Y(v); return s.cart
      ? `<rect x="${x - 3}" y="${q - r - 5}" width="6" height="6" rx="1" fill="#F6C667"/><circle cx="${x}" cy="${q}" r="${r}" fill="#E5383B" stroke="#fff" stroke-width="2"/><path d="M${x - r * .5} ${q - r * .15}a${r * .55} ${r * .55} 0 0 1 ${r * .5} ${-r * .4}" stroke="#fff" stroke-width="1.500" fill="none" stroke-linecap="round"/>`
      : `<circle cx="${x}" cy="${q}" r="${r * .7}" fill="${s.color}" stroke="#10233A" stroke-width="2"/>`; };
    const other = s => S[1 - S.indexOf(s)], above = (s, y, v) => { const o = other(s).pts.find(p => p[0] === y); return o ? v > o[1] || (v === o[1] && !s.cart) : !s.cart; };
    // name + value at the end of each line: keep clear of the zero line and of each other
    const ends = S.map(s => { const [y, v] = s.pts.at(-1), z0 = Y(0); let q = Y(v) - 3; if (q - 16 < z0 && q + 32 > z0) q = v >= 0 ? z0 - 36 : z0 + 22; return { s, y, v, q }; });
    if (ends[0].y === ends[1].y) { const [u, d] = ends[0].v >= ends[1].v ? ends : [ends[1], ends[0]], short = 54 - (d.q - u.q); if (short > 0) { u.q -= short / 2; d.q += short / 2; } }
    const label = (s, [y, v], i) => { const x = X(y), q = Y(v), end = i === s.pts.length - 1;
      return end ? `<text x="${x + r + 8}" y="${ends.find(e => e.s === s).q}" class="end" fill="${s.color}">${s.name}<tspan x="${x + r + 8}" dy="1.1em" class="big">${pct(v)}</tspan></text>`
        : small && s.cart && !i ? `<text x="${x + r + 5}" y="${q + 19}" class="val" fill="${s.color}">${pct(v)}</text>` // beside the point, clear of the house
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

/* Shared by the charts that jump from 1990 to 2023: the first gap is shortened and
   dashed, and the years after it are to scale. */
window.LEAP = (years, l, span, jump) => y => l + span * (y === years[0] ? 0 : jump + (1 - jump) * (y - years[1]) / (years.at(-1) - years[1]));

/* The opening chart: what the cart costs each year, in dollars. The ground is $0. */
window.BASKET = (root, art, rows) => {
  const LINE = '#FF7468', years = rows.map(r => r[0]), z = rows.length - 1, usd = v => '$' + v.toFixed(2);
  function draw() {
    const W = root.clientWidth, small = W < 640, left = innerHeight - root.getBoundingClientRect().top - scrollY; // on a phone, fill what is left of the first screen
    const H = small ? Math.min(440, Math.max(270, left)) : Math.min(560, Math.max(430, W * .47)), m = { l: small ? 54 : 128, r: small ? 26 : 76, t: small ? 40 : 52, b: small ? 46 : 62 }, floor = H - m.b;
    const top = Math.max(...rows.map(r => r[1])), X = LEAP(years, m.l, W - m.l - m.r, small ? .24 : .36), Y = v => floor - v / top * (floor - m.t), r = small ? 7 : 11;
    const grid = []; for (let v = 10; v < top; v += 10) grid.push(v);
    const mid = (X(years[1]) + X(years[z])) / 2, aw = Math.min(small ? 250 : 470, (floor - m.t - (small ? 34 : 52)) * 620 / 400), P = rows.map(([y, v]) => `${X(y)} ${Y(v)}`);
    root.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart of what Kevin's groceries cost. ${rows.map(([y, v]) => `${y}: ${usd(v)}`).join('; ')}. Below the line, a drawing of a shopper in a winter hat behind a full shopping cart.">
      ${grid.map(v => `<path d="M${small ? 32 : 44} ${Y(v)}H${W}" stroke="#fff" opacity=".15"/><text x="${small ? 26 : 36}" y="${Y(v) + 4}" text-anchor="end" class="ax">$${v}</text>`).join('')}
      <rect x="-2000" y="${floor}" width="${W + 4000}" height="${m.b + 2}" fill="#D3E7F2"/><ellipse cx="${mid - (small ? 14 : 30)}" cy="${floor + 1}" rx="${aw * .43}" ry="${small ? 5 : 9}" fill="#A9C8DB"/>
      <g transform="translate(${mid - aw / 2 - (small ? 14 : 30)} ${floor - aw * 396 / 620}) scale(${aw / 620})">${art}</g>
      <path d="M${P[0]}L${P[1]}" stroke="${LINE}" stroke-width="${small ? 3 : 5}" stroke-dasharray="${small ? '2 8' : '3 12'}" stroke-linecap="round"/><path class="ln" pathLength="1" d="M${P.slice(1).join('L')}" fill="none" stroke="${LINE}" stroke-width="${small ? 4 : 6}" stroke-linejoin="round" stroke-linecap="round"/>
      ${rows.map(([y, v], i) => { const x = X(y), q = Y(v), end = !i || i === z;
        return `<rect x="${x - 3}" y="${q - r - 5}" width="6" height="6" rx="1" fill="#F6C667"/><circle cx="${x}" cy="${q}" r="${r}" fill="#E5383B" stroke="#fff" stroke-width="2"/><text x="${x}" y="${q - r - (small ? 13 : 17)}" class="amt" fill="${!i ? '#8FD6FF' : i === z ? '#7DE8B2' : '#fff'}">${usd(v)}</text><text x="${x}" y="${floor + (small ? 28 : 33)}" text-anchor="middle" class="yr">${y}</text>`; }).join('')}</svg>`;
  }
  draw(); let w = root.clientWidth;
  if (document.fonts) document.fonts.ready.then(() => { if (w < 640) draw(); });
  addEventListener('resize', () => { if (root.clientWidth !== w) { w = root.clientWidth; draw(); } });
};

/* Growth since 1990: yearly lines for pay and prices, and the cart for the years it was priced. */
window.GROW = (root, series) => {
  function draw() {
    const W = root.clientWidth, small = W < 560, H = small ? 420 : 460, m = { l: 0, r: small ? 112 : 176, t: 18, b: 34 }, floor = H - m.b;
    const all = series.flatMap(s => s.pts), a = Math.min(...all.map(p => p[0])), z = Math.max(...all.map(p => p[0])), top = Math.max(...all.map(p => p[1]));
    const X = y => 6 + m.l + (y - a) / (z - a) * (W - m.l - m.r - 6), Y = v => floor - v / top * (floor - m.t), grid = []; for (let v = 0; v <= top; v += 50) grid.push(v);
    const ends = series.map(s => ({ s, q: Y(s.pts.at(-1)[1]), v: s.pts.at(-1)[1] })).sort((p, q) => p.q - q.q), gap = small ? 40 : 46;
    ends.forEach((e, i) => { if (i) e.q = Math.max(e.q, ends[i - 1].q + gap); });
    const ticks = [a, 2000, 2010, 2020, z];
    root.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart, percent change since ${a}. By ${z}: ${ends.map(e => `${e.s.name} +${Math.round(e.v)}%`).join('; ')}.">
      ${grid.map(v => `<path d="M0 ${Y(v)}H${W - m.r + 6}" stroke="#7A5C1E" opacity="${v ? .28 : .9}" stroke-width="${v ? 1 : 2}"/>${v ? `<text x="0" y="${Y(v) - 6}" class="gx">+${v}%</text>` : ''}`).join('')}
      ${ticks.map((y, i) => `<text x="${X(y)}" y="${H - 8}" class="gy" text-anchor="${i ? 'middle' : 'start'}">${y}</text>`).join('')}
      ${series.map(s => { const g = s.pts.findIndex((p, i) => i && p[0] - s.pts[i - 1][0] > 1), P = s.pts.map(p => `${X(p[0])} ${Y(p[1])}`);
        return g > 0 ? `<path d="M${P.slice(0, g + 1).join('L')}" stroke="${s.color}" stroke-width="4" stroke-dasharray="1 9" stroke-linecap="round" fill="none"/><path d="M${P.slice(g).join('L')}" stroke="${s.color}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>${s.pts.slice(g).map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="4.500" fill="${s.color}" stroke="#F6C667" stroke-width="1.500"/>`).join('')}`
          : `<path d="M${P.join('L')}" stroke="${s.color}" stroke-width="${s.wide ? 5 : 3.5}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`; }).join('')}
      ${ends.map(e => `<path d="M${X(z) + 7} ${Y(e.v)}L${X(z) + 17} ${e.q}" stroke="${e.s.color}" stroke-width="1.500" fill="none"/><text x="${X(z) + 21}" y="${e.q + 1}" class="gn" fill="${e.s.color}">${e.s.name}<tspan x="${X(z) + 21}" dy="1.05em" class="gv">+${Math.round(e.v)}%</tspan></text>`).join('')}</svg>`;
  }
  draw(); let w = root.clientWidth;
  addEventListener('resize', () => { if (root.clientWidth !== w) { w = root.clientWidth; draw(); } });
};

/* The pizza chart: ten pizzas as a percent of median monthly pay. */
window.PIZZA = (root, rows) => {
  const RED = '#C71E1D', years = rows.map(r => r.year), share = r => 100 * r.pizza / r.pay, money = v => '$' + v.toFixed(2);
  const pie = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#F6C667" stroke="#B86F28" stroke-width="${r * .24}"/>${[[-.4, -.35], [.35, -.3], [.05, .1], [-.35, .4], [.42, .38]].map(([a, b]) => `<circle cx="${x + a * r}" cy="${y + b * r}" r="${r * .17}" fill="${RED}"/>`).join('')}`;
  function draw() {
    const W = root.clientWidth, small = W < 640, H = small ? 430 : 520, m = { l: small ? 22 : 122, r: small ? 22 : 84, t: small ? 62 : 84, b: small ? 76 : 92 }, floor = H - m.b;
    const top = Math.max(...rows.map(share)), X = LEAP(years, m.l, W - m.l - m.r, small ? .25 : .36), Y = v => floor - v / top * (floor - m.t), R = small ? 15 : 25, P = rows.map(r => `${X(r.year)} ${Y(share(r))}`);
    const bleed = small ? 20 : 0, price = small ? ` style="font-size:${Math.min(24, W * .0523)}px"` : ''; // on a phone the price strip runs edge to edge
    const grid = []; for (let v = 1; v < top; v += small ? 2 : 1) grid.push(v);
    root.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart of ten large pizzas as a percent of median monthly pay. ${rows.map(r => `${r.year}: ${share(r).toFixed(2)}%, ${money(r.pizza)}`).join('; ')}.">
      ${grid.map(v => `<path d="M0 ${Y(v)}H${W}" stroke="#B9A2A6" opacity=".45"/><text x="0" y="${Y(v) - 6}" class="pax">${v}%</text>`).join('')}
      <path d="M${P[0]}L${P[1]}L${X(years[1])} ${floor}L${X(years[0])} ${floor}z" fill="#F6C667" opacity=".35"/><path d="M${P.slice(1).join('L')}L${X(years.at(-1))} ${floor}L${X(years[1])} ${floor}z" fill="#F6C667" opacity=".8"/>
      <path d="M${P[0]}L${P[1]}" stroke="${RED}" stroke-width="${small ? 4 : 6}" stroke-dasharray="${small ? '3 9' : '4 14'}" stroke-linecap="round"/><path d="M${P.slice(1).join('L')}" stroke="${RED}" stroke-width="${small ? 5 : 7}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <rect x="${-bleed}" y="${floor}" width="${W + 2 * bleed}" height="${m.b}" rx="${small ? 0 : 14}" fill="#fff"/><path d="M${-bleed} ${floor}H${W + bleed}" stroke="#B86F28" stroke-width="4"/>
      ${rows.map(r => { const x = X(r.year), q = Y(share(r)); return `${pie(x, q, R)}<text x="${x}" y="${q - R - (small ? 11 : 17)}" class="cost">${share(r).toFixed(2)}%</text><text x="${x}" y="${floor + (small ? 29 : 36)}" class="pyr">${r.year}</text><text x="${x}" y="${floor + (small ? 57 : 69)}" class="shr"${price}>${money(r.pizza)}</text>`; }).join('')}</svg>`;
  }
  draw(); let w = root.clientWidth;
  addEventListener('resize', () => { if (root.clientWidth !== w) { w = root.clientWidth; draw(); } });
};
