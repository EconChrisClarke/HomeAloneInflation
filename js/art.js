/* Original drawings for the site. No film stills and no brand logos. */
window.ART = (() => {
  const C = { red:'#C71E1D', dred:'#96151A', navy:'#1B3A5C', amber:'#E8A33D', gold:'#F6C667',
              pine:'#1F5C46', dpine:'#143F31', rose:'#FFF1F2', blush:'#F6CDD1', snow:'#FFFFFF', plum:'#7C4A8D' };
  const wrap = s => `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">${s}</svg>`;

  const icons = {
    milk: `<path d="M20 22 26 10h14l6 12v34H20z" fill="${C.snow}"/><path d="M26 10h14l6 12H20z" fill="${C.blush}"/><rect x="25" y="5" width="16" height="6" rx="1" fill="${C.red}"/><path d="M20 34c8-6 18 6 26 0v14H20z" fill="${C.navy}"/>`,
    tp: `<rect x="8" y="30" width="24" height="26" rx="4" fill="${C.snow}"/><rect x="32" y="30" width="24" height="26" rx="4" fill="${C.blush}"/><rect x="8" y="8" width="24" height="24" rx="4" fill="${C.blush}"/><rect x="32" y="8" width="24" height="24" rx="4" fill="${C.snow}"/><g fill="${C.amber}"><ellipse cx="20" cy="13" rx="7" ry="3"/><ellipse cx="44" cy="13" rx="7" ry="3"/><ellipse cx="20" cy="35" rx="7" ry="3"/><ellipse cx="44" cy="35" rx="7" ry="3"/></g>`,
    bread: `<path d="M8 26c-5-10 6-14 12-12h26c10-2 14 8 8 13v25H8z" fill="${C.amber}"/><path d="M13 27c-3-7 4-9 8-8h12c8-1 10 6 6 9v19H13z" fill="${C.rose}"/><circle cx="21" cy="30" r="3" fill="${C.red}"/><circle cx="31" cy="36" r="3" fill="${C.navy}"/><circle cx="21" cy="41" r="3" fill="${C.pine}"/>`,
    tide: `<rect x="17" y="5" width="16" height="10" rx="2" fill="${C.navy}"/><path d="M15 15h20c4 0 6 3 8 7l8 8c3 3 3 6 3 9v13a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6V21c0-4 2-6 5-6z" fill="${C.red}"/><path d="M41 29l6 6v8h-6z" fill="${C.rose}"/><circle cx="25" cy="38" r="11" fill="${C.gold}"/><circle cx="25" cy="38" r="5.500" fill="${C.red}"/>`,
    oj: `<rect x="25" y="4" width="14" height="8" rx="2" fill="${C.pine}"/><path d="M26 12h12c0 8 10 8 10 18v24a5 5 0 0 1-5 5H21a5 5 0 0 1-5-5V30c0-10 10-10 10-18z" fill="${C.amber}"/><circle cx="32" cy="39" r="11" fill="${C.rose}"/><circle cx="32" cy="39" r="8.500" fill="${C.gold}"/><path d="M32 31v16M24 39h16M26.500 33.500l11 11M37.500 33.500l-11 11" stroke="${C.rose}" stroke-width="1.500"/>`,
    sheets: `<path d="M20 20C22 8 30 14 32 8c4 6 12 2 12 12z" fill="${C.snow}"/><rect x="7" y="20" width="50" height="36" rx="3" fill="${C.navy}"/><rect x="7" y="20" width="50" height="8" fill="${C.gold}"/><path d="M20 45c-5 0-5-7 0-7 1-6 9-6 10-1 6-2 8 8 1 8z" fill="${C.snow}"/><path d="M42 36v12M36 42h12" stroke="${C.gold}" stroke-width="3" stroke-linecap="round"/>`,
    wrap: `<path d="M12 22h42v20c-6 5-10-3-16 2s-12 0-16 3-10 0-10-5z" fill="${C.blush}" opacity=".85"/><rect x="5" y="14" width="54" height="16" rx="3" fill="${C.pine}"/><rect x="5" y="14" width="13" height="16" rx="3" fill="${C.red}"/><rect x="24" y="19" width="28" height="6" rx="3" fill="${C.rose}"/>`,
    turkey: `<rect x="5" y="14" width="54" height="38" rx="5" fill="${C.pine}"/><rect x="10" y="19" width="26" height="28" rx="4" fill="${C.rose}"/><path d="M15 35c0-9 14-12 16-3 1 6-4 9-9 9s-7-2-7-6z" fill="${C.amber}"/><path d="M29 38l5 5" stroke="${C.rose}" stroke-width="3"/><rect x="40" y="19" width="14" height="12" rx="3" fill="${C.gold}"/><rect x="40" y="35" width="14" height="12" rx="3" fill="${C.red}"/>`,
    mac: `<rect x="5" y="14" width="54" height="38" rx="5" fill="${C.red}"/><ellipse cx="32" cy="33" rx="21" ry="13" fill="${C.rose}"/><g fill="none" stroke="${C.amber}" stroke-width="4.500" stroke-linecap="round"><path d="M18 33c0-6 8-6 8 0"/><path d="M29 29c0-6 8-6 8 0"/><path d="M39 35c0-6 7-6 7 0"/><path d="M27 41c0-6 8-6 8 0"/></g>`,
    army: `<ellipse cx="32" cy="57" rx="20" ry="4" fill="${C.dpine}"/><g fill="#5C9A62"><path d="M23 16c0-11 18-11 18 0l2 2H21z"/><rect x="26" y="17" width="12" height="8" rx="4"/><path d="M23 26h18l2 16H21z"/><path d="M22 41h9l-2 15h-9zM33 41h9l3 15h-9z"/></g><path d="M12 35 52 25" stroke="#3C7448" stroke-width="4" stroke-linecap="round"/><path d="M23 28l-4 8 8-2M41 28l3 5-9 2" stroke="#5C9A62" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`
  };

  function house(){
    const win = (x,y,w=34,h=50,extra='') => `<g><rect x="${x-9}" y="${y}" width="8" height="${h}" fill="${C.dpine}"/><rect x="${x+w+1}" y="${y}" width="8" height="${h}" fill="${C.dpine}"/><rect class="pane" x="${x}" y="${y}" width="${w}" height="${h}" fill="${C.gold}"/>${extra}<path d="M${x+w/2} ${y}v${h}M${x} ${y+h/3}h${w}M${x} ${y+2*h/3}h${w}" stroke="${C.rose}" stroke-width="2.500"/><rect x="${x-3}" y="${y+h}" width="${w+6}" height="5" fill="${C.snow}"/></g>`;
    const kid = `<g fill="${C.navy}"><circle cx="319" cy="183" r="8"/><path d="M308 203c0-14 22-14 22 0z"/><path d="M310 181c0-12 18-12 18 0z" fill="${C.red}"/><circle cx="319" cy="170" r="3" fill="${C.red}"/></g>`;
    const bulbs = (x0,x1,y,n) => Array.from({length:n},(_,i)=>{const x=x0+(x1-x0)*i/(n-1);return `<circle class="tw t${i%4}" cx="${x}" cy="${y+(i%2?3:0)}" r="3.600" fill="${[C.red,C.gold,'#4FB286',C.rose][i%4]}"/>`}).join('');
    const tree = (x,y,s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-14" width="12" height="16" fill="#4A2B22"/><path d="M0-150 34-96H20l28 42H32l26 42H-58l26-42h-16l28-42h-14z" fill="${C.pine}"/><path d="M0-150 14-128c-8 6-18 6-28 0zM-34-54h-14l12-18c20 14 48 14 72 0l12 18H34c-20 12-46 12-68 0z" fill="${C.snow}" opacity=".9"/></g>`;
    return `<svg viewBox="0 0 640 430" role="img" aria-label="A brick house on a snowy night with Christmas lights along the roof and a kid in a red hat in an upstairs window">
      ${tree(48,372,1.15)}${tree(606,374,1.3)}
      <rect x="142" y="52" width="34" height="80" fill="${C.dred}"/><rect x="464" y="52" width="34" height="80" fill="${C.dred}"/>
      <rect x="137" y="46" width="44" height="9" rx="4" fill="${C.snow}"/><rect x="459" y="46" width="44" height="9" rx="4" fill="${C.snow}"/>
      <path d="M92 146 168 76h304l76 70z" fill="#33465F"/><path d="M112 128 168 76h304l56 52c-36-12-60 8-104-2s-70 10-110 2-76 8-114 0-60 6-88 0z" fill="${C.snow}"/>
      <rect x="108" y="146" width="424" height="222" fill="${C.red}"/>
      <path d="M108 184h424M108 222h424M108 260h424M108 298h424M108 336h424" stroke="${C.dred}" stroke-width="2" opacity=".45"/>
      <rect x="100" y="140" width="440" height="11" fill="${C.rose}"/>${bulbs(106,534,154,30)}
      ${win(136,174)}${win(218,174)}${win(302,174,34,50,kid)}${win(388,174)}${win(470,174)}
      ${win(136,272,34,62)}${win(218,272,34,62)}${win(388,272,34,62)}${win(470,272,34,62)}
      <path d="M276 262 320 238l44 24z" fill="${C.rose}"/><rect x="282" y="262" width="76" height="106" fill="${C.rose}"/><rect x="294" y="272" width="52" height="96" fill="${C.pine}"/>
      <circle cx="320" cy="302" r="13" fill="none" stroke="#4FB286" stroke-width="7"/><path d="M320 313l-7 9M320 313l7 9" stroke="${C.red}" stroke-width="4"/><circle cx="339" cy="328" r="2.500" fill="${C.gold}"/>
      <path d="M0 372c70-22 150-2 220-6s60-4 100-4 130 10 190 2 90-10 130 8v58H0z" fill="${C.snow}"/><path d="M-1500 372H0v58h-1500zM639 372h1500v58H639z" fill="${C.snow}"/>
      <path d="M296 364h48l44 66H252z" fill="${C.blush}"/>
    </svg>`;
  }

  /* Kevin at the checkout, drawn from scratch in flat shapes. Feet of the cart sit at y=440. */
  function shopper(){
    const skin='#F3C9A5', coat='#B99B6B', coatD='#96794C', knit='#EFE3CF', steel='#C9D3DC';
    const flake=(x,y)=>`<path d="M${x-9} ${y}l9-9 9 9-9 9z" fill="${C.red}"/><circle cx="${x}" cy="${y}" r="3" fill="${knit}"/>`;
    const wires=Array.from({length:13},(_,i)=>{const t=i/12;return `M${72+476*t} 262L${112+396*t} 392`}).join('');
    const roll=(x,y)=>`<rect x="${x}" y="${y}" width="50" height="58" rx="9" fill="#fff"/><ellipse cx="${x+25}" cy="${y+9}" rx="24" ry="9" fill="#EAF1F6"/><ellipse cx="${x+25}" cy="${y+9}" rx="8" ry="3.500" fill="#A98A63"/><path d="M${x} ${y+36}h50" stroke="#8FC4E8" stroke-width="7"/>`;
    return `<svg viewBox="0 0 620 440">
      <path d="M178 330c-4-74 26-116 84-126h96c58 10 88 52 84 126z" fill="${coat}"/><path d="M262 204l-26 126M358 204l26 126" stroke="${coatD}" stroke-width="5" fill="none"/>
      <path d="M252 206c-22 4-34 16-36 34l62 14zM368 206c22 4 34 16 36 34l-62 14z" fill="${coatD}"/>
      <path d="M262 190h96l14 34c-34 22-90 22-124 0z" fill="${C.red}"/><path d="M284 226h42l8 90h-54z" fill="${C.red}"/><path d="M256 212c34 18 74 18 108 0M286 250h42M284 274h46" stroke="${C.dred}" stroke-width="5" fill="none"/>
      <ellipse cx="310" cy="134" rx="66" ry="70" fill="${skin}"/><path d="M249 108v44M371 108v44" stroke="${skin}" stroke-width="14" stroke-linecap="round"/>
      <path d="M254 116c8-12 20-16 30-16M366 116c-8-12-20-16-30-16" stroke="#C99A5B" stroke-width="9" stroke-linecap="round" fill="none"/>
      <circle cx="287" cy="140" r="7" fill="${C.navy}"/><circle cx="333" cy="140" r="7" fill="${C.navy}"/><circle cx="289.500" cy="137.500" r="2.300" fill="#fff"/><circle cx="335.500" cy="137.500" r="2.300" fill="#fff"/>
      <path d="M277 124c6-5 13-5 18-2M343 124c-6-5-13-5-18-2" stroke="#A97B42" stroke-width="4.500" stroke-linecap="round" fill="none"/><path d="M310 146c-3 8-4 11 2 12" stroke="#D79F78" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M298 175c8 3 16 3 24-1" stroke="#B4574C" stroke-width="5" stroke-linecap="round" fill="none"/>
      <circle cx="266" cy="160" r="9" fill="#EFA58C" opacity=".6"/><circle cx="354" cy="160" r="9" fill="#EFA58C" opacity=".6"/>
      <path d="M240 104C238 34 270 14 310 14s72 20 70 90z" fill="${knit}"/><path d="M243 76h134v-12H246zM256 36h108l-10-9H266z" fill="${C.red}"/>${flake(262,54)}${flake(294,51)}${flake(326,51)}${flake(358,54)}
      <rect x="232" y="84" width="156" height="30" rx="14" fill="${knit}"/><path d="M250 86v26M268 86v26M286 86v26M304 86v26M322 86v26M340 86v26M358 86v26M374 87v24" stroke="#D6C6A9" stroke-width="4"/>
      <circle cx="310" cy="13" r="13" fill="${C.red}"/>
      <path d="M204 306c4-24 14-40 36-52M416 306c-4-24-14-40-36-52" stroke="${coat}" stroke-width="42" stroke-linecap="round"/>
      <rect x="62" y="240" width="496" height="13" rx="6.500" fill="${C.pine}"/>
      
      <g transform="rotate(-9 110 300)"><rect x="82" y="216" width="50" height="168" rx="4" fill="${C.pine}"/><rect x="82" y="216" width="50" height="30" rx="4" fill="${C.red}"/><rect x="97" y="262" width="20" height="94" rx="10" fill="${C.rose}"/></g>
      <g transform="rotate(5 180 320)"><path d="M146 268c-8-14 6-24 20-20h40c16-4 28 8 18 20v116h-78z" fill="#fff"/><path d="M172 250l-8-24h38l-6 24z" fill="#EAF1F6"/><g><circle cx="164" cy="284" r="8" fill="${C.red}"/><circle cx="190" cy="276" r="8" fill="${C.gold}"/><circle cx="210" cy="294" r="8" fill="#3E7CB1"/><circle cx="178" cy="308" r="8" fill="#3E7CB1"/><circle cx="204" cy="326" r="8" fill="${C.red}"/><circle cx="162" cy="332" r="8" fill="${C.gold}"/></g></g>
      <rect x="226" y="286" width="84" height="100" rx="4" fill="#3E7CB1"/><rect x="226" y="286" width="84" height="20" rx="4" fill="${C.gold}"/><circle cx="268" cy="342" r="19" fill="#fff"/>
      <rect x="250" y="326" width="112" height="60" rx="4" fill="${C.dred}"/><rect x="260" y="336" width="92" height="40" rx="4" fill="${C.rose}"/><path d="M276 362c0-18 30-22 34-4 2 10-8 14-18 14s-16-2-16-10z" fill="${C.amber}"/><rect x="322" y="342" width="22" height="28" rx="3" fill="${C.pine}"/>
      <path d="M344 300l14-24h40l14 24v86h-68z" fill="#fff"/><path d="M358 276h40l14 24h-68z" fill="${C.gold}"/><rect x="358" y="266" width="40" height="11" fill="#EAF1F6"/><circle cx="378" cy="342" r="20" fill="${C.amber}"/><path d="M378 322v40M358 342h40M364 328l28 28M392 328l-28 28" stroke="#fff" stroke-width="2.500"/>
      ${roll(406,268)}${roll(452,274)}${roll(406,322)}${roll(452,328)}
      <g transform="translate(-24 0)"><path d="M482 306c0-10 6-16 14-18v-14h42v14c12 4 18 16 18 30l-6 72h-68z" fill="#F0642F"/><rect x="494" y="232" width="46" height="46" rx="6" fill="#D94A1B"/><rect x="492" y="274" width="50" height="8" fill="${C.navy}"/><circle cx="516" cy="340" r="19" fill="${C.gold}"/><circle cx="516" cy="340" r="9" fill="${C.red}"/></g>
      <g fill="${skin}"><rect x="222" y="234" width="50" height="29" rx="13"/><rect x="348" y="234" width="50" height="29" rx="13"/></g><path d="M235 246v13M247 246v13M259 246v13M361 246v13M373 246v13M385 246v13" stroke="#D79F78" stroke-width="3" stroke-linecap="round"/>
      <path d="${wires}M84 302h452M96 344h428" stroke="${steel}" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M66 262h488M110 392h400" stroke="#E6ECF1" stroke-width="10" stroke-linecap="round"/><path d="M128 396l-12 20M492 396l12 20" stroke="${steel}" stroke-width="8"/>
      <circle cx="116" cy="424" r="15" fill="#33465F"/><circle cx="116" cy="424" r="5" fill="${steel}"/><circle cx="504" cy="424" r="15" fill="#33465F"/><circle cx="504" cy="424" r="5" fill="${steel}"/>
    </svg>`;
  }

  function lights(){
    const n=26, w=1560; let wire='', b='';
    for(let i=0;i<n;i++){ const x=i*60; wire+=`Q${x+30} 34 ${x+60} 8 `;
      [[15,19],[45,19]].forEach(([dx,dy],k)=>{const c=[C.red,C.amber,'#4FB286',C.rose][(i*2+k)%4];
        b+=`<g class="tw t${(i*2+k)%4}"><rect x="${x+dx-3}" y="${dy-1}" width="6" height="7" fill="#0C1B2D"/><path d="M${x+dx-6} ${dy+6}h12c2 8-3 14-6 17-3-3-8-9-6-17z" fill="${c}"/></g>`;});}
    return `<svg viewBox="0 0 ${w} 48" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="M0 8 ${wire}" fill="none" stroke="#0C1B2D" stroke-width="3"/>${b}</svg>`;
  }

  function can(year,label,color){
    return `<svg viewBox="0 0 120 210" aria-hidden="true"><path d="M60 0v84" stroke="${C.gold}" stroke-width="4" stroke-dasharray="7 3"/><path d="M18 122C18 70 102 70 102 122" fill="none" stroke="#C9D3DC" stroke-width="4"/>
      <path d="M12 118v72c0 20 96 20 96 0v-72z" fill="#AEBBC7"/><path d="M12 134v44c0 20 96 20 96 0v-44c0 18-96 18-96 0z" fill="${color}"/>
      <ellipse cx="60" cy="118" rx="48" ry="13" fill="#DCE4EA"/><ellipse cx="60" cy="118" rx="39" ry="9" fill="${color}"/><path d="M84 122c2 14 1 24 5 24s4-12 4-27z" fill="${color}"/>
      <text x="60" y="169" text-anchor="middle" font-family="Fraunces,serif" font-weight="700" font-size="25" fill="#fff">${year}</text><text x="60" y="187" text-anchor="middle" font-family="Inter,sans-serif" font-weight="600" font-size="13" fill="#fff">${label}</text></svg>`;
  }


  function jug(frac,id){
    const top=20+(1-frac)*170;
    return `<svg viewBox="0 0 170 210" aria-hidden="true"><defs><clipPath id="${id}"><path d="M34 30h58c14 0 20 10 26 22l26 26c8 8 10 16 10 26v72c0 14-8 22-20 22H36c-14 0-22-8-22-22V52c0-14 8-22 20-22z"/></clipPath></defs>
      <rect x="40" y="4" width="48" height="26" rx="5" fill="${C.navy}"/><g clip-path="url(#${id})"><rect width="170" height="210" fill="#fff" opacity=".28"/><rect y="${28+(1-frac)*170}" width="170" height="210" fill="${C.amber}"/></g>
      <path d="M34 30h58c14 0 20 10 26 22l26 26c8 8 10 16 10 26v72c0 14-8 22-20 22H36c-14 0-22-8-22-22V52c0-14 8-22 20-22z" fill="none" stroke="#fff" stroke-width="4"/><path d="M112 82l22 22v32h-22z" fill="${C.red}" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg>`;
  }

  const logo = `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="${C.red}"/><g fill="none" stroke="#fff" stroke-width="9.500"><path d="M21.500 10.500v74h69"/><path d="M30 82 80 14M24 26l64 44" stroke-linecap="round"/></g></svg>`;
  return { icon:id=>wrap(icons[id]), house, shopper, lights, can, jug, logo, C };
})();
