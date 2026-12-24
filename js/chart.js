/* The star of the show: wages, grocery CPI and Kevin's cart, first year = 100.
   The lines rise out of the snow and the house sits underneath them.          */
window.CHART = (root, art, D, total, done) => {
  const base = done[0], last = done.at(-1), src = { ...D.history };
  Object.keys(D.years).forEach(y => { src[y] = [D.years[y].weekly, D.years[y].foodCpi]; });
  const years = Object.keys(src).map(Number).filter(y => y <= last).sort((a, b) => a - b);
  const ix = k => years.map(y => [y, 100 * src[y][k] / src[base][k]]);
  const S = [
    { name: 'Median wages', color: '#7ED9A6', pts: ix(0) },
    { name: 'Grocery CPI', color: '#F6C667', pts: ix(1) },
    { name: "Kevin's cart", color: '#FF7468', pts: done.map(y => [y, 100 * total(y) / total(base)]), cart: true }
  ];
  const top = Math.ceil(Math.max(...S.flatMap(s => s.pts.map(p => p[1]))) / 50) * 50;
  let at = null;

  function draw() {
    const W = root.clientWidth, small = W < 640, H = small ? 430 : Math.min(500, Math.max(400, W * .42));
    const m = { l: small ? 34 : 44, r: small ? 98 : 160, t: 18, b: 62 }, base0 = H - m.b;
    const X = y => m.l + (y - base) / (last - base) * (W - m.l - m.r), Y = v => base0 - (v - 100) / (top - 100) * (base0 - m.t);
    const path = p => 'M' + p.map(([y, v]) => `${X(y).toFixed(1)} ${Y(v).toFixed(1)}`).join('L');
    const ticks = []; for (let v = 100; v <= top; v += 50) ticks.push(v);
    const xt = (small ? [1990, 2000, 2010] : [1990, 1995, 2000, 2005, 2010, 2015, 2020]).filter(y => last - y > 2).concat(last);

    // end labels, nudged apart so they never collide
    const gap = small ? 45 : 54, ends = S.map(s => ({ s, y: Y(s.pts.at(-1)[1]), v: s.pts.at(-1)[1] })).sort((a, b) => a.y - b.y);
    for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < gap) ends[i].y = ends[i - 1].y + gap;
    const lx = X(last) + (small ? 10 : 16);

    // the house fits in the empty corner below the lines
    const hw = small ? (W - m.l - m.r) * .5 : Math.min(285, W * .25), hx = X(last) - hw * .98;
    const bauble = ([y, v]) => { const x = X(y), q = Y(v), r = small ? 4.5 : 8; return `<g><rect x="${x - 2.5}" y="${q - r - 4}" width="5" height="5" rx="1" fill="#F6C667"/><circle cx="${x}" cy="${q}" r="${r}" fill="#E5383B" stroke="#fff" stroke-width="2"/><path d="M${x - r * .5} ${q - r * .15}a${r * .55} ${r * .55} 0 0 1 ${r * .5} ${-r * .4}" stroke="#fff" stroke-width="1.500" fill="none" stroke-linecap="round"/></g>`; };
    const cart = S[2], [first, second] = cart.pts;

    root.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" tabindex="0" aria-label="Line chart, ${base} to ${last}, with ${base} set to 100. ${ends.map(e => `${e.s.name} reach ${Math.round(e.v)}`).join('. ')}. Arrow keys move through the years.">
      ${ticks.slice(1).map(v => `<path d="M${m.l} ${Y(v)}H${X(last)}" stroke="#fff" opacity=".16"/><text x="${m.l - 8}" y="${Y(v) + 4}" text-anchor="end" class="ax">${v}</text>`).join('')}
      <g class="hs" transform="translate(${hx} ${base0 - hw * 372 / 640}) scale(${hw / 640})">${art}</g>
      <rect x="${-2000}" y="${base0}" width="${W + 4000}" height="${m.b + 2}" fill="#fff"/>
      ${xt.map(y => `<text x="${X(y)}" y="${base0 + 30}" text-anchor="${y === base ? 'start' : 'middle'}" class="yr">${y}</text>`).join('')}
      <g fill="none" stroke-linejoin="round" stroke-linecap="round">
        ${S.slice(0, 2).map(s => `<path class="ln" pathLength="1" d="${path(s.pts)}" stroke="${s.color}" stroke-width="${small ? 3 : 4}"/>`).join('')}
        ${second ? `<path d="${path([first, second])}" stroke="${cart.color}" stroke-width="${small ? 3 : 4}" stroke-dasharray="1 ${small ? 8 : 10}"/>` : ''}
        <path d="${path(cart.pts.slice(1))}" stroke="${cart.color}" stroke-width="${small ? 3 : 4}"/></g>
      ${cart.pts.map(bauble).join('')}
      ${ends.map(e => `<text x="${lx}" y="${e.y}" class="end" fill="${e.s.color}"><tspan x="${lx}">${e.s.name}</tspan><tspan x="${lx}" dy="1.15em" class="big">+${Math.round(e.v - 100)}%</tspan></text>`).join('')}
      <g id="cross"></g></svg><div class="tip" hidden></div>`;

    const svg = root.querySelector('svg'), tip = root.querySelector('.tip'), cross = root.querySelector('#cross');
    const show = y => {
      at = y; if (y === null) { tip.hidden = true; cross.innerHTML = ''; return; }
      const x = X(y), hit = S.map(s => [s, s.pts.find(p => p[0] === y)]).filter(h => h[1]).sort((a, b) => b[1][1] - a[1][1]);
      cross.innerHTML = `<path d="M${x} ${m.t}V${base0}" stroke="#fff" opacity=".6"/>` + hit.filter(h => !h[0].cart).map(([s, p]) => `<circle cx="${x}" cy="${Y(p[1])}" r="5" fill="${s.color}" stroke="#10233A" stroke-width="2"/>`).join('');
      tip.innerHTML = `<b>${y}</b>` + hit.map(([s, p]) => `<span><i style="background:${s.cart ? '#C71E1D' : s.color}"></i>${s.name}<em>${p[1].toFixed(0)}</em></span>`).join('') + (hit.some(h => h[0].cart) ? '' : "<small>Cart not priced</small>");
      tip.hidden = false; const w = tip.offsetWidth; tip.style.left = Math.max(0, Math.min(W - w, x > W / 2 ? x - w - 14 : x + 14)) + 'px';
    };
    const pick = e => { const r = svg.getBoundingClientRect(); show(Math.max(base, Math.min(last, Math.round(base + (e.clientX - r.left - m.l) / (W - m.l - m.r) * (last - base))))); };
    svg.addEventListener('pointermove', pick); svg.addEventListener('pointerdown', pick);
    svg.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') show(null); }); svg.addEventListener('blur', () => show(null));
    svg.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!d) return; e.preventDefault(); show(Math.max(base, Math.min(last, (at ?? (d > 0 ? base - 1 : last + 1)) + d))); });
  }
  draw(); let w = root.clientWidth;
  addEventListener('resize', () => { if (root.clientWidth !== w) { w = root.clientWidth; at = null; draw(); } });
  return S;
};
