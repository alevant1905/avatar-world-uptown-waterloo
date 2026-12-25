l="${roof}"/>
      <path d="M${x + w - 48} ${y0 - 44} h18 M${x + w - 48} ${y0 - 32} h18 M${x + w - 48} ${y0 - 20} h18" stroke="rgba(0,0,0,.18)" stroke-width="2"/>
      <rect x="${x + w - 51}" y="${y0 - 58}" width="24" height="7" rx="2" fill="rgba(0,0,0,.28)"/>
      ${special ? `
      <circle class="smoke-p" cx="${x + w - 39}" cy="${y0 - 66}" r="5" fill="rgba(255,255,255,.85)"/>
      <circle class="smoke-p s2" cx="${x + w - 43}" cy="${y0 - 78}" r="6.5" fill="rgba(255,255,255,.85)"/>
      <circle class="smoke-p s3" cx="${x + w - 36}" cy="${y0 - 92}" r="5" fill="rgba(255,255,255,.85)"/>` : ""}
      ${win(x + 22)}
      ${win(x + w - 62)}
      <text x="${cx}" y="${y0 + 26}" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="15" fill="#5a4636">${num}</text>
      <rect x="${cx - 20}" y="${FEET - 74}" width="40" height="74" rx="4" fill="${door}"/>
      <rect x="${cx - 14}" y="${FEET - 66}" width="12" height="24" rx="2" fill="rgba(255,255,255,.22)"/>
      <rect x="${cx + 2}" y="${FEET - 66}" width="12" height="24" rx="2" fill="rgba(255,255,255,.22)"/>
      <rect x="${cx - 14}" y="${FEET - 36}" width="12" height="30" rx="2" fill="rgba(0,0,0,.14)"/>
      <rect x="${cx + 2}" y="${FEET - 36}" width="12" height="30" rx="2" fill="rgba(0,0,0,.14)"/>
      <circle cx="${cx + 11}" cy="${FEET - 38}" r="3" fill="#ffd166"/>
      <rect x="${cx - 36}" y="${FEET - 92}" width="72" height="10" rx="4" fill="${roof}"/>
      <rect x="${cx - 34}" y="${FEET - 82}" width="6" height="82" fill="#fff"/>
      <rect x="${cx + 28}" y="${FEET - 82}" width="6" height="82" fill="#fff"/>
      <rect x="${cx - 34}" y="${FEET - 82}" width="6" height="82" fill="rgba(0,0,0,.06)"/>
      <rect x="${cx - 28}" y="${FEET - 6}" width="56" height="6" rx="2" fill="#b8b2a6"/>
      ${special ? `
      <circle cx="${cx}" cy="${FEET - 102}" r="7" fill="#ffe9a0" stroke="#7a5c48" stroke-width="3"/>
      <text x="${cx + 34}" y="${FEET - 96}" font-size="16">💛</text>
      <rect x="${cx - 20}" y="${FEET + 2}" width="40" height="9" rx="3" fill="#c96a4b"/>
      <text x="${cx}" y="${FEET + 9.5}" text-anchor="middle" font-size="7" font-weight="bold" fill="#fff">WELCOME</text>
      <g transform="translate(${cx - 52} ${FEET})">
        <rect x="-8" y="-16" width="16" height="16" rx="3" fill="#b98a5a"/>
        <circle cx="0" cy="-20" r="6" fill="#ef476f"/><circle cx="-6" cy="-16" r="5" fill="#ffd166"/><circle cx="6" cy="-16" r="5" fill="#9a68e0"/>
      </g>
      <g transform="translate(${cx + 52} ${FEET})">
        <rect x="-8" y="-16" width="16" height="16" rx="3" fill="#b98a5a"/>
        <circle cx="0" cy="-20" r="6" fill="#4cc9f0"/><circle cx="-6" cy="-16" r="5" fill="#ff9f68"/><circle cx="6" cy="-16" r="5" fill="#06d6a0"/>
      </g>` : ""}
    </g>`;
  }

  /* round 90: 85 Albert St — a proper THREE-storey family house with a warm
     basement rec-room window, so the outside finally matches the floors inside:
     main floor (open-concept kitchen/dining/living), the girls' floor (Emy,
     Vilda & Athena), our floor (Alex & Stella's bedroom + offices) and the
     rec room below. Neighbours 81 & 83 keep their classic two-storey look. */
  function tallHouse85(x, w) {
    const y0 = FEET - 300;                 /* three 100px storeys */
    const cx = x + w / 2;
    const color = "#cfe0f0", roof = "#5a5e7a", doorC = "#2a9d8f";
    let siding = "";
    for (let sy = y0 + 14; sy < FEET - 4; sy += 14) siding += `<path d="M${x + 3} ${sy} h${w - 6}" stroke="rgba(0,0,0,.055)" stroke-width="2"/>`;
    let shingles = "";
    for (let r = 1; r <= 3; r++) {
      const yy = y0 - 64 + r * 16;
      const half = (r * 16 / 64) * (w / 2 + 12);
      shingles += `<path d="M${cx - half + 4} ${yy} h${half * 2 - 8}" stroke="rgba(0,0,0,.14)" stroke-width="2.5"/>`;
    }
    /* upper-storey window (36 x 46) with an optional flower box */
    const upWin = (wx, wy, flowers) => `
      <rect x="${wx}" y="${wy}" width="36" height="46" rx="3" fill="#cfe8f7" stroke="#fff" stroke-width="3.5"/>
      <path d="M${wx + 18} ${wy} v46 M${wx} ${wy + 23} h36" stroke="#fff" stroke-width="2.2"/>
      <path d="M${wx + 5} ${wy + 38} L${wx + 26} ${wy + 8}" stroke="#fff" stroke-width="3.5" opacity=".25" stroke-linecap="round"/>
      <rect x="${wx - 4}" y="${wy + 46}" width="44" height="5" rx="2" fill="#fff" stroke="rgba(0,0,0,.12)" stroke-width="1.2"/>
      ${flowers ? `
      <rect x="${wx - 1}" y="${wy + 51}" width="38" height="9" rx="3" fill="#8a5a44"/>
      <circle cx="${wx + 6}" cy="${wy + 50}" r="4" fill="#ef476f"/><circle cx="${wx + 16}" cy="${wy + 48}" r="4" fill="#ffd166"/><circle cx="${wx + 26}" cy="${wy + 50}" r="4" fill="#9a68e0"/>
      <circle cx="${wx + 2}" cy="${wy + 53}" r="2.8" fill="#5a9e4b"/><circle cx="${wx + 11}" cy="${wy + 55}" r="2.6" fill="#4c8a3f"/><circle cx="${wx + 21}" cy="${wy + 55}" r="2.6" fill="#5a9e4b"/><circle cx="${wx + 30}" cy="${wy + 53}" r="2.8" fill="#4c8a3f"/>` : ""}`;
    /* main-floor window (40 x 54) flanking the front door */
    const gWin = (wx) => `
      <rect x="${wx}" y="472" width="40" height="54" rx="3" fill="#cfe8f7" stroke="#fff" stroke-width="4"/>
      <path d="M${wx + 20} 472 v54 M${wx} 499 h40" stroke="#fff" stroke-width="2.5"/>
      <path d="M${wx + 6} 518 L${wx + 30} 480" stroke="#fff" stroke-width="4" opacity=".25" stroke-linecap="round"/>
      <rect x="${wx - 4}" y="526" width="48" height="6" rx="2" fill="#fff" stroke="rgba(0,0,0,.12)" stroke-width="1.5"/>`;
    return `<g>
      <rect x="${x}" y="${y0}" width="${w}" height="300" fill="${color}"/>
      ${siding}
      <rect x="${x}" y="${y0}" width="${w}" height="7" fill="rgba(0,0,0,.08)"/>
      <path d="M${x - 12} ${y0} L${cx} ${y0 - 64} L${x + w + 12} ${y0} Z" fill="${roof}"/>
      ${shingles}
      <path d="M${x - 12} ${y0} L${cx} ${y0 - 64} L${x + w + 12} ${y0}" stroke="rgba(0,0,0,.15)" stroke-width="3" fill="none"/>
      <rect x="${x + w - 48}" y="${y0 - 54}" width="18" height="42" fill="${roof}"/>
      <path d="M${x + w - 48} ${y0 - 44} h18 M${x + w - 48} ${y0 - 32} h18 M${x + w - 48} ${y0 - 20} h18" stroke="rgba(0,0,0,.18)" stroke-width="2"/>
      <rect x="${x + w - 51}" y="${y0 - 58}" width="24" height="7" rx="2" fill="rgba(0,0,0,.28)"/>
      <circle class="smoke-p" cx="${x + w - 39}" cy="${y0 - 66}" r="5" fill="rgba(255,255,255,.85)"/>
      <circle class="smoke-p s2" cx="${x + w - 43}" cy="${y0 - 78}" r="6.5" fill="rgba(255,255,255,.85)"/>
      <circle class="smoke-p s3" cx="${x + w - 36}" cy="${y0 - 92}" r="5" fill="rgba(255,255,255,.85)"/>
      <!-- floor divider bands: main / girls' floor / our floor -->
      <rect x="${x}" y="358" width="${w}" height="4" fill="rgba(0,0,0,.07)"/>
      <rect x="${x}" y="458" width="${w}" height="4" fill="rgba(0,0,0,.07)"/>
      <text x="${cx}" y="${y0 + 26}" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="15" fill="#5a4636">85</text>
      <!-- third floor — Alex & Stella's offices and our bedroom -->
      ${upWin(x + 23, 300, false)}${upWin(x + 82, 300, false)}${upWin(x + 141, 300, false)}
      <!-- second floor — Emy, Vilda & Athena's rooms, flower boxes out front -->
      ${upWin(x + 23, 386, true)}${upWin(x + 82, 386, true)}${upWin(x + 141, 386, true)}
      <!-- main floor — open-concept kitchen, dining & living -->
      ${gWin(x + 22)}${gWin(x + w - 62)}
      <!-- basement rec-room window, warm and glowing -->
      <path d="M${x + 26} 552 V542 A12 8 0 0 1 ${x + 50} 542 V552 Z" fill="#ffe9a0" stroke="#fff" stroke-width="3" opacity=".92"/>
      <path d="M${x + 38} 536 V552" stroke="#fff" stroke-width="2"/>
      <!-- front door + porch, exactly where it has always been -->
      <rect x="${cx - 20}" y="${FEET - 74}" width="40" height="74" rx="4" fill="${doorC}"/>
      <rect x="${cx - 14}" y="${FEET - 66}" width="12" height="24" rx="2" fill="rgba(255,255,255,.22)"/>
      <rect x="${cx + 2}" y="${FEET - 66}" width="12" height="24" rx="2" fill="rgba(255,255,255,.22)"/>
      <rect x="${cx - 14}" y="${FEET - 36}" width="12" height="30" rx="2" fill="rgba(0,0,0,.14)"/>
      <rect x="${cx + 2}" y="${FEET - 36}" width="12" height="30" rx="2" fill="rgba(0,0,0,.14)"/>
      <circle cx="${cx + 11}" cy="${FEET - 38}" r="3" fill="#ffd166"/>
      <rect x="${cx - 36}" y="${FEET - 92}" width="72" height="10" rx="4" fill="${roof}"/>
      <rect x="${cx - 34}" y="${FEET - 82}" width="6" height="82" fill="#fff"/>
      <rect x="${cx + 28}" y="${FEET - 82}" width="6" height="82" fill="#fff"/>
      <rect x="${cx - 34}" y="${FEET - 82}" width="6" height="82" fill="rgba(0,0,0,.06)"/>
      <rect x="${cx - 28}" y="${FEET - 6}" width="56" height="6" rx="2" fill="#b8b2a6"/>
      <circle cx="${cx}" cy="${FEET - 102}" r="7" fill="#ffe9a0" stroke="#7a5c48" stroke-width="3"/>
      <text x="${cx + 34}" y="${FEET - 96}" font-size="16">💛</text>
      <rect x="${cx - 20}" y="${FEET + 2}" width="40" height="9" rx="3" fill="#c96a4b"/>
      <text x="${cx}" y="${FEET + 9.5}" text-anchor="middle" font-size="7" font-weight="bold" fill="#fff">WELCOME</text>
      <g transform="translate(${cx - 52} ${FEET})">
        <rect x="-8" y="-16" width="16" height="16" rx="3" fill="#b98a5a"/>
        <circle cx="0" cy="-20" r="6" fill="#ef476f"/><circle cx="-6" cy="-16" r="5" fill="#ffd166"/><circle cx="6" cy="-16" r="5" fill="#9a68e0"/>
      </g>
      <g transform="translate(${cx + 52} ${FEET})">
        <rect x="-8" y="-16" width="16" height="16" rx="3" fill="#b98a5a"/>
        <circle cx="0" cy="-20" r="6" fill="#4cc9f0"/><circle cx="-6" cy="-16" r="5" fill="#ff9f68"/><circle cx="6" cy="-16" r="5" fill="#06d6a0"/>
      </g>
    </g>`;
  }

  /* ----- realistic street furniture ----- */
  function seams(x0, x1) {
    let s = "";
    for (let sx = x0 + 46; sx < x1; sx += 58) {
      s += `<path d="M${sx} 542 L${sx - 3} 586" stroke="rgba(0,0,0,.09)" stroke-width="3"/>`;
    }
    return s;
  }

  function mailbox(x, num) {
    return `<g transform="translate(${x} ${FEET})">
      <rect x="-2.5" y="-34" width="5" height="34" fill="#4a4a58"/>
      <path d="M-13 -34 q0 -12 13 -12 q13 0 13 12 Z" fill="#4361ee"/>
      <rect x="-13" y="-36" width="26" height="4" rx="2" fill="#2b3a67"/>
      <rect x="11" y="-42" width="4" height="10" rx="2" fill="#e5533d"/>
      <text x="0" y="-40" text-anchor="middle" font-size="8" font-weight="bold" fill="#2b3a67">${num}</text>
    </g>`;
  }

  function rack(x) {
    return `<g transform="translate(${x} ${FEET})" stroke="#6b7280" stroke-width="4" fill="none" stroke-linecap="round">
      <path d="M-20 0 v-18 q0 -8 8 -8 h24 q8 0 8 8 v18"/>
      <path d="M-6 0 v-14 M8 0 v-14" stroke-width="3"/>
    </g>`;
  }

  function bin(x) {
    return `<g transform="translate(${x} ${FEET})">
      <ellipse cx="0" cy="1" rx="13" ry="3.5" fill="rgba(0,0,0,.12)"/>
      <path d="M-10 -28 h20 l-2.5 28 h-15 Z" fill="#5a6e5a"/>
      <rect x="-12" y="-32" width="24" height="6" rx="3" fill="#465446"/>
      <path d="M-4 -24 v20 M4 -24 v20" stroke="rgba(255,255,255,.25)" stroke-width="2.5"/>
    </g>`;
  }

  /* road wear-and-tear: manholes, hydrants, crosswalks */
  function streetSign(x, name) {
    return `<g transform="translate(${x} 584)">
      <rect x="-2" y="-58" width="4" height="58" fill="#5a6273"/>
      <rect x="-30" y="-72" width="60" height="16" rx="3" fill="#2d6a4f" stroke="#fff" stroke-width="1.5"/>
      <text x="0" y="-61" text-anchor="middle" font-size="9" font-weight="bold" fill="#fff" font-family="Arial, sans-serif">${name}</text>
    </g>`;
  }

  function roadDetails() {
    let d = "";
    for (const mx of [210, 1180, 2620, 4120]) {
      d += `<ellipse class="manhole" cx="${mx}" cy="616" rx="14" ry="5" fill="#7a7a85"/><ellipse cx="${mx}" cy="616" rx="9" ry="3" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="1.5"/>`;
    }
    for (const hx of [620, 2050, 3560]) {
      d += `<g class="hydrant" transform="translate(${hx} 586)">
        <rect x="-5" y="-18" width="10" height="18" rx="3" fill="#d64545"/>
        <rect x="-8" y="-22" width="16" height="5" rx="2" fill="#b53535"/>
        <circle cx="0" cy="-24" r="3.5" fill="#b53535"/>
        <rect x="-9" y="-12" width="4" height="6" rx="2" fill="#b53535"/>
        <rect x="5" y="-12" width="4" height="6" rx="2" fill="#b53535"/>
      </g>`;
    }
    let stripes = "";
    for (let sx = 0; sx < 5; sx++) {
      stripes += `<rect x="${540 + sx * 24}" y="596" width="12" height="40" rx="2" fill="#fff" opacity=".75"/>`;
    }
    for (const cx of [90, 350, 1050, 1550, 2250, 2950, 3650, 4550]) {
      d += `<path class="crack" d="M${cx} 544 l6 14 l-4 12" stroke="rgba(0,0,0,.08)" stroke-width="2" fill="none"/>`;
    }
    d += `<circle class="steam-p" cx="1178" cy="606" r="5" fill="rgba(255,255,255,.55)"/><circle class="steam-p s2" cx="1184" cy="596" r="4" fill="rgba(255,255,255,.55)"/>`;
    d += `<g class="crosswalk">${stripes}</g>`;
    return d;
  }

  /* round 62: market skateboard + farm carrot crate */
  function roundProps() {
    return `<g transform="translate(2830 ${FEET})"><g class="prop-sway">
        <ellipse cx="0" cy="1" rx="20" ry="4" fill="rgba(0,0,0,.12)"/>
        <rect x="-22" y="-8" width="44" height="6" rx="3" fill="#7a4de8" stroke="#5b36b8" stroke-width="1.5"/>
        <circle cx="-14" cy="0" r="3.5" fill="#2b2d42"/><circle cx="14" cy="0" r="3.5" fill="#2b2d42"/>
        <path d="M-22 -8 q-4 -3 -6 0" stroke="#5b36b8" stroke-width="2" fill="none"/>
      </g></g>
      <g transform="translate(4330 ${FEET})">
        <ellipse cx="0" cy="1" rx="22" ry="4" fill="rgba(0,0,0,.12)"/>
        <rect x="-24" y="-20" width="48" height="20" rx="3" fill="#8a5a44" stroke="#6b4230" stroke-width="2"/>
        <path d="M-24 -12 h48 M-8 -20 v20 M8 -20 v20" stroke="#6b4230" stroke-width="1.5"/>
        <path d="M-14 -20 l4 -14 l4 14 Z" fill="#ef7d2e"/><path d="M-12 -34 q2 -6 6 -2" stroke="#2f6b4f" stroke-width="2" fill="none"/>
        <path d="M2 -20 l4 -12 l4 12 Z" fill="#ef7d2e"/><path d="M4 -32 q3 -5 6 -1" stroke="#2f6b4f" stroke-width="2" fill="none"/>
        <circle cx="18" cy="-24" r="5" fill="#d64545"/><rect x="16" y="-32" width="4" height="6" rx="2" fill="#2f6b4f"/>
      </g>`;
  }

  /* round 63: cinematic realism pass — grain, haze, textures, vignette */
  function cinematicPass() {
    let joints = "";
    for (const [a, b] of [[40, 860], [920, 1840], [1880, 2730], [2770, 3430]]) {
      for (let jx = a; jx <= b; jx += 130) {
        joints += `<path class="joint" d="M${jx} 566 v24" stroke="rgba(0,0,0,.06)" stroke-width="2"/>`;
      }
    }
    let curbs = "";
    for (const [a, b] of [[0, 898], [902, 1858], [1862, 2748], [2752, 3448]]) {
      curbs += `<path d="M${a} 592.5 H${b}" stroke="#fff" stroke-width="1.5" opacity=".28"/>`;
      curbs += `<path d="M${a} 596 H${b}" stroke="rgba(0,0,0,.16)" stroke-width="2"/>`;
    }
    return `<defs>
      <linearGradient id="hzaze" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".16"/>
      </linearGradient>
      <radialGradient id="cvig" cx=".5" cy=".42" r=".78">
        <stop offset=".7" stop-color="#1b2440" stop-opacity="0"/><stop offset="1" stop-color="#1b2440" stop-opacity=".13"/>
      </radialGradient>
      <pattern id="asph" width="46" height="26" patternUnits="userSpaceOnUse">
        <circle cx="6" cy="8" r="1.1" fill="rgba(0,0,0,.10)"/><circle cx="28" cy="18" r="1.3" fill="rgba(255,255,255,.07)"/><circle cx="38" cy="6" r="1" fill="rgba(0,0,0,.08)"/>
      </pattern>
      <filter id="filmGrain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch" result="n"/>
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .5 .5 .5 0 0"/>
      </filter>
    </defs>
    <rect x="0" y="430" width="${W}" height="110" fill="url(#hzaze)" pointer-events="none"/>
    ${joints}${curbs}
    <rect x="0" y="598" width="3450" height="38" fill="url(#asph)" opacity=".55" pointer-events="none"/>
    <rect width="${W}" height="640" fill="url(#cvig)" pointer-events="none"/>
    <g class="cshadow cs1"><ellipse cx="500" cy="604" rx="170" ry="13" fill="#1b2440" opacity=".06"/><ellipse cx="640" cy="590" rx="110" ry="9" fill="#1b2440" opacity=".045"/></g>
    <g class="cshadow cs2"><ellipse cx="2600" cy="610" rx="200" ry="14" fill="#1b2440" opacity=".055"/><ellipse cx="2760" cy="594" rx="120" ry="9" fill="#1b2440" opacity=".04"/></g>
    <rect width="${W}" height="640" filter="url(#filmGrain)" opacity=".045" pointer-events="none"/>`;
  }

  /* round 67: wildflower bloom pass — park + trail detailing */
  function bloomPass() {
    const cols = ["#ef476f", "#ffd166", "#9a68e0", "#e5533d", "#fff"];
    let flowers = "";
    const clusters = [[3520, 596], [3760, 600], [3950, 594], [4120, 602], [4220, 596], [4380, 600]];
    clusters.forEach(([fx, fy], ci) => {
      for (let i = 0; i < 5; i++) {
        const dx = fx + i * 14 - 28, hh = 16 + ((i * 5 + ci * 3) % 10), c = cols[(i + ci) % cols.length];
        flowers += `<path d="M${dx} ${fy} q1 -${hh / 2} 0 -${hh}" stroke="#5f9e54" stroke-width="2" fill="none"/><circle cx="${dx}" cy="${fy - hh - 3}" r="4" fill="${c}"/><circle cx="${dx}" cy="${fy - hh - 3}" r="1.6" fill="#ffd23e"/>`;
      }
    });
    let pebbles = "";
    for (let px = 4520; px < 5240; px += 90) {
      pebbles += `<ellipse cx="${px + (px % 40)}" cy="${560 + (px % 14)}" rx="5" ry="2.5" fill="rgba(0,0,0,.07)"/><ellipse cx="${px + 30}" cy="${570 + (px % 8)}" rx="3.5" ry="2" fill="rgba(0,0,0,.05)"/>`;
    }
    let mush = "";
    for (const [mx, my] of [[3664, 552], [4186, 552], [3884, 556], [4364, 552]]) {
      mush += `<rect x="${mx - 2}" y="${my - 8}" width="4" height="8" rx="2" fill="#f2ead8"/><path d="M${mx - 7} ${my - 8} q7 -9 14 0 Z" fill="#d64545"/><circle cx="${mx - 3}" cy="${my - 11}" r="1.2" fill="#fff"/><circle cx="${mx + 3}" cy="${my - 10}" r="1" fill="#fff"/>`;
    }
    return `<g class="bloom-flowers">${flowers}</g>
    <g transform="translate(3900 ${FEET})"><rect x="-34" y="-16" width="68" height="12" rx="6" fill="#8a5a44"/><ellipse cx="-34" cy="-10" rx="4" ry="6" fill="#6b4230"/><ellipse cx="34" cy="-10" rx="4" ry="6" fill="#6b4230"/><rect x="-28" y="-4" width="8" height="6" rx="3" fill="#6b4230"/><rect x="20" y="-4" width="8" height="6" rx="3" fill="#6b4230"/></g>
    ${mush}${pebbles}
    <g transform="translate(3600 470)"><g class="butterfly bf1"><ellipse class="bfw" cx="-5" cy="0" rx="6" ry="9" fill="#ffd166" opacity=".9"/><ellipse class="bfw" cx="5" cy="0" rx="6" ry="9" fill="#ef476f" opacity=".9"/><rect x="-1.5" y="-6" width="3" height="12" rx="1.5" fill="#5d4433"/></g></g>
    <g transform="translate(4210 452)"><g class="butterfly bf2"><ellipse class="bfw" cx="-5" cy="0" rx="5.5" ry="8" fill="#4cc9f0" opacity=".9"/><ellipse class="bfw" cx="5" cy="0" rx="5.5" ry="8" fill="#9a68e0" opacity=".9"/><rect x="-1.5" y="-5" width="3" height="10" rx="1.5" fill="#5d4433"/></g></g>`;
  }

  function aframe(x, icon) {
    return `<g transform="translate(${x} ${FEET})">
      <ellipse cx="0" cy="1" rx="16" ry="3.5" fill="rgba(0,0,0,.12)"/>
      <path d="M-15 0 L-7 -42 L7 -42 L15 0 Z" fill="#8a5a44"/>
      <rect x="-10" y="-38" width="20" height="26" rx="2" fill="#2b2d42"/>
      <text x="0" y="-20" text-anchor="middle" font-size="14">${icon}</text>
    </g>`;
  }

  function trafficLight(x) {
    return `<g transform="translate(${x} ${FEET})">
      <ellipse cx="0" cy="1" rx="10" ry="3" fill="rgba(0,0,0,.12)"/>
      <rect x="-3" y="-196" width="6" height="196" fill="#4a4a58"/>
      <rect x="-15" y="-198" width="30" height="72" rx="9" fill="#2b2d42" stroke="#1a1c2e" stroke-width="2"/>
      <circle class="tl-r" cx="0" cy="-182" r="8" fill="#e5533d"/>
      <circle class="tl-y" cx="0" cy="-162" r="8" fill="#ffd166"/>
      <circle class="tl-g" cx="0" cy="-142" r="8" fill="#06d6a0"/>
      <rect x="-19" y="-124" width="38" height="7" rx="3" fill="#4a4a58"/>
    </g>`;
  }

  /* round 85: the REAL Carnegie Library — 40 Albert St. Two storeys of red
     pressed brick from Milton with Credit Valley sandstone, Classical
     Revival by architect Charles Moogk. Andrew Carnegie's $10,000 grant,
     asked for by Mayor David Bean; cornerstone laid Nov 12, 1903 bearing
     "Carnegie" and "1903"; opened to the public Nov 1, 1905. Front steps
     lift the entrance well above street level; stained glass east of the
     door; bronze honour roll; deep eaves on rafters with a dentil cornice;
     metal roof and a north chimney. It stands behind Carnegie Green, just
     like the real building overlooks the Albert & Dorset delta. */
  function carnegieLibrary(x) {
    const w = 224;
    const brick = "#b0503a", sand = "#e9dfc6", sandDark = "#cfc3a4", roofC = "#6e7686";
    let seams = "";
    for (let yy = 345; yy < 538; yy += 8) seams += `<path d="M${x} ${yy} H${x + w}" stroke="rgba(70,25,15,.13)" stroke-width="1"/>`;
    const win = (wx, wy, ww, wh) => `
      <rect x="${wx - 3}" y="${wy - 6}" width="${ww + 6}" height="6" fill="${sand}"/>
      <rect x="${wx - 2}" y="${wy - 3}" width="${ww + 4}" height="3" fill="rgba(0,0,0,.12)"/>
      <rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="#9db8cf" stroke="${sand}" stroke-width="2.5"/>
      <path d="M${wx + ww / 2} ${wy} V${wy + wh}" stroke="${sand}" stroke-width="1.4" opacity=".8"/>
      <rect x="${wx - 4}" y="${wy + wh}" width="${ww + 8}" height="5" fill="${sand}"/>`;
    return `<g>
      <ellipse cx="${x + w / 2}" cy="${FEET + 2}" rx="${w / 2 + 10}" ry="8" fill="rgba(0,0,0,.10)"/>
      <!-- north chimney -->
      <rect x="${x + 184}" y="272" width="18" height="46" fill="${brick}" stroke="rgba(70,25,15,.3)" stroke-width="1.5"/>
      <rect x="${x + 181}" y="268" width="24" height="6" rx="2" fill="${sandDark}"/>
      <!-- metal roof, deep eaves on rafters, dentil cornice -->
      <path d="M${x - 6} 324 L${x + 12} 302 H${x + w - 12} L${x + w + 6} 324 Z" fill="${roofC}"/>
      <path d="M${x + 2} 318 H${x + w - 2} M${x + 8} 311 H${x + w - 8} M${x + 13} 305 H${x + w - 13}" stroke="#59616e" stroke-width="1.6"/>
      <path d="M${x + 12} 302 H${x + w - 12}" stroke="#8b93a1" stroke-width="2"/>
      <rect x="${x - 10}" y="316" width="${w + 20}" height="8" fill="${sand}"/>
      ${Array.from({ length: 22 }, (_, i) => `<rect x="${x - 8 + i * 11}" y="324" width="5" height="5" fill="#8a6a48"/>`).join("")}
      ${Array.from({ length: 32 }, (_, i) => `<rect x="${x - 5 + i * 7}" y="329" width="3.5" height="4" fill="${sand}"/>`).join("")}
      <rect x="${x - 4}" y="333" width="${w + 8}" height="8" fill="${sandDark}"/>
      <!-- ornamental pediment over the front entrance -->
      <path d="M${x + 66} 316 L${x + 112} 286 L${x + 158} 316 Z" fill="${sand}"/>
      <path d="M${x + 78} 312 L${x + 112} 292 L${x + 146} 312 Z" fill="${brick}"/>
      <circle cx="${x + 112}" cy="305" r="4" fill="${sand}" opacity=".9"/>
      <!-- walls: red pressed brick -->
      <rect x="${x}" y="341" width="${w}" height="199" fill="${brick}"/>
      ${seams}
      <!-- above-ground sandstone foundation -->
      <rect x="${x - 3}" y="540" width="${w + 6}" height="20" fill="${sandDark}"/>
      ${Array.from({ length: 14 }, (_, i) => `<path d="M${x + 4 + i * 16} 540 V560" stroke="rgba(90,70,40,.25)" stroke-width="1.4"/>`).join("")}
      <!-- storey divider -->
      <rect x="${x - 2}" y="432" width="${w + 4}" height="6" fill="${sand}"/>
      <!-- central-bay pilasters with capitals -->
      <rect x="${x + 70}" y="341" width="8" height="199" fill="${sand}" opacity=".92"/>
      <rect x="${x + 146}" y="341" width="8" height="199" fill="${sand}" opacity=".92"/>
      <rect x="${x + 68}" y="341" width="12" height="7" fill="${sandDark}"/>
      <rect x="${x + 144}" y="341" width="12" height="7" fill="${sandDark}"/>
      <!-- second-storey windows: symmetric tripartite -->
      ${win(x + 28, 360, 24, 50)}${win(x + 100, 360, 24, 50)}${win(x + 172, 360, 24, 50)}
      <!-- first floor: west window, stained glass east of the door, east window -->
      ${win(x + 16, 452, 26, 72)}
      <g><!-- the stained-glass window -->
        <path d="M${x + 158} 520 V470 A11 11 0 0 1 ${x + 180} 470 V520 Z" fill="#31456e" stroke="${sand}" stroke-width="2.5"/>
        <path d="M${x + 169} 462 V520 M${x + 158} 486 H${x + 180} M${x + 158} 504 H${x + 180}" stroke="${sand}" stroke-width="1.4"/>
        <path d="M${x + 160} 472 A9 9 0 0 1 ${x + 168} 464 L${x + 168} 484 H${x + 160} Z" fill="#d52b1e" opacity=".85"/>
        <path d="M${x + 170} 464 A9 9 0 0 1 ${x + 178} 472 V484 H${x + 170} Z" fill="#ffd166" opacity=".85"/>
        <rect x="${x + 160}" y="488" width="8" height="14" fill="#4361ee" opacity=".8"/>
        <rect x="${x + 171}" y="488" width="8" height="14" fill="#06d6a0" opacity=".75"/>
        <rect x="${x + 160}" y="506" width="8" height="12" fill="#ffd166" opacity=".8"/>
        <rect x="${x + 171}" y="506" width="8" height="12" fill="#d52b1e" opacity=".8"/>
      </g>
      ${win(x + 182, 452, 24, 72)}
      <!-- entrance: frieze, sandstone surround, double doors -->
      <rect x="${x + 84}" y="446" width="56" height="14" rx="2" fill="${sand}"/>
      <text x="${x + 112}" y="456" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="6.5" fill="#5d4433">CARNEGIE LIBRARY</text>
      <rect x="${x + 90}" y="462" width="44" height="70" fill="${sand}"/>
      <rect x="${x + 94}" y="466" width="36" height="66" fill="#3c2f28"/>
      <path d="M${x + 112} 466 V532" stroke="${sand}" stroke-width="2"/>
      <rect x="${x + 97}" y="469" width="12" height="18" rx="2" fill="#9db8cf" opacity=".85"/>
      <rect x="${x + 115}" y="469" width="12" height="18" rx="2" fill="#9db8cf" opacity=".85"/>
      <circle cx="${x + 108}" cy="502" r="1.8" fill="#ffd166"/><circle cx="${x + 116}" cy="502" r="1.8" fill="#ffd166"/>
      <!-- front steps: the entrance sits well above street level -->
      ${[0, 1, 2, 3].map((i) => `<rect x="${x + 88 - i * 6}" y="${532 + i * 7}" width="${48 + i * 12}" height="7" fill="${i % 2 ? sandDark : sand}"/>`).join("")}
      <!-- bronze honour roll on the south façade -->
      <rect x="${x + 48}" y="476" width="20" height="34" rx="2" fill="#7a5c3a" stroke="#5d4433" stroke-width="1.5"/>
      <text x="${x + 58}" y="488" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.2" fill="#f2e2c4">HONOUR</text>
      <text x="${x + 58}" y="496" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.2" fill="#f2e2c4">ROLL</text>
      <text x="${x + 58}" y="505" text-anchor="middle" font-family="Arial" font-size="3.2" fill="#e8dcc8">IN MEMORIAM</text>
      <!-- address plate -->
      <rect x="${x + 150}" y="538" width="46" height="14" rx="2" fill="${sand}" stroke="${sandDark}" stroke-width="1"/>
      <text x="${x + 173}" y="547.5" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#5d4433">40 ALBERT ST</text>
      <!-- cornerstone at the south-east corner: "Carnegie" + "1903" -->
      <rect x="${x + 204}" y="528" width="18" height="24" fill="${sand}" stroke="${sandDark}" stroke-width="1.5"/>
      <text x="${x + 213}" y="538" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="3.8" fill="#5d4433">CARNEGIE</text>
      <text x="${x + 213}" y="546" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="4.4" fill="#5d4433">1903</text>
    </g>`;
  }

  function gazebo(x) {
    return `<g transform="translate(${x} ${FEET})">
      <ellipse cx="0" cy="2" rx="56" ry="9" fill="#c9c2b8"/>
      <rect x="-44" y="-92" width="8" height="92" fill="#fff"/>
      <rect x="36" y="-92" width="8" height="92" fill="#fff"/>
      <rect x="-6" y="-92" width="12" height="92" fill="#fff" opacity=".55"/>
      <path d="M-52 -92 L0 -132 L52 -92 Z" fill="#8a5a44"/>
      <rect x="-54" y="-96" width="108" height="9" rx="4" fill="#a9825e"/>
      <circle cx="0" cy="-134" r="6" fill="#ffd166"/>
      <rect x="-22" y="-34" width="44" height="8" rx="4" fill="#a9825e"/>
    </g>`;
  }

  function bench(x) {
    return `<g transform="translate(${x} ${FEET})">
      <rect x="-26" y="-30" width="52" height="8" rx="4" fill="#a9825e"/>
      <rect x="-26" y="-48" width="52" height="8" rx="4" fill="#a9825e"/>
      <rect x="-24" y="-22" width="7" height="22" fill="#7a5c48"/>
      <rect x="17" y="-22" width="7" height="22" fill="#7a5c48"/>
      <rect x="-24" y="-48" width="6" height="26" fill="#7a5c48"/>
      <rect x="18" y="-48" width="6" height="26" fill="#7a5c48"/>
    </g>`;
  }

  function pigeon(x, id) {
    return `<g transform="translate(${x} ${FEET - 2})"><g id="${id}" class="pigeon">
      <ellipse cx="0" cy="-8" rx="9" ry="6" fill="#8b8fa3"/>
      <path d="M-8 -8 q-6 -2 -8 2" stroke="#6f7387" stroke-width="2" fill="none"/>
      <circle cx="8" cy="-14" r="4.5" fill="#6f7387"/>
      <circle cx="9.5" cy="-15" r="1" fill="#fff"/>
      <path d="M12 -14 l5 1.5 l-5 1.5 Z" fill="#e8a13c"/>
      <path d="M-2 -3 l0 4 M3 -3 l0 4" stroke="#e8a13c" stroke-width="1.5"/>
    </g></g>`;
  }

  function newsrack(x) {
    return `<g transform="translate(${x} ${FEET})">
      <rect x="-3" y="-58" width="6" height="58" fill="#4a4a58"/>
      <rect x="-24" y="-96" width="48" height="42" rx="5" fill="#2b3a67"/>
      <rect x="-19" y="-91" width="17" height="24" rx="2" fill="#f5f2ec" transform="rotate(-3 -10 -79)"/>
      <rect x="2" y="-91" width="17" height="24" rx="2" fill="#fff" transform="rotate(2 10 -79)"/>
      <path d="M-16 -86 h11 M-16 -82 h11 M-16 -78 h9" stroke="#9a94a8" stroke-width="1.5"/>
      <path d="M5 -86 h11 M5 -82 h11 M5 -78 h8" stroke="#9a94a8" stroke-width="1.5"/>
      <text x="0" y="-60" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#ffd166">UPTOWN TIMES</text>
      <ellipse cx="0" cy="2" rx="12" ry="3" fill="rgba(0,0,0,.12)"/>
    </g>`;
  }

  function balloonStand(x) {
    return `<g transform="translate(${x} ${FEET})">
      <path d="M-14 -52 q-8 -34 -18 -44 M0 -52 q0 -36 4 -50 M14 -52 q10 -30 18 -40" stroke="#c9b896" stroke-width="2" fill="none"/>
      <ellipse cx="-34" cy="-108" rx="14" ry="17" fill="#ef476f"/><ellipse cx="4" cy="-114" rx="14" ry="17" fill="#ffd166"/><ellipse cx="34" cy="-104" rx="14" ry="17" fill="#4cc9f0"/>
      <path d="M-34 -91 l0 6 M4 -97 l0 8 M34 -87 l0 8" stroke="#fff" stroke-width="1.5"/>
      <path d="M-38 -114 q4 -6 10 -4 M0 -120 q4 -6 10 -4 M30 -110 q4 -6 10 -4" stroke="rgba(255,255,255,.55)" stroke-width="2.5" fill="none"/>
      <rect x="-16" y="-52" width="32" height="34" rx="8" fill="#588157"/>
      <circle cx="0" cy="-62" r="11" fill="#f6c39f"/>
      <path d="M-11 -66 Q0 -76 11 -66 Q0 -70 -11 -66 Z" fill="#4a4a58"/>
      <path d="M-16 -44 q-10 6 -12 14 M16 -44 q10 6 12 14" stroke="#f6c39f" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="-10" y="-18" width="8" height="18" fill="#4361ee"/><rect x="2" y="-18" width="8" height="18" fill="#4361ee"/>
      <ellipse cx="0" cy="2" rx="16" ry="3.5" fill="rgba(0,0,0,.12)"/>
    </g>`;
  }

  function butterfly(x, y, c, delay) {
    return `<g transform="translate(${x} ${y})"><g class="bfly" style="animation-delay:${delay}s">
      <path d="M0 0 q-9 -8 -7 -16 q8 -2 9 10 q1 -12 9 -10 q2 8 -7 16 Z" fill="${c}" opacity=".9"/>
      <rect x="-1" y="-2" width="2" height="9" rx="1" fill="#4a4a58"/>
    </g></g>`;
  }

  function crosswalk(x) {
    let s = `<g class="crosswalk">`;
    for (let i = 0; i < 6; i++) s += `<rect x="${x + i * 13}" y="595" width="7" height="40" rx="2" fill="#fff" opacity=".85"/>`;
    return s + `</g>`;
  }

  function manhole(x) {
    return `<g><ellipse cx="${x}" cy="614" rx="15" ry="5.5" fill="#5f6377"/><ellipse cx="${x}" cy="613" rx="10" ry="3.5" fill="none" stroke="#8b8fa3" stroke-width="1.5"/></g>`;
  }

  function car(x, c) {
    return `<g transform="translate(${x} 0)">
      <ellipse cx="49" cy="630" rx="52" ry="4.5" fill="rgba(0,0,0,.14)"/>
      <rect x="0" y="598" width="98" height="24" rx="10" fill="${c}"/>
      <path d="M20 598 q8 -17 29 -17 q21 0 29 17 Z" fill="${c}"/>
      <rect x="26" y="586" width="19" height="12" rx="3" fill="#cfe8f7"/>
      <rect x="50" y="586" width="19" height="12" rx="3" fill="#cfe8f7"/>
      <path d="M48 586 v12" stroke="rgba(0,0,0,.22)" stroke-width="2"/>
      <path d="M30 606 h38" stroke="rgba(0,0,0,.16)" stroke-width="2"/>
      <rect x="90" y="603" width="7" height="6" rx="2.5" fill="#ffe9a0"/>
      <rect x="1" y="603" width="6" height="6" rx="2.5" fill="#e5533d"/>
      <rect x="40" y="614" width="18" height="6" rx="2" fill="#fff" stroke="rgba(0,0,0,.25)" stroke-width="1"/>
      <circle cx="24" cy="622" r="9" fill="#33303e"/><circle cx="24" cy="622" r="4" fill="#8a8a99"/>
      <circle cx="74" cy="622" r="9" fill="#33303e"/><circle cx="74" cy="622" r="4" fill="#8a8a99"/>
    </g>`;
  }

  /* high wispy clouds on their own parallax layer (drift slower than the world) */
  function parallaxFar() {
    let wisps = "";
    for (const px of [150, 900, 1650, 2400, 3150, 3900, 4650, 5400, 6150, 6800]) {
      const py = 46 + (px % 55);
      wisps += `<g fill="#fff" opacity=".5"><ellipse cx="${px}" cy="${py}" rx="38" ry="9"/><ellipse cx="${px + 26}" cy="${py - 8}" rx="22" ry="7"/><ellipse cx="${px - 22}" cy="${py - 5}" rx="16" ry="5.5"/></g>`;
    }
    return `<g id="par-far">${wisps}</g>`;
  }

  /* distant tower silhouettes on a mid-parallax layer (between clouds and skyline) */
  function parallaxMid() {
    let t = "";
    for (const [x, w, h] of [[60, 46, 120], [240, 38, 88], [430, 52, 148], [660, 40, 96], [880, 48, 132], [1120, 38, 84], [1330, 54, 156], [1580, 42, 100], [1800, 48, 124]]) {
      const y = 486 - h;
      t += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#aab9d6"/>`;
      t += `<rect x="${x + w * 0.32}" y="${y - 14}" width="${w * 0.36}" height="14" rx="2" fill="#aab9d6"/>`;
    }
    t += `<circle class="avlight" cx="456" cy="${486 - 148 - 18}" r="2.6" fill="#ff4d4d"/><circle class="avlight a2" cx="1357" cy="${486 - 156 - 18}" r="2.6" fill="#ff4d4d"/>`;
    return `<g id="par-mid" opacity=".34">${t}</g>`;
  }

  /* spring petals drifting through town (hidden during Winterloo) */
  function seasonalPetals() {
    let p = "";
    const spots = [[380, 200], [760, 170], [1350, 210], [1980, 180], [2600, 205], [3240, 175], [3860, 200], [4380, 185]];
    spots.forEach(([px, py], i) => {
      p += `<ellipse class="petal" cx="${px}" cy="${py}" rx="4.5" ry="2.6" fill="#ffb7c9" style="animation-delay:${-(i * 0.9)}s"/>`;
    });
    return `<g id="petal-fall">${p}</g>`;
  }

  function hills() {
    return `<g opacity=".32"><path d="M0 486 Q500 408 1100 472 Q1700 530 2300 462 Q2900 402 3500 470 Q4100 528 4700 460 Q5000 428 5300 468 V640 H0 Z" fill="#7fae92"/><path d="M0 512 Q700 452 1500 502 Q2400 552 3300 496 Q4300 448 5300 500 V640 H0 Z" fill="#9cc4a8"/></g>`;
  }
  function atmosphere() {
    return `<defs>
      <linearGradient id="atmoTop" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffdf9e" stop-opacity=".16"/>
        <stop offset=".4" stop-color="#ffdf9e" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="atmoBot" x1="0" y1="0" x2="0" y2="1">
        <stop offset=".82" stop-color="#1b2440" stop-opacity="0"/>
        <stop offset="1" stop-color="#1b2440" stop-opacity=".13"/>
      </linearGradient>
    </defs>
    <rect width="${W}" height="640" fill="url(#atmoTop)" pointer-events="none"/>
    <rect width="${W}" height="640" fill="url(#atmoBot)" pointer-events="none"/>
    <g class="sunrays" fill="#fff" opacity=".05">
      <polygon points="300,0 420,0 180,640 20,640"/>
      <polygon points="560,0 640,0 420,640 300,640"/>
    </g>`;
  }

  function skyline() {
    let t = `<g opacity=".5">`;
    for (const [x, w, h] of [[1950, 84, 200], [2090, 70, 160], [2560, 64, 150], [2980, 76, 170], [3620, 60, 130]]) {
      const y = 540 - h;
      t += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#93a7cc" rx="4"/>`;
      for (let wy = y + 16; wy < 516; wy += 30) {
        for (let wx = x + 10; wx < x + w - 12; wx += 22) {
          t += `<rect x="${wx}" y="${wy}" width="10" height="14" fill="#c3d2ec"/>`;
        }
      }
    }
    for (let x = 30; x < 880; x += 95) {
      t += `<circle cx="${x}" cy="452" r="48" fill="#a8cf9f"/>`;
    }
    return t + `</g>`;
  }

  /* ---------------- world assembly ---------------- */
  /* ---------------- winter holiday decor ---------------- */
  function wreath(cx, cy, r = 10) {
    return `<g transform="translate(${cx} ${cy})"><circle r="${r}" fill="none" stroke="#2f6b4f" stroke-width="${(r * 0.6).toFixed(1)}"/><circle cx="${(-r * 0.6).toFixed(1)}" cy="${(-r * 0.6).toFixed(1)}" r="2.2" fill="#e5533d"/><circle cx="${(r * 0.7).toFixed(1)}" cy="${(-r * 0.4).toFixed(1)}" r="2.2" fill="#ffd166"/><circle cx="0" cy="${(r * 0.8).toFixed(1)}" r="2.2" fill="#e5533d"/><path d="M-5 ${r + 1} L0 ${r - 2} L5 ${r + 1} L3 ${r + 6} L-3 ${r + 6} Z" fill="#e5533d"/></g>`;
  }
  function holidayAlbert() {
    const cols = ["#ffd166", "#ef476f", "#06d6a0", "#4cc9f0"];
    let bulbs = "";
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      const lx = (1 - t) * (1 - t) * 125 + 2 * (1 - t) * t * 332 + t * t * 540;
      const ly = (1 - t) * (1 - t) * 302 + 2 * (1 - t) * t * 360 + t * t * 302;
      bulbs += `<circle class="hbulb" cx="${lx.toFixed(1)}" cy="${(ly + 5).toFixed(1)}" r="3.5" fill="${cols[i % 4]}"/>`;
    }
    return `${wreath(125, FEET - 50)}${wreath(325, FEET - 50)}${wreath(540, FEET - 50)}
      <path d="M125 302 Q332 360 540 302" stroke="#2f6b4f" stroke-width="2.5" fill="none"/>${bulbs}`;
  }
  function holidayKing() {
    const cols = ["#ffd166", "#ef476f", "#06d6a0", "#4cc9f0"];
    let s = "";
    [160, 480, 700, 930].forEach((dx) => { s += wreath(dx, FEET - 48, 9); });
    [[305, 94, 300], [484, 170, 330], [625, 85, 310], [680, 100, 310], [820, 100, 340], [895, 100, 300]].forEach(([sx, sw, sh], k) => {
      const yy = FEET - sh + 76;
      s += `<path d="M${sx + 10} ${yy} Q${sx + sw / 2} ${yy + 16} ${sx + sw - 10} ${yy}" stroke="#2f6b4f" stroke-width="2" fill="none"/>`;
      for (let i = 1; i <= 5; i++) {
        const t = i / 6;
        const lx = (1 - t) * (1 - t) * (sx + 10) + 2 * (1 - t) * t * (sx + sw / 2) + t * t * (sx + sw - 10);
        const ly = (1 - t) * (1 - t) * yy + 2 * (1 - t) * t * (yy + 16) + t * t * yy;
        s += `<circle class="hbulb" cx="${lx.toFixed(1)}" cy="${(ly + 4).toFixed(1)}" r="3" fill="${cols[(i + k) % 4]}"/>`;
      }
    });
    s += `<g transform="translate(900 ${FEET})"> <!-- holiday market stall -->
      <rect x="-48" y="-64" width="96" height="64" rx="6" fill="#8a5a44" stroke="#6b4230" stroke-width="3"/>
      <path d="M-56 -64 L0 -100 L56 -64 Z" fill="#d64545"/>
      ${Array.from({ length: 5 }, (_, i) => `<path d="M${-44 + i * 18} -64 l18 0 l-3 9 l-12 0 Z" fill="${i % 2 ? "#fff" : "#2f6b4f"}"/>`).join("")}
      <rect x="-40" y="-50" width="80" height="24" rx="5" fill="#fffdf5" stroke="rgba(0,0,0,.15)" stroke-width="2"/>
      <text x="0" y="-33" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9.5" fill="#b04a80">HOLIDAY MARKET</text>
      <text x="0" y="-6" text-anchor="middle" font-size="16">🎁</text>
      <circle cx="-30" cy="-10" r="7" fill="#4361ee"/><circle cx="30" cy="-10" r="7" fill="#06d6a0"/>
      <path d="M-37 -10 h14 M-30 -17 v14 M23 -10 h14 M30 -17 v14" stroke="#ffd166" stroke-width="2.5"/>
    </g>`;
    return s;
  }

  /* prompt 10: neighbourhood projects — permanent visible changes on the main street.
     Each helper draws one funded project; the district templates call them conditionally. */
  function projLights() {
    const cols = ["#ffd166", "#ef476f", "#06d6a0", "#4cc9f0"];
    const x0 = 150, x1 = 830, y = 340, sag = 54;
    let bulbs = `<path d="M${x0} ${y} Q${(x0 + x1) / 2} ${y + sag} ${x1} ${y}" stroke="#4a4a58" stroke-width="2" fill="none"/>`;
    bulbs += Array.from({ length: 13 }, (_, i) => {
      const t = (i + 1) / 14;
      const bx = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * ((x0 + x1) / 2) + t * t * x1;
      const by = (1 - t) * (1 - t) * y + 2 * (1 - t) * t * (y + sag) + t * t * y;
      return `<circle class="slbulb" cx="${bx.toFixed(1)}" cy="${(by + 6).toFixed(1)}" r="3.2" fill="${cols[i % 4]}"/>`;
    }).join("");
    return `<g><rect x="${x0 - 3}" y="${y}" width="6" height="${560 - y}" fill="#4a4a58"/><rect x="${x1 - 3}" y="${y}" width="6" height="${560 - y}" fill="#4a4a58"/>${bulbs}</g>`;
  }
  function projTrees() {
    return [1690, 1725, 1760, 1795].map((tx) => `
    <g transform="translate(${tx} ${FEET})">
      <rect x="-2.5" y="-34" width="5" height="34" fill="#7a5c48"/>
      <circle cx="0" cy="-44" r="12" fill="#5fae54"/><circle cx="-8" cy="-36" r="8" fill="#6bbf5e"/><circle cx="8" cy="-36" r="8" fill="#4f9e46"/>
      <rect x="-8" y="-4" width="16" height="4" rx="2" fill="#c9b896"/>
    </g>`).join("");
  }
  function projBandstand() {
    return `
    <g transform="translate(1530 ${FEET})">
      <rect x="-34" y="-22" width="68" height="22" rx="5" fill="#b98a5a" stroke="#8a5a44" stroke-width="2"/>
      <rect x="-29" y="-68" width="5" height="46" fill="#8a5a44"/><rect x="24" y="-68" width="5" height="46" fill="#8a5a44"/>
      <path d="M-36 -68 Q0 -92 36 -68 Z" fill="#7a1f2b"/>
      <path d="M-36 -68 h72" stroke="#ffd166" stroke-width="2"/>
      <text x="0" y="-50" text-anchor="middle" font-size="13">🎺</text>
      <text x="0" y="-8" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5.5" fill="#fff">BANDSTAND</text>
    </g>`;
  }
  function projFridge() {
    return `
    <g transform="translate(2470 ${FEET + 46})">
      <rect x="-15" y="-56" width="30" height="56" rx="4" fill="#2f6b4f" stroke="#1f4a35" stroke-width="2.5"/>
      <rect x="-11" y="-50" width="22" height="20" rx="2" fill="#cfe8f7"/>
      <circle cx="-5" cy="-44" r="3" fill="#e8a13c"/><circle cx="3" cy="-40" r="3" fill="#5fae54"/><circle cx="6" cy="-46" r="2.4" fill="#ef476f"/>
      <rect x="-11" y="-26" width="22" height="20" rx="2" fill="#cfe8f7"/>
      <circle cx="-4" cy="-20" r="3" fill="#ef476f"/><circle cx="4" cy="-14" r="3" fill="#ffd166"/>
      <rect x="7" y="-44" width="2.5" height="8" rx="1.2" fill="#1f4a35"/><rect x="7" y="-20" width="2.5" height="8" rx="1.2" fill="#1f4a35"/>
      <text x="0" y="-60" text-anchor="middle" font-size="9">🥕</text>
      <text x="0" y="-2" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.6" fill="#fff">FREE FRIDGE</text>
    </g>`;
  }
  function projMuralPanel() {
    return `
    <g transform="translate(4305 ${FEET})">
      <rect x="-20" y="-100" width="40" height="100" rx="4" fill="#e8dcc8" stroke="#c9b896" stroke-width="3.5"/>
      <circle cx="0" cy="-78" r="10" fill="#ffd166" opacity=".9"/>
      <path d="M-16 -52 l12 -18 l10 14 l8 -10 l12 14 Z" fill="#06d6a0" opacity=".85"/>
      <path d="M-16 -34 q8 -7 16 0 q8 7 16 0" stroke="#4cc9f0" stroke-width="4" fill="none"/>
      <text x="0" y="-12" text-anchor="middle" font-size="8">🍁</text>
      <rect x="-24" y="-114" width="48" height="12" rx="3" fill="#f2ead8" stroke="#c9b896" stroke-width="1.5"/>
      <text x="0" y="-105.5" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#7a5c3e">NEW PANEL</text>
    </g>`;
  }

  function buildWorld() {
    const st = GameAPI.state;
    let sky = `
    <defs>
      <linearGradient id="wsky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#aee0ff"/><stop offset=".7" stop-color="#eaf7ff"/><stop offset="1" stop-color="#fff6e8"/>
      </linearGradient>
      <radialGradient id="sunglow"><stop offset="0" stop-color="#ffd166" stop-opacity=".55"/><stop offset="1" stop-color="#ffd166" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="${W}" height="640" fill="url(#wsky)"/>
    <circle cx="3450" cy="90" r="96" fill="url(#sunglow)"/>
    <circle class="sun-pulse" cx="3450" cy="90" r="46" fill="#ffd166"/>`;
    sky += `<g class="clouds">`;
    for (const cx of [200, 700, 1250, 1900, 2500, 3100, 3700, 4200]) {
      sky += `<g fill="#fff" opacity=".9"><ellipse cx="${cx}" cy="${70 + (cx % 50)}" rx="46" ry="16"/><ellipse cx="${cx + 34}" cy="${58 + (cx % 50)}" rx="28" ry="12"/><ellipse cx="${cx - 30}" cy="${64 + (cx % 50)}" rx="22" ry="10"/></g>`;
    }
    sky += `</g>`;
    sky += `<g stroke="#5a6b7a" stroke-width="2.5" fill="none" opacity=".65" stroke-linecap="round">
      <path d="M1150 132 q8 -9 16 0 q8 -9 16 0"/>
      <path d="M1215 156 q6 -7 12 0 q6 -7 12 0"/>
      <path d="M2960 108 q8 -9 16 0 q8 -9 16 0"/>
      <path d="M3900 150 q6 -7 12 0 q6 -7 12 0"/>
    </g>`;
    sky += `<g class="birds" stroke="#5a6b7a" stroke-width="2.5" fill="none" opacity=".7" stroke-linecap="round">
      <path d="M820 96 q8 -9 16 0 q8 -9 16 0"/>
      <path d="M880 116 q6 -7 12 0 q6 -7 12 0"/>
      <path d="M770 128 q6 -7 12 0 q6 -7 12 0"/>
    </g>`;

    /* --- district 0: Albert Street — home sweet home --- */
    let albert = `
    <rect x="0" y="540" width="900" height="52" fill="#d5d0c8"/>
    <rect x="0" y="586" width="900" height="6" fill="#b5afa6"/>
    <rect x="0" y="592" width="900" height="48" fill="#9a94a8"/>
    <path d="M0 616 L900 616" stroke="#fff" stroke-width="5" stroke-dasharray="24 18"/>
    <rect x="655" y="540" width="245" height="52" fill="#8fd07c"/>
    ${carnegieLibrary(656)}
    <!-- round 116: Wilfrid Laurier University takes the west end of Albert St —
         the Science Building (75 University Ave W) + the Science Research Centre
         anchor the campus green where the old 81/83 houses stood -->
    <rect x="16" y="540" width="396" height="52" fill="#8fd07c"/>
    <g transform="translate(64 ${FEET})"> <!-- campus monument sign — Laurier gold on black -->
      <ellipse cx="0" cy="1" rx="30" ry="4" fill="rgba(0,0,0,.12)"/>
      <rect x="-34" y="-58" width="68" height="58" rx="6" fill="#1c1c1c" stroke="#ffd200" stroke-width="3"/>
      <text x="0" y="-42" text-anchor="middle" font-size="13">🎓</text>
      <text x="0" y="-30" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#ffd200">WILFRID</text>
      <text x="0" y="-22" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#ffd200">LAURIER</text>
      <text x="0" y="-12" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#fff">UNIVERSITY</text>
      <rect x="-30" y="-8" width="60" height="7" rx="2" fill="#ffd200"/>
      <text x="0" y="-2.6" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="3.8" fill="#1c1c1c">75 UNIVERSITY AVE W</text>
    </g>
    <g> <!-- Science Building — construction began 1993, opened January 1995; heads the Faculty of Science -->
      <rect x="140" y="196" width="186" height="364" fill="#9c6b4f"/>
      <rect x="134" y="186" width="198" height="12" rx="3" fill="#7d5238"/>
      <rect x="140" y="204" width="186" height="26" fill="#2b2b2b"/>
      <text x="233" y="215" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#ffd200">🎓 SCIENCE BUILDING</text>
      <text x="233" y="226" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5.5" fill="#e8e0c9">FACULTY OF SCIENCE · 75 UNIVERSITY AVE W</text>
      ${[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => `<rect x="${152 + c * 34}" y="${244 + r * 56}" width="26" height="40" rx="2" fill="#41586e" stroke="#e0d3bd" stroke-width="2"/><path d="M${165 + c * 34} ${244 + r * 56} V${284 + r * 56}" stroke="#e0d3bd" stroke-width="1.2"/>`).join("")).join("")}
      <rect x="196" y="478" width="74" height="10" rx="3" fill="#ffd200"/>
      <text x="233" y="486" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#1c1c1c">WELCOME</text>
      <rect x="204" y="490" width="58" height="70" rx="4" fill="#2b2b2b"/>
      <rect x="210" y="496" width="46" height="50" rx="3" fill="#cfe8f7"/>
      <path d="M233 496 V546" stroke="#2b2b2b" stroke-width="2"/>
      <text x="118" y="${FEET - 6}" font-size="12">🚶</text><text x="420" y="${FEET - 4}" font-size="11">🎒</text>
    </g>
    <g> <!-- Science Research Centre — the four-storey research building next door (2004) -->
      <rect x="340" y="272" width="64" height="16" rx="4" fill="#1c1c1c"/>
      <text x="372" y="283" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#ffd200">SRC · 2004</text>
      <rect x="336" y="292" width="72" height="268" fill="#8a94a6"/>
      ${[0, 1, 2, 3].map((r) => `<rect x="344" y="${312 + r * 58}" width="56" height="40" rx="2" fill="#41586e" stroke="#dfe6ee" stroke-width="2"/>`).join("")}
    </g>
    <g><rect x="105" y="268" width="40" height="32" rx="4" fill="#8a6f5a"/><path d="M105 268 L125 252 L145 268 Z" fill="#6f5644"/><path d="M112 300 v12 M138 300 v12" stroke="#6f5644" stroke-width="4"/><path d="M105 278 h40 M105 288 h40" stroke="rgba(0,0,0,.15)" stroke-width="2"/></g>
    <path d="M325 296 v-36 M311 268 h28 M315 278 h20" stroke="#5a6273" stroke-width="3" fill="none"/>
    ${tallHouse85(440, 200)}
    ${tree(112, FEET - 60, .8)}${tree(425, FEET - 60, .75)}${tree(668, FEET - 60, .9)}
    ${lamp(300)}
    <path d="M430 428 Q549 474 668 430" stroke="#4a4a58" stroke-width="2" fill="none"/>
    ${Array.from({ length: 9 }, (_, i) => {
      const t = (i + 1) / 10;
      const lx = (1 - t) * (1 - t) * 430 + 2 * (1 - t) * t * 549 + t * t * 668;
      const ly = (1 - t) * (1 - t) * 428 + 2 * (1 - t) * t * 474 + t * t * 430;
      const cols = ["#ffd166", "#ef476f", "#06d6a0", "#4cc9f0"];
      return `<circle class="bulb" cx="${lx.toFixed(1)}" cy="${(ly + 6).toFixed(1)}" r="3.5" fill="${cols[i % 4]}"/>`;
    }).join("")}
    ${bench(700)}
    ${gazebo(790)}
    ${sign(852, "CARNEGIE GREEN")}
    <g><rect x="816" y="450" width="72" height="19" rx="4" fill="#2f6b4f" stroke="#fff" stroke-width="2"/><text x="852" y="463.5" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#fff">ALBERT ST</text></g>
    ${seams(0, 900)}
    ${crosswalk(826)}${manhole(200)}
    ${mailbox(652, "85")}
    ${rack(796)}${bin(445)}
    <g transform="translate(566 ${FEET})"> <!-- little library box -->
      <rect x="-14" y="-42" width="28" height="42" rx="4" fill="#8a5a44" stroke="#6b4230" stroke-width="3"/>
      <rect x="-10" y="-36" width="20" height="15" rx="2" fill="#cfe8f7"/>
      <rect x="-8" y="-33" width="7" height="10" fill="#e5533d"/><rect x="1" y="-33" width="7" height="10" fill="#06d6a0"/>
      <rect x="-10" y="-16" width="20" height="11" rx="2" fill="#f2ead8"/>
      <text x="0" y="-8" text-anchor="middle" font-size="5.5" fill="#7a5c3e">FREE BOOKS</text>
    </g>
    <g transform="translate(604 ${FEET})"> <!-- Waterloo Public Library wayfinding pylon — 35 Albert St -->
      <ellipse cx="0" cy="1" rx="12" ry="3" fill="rgba(0,0,0,.12)"/>
      <rect x="-2.5" y="-96" width="5" height="96" fill="#4a4a58"/>
      <rect x="-13" y="-104" width="26" height="52" rx="4" fill="#1f6f54" stroke="#124a37" stroke-width="2"/>
      <text x="0" y="-90" text-anchor="middle" font-size="11">📚</text>
      <text x="0" y="-81" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.8" fill="#fff">WATERLOO</text>
      <text x="0" y="-75" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.8" fill="#fff">PUBLIC</text>
      <text x="0" y="-69" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.8" fill="#fff">LIBRARY</text>
      <rect x="-11" y="-64" width="22" height="9" rx="2" fill="#ffd166"/>
      <text x="0" y="-57.5" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4" fill="#4a3320">35 ALBERT ST</text>
    </g>
    <g transform="translate(668 ${FEET})"> <!-- Willis Wheels bike rental -->
      <rect x="-42" y="-74" width="84" height="18" rx="5" fill="#4361ee"/>
      <text x="0" y="-61" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9.5" fill="#fff">🚲 WILLIS WHEELS</text>
      <rect x="-38" y="-56" width="4" height="56" fill="#4a4a58"/><rect x="34" y="-56" width="4" height="56" fill="#4a4a58"/>
      <g stroke="#e5533d" stroke-width="3.5" fill="none">
        <circle cx="-15" cy="-14" r="12"/><circle cx="19" cy="-14" r="12"/>
        <path d="M-15 -14 L0 -40 L19 -14 M0 -40 L4 -14 M-20 -40 L10 -40"/>
      </g>
      <g stroke="#06d6a0" stroke-width="3.5" fill="none" transform="translate(-46 -2) scale(0.9)">
        <circle cx="-15" cy="-14" r="12"/><circle cx="19" cy="-14" r="12"/>
        <path d="M-15 -14 L0 -40 L19 -14 M0 -40 L4 -14 M-20 -40 L10 -40"/>
      </g>
    </g>
    ${car(110, "#4361ee")}
    <g transform="translate(492 ${FEET})"> <!-- fire hydrant -->
      <rect x="-6" y="-26" width="12" height="26" rx="4" fill="#e5533d"/>
      <rect x="-11" y="-20" width="22" height="6" rx="3" fill="#c73e2b"/>
      <circle cx="0" cy="-28" r="5" fill="#e5533d"/>
      <rect x="-9" y="-4" width="18" height="4" rx="2" fill="#c73e2b"/>
    </g>
    <g transform="translate(430 449)"> <!-- sparrow on the light line -->
      <ellipse cx="0" cy="0" rx="7" ry="5.5" fill="#5a6b7a"/><circle cx="5" cy="-4" r="4" fill="#5a6b7a"/>
      <path d="M8.5 -4 l4 1.5 l-4 1.5 Z" fill="#e8a13c"/><circle cx="6" cy="-4.5" r="1" fill="#fff"/>
    </g>
    <g transform="translate(420 ${FEET})">
      <rect x="-5" y="-20" width="10" height="20" rx="4" fill="#e5533d"/>
      <circle cx="0" cy="-22" r="4.5" fill="#e5533d"/>
    </g>
    <g fill="#ffd166"><circle cx="676" cy="536" r="4"/><circle cx="690" cy="540" r="4"/><circle cx="862" cy="538" r="4"/><circle cx="876" cy="534" r="4"/></g>${st.winter ? holidayAlbert() : ""}`;

    /* --- district 1: King Street --- */
    let king = `
    <rect x="0" y="540" width="960" height="52" fill="#d8d2e0"/>
    ${Array.from({ length: 25 }, (_, i) => `<path d="M${i * 40} 541 L${i * 40 - 12} 585" stroke="rgba(90,80,110,.10)" stroke-width="2.5"/>`).join("")}
    <path d="M0 563 L960 563" stroke="rgba(90,80,110,.07)" stroke-width="2"/>
    <rect x="0" y="586" width="960" height="6" fill="#b9b2c6"/>
    <rect x="0" y="592" width="960" height="48" fill="#9a94a8"/>
    <path d="M0 616 L960 616" stroke="#fff" stroke-width="5" stroke-dasharray="24 18"/>
    ${kingBackRow()}
    <!-- round 129: the Marsland building — 14 Princess St W: the seven-storey former bowling alley next to the MacGregor Albert heritage district, home of Loloan Lobby Bar (Suite 509) -->
    <g transform="translate(6 0)">
      <rect x="0" y="200" width="48" height="360" fill="#6d5844"/>
      <rect x="-2" y="192" width="52" height="10" rx="2" fill="#4a3a2c"/>
      ${[0, 1, 2, 3, 4, 5].map((f) => [5, 19, 33].map((wx, c) => `<rect x="${wx}" y="${212 + f * 44}" width="10" height="26" rx="1.5" fill="${(f + c) % 3 === 0 ? "#ffd97a" : "#2b2d42"}" opacity="${(f + c) % 3 === 0 ? "0.95" : "0.85"}"/>`).join("")).join("")}
      <rect x="0" y="490" width="48" height="70" fill="#3d2f24"/>
      <rect x="4" y="498" width="18" height="30" rx="2" fill="#cfe8f7" opacity=".85"/>
      <rect x="26" y="498" width="18" height="30" rx="2" fill="#cfe8f7" opacity=".85"/>
      <rect x="19" y="530" width="10" height="30" rx="2" fill="#1f1a14"/>
      <circle cx="27" cy="545" r="1.2" fill="#e8c872"/>
      <text x="24" y="486" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#e8dcc0">14 PRINCESS ST W</text>
      <!-- the Loloan blade on the tower face -->
      <rect x="10" y="340" width="28" height="112" rx="3" fill="#12352b" stroke="#e8c872" stroke-width="1.6"/>
      <text x="24" y="358" text-anchor="middle" font-size="10">🍸</text>
      <text x="24" y="372" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="6" fill="#e8c872">LOLOAN</text>
      <text x="24" y="382" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="4.8" fill="#f2ead6">LOBBY BAR</text>
      <path d="M14 390 h20" stroke="#e8c872" stroke-width="1" opacity=".7"/>
      <text x="24" y="400" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.4" fill="#f2ead6">14 PRINCESS ST W</text>
      <text x="24" y="409" text-anchor="middle" font-family="Arial" font-size="4.2" fill="#a8dadc">SUITE 509 · MARSLAND</text>
      <text x="24" y="418" text-anchor="middle" font-family="Arial" font-size="4.2" fill="#e8c872">SOUTHEAST ASIAN</text>
      <text x="24" y="427" text-anchor="middle" font-family="Arial" font-size="4.2" fill="#f2ead6">COCKTAILS · DINING</text>
      <text x="24" y="436" text-anchor="middle" font-family="Arial" font-size="4.2" fill="#a8dadc">BAR TILL 1 AM FRI &amp; SAT</text>
      <text x="24" y="447" text-anchor="middle" font-size="7">🌺</text>
    </g>
    <!-- round 113: every storefront now stands at its real spot along King St N —
         walk east and you walk south down the street. The Huether (59) anchors the
         middle of the block; Watami (14) sits down at the King St S seam. -->
    <g transform="translate(460 0)">${huetherHotel()}</g>
    <!-- round 121: Rebel Rebel Vinyl & Vintage — 78 King St N, the record store between 84/85 and the Huether (59) -->
    <g transform="translate(505 0)">
      <rect x="0" y="330" width="86" height="210" fill="#23233a"/>
      <rect x="-3" y="322" width="92" height="12" rx="3" fill="#101018"/>
      <rect x="0" y="334" width="86" height="30" fill="#101018"/>
      <text x="43" y="348" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#ffd166">💿 REBEL REBEL</text>
      <text x="43" y="358" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5.6" fill="#ff6fa5">VINYL · VINTAGE · 78 KING ST N</text>
      <rect x="6" y="372" width="32" height="52" rx="3" fill="#3a2c4e" stroke="#ffd166" stroke-width="1.6"/>
      ${[[10, "#ef476f"], [16, "#4cc9f0"], [22, "#ffd166"], [28, "#06d6a0"], [34, "#9a68e0"]].map(([rx, c]) => `<rect x="${rx}" y="378" width="4" height="40" fill="${c}"/>`).join("")}
      <rect x="48" y="372" width="32" height="52" rx="3" fill="#3a2c4e" stroke="#ffd166" stroke-width="1.6"/>
      ${[[52, "#f78c6b"], [58, "#5d7fe0"], [64, "#ef476f"], [70, "#ffd166"], [76, "#63c9b4"]].map(([rx, c]) => `<rect x="${rx}" y="378" width="4" height="40" fill="${c}"/>`).join("")}
      <rect x="30" y="436" width="26" height="104" rx="3" fill="#101018" stroke="#ffd166" stroke-width="1.6"/>
      <circle cx="50" cy="490" r="2.5" fill="#ffd166"/>
      <text x="43" y="470" text-anchor="middle" font-size="13">🎧</text>
      <text x="12" y="536" font-size="10">👗</text>
      <text x="70" y="536" font-size="10">📻</text>
    </g>
    <!-- round 123: Second Cup Café — 255 King St N, Unit 1: Uptown Waterloo's first Second Cup, opened April 2, 2026 -->
    <g transform="translate(168 0)">
      <rect x="0" y="330" width="80" height="230" fill="#2b2320"/>
      <rect x="-3" y="322" width="86" height="12" rx="3" fill="#171310"/>
      <rect x="0" y="334" width="80" height="34" fill="#171310"/>
      <text x="40" y="348" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9.5" fill="#f2e8d5">SECOND CUP</text>
      <text x="40" y="358" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#c9a227">255 KING ST N · UNIT 1</text>
      <rect x="4" y="376" width="30" height="56" rx="3" fill="#3a2f28" stroke="#c9a227" stroke-width="1.4"/>
      <text x="19" y="402" text-anchor="middle" font-size="14">☕</text>
      <text x="19" y="424" text-anchor="middle" font-size="9">🥐</text>
      <rect x="46" y="376" width="30" height="56" rx="3" fill="#3a2f28" stroke="#c9a227" stroke-width="1.4"/>
      <text x="61" y="402" text-anchor="middle" font-size="14">🍵</text>
      <text x="61" y="424" text-anchor="middle" font-size="9">🧁</text>
      <rect x="27" y="444" width="26" height="116" rx="3" fill="#171310" stroke="#c9a227" stroke-width="1.4"/>
      <circle cx="48" cy="502" r="2.4" fill="#c9a227"/>
      <text x="40" y="476" text-anchor="middle" font-size="11">☕</text>
      <text x="8" y="536" font-size="9">🪑</text>
      <text x="62" y="536" font-size="9">💛</text>
    </g>
    <!-- round 127: Plutus Greek blade sign — 247 King St N, Unit 1A: scratch-made Greek food in the same plaza as Second Cup, by Central St -->
    <g transform="translate(240 0)">
      <rect x="-10" y="350" width="18" height="3.5" fill="#46586a"/>
      <rect x="-16" y="344" width="34" height="88" rx="3" fill="#0d5eaf" stroke="#f1faee" stroke-width="1.6"/>
      <text x="1" y="361" text-anchor="middle" font-size="10">🫒</text>
      <text x="1" y="374" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="6.4" fill="#f1faee">PLUTUS</text>
      <text x="1" y="384" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.6" fill="#a8dadc">GREEK FOOD</text>
      <path d="M-11 392 h24" stroke="#f1faee" stroke-width="1" opacity=".7"/>
      <text x="1" y="401" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.8" fill="#f1faee">247 KING ST N</text>
      <text x="1" y="410" text-anchor="middle" font-family="Arial" font-size="4.5" fill="#a8dadc">UNIT 1A · PLAZA</text>
      <text x="1" y="419" text-anchor="middle" font-family="Arial" font-size="4.5" fill="#ffd166">MADE FROM SCRATCH</text>
      <text x="1" y="428" text-anchor="middle" font-family="Arial" font-size="4.5" fill="#f1faee">PITA · SOUVLAKI · GYRO</text>
    </g>
    <!-- round 125: Crown Bar & Social blade sign — 56 King St N, the room that was The Drink Uptown -->
    <g transform="translate(585 0)">
      <rect x="-10" y="366" width="18" height="3.5" fill="#46586a"/>
      <rect x="-16" y="360" width="34" height="88" rx="3" fill="#1f1a33" stroke="#ffd166" stroke-width="1.6"/>
      <text x="1" y="377" text-anchor="middle" font-size="10">👑</text>
      <text x="1" y="390" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="7" fill="#ffd166">CROWN</text>
      <text x="1" y="400" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.2" fill="#e8dcc0">BAR &amp; SOCIAL</text>
      <path d="M-11 414 h24" stroke="#ffd166" stroke-width="1" opacity=".7"/>
      <text x="1" y="423" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.8" fill="#f2ead6">56 KING ST N</text>
      <text x="1" y="432" text-anchor="middle" font-family="Arial" font-size="4.5" fill="#e8b4c8">WAS THE DRINK</text>
      <text x="1" y="441" text-anchor="middle" font-family="Arial" font-size="4.5" fill="#e8b4c8">FRIDAYS · 8PM–2AM</text>
    </g>
    <g transform="translate(107 0)">${timHortonsStore()}</g>
    ${heritageStore(895, 100, 300, { wall: "#22304f", trim: "#46618c", base: "#16233d", sign: "Watami Sushi", signBg: "#0d1830", signFg: "#ffd9a0", door: "#c0392b", awning: "#c0392b", wins: [900], extra: `<g><rect x="924" y="330" width="52" height="40" rx="4" fill="#fdf6ec" stroke="#c0392b" stroke-width="2.5"/><text x="950" y="350" text-anchor="middle" font-size="15">🍣</text><text x="950" y="366" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#c0392b">14 KING ST N</text></g>` })}
    ${heritageStore(820, 100, 340, { wall: "#e4eede", trim: "#fffdf5", base: "#c2d4bc", sign: "Seven Shores", signBg: "#588157", signFg: "#ffffff", sub: "COMMUNITY OWNED · EST. 2007", door: "#3f5d40", awning: "#588157", addr: "10 REGINA ST N", display: ["🥮", "🧁", "🥐", "🍪"] })}
    <!-- round 128: The Long Haul Barber Co. blade — 26 Regina St N, a short walk from Seven Shores; traditional cuts & classic shaves, est. 2026 -->
    <g transform="translate(972 0)">
      <rect x="-10" y="350" width="18" height="3.5" fill="#46586a"/>
      <rect x="-16" y="344" width="34" height="88" rx="3" fill="#17301f" stroke="#e8c872" stroke-width="1.6"/>
      <rect x="-13" y="352" width="6" height="72" rx="3" fill="#f2ead6" stroke="#b89b5e" stroke-width=".8"/>
      <path d="M-13 360 l6 -7 M-13 372 l6 -7 M-13 384 l6 -7 M-13 396 l6 -7 M-13 408 l6 -7 M-13 420 l6 -7" stroke="#c1272d" stroke-width="2.2"/>
      <text x="5" y="362" text-anchor="middle" font-size="9">🪒</text>
      <text x="5" y="375" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.4" fill="#f2ead6">THE LONG HAUL</text>
      <text x="5" y="385" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5" fill="#e8c872">BARBER CO.</text>
      <path d="M-3 392 h16" stroke="#e8c872" stroke-width="1" opacity=".7"/>
      <text x="5" y="401" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.6" fill="#f2ead6">26 REGINA ST N</text>
      <text x="5" y="410" text-anchor="middle" font-family="Arial" font-size="4.3" fill="#bcd9c4">JUST OFF KING · EST. 2026</text>
      <text x="5" y="419" text-anchor="middle" font-family="Arial" font-size="4.3" fill="#e8c872">FRANK RIMER · 20 YRS</text>
      <text x="5" y="428" text-anchor="middle" font-family="Arial" font-size="4.3" fill="#f2ead6">WALK-INS WELCOME</text>
    </g>
    <!-- round 105: Poppy's Bagel & Bakery blade sign — 35 King St N, by the Old
         Firehall / Old Post Office block (round 113: its real 35 King St N number) -->
    <g transform="translate(126 0)">
      <rect x="684" y="366" width="18" height="3.5" fill="#46586a"/>
      <rect x="690" y="360" width="34" height="80" rx="3" fill="#5d3a2a" stroke="#e8a13c" stroke-width="1.6"/>
      <text x="707" y="377" text-anchor="middle" font-size="11">🥯</text>
      <text x="707" y="389" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.6" fill="#ffd166">POPPY'S</text>
      <text x="707" y="398" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.6" fill="#ffd166">BAGEL</text>
      <text x="707" y="407" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.6" fill="#ffd166">&amp; BAKERY</text>
      <path d="M695 412 h24" stroke="#e8a13c" stroke-width="1" opacity=".7"/>
      <text x="707" y="421" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.8" fill="#f2ead6">35 KING ST N</text>
      <text x="707" y="430" text-anchor="middle" font-family="Arial" font-size="4.5" fill="#f2ead6">OVEN-TO-TABLE</text>
      <text x="707" y="437" text-anchor="middle" font-family="Arial" font-size="4.5" fill="#ffd166">LATE FRI &amp; SAT</text>
    </g>
    <!-- round 106: 1858 Caesar Bar blade sign — 90 King St N. round 113: the bar
         now stands mid-block at its real number, between Tim Hortons 109 and
         Midnight Run 84, exactly where the real 90 King St N sits. -->
    <g transform="translate(431 0)">
      <rect x="-10" y="366" width="18" height="3.5" fill="#46586a"/>
      <rect x="-16" y="360" width="34" height="84" rx="3" fill="#7a1f2b" stroke="#fff" stroke-width="1.6"/>
      <text x="1" y="377" text-anchor="middle" font-size="10">🍹</text>
      <text x="1" y="390" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="7" fill="#fff">1858</text>
      <text x="1" y="400" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.6" fill="#ffd166">CAESAR</text>
      <text x="1" y="409" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.6" fill="#ffd166">BAR</text>
      <path d="M-11 414 h24" stroke="#fff" stroke-width="1" opacity=".7"/>
      <text x="1" y="423" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.8" fill="#f2ead6">90 KING ST N</text>
      <text x="1" y="432" text-anchor="middle" font-family="Arial" font-size="4.5" fill="#ffd166">MORE THAN</text>
      <text x="1" y="440" text-anchor="middle" font-family="Arial" font-size="4.5" fill="#ffd166">CAESARS</text>
    </g>
    <g transform="translate(-25 0)">${heritageStore(705, 100, 310, { wall: "#8a3a3a", trim: "#4a2622", base: "#5d2a26", sign: "Daldongnae", signBg: "#2b1d1a", signFg: "#ffd166", door: "#4a332c", wins: [], addr: "51 KING ST N", extra: `<g><rect x="717" y="326" width="86" height="46" rx="5" fill="#2b1d1a" stroke="#e8a13c" stroke-width="2.5"/><ellipse cx="760" cy="344" rx="26" ry="9" fill="#4a332c"/><path d="M738 344 h44 M742 340 l36 8 M742 348 l36 -8" stroke="#e8a13c" stroke-width="1.4" opacity=".8"/><text x="760" y="366" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#ffd166">KOREAN BBQ · 51 KING ST N</text><circle class="bbq-puff" cx="750" cy="320" r="3" fill="rgba(255,255,255,.5)"/><circle class="bbq-puff s2" cx="768" cy="314" r="2.6" fill="rgba(255,255,255,.5)"/></g>` })}</g>
    ${heritageStore(625, 85, 310, { wall: "#e8d9f5", trim: "#fffdf5", base: "#cbb8dd", sign: "Willis Way Wears", signBg: "#7b2cbf", signFg: "#ffffff", door: "#5a189a", awning: "#7b2cbf", display: ["👕", "🧣", "👒", "🧤"], addr: "53 KING ST N" })}
    <g transform="translate(-540 0)"> <!-- Ethel's Lounge neon — rescued from Detroit's Ethel's, peeking over King Street at 114 -->
      <rect x="812" y="216" width="4" height="28" fill="#2b2d42"/>
      <rect x="852" y="216" width="4" height="28" fill="#2b2d42"/>
      <rect x="800" y="172" width="68" height="46" rx="7" fill="#1a1a2e" stroke="#3a3a45" stroke-width="2"/>
      <g transform="translate(812 194) rotate(-14)">
        <path d="M-6 -8 L6 -8 L0 0 Z" fill="none" stroke="#ff9ecf" stroke-width="1.6"/>
        <path d="M0 0 V6 M-4 6 H4" stroke="#ff9ecf" stroke-width="1.6"/>
      </g>
      <text x="843" y="194" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#ff6fa5">ETHEL'S</text>
      <text x="843" y="205" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5.5" fill="#4cc9f0">LOUNGE</text>
      <text x="843" y="213" text-anchor="middle" font-family="Arial" font-size="4" fill="#ffd166">SINCE 1994</text>
    </g>
    <g transform="translate(-692 0)"> <!-- MacGregor Public School gates — 32 Central St, at King & Central (north end of the corridor) -->
      <rect x="924" y="440" width="3" height="24" fill="#5a6273"/>
      <path d="M927 441 h14 v8 h-14 Z" fill="#e5533d"/><rect x="931" y="441" width="6" height="8" fill="#fff"/>
      <rect x="920" y="496" width="9" height="64" fill="#8f5e4a" stroke="#6b4230" stroke-width="1.5"/>
      <rect x="955" y="496" width="9" height="64" fill="#8f5e4a" stroke="#6b4230" stroke-width="1.5"/>
      <rect x="918" y="490" width="13" height="7" rx="2" fill="#e0d3bd"/>
      <rect x="953" y="490" width="13" height="7" rx="2" fill="#e0d3bd"/>
      <path d="M930 518 H954" stroke="#2b2d42" stroke-width="3"/>
      <g stroke="#2b2d42" stroke-width="2.2"><path d="M934 518 V560 M940 518 V560 M946 518 V560 M952 518 V560"/></g>
      <g fill="#2b2d42"><circle cx="934" cy="516" r="1.6"/><circle cx="940" cy="516" r="1.6"/><circle cx="946" cy="516" r="1.6"/><circle cx="952" cy="516" r="1.6"/></g>
      <rect x="914" y="462" width="52" height="30" rx="4" fill="#f6ecd9" stroke="#7a5c48" stroke-width="2.5"/>
      <text x="940" y="473" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="7" fill="#2e4a3c">MACGREGOR</text>
      <text x="940" y="481" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.5" fill="#2e4a3c">PUBLIC SCHOOL</text>
      <text x="940" y="489" text-anchor="middle" font-family="Arial" font-size="4.2" fill="#8a6a48">32 CENTRAL ST · KING &amp; CENTRAL</text>
    </g>
    <g class="roofcat" transform="translate(885 236)">
      <path class="cat-tail" d="M-14 -6 q-10 -4 -8 -16" stroke="#3a3a45" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="0" cy="-7" rx="12" ry="7" fill="#3a3a45"/>
      <circle cx="10" cy="-14" r="6" fill="#3a3a45"/>
      <path d="M6 -19 l2 -5 l3 4 Z M12 -19 l3 -4 l2 5 Z" fill="#3a3a45"/>
      <circle cx="12.5" cy="-14.5" r="1" fill="#ffd166"/>
    </g>
    ${seams(0, 960)}
    <g transform="translate(202 0)">${princessEntrance()}</g>
    <g transform="translate(111 0)">${princessMarquee()}</g>
    <g transform="translate(455 ${FEET})"> <!-- Snow Cone Hut (Winterloo) -->
      <rect x="-30" y="-64" width="60" height="64" rx="6" fill="#cfe8f7" stroke="#9cc3d8" stroke-width="4"/>
      <path d="M-36 -64 L0 -88 L36 -64 Z" fill="#e9f5fc" stroke="#9cc3d8" stroke-width="3"/>
      <text x="0" y="-42" text-anchor="middle" font-size="18">🍧</text>
      <text x="0" y="-14" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7.5" fill="#3e7a8f">SNOW CONES</text>
    </g>
    ${aframe(392, "☕")}${aframe(652, "🥐")}${aframe(950, "☕")}
    <g transform="translate(350 ${FEET})"> <!-- storefront planter -->
      <rect x="-18" y="-16" width="36" height="16" rx="3" fill="#8a5a44"/>
      <circle cx="-10" cy="-20" r="6" fill="#ef476f"/><circle cx="0" cy="-24" r="6" fill="#ffd166"/><circle cx="10" cy="-20" r="6" fill="#9a68e0"/>
    </g>
    <g transform="translate(830 ${FEET})"> <!-- storefront planter -->
      <rect x="-18" y="-16" width="36" height="16" rx="3" fill="#8a5a44"/>
      <circle cx="-10" cy="-20" r="6" fill="#4cc9f0"/><circle cx="0" cy="-24" r="6" fill="#06d6a0"/><circle cx="10" cy="-20" r="6" fill="#ef476f"/>
    </g>
    ${dirKiosk(56)}${newsrack(700)}${pigeon(512, "pig-king")}
    ${catNap(470, 0.8)}
    ${trafficLight(905)}
    ${crosswalk(880)}${manhole(620)}
    ${lamp(500)}${lamp(710)}
    <rect x="508" y="${FEET - 166}" width="18" height="48" rx="5" fill="#ef476f"/>
    <text x="517" y="${FEET - 136}" text-anchor="middle" font-size="13">🍁</text>
    <g transform="translate(150 ${FEET})">
      <rect x="-40" y="-96" width="80" height="9" rx="4" fill="#4a4a58"/>
      <rect x="-38" y="-87" width="6" height="87" fill="#4a4a58"/>
      <rect x="32" y="-87" width="6" height="87" fill="#4a4a58"/>
      <rect x="-30" y="-80" width="60" height="46" rx="4" fill="#cfe8f7" opacity=".75"/>
      <rect x="-22" y="-72" width="34" height="22" rx="3" fill="#fff"/>
      <text x="-5" y="-57" text-anchor="middle" font-size="10" font-weight="bold" fill="#4361ee">BUS</text>
    </g>
    <g transform="translate(640 ${FEET})" stroke="#4a4a58" fill="none" stroke-width="3.5">
      <circle cx="-15" cy="-14" r="13"/><circle cx="21" cy="-14" r="13"/>
      <path d="M-15 -14 L-2 -36 L21 -14 M-2 -36 L4 -14"/>
    </g>
    <g transform="translate(884 ${FEET})">
      <rect x="-6" y="-22" width="12" height="22" rx="4" fill="#e5533d"/>
      <rect x="-11" y="-15" width="22" height="5" rx="2" fill="#c73e2b"/>
      <circle cx="0" cy="-24" r="5" fill="#e5533d"/>
    </g>
    ${car(60, "#4361ee")}${car(760, "#e5533d")}
    <g fill="#fff" opacity=".85">${Array.from({ length: 5 }, (_, i) => `<rect x="${916 + i * 9}" y="596" width="5" height="42" rx="2"/>`).join("")}</g>
    ${sign(105, "KING ST N")}
    ${st.projects && st.projects.lights >= 40 ? projLights() : ""}
    <g transform="translate(20 ${FEET})"><rect x="-4" y="-150" width="8" height="150" fill="#4a4a58"/><rect x="-8" y="-192" width="170" height="44" rx="8" fill="#2b3a67" stroke="#ffd166" stroke-width="3"/><text x="77" y="-174" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="12" fill="#ffd166">★ WELCOME TO ★</text><text x="77" y="-158" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="13" fill="#fff">UPTOWN WATERLOO</text></g>${st.winter ? holidayKing() : ""}`;

    /* --- district 2: Public Square + ION --- */
    let square = `
    <rect x="960" y="540" width="890" height="100" fill="#e9dcc6"/>
    ${Array.from({ length: 10 }, (_, i) => `<path d="M${990 + i * 88} 540 L${975 + i * 88} 640" stroke="rgba(0,0,0,.06)" stroke-width="4"/>`).join("")}
    <rect x="960" y="536" width="890" height="6" fill="#d4c3a4"/>
    ${squareBackRow()}
    <!-- round 124: Madras Social — 8 Erb St W, just off King St: the South Indian kitchen & bar that grand-opened September 20, 2026 -->
    <g transform="translate(1040 0)">
      <rect x="0" y="330" width="84" height="230" fill="#2a1e3c"/>
      <rect x="-3" y="322" width="90" height="12" rx="3" fill="#170f26"/>
      <rect x="0" y="334" width="84" height="34" fill="#170f26"/>
      <text x="42" y="348" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#ffd166">MADRAS SOCIAL</text>
      <text x="42" y="358" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.8" fill="#e8b4c8">8 ERB ST W · JUST OFF KING ST</text>
      <rect x="4" y="376" width="32" height="56" rx="3" fill="#3a2c50" stroke="#ffd166" stroke-width="1.4"/>
      <text x="20" y="402" text-anchor="middle" font-size="14">🍛</text>
      <text x="20" y="424" text-anchor="middle" font-size="9">🥥</text>
      <rect x="48" y="376" width="32" height="56" rx="3" fill="#3a2c50" stroke="#ffd166" stroke-width="1.4"/>
      <text x="64" y="402" text-anchor="middle" font-size="14">🫓</text>
      <text x="64" y="424" text-anchor="middle" font-size="9">🌶️</text>
      <rect x="29" y="444" width="26" height="116" rx="3" fill="#170f26" stroke="#ffd166" stroke-width="1.4"/>
      <circle cx="50" cy="502" r="2.4" fill="#ffd166"/>
      <text x="42" y="476" text-anchor="middle" font-size="11">🍛</text>
      <text x="8" y="536" font-size="9">🪔</text>
      <text x="64" y="536" font-size="9">🍹</text>
    </g>
    <!-- round 126: Rosie's Burgers blade sign — 15 King St S, Unit 5, the smash-burger shop that opened January 17, 2026 -->
    <g transform="translate(1005 0)">
      <rect x="-10" y="366" width="18" height="3.5" fill="#46586a"/>
      <rect x="-16" y="360" width="36" height="88" rx="3" fill="#c8402e" stroke="#ffd166" stroke-width="1.6"/>
      <text x="2" y="377" text-anchor="middle" font-size="10">🍔</text>
      <text x="2" y="390" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="7" fill="#fff">ROSIE'S</text>
      <text x="2" y="400" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.2" fill="#ffd166">BURGERS</text>
      <path d="M-11 414 h24" stroke="#ffd166" stroke-width="1" opacity=".7"/>
      <text x="2" y="423" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.8" fill="#fff">15 KING ST S</text>
      <text x="2" y="432" text-anchor="middle" font-family="Arial" font-size="4.5" fill="#ffd166">SMASH BURGERS</text>
      <text x="2" y="441" text-anchor="middle" font-family="Arial" font-size="4.5" fill="#ffd166">UNIT 5</text>
    </g>
    ${starbucksStore()}
    <!-- round 101 + round 115: Words Worth Books blade sign — 96 King St S, across from Starbucks (95), at the south end of the King St S row -->
    <g transform="translate(155 0)">
      <rect x="1096" y="372" width="16" height="3.5" fill="#46586a"/>
      <rect x="1100" y="368" width="32" height="70" rx="3" fill="#3e2f23" stroke="#c9a227" stroke-width="1.6"/>
      <text x="1116" y="384" text-anchor="middle" font-size="11">📚</text>
      <text x="1116" y="396" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.4" fill="#ffd166">WORDS</text>
      <text x="1116" y="404" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.4" fill="#ffd166">WORTH</text>
      <text x="1116" y="412" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.4" fill="#ffd166">BOOKS</text>
      <path d="M1104 417 h24" stroke="#c9a227" stroke-width="1" opacity=".7"/>
      <text x="1116" y="426" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.5" fill="#f2ead6">96 KING ST S</text>
      <text x="1116" y="434" text-anchor="middle" font-family="Arial" font-size="4.5" fill="#f2ead6">SINCE 1984</text>
    </g>
    <!-- the square's display fountain: water wall, cascading pools, night lights (75 King St S) -->
    <g transform="translate(1120 ${FEET})">
      <ellipse cx="0" cy="-6" rx="86" ry="18" fill="#bcd9ea" stroke="#9cc3d8" stroke-width="5"/>
      <rect x="-80" y="-26" width="160" height="20" rx="6" fill="#cfd8e3" stroke="#9cc3d8" stroke-width="3"/>
      <rect x="-26" y="-118" width="52" height="94" rx="4" fill="#cfd8e3" stroke="#9cc3d8" stroke-width="3"/>
      <rect x="-20" y="-112" width="40" height="84" fill="#8ec9ec" opacity=".85"/>
      <path d="M-14 -110 V-30 M-6 -110 V-30 M2 -110 V-30 M10 -110 V-30 M18 -110 V-30" stroke="#dbeffc" stroke-width="2" opacity=".9"/>
      <rect x="-64" y="-78" width="38" height="12" rx="4" fill="#cfd8e3"/>
      <path d="M-58 -66 q-4 14 2 26 M-32 -66 q4 14 -2 26" stroke="#8ec9ec" stroke-width="3" fill="none"/>
      <rect x="26" y="-78" width="38" height="12" rx="4" fill="#cfd8e3"/>
      <path d="M32 -66 q-4 14 2 26 M58 -66 q4 14 -2 26" stroke="#8ec9ec" stroke-width="3" fill="none"/>
      <path d="M-46 -30 q-10 -22 4 -34 M46 -30 q10 -22 -4 -34" stroke="#8ec9ec" stroke-width="3" fill="none"/>
      <circle cx="0" cy="-20" r="30" fill="#ffe9a0" opacity=".16"/>
      <circle cx="0" cy="-70" r="16" fill="#ffe9a0" opacity=".2"/>
    </g>
    <!-- round 114: Four All Ice Cream cart — its real home, 75 King St S · Shops at Waterloo Town Square (entrance on Willis Way) -->
    <g transform="translate(1192 ${FEET})">
      <rect x="-22" y="-44" width="44" height="34" rx="6" fill="#fff0f3" stroke="#e05780" stroke-width="3"/>
      <rect x="-26" y="-53" width="52" height="11" rx="4" fill="#2a9d8f"/>
      <text x="0" y="-45" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#fff">🍦 FOUR ALL</text>
      <text x="0" y="-32" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#e05780">75 KING ST S · TOWN SQ</text>
      <text x="0" y="-19" text-anchor="middle" font-size="9">🍨🍧</text>
      <rect x="-24" y="-12" width="48" height="4" rx="2" fill="#c89b6c"/>
      <circle cx="-14" cy="-4" r="4.5" fill="#c89b6c"/><circle cx="14" cy="-4" r="4.5" fill="#c89b6c"/>
    </g>
    <!-- prompt 12: Marlowe, the fountain-side neighbour, on his bench -->
    <g transform="translate(1090 ${FEET + 44})">
      <rect x="-27" y="-18" width="54" height="6" rx="3" fill="#8a5a44"/>
      <rect x="-25" y="-34" width="50" height="5" rx="2.5" fill="#8a5a44"/>
      <rect x="-24" y="-12" width="4" height="12" fill="#6b4230"/><rect x="20" y="-12" width="4" height="12" fill="#6b4230"/>
      <circle cx="9" cy="-42" r="7" fill="#f2c39b"/>
      <path d="M8 -49 q7 0 7 6 q-4 -3 -14 -2 q1 -4 7 -4" fill="#9a94a8"/>
      <path d="M2 -35 q7 -5 14 0 l0 17 l-14 0 Z" fill="#5a7d9a"/>
      <path d="M3 -18 l-9 10 M13 -18 l7 10" stroke="#3d5a80" stroke-width="4" stroke-linecap="round" fill="none"/>
      <text x="-16" y="-24" font-size="9">☕</text>
      <text x="26" y="-46" font-size="9" opacity=".8">💬</text>
    </g>
    <!-- bunting + banner -->
    <path d="M980 180 Q1400 240 1830 170" stroke="#c9b896" stroke-width="4" fill="none"/>
    ${Array.from({ length: 14 }, (_, i) => {
      const t = i / 13, bx = 980 + t * 850, by = 180 + Math.sin(Math.PI * t) * 46;
      const cols = ["#ef476f", "#ffd166", "#06d6a0", "#4cc9f0", "#9a68e0"];
      return `<path d="M${bx} ${by} l10 0 l-5 16 Z" fill="${cols[i % 5]}"/>`;
    }).join("")}
    <rect x="1180" y="270" width="240" height="46" rx="10" fill="#fff" stroke="#e0b7cf" stroke-width="5"/>
    <text x="1300" y="300" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="19" fill="#b04a80">WATERLOO PUBLIC SQUARE</text>
    <text x="1300" y="332" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#b04a80" stroke="#fff" stroke-width="3" paint-order="stroke">75 KING ST S · CORNER OF KING & WILLIS WAY · EST. 2009</text>
    <g> <!-- leaf-shaped shade structures: wood-slat leaves on steel posts (the real ones) -->
      <g transform="translate(1220 0)">
        <rect x="-3" y="398" width="6" height="162" fill="#7d8a99"/>
        <path d="M-62 380 Q0 338 62 380 Q0 420 -62 380 Z" fill="#c89b6c" stroke="#8a6a48" stroke-width="3"/>
        <path d="M-42 362 V398 M-21 352 V406 M0 346 V410 M21 352 V406 M42 362 V398" stroke="#8a6a48" stroke-width="2" opacity=".75"/>
      </g>
      <g transform="translate(1360 0)">
        <rect x="-3" y="398" width="6" height="162" fill="#7d8a99"/>
        <path d="M-62 380 Q0 338 62 380 Q0 420 -62 380 Z" fill="#c89b6c" stroke="#8a6a48" stroke-width="3"/>
        <path d="M-42 362 V398 M-21 352 V406 M0 346 V410 M21 352 V406 M42 362 V398" stroke="#8a6a48" stroke-width="2" opacity=".75"/>
      </g>
    </g>
    <!-- round 130: Lee & Me Boutique blade sign — 75 King St S, Shops at Waterloo Town Square (entrance via Willis Way) -->
    <g transform="translate(1238 0)">
      <rect x="-10" y="366" width="18" height="3.5" fill="#46586a"/>
      <rect x="-17" y="360" width="34" height="88" rx="3" fill="#fff0f3" stroke="#e05780" stroke-width="1.6"/>
      <text x="0" y="377" text-anchor="middle" font-size="10">🛍️</text>
      <text x="0" y="390" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="6.5" fill="#b04a80">LEE &amp; ME</text>
      <text x="0" y="400" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.2" fill="#e05780">BOUTIQUE</text>
      <path d="M-11 414 h22" stroke="#e05780" stroke-width="1" opacity=".7"/>
      <text x="0" y="423" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.4" fill="#b04a80">75 KING ST S</text>
      <text x="0" y="432" text-anchor="middle" font-family="Arial" font-size="4.2" fill="#e05780">VIA WILLIS WAY</text>
      <text x="0" y="441" text-anchor="middle" font-family="Arial" font-size="4.2" fill="#e05780">50+ BRANDS</text>
    </g>
    <!-- round 110: Public Square ambience — the interactive ground jets on the plaza
         pavement, event string lights over the east plaza, and flower planters. -->
    <g> <!-- ground jets east of the fountain — the Square's interactive pavement feature -->
      ${[1232, 1258, 1284, 1310].map((jx, i) => `
      <g transform="translate(${jx} 552)">
        <ellipse cx="0" cy="1" rx="8" ry="2.2" fill="#bcd9ea" opacity=".65"/>
        <rect x="-2.5" y="-4" width="5" height="5" rx="1.5" fill="#7d8a99"/>
        <path class="pjet ${["p1", "p2", "p3", "p4"][i]}" d="M0 -3 q-5.5 -17 0 -27 q5.5 10 0 27" fill="#8ec9ec" opacity=".8"/>
        <circle cx="-4" cy="-14" r="1.1" fill="#dbeffc" opacity=".85"/>
        <circle cx="4" cy="-19" r="1" fill="#dbeffc" opacity=".75"/>
      </g>`).join("")}
    </g>
    <g> <!-- event string lights over the east plaza -->
      <rect x="1588" y="300" width="5" height="260" fill="#4a4a58"/>
      <rect x="1676" y="300" width="5" height="260" fill="#4a4a58"/>
      <path d="M1590 306 Q1635 354 1678 306" stroke="#4a4a58" stroke-width="2" fill="none"/>
      ${Array.from({ length: 7 }, (_, i) => {
        const t = (i + 1) / 8;
        const lx = (1 - t) * (1 - t) * 1590 + 2 * (1 - t) * t * 1635 + t * t * 1678;
        const ly = (1 - t) * (1 - t) * 306 + 2 * (1 - t) * t * 354 + t * t * 306;
        const cols = ["#ffd166", "#ef476f", "#06d6a0", "#4cc9f0"];
        return `<circle class="slbulb" cx="${lx.toFixed(1)}" cy="${(ly + 6).toFixed(1)}" r="3.4" fill="${cols[i % 4]}"/>`;
      }).join("")}
    </g>
    <g> <!-- flower planters under the lights -->
      ${[1610, 1648].map((px) => `
      <g transform="translate(${px} ${FEET})">
        <rect x="-14" y="-16" width="28" height="16" rx="3" fill="#8a6a48" stroke="#6b4f33" stroke-width="1.5"/>
        <circle cx="-7" cy="-20" r="5" fill="#5fae54"/><circle cx="0" cy="-23" r="6" fill="#6bbf5e"/><circle cx="7" cy="-20" r="5" fill="#5fae54"/>
        <circle cx="-6" cy="-24" r="2.4" fill="#ef476f"/><circle cx="2" cy="-27" r="2.4" fill="#ffd166"/><circle cx="7" cy="-23" r="2.4" fill="#9a68e0"/>
      </g>`).join("")}
    </g>
    <!-- busker stage -->
    <g transform="translate(1455 ${FEET})">
      <rect x="-52" y="-26" width="104" height="26" rx="8" fill="#b98a5a"/>
      <rect x="-30" y="-96" width="60" height="70" rx="8" fill="#8a5a8f"/>
      <text x="0" y="-56" text-anchor="middle" font-size="30">🎷</text>
      <text x="-44" y="-104" font-size="18" opacity=".8">♪</text>
      <text x="36" y="-118" font-size="16" opacity=".7">♫</text>
      <rect x="34" y="-20" width="30" height="20" rx="4" fill="#c89b6c"/>
      <text x="49" y="-6" text-anchor="middle" font-size="9" fill="#7a5c3e">TIPS</text>
    </g>
    ${patio(975)}${patio(1240)}
    ${pigeon(1500, "pig-square")}
    ${bin(990)}${bin(1826)}
    <text x="1246" y="${FEET - 52}" font-size="13">☕</text>
    ${sign(970, "WILLIS WAY")}
    <text x="970" y="440" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#8a6a52">REGINA ST ↔ CAROLINE ST</text>
    <!-- round 89 + round 115: King St changes name here at the true N/S divide — north end toward the Huether, south end down the King St S row -->
    <text x="970" y="394" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#5a4636" stroke="#fff" stroke-width="2.5" paint-order="stroke">← KING ST N · KING ST S →</text>
    <g transform="translate(1380 ${FEET})"> <!-- Chapter & Verse books kiosk -->
      <rect x="-46" y="-62" width="92" height="62" rx="6" fill="#7a5c48" stroke="#5d4433" stroke-width="3"/>
      <rect x="-52" y="-90" width="104" height="26" rx="6" fill="#5a5e7a" stroke="#494d63" stroke-width="2"/>
      <text x="0" y="-72" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#fff">📚 CHAPTER &amp; VERSE</text>
      ${[0, 1, 2].map((r) => `<rect x="-38" y="${-50 + r * 16}" width="76" height="6" rx="2" fill="#5d4433"/>`).join("")}
      ${["#e5533d", "#4361ee", "#06d6a0", "#ffd166", "#9a68e0", "#ef476f"].map((c, i) => `<rect x="${-36 + i * 13}" y="-46" width="9" height="14" rx="1.5" fill="${c}"/>`).join("")}
      <text x="26" y="-14" font-size="12">🐈</text>
    </g>
    <g transform="translate(1345 ${FEET})">
      <rect x="-24" y="-26" width="48" height="26" rx="5" fill="#a9825e"/>
      <circle cx="-13" cy="-30" r="7" fill="#ef476f"/><circle cx="0" cy="-33" r="7" fill="#ffd166"/><circle cx="13" cy="-30" r="7" fill="#9a68e0"/>
      <circle cx="-7" cy="-27" r="5" fill="#4cc9f0"/><circle cx="7" cy="-27" r="5" fill="#06d6a0"/>
    </g>
    <!-- ION station + train -->
    <g transform="translate(1620 0)">
      <rect x="0" y="500" width="230" height="8" fill="#6b6478"/>
      <path d="M0 508 L230 508" stroke="#4a4a58" stroke-width="3"/>
      <g transform="translate(10 0)">
        <rect x="0" y="440" width="210" height="58" rx="18" fill="#f4f6fb" stroke="#c3cadb" stroke-width="3"/>
        <rect x="0" y="462" width="210" height="12" fill="#4361ee"/>
        <rect x="18" y="450" width="34" height="24" rx="5" fill="#bcd9ea"/>
        <rect x="62" y="450" width="34" height="24" rx="5" fill="#bcd9ea"/>
        <rect x="106" y="450" width="34" height="24" rx="5" fill="#bcd9ea"/>
        <rect x="150" y="450" width="34" height="24" rx="5" fill="#bcd9ea"/>
        <text x="105" y="492" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="13" fill="#4361ee">ION · PUBLIC SQUARE STN</text>
      </g>
      <rect x="143" y="392" width="14" height="48" fill="#4a4a58"/>
      <rect x="40" y="364" width="210" height="28" rx="6" fill="#2b3a67"/>
      <text x="145" y="382" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#fff">ION · WATERLOO PUBLIC SQUARE STN</text>
      <text x="145" y="408" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#2b3a67" stroke="#fff" stroke-width="2.5" paint-order="stroke">STOP 6118 · NEXT: WILLIS WAY STN (6006) →</text>
    </g>
    <g> <!-- interactive pavement features for kids (real square amenity) -->
      <ellipse cx="1580" cy="548" rx="7" ry="3.5" fill="#ef476f" opacity=".7"/>
      <ellipse cx="1594" cy="551" rx="7" ry="3.5" fill="#4cc9f0" opacity=".7"/>
      <ellipse cx="1608" cy="548" rx="7" ry="3.5" fill="#ffd166" opacity=".7"/>
    </g>
    ${st.projects && st.projects.trees >= 80 ? projTrees() : ""}
    ${st.projects && st.projects.bandstand >= 150 ? projBandstand() : ""}
    ${lamp(1010)}${lamp(1560)}`;

    /* --- district 3: farmers market --- */
    let market = `
    <rect x="1850" y="540" width="700" height="100" fill="#e0d4c2"/>
    <rect x="1850" y="536" width="700" height="6" fill="#cbbc9f"/>
    <g transform="translate(2340 ${FEET})"> <!-- sledding hill -->
      <path d="M-62 0 Q0 -72 62 0 Z" fill="#cfe0a8"/>
      <path d="M-22 -48 Q0 -60 22 -48" stroke="#fff" stroke-width="7" fill="none" opacity=".85"/>
      <g transform="translate(-4 -32) rotate(-16)"><rect x="-14" y="-6" width="28" height="9" rx="4" fill="#e5533d"/><path d="M14 -2 q9 -4 11 3" stroke="#7a5c48" stroke-width="2.5" fill="none"/></g>
    </g>
    <rect x="1990" y="240" width="430" height="52" rx="12" fill="#fff" stroke="#d9822b" stroke-width="5"/>
    <text x="2205" y="274" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="22" fill="#c96a1b">🥕 UPTOWN FARMERS' MARKET 🍎</text>
    ${stall(1900, "#e5533d", "#ffffff", ["🍅", "🥬", "🍎", "🌽"])}
    ${stall(2100, "#588157", "#ffffff", ["🥖", "🧀", "🍯", "🥕"])}
    ${stall(2300, "#4361ee", "#ffffff", ["💐", "🌻", "🍇", "🎃"])}
    ${lamp(1880)}${lamp(2520)}
    ${pigeon(2440, "pig-market")}
    <g stroke="#8a7a5a" stroke-width="2.5" fill="none">
      <path d="M1978 412 Q2044 442 2110 412"/>
      <path d="M2178 412 Q2244 442 2310 412"/>
    </g>
    <g fill="#ffe9a0">${[[2000, 426], [2024, 434], [2048, 437], [2072, 433], [2094, 424], [2200, 426], [2224, 434], [2248, 437], [2272, 433], [2294, 424]].map(([bx, by]) => `<circle cx="${bx}" cy="${by}" r="4"/>`).join("")}</g>
    <rect x="2128" y="330" width="112" height="32" rx="7" fill="#fff" stroke="#c96a1b" stroke-width="3"/>
    <text x="2184" y="352" text-anchor="middle" font-size="13" font-weight="bold" fill="#c96a1b">🥖 BAKERY</text>
    <!-- round 118: KCI — Kitchener-Waterloo Collegiate & Vocational School, 787 King St W (local 2000 = world 2900) -->
    <g transform="translate(2000 ${FEET})">
      <rect x="-78" y="-196" width="156" height="196" fill="#a8563e"/>
      <rect x="-84" y="-206" width="168" height="12" rx="3" fill="#6b4230"/>
      <rect x="-78" y="-196" width="156" height="32" fill="#1c1c1c"/>
      <text x="0" y="-182" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="15" fill="#ffd200">🚩 KCI</text>
      <text x="0" y="-170" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#ffffff">KITCHENER-WATERLOO COLLEGIATE &amp; VOCATIONAL</text>
      <text x="0" y="-163" text-anchor="middle" font-family="Arial" font-size="5.5" fill="#ffd200">787 KING ST W · RAIDERS · VERITAS VINCAT</text>
      ${[[-62, -150], [-14, -150], [34, -150], [-62, -108], [-14, -108], [34, -108], [-62, -66], [34, -66]].map(([wx, wy]) => `<rect x="${wx}" y="${wy}" width="28" height="30" rx="2" fill="#41586e" stroke="#dfe6ee" stroke-width="2"/>`).join("")}
      <rect x="-14" y="-42" width="28" height="42" rx="3" fill="#2b2d42"/>
      <circle cx="8" cy="-22" r="2.5" fill="#ffd200"/>
      <path d="M70 -206 V-262" stroke="#5a6273" stroke-width="3"/>
      <rect x="70" y="-262" width="34" height="6" fill="#d64545"/>
      <rect x="70" y="-256" width="34" height="6" fill="#ffd166"/>
      <rect x="70" y="-250" width="34" height="6" fill="#1c1c1c"/>
      <text x="-92" y="-6" font-size="12">🎨</text>
      <text x="86" y="-6" font-size="11">🎒</text>
    </g>
    <g transform="translate(2450 ${FEET})"> <!-- Uptown community garden -->
      <rect x="-56" y="-26" width="52" height="26" rx="4" fill="#8a5a44" stroke="#6b4230" stroke-width="2.5"/>
      <rect x="4" y="-26" width="52" height="26" rx="4" fill="#8a5a44" stroke="#6b4230" stroke-width="2.5"/>
      ${[-48, -36, -24, 12, 24, 36].map((px, i) => `<path d="M${px} -26 q-3 -12 0 -18 q3 6 0 18" stroke="#5fae54" stroke-width="3.5" fill="none"/><circle cx="${px}" cy="-46" r="4" fill="${i % 2 ? "#e8a13c" : "#ef476f"}"/>`).join("")}
      <rect x="-3" y="-64" width="6" height="38" fill="#7a5c48"/>
      <rect x="-32" y="-88" width="64" height="24" rx="5" fill="#2f6b4f" stroke="#1f4a35" stroke-width="2"/>
      <text x="0" y="-78" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#fff">COMMUNITY</text>
      <text x="0" y="-69" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#fff">GARDEN</text>
      <g transform="translate(64 -6)"><path d="M0 0 h16 v-12 h-16 Z" fill="#4361ee"/><path d="M16 -10 q8 -2 8 4 q0 6 -8 4" fill="none" stroke="#4361ee" stroke-width="3"/></g>
    </g>
    ${st.projects && st.projects.fridge >= 60 ? projFridge() : ""}`;

    /* --- district 4: Waterloo Park --- */
    let park = `
    <rect x="2550" y="540" width="1050" height="100" fill="#8fd07c"/>
    <rect x="2550" y="548" width="1050" height="30" fill="#e8d9b5"/>
    <!-- Silver Lake -->
    <path class="lake" d="M2580 540 Q2620 470 2760 478 Q2920 486 2960 540 Z" fill="#7fc8e8"/>
    <path d="M2620 512 Q2680 502 2740 512 M2780 522 Q2840 512 2900 522" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/>
    <g class="lake-life">
      <g class="duck"><ellipse cx="2660" cy="504" rx="10" ry="6" fill="#fff"/><circle cx="2667" cy="497" r="4.5" fill="#fff"/><path d="M2671 497 h5 l-4 3 Z" fill="#f4a259"/><circle cx="2668.5" cy="496" r="1" fill="#333"/><path d="M2648 510 q12 4 24 0" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/></g>
      <g class="duck d2"><ellipse cx="2872" cy="514" rx="9" ry="5.5" fill="#fff"/><circle cx="2878" cy="508" r="4" fill="#fff"/><path d="M2882 508 h4.5 l-3.5 2.6 Z" fill="#f4a259"/><circle cx="2879" cy="507" r=".9" fill="#333"/><path d="M2861 519 q11 4 22 0" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/></g>
      <g class="boat"><path d="M2800 502 q20 12 40 0 l-6 10 h-28 Z" fill="#e5533d"/><rect x="2818" y="480" width="3" height="22" fill="#7a5c48"/><path d="M2821 482 L2838 498 L2821 498 Z" fill="#fff"/></g>
      <g stroke="#5a9e4b" stroke-width="2.5" fill="none">
        <path d="M2592 536 q-2 -18 2 -30 M2598 536 q2 -14 -1 -26 M2604 536 q3 -16 0 -24"/>
        <path d="M2946 536 q-2 -18 2 -30 M2952 536 q2 -14 -1 -26"/>
      </g>
      <rect x="2592.5" y="500" width="4" height="10" rx="2" fill="#8a5a44"/><rect x="2944.5" y="500" width="4" height="10" rx="2" fill="#8a5a44"/>
      <g class="boat d2" transform="translate(40 0)"><path d="M2860 496 q14 9 28 0 l-4 7 h-20 Z" fill="#4361ee"/><rect x="2872" y="480" width="2.5" height="16" fill="#7a5c48"/><path d="M2874.5 481 L2887 493 L2874.5 493 Z" fill="#fff"/></g>
      <circle class="ripple" cx="2705" cy="500" r="9" fill="none" stroke="#fff" stroke-width="1.5" style="animation-delay:-.8s"/>
      <circle class="ripple" cx="2820" cy="508" r="8" fill="none" stroke="#fff" stroke-width="1.5" style="animation-delay:-2.4s"/>
      <g class="lake-glints" fill="#fff"><ellipse class="glint" cx="2650" cy="492" rx="7" ry="2"/><ellipse class="glint g2" cx="2750" cy="500" rx="6" ry="1.8"/><ellipse class="glint g3" cx="2880" cy="494" rx="7" ry="2"/></g>
      <g transform="translate(2680 536)"><rect x="-22" y="-18" width="44" height="5" rx="2" fill="#8a5a44"/><rect x="-22" y="-8" width="44" height="5" rx="2" fill="#8a5a44"/><rect x="-20" y="-18" width="4" height="18" fill="#5a6273"/><rect x="16" y="-18" width="4" height="18" fill="#5a6273"/><path d="M-22 -14 h44" stroke="rgba(255,255,255,.3)" stroke-width="1.5"/></g>
    </g>
    <g> <!-- boardwalk -->
      <rect x="2600" y="536" width="330" height="12" rx="4" fill="#c89b6c"/>
      ${Array.from({ length: 11 }, (_, i) => `<rect x="${2610 + i * 30}" y="524" width="6" height="14" fill="#a9825e"/>`).join("")}
    </g>
    <g> <!-- fishing dock -->
      <rect x="2636" y="527" width="88" height="11" rx="3" fill="#b98a5a"/>
      ${Array.from({ length: 4 }, (_, i) => `<rect x="${2644 + i * 22}" y="538" width="5" height="12" fill="#8a5a44"/>`).join("")}
      <path d="M2706 527 L2726 490" stroke="#7a5c48" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M2726 490 Q2733 505 2729 519" stroke="#cfd8e3" stroke-width="1.5" fill="none"/>
      <circle cx="2729" cy="522" r="3" fill="#e5533d"/>
      <rect x="2648" y="516" width="13" height="11" rx="2" fill="#5a6b7a"/>
      <path d="M2718 533 q9 -4 18 0" stroke="#fff" stroke-width="1.5" fill="none" opacity=".7"/>
    </g>
    <rect x="2700" y="300" width="200" height="40" rx="8" fill="#fff" stroke="#7fae72" stroke-width="4"/>
    <text x="2800" y="326" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="18" fill="#3e7a35">WATERLOO PARK</text>
    ${butterfly(2640, 448, "#ffd166", 0)}${butterfly(2870, 428, "#ef476f", -1.7)}${butterfly(3230, 460, "#4cc9f0", -3.4)}
    <!-- grist mill -->
    <g transform="translate(3080 ${FEET})">
      <rect x="-70" y="-190" width="140" height="190" fill="#f2ead8" stroke="#c9b896" stroke-width="4"/>
      <path d="M-84 -190 L0 -250 L84 -190 Z" fill="#8a5a44"/>
      <rect x="-18" y="-70" width="36" height="70" rx="6" fill="#7a5c48"/>
      <rect x="-50" y="-160" width="30" height="34" rx="5" fill="#cfe8f7" stroke="#fff" stroke-width="3"/>
      <rect x="20" y="-160" width="30" height="34" rx="5" fill="#cfe8f7" stroke="#fff" stroke-width="3"/>
      <rect x="-56" y="-216" width="112" height="26" rx="6" fill="#fff" stroke="#c9b896" stroke-width="3"/>
      <text x="0" y="-198" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#7a5c3e">GRIST MILL · 1816</text>
    </g>
    <!-- Eby farm barn -->
    <g transform="translate(3360 ${FEET})">
      <rect x="-90" y="-150" width="180" height="150" fill="#c0453a"/>
      <path d="M-100 -150 L0 -210 L100 -150 Z" fill="#9c352c"/>
      <rect x="-26" y="-84" width="52" height="84" rx="6" fill="#7a2e26"/>
      <path d="M-26 -84 L26 0 M26 -84 L-26 0" stroke="#f2ead8" stroke-width="5"/>
      <rect x="-30" y="-176" width="60" height="24" rx="6" fill="#fff" stroke="#9c352c" stroke-width="3"/>
      <text x="0" y="-159" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="13" fill="#9c352c">EBY FARM</text>
      <!-- animals -->
      <g transform="translate(-130 0)">
        <ellipse cx="0" cy="-24" rx="30" ry="20" fill="#f5f2ec"/>
        <circle cx="26" cy="-38" r="13" fill="#f5f2ec"/>
        <circle cx="22" cy="-42" r="2.5" fill="#333"/><rect x="-14" y="-10" width="7" height="12" fill="#f5f2ec"/><rect x="8" y="-10" width="7" height="12" fill="#f5f2ec"/>
        <ellipse cx="-6" cy="-26" rx="9" ry="7" fill="#33303e"/>
      </g>
      <g transform="translate(120 0)">
        <ellipse cx="0" cy="-12" rx="13" ry="11" fill="#e8a13c"/>
        <circle cx="10" cy="-20" r="7" fill="#e8a13c"/><path d="M16 -22 l7 3 l-7 3 Z" fill="#e5533d"/>
        <path d="M-4 -26 q4 -8 8 0" stroke="#e5533d" stroke-width="3" fill="none"/>
      </g>
    </g>
    ${tree(2620, FEET - 60, 1.1)}${tree(2980, FEET - 60, .9)}${tree(3240, FEET - 60, 1)}${tree(3466, FEET - 60, 1.15)}
    <!-- lake life -->
    <!-- splash pad -->
    <g transform="translate(2565 ${FEET})">
      <ellipse cx="0" cy="-2" rx="48" ry="13" fill="#a8d8ea" stroke="#7fc8e8" stroke-width="4"/>
      <ellipse cx="0" cy="-2" rx="30" ry="8" fill="#cfe9f5"/>
      <path d="M-26 -8 q-5 -24 1 -32 M0 -10 q-3 -30 0 -38 M26 -8 q5 -24 -1 -32" stroke="#7fc8e8" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="-27" cy="-44" r="3" fill="#a8d8ea"/><circle cx="1" cy="-52" r="3.5" fill="#a8d8ea"/><circle cx="27" cy="-44" r="3" fill="#a8d8ea"/>
      <text x="0" y="-58" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#3e7a8f">SPLASH PAD</text>
    </g>
    <g transform="translate(2690 506)"><ellipse cx="0" cy="0" rx="13" ry="8" fill="#fff"/><circle cx="11" cy="-8" r="6" fill="#fff"/><path d="M16 -9 l8 2 l-8 3 Z" fill="#e8a13c"/><circle cx="13" cy="-9" r="1.6" fill="#333"/></g>
    <g transform="translate(2840 520) scale(-1 1)"><ellipse cx="0" cy="0" rx="11" ry="7" fill="#fff"/><circle cx="9" cy="-7" r="5" fill="#fff"/><path d="M13 -8 l7 2 l-7 3 Z" fill="#e8a13c"/><circle cx="11" cy="-8" r="1.4" fill="#333"/></g>
    <g transform="translate(2900 500)"><path d="M-26 0 Q0 12 26 0 L20 -7 L-20 -7 Z" fill="#c0453a"/><rect x="-1.5" y="-30" width="3.5" height="23" fill="#7a5c48"/><path d="M2 -30 L24 -10 L2 -10 Z" fill="#fff"/></g>
    <g stroke="#5f9e54" stroke-width="3" stroke-linecap="round">
      <path d="M2596 540 q-4 -22 2 -34 M2604 540 q2 -18 -2 -30 M2612 540 q4 -20 0 -32"/>
    </g>
    ${catNap(3170, 0.9)}
    ${bench(2800)}
    <!-- picnic table -->
    <g transform="translate(3205 ${FEET})">
      <rect x="-34" y="-26" width="68" height="7" rx="3" fill="#a9825e"/>
      <rect x="-40" y="-12" width="22" height="6" rx="3" fill="#a9825e"/>
      <rect x="18" y="-12" width="22" height="6" rx="3" fill="#a9825e"/>
      <path d="M-28 -19 L-34 0 M28 -19 L34 0 M-20 -19 L-14 0 M20 -19 L14 0" stroke="#7a5c48" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M-36 -12 L-36 0 M36 -12 L36 0" stroke="#7a5c48" stroke-width="4" stroke-linecap="round"/>
    </g>
    <!-- squirrel -->
    <g transform="translate(2996 ${FEET})">
      <path d="M-8 -4 q-12 -2 -12 -16 q0 -8 7 -8" stroke="#b07f4f" stroke-width="5" fill="none" stroke-linecap="round"/>
      <ellipse cx="0" cy="-7" rx="8" ry="6.5" fill="#b07f4f"/>
      <circle cx="7" cy="-14" r="5" fill="#b07f4f"/>
      <circle cx="9" cy="-15" r="1.4" fill="#33303e"/>
      <ellipse cx="4" cy="-3" rx="3" ry="2" fill="#8a5a34"/>
    </g>
    <g fill="#ffd166"><circle cx="2680" cy="596" r="5"/><circle cx="3100" cy="600" r="5"/><circle cx="3480" cy="596" r="5"/></g>
    <g transform="translate(2960 ${FEET})"> <!-- Paws & Reflect dog park -->
      ${Array.from({ length: 8 }, (_, i) => `<rect x="${-64 + i * 17}" y="-34" width="8" height="34" rx="2" fill="#fff" stroke="#d9cbb0" stroke-width="1.5"/>`).join("")}
      <rect x="-68" y="-30" width="140" height="5" rx="2" fill="#f2ead8"/>
      <rect x="-2" y="-60" width="6" height="26" fill="#7a5c48"/>
      <rect x="-36" y="-88" width="72" height="28" rx="6" fill="#588157" stroke="#3f5c40" stroke-width="2"/>
      <text x="0" y="-76" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#fff">🐾 PAWS</text>
      <text x="0" y="-66" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#fff">& REFLECT</text>
      <ellipse cx="34" cy="-6" rx="9" ry="3.5" fill="#e5533d"/>
      <path d="M-40 -4 q3 -4 6 0 M-28 -8 q3 -4 6 0" stroke="#b07f4f" stroke-width="2.5" fill="none"/>
    </g>
    <g fill="#f4978e"><circle cx="2760" cy="602" r="5"/><circle cx="3180" cy="596" r="5"/></g>
    <!-- round 94: 1820 log schoolhouse — Waterloo's first school, heritage landmark -->
    <g transform="translate(3540 ${FEET})">
      <!-- interpretive marker with the blue & gold Ontario plaque -->
      <g transform="translate(-96 0)">
        <rect x="-3" y="-40" width="6" height="40" fill="#7a5c48"/>
        <rect x="-27" y="-68" width="54" height="32" rx="4" fill="#6e5233" stroke="#4a3620" stroke-width="2"/>
        <text x="0" y="-58" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="6.5" fill="#f2ead6">1820 LOG</text>
        <text x="0" y="-50" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="6.5" fill="#f2ead6">SCHOOLHOUSE</text>
        <rect x="-21" y="-45" width="42" height="8" rx="2" fill="#1d3557" stroke="#ffd166" stroke-width="1"/>
        <text x="0" y="-39" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.2" fill="#ffd166">ONTARIO HERITAGE</text>
      </g>
      <!-- hand-hewn squared logs: V-notched ends, lime chinking -->
      ${[0, 1, 2, 3].map((i) => {
        const y = -58 + i * 14.5;
        return `<g>
          <rect x="-66" y="${y}" width="132" height="13.5" rx="6" fill="${i % 2 ? "#9a7550" : "#a9825e"}" stroke="#7a5c3e" stroke-width="1"/>
          ${i < 3 ? `<path d="M-66 ${y + 14} h132" stroke="#e3d7bd" stroke-width="1.6" opacity=".75"/>` : ""}
          <path d="M-66 ${y} l8 6.75 l-8 6.75 Z" fill="#5d452c"/>
          <path d="M66 ${y} l-8 6.75 l8 6.75 Z" fill="#5d452c"/>
        </g>`;
      }).join("")}
      <!-- gable roof -->
      <path d="M-76 -56 L0 -98 L76 -56 Z" fill="#8a6a48" stroke="#5d452c" stroke-width="3"/>
      <path d="M-56 -67 L0 -98 L56 -67" fill="none" stroke="#6e5233" stroke-width="2" opacity=".7"/>
      <!-- EST. 1820 board, door & window -->
      <rect x="-60" y="-50" width="42" height="15" rx="3" fill="#f2ead6" stroke="#7a5c48" stroke-width="1.6"/>
      <text x="-39" y="-40" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="7" fill="#5d452c">EST. 1820</text>
      <rect x="-12" y="-40" width="26" height="40" rx="3" fill="#5d3823" stroke="#4a2e1c" stroke-width="1.6"/>
      <circle cx="9" cy="-20" r="1.8" fill="#ffd166"/>
      <rect x="24" y="-44" width="26" height="24" rx="3" fill="#cfe8f7" stroke="#f2ead6" stroke-width="2.5"/>
      <path d="M37 -44 v24 M24 -32 h26" stroke="#f2ead6" stroke-width="1.6"/>
      <!-- the Indigenous grindstones that stand in front of the real building -->
      <ellipse cx="-38" cy="-2" rx="12" ry="4.5" fill="#9aa0a8" stroke="#6e747c" stroke-width="1.8"/>
      <ellipse cx="-38" cy="-3" rx="4" ry="1.6" fill="#6e747c"/>
      <ellipse cx="28" cy="-1" rx="9" ry="3.6" fill="#8b9099" stroke="#6e747c" stroke-width="1.8"/>
    </g>`;

    /* --- district 5: Laurel Trail (east end) --- */
    let laurel = `
    <rect x="3600" y="540" width="800" height="100" fill="#8fd07c"/>
    <rect x="3600" y="548" width="800" height="30" fill="#e8d9b5"/>
    <!-- creek -->
    <path d="M3620 618 Q3780 600 3940 616 Q4100 632 4260 610 Q4340 600 4390 608" stroke="#7fc8e8" stroke-width="20" fill="none" stroke-linecap="round"/>
    <path d="M3660 614 q40 -6 80 0 M3900 620 q50 -6 90 0 M4180 612 q40 -6 80 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>
    <g stroke="#5f9e54" stroke-width="3" stroke-linecap="round">
      <path d="M3640 600 q-4 -20 2 -30 M3648 600 q2 -16 -2 -26"/>
      <path d="M4360 596 q-4 -20 2 -30 M4368 596 q2 -16 -2 -26"/>
    </g>
    ${sign(3700, "LAUREL TRAIL")}
    <!-- old Button Factory arts wall -->
    <g transform="translate(3790 ${FEET})">
      <rect x="-70" y="-150" width="140" height="150" fill="#b98a5a" stroke="#8a5a44" stroke-width="4"/>
      <path d="M-80 -150 L0 -188 L80 -150 Z" fill="#8a5a44"/>
      <rect x="-64" y="-172" width="128" height="22" rx="5" fill="#f2ead8" stroke="#8a5a44" stroke-width="2.5"/>
      <text x="0" y="-157" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="#7a5c3e">BUTTON FACTORY · ARTS WALL</text>
      ${[[-46, -120, "#ef476f"], [-16, -132, "#ffd166"], [14, -118, "#06d6a0"], [44, -130, "#4cc9f0"], [-40, -88, "#9a68e0"], [-8, -98, "#e5533d"], [24, -86, "#f0705a"], [48, -96, "#ffd23e"]].map(([bx, by, c]) => `<g><circle cx="${bx}" cy="${by}" r="10" fill="${c}" stroke="#fff" stroke-width="2.5"/><circle cx="${bx - 3}" cy="${by}" r="1.6" fill="#fff"/><circle cx="${bx + 3}" cy="${by}" r="1.6" fill="#fff"/></g>`).join("")}
      <rect x="-16" y="-52" width="32" height="52" rx="4" fill="#7a5c48"/>
    </g>
    ${tree(3660, FEET - 60, 1)}${tree(3880, FEET - 60, 1.15)}${tree(4180, FEET - 60, .9)}${tree(4360, FEET - 60, 1.1)}
    <!-- round 114: the Four All scoop shop moved home to 75 King St S (Town Square) -->
    <!-- mural wall -->
    <g transform="translate(4050 ${FEET})">
      <rect x="-84" y="-196" width="168" height="196" rx="6" fill="#e8dcc8" stroke="#c9b896" stroke-width="5"/>
      <circle cx="-40" cy="-140" r="26" fill="#ef476f" opacity=".85"/>
      <circle cx="6" cy="-108" r="18" fill="#ffd166" opacity=".9"/>
      <path d="M30 -170 l34 52 h-68 Z" fill="#06d6a0" opacity=".85"/>
      <path d="M-64 -60 q30 -26 64 0 q34 26 64 0" stroke="#4cc9f0" stroke-width="7" fill="none"/>
      <text x="0" y="-24" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="20" fill="#7a5c48">🍁 LAUREL</text>
      <text x="0" y="-8" text-anchor="middle" font-family="Arial" font-size="9" fill="#9a8368">UPTOWN WATERLOO · COMMUNITY MURAL</text>
    </g>
    ${st.projects && st.projects.mural >= 100 ? projMuralPanel() : ""}
    <!-- Bitsy the cat, holding court under the mural -->
    ${balloonStand(3890)}
    ${catNap(4010)}
    ${bench(4260)}
    <g fill="#ffd166"><circle cx="3690" cy="598" r="5"/><circle cx="4120" cy="602" r="5"/><circle cx="4330" cy="596" r="5"/></g>
    <g fill="#f4978e"><circle cx="3790" cy="604" r="5"/><circle cx="4230" cy="598" r="5"/></g>`;

    const wrap = (s) => `<g transform="translate(900 0)">${s}</g>`;
    const traffic = `
    <g class="car">
      <rect x="940" y="588" width="86" height="22" rx="8" fill="#4361ee"/>
      <path d="M956 588 q10 -16 26 -16 h16 q14 0 22 16 Z" fill="#4361ee"/>
      <rect x="962" y="576" width="20" height="12" rx="3" fill="#cfe8f7"/>
      <rect x="988" y="576" width="18" height="12" rx="3" fill="#cfe8f7"/>
      <circle cx="962" cy="612" r="8" fill="#2b2d42"/><circle cx="962" cy="612" r="3.5" fill="#8a8a99"/>
      <circle cx="1006" cy="612" r="8" fill="#2b2d42"/><circle cx="1006" cy="612" r="3.5" fill="#8a8a99"/>
      <rect x="1022" y="592" width="5" height="6" rx="2" fill="#ffd166"/>
      <ellipse cx="1046" cy="601" rx="16" ry="5" fill="#ffd166" opacity=".22"/>
    </g>`;
    const signs = streetSign(895, "Albert St") + streetSign(1040, "Princess St W") + streetSign(1490, "Regina St N") + streetSign(1868, "King St N") + streetSign(2758, "Charles St") + streetSign(3458, "Park St");
    const bike = `<g transform="translate(705 584)" stroke="#4a4a58" stroke-width="3" fill="none" stroke-linecap="round">
      <circle cx="-15" cy="-10" r="10"/><circle cx="15" cy="-10" r="10"/>
      <path d="M-15 -10 L-5 -28 L9 -28 L15 -10 M-5 -28 L0 -12 L9 -28"/>
      <path d="M9 -28 l5 -5 M-5 -28 l-3 -6" stroke-width="2.5"/>
    </g>`;
    const planters = [1930, 2820, 3520].map((px) => `<g class="planter" transform="translate(${px} 584)">
      <rect x="-16" y="-14" width="32" height="14" rx="3" fill="#8a5a44"/>
      <circle cx="-8" cy="-18" r="5" fill="#ef476f"/><circle cx="0" cy="-20" r="5" fill="#ffd166"/><circle cx="8" cy="-18" r="5" fill="#9a68e0"/>
    </g>`).join("");
    const busStop = `<g class="busstop" transform="translate(950 584)">
      <rect x="-2" y="-64" width="4" height="64" fill="#5a6273"/>
      <circle cx="0" cy="-70" r="9" fill="#4361ee" stroke="#fff" stroke-width="2"/>
      <text x="0" y="-66" text-anchor="middle" font-size="10" font-weight="bold" fill="#fff" font-family="Arial, sans-serif">T</text>
      <rect x="-36" y="-46" width="72" height="4" rx="2" fill="#5a6273"/>
      <rect x="-36" y="-46" width="4" height="46" fill="#5a6273"/>
      <rect x="32" y="-46" width="4" height="46" fill="#5a6273"/>
      <rect x="-28" y="-20" width="56" height="4" rx="2" fill="#8a5a44"/>
      <rect x="-30" y="-42" width="60" height="20" rx="3" fill="#fffdf5" stroke="#d9c4a4"/>
      <text x="0" y="-29" text-anchor="middle" font-size="8" font-weight="bold" fill="#7b2cbf" font-family="Arial, sans-serif">UPTOWN FEST ✦</text>
    </g>`;
    const trailSign = `<g transform="translate(4550 584)">
      <rect x="-3" y="-64" width="6" height="64" fill="#7a5c48"/>
      <!-- round 111: trailhead header over the fork sign — the trail's own crest -->
      <rect x="-2.5" y="-104" width="5" height="42" fill="#7a5c48"/>
      <rect x="-44" y="-124" width="88" height="22" rx="4" fill="#2f6b4f" stroke="#1f4a35" stroke-width="2"/>
      <text x="0" y="-115" text-anchor="middle" font-size="7.5" font-weight="bold" fill="#fff" font-family="Arial, sans-serif">🥾 LAUREL TRAIL</text>
      <text x="0" y="-107" text-anchor="middle" font-size="5" fill="#cfe8d8" font-family="Arial, sans-serif">8 KM · LAUREL CREEK · YEAR-ROUND</text>
      <rect x="-3" y="-78" width="74" height="18" rx="4" fill="#5a9e4b"/>
      <path d="M71 -78 l10 9 l-10 9 Z" fill="#5a9e4b"/>
      <text x="32" y="-65" text-anchor="middle" font-size="9" font-weight="bold" fill="#fff" font-family="Arial, sans-serif">Laurel Trail</text>
      <rect x="-67" y="-56" width="64" height="16" rx="4" fill="#4a8a3f"/>
      <text x="-35" y="-44" text-anchor="middle" font-size="8" font-weight="bold" fill="#fff" font-family="Arial, sans-serif">Carnegie Green</text>
    </g>`;
    /* round 111: white-and-blue trail blazes painted along the path at the trailhead */
    const trailBlazes = `<g>
      ${[4505, 4522, 4578, 4596].map((bx) => `<rect x="${bx - 2}" y="556" width="4" height="12" rx="1" fill="#fff" opacity=".9"/><rect x="${bx - 2}" y="560" width="4" height="4" fill="#4361ee"/>`).join("")}
    </g>`;
    return sky + parallaxFar() + hills() + parallaxMid() + skyline() + albert + wrap(king) + wrap(square) + wrap(market) + wrap(park) + wrap(laurel) + atmosphere() + traffic + roadDetails() + signs + busStop + trailSign + trailBlazes + bike + planters + roundProps() + bloomPass() + seasonalPetals() + cinematicPass();
  }

  /* ---------------- night layer (Lumen-style lights) ---------------- */
  function buildNightLayer() {
    let stars = "";
    for (let i = 0; i < 46; i++) {
      const sx = (i * 379 + 130) % W, sy = 16 + (i * 173) % 250;
      stars += `<circle cx="${sx}" cy="${sy}" r="${i % 3 ? 1.7 : 2.6}" fill="#fff" opacity="${(0.45 + (i % 5) / 10).toFixed(2)}"/>`;
    }
    const lamps = [300, 1400, 1610, 1910, 2460, 2780, 3420]
      .map((x) => `<circle cx="${x}" cy="${FEET - 178}" r="54" fill="url(#lampglow)"/>`).join("");
    const beams = [[120, "#ff6fa5"], [340, "#4cc9f0"], [540, "#ffd166"], [760, "#9a68e0"], [980, "#06d6a0"], [1300, "#ef476f"], [2100, "#ffd166"], [2400, "#4cc9f0"], [3000, "#ef476f"], [3300, "#4cc9f0"], [3900, "#ffd166"], [4200, "#9a68e0"]]
      .map(([bx, c]) => `<polygon points="${bx - 18},${FEET} ${bx + 18},${FEET} ${bx + 40},170 ${bx + 8},170" fill="${c}" opacity=".16"/>`).join("");
    /* round 78: glows realigned to the heritage facades — upper arched windows + lit shopfronts (world coords = local + 900) */
    const shopWins = [[958, 314, 60, 106], [1050, 314, 60, 106],
      [1217, 296, 22, 88], [1257, 296, 22, 88], [1208, 461, 40, 83],
      [1364, 296, 22, 86], [1313, 461, 40, 83],
      [1471, 256, 22, 90], [1514, 256, 22, 90], [1557, 256, 22, 90], [1458, 461, 46, 83],
      [1613, 461, 42, 83],
      [1731, 286, 22, 90], [1774, 286, 22, 90], [1817, 286, 22, 90], [1718, 461, 46, 83],
      [1104, 356, 30, 86], [1156, 356, 30, 86], [1876, 422, 38, 106], [1950, 422, 38, 106],
      /* round 86: the Carnegie Library glows too — tripartite storeys + tall first-floor windows (Albert district, world = local) */
      [684, 360, 24, 50], [756, 360, 24, 50], [828, 360, 24, 50], [672, 452, 26, 72], [838, 452, 24, 72]]
      .map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#ffe9a0" opacity=".8"/>`).join("");
    /* round 86: Carnegie entrance lantern glow, lit door panes and the warm stained-glass window */
    const carnegieNight = `<circle cx="768" cy="498" r="46" fill="url(#lampglow)"/>
      <rect x="753" y="469" width="12" height="18" rx="2" fill="#ffe9a0" opacity=".85"/>
      <rect x="771" y="469" width="12" height="18" rx="2" fill="#ffe9a0" opacity=".85"/>
      <rect x="816" y="464" width="18" height="54" rx="6" fill="#ffd166" opacity=".5"/>`;
    /* round 90: 85 Albert is now three storeys — glow its third-floor offices,
       the girls' floor, the main floor and the warm basement rec-room window */
    const homeWins = [[62, 400, 40, 52], [148, 400, 40, 52], [262, 400, 40, 52], [348, 400, 40, 52],
      [463, 300, 36, 46], [522, 300, 36, 46], [581, 300, 36, 46],
      [463, 386, 36, 46], [522, 386, 36, 46], [581, 386, 36, 46],
      [462, 472, 40, 54], [578, 472, 40, 54], [466, 536, 24, 16]]
      .map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#ffe9a0" opacity=".85"/>`).join("");
    const porchGlow = `<circle cx="540" cy="${FEET - 100}" r="52" fill="url(#lampglow)"/>`;
    // Jazz Fest night at Public Square: string lights along the bunting, notes over the busker stage
    let jazz = "";
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const bx = 1880 + t * 850;
      const by = (1 - t) * (1 - t) * 180 + 2 * (1 - t) * t * 240 + t * t * 170;
      jazz += `<circle cx="${bx.toFixed(0)}" cy="${(by + 12).toFixed(0)}" r="11" fill="url(#lampglow)"/><circle cx="${bx.toFixed(0)}" cy="${(by + 12).toFixed(0)}" r="3.5" fill="#ffe9a0"/>`;
    }
    const notes = [[2320, 372, "♪", 0.9], [2372, 342, "♫", 0.75], [2300, 332, "♪", 0.65], [2404, 384, "♬", 0.8], [2350, 300, "♪", 0.55]]
      .map(([nx, ny, n, o]) => `<text x="${nx}" y="${ny}" text-anchor="middle" font-size="22" fill="#ffd166" opacity="${o}">${n}</text>`).join("");
    const jazzSign = `<rect x="2116" y="326" width="168" height="30" rx="8" fill="#2b2d42" stroke="#ffd166" stroke-width="3"/><text x="2200" y="347" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="16" fill="#ffd166">♪ JAZZ NIGHT ♪</text>`;
    const stageGlow = `<ellipse cx="2355" cy="${FEET - 6}" rx="90" ry="16" fill="#ffd166" opacity=".22"/>`;
    // Laurel Trail lantern glow + fireflies, and a night owl on the Grist Mill
    const laurelGlow = [4700, 4950, 5150].map((lx) => `<circle cx="${lx}" cy="${FEET - 120}" r="46" fill="url(#lampglow)" opacity=".8"/>`).join("");
    let fireflies = "";
    for (let i = 0; i < 8; i++) {
      const fx = 4550 + (i * 173) % 700, fy = 380 + (i * 61) % 140;
      fireflies += `<circle class="firefly" cx="${fx}" cy="${fy}" r="2.5" fill="#ffe9a0" style="animation-delay:${(-(i * 0.7)).toFixed(1)}s"/>`;
    }
    const owl = `<text x="4032" y="286" font-size="20">🦉</text>`;
    // neon OPEN signs on King St shops + a shooting star + Silver Lake shimmer
    const neon = `<g><rect x="1252" y="336" width="66" height="26" rx="6" fill="none" stroke="#ff6fa5" stroke-width="3"/><text x="1285" y="355" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="15" fill="#ff6fa5">OPEN</text><rect x="1246" y="330" width="78" height="38" rx="9" fill="#ff6fa5" opacity=".14"/></g>
      <g><rect x="1706" y="336" width="66" height="26" rx="6" fill="none" stroke="#4cc9f0" stroke-width="3"/><text x="1739" y="355" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="15" fill="#4cc9f0">OPEN</text><rect x="1700" y="330" width="78" height="38" rx="9" fill="#4cc9f0" opacity=".14"/></g>
      <g><ellipse cx="1734" cy="195" rx="54" ry="36" fill="#ff6fa5" opacity=".13"/><rect x="1700" y="172" width="68" height="46" rx="7" fill="none" stroke="#ff6fa5" stroke-width="2" opacity=".85"/><text x="1743" y="194" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#ff9ecf">ETHEL'S</text><text x="1743" y="205" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5.5" fill="#7adfff">LOUNGE</text></g>`;
    /* round 112: Princess Twin marquee — chase bulbs under the cinema sign (king district: world = local + 900) */
    const cinemaMarquee = `<g>
      <ellipse cx="1525" cy="172" rx="86" ry="30" fill="#ffd166" opacity=".12"/>
      <rect x="1462" y="200" width="126" height="8" rx="3" fill="#7a1f2b"/>
      ${Array.from({ length: 10 }, (_, i) => `<circle class="mbulb" cx="${(1468 + i * 12.6).toFixed(1)}" cy="212" r="2.6" fill="#ffd166"/>`).join("")}
    </g>`;
    const shootingStar = `<g id="shoot"><path d="M1560 54 L1408 118" stroke="#fff" stroke-width="2.5" opacity=".7" stroke-linecap="round"/><circle cx="1560" cy="54" r="3" fill="#fff"/></g>`;
    const lakeShimmer = [3520, 3600, 3680, 3760, 3830].map((sx, i) => `<circle class="shimmer" cx="${sx}" cy="${505 + (i % 3) * 9}" r="2.5" fill="#fff" style="animation-delay:${-(i * 0.5)}s"/>`).join("");
    return `
    <defs><radialGradient id="lampglow"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".85"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient>
    <linearGradient id="nightTint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1035" stop-opacity=".5"/><stop offset="1" stop-color="#0b1035" stop-opacity="0"/></linearGradient>
    <radialGradient id="moonglow"><stop offset="0" stop-color="#fdf6d8" stop-opacity=".35"/><stop offset="1" stop-color="#fdf6d8" stop-opacity="0"/></radialGradient></defs>
    <rect width="${W}" height="640" fill="#101a4d" opacity=".52"/>
    <rect width="${W}" height="380" fill="url(#nightTint)"/>
    ${stars}
    <g class="constellation" stroke="#fff" stroke-width="1" opacity=".22" fill="none">
      <path d="M520 70 L600 108 L688 92 L760 140"/><path d="M1980 60 L2060 96 L2150 84 L2210 128 L2300 118"/><path d="M4700 80 L4780 112 L4860 92 L4930 132"/>
    </g>
    <g fill="#fff" class="cstar"><circle cx="520" cy="70" r="2.2"/><circle cx="600" cy="108" r="2.6"/><circle cx="688" cy="92" r="2"/><circle cx="760" cy="140" r="2.4"/><circle cx="1980" cy="60" r="2.2"/><circle cx="2060" cy="96" r="2.6"/><circle cx="2150" cy="84" r="2"/><circle cx="2210" cy="128" r="2.4"/><circle cx="2300" cy="118" r="2"/><circle cx="4700" cy="80" r="2.2"/><circle cx="4780" cy="112" r="2.6"/><circle cx="4860" cy="92" r="2"/><circle cx="4930" cy="132" r="2.4"/></g>
    <circle cx="330" cy="92" r="58" fill="url(#moonglow)"/>
    <circle cx="330" cy="92" r="34" fill="#fdf6d8"/><circle cx="318" cy="82" r="6" fill="#e8dfb8"/><circle cx="344" cy="102" r="8" fill="#e8dfb8"/>
    ${beams}${shopWins}${homeWins}${carnegieNight}${cinemaMarquee}
    <g class="silhouettes"><circle cx="82" cy="418" r="9" fill="#1b2440" opacity=".8"/><rect x="70" y="428" width="24" height="24" rx="8" fill="#1b2440" opacity=".8"/><circle cx="482" cy="418" r="9" fill="#1b2440" opacity=".8"/><rect x="470" y="428" width="24" height="24" rx="8" fill="#1b2440" opacity=".8"/></g>
    ${porchGlow}${lamps}
    ${stageGlow}${jazz}${jazzSign}${notes}
    ${laurelGlow}${fireflies}${owl}
    ${neon}${shootingStar}${lakeShimmer}
    <g class="fw-burst" stroke-linecap="round">
      <g stroke="#ffd166" stroke-width="2"><path d="M2120 96 v-18 M2120 96 v18 M2120 96 h-18 M2120 96 h18 M2108 84 l-12 -12 M2132 84 l12 -12 M2108 108 l-12 12 M2132 108 l12 12"/></g>
      <g stroke="#ef476f" stroke-width="2"><path d="M2420 70 v-14 M2420 70 v14 M2420 70 h-14 M2420 70 h14 M2410 60 l-10 -10 M2430 60 l10 -10 M2410 80 l-10 10 M2430 80 l10 10"/></g>
      <g stroke="#4cc9f0" stroke-width="2"><path d="M2610 122 v-12 M2610 122 v12 M2610 122 h-12 M2610 122 h12 M2602 114 l-8 -8 M2618 114 l8 -8 M2602 130 l-8 8 M2618 130 l8 8"/></g>
    </g>`;
  }

  /* ---------------- winter layer (Winterloo) ---------------- */
  function buildWinterLayer() {
    let drift = "M0 550";
    for (let x = 0; x < W; x += 150) {
      drift += ` Q${x + 38} 538 ${x + 75} 550 Q${x + 112} 562 ${x + 150} 550`;
    }
    const roofs = [[922, 190, 344], [1170, 230, 300], [1430, 180, 340], [1640, 200, 310]]
      .map(([x, w, h]) => `<rect x="${x - 8}" y="${FEET - h - 22}" width="${w + 16}" height="9" rx="4" fill="#fff"/>`).join("");
    const houseSnow = [[40, 170], [240, 170], [440, 200]].map(([x, w]) => {
      const y0 = FEET - 200, cx = x + w / 2;
      return `<path d="M${x - 12} ${y0} L${cx} ${y0 - 64} L${x + w + 12} ${y0}" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/>`;
    }).join("");
    const gazeboSnow = `<path d="M738 468 L790 428 L842 468" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>`;
    /* round 86: Winterloo claims the Carnegie Library — roof ridge, pediment, chimney cap, window sills, front steps and corner drifts */
    const carnegieSnow = `<path d="M668 302 H868" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none"/>
      <path d="M722 316 L768 286 L814 316" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>
      <rect x="835" y="262" width="28" height="7" rx="3" fill="#fff"/>
      <rect x="678" y="405" width="36" height="6" rx="3" fill="#fff"/>
      <rect x="750" y="405" width="36" height="6" rx="3" fill="#fff"/>
      <rect x="822" y="405" width="36" height="6" rx="3" fill="#fff"/>
      ${[0, 1, 2, 3].map((i) => `<path d="M${744 - i * 6} ${533 + i * 7} h${48 + i * 12}" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`).join("")}
      <ellipse cx="654" cy="558" rx="22" ry="7" fill="#fff"/>
      <ellipse cx="882" cy="558" rx="22" ry="7" fill="#fff"/>`;
    const treeSpots = [[225, .75], [425, .75], [668, .9], [3520, 1.1], [3880, .9], [4140, 1], [4440, 1.15]];
    const treeSnow = treeSpots.map(([x, s]) => {
      const cy = FEET - 60 - 40 * s;
      return `<ellipse cx="${x}" cy="${cy - 26 * s}" rx="${30 * s}" ry="${11 * s}" fill="#fff"/>`;
    }).join("");
    const stallSnow = [[2786], [2986], [3186]].map(([x]) => `<rect x="${x}" y="404" width="192" height="10" rx="5" fill="#fff"/>`).join("");
    const lake = `<g transform="translate(900 0)">
      <path d="M2580 540 Q2620 470 2760 478 Q2920 486 2960 540 Z" fill="#e9f5fc"/>
      <path d="M2640 516 q40 -8 80 0 M2760 528 q50 -8 100 2 M2700 500 q30 -6 60 0" stroke="#c9e2f0" stroke-width="3" fill="none"/>
    </g>`;
    const snowman = `<g transform="translate(3660 538)">
      <circle cx="0" cy="-16" r="18" fill="#fff"/><circle cx="0" cy="-44" r="13" fill="#fff"/><circle cx="0" cy="-64" r="9" fill="#fff"/>
      <path d="M8 -66 l10 3 l-10 3 Z" fill="#e8a13c"/>
      <circle cx="-3" cy="-66" r="1.6" fill="#333"/><circle cx="3" cy="-66" r="1.6" fill="#333"/>
      <path d="M-12 -46 L-26 -56 M12 -46 L26 -54" stroke="#8d5b4c" stroke-width="3" stroke-linecap="round"/>
      <path d="M-11 -52 Q0 -46 11 -52 L11 -47 Q0 -41 -11 -47 Z" fill="#e5533d"/>
      <circle cx="0" cy="-40" r="2" fill="#333"/><circle cx="0" cy="-32" r="2" fill="#333"/>
    </g>`;
    const rink = `<g>
      <ellipse cx="2020" cy="562" rx="160" ry="34" fill="#dff0fa" stroke="#fff" stroke-width="8"/>
      <ellipse cx="2020" cy="562" rx="120" ry="24" fill="none" stroke="#c9e2f0" stroke-width="3"/>
      <g transform="translate(1950 556)">
        <path d="M-8 -48 Q0 -55 8 -48" stroke="#ffd166" stroke-width="4" fill="none"/>
        <circle cx="0" cy="-44" r="8" fill="#ffd9b8"/>
        <path d="M-9 -30 Q0 -38 9 -30 L7 -12 L-7 -12 Z" fill="#4361ee"/>
        <path d="M-4 -12 L-7 0 M4 -12 L8 0" stroke="#2b2d42" stroke-width="4" stroke-linecap="round"/>
        <path d="M-12 0 L4 0 M-2 0 L12 0" stroke="#8a8a99" stroke-width="2.5"/>
        <path d="M-9 -28 L-17 -34 M9 -28 L17 -22" stroke="#ffd9b8" stroke-width="4" stroke-linecap="round"/>
      </g>
      <g transform="translate(2090 560) scale(-1 1)">
        <path d="M-8 -48 Q0 -55 8 -48" stroke="#ef476f" stroke-width="4" fill="none"/>
        <circle cx="0" cy="-44" r="8" fill="#f2c39b"/>
        <path d="M-9 -30 Q0 -38 9 -30 L7 -12 L-7 -12 Z" fill="#e5533d"/>
        <path d="M-4 -12 L-8 0 M4 -12 L7 0" stroke="#2b2d42" stroke-width="4" stroke-linecap="round"/>
        <path d="M-12 0 L3 M-2 0 L12 0" stroke="#8a8a99" stroke-width="2.5"/>
        <path d="M-9 -28 L-18 -22 M9 -28 L16 -36" stroke="#f2c39b" stroke-width="4" stroke-linecap="round"/>
      </g>
      <text x="2020" y="512" text-anchor="middle" font-size="14" font-weight="bold" fill="#5b8db8">❄ PUBLIC SQUARE RINK ❄</text>
    </g>`;
    const qst = GameAPI.state;
    const kingStage = qst.qIdx > 2 || qst.qSnow >= 3 ? 3 : qst.qSnow;
    let snowKing = "";
    if (kingStage >= 1) snowKing += `<ellipse cx="790" cy="540" rx="26" ry="20" fill="#fff"/>`;
    if (kingStage >= 2) snowKing += `<circle cx="790" cy="506" r="14" fill="#fff"/>
      <path d="M768 512 L750 500 M812 512 L830 498" stroke="#8d5b4c" stroke-width="3" stroke-linecap="round"/>`;
    if (kingStage >= 3) snowKing += `<circle cx="785" cy="502" r="1.8" fill="#333"/><circle cx="795" cy="502" r="1.8" fill="#333"/>
      <path d="M790 508 l8 3 l-8 3 Z" fill="#e8a13c"/>
      <path d="M776 490 L781 478 L786 488 L790 474 L794 488 L799 478 L804 490 Q790 484 776 490 Z" fill="#ffd166"/>
      <path d="M778 516 Q790 524 802 516 L802 522 Q790 530 778 522 Z" fill="#e5533d"/>`;
    return `
    <rect width="${W}" height="640" fill="#dfeaf7" opacity=".28"/>
    <path d="${drift} L${W} 600 L0 600 Z" fill="#fff" opacity=".92"/>
    ${roofs}${houseSnow}${gazeboSnow}${carnegieSnow}${treeSnow}${stallSnow}
    ${lake}${snowman}${snowKing}${rink}`;
  }

  function snowfall() {
    let f = "";
    for (let i = 0; i < 70; i++) {
      const x = (i * 173 + 40) % W;
      const dur = 5 + (i % 7);
      const delay = -(((i * 137) % 100) / 10);
      f += `<circle class="flake" cx="${x}" cy="${(i * 97) % 600}" r="${1.6 + (i % 3)}" fill="#fff" opacity=".85" style="animation-duration:${dur}s;animation-delay:${delay}s"/>`;
    }
    return f;
  }

  /* ---------------- rainy-day weather ---------------- */
  function buildRainLayer() {
    let drops = "";
    for (let i = 0; i < 80; i++) {
      const x = (i * 197 + 30) % W;
      const y = (i * 89) % 540;
      const dur = (0.9 + (i % 5) * 0.12).toFixed(2);
      const delay = (-(((i * 53) % 10) / 10)).toFixed(1);
      drops += `<line class="drop" x1="${x}" y1="${y}" x2="${x - 6}" y2="${y + 22}" stroke="#a8c8e8" stroke-width="2.5" stroke-linecap="round" opacity=".55" style="animation-duration:${dur}s;animation-delay:${delay}s"/>`;
    }
    const puddleSpots = [[150, 574], [480, 578], [750, 572], [1000, 576], [1300, 572], [1750, 576], [2000, 570], [2400, 574], [2900, 572], [3200, 576], [3700, 574], [4200, 570]];
    const puddles = puddleSpots.map(([px, py], i) =>
      `<ellipse cx="${px}" cy="${py}" rx="36" ry="7" fill="#9fc5e8" opacity=".5"/>` +
      `<circle class="ripple" cx="${px + (i % 3) - 1}" cy="${py}" r="10" fill="none" stroke="#cfe3f5" stroke-width="2" style="animation-delay:${(i * 0.3).toFixed(1)}s"/>`).join("");
    const flash = `<rect class="flash" width="${W}" height="640" fill="#eaf2ff" opacity="0"/>`;
    return `<rect width="${W}" height="640" fill="#5a7aa8" opacity=".14"/>${drops}${puddles}${flash}`;
  }

  function umbrellaSvg(on) {
    return `<g id="player-umb" style="display:${on ? "" : "none"}">
      <rect x="208" y="-14" width="4" height="14" rx="2" fill="#7a5c48"/>
      <path d="M118 66 Q210 -18 302 66 Q279 52 256 66 Q233 52 210 66 Q187 52 164 66 Q141 52 118 66 Z" fill="#e5533d"/>
      <path d="M210 -14 L210 66 M164 66 Q187 52 210 66 M256 66 Q233 52 210 66" stroke="rgba(0,0,0,.15)" stroke-width="2.5" fill="none"/>
      <rect x="207" y="66" width="6" height="230" rx="3" fill="#7a5c48"/>
    </g>`;
  }

  function dogSvg(tag = "dog") {
    const collar = GameAPI.state.tricks && GameAPI.state.tricks.length >= 4
      ? `<path d="M14 -47 Q23 -38 32 -46" stroke="#e0455a" stroke-width="5.5" fill="none" stroke-linecap="round"/><circle cx="23" cy="-39" r="3.2" fill="#ffd23e"/>`
      : "";
    const bandana = GameAPI.state.unlocked && GameAPI.state.unlocked.includes("dogBandana")
      ? `<path d="M10 -53 L34 -46 L13 -35 Z" fill="#ef476f"/><circle cx="19" cy="-46" r="2.2" fill="#fff" opacity=".9"/>`
      : "";
    const hat = GameAPI.state.unlocked && GameAPI.state.unlocked.includes("dogHat")
      ? `<g transform="translate(36 -84)"><rect x="-11" y="-16" width="22" height="16" rx="3" fill="#2b2d42"/><rect x="-16" y="0" width="32" height="5" rx="2.5" fill="#2b2d42"/><rect x="-11" y="-4" width="22" height="4" fill="#e0455a"/></g>`
      : "";
    const boots = GameAPI.state.unlocked && GameAPI.state.unlocked.includes("dogBoots")
      ? `<g fill="#4cc9f0"><rect x="-27.5" y="-10" width="12" height="10" rx="3"/><rect x="-11.5" y="-10" width="12" height="10" rx="3"/><rect x="6.5" y="-10" width="12" height="10" rx="3"/><rect x="20.5" y="-10" width="12" height="10" rx="3"/></g>`
      : "";
    const sweater = GameAPI.state.unlocked && GameAPI.state.unlocked.includes("dogSweater")
      ? `<path d="M-30 -44 Q0 -60 30 -44 L30 -30 Q0 -16 -30 -30 Z" fill="#06d6a0"/><path d="M-30 -37 Q0 -50 30 -37" stroke="#fff" stroke-width="3" fill="none" opacity=".85"/>`
      : "";
    return `<g id="${tag}-inner">
      <path id="${tag}-tail" d="M-30 -46 q-18 -8 -16 -28" stroke="#d9a066" stroke-width="9" fill="none" stroke-linecap="round"/>
      <rect x="-26" y="-24" width="9" height="24" rx="4" fill="#c89b6c"/>
      <rect x="-10" y="-24" width="9" height="24" rx="4" fill="#c89b6c"/>
      <rect x="8" y="-24" width="9" height="24" rx="4" fill="#c89b6c"/>
      <rect x="22" y="-24" width="9" height="24" rx="4" fill="#c89b6c"/>
      <ellipse cx="0" cy="-38" rx="36" ry="21" fill="#d9a066"/>
      <circle cx="34" cy="-62" r="19" fill="#d9a066"/>
      <path d="M22 -74 q-6 -16 8 -18 q8 8 4 18 Z" fill="#b07f4f"/>
      <ellipse cx="48" cy="-56" rx="9" ry="6.5" fill="#f3e3c3"/>
      <circle cx="54" cy="-58" r="3.2" fill="#33303e"/>
      <circle cx="38" cy="-66" r="2.8" fill="#33303e"/>
      <path d="M28 -48 q6 6 12 0" stroke="#8a5a34" stroke-width="2.5" fill="none"/>
      ${boots}
      ${sweater}
      ${bandana}
      ${hat}
      ${collar}
    </g>`;
  }

  /* ---------------- player & loop ---------------- */
  function npcState(seed) {
    const p = (n) => seed * 7919 % n;
    return {
      skin: p(SKINS.length), hairStyle: 1 + p(HAIR_STYLES.length - 1), hairColor: p(HAIR_COLORS.length),
      eyes: p(4), brows: p(3), mouth: p(4), blush: seed % 2 === 0,
      top: TOPS[p(TOPS.length)].id, topColor: p(OUTFIT_COLORS.length),
      bottom: BOTTOMS[1 + p(BOTTOMS.length - 1)].id, bottomColor: p(OUTFIT_COLORS.length),
      shoes: SHOES[p(SHOES.length)].id, shoeColor: p(OUTFIT_COLORS.length),
      extra: "none", bg: 0,
    };
  }

  function buildScene() {
    const svg = $("#world-svg");
    let npcs = "";
    NPCS.forEach((n, i) => {
      const s = SCALE * 0.92;
      const tx = n.x - s * 210, ty = FEET - s * 590;
      npcs += `<g class="npc" data-i="${i}" transform="translate(${tx} ${ty}) scale(${s} ${s})"><g class="npc-in" style="animation-delay:${-(i * 0.7)}s">${buildCharacter(n.state || npcState(i + 3))}</g>
        <g transform="translate(210 ${-30})"><circle r="16" fill="#fff" stroke="#e0b7cf" stroke-width="3"/><text y="6" text-anchor="middle" font-size="16">${n.emoji}</text></g></g>`;
    });
    const st = GameAPI.state;
    svg.innerHTML = buildWorld() + npcs + questMarkers() +
      `<g id="winter-laye