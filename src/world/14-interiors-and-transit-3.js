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
    updated: "2026-12-28",
    today: {
      date: "Mon, Dec 28",
      twin: { films: [
        { title: "Dune: Part Three", rating: "PG", runtime: "2h 30m", synopsis: "Paul Atreides joins forces with the Fremen, caught in the storm of the prophecy and the conspiracy that shattered his family.", note: "Action · Adventure — the Dune saga on the big screen", times: ["11:45 AM", "3:00 PM", "6:15 PM", "9:30 PM"] },
        { title: "The Debut", rating: "R", runtime: "1h 45m", synopsis: "A shy New Jersey housewife is cast in a community-theatre musical — and becomes a zealous method actor under a domineering director.", note: "Dir. Jesse Eisenberg · Julianne Moore, Paul Giamatti, Halle Bailey · 6× Golden Globe nominee", times: ["11:50 AM", "2:20 PM", "4:50 PM", "7:20 PM", "9:50 PM"] },
      ] },
      original: { films: [
      ] },
    },
    week: [
      { date: "Mon, Dec 28", films: ["Dune: Part Three — 11:45 AM, 3:00 PM, 6:15 PM, 9:30 PM", "The Debut — 11:50 AM, 2:20 PM, 4:50 PM, 7:20 PM, 9:50 PM"] },
      { date: "Tue, Dec 29", films: ["Dune: Part Three — 11:45 AM, 3:00 PM, 6:15 PM, 9:30 PM", "The Debut — 11:50 AM, 2:20 PM, 4:50 PM, 7:20 PM, 9:50 PM"] },
      { date: "Wed, Dec 30", films: ["Dune: Part Three — 11:45 AM, 3:00 PM, 6:15 PM, 9:30 PM", "The Debut — 11:50 AM, 2:20 PM, 4:50 PM, 7:20 PM, 9:50 PM"] },
      { date: "Thu, Dec 31", films: ["The Debut — 11:50 AM, 2:20 PM, 4:50 PM, 7:20 PM", "Dune: Part Three — 12:05 PM, 3:15 PM, 6:30 PM"] },
    ],
  };
  let princessData = PRINCESS_FALLBACK;

  function loadShowtimes() {
    if (location.protocol === "file:" || typeof fetch !== "function") return;
    fetch("showtimes.json?t=" + Date.now())
      .then((r) => (r && r.ok ? r.json() : null))
      .then((d) => {
        if (!d || !d.today || !d.today.twin || !Array.isArray(d.today.twin.films)) return;
        princessData = d;
        if (built) buildScene();
      })
      .catch(() => { /* offline: the embedded listings stay on the marquee */ });
  }

  /* the glowing king-street marquee over the Princess Twin's roofline */
  function princessMarquee() {
    let lines = ["SEE YOU AT", "THE BOX OFFICE"];
    try {
      const films = princessData.today.twin.films || [];
      if (films.length) lines = films.slice(0, 3).map((f) => (f.title || "").toUpperCase() + "  " + (f.times || []).map((t) => t.replace(":00", "")).join(" · "));
    } catch (e) { /* fallback line stands */ }
    const step = 30 / lines.length;
    return `<g font-family="Oswald, 'Arial Narrow', Impact, sans-serif" font-weight="bold" fill="#23181a">${lines.map((l, i) => {
      const size = Math.min(step * 0.84, 122 / (l.length * 0.5));
      return `<text x="7485" y="${(397 + step * (i + 0.5) + size * 0.36).toFixed(1)}" text-anchor="middle" font-size="${size.toFixed(1)}">${l}</text>`;
    }).join("")}</g>`;
  }

  function openKioskGuide() {
    const st = GameAPI.state;
    const first = !st.done.kioskGuide;
    if (first) { st.done.kioskGuide = true; GameAPI.save(); addCoins(2); sfx.buy(); }
    showModal(`<div class="result"><div class="big-emoji">🧭🗺️</div>
      <h2>King St N Directory — Walking Guide</h2>
      <p class="mini-sub">The BIA kiosk on the sidewalk: Uptown Waterloo's north main street, one stroll at a time. This is the even-numbered side of King; take any zebra crossing for the odd numbers, like the Huether (59), the Old Post Office (35), the Public Square and the ION.${nyeCountdown() !== null ? " New Year's week: the kiosk's map has one extra pin — the countdown at the Public Square rink at 6, and Crown Bar & Social from 9." : ""}</p>
      <p class="tiny">NORTH END (King St N): Second Cup Café 255 (Uptown's first, opened April 2, 2026) · Morty's Pub 272 (famous wings since 1981) · Plutus Greek 247 (scratch-made Greek food, same plaza by Central St) · Ethel's Lounge 114 · Roost 85 · Midnight Run 84 · <b>Huether Hotel 59</b> (est. 1855) & Café 1842 · Gold Crown Brewery 71 · Crown Bar & Social 56 (was The Drink Uptown) · Snow Day Bingsu 57 · Grillies 50 (open 24/7) · Hop House 49 · White Rabbit PH 47 · <b>Princess Twin 46</b> (renovated 2026 — rocker seats, 26-ft screens) & Princess Café · Poppy's Bagel 35 · Old Firehall 35 · Old Post Office 35 (1913) · Kindred Spirit 34 · Carry-On Comics & Books 32 (since 1980) · Katsuya 23 · Champa 21 · Ajisen Ramen 15 · Tim Hortons 109 · Old Goat Books 8 William St E</p>
      <p class="tiny">CENTRE: Watami 14 · Lost Vessel 13 · Daldongnae 51 · Caesar Bar 90 · Pur & Simple 2 (corner of King & Erb) · Madras Social 8 Erb St W (South Indian kitchen &amp; bar, just off King, opened Sept 20, 2026)</p>
      <p class="tiny">KING ST S: Luster & Oak 2 (vintage & consignment) · Abe Erb 15 (named for Waterloo's founder) · Famoso 15 · Rosie's Burgers 15 Unit 5 (smash burgers, opened Jan 17, 2026) · Crystal Palace 16 · Café 22 22 · Empress of India 34 · Harmony Jewelry 42 · McCabe's Irish Pub 44 · Beertown Public House 75 · Piper Arms 75 · Nougat Bakery 75 · Lee &amp; Me Boutique 75 (entrance via Willis Way) · Fuwa Fuwa 80 · The Bingsu 92 · Words Worth Books 96 (since 1984) · Duke of Wellington 100 · Pilot Coffee 114 · <b>Starbucks 95</b> (Unit C111) & Channer's 95 (C105) · Cinnaholic 130 · Hanoi Viet 130 · Bauer Bakery 187</p>
      <p class="tiny">AROUND TOWN: Waterloo Public Square 75 King St S · ION → · Uptown Purrk Cat Café 41 Princess St E · Loloan Lobby Bar 14 Princess St W (Southeast Asian lobby bar, the Marsland building) · Seven Shores 10 Regina St N · The Long Haul Barber Co. 26 Regina St N (traditional cuts &amp; classic shaves, est. 2026) · Carnegie Library 40 Albert St (1905)</p>
      <p class="tiny">DAILY DOINGS (once a day each): 🎡 Wheel of Uptown at the Farmers' Market · 🗺️ the Treasure Hunt map on the lamppost by Willis Way · 🦆 rock-paper-scissors with the Silver Lake duck · 🔮 Madame Maple's fortune on her King St N folding table · ❓ the Uptown Quiz Board on the City Hall lawn</p> <!-- round 167 -->
      ${first ? '<p class="payout">+2 🪙 — a real Uptown local now has the map in their head.</p>' : ''}
      <button class="big-btn" id="pt-twin">🎬 What's on at the Princess Twin?</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="kiosk-hours">🕐 What's open right now?</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="kiosk-now">❄️ Uptown Now — winter 2026</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="kiosk-quiz">❓ Today's Uptown Quiz — three questions</button> <!-- round 164 -->
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Stroll it later.</button></div>`);
    $("#pt-twin").addEventListener("click", openPrincessTwin);
    $("#kiosk-hours").addEventListener("click", openHoursBoard);
    $("#kiosk-now").addEventListener("click", uptownNow);
    $("#kiosk-quiz").addEventListener("click", openQuiz); /* round 164: the quiz board joins the directory */
    $("#rok").addEventListener("click", closeModal);
  }

  /* round 122: what's actually on in Uptown right now — verified winter 2026 info */
  function uptownNow() {
    const nyed = nyeCountdown(); /* round 146: the real calendar gets a word */
    const calLine = nyed === null ? "" : nyed === 0
      ? `<p class="payout">🗓️ Real-calendar note: TODAY is New Year's Eve — the rink countdown starts at 6 pm, and Crown Bar's doors open at 9. Uptown has been waiting for this day.</p>`
      : `<p class="payout">🗓️ Real-calendar note: New Year's Eve is in ${nyed} day${nyed === 1 ? "" : "s"} — December 31, 6–9 pm at the Public Square rink, and the uptown countdown moves to Crown Bar at 9. The ice is being resurfaced as you read this.</p>`;
    const wloo = winterlooCountdown(); /* round 147: Winterloo 2027 joins the real calendar */
    const wlooLine = wloo === null ? "" : wloo === 0
      ? `<p class="payout">🎪 Real-calendar note: TODAY is Winterloo 2027 — Saturday, January 23, uptown-wide. Grab a map from the directory: every venue is in it today.</p>`
      : `<p class="payout">🎪 Real-calendar note: Winterloo 2027 is in ${wloo} day${wloo === 1 ? "" : "s"} — Saturday, January 23, uptown-wide. Mark it on your calendar between the holidays and the new year.</p>`;
    const skate = skateNightTonight()
      ? `<p class="payout">⛸️ Real-calendar note: tonight is a Skate Night Date Night — Wednesday evenings in January & February 2027 at the free rink: DJ King Kadeem, the Hissing Goose food truck (first 50 get a hot drink) and skate rentals at McPhail's.</p>`
      : "";
    showModal(`<div class="result"><div class="big-emoji">❄️🕰️</div>
      <h2>Uptown Now — Winter 2026</h2>
      ${calLine}${wlooLine}${skate}
      <p class="mini-sub"><b>New Year's Eve Celebration</b> — Thursday <b>December 31, 6–9 p.m.</b> at the Waterloo Public Square ice rink (75 King St S): free &amp; family-friendly — outdoor skating under the stars, <b>DJ King Kadeem</b>, a hot-chocolate &amp; topping station (the first 100 visitors get a complimentary hot drink) and a Fun Zone with giant inflatable games.</p>
      <p class="tiny"><b>NYE 2026 at Crown Bar &amp; Social</b> — the uptown countdown also moves to 56 King St N: Thursday <b>December 31</b>, doors <b>9 p.m.</b>, 19+ — <b>DJ Whiteout &amp; DJ T-Smoove</b> keeping the dance floor packed all night, tiered tickets (crownsocial.ca).</p>
      <p class="tiny"><b>Skate Night Date Night</b> — Wednesday evenings in January &amp; February 2027: the free rink, DJ King Kadeem with a new playlist theme each week, the <b>Hissing Goose Coffee Roasters</b> food truck (first 50 get a complimentary hot drink), and skate rentals at <b>McPhail's Cycle and Sport, 95 King St N</b>. <b>Winterloo 2027</b> — Saturday <b>January 23, 2027</b> uptown-wide: ice-carving demonstrations, snowy activities and family entertainment — then browse the King St S shops.</p>
      <p class="tiny"><b>GRT winter holiday service, Dec 21 – Jan 3:</b> modified tables across the region. Christmas Day: ION route 301 runs every 30 minutes instead of 10 — last trains depart Conestoga at <b>7:10 p.m.</b> and Fairway at <b>7:00 p.m.</b>; routes 7, 51, 201 &amp; 302 run every 30 minutes until 6 p.m., and many routes don't run at all. New Year's Eve: extended service on 7, 8, 12, 51, 53, 61, 201, 202, 204, 205, 206 and the 302 ION bus.</p>
      <p class="tiny"><b>Uptown's 2026 newcomers (as they are now):</b> Second Cup on King St N — the chain's first Uptown Waterloo location, opened April 2026, run by local franchisees Anil &amp; Minal Pablani · Madras Social, a South Indian kitchen &amp; bar (grand opening September 20, 2026) · Crown Bar &amp; Social at 56 King St N (the room that was The Drink) · TRIO (the King Street Trio's next evolution) · Loloan Lobby Bar, 14 Princess St W · Stacked Burger &amp; Chicken and Jersey Mike's on King St N · Fire Wheels BBQ · Plutus Greek, 247 King St N · The Long Haul Barber Co., Regina St N (est. 2026) · Lee &amp; Me Boutique, 75 King St S (enter from Willis Way) · Denise Boutique in the Bauer Lofts · Rosie's Burgers on King St S (opened January 17, 2026).</p>
      <button class="big-btn" id="rok">Back to the directory</button></div>`);
    $("#rok").addEventListener("click", () => { closeModal(); openKioskGuide(); });
  }

  /* round 142: real hours, real clock — what's actually open right now in Uptown */
  const UPTOWN_HOURS = [
    { name: "Ethel's Lounge — 114 King St N", hours: "Sun & Mon 11am–midnight · Tue–Thu 11am–1am · Fri & Sat 11am–2am",
      ranges: [{ days: [0, 1], open: 660, close: 1440 }, { days: [2, 3, 4], open: 660, close: 1500 }, { days: [5, 6], open: 660, close: 1560 }] },
    { name: "Words Worth Books — 96 King St S", hours: "Mon–Wed 9–6 · Thu–Fri 9–8 · Sat 9–6 · Sun 12–5",
      ranges: [{ days: [1, 2, 3], open: 540, close: 1080 }, { days: [4, 5], open: 540, close: 1200 }, { days: [6], open: 540, close: 1080 }, { days: [0], open: 720, close: 1020 }] },
    { name: "Poppy's Bagel & Bakery — 35 King St N", hours: "Sun 8:30–3 · Mon–Thu 7:30–5 · Fri–Sat 7:30–5 · late Fri & Sat 11:30pm–3am",
      ranges: [{ days: [0], open: 510, close: 900 }, { days: [1, 2, 3, 4], open: 450, close: 1020 }, { days: [5, 6], open: 450, close: 1020 }, { days: [5, 6], open: 1410, close: 1620 }] },
    { name: "Carry-On Comics & Books — 32 King St N", hours: "Mon 12–5 · Tue 12–5 · Wed & Thu 11–6 · Fri & Sat 11–5 · Sun 12–4",
      ranges: [{ days: [1, 2], open: 720, close: 1020 }, { days: [3, 4], open: 660, close: 1080 }, { days: [5, 6], open: 660, close: 1020 }, { days: [0], open: 720, close: 960 }] },
    { name: "Abe Erb — 15 King St S", hours: "Mon closed · Tue–Thu 4–10pm · Fri 4pm–12am · Sat 11:30am–12am · Sun 11:30am–9pm",
      ranges: [{ days: [2, 3, 4], open: 960, close: 1320 }, { days: [5], open: 960, close: 1440 }, { days: [6], open: 690, close: 1440 }, { days: [0], open: 690, close: 1260 }] },
    { name: "1858 Caesar Bar — 90 King St N", hours: "Mon–Wed 11:30–9 · Thu 11:30–10 · Fri–Sat 11:30–11 · Sun 11:30–8",
      ranges: [{ days: [1, 2, 3], open: 690, close: 1260 }, { days: [4], open: 690, close: 1320 }, { days: [5, 6], open: 690, close: 1380 }, { days: [0], open: 690, close: 1200 }] },
    { name: "MacGregor Public School — 32 Central St", hours: "School hours 8:20–2:30, Monday to Friday",
      ranges: [{ days: [1, 2, 3, 4, 5], open: 500, close: 870 }] },
    { name: "Old Firehall Dessert Café — 35 King St N", hours: "Sun 10am–10pm · Mon–Thu 10am–11pm · Fri & Sat 10am–1am",
      ranges: [{ days: [0], open: 600, close: 1320 }, { days: [1, 2, 3, 4], open: 600, close: 1380 }, { days: [5, 6], open: 600, close: 1500 }] },
    /* round 148: four more real shops join the board — library, record store, café and scoop shop */
    { name: "Waterloo Public Library — 35 Albert St", hours: "Mon–Thu 9:30–9 · Fri & Sat 9:30–5:30 · Sun 1–4",
      ranges: [{ days: [1, 2, 3, 4], open: 570, close: 1260 }, { days: [5, 6], open: 570, close: 1050 }, { days: [0], open: 780, close: 960 }] },
    { name: "Rebel Rebel Vinyl & Vintage — 78 King St N", hours: "Mon–Tue 12–6 · Wed–Sat 12–7 · Sun 12–5",
      ranges: [{ days: [1, 2], open: 720, close: 1080 }, { days: [3, 4, 5, 6], open: 720, close: 1140 }, { days: [0], open: 720, close: 1020 }] },
    { name: "Midnight Run Café — 84 King St N", hours: "Mon 8:30–7 · Tue–Sat 8:30–8 · Sun 8:30–7",
      ranges: [{ days: [0, 1], open: 510, close: 1140 }, { days: [2, 3, 4, 5, 6], open: 510, close: 1200 }] },
    { name: "Four All Ice Cream — 75 King St S", hours: "Closed Mondays · Tue–Thu 2–9 · Fri & Sat 12–10 · Sun 12–9",
      ranges: [{ days: [2, 3, 4], open: 840, close: 1260 }, { days: [5, 6], open: 720, close: 1320 }, { days: [0], open: 720, close: 1260 }] },
    /* round 149: the pub and the café inside the Huether join the board */
    { name: "Morty's Pub — 272 King St N", hours: "Sun–Wed 11:30–11 · Thu–Sat 11:30–12",
      ranges: [{ days: [0, 1, 2, 3], open: 690, close: 1380 }, { days: [4, 5, 6], open: 690, close: 1440 }] },
    { name: "Café 1842 (inside the Huether) — 59 King St N", hours: "Sun–Wed 8am–11 · Thu 8am–midnight · Fri–Sat 8am–1am",
      ranges: [{ days: [0, 1, 2, 3], open: 480, close: 1380 }, { days: [4], open: 480, close: 1440 }, { days: [5, 6], open: 480, close: 1500 }] },
  ];
  function hoursOpenAt(store, now) {
    const day = now.getDay();
    const mins = now.getHours() * 60 + now.getMinutes();
    for (const r of store.ranges) {
      if (r.days.includes(day) && mins >= r.open && mins < Math.min(r.close, 1440)) return true;
      if (r.close > 1440 && r.days.includes((day + 6) % 7) && mins < r.close - 1440) return true; /* yesterday's late-night spill */
    }
    return false;
  }
  function fmtClock(d) {
    let h = d.getHours(); const m = d.getMinutes();
    const ap = h >= 12 ? "pm" : "am"; h = h % 12; if (h === 0) h = 12;
    return h + (m ? ":" + String(m).padStart(2, "0") : "") + " " + ap;
  }
  /* round 143: closed-door courtesy — the real hours, whispered at the door */
  const HOURS_BY_GAME = { ethels: 0, wordsworth: 1, poppy: 2, carryon: 3, abeerb: 4, caesar1858: 5, macgregor: 6, oldfirehall: 7, library: 8, rebel: 9, midnightrun: 10, icecream: 11, mortys: 12, cafe1842: 13 }; /* rounds 148–149: fourteen shops on the board, every door honest */
  function hoursNote(game) {
    const i = HOURS_BY_GAME[game];
    if (i === undefined) return "";
    const s = UPTOWN_HOURS[i];
    if (hoursOpenAt(s, new Date())) return "";
    return `<p class="tiny">🌙 Real talk — it's ${fmtClock(new Date())}, and ${s.name.split(" — ")[0]} is closed right now (${s.hours}). In this game the door is always open; out on King Street, the lights tell the truth.</p>`;
  }

  function openHoursBoard() {
    const now = new Date();
    const dayName = now.toLocaleDateString(undefined, { weekday: "long" });
    const rows = UPTOWN_HOURS.map((s) => {
      const open = hoursOpenAt(s, now);
      return `<div class="trophy-row ${open ? "earned" : ""}">${open ? "🟢" : "🔴"} <b>${s.name}</b><span>${open ? "Open now" : "Closed"} · ${s.hours}</span></div>`;
    }).join("");
    showModal(`<div class="result">
      <h2>🕐 What's open right now?</h2>
      <p class="mini-sub">It's ${dayName}, ${fmtClock(now)} in Uptown Waterloo. The board reads the real hours of the real shops — no guessing, no "probably open."${nyeCountdown() !== null ? " New Year's week: the board keeps the real hours — and the real ones know December 31 is coming." : ""}</p>
      ${rows}
      <p class="tiny">Closed doesn't mean gone — and in this game every door is open. But out on King Street, the lights tell the truth. 🌃</p>
      <div style="height:8px"></div>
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
      /* round 274: in NYE week the listings wave toward the countdown */
      if (nyeCountdown() !== null) html += `<p class="tiny">🎆 New Year's week at the Twin — catch a late show, then the countdown: Public Square rink at 6, Crown Bar & Social from 9.</p>`;
    } catch (e) { html = "<p>Check the marquee for tonight's feature.</p>"; }
    return html;
  }

  /* round 159: the marquee reads the real clock — what's on next, right now.
     round 160: split into a plain-text line the lobby hotspots can reuse. */
  function princessNextShowingText() {
    try {
      const films = (princessData.today && princessData.today.twin && princessData.today.twin.films) || [];
      const now = new Date();
      const nowMin = now.getHours() * 60 + now.getMinutes();
      let best = null;
      for (const f of films) {
        for (const t of (f.times || [])) {
          const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(String(t).trim());
          if (!m) continue;
          let h = +m[1] % 12; if (/PM/i.test(m[3])) h += 12;
          const mins = h * 60 + +m[2];
          if (mins >= nowMin && (!best || mins < best.mins)) best = { mins, title: f.title, t };
        }
      }
      if (!best) return `It's ${fmtClock(now)} right now — that's a wrap for today on the Twin screen.`;
      return `It's ${fmtClock(now)} right now — next showing on the Twin screen: ${best.title} at ${best.t}.`;
    } catch (e) { return ""; }
  }
  function princessNextShowingHTML() {
    const t = princessNextShowingText();
    if (!t) return "";
    return /wrap/.test(t)
      ? `<p class="tiny">🕐 ${t} The marquee dims; King Street doesn't.</p>`
      : `<p class="tiny">🕐 ${t} Row F is always there.</p>`;
  }

  function openPrincessTwin() {
    const st = GameAPI.state;
    showModal(`<div class="result"><div class="big-emoji">🎬🍿</div>
      <h2>Princess Twin Cinemas — 46 King St N</h2>
      <p class="mini-sub">Uptown's independent picture house: the <b>Original Princess</b> (6 Princess St W, est. 1985 — 177 seats above a historic brewery, behind the Huether Hotel) and the <b>Princess Twin</b> around the block (46 King St N, screening since January 2005 — converted from the Alan Rigby House of Furniture). <b>Fresh from the renovation announced complete on October 2, 2026:</b> brand-new <b>rocker-style seats</b> with more legroom and side aisles, <b>26-foot screens</b> and <b>7.1 sound</b> — and the cinema holds a real <b>4.7★</b> from hundreds of Uptown reviews. Tonight at the Twin:</p>
      ${princessListingsHTML()}
      ${princessNextShowingHTML()}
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

  /* round 82: the trailer reel — three coming attractions before the feature, pure Uptown fiction */
  function watchTrailerReel() {
    const st = GameAPI.state;
    const first = !st.done.trailerReel;
    if (first) { st.done.trailerReel = true; GameAPI.save(); addCoins(1); sfx.buy(); }
    const frames = [
      { icon: "🌊", t: "COASTAL", s: "One wave. One summer. One very determined seagull." },
      { icon: "🌾", t: "THE MILL", s: "A period drama about flour, fate and a very old stone." },
      { icon: "🚈", t: "NIGHT SHIFT", s: "The last train out of Uptown. Nothing gets off without a story." },
    ];
    const strip = frames.map((f, i) => `
      <g transform="translate(${8 + i * 102}, 10)">
        <rect width="94" height="74" rx="6" fill="#241a38" stroke="#3a2c5e" stroke-width="2"/>
        <text x="47" y="30" text-anchor="middle" font-size="16">${f.icon}</text>
        <text x="47" y="48" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#ffd166">${f.t}</text>
        <text x="47" y="62" text-anchor="middle" font-family="Arial" font-size="6" fill="#f2d9c8">${f.s.slice(0, 30)}</text>
      </g>`).join("");
    showModal(`<div class="result"><div class="big-emoji">🎞️✨</div>
      <h2>The trailer reel — coming attractions</h2>
      <svg viewBox="0 0 320 118" style="width:100%;max-width:340px;display:block;margin:8px auto">
        <rect width="320" height="118" rx="8" fill="#14101c"/>
        ${Array.from({ length: 8 }, (_, i) => `<rect x="${6 + i * 40}" y="2" width="10" height="7" rx="2" fill="#3a2c5e"/><rect x="${6 + i * 40}" y="109" width="10" height="7" rx="2" fill="#3a2c5e"/>`).join("")}
        ${strip}
      </svg>
      <p class="mini-sub">${first ? "The lights drop a shade. The reel threads itself. Three coming attractions, and the crowd leans in." : "The reel rolls again — same three, same sparkle. The crowd pretends to be surprised."}</p>
      <p class="tiny">🎬 Fictional coming attractions, projected with love — the real reel changes with tonight's listings.</p>
      ${first ? '<p class="payout">+1 🪙 — the projectionist counts you as one of the faithful.</p>' : ""}
      <button class="big-btn" id="rok">Roll the real feature.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  /* round 80: your ticket, your show — tonight's real listing, row F centre */
  function watchTonight() {
    const st = GameAPI.state;
    let title = "tonight's feature", times = "see the board", synopsis = "";
    try {
      const films = princessData.today.twin.films || [];
      if (films[0]) {
        title = films[0].title || title;
        times = (films[0].times || []).join(" · ") || times;
        synopsis = films[0].synopsis || "";
      }
    } catch (e) { /* the default text stands */ }
    const first = !st.done.movieWatched;
    if (first) { st.done.movieWatched = true; GameAPI.save(); addCoins(2); sfx.buy(); }
    showModal(`<div class="result"><div class="big-emoji">🎬🍿</div>
      <h2>Row F, centre — the good seats</h2>
      <svg viewBox="0 0 320 150" style="width:100%;max-width:340px;display:block;margin:8px auto">
        <rect width="320" height="150" rx="8" fill="#14101c"/>
        <polygon points="160,146 40,18 280,18" fill="#ffe9a0" opacity=".07"/>
        <rect x="30" y="16" width="260" height="104" rx="4" fill="#241a38" stroke="#3a2c5e" stroke-width="2"/>
        <text x="160" y="62" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="14" fill="#ffd166" textLength="230" lengthAdjust="spacingAndGlyphs">${String(title).slice(0, 26).toUpperCase()}</text>
        <text x="160" y="84" text-anchor="middle" font-family="Arial" font-size="8.5" fill="#f2d9c8" textLength="230" lengthAdjust="spacingAndGlyphs">TONIGHT AT THE TWIN · ${String(times).slice(0, 30).toUpperCase()}</text>
        <text x="160" y="106" text-anchor="middle" font-size="14">🎥✨🎥</text>
        ${Array.from({ length: 7 }, (_, i) => `<circle cx="${40 + i * 40}" cy="138" r="8" fill="#2b1d3a"/>`).join("")}
      </svg>
      <p class="mini-sub">${synopsis ? synopsis : "The projector whirs; the reel threads itself; the crowd hushes like the whole of King Street holding its breath."}</p>
      <p class="tiny">${first ? "🍿 Fresh popcorn, the trailer reel spinning, and the usher has memorised your drink order. +2 🪙 — the projectionist respects a regular." : "🎬 The lights drop, the reel threads itself. Same seat, same sparkle — row F is yours forever."}</p>
      <button class="big-btn" id="rok">What. A. Film.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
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
        const nx = princessNextShowingText(); /* round 160: the usher reads the real clock too */
        toast(`🎟️ The usher peers through the glass: "${tonight}. Row F, centre — the good seats.${nx ? " " + nx : ""}"`);
        beep(523, 0.06, "triangle");
      }),
      /* round 80: with a stub in hand, the show is yours to watch */
      ...(st.done.cinemaTicket ? [spot(235, "🎬", "Use your ticket — tonight's show", watchTonight)] : []),
      spot(300, "📋", "Read tonight's listings board", () => {
        const nx = princessNextShowingText(); /* round 160: the board reads the real clock */
        toast(`🎬 Tonight at the Twin: ${tonight}.${nx ? " " + nx : ""}`);
        beep(440, 0.06, "triangle"); beep(554, 0.08, "sine", 0.04, 0.07);
      }),
      spot(407, "🎞️", "Watch the trailer reel", watchTrailerReel),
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
        /* round 334: New Year's week — the gallery hangs the countdown */
        if (nyeCountdown() !== null) {
          toast("🖼️ New Year's week at the Odeon Gallery: the new work is already up — countdown confetti, a maple-leaf midnight, and one canvas that is just a very confident gold streak. The Twin's love letter to Uptown's art scene, framed for the New Year.");
          heartBurst(inside.px, IFEET - 120); beep(587, 0.06, "triangle");
          return;
        }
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

  function timhortonsHotspots() {
    const st = GameAPI.state;
    const spot = (x, emoji, label, fn) => ({ x, emoji, label, fn });
    return [
      ifDoor("Step back onto King St"),
      /* round 238: the early-bird corner between the window seat and the soup */
      spot(212, "🕔", "Ask about the early birds", () => {
        const l = [
          "🕔 You ask about the early birds — 'see you at 5 AM too!' is practically the house greeting. The 109 King St N crew has heard it all.",
          "🕔 The 5 a.m. crowd nods at you: Double Doubles before the street wakes up. 'Fresh brew, made every 20 minutes' covers the whole morning.",
          "🕔 'Eggs 'til 4, buddy!' — and coffee 'til the timer says so. Tim's on King St N keeps its own hours.",
        ];
        toast(l[gardenI % l.length]); gardenI++;
        beep(440, 0.06, "triangle"); beep(554, 0.08, "triangle", 0.04, 0.08);
      }),
      spot(300, "🍲", "Smell the soup of the day", () => {
        toast("🍲 Cream of Broccoli today, with Canadian potato wedges on the side. The steam fogs the sneeze-guard a little.");
        beep(392, 0.06); beep(330, 0.08, "sine", 0.04, 0.07);
      }),
      spot(353, "🫖", "Share this two-top", () => shareTable("timhortons")),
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
      /* round 196: the two quiet corners of the room — window seat by the door, brew timer by the counter */
      spot(124, "🪟", "Take the window seat", () => {
        /* round 297: New Year's week from the window seat */
        if (nyeCountdown() !== null) {
          toast("🪟 New Year's week from Tim's window seat: King St's slow parade is already in party mode — fresh brew every 20 minutes, Timbits baked all day, and a Double Double standing by for the countdown.");
          beep(392, 0.06, "sine"); beep(494, 0.08, "sine", 0.05, 0.07);
          return;
        }
        toast("🪟 The window seat faces King St's slow parade — coffee at eye level, the whole street in your peripherals. Tim's best real estate is free.");
        beep(392, 0.06, "sine"); beep(494, 0.08, "sine", 0.05, 0.07);
      }),
      spot(550, "⏱️", "Check the brew timer", () => {
        toast("⏱️ Fresh brew, made every 20 minutes — the little timer by the counter is the only supervisor in here who never takes a break.");
        beep(523, 0.06, "triangle");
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

