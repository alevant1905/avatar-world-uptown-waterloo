l rung!</h2>
            <p>The clerk looks up, half-amused. "Technically that adjourns things early." The chamber's gavel-lover's corner is officially yours.</p>
            <p class="payout">+3 🪙 — for civic initiative.</p>
            <button class="big-btn" id="rok">Nice to meet you, City Hall!</button></div>`);
          $("#rok").addEventListener("click", closeModal);
        } else {
          toast("🔔 Ding! A councillor smiles: 'The motion to ring the bell twice passes unanimously.'");
          beep(659, 0.08, "triangle"); beep(880, 0.12, "triangle", 0.04, 0.1);
        }
      }),
      spot(560, "🎖️", "Admire the Ontario flag", () => {
        toast("🎖️ The Ontario ensign over the dais — and beneath it, seven councillors arguing amicably about bench budgets.");
        heartBurst(inside.px, IFEET - 120); beep(440, 0.06, "triangle");
      }),
      spot(690, "🪑", "Take a seat in the public gallery", () => {
        toast("🪑 The public gallery: council meets here most Mondays, and every meeting is open to everyone — come watch Uptown sweat the small stuff.");
        beep(392, 0.06); beep(330, 0.08, "sine", 0.04, 0.07);
      }),
    ];
  }

  /* ---------------- round 74/77: the BIA directory kiosk & Princess Twin cinema ---------------- */

  /* Real listings, seeded from princesscinemas.com. The GitHub Action in
     .github/workflows/showtimes.yml refreshes showtimes.json daily; the game
     fetches it at boot and falls back to this embedded copy offline. */
  const PRINCESS_FALLBACK = {
    updated: "2026-12-24",
    today: {
      date: "Thu, Dec 24",
      twin: { films: [
        { title: "Dune: Part Three", rating: "PG", runtime: "2h 30m", synopsis: "Paul Atreides joins forces with the Fremen, caught in the storm of the prophecy and the conspiracy that shattered his family.", note: "Action · Adventure — the Dune saga on the big screen", times: ["12:00 PM", "3:15 PM", "6:30 PM"] },
        { title: "The Debut", rating: "R", runtime: "1h 45m", synopsis: "A shy New Jersey housewife is cast in a community-theatre musical — and becomes a zealous method actor under a domineering director.", note: "Dir. Jesse Eisenberg · Julianne Moore, Paul Giamatti, Halle Bailey · 6× Golden Globe nominee", times: ["2:00 PM", "4:30 PM", "7:00 PM"] },
      ] },
      original: { films: [
        { title: "The Muppet Christmas Carol", rating: "G", runtime: "1h 26m", note: "The holiday classic at the Original Cinema, 6 Princess St W", times: ["7:00 PM"] },
      ] },
    },
    week: [
      { date: "Fri, Dec 25", films: ["The Debut — 12:10 PM, 2:35 PM, 5:00 PM, 7:30 PM", "Dune: Part Three — 12:20 PM, 3:30 PM, 6:45 PM"] },
      { date: "Sat, Dec 26", films: ["Dune: Part Three — 11:45 AM, 3:00 PM, 6:15 PM, 9:30 PM", "The Debut — 11:50 AM, 2:20 PM, 4:50 PM, 7:20 PM, 9:50 PM"] },
      { date: "Sun, Dec 27", films: ["Dune: Part Three — 11:45 AM, 3:00 PM, 6:15 PM, 9:30 PM", "The Debut — 11:50 AM, 2:20 PM, 4:50 PM, 7:20 PM, 9:50 PM"] },
    ],
  };
  let princessData = PRINCESS_FALLBACK;

  function loadShowtimes() {
    if (typeof fetch !== "function") return;
    fetch("showtimes.json?t=" + Date.now())
      .then((r) => (r && r.ok ? r.json() : null))
      .then((d) => {
        if (!d || !d.today || !d.today.twin || !Array.isArray(d.today.twin.films)) return;
        princessData = d;
        if (built) buildScene();
      })
      .catch(() => { /* offline: the embedded listings stay on the marquee */ });
  }

  /* round 88: the Princess Twin's street entrance — a bulb-lined vestibule that
     projects from the heritage block right under the big marquee, with a live
     lightbox over the doors showing tonight's first feature. Walk up on King St
     and press E to step straight into the lobby. */
  function princessEntrance() {
    let lightbox = "SEE YOU AT THE BOX OFFICE";
    try {
      const films = (princessData.today && princessData.today.twin && princessData.today.twin.films) || [];
      if (films.length && films[0].title) lightbox = films[0].title.toUpperCase();
    } catch (e) { /* default line stands */ }
    let bulbs = "";
    for (let i = 0; i < 6; i++) bulbs += `<circle class="marquee-bulb" cx="${545 + i * 12}" cy="413" r="1.6" fill="#ffe9a0" style="animation-delay:${(-(i * 0.24)).toFixed(2)}s"/>`;
    return `
    <g> <!-- Princess Twin street entrance — 46 King St N -->
      <rect x="543" y="404" width="70" height="156" fill="#4a1622" stroke="#2b1d3a" stroke-width="2"/>
      <rect x="543" y="404" width="8" height="156" fill="#7a1f2b"/>
      <rect x="605" y="404" width="8" height="156" fill="#7a1f2b"/>
      <!-- live lightbox over the doors: tonight's first feature -->
      <rect x="553" y="350" width="50" height="34" rx="4" fill="#2b1d3a" stroke="#ffd166" stroke-width="2"/>
      <text x="578" y="361" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5.5" fill="#ffd166">TONIGHT ON SCREEN</text>
      <text x="578" y="375" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#fff" textLength="44" lengthAdjust="spacingAndGlyphs">${lightbox}</text>
      <!-- bulb-lined canopy -->
      <rect x="536" y="388" width="84" height="22" rx="4" fill="#7a1f2b" stroke="#ffd166" stroke-width="2"/>
      <text x="578" y="397.5" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="7.5" fill="#ffd166">PRINCESS TWIN</text>
      <text x="578" y="406" text-anchor="middle" font-family="Arial" font-size="5" fill="#ffe9a0">46 KING ST N</text>
      ${bulbs}
      <!-- glass double doors -->
      <rect x="556" y="420" width="44" height="140" fill="#2b1d3a" stroke="#ffd166" stroke-width="2"/>
      <rect x="560" y="426" width="16" height="96" rx="2" fill="#31456e" opacity=".9"/>
      <rect x="580" y="426" width="16" height="96" rx="2" fill="#31456e" opacity=".9"/>
      <path d="M568 426 V522 M588 426 V522" stroke="#ffd166" stroke-width="1" opacity=".5"/>
      <rect x="573" y="474" width="3" height="22" rx="1.5" fill="#ffd166"/>
      <rect x="580" y="474" width="3" height="22" rx="1.5" fill="#ffd166"/>
      <text x="578" y="464" text-anchor="middle" font-size="9">🎬</text>
      <rect x="560" y="530" width="36" height="26" fill="#3a2430"/>
      <!-- red carpet + stanchions on the sidewalk -->
      <rect x="560" y="556" width="36" height="4" fill="#b0233a"/>
      <rect x="546" y="540" width="4" height="20" rx="2" fill="#c9a227"/><circle cx="548" cy="538" r="3.2" fill="#ffd166"/>
      <rect x="606" y="540" width="4" height="20" rx="2" fill="#c9a227"/><circle cx="608" cy="538" r="3.2" fill="#ffd166"/>
    </g>`;
  }

  /* the glowing king-street marquee over the Princess Twin's roofline */
  function princessMarquee() {
    let line = "SEE YOU AT THE BOX OFFICE";
    try {
      const films = princessData.today.twin.films || [];
      if (films.length) line = films.map((f) => (f.title || "").toUpperCase() + " " + (f.times || []).map((t) => t.replace(":00", "")).join("·")).join("  ★  ");
    } catch (e) { /* fallback line stands */ }
    let bulbs = "";
    for (let i = 0; i < 12; i++) {
      const bx = 548 + i * 14.5;
      bulbs += `<circle class="marquee-bulb" cx="${bx.toFixed(1)}" cy="188" r="1.8" fill="#ffe9a0" style="animation-delay:${(-(i * 0.25)).toFixed(2)}s"/>`;
      bulbs += `<circle class="marquee-bulb" cx="${bx.toFixed(1)}" cy="218" r="1.8" fill="#ffe9a0" style="animation-delay:${(-(i * 0.25 + 0.12)).toFixed(2)}s"/>`;
    }
    return `
    <g> <!-- Princess Twin marquee — 46 King St N -->
      <rect x="560" y="218" width="6" height="16" fill="#2b1d3a"/>
      <rect x="684" y="218" width="6" height="16" fill="#2b1d3a"/>
      <rect x="540" y="186" width="172" height="34" rx="7" fill="#2b1d3a" stroke="#ffd166" stroke-width="2.5"/>
      ${bulbs}
      <text x="626" y="198" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#ffd166">★ NOW PLAYING · TONIGHT ★</text>
      <text x="626" y="211" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#fff" textLength="160" lengthAdjust="spacingAndGlyphs">${line}</text>
      <g transform="translate(703 320) rotate(-90)">
        <rect x="-9" y="-62" width="18" height="124" rx="5" fill="#7a1f2b" stroke="#ffd166" stroke-width="2"/>
        <text x="0" y="-30" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="11" fill="#ffd166">P</text>
        <text x="0" y="-17" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="11" fill="#ffd166">R</text>
        <text x="0" y="-4" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="11" fill="#ffd166">I</text>
        <text x="0" y="9" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="11" fill="#ffd166">N</text>
        <text x="0" y="22" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="11" fill="#ffd166">C</text>
        <text x="0" y="35" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="11" fill="#ffd166">E</text>
        <text x="0" y="52" text-anchor="middle" font-size="10">🎬</text>
      </g>
    </g>`;
  }

  function openKioskGuide() {
    const st = GameAPI.state;
    const first = !st.done.kioskGuide;
    if (first) { st.done.kioskGuide = true; GameAPI.save(); addCoins(2); sfx.buy(); }
    showModal(`<div class="result"><div class="big-emoji">🧭🗺️</div>
      <h2>King St N Directory — Walking Guide</h2>
      <p class="mini-sub">The BIA kiosk on the sidewalk: Uptown Waterloo's north main street, one stroll at a time. Walk it south and you'll end up at the Huether (59), the Public Square (75) and the ION.</p>
      <p class="tiny">NORTH END (King St N): Second Cup Café 255 (Uptown's first, opened April 2, 2026) · Morty's Pub 272 (famous wings since 1981) · Plutus Greek 247 (scratch-made Greek food, same plaza by Central St) · Ethel's Lounge 114 · Roost 85 · Midnight Run 84 · <b>Huether Hotel 59</b> (est. 1855) & Café 1842 · Gold Crown Brewery 71 · Crown Bar & Social 56 (was The Drink Uptown) · Snow Day Bingsu 57 · Grillies 50 (open 24/7) · Hop House 49 · White Rabbit PH 47 · <b>Princess Twin 46</b> (renovated 2026 — rocker seats, 26-ft screens) & Princess Café · Poppy's Bagel 35 · Old Firehall 35 · Old Post Office 35 (1913) · Kindred Spirit 34 · Carry-On Comics & Books 32 (since 1980) · Katsuya 23 · Champa 21 · Ajisen Ramen 15 · Tim Hortons 109 · Old Goat Books 8 William St E</p>
      <p class="tiny">CENTRE: Watami 14 · Lost Vessel 13 · Daldongnae 51 · Caesar Bar 90 · Pur & Simple 2 (corner of King & Erb) · Madras Social 8 Erb St W (South Indian kitchen &amp; bar, just off King, opened Sept 20, 2026)</p>
      <p class="tiny">KING ST S: Luster & Oak 2 (vintage & consignment) · Abe Erb 15 (named for Waterloo's founder) · Famoso 15 · Rosie's Burgers 15 Unit 5 (smash burgers, opened Jan 17, 2026) · Crystal Palace 16 · Café 22 22 · Empress of India 34 · Harmony Jewelry 42 · McCabe's Irish Pub 44 · Beertown Public House 75 · Piper Arms 75 · Nougat Bakery 75 · Lee &amp; Me Boutique 75 (entrance via Willis Way) · Fuwa Fuwa 80 · The Bingsu 92 · Words Worth Books 96 (since 1984) · Duke of Wellington 100 · Pilot Coffee 114 · <b>Starbucks 95</b> (Unit C111) & Channer's 95 (C105) · Cinnaholic 130 · Hanoi Viet 130 · Bauer Bakery 187</p>
      <p class="tiny">AROUND TOWN: Waterloo Public Square 75 King St S · ION → · Uptown Purrk Cat Café 41 Princess St E · Loloan Lobby Bar 14 Princess St W (Southeast Asian lobby bar, the Marsland building) · Seven Shores 10 Regina St N · The Long Haul Barber Co. 26 Regina St N (traditional cuts &amp; classic shaves, est. 2026) · Carnegie Library 40 Albert St (1905)</p>
      ${first ? '<p class="payout">+2 🪙 — a real Uptown local now has the map in their head.</p>' : ''}
      <button class="big-btn" id="pt-twin">🎬 What's on at the Princess Twin?</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="kiosk-now">❄️ Uptown Now — winter 2026</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Stroll it later.</button></div>`);
    $("#pt-twin").addEventListener("click", openPrincessTwin);
    $("#kiosk-now").addEventListener("click", uptownNow);
    $("#rok").addEventListener("click", closeModal);
  }

  /* round 122: what's actually on in Uptown right now — verified winter 2026 info */
  function uptownNow() {
    showModal(`<div class="result"><div class="big-emoji">❄️🕰️</div>
      <h2>Uptown Now — Winter 2026</h2>
      <p class="mini-sub"><b>New Year's Eve Celebration</b> — Thursday <b>December 31, 6–9 p.m.</b> at the Waterloo Public Square ice rink (75 King St S): free &amp; family-friendly — outdoor skating under the stars, <b>DJ King Kadeem</b>, a hot-chocolate &amp; topping station (the first 100 visitors get a complimentary hot drink) and a Fun Zone with giant inflatable games.</p>
      <p class="tiny"><b>NYE 2026 at Crown Bar &amp; Social</b> — the uptown countdown also moves to 56 King St N: Thursday <b>December 31</b>, doors <b>9 p.m.</b>, 19+ — <b>DJ Whiteout &amp; DJ T-Smoove</b> keeping the dance floor packed all night, tiered tickets (crownsocial.ca).</p>
      <p class="tiny"><b>Skate Night Date Night</b> — Wednesday evenings in January &amp; February 2027: the free rink, DJ King Kadeem with a new playlist theme each week, the <b>Hissing Goose Coffee Roasters</b> food truck (first 50 get a complimentary hot drink), and skate rentals at <b>McPhail's Cycle and Sport, 95 King St N</b>. <b>Winterloo 2027</b> — Saturday <b>January 23, 2027</b> uptown-wide: ice-carving demonstrations, snowy activities and family entertainment — then browse the King St S shops.</p>
      <p class="tiny"><b>GRT winter holiday service, Dec 21 – Jan 3:</b> modified tables across the region. Christmas Day: ION route 301 runs every 30 minutes instead of 10 — last trains depart Conestoga at <b>7:10 p.m.</b> and Fairway at <b>7:00 p.m.</b>; routes 7, 51, 201 &amp; 302 run every 30 minutes until 6 p.m., and many routes don't run at all. New Year's Eve: extended service on 7, 8, 12, 51, 53, 61, 201, 202, 204, 205, 206 and the 302 ION bus.</p>
      <p class="tiny"><b>Uptown's 2026 newcomers (as they are now):</b> Second Cup on King St N — the chain's first Uptown Waterloo location, opened April 2026, run by local franchisees Anil &amp; Minal Pablani · Madras Social, a South Indian kitchen &amp; bar (grand opening September 20, 2026) · Crown Bar &amp; Social at 56 King St N (the room that was The Drink) · TRIO (the King Street Trio's next evolution) · Loloan Lobby Bar, 14 Princess St W · Stacked Burger &amp; Chicken and Jersey Mike's on King St N · Fire Wheels BBQ · Plutus Greek, 247 King St N · The Long Haul Barber Co., Regina St N (est. 2026) · Lee &amp; Me Boutique, 75 King St S (enter from Willis Way) · Denise Boutique in the Bauer Lofts · Rosie's Burgers on King St S (opened January 17, 2026).</p>
      <button class="big-btn" id="rok">Back to the directory</button></div>`);
    $("#rok").addEventListener("click", () => { closeModal(); openKioskGuide(); });
  }

  function princessListingsHTML() {
    let html = "";
    try {
      const films = (princessData.today && princessData.today.twin && princessData.today.twin.films) || [];
      for (const f of films) {
        html += `<p>🎬 <b>${f.title}</b>${f.rating ? ` · ${f.rating}` : ""}${f.runtime ? ` · ${f.runtime}` : ""}<br>` +
          `<span class="tiny">🕐 ${(f.times || []).join(" · ")}</span>` +
          (f.synopsis ? `<br><span class="tiny">${f.synopsis}</span>` : "") +
          (f.note ? `<br><span class="tiny">${f.note}</span>` : "") + `</p>`;
      }
      const orig = (princessData.today && princessData.today.original && princessData.today.original.films) || [];
      if (orig.length) html += `<p class="tiny">🎭 Also tonight at the Original Cinema (6 Princess St W): ${orig.map((f) => `${f.title} ${(f.times || []).join(", ")}`).join(" · ")}</p>`;
      const week = (princessData.week || []).slice(0, 3);
      if (week.length) html += `<p class="tiny">📅 Coming days: ${week.map((w) => `${w.date} — ${w.films.join(" | ")}`).join(" · ")}</p>`;
    } catch (e) { html = "<p>Check the marquee for tonight's feature.</p>"; }
    return html;
  }

  function openPrincessTwin() {
    const st = GameAPI.state;
    showModal(`<div class="result"><div class="big-emoji">🎬🍿</div>
      <h2>Princess Twin Cinemas — 46 King St N</h2>
      <p class="mini-sub">Uptown's independent picture house: the <b>Original Princess</b> (6 Princess St W, est. 1985 — 177 seats above a historic brewery, behind the Huether Hotel) and the <b>Princess Twin</b> around the block (46 King St N, screening since January 2005 — converted from the Alan Rigby House of Furniture). <b>Fresh from the renovation announced complete on October 2, 2026:</b> brand-new <b>rocker-style seats</b> with more legroom and side aisles, <b>26-foot screens</b> and <b>7.1 sound</b> — and the cinema holds a real <b>4.7★</b> from hundreds of Uptown reviews. Tonight at the Twin:</p>
      ${princessListingsHTML()}
      <p class="tiny">Live listings from princesscinemas.com · updated ${princessData.updated || "recently"} · 519-884-5112 · dinner & a movie at the Princess Cafe · the Odeon Gallery exhibits local artists monthly</p>
      ${st.done.cinemaTicket ? '<p class="tiny">Your stub is in the souvenir box. The projectionist nods respectfully.</p>' : ''}
      <button class="big-btn" id="pt-lobby">🚪 Step into the lobby</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="pt-book">🎟️ Book two tickets</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Save it for a rainy King St walk</button></div>`);
    $("#pt-lobby").addEventListener("click", () => enterInterior("princessTwin"));
    $("#pt-book").addEventListener("click", () => {
      if (!st.done.cinemaTicket) {
        st.done.cinemaTicket = true; GameAPI.save();
        addCoins(2); sfx.buy();
        showModal(`<div class="result"><div class="big-emoji">🎟️✨</div>
          <h2>Two tickets, please!</h2>
          <p>The box office slides two stubs across the counter. Row F, centre — the good seats. Somewhere upstairs, the projector whirs awake and the marquee blinks: <b>SHOWTIME</b>.</p>
          <p class="payout">+2 🪙 — found in an old coat pocket, plus the projectionist's nod.</p>
          <button class="big-btn" id="rok">See you at row F.</button></div>`);
        $("#rok").addEventListener("click", closeModal);
      } else {
        toast("🎟️ 'Two again?' The box office raises an eyebrow. Row F is yours forever.");
        closeModal();
      }
    });
    $("#rok").addEventListener("click", closeModal);
  }

  /* the lobby interior — listings board, posters, popcorn, velvet ropes */
  function princessTwinSvg() {
    let boardLines = "";
    try {
      const films = (princessData.today && princessData.today.twin && princessData.today.twin.films) || [];
      films.slice(0, 2).forEach((f, i) => {
        const y = 216 + i * 58;
        boardLines += `<text x="252" y="${y}" font-family="Arial" font-weight="bold" font-size="10" fill="#ffd166">${f.title}</text>`;
        boardLines += `<text x="252" y="${y + 15}" font-family="Arial" font-size="8.5" fill="#fff">🕐 ${(f.times || []).join("  ·  ")}</text>`;
        if (f.rating) boardLines += `<text x="452" y="${y}" text-anchor="end" font-family="Arial" font-weight="bold" font-size="9" fill="#ef8fa3">${f.rating}</text>`;
      });
    } catch (e) { boardLines = ""; }
    let bulbs = "";
    for (let i = 0; i < 9; i++) bulbs += `<circle class="marquee-bulb" cx="${246 + i * 26}" cy="150" r="2.2" fill="#ffe9a0" style="animation-delay:${(-(i * 0.2)).toFixed(2)}s"/>`;
    let carpet = "";
    for (let i = 0; i < 8; i++) carpet += `<path d="M${60 + i * 95} 560 L${110 + i * 95} 470" stroke="rgba(255,209,102,.14)" stroke-width="3"/>`;
    /* round 88: the poster cases turn nightly with the REAL listings — titles,
       ratings and showtimes are generated from princessData (live from
       showtimes.json, offline fallback embedded), never hardcoded. */
    let posterHTML = "";
    try {
      const films = (princessData.today && princessData.today.twin && princessData.today.twin.films) || [];
      const emo = (t) => (/dune|desert|sand|arrakeen/i.test(t) ? "🏜️" : /muppet|christmas|carol/i.test(t) ? "🎭" : /debut|musical|stage|theatre/i.test(t) ? "🎭" : "🎬");
      const f0 = films[0], f1 = films[1];
      posterHTML = `
      <rect x="486" y="160" width="120" height="170" rx="6" fill="#1e1520" stroke="#7a5c48" stroke-width="4"/>
      <rect x="496" y="172" width="100" height="120" rx="4" fill="url(#posterGrad)"/>
      <defs><linearGradient id="posterGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98a3e"/><stop offset="1" stop-color="#5a3a1e"/></linearGradient></defs>
      ${f0
        ? `<text x="546" y="224" text-anchor="middle" font-size="28">${emo(f0.title || "")}</text>
      <text x="546" y="252" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#fff" textLength="92" lengthAdjust="spacingAndGlyphs">${(f0.title || "TONIGHT").toUpperCase()}</text>
      <text x="546" y="268" text-anchor="middle" font-family="Arial" font-size="6" fill="#ffe9a0" textLength="92" lengthAdjust="spacingAndGlyphs">${(f0.times || []).slice(0, 3).join(" · ")}</text>
      ${f0.rating ? `<text x="546" y="282" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#ffd166">RATED ${f0.rating}</text>` : ""}`
        : `<text x="546" y="240" text-anchor="middle" font-size="28">🎬</text>`}
      <text x="546" y="308" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#ffd166">TONIGHT</text>
      <text x="546" y="322" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#f2d9c8">THE TWIN · 46 KING ST N</text>
      <rect x="620" y="180" width="90" height="130" rx="6" fill="#1e3d2f" stroke="#7a5c48" stroke-width="4"/>
      ${f1
        ? `<text x="665" y="228" text-anchor="middle" font-size="22">${emo(f1.title || "")}</text>
      <text x="665" y="258" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#ffd166" textLength="82" lengthAdjust="spacingAndGlyphs">${(f1.title || "").toUpperCase()}</text>
      <text x="665" y="274" text-anchor="middle" font-family="Arial" font-size="5.5" fill="#f2d9c8" textLength="82" lengthAdjust="spacingAndGlyphs">${(f1.times || []).slice(0, 2).join(" · ")}</text>`
        : `<text x="665" y="238" text-anchor="middle" font-size="20">🎟️</text>
      <text x="665" y="264" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#ffd166">SEE THE BOARD</text>`}
      <text x="665" y="322" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#ffd166">${f1 ? "ALSO TONIGHT" : "LISTINGS BOARD →"}</text>`;
    } catch (e) {
      posterHTML = `<rect x="486" y="160" width="120" height="170" rx="6" fill="#1e1520" stroke="#7a5c48" stroke-width="4"/><text x="546" y="250" text-anchor="middle" font-size="28">🎬</text><text x="546" y="300" text-anchor="middle" font-family="Arial" font-size="8" fill="#ffd166">TONIGHT</text>`;
    }
    return `
    <rect width="780" height="470" fill="#4a2230"/>
    <rect width="780" height="24" fill="#2b1d3a"/>
    <rect y="470" width="780" height="170" fill="#5a1f2d"/>
    ${carpet}
    <path d="M0 464 H780" stroke="#ffd166" stroke-width="3" opacity=".5"/>
    <text x="390" y="64" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="26" fill="#ffd166">🎬 PRINCESS TWIN</text>
    <text x="390" y="88" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="11" fill="#f2d9c8">46 KING ST N · THE TWIN SINCE JAN 2005 · ORIGINAL PRINCESS EST. 1985</text>
    <!-- ceiling string lights -->
    <path d="M20 108 Q390 138 760 108" stroke="#7a5c48" stroke-width="2" fill="none"/>
    ${Array.from({ length: 13 }, (_, i) => `<circle cx="${40 + i * 58}" cy="${112 + Math.sin((i / 12) * Math.PI) * 24}" r="3" fill="#ffe9a0" opacity=".9"/>`).join("")}
    <!-- door -->
    <rect x="48" y="330" width="56" height="230" rx="6" fill="#7a1f2b" stroke="#ffd166" stroke-width="3"/>
    <rect x="56" y="348" width="40" height="90" rx="4" fill="#2b1d3a"/>
    <circle cx="94" cy="452" r="3.5" fill="#ffd166"/>
    <!-- box office -->
    <g>
      <rect x="122" y="300" width="100" height="260" rx="8" fill="#7a5c48" stroke="#5d4433" stroke-width="3"/>
      <rect x="132" y="330" width="80" height="70" rx="6" fill="#cfe8f7" stroke="#5d4433" stroke-width="3"/>
      <circle cx="172" cy="368" r="11" fill="#f2c39b"/>
      <path d="M158 396 q0 -16 14 -16 q14 0 14 16 Z" fill="#2b3a67"/>
      <rect x="136" y="270" width="72" height="22" rx="6" fill="#2b1d3a" stroke="#ffd166" stroke-width="2"/>
      <text x="172" y="285" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#ffd166">BOX OFFICE</text>
      <rect x="140" y="420" width="64" height="30" rx="5" fill="#5d4433"/>
      <text x="172" y="439" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#f2d9c8">CASH · CARD</text>
    </g>
    <!-- listings board -->
    <g>
      <rect x="240" y="144" width="224" height="190" rx="10" fill="#2b1d3a" stroke="#ffd166" stroke-width="3"/>
      ${bulbs}
      <text x="352" y="176" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="13" fill="#ffd166">TONIGHT · TWIN CINEMA</text>
      <path d="M252 188 H452" stroke="#ffd166" stroke-width="1.5" opacity=".6"/>
      ${boardLines}
      <text x="352" y="322" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#c9a227">live from princesscinemas.com</text>
    </g>
    <!-- round 88: Theatre 1 doors under the board — peep at tonight's feature -->
    <g>
      <rect x="318" y="336" width="84" height="16" rx="3" fill="#2b1d3a" stroke="#ffd166" stroke-width="1.5"/>
      <text x="360" y="347.5" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#ffd166">THEATRE 1</text>
      <rect x="322" y="356" width="76" height="114" fill="#3a1420" stroke="#ffd166" stroke-width="2"/>
      <rect x="327" y="362" width="30" height="102" rx="3" fill="#5a1f2d" stroke="#c9a227" stroke-width="1.5"/>
      <rect x="363" y="362" width="30" height="102" rx="3" fill="#5a1f2d" stroke="#c9a227" stroke-width="1.5"/>
      <circle cx="354" cy="416" r="2.6" fill="#ffd166"/><circle cx="366" cy="416" r="2.6" fill="#ffd166"/>
      <text x="360" y="392" text-anchor="middle" font-size="11">🤫</text>
      <rect x="336" y="470" width="48" height="5" fill="#b0233a"/>
    </g>
    <!-- poster case — turns nightly with the real listings (round 88) -->
    ${posterHTML}
    <!-- round 82: the Odeon Gallery plaque — monthly exhibits by local artists -->
    <rect x="490" y="338" width="82" height="14" rx="3" fill="#2b1d3a" stroke="#7a5c48" stroke-width="1.5"/>
    <text x="531" y="348" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#ffd166">ODEON GALLERY</text>
    <!-- popcorn counter -->
    <g>
      <rect x="540" y="470" width="200" height="90" fill="#7a1f2b" stroke="#5d1f28" stroke-width="3"/>
      <rect x="534" y="462" width="212" height="12" rx="5" fill="#ffd166" opacity=".9"/>
      <rect x="560" y="360" width="90" height="100" rx="6" fill="#3a3a45"/>
      <rect x="568" y="370" width="74" height="60" rx="4" fill="#fff8e8" opacity=".92"/>
      ${Array.from({ length: 12 }, (_, i) => `<circle cx="${578 + (i % 4) * 18}" cy="${384 + Math.floor(i / 4) * 16}" r="6" fill="#ffe9a0"/>`).join("")}
      <rect x="576" y="344" width="58" height="14" rx="4" fill="#7a1f2b"/>
      <text x="605" y="354" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#ffd166">POPCORN</text>
      <rect x="668" y="420" width="56" height="42" rx="6" fill="#c9a227"/>
      <text x="696" y="438" text-anchor="middle" font-size="14">🧈</text>
      <text x="696" y="456" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#5d4433">BUTTER</text>
      <text x="640" y="530" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="12" fill="#ffd166">the machine has seen things</text>
    </g>
    <!-- velvet ropes -->
    ${[300, 380, 460].map((rx) => `<g><rect x="${rx}" y="500" width="6" height="60" rx="3" fill="#c9a227"/><circle cx="${rx + 3}" cy="498" r="5" fill="#ffd166"/></g>`).join("")}
    <path d="M303 508 Q340 522 383 508 M383 508 Q420 522 463 508" stroke="#b0233a" stroke-width="5" fill="none"/>`;
  }

  function princessTwinHotspots() {
    const st = GameAPI.state;
    const spot = (x, emoji, label, fn) => ({ x, emoji, label, fn });
    let tonight = "tonight's features";
    try {
      tonight = (princessData.today.twin.films || []).map((f) => `${f.title} at ${(f.times || []).join(", ")}`).join(" — ") || tonight;
    } catch (e) { /* default text stands */ }
    return [
      ifDoor("Step back onto King St"),
      spot(170, "🎟️", "Ask the box office about tonight", () => {
        toast(`🎟️ The usher peers through the glass: "${tonight}. Row F, centre — the good seats."`);
        beep(523, 0.06, "triangle");
      }),
      spot(300, "📋", "Read tonight's listings board", () => {
        toast(`🎬 Tonight at the Twin: ${tonight}. The bulbs blink twice — showtime's in an hour.`);
        beep(440, 0.06, "triangle"); beep(554, 0.08, "sine", 0.04, 0.07);
      }),
      spot(360, "🎥", "Peep into Theatre 1", () => {
        let films = [];
        try { films = (princessData.today && princessData.today.twin && princessData.today.twin.films) || []; } catch (e) { /* default stands */ }
        const f = films[0] || null;
        const title = f && f.title ? f.title : "tonight's feature";
        const times = f && f.times && f.times.length ? f.times.join(" · ") : "see the board";
        const first = !st.done.theatrePeep;
        if (first) { st.done.theatrePeep = true; GameAPI.save(); addCoins(2); sfx.buy(); }
        showModal(`<div class="result"><div class="big-emoji">🎥🍿</div>
          <h2>Theatre 1 — peeking in</h2>
          <svg viewBox="0 0 320 170" style="width:100%;max-width:340px;display:block;margin:8px auto">
            <rect width="320" height="170" rx="8" fill="#14101c"/>
            <defs><linearGradient id="t1grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2c5e"/><stop offset="1" stop-color="#14101c"/></linearGradient></defs>
            <polygon points="160,166 34,20 286,20" fill="#ffe9a0" opacity=".07"/>
            <rect x="24" y="18" width="272" height="110" rx="4" fill="url(#t1grad)" stroke="#2b1d3a" stroke-width="2"/>
            <text x="160" y="64" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="15" fill="#ffd166" textLength="240" lengthAdjust="spacingAndGlyphs">${title}</text>
            <text x="160" y="86" text-anchor="middle" font-family="Arial" font-size="8.5" fill="#f2d9c8" textLength="240" lengthAdjust="spacingAndGlyphs">TONIGHT · ${times}</text>
            <text x="160" y="110" text-anchor="middle" font-size="15">🎬✨🎬</text>
            ${Array.from({ length: 8 }, (_, i) => `<circle cx="${28 + i * 38}" cy="148" r="9" fill="#2b1d3a"/><rect x="${20 + i * 38}" y="154" width="16" height="10" rx="4" fill="#2b1d3a"/>`).join("")}
          </svg>
          <p class="mini-sub">${f && f.synopsis ? f.synopsis : "The projector whirs; the reel threads itself. Shhh — the trailers are about to start."}</p>
          <p class="tiny">🕐 Tonight at the Twin: ${times}${films[1] ? " · also " + films[1].title : ""} · stadium seating since January 2005, reimagined in the October 2026 renovation: rocker seats, side aisles, 26-foot screens & 7.1 sound · the Twin screens first-run indies and blockbusters alike.</p>
          ${first ? '<p class="payout">+2 🪙 — the usher mouthed "nice seat choice."</p>' : ""}
          <button class="big-btn" id="rok">Shhh. Enjoy the show.</button></div>`);
        $("#rok").addEventListener("click", closeModal);
      }),
      spot(455, "🖼️", "Study the poster case", () => {
        let titles = "tonight's features";
        try {
          const films = (princessData.today && princessData.today.twin && princessData.today.twin.films) || [];
          if (films.length) titles = films.map((f) => f.title).join(" & ");
        } catch (e) { /* default stands */ }
        toast(`🖼️ The cases turn nightly with the real listings — tonight: ${titles}. Fresh lightboxes straight from princesscinemas.com, glowing on King St.`);
        heartBurst(inside.px, IFEET - 120); beep(392, 0.06);
      }),
      spot(520, "🖼️", "Visit the Odeon Gallery", () => {
        toast("🖼️ The Odeon Gallery hangs new work by local artists every month — the Princess Twin's love letter to Uptown's art scene.");
        heartBurst(inside.px, IFEET - 120); beep(587, 0.06, "triangle");
      }),
      spot(600, "🍿", "Grab the popcorn", () => {
        if (!st.done.popcorn) {
          st.done.popcorn = true; GameAPI.save();
          addCoins(2); sfx.buy();
          showModal(`<div class="result"><div class="big-emoji">🍿✨</div>
            <h2>Butter-side up!</h2>
            <p>The machine coughs up a striped bucket the size of a helmet. The popcorn machine has seen things — first-timers always get the free upgrade scoop.</p>
            <p class="payout">+2 🪙 — the projectionist's nod, again.</p>
            <button class="big-btn" id="rok">Worth every kernel.</button></div>`);
          $("#rok").addEventListener("click", closeModal);
        } else {
          toast("🍿 'The usual?' You tap the bucket. It's already half gone.");
          beep(440, 0.06, "triangle");
        }
      }),
      spot(690, "☕", "Ask about the Princess Cafe", () => {
        toast("☕ The Princess Cafe: the famous Dinner & a Movie combo — supper first, then a show around the block at the Twin.");
        beep(440, 0.06, "triangle"); beep(554, 0.07, "sine", 0.04, 0.06);
      }),
      spot(740, "🎬", "Admire the marquee lights", () => {
        toast("🎬 Twenty-four bulbs, one blade sign, zero streaming-era irony. The Princess family has been Uptown's picture house since 1985 — the Original at 6 Princess St W, the Twin around the block since 2005.");
        heartBurst(inside.px, IFEET - 120); beep(659, 0.07, "triangle");
      }),
    ];
  }
  loadShowtimes();

  /* ---------------- round 73: Tim Hortons (109 King St N) & Starbucks (95 King St S) ---------------- */

  /* exterior: Tim Hortons storefront — 109 King St N, King St N east block */
  function timHortonsStore() {
    return `
    <g> <!-- Tim Hortons — 109 King St North -->
      <rect x="198" y="290" width="94" height="270" fill="#f7f3e8" stroke="rgba(0,0,0,.12)" stroke-width="2"/>
      <rect x="198" y="544" width="94" height="16" fill="#e0d9c6"/>
      <path d="M198 552 h94" stroke="rgba(0,0,0,.1)" stroke-width="1.5"/>
      <rect x="194" y="282" width="102" height="12" rx="3" fill="#DA291C"/>
      <rect x="193" y="279" width="104" height="4" rx="2" fill="#fff"/>
      <!-- round 90: the real brand header — red band, white roundel with the
           steaming cup, and the wordmark beside it, like the King St sign -->
      <rect x="200" y="296" width="90" height="36" rx="5" fill="#DA291C"/>
      <rect x="202.5" y="298.5" width="85" height="31" rx="4" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.2"/>
      <circle cx="214" cy="314" r="9.5" fill="#fff"/>
      <path d="M209 310 h10 l-1.5 9 h-7 Z" fill="#DA291C"/>
      <path d="M219 312 q4.5 0.5 4.5 3.5 q0 3 -4.5 3.5" stroke="#DA291C" stroke-width="1.6" fill="none"/>
      <path d="M211.5 307.5 q1 -1.5 0 -3 M215.5 307.5 q1 -1.5 0 -3" stroke="#DA291C" stroke-width="1.2" fill="none"/>
      <rect x="207.5" y="319.5" width="13" height="1.8" rx="0.9" fill="#DA291C"/>
      <text x="256" y="318" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10.5" fill="#fff">TIM HORTONS</text>
      <rect x="204" y="336" width="82" height="12" rx="3" fill="#fff" stroke="#DA291C" stroke-width="1.5"/>
      <text x="245" y="345" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5.5" fill="#DA291C">109 KING ST N · DRIVE THRU</text>
      <rect x="204" y="356" width="30" height="86" rx="3" fill="#cfe8f7" stroke="#DA291C" stroke-width="2"/>
      <path d="M219 356 V442 M204 385 H234" stroke="#DA291C" stroke-width="1.4"/>
      <path d="M208 430 L226 366" stroke="#fff" stroke-width="3" opacity=".3" stroke-linecap="round"/>
      <rect x="256" y="356" width="30" height="86" rx="3" fill="#cfe8f7" stroke="#DA291C" stroke-width="2"/>
      <path d="M271 356 V442 M256 385 H286" stroke="#DA291C" stroke-width="1.4"/>
      <path d="M260 430 L278 366" stroke="#fff" stroke-width="3" opacity=".3" stroke-linecap="round"/>
      <rect x="201" y="442" width="36" height="4" rx="1.5" fill="#fff" stroke="rgba(0,0,0,.12)"/>
      <rect x="253" y="442" width="36" height="4" rx="1.5" fill="#fff" stroke="rgba(0,0,0,.12)"/>
      <text x="219" y="434" text-anchor="middle" font-size="13">🍩</text>
      <text x="271" y="434" text-anchor="middle" font-size="13">☕</text>
      <rect x="232" y="452" width="26" height="108" rx="3" fill="#DA291C"/>
      <rect x="237" y="460" width="16" height="52" rx="2" fill="#cfe8f7"/>
      <path d="M245 460 V512" stroke="#DA291C" stroke-width="1.2"/>
      <rect x="239" y="463" width="12" height="6" rx="1.5" fill="#fff"/>
      <text x="245" y="467.8" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4" fill="#DA291C">OPEN</text>
      <rect x="236" y="496" width="18" height="3" rx="1.5" fill="#fff" opacity=".85"/>
      <circle cx="253" cy="516" r="2" fill="#ffd166"/>
      <text x="219" y="466" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#DA291C">FREE WI-FI</text>
      <text x="271" y="466" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#DA291C">MOBILE ORDER</text>
      <text x="214" y="555" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.5" fill="#8a6a52">5 AM – 11 PM</text>
      <text x="276" y="555" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.5" fill="#8a6a52">EVERY DAY</text>
    </g>`;
  }

  /* exterior: Starbucks storefront — 95 King St S, corner of King & Willis Way */
  function starbucksStore() {
    return `
    <g> <!-- Starbucks — 95 King St S · Unit C111, King & Willis Way.
         Round 115: the real shop is a unit in the Town Square strip, not a free-standing
         building — drawn as its sidewalk order kiosk on the King St S row, across from
         Words Worth (96), where the 95/96 block truly sits. -->
      <rect x="1291" y="470" width="50" height="90" rx="6" fill="#f2efe4" stroke="rgba(0,0,0,.12)" stroke-width="2"/>
      <rect x="1287" y="456" width="58" height="15" rx="4" fill="#00704A"/>
      <rect x="1286" y="453" width="60" height="4" rx="2" fill="#fff"/>
      <circle cx="1299" cy="463.5" r="5" fill="#fff"/>
      <circle cx="1299" cy="463.5" r="3.2" fill="#00704A"/>
      <circle cx="1299" cy="463.5" r="1.6" fill="#fff"/>
      <text x="1321" y="467" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="7.5" fill="#fff">STARBUCKS</text>
      <rect x="1295" y="477" width="42" height="9" rx="2.5" fill="#fff" stroke="#00704A" stroke-width="1.2"/>
      <text x="1316" y="483.8" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.6" fill="#00704A">95 KING ST S · UNIT C111</text>
      <rect x="1297" y="491" width="38" height="40" rx="3" fill="#cfe8f7" stroke="#00704A" stroke-width="1.6"/>
      <path d="M1316 491 V531 M1297 511 H1335" stroke="#00704A" stroke-width="1.2"/>
      <path d="M1301 527 L1311 495" stroke="#fff" stroke-width="2" opacity=".3" stroke-linecap="round"/>
      <text x="1316" y="503" text-anchor="middle" font-size="9">🥐</text>
      <rect x="1303" y="535" width="26" height="10" rx="2" fill="#00704A"/>
      <text x="1316" y="542.5" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.5" fill="#fff">OPEN</text>
      <text x="1316" y="553" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.5" fill="#00704A">MOBILE ORDER · WI-FI</text>
      <rect x="1293" y="556" width="46" height="4" rx="2" fill="#ddd6c2"/>
      <text x="1316" y="450" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.5" fill="#00704A">KING &amp; WILLIS WAY</text>
    </g>`;
  }

  function openTimHortons() {
    showModal(`<div class="result"><div class="big-emoji">🍩☕</div>
      <h2>Tim Hortons — 109 King St North</h2>
      <p class="mini-sub">The red-roof institution on King St N. Coffee brewed fresh every 20 minutes, Timbits baked all day long, and the drive-thru never sleeps. Open 5:00 AM – 11:00 PM daily.</p>
      <button class="big-btn" id="in-tims">🚪 Step inside</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="tims-menu">📋 See the menu &amp; prices</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just window-shopping</button></div>`);
    $("#in-tims").addEventListener("click", () => enterInterior("timhortons"));
    $("#tims-menu").addEventListener("click", openTimsMenu);
    $("#rok").addEventListener("click", closeModal);
  }

  function openTimsMenu() {
    showModal(`<div class="result">
      <h2>☕ Tim Hortons Menu</h2>
      <p class="mini-sub">109 King St North · Uptown Waterloo</p>
      <p>☕ <b>Brewed Coffee</b> — $1.83. 100% Arabica, fresh brew made every 20 minutes.</p>
      <p>🥤 <b>Original Iced Capp</b> — $3.99. The classic, swirled to order.</p>
      <p>🌯 <b>Farmer's Breakfast Wrap with Sausage</b> — from $4.29. Freshly cracked Canadian eggs until 4 pm.</p>
      <p>🍩 <b>Dozen Donuts</b> — $14.49. Dream Donuts, Boston Cream and the weekend classics.</p>
      <p>🍩 <b>10 Assorted Timbits</b> — Chocolate Glazed, Honey Dip, Birthday Cake… baked fresh all throughout the day.</p>
      <p>🍲 <b>Soups</b> — Chicken Noodle, Cream of Broccoli or Chili, with Canadian potato wedges.</p>
      <p>🥔 Hash browns · cookies · muffins · real-fruit Quenchers · hot chocolate · tea.</p>
      <p class="tiny">Drive Thru · Mobile Order · Delivery · Free Wi-Fi · 5:00 AM – 11:00 PM daily.</p>
      <button class="big-btn" id="rok">Mmm — Double Double, please.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function timhortonsSvg() {
    const st = GameAPI.state;
    return `
    <rect width="780" height="440" fill="#fdf6ec"/>
    <rect width="780" height="26" fill="#DA291C"/>
    <rect y="440" width="780" height="120" fill="#e8e0d0"/>
    <path d="M0 470 H780 M0 505 H780 M0 540 H780" stroke="rgba(90,80,60,.14)" stroke-width="2"/>
    <path d="M120 440 L100 560 M300 440 L290 560 M480 440 L470 560 M660 440 L650 560" stroke="rgba(90,80,60,.10)" stroke-width="2"/>
    <!-- door -->
    <rect x="48" y="150" width="56" height="410" rx="6" fill="#DA291C"/>
    <rect x="56" y="170" width="40" height="180" rx="4" fill="#cfe8f7"/>
    <circle cx="94" cy="400" r="4" fill="#ffd166"/>
    <text x="76" y="130" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#DA291C">KING ST N</text>
    <!-- window with the street outside -->
    <rect x="116" y="150" width="134" height="170" rx="8" fill="#cfe8f7" stroke="#DA291C" stroke-width="5"/>
    <path d="M183 150 V320 M116 235 H250" stroke="#DA291C" stroke-width="3"/>
    ${ifWeatherBits(120, 154, 126, 162)}
    <text x="183" y="342" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#8a6a52">KING ST N · 5 AM – 11 PM</text>
    <!-- little table + chairs by the window -->
    <g>
      <ellipse cx="170" cy="470" rx="44" ry="10" fill="#fff" stroke="#d9c4a4" stroke-width="3"/>
      <rect x="167" y="474" width="6" height="56" fill="#7a5c48"/>
      <rect x="116" y="440" width="22" height="52" rx="5" fill="#DA291C"/>
      <rect x="202" y="440" width="22" height="52" rx="5" fill="#DA291C"/>
      <text x="170" y="466" text-anchor="middle" font-size="12">☕</text>
    </g>
    <!-- soup pot -->
    <g>
      <rect x="270" y="470" width="58" height="60" rx="6" fill="#8a6a48"/>
      <ellipse cx="299" cy="470" rx="32" ry="9" fill="#5d4433"/>
      <ellipse cx="299" cy="468" rx="24" ry="6" fill="#e8a13c"/>
      <path d="M292 452 q-3 -8 2 -14 M304 452 q3 -8 -2 -14" stroke="#c9c2b2" stroke-width="2.5" fill="none"/>
      <text x="299" y="506" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#fff">SOUP</text>
    </g>
    <!-- breakfast cart -->
    <g>
      <rect x="345" y="452" width="110" height="78" rx="8" fill="#DA291C"/>
      <rect x="341" y="444" width="118" height="12" rx="5" fill="#fff" stroke="#DA291C" stroke-width="2"/>
      <text x="400" y="486" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#fff">BREAKFAST WRAPS</text>
      <text x="400" y="502" text-anchor="middle" font-family="Arial" font-size="7" fill="#ffd8d3">FRESHLY CRACKED CANADIAN EGGS 'TIL 4PM</text>
      <text x="400" y="470" text-anchor="middle" font-size="14">🌯</text>
    </g>
    <!-- Iced Capp swirl machine -->
    <g>
      <rect x="468" y="330" width="64" height="110" rx="8" fill="#3a3a45"/>
      <rect x="476" y="340" width="48" height="44" rx="5" fill="#cfe8f7"/>
      <path d="M484 376 q8 -14 16 0 q8 -14 16 0" stroke="#8a5a44" stroke-width="4" fill="none"/>
      <rect x="488" y="392" width="24" height="30" rx="4" fill="#fff"/>
      <text x="500" y="432" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#DA291C">ICED CAPP</text>
    </g>
    <!-- wall badge -->
    <g>
      <ellipse cx="620" cy="96" rx="120" ry="34" fill="#DA291C"/>
      <text x="620" y="92" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="bold" font-size="20" fill="#fff">Tim Hortons</text>
      <text x="620" y="112" text-anchor="middle" font-family="Arial" font-size="8" fill="#ffd8d3">109 KING ST N · UPTOWN WATERLOO</text>
    </g>
    <!-- menu board -->
    <g>
      <rect x="440" y="140" width="310" height="150" rx="8" fill="#2b2118" stroke="#c9a227" stroke-width="3"/>
      <text x="595" y="164" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="14" fill="#ffd166">MENU</text>
      <text x="456" y="186" font-family="Arial" font-size="9.5" fill="#fff">Brewed Coffee · 100% Arabica, fresh every 20 min</text>
      <text x="738" y="186" text-anchor="end" font-family="Arial" font-weight="bold" font-size="9.5" fill="#ffd166">$1.83</text>
      <text x="456" y="206" font-family="Arial" font-size="9.5" fill="#fff">Original Iced Capp</text>
      <text x="738" y="206" text-anchor="end" font-family="Arial" font-weight="bold" font-size="9.5" fill="#ffd166">$3.99</text>
      <text x="456" y="226" font-family="Arial" font-size="9.5" fill="#fff">Farmer's Breakfast Wrap w/ Sausage</text>
      <text x="738" y="226" text-anchor="end" font-family="Arial" font-weight="bold" font-size="9.5" fill="#ffd166">from $4.29</text>
      <text x="456" y="246" font-family="Arial" font-size="9.5" fill="#fff">Dozen Donuts · 10 Assorted Timbits</text>
      <text x="738" y="246" text-anchor="end" font-family="Arial" font-weight="bold" font-size="9.5" fill="#ffd166">$14.49</text>
      <text x="456" y="266" font-family="Arial" font-size="9.5" fill="#fff">Chicken Noodle · Cream of Broccoli · Chili</text>
      <text x="738" y="266" text-anchor="end" font-family="Arial" font-weight="bold" font-size="9.5" fill="#ffd166">+ wedges</text>
      <text x="456" y="283" font-family="Arial" font-size="8" fill="#c9b896">Hash browns · Quenchers · hot chocolate · tea</text>
    </g>
    <!-- counter with donut case, register, timbits box -->
    <g>
      <rect x="530" y="430" width="250" height="130" fill="#DA291C"/>
      <rect x="524" y="422" width="256" height="12" rx="5" fill="#fdf6ec" stroke="#d9c4a4" stroke-width="2"/>
      <rect x="552" y="376" width="120" height="46" rx="6" fill="#fff" stroke="#d9c4a4" stroke-width="2.5"/>
      <circle cx="576" cy="399" r="9" fill="#e8a13c"/><circle cx="576" cy="399" r="3.5" fill="#fff"/>
      <circle cx="602" cy="399" r="9" fill="#7a4b2a"/><circle cx="602" cy="399" r="3.5" fill="#fff"/>
      <circle cx="628" cy="399" r="9" fill="#ef8fa3"/><circle cx="628" cy="399" r="3.5" fill="#fff"/>
      <circle cx="654" cy="399" r="9" fill="#fffdf5" stroke="#d9c4a4" stroke-width="2"/><circle cx="654" cy="399" r="3.5" fill="#fff"/>
      <rect x="696" y="384" width="56" height="38" rx="5" fill="#3a3a45"/>
      <rect x="702" y="390" width="44" height="16" rx="3" fill="#cfe8f7"/>
      <text x="724" y="374" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#5a4636">TIMBITS</text>
      <rect x="712" y="352" width="24" height="20" rx="3" fill="#ffd166" stroke="#c9a227" stroke-width="2"/>
      <!-- barista -->
      <circle cx="630" cy="452" r="13" fill="#f2c39b"/>
      <path d="M613 486 q0 -22 17 -22 q17 0 17 22 Z" fill="#DA291C"/>
      <path d="M618 444 q12 -10 24 0 l-2 -8 q-10 -7 -20 0 Z" fill="#DA291C"/>
      <text x="630" y="502" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#ffd8d3">“Welcome to Tim's!”</text>
    </g>`;
  }

  function timhortonsHotspots() {
    const st = GameAPI.state;
    const spot = (x, emoji, label, fn) => ({ x, emoji, label, fn });
    return [
      ifDoor("Step back onto King St"),
      spot(300, "🍲", "Smell the soup of the day", () => {
        toast("🍲 Cream of Broccoli today, with Canadian potato wedges on the side. The steam fogs the sneeze-guard a little.");
        beep(392, 0.06); beep(330, 0.08, "sine", 0.04, 0.07);
      }),
      spot(400, "🌯", "Order a Farmer's Breakfast Wrap", () => {
        toast("🌯 Farmer's Breakfast Wrap with sausage — freshly cracked Canadian eggs, from $4.29. 'Eggs 'til 4, buddy!'");
        heartBurst(inside.px, IFEET - 120); beep(440, 0.06, "triangle");
      }),
      spot(500, "🥤", "Watch an Iced Capp get swirled", () => {
        toast("🥤 The Iced Capp machine swirls one up — the Original, $3.99. Thick, cold, and dangerously drinkable.");
        heartBurst(inside.px, IFEET - 120); beep(523, 0.06, "triangle"); beep(659, 0.08, "sine", 0.04, 0.07);
      }),
      spot(620, "☕", "Order a Double Double", () => {
        if (!st.done.timsOrder) {
          st.done.timsOrder = true; GameAPI.save();
          addCoins(2); sfx.buy();
          showModal(`<div class="result"><div class="big-emoji">☕🍩</div>
            <h2>Double Double, coming up!</h2>
            <p>Two creams, two sugars — the canonical Canadian order. The barista slides it across: “Fresh brew, made every 20 minutes. Just like the sign says.”</p>
            <p class="payout">+2 🪙 — your first Tim's run of the day.</p>
            <button class="big-btn" id="rok">Thanks — see you at 5 AM too!</button></div>`);
          $("#rok").addEventListener("click", closeModal);
        } else {
          toast("☕ 'The usual, Double Double?' You nod. Tim Hortons remembers.");
          beep(440, 0.06, "triangle");
        }
      }),
      spot(700, "📋", "Read the menu board", () => {
        openTimsMenu();
      }),
    ];
  }

  function openStarbucks() {
    showModal(`<div class="result"><div class="big-emoji">🥤💚</div>
      <h2>Starbucks — 95 King Street South · Unit C111</h2>
      <p class="mini-sub">The Uptown Waterloo store at the corner of King St &amp; Willis Way — right by The Waterloo Bell on Public Square. Mobile order &amp; pay, free Wi-Fi and outdoor seating.</p>
      <button class="big-btn" id="in-sbux">🚪 Step inside</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="sbux-menu">📋 See the menu &amp; drinks</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just window-shopping</button></div>`);
    $("#in-sbux").addEventListener("click", () => enterInterior("starbucks"));
    $("#sbux-menu").addEventListener("click", openSbuxMenu);
    $("#rok").addEventListener("click", closeModal);
  }

  function openSbuxMenu() {
    showModal(`<div class="result">
      <h2>💚 Starbucks Menu</h2>
      <p class="mini-sub">95 King St S, Unit C111 · King &amp; Willis Way · Uptown Waterloo</p>
      <p>☕ <b>Brewed Coffee · Caffè Americano</b> — the classic hot cups of the day.</p>
      <p>🥛 <b>Caffè Latte · Flat White · Cappuccino</b> — espresso with steamed milk, your way.</p>
      <p>🍺 <b>Nitro Cold Brew</b> — cascading, creamy, on tap. Also: Cold Brew &amp; Iced Coffee.</p>
      <p>🥐 <b>Oven-warmed food &amp; bakery</b> — breakfast sandwiches, croissants, muffins and treats.</p>
      <p class="tiny">Redeem Rewards · Mobile Order &amp; Pay · MOP ASAP + Scheduled Ordering.</p>
      <p class="tiny">Free Wi-Fi · Outdoor seating on the square side.</p>
      <p class="tiny">95 King St S, Unit C111 — near The Waterloo Bell.</p>
      <button class="big-btn" id="rok">One Flat White, please.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function starbucksSvg() {
    return `
    <rect width="780" height="440" fill="#f4f1e6"/>
    <rect width="780" height="26" fill="#00704A"/>
    <rect y="440" width="780" height="120" fill="#c9a87c"/>
    <path d="M0 472 H780 M0 506 H780 M0 540 H780" stroke="rgba(90,60,30,.18)" stroke-width="2"/>
    <path d="M130 440 V560 M330 440 V560 M530 440 V560 M730 440 V560" stroke="rgba(90,60,30,.12)" stroke-width="2"/>
    <!-- door -->
    <rect x="48" y="150" width="56" height="410" rx="6" fill="#00704A"/>
    <rect x="56" y="170" width="40" height="180" rx="4" fill="#cfe8f7"/>
    <circle cx="94" cy="400" r="4" fill="#ffd166"/>
    <text x="76" y="130" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#00704A">KING &amp; WILLIS</text>
    <!-- window with booth bench below -->
    <rect x="116" y="150" width="134" height="170" rx="8" fill="#cfe8f7" stroke="#00704A" stroke-width="5"/>
    <path d="M183 150 V320 M116 235 H250" stroke="#00704A" stroke-width="3"/>
    ${ifWeatherBits(120, 154, 126, 162)}
    <g>
      <rect x="112" y="392" width="142" height="34" rx="6" fill="#7a4b2a"/>
      <rect x="112" y="360" width="142" height="12" rx="5" fill="#8a5a44"/>
      <rect x="118" y="426" width="10" height="40" fill="#5d3a28"/>
      <rect x="238" y="426" width="10" height="40" fill="#5d3a28"/>
      <text x="183" y="348" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#8a6a52">PEOPLE-WATCHING BOOTH</text>
    </g>
    <!-- siren logo on the wall -->
    <g>
      <circle cx="330" cy="110" r="34" fill="#00704A"/>
      <circle cx="330" cy="110" r="26" fill="#fff"/>
      <circle cx="330" cy="110" r="19" fill="#00704A"/>
      <circle cx="330" cy="110" r="12" fill="#fff"/>
      <circle cx="330" cy="110" r="6" fill="#00704A"/>
      <text x="330" y="164" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="13" fill="#00704A">STARBUCKS</text>
      <text x="330" y="180" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#8a6a52">95 KING ST S · KING &amp; WILLIS WAY</text>
    </g>
    <!-- rewards poster -->
    <g>
      <rect x="270" y="230" width="120" height="70" rx="6" fill="#fffdf5" stroke="#00704A" stroke-width="3"/>
      <text x="330" y="252" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#00704A">⭐ REDEEM REWARDS</text>
      <text x="330" y="268" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#5a6273">Stars for every sip.</text>
      <text x="330" y="282" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#5a6273">Freebrew on us someday.</text>
    </g>
    <!-- menu board -->
    <g>
      <rect x="400" y="100" width="350" height="150" rx="8" fill="#1e3d2f" stroke="#c9a227" stroke-width="3"/>
      <text x="575" y="124" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="14" fill="#ffd166">DRINKS &amp; BITES</text>
      <text x="416" y="148" font-family="Arial" font-size="9.5" fill="#fff">Caffè Latte · Flat White · Cappuccino</text>
      <text x="416" y="168" font-family="Arial" font-size="9.5" fill="#fff">Brewed Coffee · Caffè Americano</text>
      <text x="416" y="188" font-family="Arial" font-size="9.5" fill="#fff">Nitro Cold Brew · Cold Brew · Iced Coffee</text>
      <text x="416" y="208" font-family="Arial" font-size="9.5" fill="#fff">Oven-warmed food · croissants · muffins</text>
      <text x="416" y="230" font-family="Arial" font-size="8" fill="#c9dcc9">Redeem Rewards · Mobile Order &amp; Pay · Wi-Fi</text>
    </g>
    <!-- Nitro tap tower -->
    <g>
      <rect x="330" y="330" width="44" height="100" rx="6" fill="#3a3a45"/>
      <rect x="344" y="342" width="16" height="26" rx="4" fill="#00704A"/>
      <path d="M352 368 V382" stroke="#c9a227" stroke-width="3"/>
      <rect x="342" y="382" width="20" height="30" rx="3" fill="#4a332c"/>
      <rect x="342" y="382" width="20" height="8" rx="3" fill="#f5e9d5"/>
      <text x="352" y="424" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#ffd166">NITRO</text>
    </g>
    <!-- pastry case -->
    <g>
      <rect x="420" y="352" width="110" height="50" rx="6" fill="#fff" stroke="#d9c4a4" stroke-width="2.5"/>
      <text x="446" y="386" text-anchor="middle" font-size="16">🥐</text>
      <text x="476" y="386" text-anchor="middle" font-size="16">🧁</text>
      <text x="506" y="386" text-anchor="middle" font-size="16">🍪</text>
      <text x="475" y="344" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#00704A">BAKERY CASE</text>
    </g>
    <!-- mobile order shelf -->
    <g>
      <rect x="690" y="300" width="80" height="120" rx="6" fill="#