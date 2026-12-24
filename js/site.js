(() => {
  const D = window.HOME_ALONE, A = window.ART, C = A.C, $ = id => document.getElementById(id);
  const cents = n => Math.round(n * 100 + 1e-6) / 100;
  const usd = n => '$' + cents(n).toFixed(2);
  const pct = (n, d = 1) => { const r = Number(n.toFixed(d)); return (r > 0 ? '+' : r < 0 ? '−' : '') + Math.abs(r).toFixed(d) + '%'; };
  const item = Object.fromEntries(D.items.map(i => [i.id, i]));
  const all = Object.keys(D.years).map(Number).sort((a, b) => a - b);

  // ---- the arithmetic ----
  const adj = (y, id) => { const p = D.years[y].items[id]; return p.shelf * p.scale[0] / p.scale[1]; };
  const ready = y => !!D.years[y].movieTotal || D.items.every(i => typeof D.years[y].items?.[i.id]?.shelf === 'number');
  const taxOf = y => D.items.reduce((s, i) => s + adj(y, i.id) * D.tax[i.tax], 0);
  const subOf = y => D.items.reduce((s, i) => s + adj(y, i.id), 0);
  const total = y => D.years[y].movieTotal ?? subOf(y) + taxOf(y);
  const monthly = y => D.years[y].weekly * 52 / 12;
  const share = y => 100 * total(y) / monthly(y);

  const done = all.filter(ready), priced = done.filter(y => D.years[y].items), base = done[0];
  const last = priced.at(-1), waiting = all.filter(y => !ready(y));
  let year = last, picked = 'tide';

  // ---- hero ----
  $('lights').innerHTML = A.lights(); $('logo').innerHTML = A.logo;
  $('h-now').textContent = usd(total(last));
  $('h-when').textContent = `${waiting.some(y => y > last) ? `In ${last}` : 'Today'} the same cart ${waiting.some(y => y > last) ? 'cost' : 'costs'}`;
  const times = n => n < 1.95 ? `is ${n.toFixed(1)} times what it was in` : n < 2.05 ? 'has doubled since' : n < 2.5 ? 'has more than doubled since' : `is ${n.toFixed(1)} times what it was in`;
  const billX = total(last) / total(base);
  $('h-lede').innerHTML = `I refill the <i>Home Alone</i> shopping cart every December. The bill ${times(billX)} ${base}.`;
  if (waiting.length) { $('pending').hidden = false; $('pending').textContent = `${waiting[0]} cart prices are coming soon. Kevin is still in line.`; }

  // ---- the opening chart: annual inflation ----
  const food = { ...D.priorFoodCpi }; all.filter(y => D.years[y].foodCpi).forEach(y => { food[y] = D.years[y].foodCpi; });
  const rates = {
    cpi: all.filter(y => food[y] && food[y - 1]).map(y => [y, 100 * (food[y] / food[y - 1] - 1)]),
    cart: priced.filter(y => priced.includes(y - 1)).map(y => [y, 100 * (total(y) / total(y - 1) - 1)])
  };
  const went = v => Math.abs(v) < .05 ? 'did not change' : `${v > 0 ? 'rose' : 'fell'} ${Math.abs(v).toFixed(1)}%`;
  const [cy, cartRate] = rates.cart.at(-1), gv = rates.cpi.find(p => p[0] === cy)[1];
  $('star-h').textContent = `Grocery prices ${went(gv)} in ${cy}. Kevin's cart ${went(cartRate)}.`;
  CHART($('star'), A.house().replace(/^<svg[^>]*>|<\/svg>$/g, ''), rates);

  // ---- receipt ----
  const canColors = ['#B06F12', '#008947', '#A60F2D', '#00357A', C.plum]; // 2023-2025 match the Canva banners
  $('cans').innerHTML = all.map((y, i) => `<button class="can" type="button" data-y="${y}" ${ready(y) ? '' : 'disabled'} aria-pressed="${y === year}" aria-label="${y}, ${ready(y) ? usd(total(y)) : 'coming soon'}">${A.can(y, ready(y) ? usd(total(y)) : 'soon', canColors[i % canColors.length])}</button>`).join('');
  $('cans').addEventListener('click', e => {
    const b = e.target.closest('.can'); if (!b) return;
    year = +b.dataset.y;
    document.querySelectorAll('.can').forEach(c => c.setAttribute('aria-pressed', c === b));
    replay(b, 'swing'); receipt(); replay($('paper'), 'print');
  });
  function replay(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }

  function receipt() {
    const Y = D.years[year], movie = !Y.items;
    const rows = D.items.map(i => `<tr class="${i.id === picked ? 'on' : ''}"><td>${movie ? i.name : `<a href="${i.url}" target="_blank" rel="noopener">${i.name}</a>`}<small>${i.size}</small></td><td>${movie ? '' : usd(adj(year, i.id))}</td></tr>`).join('');
    const i = priced.indexOf(year), prev = i > 0 ? priced[i - 1] : null;
    const foot = movie ? 'Item prices are not shown in the movie.' : prev ? `${pct(100 * (total(year) / total(prev) - 1))} from ${prev}` : `${(total(year) / total(base)).toFixed(2)} times the 1990 total`;
    $('paper').innerHTML = `<h3>Kevin's groceries</h3><p class="st">${movie ? 'Chicago suburbs, in the movie' : 'Walmart.com, Pullman, WA'}<br>December ${year}</p>
      <table>${rows}${movie ? `<tr class="rule"><td>Coupon</td><td>−${usd(Y.coupon)}</td></tr><tr class="tot"><td>Total</td><td>${usd(Y.movieTotal)}</td></tr>`
        : `<tr class="rule"><td>Subtotal</td><td>${usd(subOf(year))}</td></tr><tr><td>Tax<small>1% groceries, 10% other</small></td><td>${usd(taxOf(year))}</td></tr><tr class="tot"><td>Total</td><td>${usd(total(year))}</td></tr>`}</table><p class="foot">${foot}</p>${movie ? '' : '<p class="st">Item names link to today\'s Walmart listing.</p>'}`;
  }
  $('goods').innerHTML = D.items.map(i => `<button class="good" type="button" data-id="${i.id}" aria-pressed="${i.id === picked}" aria-label="${i.name}" title="${i.name}">${A.icon(i.id)}</button>`).join('');
  $('goods').addEventListener('click', e => {
    const b = e.target.closest('.good'); if (!b) return;
    picked = b.dataset.id; document.querySelectorAll('.good').forEach(g => g.setAttribute('aria-pressed', g === b)); receipt(); detail();
  });
  function detail() {
    const p = D.years[last].items[picked], i = item[picked], same = p.scale[0] === p.scale[1];
    const max = Math.max(...priced.map(y => adj(y, picked)));
    const say = picked === 'army' ? `${usd(p.shelf)} for a set in ${last}. The set on the shelf changes every year, so this one is a rough match.`
      : same ? `${usd(p.shelf)} on the shelf in ${last}. No size adjustment needed.`
      : `In ${last} the shelf had ${p.pack} for ${usd(p.shelf)}. Scaled to ${i.size}, that is ${usd(adj(last, picked))}.`;
    $('detail').innerHTML = `<h3>${i.name}</h3><p class="say">${say}</p><p class="today"><a href="${i.url}" target="_blank" rel="noopener">See today's price at Walmart</a></p><div class="mini">${priced.map(y => `<div>${usd(adj(y, picked))}<i style="height:${(innerWidth > 860 ? 290 : 105) * adj(y, picked) / max}px;background:${y === last ? C.red : '#E3A5A8'}"></i>${y}</div>`).join('')}</div>`;
  }
  receipt(); detail();

  // ---- paychecks ----
  const shares = done.map(share), low = Math.min(...shares), record = share(last) === low;
  $('share-h').textContent = record ? 'The most affordable Home Alone yet' : `Kevin's cart takes ${share(last).toFixed(2)}% of a month's pay`;
  $('share').innerHTML = done.map((y, i) => `<div>${share(y).toFixed(2)}%<i style="height:${86 * share(y) / Math.max(...shares) * (innerWidth > 860 ? 3.2 : 2.6)}px;background:${i % 2 ? C.pine : C.red}"></i><span>${y}</span></div>`).join('');
  const L = D.years[last], B = D.years[base];
  const since = [['Median weekly earnings', L.weekly / B.weekly, C.pine], ['All consumer prices', L.cpi / B.cpi, '#6B7280'], ['Grocery prices', L.foodCpi / B.foodCpi, '#6B7280'], ["Kevin's cart", total(last) / total(base), C.red]].sort((a, b) => b[1] - a[1]);
  if (since[0][0] !== 'Median weekly earnings') $('since-h').textContent = 'How the cart compares';
  $('since-sub').textContent = `Percent increase, ${base} to ${last}`;
  $('since').innerHTML = since.map(([n, x, c]) => `<p>${n}<span><i style="width:${80 * (x - 1) / (since[0][1] - 1)}%;background:${c}"></i>${pct(100 * (x - 1), 0)}</span></p>`).join('');
  const clock = y => { const m = Math.round(total(y) / (D.years[y].weekly / 40) * 60); return `${Math.floor(m / 60)} hour${m >= 120 ? 's' : ''} ${m % 60} minutes`; };
  $('work').textContent = `At the median full-time wage and a 40-hour week, Kevin's cart took ${clock(base)} of work in ${base}. In ${last} it took ${clock(last)}.`;

  // ---- movers ----
  const pairs = priced.slice(1).map((y, i) => [priced[i], y]).reverse();
  const short = { milk: 'milk', tp: 'toilet paper', bread: 'bread', tide: 'Tide', oj: 'orange juice', sheets: 'dryer sheets', wrap: 'plastic wrap', turkey: 'turkey dinners', mac: 'mac and cheese', army: 'army men' };
  const cap = s => s[0].toUpperCase() + s.slice(1);
  $('pairs').innerHTML = pairs.map(([a, b], i) => `<button type="button" data-i="${i}" aria-pressed="${!i}">${a} to ${b}</button>`).join('');
  $('pairs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; document.querySelectorAll('#pairs button').forEach(x => x.setAttribute('aria-pressed', x === b)); movers(pairs[b.dataset.i]); });
  function movers([a, b]) {
    const ch = D.items.map(i => ({ id: i.id, name: i.name, v: 100 * (adj(b, i.id) / adj(a, i.id) - 1) })).sort((x, y) => y.v - x.v);
    const top = ch[0], bot = ch.at(-1), lim = Math.max(...ch.map(c => Math.abs(c.v)));
    $('move-h').textContent = top.v > 0.05 && bot.v < -0.05 ? `${cap(short[top.id])} went up the most, ${short[bot.id]} fell the most` : 'What moved in the cart';
    const row = (n, v, cls = '') => { const w = (innerWidth > 860 ? 38 : 30) * Math.abs(v) / lim, up = v > 0, flat = Math.abs(v) < 0.05;
      return `<div class="row ${cls}"><span>${n}</span><div class="track">${flat ? '' : `<i style="width:${w}%;left:${up ? 50 : 50 - w}%;background:${cls ? C.gold : up ? '#E8605F' : '#4FB286'}"></i>`}<b style="${up || flat ? `left:calc(${50 + (flat ? 0 : w)}% + 10px)` : `right:calc(${50 + w}% + 8px)`}">${flat ? 'No change' : pct(v)}</b></div></div>`; };
    $('move').innerHTML = row('Whole cart', 100 * (total(b) / total(a) - 1), 'all') + ch.map(c => row(c.name, c.v)).join('');
  }
  movers(pairs[0]);

  // ---- shrinkflation and pizza ----
  const tide = [2023, 2024, 2025].map(y => [y, parseFloat(D.years[y].items.tide.pack)]);
  $('jugs').innerHTML = tide.map(([y, oz]) => `<div>${A.jug(oz / tide[0][1], 'jug' + y)}<p><b>${oz} fl oz</b>${usd(D.years[y].items.tide.shelf)} in ${y}</p></div>`).join('');
  $('pies').innerHTML = done.filter(y => D.years[y].pizza).map(y => { const s = 100 * D.years[y].pizza / monthly(y); return `<div>${A.pizza(s)}<p><b>${usd(D.years[y].pizza)}</b>${y}, ${s.toFixed(2)}% of a month's pay</p></div>`; }).join('');

  // ---- spreadsheet ----
  const tabs = SHEET.build(D, { adj, sub: subOf, tax: taxOf, total, monthly, share }, done);
  SHEET.mount($('grid'), tabs);
  const save = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
  $('xlsx').addEventListener('click', () => save(SHEET.xlsx(tabs), 'home-alone-price-index.xlsx'));

  $('csv').addEventListener('click', () => {
    const q = v => /[",]/.test(v) ? `"${String(v).replace(/"/g, '""')}"` : v, out = [['year', 'item', 'size_tracked', 'shelf_price', 'package', 'scale', 'adjusted_price', 'tax_rate', 'current_listing']];
    priced.forEach(y => D.items.forEach(i => { const p = D.years[y].items[i.id]; out.push([y, i.name, i.size, p.shelf.toFixed(2), p.pack, (p.scale[0] / p.scale[1]).toFixed(4), adj(y, i.id).toFixed(4), D.tax[i.tax], i.url]); }));
    done.forEach(y => out.push([y, 'TOTAL WITH TAX', '', '', '', '', total(y).toFixed(4), '', '']));
    save(new Blob([out.map(r => r.map(q).join(',')).join('\n') + '\n'], { type: 'text/csv' }), 'home-alone-price-index.csv');
  });

  // ---- snow ----
  const cv = $('snow'), cx = cv.getContext('2d');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let W, H, F, on = true, raf;
    const size = () => { W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight; F = Array.from({ length: Math.min(90, W / 12) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.4, s: .3 + Math.random() * .8, p: Math.random() * 6 })); };
    const tick = () => { cx.clearRect(0, 0, W, H); cx.fillStyle = 'rgba(255,255,255,.75)'; F.forEach(f => { f.y += f.s; f.p += .012; f.x += Math.sin(f.p) * .35; if (f.y > H) { f.y = -4; f.x = Math.random() * W; } cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 7); cx.fill(); }); raf = on ? requestAnimationFrame(tick) : 0; };
    size(); tick(); addEventListener('resize', size);
    new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) tick(); }).observe(cv);
  }
})();
