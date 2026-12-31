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

  /* ================= the realistic street =================
     The buildings, ground, trees and street furniture are pictures in art/.
     They are baked from a 3D model by scripts/street/street.py, in four moods:
     day, night, winter and winternight. The game draws everything that moves or
     changes on top: people, traffic, sky, weather, quest props and showtimes. */
  const TILE_W = 1040, TILE_N = 29, SKYLINE_W = 1430, CLOUD_W = 2400, SCREEN_W = 2200;

  // Keep each baked scene on the same revision as the world script.
  const ART_QUERY = document.currentScript ? new URL(document.currentScript.src).search : "";
  const streetTile = (mood, i) => `art/${mood}-${i}.webp${ART_QUERY}`;

  function streetMood() {
    const st = GameAPI.state;
    return ((st.winter ? "winter" : "") + (st.night ? "night" : "")) || "day";
  }

  /* an empty strip of picture cells covering street x from x0 to x1 */
  function artStrip(x0 = 0, x1 = W) {
    const a = Math.floor(x0 / TILE_W), b = Math.min(TILE_N - 1, Math.floor((x1 - 1) / TILE_W));
    let cells = "";
    for (let i = a; i <= b; i++) cells += `<g class="art-cell" data-i="${i}"></g>`;
    return `<g class="art-strip" transform="translate(${-x0} 0)">${cells}</g>`;
  }

  /* load only the pictures near the camera, fade between moods, and let go of far ones */
  function syncArt(strip, from, to) {
    if (!strip) return;
    const mood = streetMood();
    const a = Math.floor((from - 600) / TILE_W), b = Math.floor((to + 600) / TILE_W), key = `${mood} ${a} ${b}`;
    if (strip.__key === key) return;
    strip.__key = key;
    for (const cell of strip.children) {
      const i = +cell.dataset.i;
      if (i < a - 1 || i > b + 1) { cell.textContent = ""; cell.__mood = null; continue; }
      if (i < a || i > b || cell.__mood === mood) continue;
      cell.__mood = mood;
      const img = document.createElementNS("http://www.w3.org/2000/svg", "image");
      img.setAttribute("x", i * TILE_W); img.setAttribute("y", 0);
      /* half a pixel of overlap hides the seam between pictures */
      img.setAttribute("width", TILE_W + 0.6); img.setAttribute("height", 640);
      img.setAttribute("preserveAspectRatio", "none");
      /* Grade each loaded image separately. Never filter the 30,160 px strip. */
      img.setAttribute("filter", GameAPI.state.night ? "url(#streetBloom)" : "url(#sunlit)");
      img.addEventListener("load", () => {
        if (cell.__mood !== mood) { img.remove(); return; }
        img.classList.add("on");
        setTimeout(() => { if (cell.__mood === mood) while (cell.firstChild && cell.firstChild !== img) cell.firstChild.remove(); }, 1000);
      });
      /* a missing picture falls back to the daytime street */
      img.addEventListener("error", () => { if (img.getAttribute("href") !== streetTile("day", i)) img.setAttribute("href", streetTile("day", i)); });
      img.setAttribute("href", streetTile(mood, i));
      cell.appendChild(img);
    }
  }

  /* pictures that come in a day and a night version; the skyline has a winter one too */
  function spriteHref(name) {
    const st = GameAPI.state;
    return `art/${name}-${st.night ? "night" : st.winter && name === "skyline" ? "winter" : "day"}.webp${ART_QUERY}`;
  }
  function sprite(name, x, y, w, h) {
    return `<image data-sprite="${name}" href="${spriteHref(name)}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  }
  function syncSprites() {
    document.querySelectorAll("#world-svg [data-sprite], #inside-svg [data-sprite]").forEach((el) => {
      const href = spriteHref(el.dataset.sprite);
      if (el.getAttribute("href") !== href) el.setAttribute("href", href);
    });
  }

  /* ---------------- people ----------------
     Each figure is drawn once with soft light from the upper left, then kept as a
     picture, so shading costs nothing while the town is moving. */
  const litCache = {}, figs = [];
  function lit(markup, vb) { /* any drawing that should take part in the street's light; vb = its box */
    let i = figs.findIndex((f) => f.markup === markup);
    if (i < 0) i = figs.push({ markup, vb }) - 1;
    // Keep cache keys stable across room visits, but scope live SVG paint ids
    // to one instance while its cached picture is being decoded.
    const drawing = markup.includes("avatar-paint-") ? markup.replaceAll("avatar-paint-", avatarPrefix()) : markup;
    return `<g class="fig" data-fig="${i}">${drawing}</g>`;
  }
  function figure(state, pose = "stand") {
    if (illustrated()) return PlayArt.doll(state, pose).replace('class="char"', 'class="doll"');
    return lit(buildCharacter(state, pose, true, "avatar-paint-").replace('class="char"', ""), [0, 0, 420, 640]);
  }
  function litPicture(i, night, done) {
    const key = i + (night ? "n" : "d"), { markup, vb: [x, y, w, h] } = figs[i];
    if (litCache[key]) { done(litCache[key]); return; }
    const k = 640 / h, box = `x="${x}" y="${y}" width="${w}" height="${h}"`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w * k}" height="640" viewBox="${x} ${y} ${w} ${h}"><defs>
      <filter id="f" filterUnits="userSpaceOnUse" ${box} color-interpolation-filters="sRGB">
        <feGaussianBlur in="SourceAlpha" stdDeviation="${6 / k}" result="round"/>
        <feDiffuseLighting in="round" surfaceScale="${5 / k}" diffuseConstant="1.2" lighting-color="#fff3e2" result="light"><feDistantLight azimuth="222" elevation="54"/></feDiffuseLighting>
        <feColorMatrix in="SourceGraphic" type="saturate" values=".86" result="soft"/>
        <feComposite in="soft" in2="light" operator="arithmetic" k1=".74" k2=".32" result="shaded"/>
        <feComposite in="shaded" in2="SourceAlpha" operator="in"/>
      </filter></defs><g filter="url(#f)">${markup}</g></svg>`;
    const img = new Image();
    img.onload = () => {
      try {
        const c = document.createElement("canvas"); c.width = Math.round(w * k); c.height = 640;
        const g = c.getContext("2d");
        g.drawImage(img, 0, 0, c.width, 640);
        if (night) { /* moonlight shade, then a little lamplight from above */
          g.globalCompositeOperation = "multiply";
          g.fillStyle = "#7f86ad"; g.fillRect(0, 0, c.width, 640);
          g.globalCompositeOperation = "destination-in";
          g.drawImage(img, 0, 0, c.width, 640);
          const glow = g.createLinearGradient(c.width * 0.3, 60, c.width * 0.75, 620);
          glow.addColorStop(0, "rgba(255,190,110,.2)"); glow.addColorStop(0.55, "rgba(255,190,110,0)");
          g.globalCompositeOperation = "source-atop";
          g.fillStyle = glow; g.fillRect(0, 0, c.width, 640);
        }
        litCache[key] = c.toDataURL("image/png");
        done(litCache[key]);
      } catch (e) { /* the plain drawing stays */ }
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  function lightFigures() {
    const outdoors = !inside || inside.id === "kingNorth";
    document.querySelectorAll("#world-svg .fig, #inside-svg .fig").forEach((el) => {
      const night = !!GameAPI.state.night && (outdoors || !el.closest("#inside-svg"));
      const [x, y, w, h] = figs[+el.dataset.fig].vb;
      el.dataset.night = night;
      litPicture(+el.dataset.fig, night, (url) => {
        if (el.dataset.night === String(night)) el.innerHTML = `<image href="${url}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
      });
    });
  }
  /* The shadow stretches up the sidewalk away from the key light. The dark
     contact under each shoe stays put even when the figure turns. */
  const FIG_SHADOW = `<g fill="url(#figShadow)">
    <g class="fig-shadow" transform="translate(210 590) rotate(-14)">
      <ellipse cx="142" rx="178" ry="20"/><ellipse cx="52" rx="114" ry="12"/>
    </g>
    <ellipse cx="210" cy="590" rx="85" ry="15"/>
    <ellipse cx="183" cy="589" rx="34" ry="8"/><ellipse cx="237" cy="589" rx="34" ry="8"/>
  </g>`;

  /* ---------------- sky ---------------- */
  function skySvg() {
    const stops = {
      day: illustrated() ? ["#75cdff", "#acdefc", "#ffeddb"] : ["#3473ac", "#a2ccec", "#f5f1e6"], golden: ["#547499", "#ffba74", "#fff0c9"], dawn: ["#596eab", "#ffb7b1", "#fff0d7"],
      winter: ["#6c92b2", "#ccdce6", "#f4f5f6"], grey: ["#657384", "#bac6cb", "#dfe3e0"], night: ["#060916", "#182442", "#554857"],
    };
    let stars = "";
    for (let i = 0; i < 110; i++) {
      const x = (i * 379 + 130) % SCREEN_W, y = 6 + (i * i * 31 + i * 173) % 300;
      /* round 286: every fourth star twinkles on its own clock */
      const tw = i % 4 === 0 ? ` class="tw" style="animation-delay:-${((i * 13) % 36) / 10}s"` : "";
      stars += `<circle${tw} cx="${x}" cy="${y}" r="${(0.4 + (i * 7 % 10) / 14).toFixed(2)}" opacity="${(0.2 + (i * 13 % 10) / 16).toFixed(2)}"/>`;
    }
    return `
    <defs>
      ${Object.keys(stops).map((k) => `<linearGradient id="sky-${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${stops[k][0]}"/><stop offset=".45" stop-color="${stops[k][1]}"/><stop offset=".84" stop-color="${stops[k][2]}"/></linearGradient>`).join("")}
      <filter id="storybook-light" color-interpolation-filters="sRGB">
        <feColorMatrix type="saturate" values="1.34"/>
        <feComponentTransfer result="colour">
          <feFuncR type="table" tableValues=".22 .31 .52 .69 .81 .94 1"/>
          <feFuncG type="table" tableValues=".16 .29 .47 .66 .8 .94 1"/>
          <feFuncB type="table" tableValues=".29 .37 .54 .68 .8 .92 .99"/>
        </feComponentTransfer>
        <feComponentTransfer>
          <feFuncR type="discrete" tableValues=".06 .17 .28 .39 .5 .61 .72 .83 .94 1"/>
          <feFuncG type="discrete" tableValues=".06 .17 .28 .39 .5 .61 .72 .83 .94 1"/>
          <feFuncB type="discrete" tableValues=".06 .17 .28 .39 .5 .61 .72 .83 .94 1"/>
        </feComponentTransfer>
        <feComposite in2="colour" operator="arithmetic" k2=".36" k3=".64"/>
      </filter>
      <filter id="sunlit" color-interpolation-filters="sRGB">
        <!-- Scatter only bright sunlit surfaces, retaining detail in the shadows. -->
        <feColorMatrix values="0 0 0 0 1  0 0 0 0 .88  0 0 0 0 .63  .44 1.4 .16 0 -1.55"/>
        <feGaussianBlur stdDeviation="8" result="halation"/>
        <feColorMatrix in="SourceGraphic" type="saturate" values=".84"/>
        <feComponentTransfer>
          <feFuncR type="table" tableValues=".016 .168 .46 .82 1"/>
          <feFuncG type="table" tableValues=".028 .195 .47 .79 .99"/>
          <feFuncB type="table" tableValues=".046 .226 .46 .73 .95"/>
        </feComponentTransfer>
        <feBlend in2="halation" mode="screen"/>
      </filter>
      <filter id="streetBloom" color-interpolation-filters="sRGB">
        <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  .75 1 .25 -1.17 0"/>
        <feGaussianBlur stdDeviation="9"/>
        <feBlend in2="SourceGraphic" mode="screen"/>
      </filter>
      <radialGradient id="figShadow"><stop offset="0" stop-color="#090e1c" stop-opacity=".58"/><stop offset=".58" stop-color="#090e1c" stop-opacity=".36"/><stop offset="1" stop-color="#090e1c" stop-opacity="0"/></radialGradient>
      <radialGradient id="lampglow"><stop offset="0" stop-color="#fff7e2" stop-opacity=".9"/><stop offset=".24" stop-color="#ffdf9c" stop-opacity=".24"/><stop offset="1" stop-color="#ffca7e" stop-opacity="0"/></radialGradient>
      <radialGradient id="taillight"><stop offset="0" stop-color="#ff673d" stop-opacity=".72"/><stop offset="1" stop-color="#fa231b" stop-opacity="0"/></radialGradient>
      <radialGradient id="moonglow"><stop offset="0" stop-color="#e9eeff" stop-opacity=".75"/><stop offset=".23" stop-color="#d5deff" stop-opacity=".16"/><stop offset="1" stop-color="#939fdd" stop-opacity="0"/></radialGradient>
      <radialGradient id="moonface" cx=".4" cy=".38"><stop offset="0" stop-color="#fffdf2"/><stop offset="1" stop-color="#d5d3c6"/></radialGradient>
      <radialGradient id="snowball" cx=".36" cy=".3"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e3eaf3"/><stop offset="1" stop-color="#9fb0c8"/></radialGradient>
      <radialGradient id="balloonShine" cx=".34" cy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".3" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient>
      <radialGradient id="puddle"><stop offset="0" stop-color="#d3dfe8" stop-opacity=".45"/><stop offset=".8" stop-color="#9eafbe" stop-opacity=".32"/><stop offset="1" stop-color="#8ea3b4" stop-opacity="0"/></radialGradient>
      <radialGradient id="vapor"><stop offset="0" stop-color="#f3f7ff" stop-opacity=".85"/><stop offset="1" stop-color="#f3f7ff" stop-opacity="0"/></radialGradient>
      <!-- round 291: damp-asphalt glow — a gradient strip, never a cloned street-art subtree -->
      <linearGradient id="asphaltSheen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffd9a0" stop-opacity=".16"/>
        <stop offset="1" stop-color="#ffca7e" stop-opacity=".02"/>
      </linearGradient>
    </defs>
    <g id="sky" class="camlock">
      ${Object.keys(stops).map((k) => `<rect class="sky-${k}" width="${SCREEN_W}" height="640" fill="url(#sky-${k})"/>`).join("")}
      <g id="night-layer" class="${GameAPI.state.night ? "" : "off"}">
        <g fill="#fff">${stars}</g>
        <g transform="translate(835 70)"><circle r="148" fill="url(#moonglow)"/><circle r="14" fill="url(#moonface)"/>
          <path fill="#9c9f98" opacity=".3" d="M-11 -6q5 -6 9 -3l3 5 -6 2 -1 4 -5 -2Z M4 -9q5 3 5 6l-4 3 -2 -3Z M0 3l7 -2 2 4 -7 4 -4 -2Z"/>
        </g>
        <g id="shoot"><path d="M1160 54 L1040 104" stroke="#fff" stroke-width="1.6" opacity=".7" stroke-linecap="round"/></g>
      </g>
      <g id="cloud-bank"><image href="art/clouds.webp" width="${CLOUD_W}" height="400"/><image href="art/clouds.webp" x="${CLOUD_W}" width="${CLOUD_W}" height="400"/></g>
      <!-- round 288: a high, thin deck drifts the other way — the sky gets depth -->
      <g id="cloud-high" opacity=".45"><image href="art/clouds.webp" width="1320" height="220"/><image href="art/clouds.webp" x="1320" width="1320" height="220"/></g>
      <g class="birds" stroke="#2e3a48" stroke-width="1.5" fill="none" opacity=".55" stroke-linecap="round">
        <path d="M620 118 q5 -6 10 0 q5 -6 10 0"/><path d="M655 131 q4 -5 8 0 q4 -5 8 0"/><path d="M588 137 q4 -5 8 0 q4 -5 8 0"/><path d="M676 112 q3 -4 6 0 q3 -4 6 0"/>
      </g>
    </g>
    <g id="par-mid">${[0, 1, 2].map((i) => sprite("skyline", i * SKYLINE_W, 158, SKYLINE_W + 0.6, 319)).join("")}</g>`;
  }
  function syncSky() {
    const st = GameAPI.state, sky = document.querySelector("#sky");
    if (!sky) return;
    const m = st.skyMode || "day";
    const phase = st.night ? "night" : st.rain ? "grey" : m !== "day" ? m : st.winter ? "winter" : "day";
    sky.setAttribute("class", "camlock " + phase);
    $("#sky-tint").setAttribute("class", phase);
    $("#key-light").setAttribute("fill", `url(#light-${phase})`);
    $("#night-layer").setAttribute("opacity", st.rain ? ".08" : st.winter ? ".58" : "1");
    /* round 290: rain sheen toggles its own layer — the night sheen rides .is-night */
    const rs = document.querySelector("#wet-street .rain-sheen");
    if (rs) rs.style.display = st.rain ? "" : "none";
  }

  /* Light scattered toward the camera, strongest to the upper left. Use
     cooler skylight for the foreground shadows during dawn and dusk. */
  function daylight() {
    const light = {
      day: ["#ffe4ac", .32, 0], golden: ["#ffce82", .55, .27], dawn: ["#ffded6", .49, .24],
      winter: ["#fffbef", .34, .08], grey: ["#d5e4ef", .21, .35], night: ["#617eb5", .09, .02],
    };
    return `<g id="sky-tint" pointer-events="none"><defs>
      ${Object.entries(light).map(([name, [color, alpha, y]]) => `<radialGradient id="light-${name}" cx=".09" cy="${y}" r=".85" gradientTransform="scale(.52 1)">
        <stop stop-color="${color}" stop-opacity="${alpha}"/><stop offset=".45" stop-color="${color}" stop-opacity="${alpha * .4}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/>
      </radialGradient>`).join("")}
      <linearGradient id="goldGrad" x2="0" y2="1"><stop stop-color="#fff4e2"/><stop offset=".6" stop-color="#ffd196"/><stop offset="1" stop-color="#c3a1ac"/></linearGradient>
      <linearGradient id="dawnGrad" x2="0" y2="1"><stop stop-color="#e3def8"/><stop offset=".6" stop-color="#ffdbd0"/><stop offset="1" stop-color="#9e9ac3"/></linearGradient>
      <!-- round 286/291: golden-hour god rays, filter-free — layered strokes fake the softness for free -->
      <linearGradient id="rayGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffe9bd" stop-opacity=".5"/>
        <stop offset=".7" stop-color="#ffd9a0" stop-opacity=".12"/>
        <stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/>
      </linearGradient>
    </defs><g class="camlock">
      <rect class="tint-gold" width="${SCREEN_W}" height="640" fill="url(#goldGrad)"/>
      <rect class="tint-dawn" width="${SCREEN_W}" height="640" fill="url(#dawnGrad)"/>
      <g class="rays" fill="none" stroke="url(#rayGrad)" stroke-linecap="round">
        <path d="M180 -20 L470 640" stroke-width="150" opacity=".26"/>
        <path d="M180 -20 L470 640" stroke-width="56" opacity=".3"/>
        <path d="M370 -20 L760 640" stroke-width="92" opacity=".22"/>
        <path d="M370 -20 L760 640" stroke-width="38" opacity=".26"/>
        <path d="M600 -20 L1050 640" stroke-width="130" opacity=".2"/>
        <path d="M600 -20 L1050 640" stroke-width="48" opacity=".24"/>
        <path d="M850 -20 L1220 640" stroke-width="70" opacity=".18"/>
      </g>
      <rect id="key-light" width="${SCREEN_W}" height="640"/>
    </g></g>`;
  }

  /* ---------------- things that move or change, drawn over the pictures ---------------- */
  /* falling water: white dashes sliding down a line */
  function fallingWater(x0, x1, y0, y1, n, w = 1.6) {
    let s = "";
    for (let i = 0; i < n; i++) {
      const x = x0 + (x1 - x0) * (i + 0.5) / n;
      s += `<path class="waterfall" d="M${x.toFixed(1)} ${y0} V${y1}" stroke-width="${w}" stroke-dasharray="${6 + i % 4 * 3} ${9 + i % 5 * 4}" style="animation-duration:${(0.55 + (i % 4) * 0.12).toFixed(2)}s;animation-delay:-${(i * 0.17 % 1).toFixed(2)}s"/>`;
    }
    return `<g class="summer-only" stroke="#f3fbff" stroke-linecap="round" fill="none" opacity=".55">${s}</g>`;
  }

  function balloons(x, y) {
    return `<g class="prop-sway">${[[-30, -150, "#c22f3a"], [-6, -172, "#d99a22"], [20, -154, "#2f7fae"], [40, -178, "#3f8a55"], [-46, -186, "#7a4d9c"]].map(([dx, dy, c]) => `
      <path d="M${x} ${y} Q${x + dx * 0.4} ${y + dy * 0.5} ${x + dx} ${y + dy + 18}" stroke="#e9e5dc" stroke-width=".9" fill="none" opacity=".8"/>
      <ellipse cx="${x + dx}" cy="${y + dy}" rx="14" ry="17.5" fill="${c}"/><ellipse cx="${x + dx}" cy="${y + dy}" rx="14" ry="17.5" fill="url(#balloonShine)"/>
      <path d="M${x + dx - 2.4} ${y + dy + 20} h4.8 l-2.4 -3.4 Z" fill="${c}"/>`).join("")}</g>`;
  }

  const MARLOWE_LOOK = { skin: 1, hairStyle: 7, hairColor: 9, eyes: 1, brows: 1, mouth: 1, blush: false, top: "sweater", topColor: 11, bottom: "jeans", bottomColor: 10, shoes: "boots", shoeColor: 10, extra: "roundGlasses", bg: 0 };
  const BALLOON_LOOK = { skin: 3, hairStyle: 0, hairColor: 0, eyes: 0, brows: 0, mouth: 0, blush: true, top: "flannel", topColor: 11, bottom: "jeans", bottomColor: 8, shoes: "sneakers", shoeColor: 9, extra: "cap", bg: 0 };
  const SKATER_LOOKS = [
    { skin: 2, hairStyle: 1, hairColor: 1, eyes: 0, brows: 0, mouth: 0, blush: true, top: "sweater", topColor: 1, bottom: "jeans", bottomColor: 8, shoes: "boots", shoeColor: 9, extra: "beanie", bg: 0 },
    { skin: 4, hairStyle: 0, hairColor: 0, eyes: 0, brows: 0, mouth: 0, blush: false, top: "jacket", topColor: 5, bottom: "jeans", bottomColor: 10, shoes: "boots", shoeColor: 9, extra: "scarf", bg: 0 },
  ];
  /* a person standing with their feet at (x, y) */
  function standing(look, x, y, pose = "stand", k = SCALE * 0.92) {
    return `<g transform="translate(${(x - k * 210).toFixed(1)} ${(y - k * 590).toFixed(1)}) scale(${k})">${FIG_SHADOW}${figure(look, pose)}</g>`;
  }

  function lifeLayer() {
    const st = GameAPI.state, done = st.projects || {};
    const lake = Array.from({ length: 16 }, (_, i) => `<ellipse class="glint" cx="${26520 + (i * 137) % 560}" cy="${486 + (i * 53) % 34}" rx="${4 + i % 4 * 2}" ry=".9" style="animation-delay:-${(i * 0.41 % 3.4).toFixed(2)}s"/>`).join("");
    const fireflies = Array.from({ length: 14 }, (_, i) => `<circle class="firefly" cx="${24860 + (i * 733) % 4900}" cy="${430 + (i * 61) % 100}" r="1.7" fill="#fff0a8" style="animation-delay:${(-(i * 0.7)).toFixed(1)}s"/>`).join("");
    return `<g id="life">
      <g>${princessMarquee()}</g>
      ${fallingWater(15148, 15312, 430, 524, 26)}
      ${fallingWater(26223, 26241, 470, 552, 5, 2)}${fallingWater(26269, 26287, 482, 552, 5, 2)}
      <g class="summer-only" fill="#fff" opacity=".7">${lake}</g>
      <g class="smoke" fill="url(#vapor)" transform="translate(2066 119) skewX(18)"><ellipse class="smoke-p" rx="17" ry="25"/><ellipse class="smoke-p s2" cx="3" rx="12" ry="20"/><ellipse class="smoke-p s3" cx="-3" rx="22" ry="25"/></g>
      ${done.lights >= 40 ? sprite("proj-lights", 5510, 292, 760, 120) : ""}
      ${done.trees >= 80 ? sprite("proj-trees", 12080, 246, 460, 320) : ""}
      ${done.bandstand >= 150 ? sprite("proj-bandstand", 16900, 300, 240, 270) : ""}
      ${done.fridge >= 60 ? sprite("proj-fridge", 16340, 400, 160, 170) : ""}
      ${done.mural >= 100 ? projMuralPanel() : ""}
      ${PIGEONS.map((p) => `<g id="${p.el}" class="pigeon${st.done[p.key] ? " gone" : ""}">${[-26, 0, 30].map((d, i) => sprite("pigeon", p.x + d - 20, 516 + i * 4, 40, 40)).join("")}</g>`).join("")}
      ${standing(MARLOWE_LOOK, 15050, 562)}
      ${balloons(29325, 452)}${standing(BALLOON_LOOK, 29300, 560, "wave")}
      <g class="night-only">
        ${fireflies}
        <g transform="translate(27337 232)"><path d="M-8 12 q-3 -16 0 -21 l3 3 q5 -2 10 0 l3 -3 q3 5 0 21 Z" fill="#4b3a2c"/><circle cx="-3.4" cy="-3" r="2.5" fill="#ffd36a"/><circle cx="3.4" cy="-3" r="2.5" fill="#ffd36a"/><circle cx="-3.4" cy="-3" r="1.1" fill="#17110b"/><circle cx="3.4" cy="-3" r="1.1" fill="#17110b"/></g>
        ${[[15631, 392, "♪"], [15677, 372, "♫"], [15655, 346, "♪"]].map(([x, y, n], i) => `<text class="steam-p${i % 2 ? " s2" : ""}" x="${x}" y="${y}" font-size="15" fill="#ffdf9a">${n}</text>`).join("")}
      </g>
    </g>`;
  }

  /* the fifth project adds a painted panel beside the mural wall */
  function projMuralPanel() {
    return `<g transform="translate(29773 556)">
      <ellipse cx="10" cy="0" rx="42" ry="5" fill="url(#figShadow)"/>
      <rect x="-31" y="-112" width="4" height="112" fill="#4a4d50"/><rect x="27" y="-112" width="4" height="112" fill="#4a4d50"/>
      <rect x="-34" y="-114" width="68" height="84" fill="#d9d0bd"/><rect x="-30" y="-110" width="60" height="76" fill="#7fb2cf"/>
      <circle cx="13" cy="-92" r="8" fill="#f0c25a"/><path d="M-30 -66 l16 -18 l12 13 l10 -11 l22 20 v28 h-60 Z" fill="#4c8a63"/>
      <path d="M-30 -48 q14 -9 30 -1 t30 -2 v17 h-60 Z" fill="#3a78a0"/>
      <rect x="-34" y="-114" width="68" height="84" fill="none" stroke="#6b6458" stroke-width="2"/>
      <rect class="night-only" x="-34" y="-114" width="68" height="84" fill="#0b1030" opacity=".5"/>
    </g>`;
  }

  /* round 285: the graphics pass — atmospheric haze on the skyline, photographic vignette on top.
     Both ride the camlock so they sit with the camera, and the haze dims itself at night. */
  function hazeBand() {
    return `<g class="haze-band camlock" pointer-events="none">
      <defs><linearGradient id="hazeGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#cfdce8" stop-opacity="0"/>
        <stop offset=".55" stop-color="#cfdce8" stop-opacity=".17"/>
        <stop offset="1" stop-color="#dfe8ef" stop-opacity=".02"/>
      </linearGradient></defs>
      <rect y="316" width="${SCREEN_W}" height="244" fill="url(#hazeGrad)"/>
    </g>`;
  }
  function vignette() {
    return `<g class="grade-vignette camlock" pointer-events="none">
      <defs><radialGradient id="vignetteGrad" cx=".5" cy=".42" r=".78">
        <stop offset="0" stop-color="#0a0e19" stop-opacity="0"/>
        <stop offset=".62" stop-color="#0a0e19" stop-opacity="0"/>
        <stop offset="1" stop-color="#0a0e19" stop-opacity=".26"/>
      </radialGradient></defs>
      <rect width="${SCREEN_W}" height="640" fill="url(#vignetteGrad)"/>
    </g>`;
  }

  function buildWorld() {
    return skySvg() + hazeBand() + `<g id="street-art">${artStrip()}</g>` + wetStreet() + lifeLayer();
  }

  /* ---------------- traffic: the lane by the curb heads west, the far lane east ---------------- */
  const ROAD_END = 24380;
  const TRAFFIC = [
    { art: "car-silver", h: 130, x: 1500, v: -150, y: 512 }, { art: "car-red", h: 120, x: 4740, v: -132, y: 522 },
    { art: "car-green", h: 130, x: 7140, v: -165, y: 512 }, { art: "car-black", h: 120, x: 700, v: 175, y: 554 },
    { art: "car-blue", h: 120, x: 5640, v: 158, y: 554 },
    { art: "car-red", h: 120, x: 11440, v: -148, y: 522 }, { art: "car-silver", h: 130, x: 15340, v: -160, y: 512 },
    { art: "car-green", h: 130, x: 19640, v: -140, y: 512 }, { art: "car-blue", h: 120, x: 22940, v: -152, y: 522 },
    { art: "car-black", h: 120, x: 10140, v: 168, y: 554 }, { art: "car-red", h: 120, x: 14640, v: 150, y: 554 },
    { art: "car-silver", h: 130, x: 18740, v: 172, y: 544 }, { art: "car-green", h: 130, x: 22040, v: 160, y: 544 },
  ];
  function trafficLayer() {
    return `<g id="traffic">${TRAFFIC.map((c) => {
      const front = c.art === "car-blue" ? 92 : 105;
      return `<g class="vehicle" style="display:none">${sprite(c.art, -135, c.y, 340, c.h)}
        <g class="night-only" transform="translate(0 ${c.y + c.h - 54}) scale(${Math.sign(c.v)} 1)">
          <ellipse cx="${front + 74}" cy="26" rx="100" ry="12" fill="url(#lampglow)" opacity=".48"/>
          <ellipse cx="${front}" rx="44" ry="28" fill="url(#lampglow)"/>
          <ellipse cx="${-front}" cy="-5" rx="25" ry="18" fill="url(#taillight)"/>
        </g></g>`;
    }).join("")}</g>`;
  }
  function moveTraffic(dt, camX) {
    const cars = document.querySelectorAll("#traffic .vehicle");
    TRAFFIC.forEach((c, i) => {
      c.x += c.v * dt;
      if (c.v < 0 && c.x < -300) c.x = ROAD_END; else if (c.v > 0 && c.x > ROAD_END) c.x = -300;
      const el = cars[i];
      if (!el) return;
      const seen = c.x > camX - 300 && c.x < camX + VIEWW + 300;
      if (seen !== (el.style.display === "")) el.style.display = seen ? "" : "none";
      if (!seen) return;
      el.setAttribute("transform", `translate(${c.x.toFixed(1)} 0)`);
      el.setAttribute("opacity", Math.max(0, Math.min(1, (ROAD_END - c.x) / 260)).toFixed(2)); /* they turn off where the park begins */
    });
  }

  /* ---------------- winter extras ---------------- */
  function buildWinterLayer() {
    const st = GameAPI.state;
    const stage = st.qIdx > 2 || st.qSnow >= 3 ? 3 : st.qSnow;
    const ball = (y, r) => `<circle cx="2150" cy="${y}" r="${r}" fill="url(#snowball)"/>`;
    let king = stage >= 1 ? `<ellipse cx="2162" cy="560" rx="44" ry="6" fill="url(#figShadow)"/>${ball(537, 25)}` : "";
    if (stage >= 2) king += `${ball(499, 18)}<path d="M2134 500 L2112 486 M2166 500 L2188 484" stroke="#4d3827" stroke-width="2.4" stroke-linecap="round"/>`;
    if (stage >= 3) king += `${ball(471, 13)}<circle cx="2146" cy="468" r="1.5" fill="#1b1b1f"/><circle cx="2154" cy="468" r="1.5" fill="#1b1b1f"/><path d="M2150 472 l10 2.4 l-10 2.4 Z" fill="#d9782d"/>
      <path d="M2139 461 l-1.5 -14 l6 6 l5.5 -9 l5.5 9 l6 -6 l-1.5 14 Z" fill="#d8a93a" stroke="#9a7420" stroke-width=".8"/><path d="M2137 482 q13 7 26 0 l0 5 q-13 7 -26 0 Z" fill="#a52a2f"/><path d="M2157 486 l3 17 l6 -2 l-4 -16 Z" fill="#a52a2f"/>`;
    return `<g class="skater">${standing(SKATER_LOOKS[0], 15186, 556, "dance", SCALE * 0.84)}</g><g class="skater s2">${standing(SKATER_LOOKS[1], 15270, 561, "twirl", SCALE * 0.88)}</g><g transform="translate(-820 0)">${king}</g>`;
  }

  /* Re-use the actual loaded shopfronts and lamp glow as a foreshortened
     reflection. Restrict it to the asphalt, behind pedestrians and traffic. */
  function wetStreet() {
    return `<g id="wet-street" pointer-events="none">
      <clipPath id="asphalt"><rect y="594" width="${ROAD_END}" height="46"/></clipPath>
      <g class="rain-sheen" clip-path="url(#asphalt)">
        <use href="#street-art" transform="translate(0 722) scale(1 -.24)" opacity=".43"/>
        <use href="#street-art" transform="translate(2 726) scale(1 -.24)" opacity=".15"/>
      </g>
      <!-- round 290/291: damp-evening asphalt — a cheap warm glow strip, display-toggled at night -->
      <g class="night-sheen" clip-path="url(#asphalt)">
        <rect y="594" width="${ROAD_END}" height="46" fill="url(#asphaltSheen)"/>
      </g>
    </g>`;
  }

  /* snow and rain repeat every P px and are only drawn around the camera */
  const WEATHER_P = 700;
  function weatherTiles(make) {
    let one = "";
    for (let i = 0; i < 44; i++) one += make(i);
    return `<g class="camtile">${[0, 1, 2, 3].map((k) => `<g transform="translate(${k * WEATHER_P} 0)">${one}</g>`).join("")}</g>`;
  }
  function snowfall() {
    return weatherTiles((i) => {
      const near = i % 5 === 0;
      return `<circle class="flake" cx="${(i * 173 + 40) % WEATHER_P}" cy="${(i * 97) % 600}" r="${near ? 2.8 : 1 + (i % 3) * 0.45}" fill="#fff" opacity="${near ? 0.65 : 0.85}" style="animation-duration:${near ? 5 : 8 + i % 6}s;animation-delay:${-(((i * 137) % 100) / 10)}s"/>`;
    });
  }
  function buildRainLayer() {
    const drops = weatherTiles((i) => {
      const x = (i * 197 + 30) % WEATHER_P, y = (i * 89) % 540, l = 20 + i % 4 * 7;
      return `<line class="drop" x1="${x}" y1="${y}" x2="${x - l * 0.16}" y2="${y + l}" stroke="#dbe7f0" stroke-width="${i % 4 ? 1 : 1.6}" stroke-linecap="round" opacity="${i % 4 ? 0.34 : 0.5}" style="animation-duration:${(0.55 + (i % 5) * 0.06).toFixed(2)}s;animation-delay:${(-(((i * 53) % 10) / 10)).toFixed(1)}s"/>`;
    });
    const puddles = PUDDLES.map((p) => p.x).concat([560, 1500, 3740, 5460, 6120, 7280, 8340, 9600, 10740, 12240, 13190, 14680, 15940, 17020, 17940, 19020, 20340, 21740, 22860, 24020, 25490, 26060, 27100, 28140, 29200, 29800])
      .map((x, i) => `<ellipse cx="${x}" cy="${570 + i % 3 * 4}" rx="${36 + i % 4 * 9}" ry="${5 + i % 2}" fill="url(#puddle)"/><ellipse class="ripple" cx="${x + i % 5 * 4 - 8}" cy="${570 + i % 3 * 4}" rx="11" ry="2.4" fill="none" stroke="#eef5fa" stroke-width="1" style="animation-delay:${(i * 0.3 % 2).toFixed(1)}s"/>`).join("");
    return `${puddles}<g class="camlock"><rect class="rain-dim" width="${SCREEN_W}" height="640" fill="#b3bec8"/><rect class="rain-dim" y="538" width="${SCREEN_W}" height="102" fill="#b9c2ca"/></g>${drops}<g class="camlock"><rect class="flash" width="${SCREEN_W}" height="640" fill="#eaf2ff" opacity="0"/></g>`;
  }

  /* round 289: winter ground glint — the snow sparkles where the light hits it */
  function snowGlimmer() {
    return weatherTiles((i) => {
      const x = (i * 269 + 60) % WEATHER_P, y = 545 + (i * i * 13 + i * 71) % 80;
      return `<circle class="gl" cx="${x}" cy="${y}" r="${(0.8 + (i % 3) * 0.5).toFixed(1)}" fill="#ffffff" opacity=".8" style="animation-duration:${(2.2 + (i % 4) * 0.8).toFixed(1)}s;animation-delay:-${(((i * 83) % 40) / 10).toFixed(1)}s"/>`;
    });
  }

  /* round 287: summer fireflies at night — the park stretch blinks along the treeline */
  function fireflies() {
    let s = "";
    for (let i = 0; i < 30; i++) {
      const x = 24900 + (i * 479 + 130) % 4900;
      const y = 350 + (i * i * 37 + i * 91) % 200;
      s += `<circle class="fly" cx="${x}" cy="${y}" r="${(1 + (i % 3) * 0.4).toFixed(1)}" fill="#ffe9a0" style="animation-delay:-${(((i * 137) % 90) / 10).toFixed(1)}s;animation-duration:${(3.2 + (i % 5) * 0.7).toFixed(1)}s"/>`;
    }
    return s;
  }

  /* a few loose leaves on the breeze in the warm months */
  function seasonalPetals() {
    const cols = ["#7f9a45", "#a8a04a", "#5f7f38", "#b98a3a"];
    return `<g id="petal-fall">${Array.from({ length: 26 }, (_, i) => `<path class="petal" d="M${(i * 611 + 90) % W} ${150 + (i * 53) % 150} q4 -4 8 0 q-4 4 -8 0" fill="${cols[i % 4]}" style="animation-delay:${(-(i * 1.13) % 7.5).toFixed(2)}s"/>`).join("")}</g>`;
  }

  function umbrellaSvg(on) {
    const n = !!GameAPI.state.night;
    return `<g id="player-umb" style="display:${on ? "" : "none"}">
      <path d="M302 408 L262 40" stroke="#3a2f28" stroke-width="7" stroke-linecap="round"/>
      <path d="M92 118 Q132 -34 268 14 Q398 58 386 194 Q360 150 324 164 Q296 116 252 130 Q214 84 172 108 Q132 76 92 118 Z" fill="${n ? "#5f1c22" : "#a42a32"}"/>
      <path d="M268 14 Q196 40 172 108 Q132 76 92 118 Q132 -34 268 14 Z" fill="#fff" opacity=".13"/>
      <path d="M268 14 Q258 70 252 130 M268 14 Q312 80 324 164 M268 14 Q196 40 172 108" stroke="rgba(0,0,0,.28)" stroke-width="3" fill="none"/>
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
      portrait: "local" + (seed % 4),
      skin: p(SKINS.length), hairStyle: 1 + p(HAIR_STYLES.length - 1), hairColor: [1, 0, 2, 4, 9, 3, 0, 1][seed % 8], /* natural shades for the townspeople */
      eyes: 0, brows: 0, mouth: 0, blush: seed % 2 === 0,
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
      npcs += `<g class="npc" data-i="${i}" transform="translate(${tx} ${ty}) scale(${s} ${s})">${FIG_SHADOW}<g class="npc-in" style="animation-delay:${-(i * 0.7)}s">${figure(n.state || npcState(i + 3))}</g>
        <g transform="translate(210 ${(95 - 20 / s).toFixed(1)}) scale(${(1 / s).toFixed(3)})"><circle r="11" fill="#fff" opacity=".92"/><text y="4.5" text-anchor="middle" font-size="12">${n.emoji}</text></g></g>`;
    });
    const st = GameAPI.state;
    svg.classList.toggle("is-night", !!st.night);
    svg.classList.toggle("is-winter", !!st.winter);
    svg.innerHTML = buildWorld() + npcs + questMarkers() +
      `<g id="winter-layer" class="${st.winter ? "" : "off"}">${buildWinterLayer()}</g>` +
      (st.pet ? `<g id="dog-g"><ellipse cx="4" cy="-1" rx="38" ry="6" fill="url(#figShadow)"/><g class="dog-in">${lit(dogSvg(), [-60, -120, 130, 130])}</g></g>` : "") +
      `<g id="player-g">${FIG_SHADOW}
        <g class="fig-shadow" opacity=".32" pointer-events="none">
          <use href="#player-facing" transform="translate(210 590) matrix(1 0 -.56 .14 0 0) translate(-210 -590)" style="filter:brightness(0) blur(6px)"/>
        </g>
        <g id="player-facing"><g id="player-bob">${umbrellaSvg(st.rain)}${actorArt("You")}</g></g></g>` +
      trafficLayer() + seasonalPetals() + daylight() +
      `<g id="snowfall" class="${st.winter ? "" : "off"}">${snowfall()}</g>` +
      `<g id="snow-glimmer" class="${st.winter ? "" : "off"}" pointer-events="none">${snowGlimmer()}</g>` +
      `<g id="rain-layer" class="${st.rain ? "" : "off"}">${buildRainLayer()}</g>` +
      `<g id="firefly-layer" class="${st.night && !st.winter ? "" : "off"}" pointer-events="none">${fireflies()}</g>` +
      vignette(); /* round 285: the grade sits on the very top */
    placeDog();
    if (!inside) drawCast();
    lightFigures();
    drawItems();
    updatePlayer();
    updateNightUI();
    updateSkyUI();
    updateSeasonUI();
    updateWeatherUI();
    updateQuestUI();
  }

