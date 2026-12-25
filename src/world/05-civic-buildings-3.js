" height="410" rx="5" fill="${woodDk}"/>
    <rect x="53" y="158" width="62" height="236" rx="3" fill="#cfe8f7"/>
    <path d="M84 158 V394" stroke="${woodDk}" stroke-width="3"/>
    ${ifWeatherBits(55, 162, 58, 228)}
    <rect x="53" y="400" width="62" height="154" rx="3" fill="${wood}"/>
    <rect x="60" y="330" width="7" height="42" rx="3.5" fill="#ffd166"/>
    <text x="84" y="138" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="${woodDk}">KING ST S</text>
    <!-- 40th-anniversary poster & events, by the door -->
    <g>
      <rect x="140" y="128" width="70" height="120" rx="4" fill="#fffdf5" stroke="${green}" stroke-width="3"/>
      <text x="175" y="150" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="13" fill="${green}">40 YEARS</text>
      <text x="175" y="164" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="${woodDk}">1984 · 2024</text>
      <path d="M148 172 h54" stroke="${green}" stroke-width="1" opacity=".5"/>
      <text x="175" y="186" text-anchor="middle" font-family="Arial" font-size="6" fill="${woodDk}">May 11, 2024 party</text>
      <text x="175" y="196" text-anchor="middle" font-family="Arial" font-size="6" fill="${woodDk}">250+ visitors</text>
      <text x="175" y="212" text-anchor="middle" font-size="12">🏆</text>
      <text x="175" y="226" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#b8860b">WORDS WORTHY AWARD</text>
      <text x="175" y="238" text-anchor="middle" font-family="Arial" font-size="5.6" fill="${woodDk}">to a Canadian author</text>
      <text x="175" y="264" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">dozens of readings &amp; launches every year</text>
    </g>
    <!-- new arrivals & Canadian fiction table -->
    <g>
      <rect x="162" y="446" width="120" height="13" rx="3" fill="${wood}" stroke="${woodDk}" stroke-width="2"/>
      <rect x="170" y="459" width="9" height="56" fill="${woodDk}"/><rect x="267" y="459" width="9" height="56" fill="${woodDk}"/>
      <g transform="translate(180 424) rotate(-6)"><rect width="24" height="34" rx="2" fill="#d52b1e" stroke="rgba(0,0,0,.2)" stroke-width="1"/><path d="M4 8 h16 M4 14 h12" stroke="#fff" stroke-width="1.4" opacity=".8"/></g>
      <g transform="translate(210 422) rotate(4)"><rect width="24" height="34" rx="2" fill="${green}" stroke="rgba(0,0,0,.2)" stroke-width="1"/><path d="M4 8 h16 M4 14 h12" stroke="#fff" stroke-width="1.4" opacity=".8"/></g>
      <g transform="translate(240 424) rotate(-3)"><rect width="24" height="34" rx="2" fill="#31456e" stroke="rgba(0,0,0,.2)" stroke-width="1"/><path d="M4 8 h16 M4 14 h12" stroke="#ffd166" stroke-width="1.4" opacity=".8"/></g>
      <rect x="176" y="438" width="34" height="6" rx="1.5" fill="#7a1f2b"/><rect x="178" y="432" width="30" height="6" rx="1.5" fill="#41586e"/>
      <text x="222" y="412" text-anchor="middle" font-size="12">🍁</text>
      <text x="222" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">NEW ARRIVALS · CANADIAN FICTION</text>
      <text x="222" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">the best new fiction + a carefully considered backlist</text>
    </g>
    <!-- the top-notch mystery section -->
    <g>
      <rect x="300" y="330" width="90" height="212" rx="4" fill="${wood}" stroke="${woodDk}" stroke-width="3"/>
      ${[0, 1, 2, 3].map((r) => ["#31456e", "#5d3a6e", "#1f4d3a", "#7a1f2b", "#41586e"].map((c, i2) => spine(308 + i2 * 16, 352 + r * 48, r % 2 ? c : ["#5d3a6e", "#31456e", "#7a1f2b", "#1f4d3a", "#41586e"][i2])).join("")).join("")}
      ${[0, 1, 2].map((r) => `<rect x="304" y="${392 + r * 48}" width="82" height="5" fill="${woodDk}"/>`).join("")}
      <text x="345" y="320" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="11" fill="${lbl}">🕵️ MYSTERY</text>
      <text x="345" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">THE TOP-NOTCH MYSTERY SECTION</text>
      <text x="345" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">every new crime novel, shelf-ready</text>
    </g>
    <!-- children's reading nook -->
    <g>
      <ellipse cx="447" cy="565" rx="46" ry="13" fill="#e05780" opacity=".45"/>
      <rect x="408" y="470" width="80" height="46" rx="4" fill="${wood}" stroke="${woodDk}" stroke-width="2.5"/>
      ${["#4cc9f0", "#ffd166", "#06d6a0", "#ef476f"].map((c, i) => `<rect x="${414 + i * 18}" y="476" width="14" height="22" rx="2" fill="${c}" stroke="rgba(0,0,0,.2)" stroke-width="1"/>`).join("")}
      <ellipse cx="425" cy="552" rx="14" ry="8" fill="#4cc9f0"/><ellipse cx="452" cy="558" rx="14" ry="8" fill="#ffd166"/><ellipse cx="475" cy="550" rx="13" ry="8" fill="#06d6a0"/>
      <text x="447" y="462" text-anchor="middle" font-size="12">🧸</text>
      <text x="447" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">CHILDREN'S READING NOOK</text>
      <text x="447" y="580" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">curated picture books &amp; YA · one more story!</text>
    </g>
    <!-- special orders desk: the hard-to-find & the out-of-print -->
    <g>
      <rect x="505" y="470" width="84" height="13" rx="3" fill="${wood}" stroke="${woodDk}" stroke-width="2"/>
      <rect x="512" y="483" width="9" height="46" fill="${woodDk}"/><rect x="573" y="483" width="9" height="46" fill="${woodDk}"/>
      <rect x="516" y="452" width="30" height="18" rx="2" fill="#f2ead6" stroke="#d9c4a4" stroke-width="1.4"/><path d="M531 452 v18" stroke="#d9c4a4" stroke-width="1.2"/>
      <text x="568" y="466" text-anchor="middle" font-size="13">🔎</text>
      <rect x="546" y="502" width="28" height="16" rx="2" fill="#8a5a44" stroke="${woodDk}" stroke-width="1.6"/>
      <text x="547" y="440" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">📦 SPECIAL ORDERS</text>
      <text x="547" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">THE SPECIAL ORDERS DESK</text>
      <text x="547" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">hard-to-find &amp; out-of-print · 5M+ titles · holds for pickup</text>
    </g>
    <!-- book clubs corkboard -->
    <g>
      <rect x="600" y="300" width="64" height="124" rx="4" fill="#b98a5a" stroke="${woodDk}" stroke-width="3"/>
      <rect x="606" y="308" width="52" height="34" rx="2" fill="#fffdf5"/>
      <text x="632" y="318" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#31456e">BLOMKVIST</text>
      <text x="632" y="325" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#31456e">WANNABES</text>
      <text x="632" y="336" text-anchor="middle" font-family="Arial" font-size="4.6" fill="#4a3c28">2nd Thu · 7 pm</text>
      <rect x="606" y="348" width="52" height="34" rx="2" fill="#fffdf5"/>
      <text x="632" y="358" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#1f4d3a">SPEC-FICS</text>
      <text x="632" y="365" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#1f4d3a">&amp; CHILL</text>
      <text x="632" y="376" text-anchor="middle" font-family="Arial" font-size="4.6" fill="#4a3c28">last Wed · 7 pm</text>
      <rect x="606" y="388" width="52" height="28" rx="2" fill="#ffd166"/>
      <text x="632" y="399" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5.4" fill="#5d4433">20% OFF</text>
      <text x="632" y="409" text-anchor="middle" font-family="Arial" font-size="4.6" fill="#5d4433">orders of 6+ copies</text>
      <text x="632" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">BOOK CLUBS</text>
      <text x="632" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">Blomkvist Wannabes · Spec-Fics and Chill</text>
    </g>
    <!-- staff picks shelf -->
    <g>
      <rect x="678" y="352" width="78" height="7" fill="${wood}" stroke="${woodDk}" stroke-width="1.4"/>
      <rect x="678" y="404" width="78" height="7" fill="${wood}" stroke="${woodDk}" stroke-width="1.4"/>
      ${["#7a1f2b", "#31456e", "#1f4d3a", "#5d3a6e", "#b8860b", "#41586e"].map((c, i) => `<rect x="${682 + i * 12}" y="322" width="9" height="30" rx="1.5" fill="${c}" stroke="rgba(0,0,0,.18)" stroke-width="1"/>`).join("")}
      ${["#1f4d3a", "#5d3a6e", "#7a1f2b", "#31456e", "#41586e", "#b8860b"].map((c, i) => `<rect x="${682 + i * 12}" y="374" width="9" height="30" rx="1.5" fill="${c}" stroke="rgba(0,0,0,.18)" stroke-width="1"/>`).join("")}
      <text x="717" y="312" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">⭐ STAFF PICKS</text>
      <text x="717" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">STAFF PICKS &amp; REVIEWS</text>
      <text x="717" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">Chris · Alex · Sena · Jess · Sarah · Tom</text>
    </g>`;
  }

  function wordsWorthHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St S"),
      { x: 175, emoji: "🎂", label: "Read the 40th-anniversary poster", fn: () => {
          if (!st.done.wwEvents) { st.done.wwEvents = true; GameAPI.save(); addCoins(1); }
          toast("🎂 Dozens of readings, launches and talks every year, plus the in-store literary salon. On May 11, 2024 they celebrated 40 years with 250+ visitors and the Words Worthy Award to a Canadian author. +1 🪙");
          beep(392, 0.07, "triangle"); beep(494, 0.09, "triangle", 0.05, 0.08);
        } },
      { x: 225, emoji: "🍁", label: "Browse the new-arrivals table", fn: () => {
          if (!st.done.wwFiction) { st.done.wwFiction = true; GameAPI.save(); addCoins(1); }
          toast("🍁 Face-out tables of the best in new Canadian & international fiction, backed by a carefully considered backlist. Tell the staff what you're after and they'll pull it. +1 🪙");
        } },
      { x: 340, emoji: "🕵️", label: "Prowl the Mystery section", fn: () => {
          if (!st.done.wwMystery) { st.done.wwMystery = true; GameAPI.save(); addCoins(1); }
          toast("🕵️ The top-notch Mystery section — the one Words Worth is famous for. Every new crime novel, sorted by the only question that matters: 'would I stay up reading this?' +1 🪙");
        } },
      { x: 445, emoji: "🧸", label: "Sink into the children's nook", fn: () => {
          if (!st.done.wwKids) { st.done.wwKids = true; GameAPI.save(); addCoins(1); }
          toast("🧸 The children's reading nook: curated picture books and YA, cushions on the floor, and Sarah's standing 'one more story' pile. +1 🪙");
        } },
      { x: 545, emoji: "🔎", label: "Order the hard-to-find book", fn: () => {
          if (!st.done.wwRare) { st.done.wwRare = true; GameAPI.save(); addCoins(1); }
          toast("🔎 Special orders: the hard-to-find and the out-of-print. The catalogue reaches 5,000,000+ titles, and they'll hold your copy for pickup. +1 🪙");
        } },
      { x: 630, emoji: "📚", label: "Join a book club", fn: () => {
          if (!st.done.wwClubs) { st.done.wwClubs = true; GameAPI.save(); addCoins(1); }
          toast("📚 Blomkvist Wannabes — the men's crime-fiction club, 2nd Thursday 7 pm, location 'top secret'. Spec-Fics and Chill meets the last Wednesday. Book clubs get 20% off orders of 6+ copies. +1 🪙");
        } },
      { x: 715, emoji: "⭐", label: "Take a staff pick", fn: () => {
          if (!st.done.wwStaff) { st.done.wwStaff = true; GameAPI.save(); addCoins(1); }
          toast("⭐ Staff picks from Chris, Alex (queer fiction), Sena (manga), Jess (poetry), Sarah (kids) and Tom (fiction & sci-fi) — and the staff review books on the store blog. +1 🪙");
        } },
    ];
  }

  /* ---------------- Carry-On Comics & Books — 32 King St N (round 104) ---------------- */
  function openCarryOn() {
    showModal(`<div class="result"><div class="big-emoji">🦸📚</div>
      <h2>Carry-On Comics &amp; Books — 32 King St N</h2>
      <p class="mini-sub">Uptown's comic haven <b>since 1980</b> — 46 years of graphic novels, comics and collectibles, just across from Poppy's. Owned and run by <b>Andy Brast</b> for 35 of those years, with shop dog <b>Bella</b> on duty.</p>
      <p class="mini-sub">New releases on the spin rack, long boxes of back issues, a wall of graphic novels, POP! figurines (2 for $20 this week) — and they'll <b>order any comic for you</b>.</p>
      <button class="big-btn" id="in-carryon">🚪 Step into the comic shop</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="carryon-story">📜 46 years of Carry-On</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="carryon-fcbd">📅 Free Comic Book Day &amp; hours</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just window-shopping</button>
      <p class="tiny">Mon 12–5 · Tue 12–5 · Wed &amp; Thu 11–6 · Fri &amp; Sat 11–5 · Sun 12–4 · (519) 886-4267 · 4.7★ from 236 Google reviews.</p></div>`);
    $("#in-carryon").addEventListener("click", () => enterInterior("carryon"));
    $("#carryon-story").addEventListener("click", openCarryOnStory);
    $("#carryon-fcbd").addEventListener("click", openCarryOnFCBD);
    $("#rok").addEventListener("click", closeModal);
  }

  function openCarryOnStory() {
    showModal(`<div class="result">
      <h2>📜 46 Years of Carry-On</h2>
      <p class="mini-sub">32 King St N · the nostalgia shop that never needed an upgrade</p>
      <p>💥 <b>1980</b> — Carry-On Comics &amp; Books opens on King St N, across from Poppy's. Nearly half a century later, it's still the Tri-City area's one-stop shop for <b>vintage and new comics and collectibles</b> — and one of the best comic stores in Ontario, by its customers' argument.</p>
      <p>✏️ <b>No computer? On purpose.</b> — "We don't even have a computer," owner <b>Andy Brast</b> says with a shrug — he's run the place for 35 of its 46 years. "I write everything down on paper." The paper ledger knows every regular by name, and the staff remember you when you walk in.</p>
      <p>🐶 <b>Bella</b> — the shop dog is "the only thing here that isn't for sale." Thursdays are the favourite day: Bella lies in front of the fan and waits patiently for rubs, pats and cuddles.</p>
      <p>📰 <b>The smell of nostalgia</b> — shelves brim with graphic novels, stacks of boxes are weighed down with back issues, and sun-faded posters line the windows (protecting precious titles from the same light damage). It's the shop where Saturday afternoons were spent pouring over Judge Dredd, The Flash and Ghost Rider — and still are.</p>
      <p>🛎️ <b>The service</b> — they're happy to order any comic in for you, from single issues to full trades. 4.7★ from 236 Google reviews, and the reviews say it plainly: "they've been open for 40 years so they gotta be doing something right."</p>
      <button class="big-btn" id="rok">Forty-six years — and counting.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function openCarryOnFCBD() {
    showModal(`<div class="result">
      <h2>📅 Free Comic Book Day &amp; Hours</h2>
      <p class="mini-sub">32 King St N · Uptown Waterloo</p>
      <p>🦸 <b>Free Comic Book Day</b> — the first Saturday in May, every year: special-edition issues <b>given away</b>, and the line forms early, stretching out the door. Pick up your free issues, then let the staff talk you into a trade.</p>
      <p>🎭 <b>Collectibles</b> — POP! figurines and vintage toys; this week's deal: <b>2 for $20</b> on the originals that run $15–$17.</p>
      <p>🕰️ <b>Hours</b> — Mon 12–5 · Tue 12–5 · Wed &amp; Thu 11–6 · Fri &amp; Sat 11–5 · Sun 12–4.</p>
      <p class="tiny">(519) 886-4267 · 32 King St N, Waterloo · across from Poppy's Bagel &amp; Bakery (35 King St N).</p>
      <button class="big-btn" id="rok">See you in line — early.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function carryOnSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const wall = night ? "#1d2547" : "#2b3a67";
    const wall2 = night ? "#242e58" : "#354779";
    const wood = night ? "#3d2c1e" : "#6b4f33";
    const woodDk = night ? "#2e2116" : "#4f3a26";
    const lbl = night ? "#ffd98a" : "#ffe9c4";
    const sub = night ? "#c8d2ee" : "#dfe6f7";
    const comic = (x, y, c, w = 16, h = 22) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width="1"/><circle cx="${x + w / 2}" cy="${y + h / 3}" r="${w / 5}" fill="#fff" opacity=".85"/>`;
    return `
    <rect width="780" height="470" fill="${wall}"/>
    <rect y="380" width="780" height="90" fill="${wall2}" opacity=".5"/>
    <rect y="470" width="780" height="170" fill="${night ? "#221c14" : "#4a3b28"}"/>
    <path d="M0 520 h780 M0 570 h780 M130 470 v170 M270 470 v170 M410 470 v170 M550 470 v170 M690 470 v170" stroke="rgba(0,0,0,.22)" stroke-width="2.5"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.18)"/>
    <text x="390" y="46" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="22" fill="${lbl}">🦸 CARRY-ON COMICS &amp; BOOKS</text>
    <text x="390" y="70" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="${sub}">32 KING ST N · WATERLOO · SINCE 1980 · ACROSS FROM POPPY'S</text>
    <!-- door back onto King St N -->
    <rect x="46" y="150" width="76" height="410" rx="5" fill="${woodDk}"/>
    <rect x="53" y="158" width="62" height="236" rx="3" fill="#cfe8f7"/>
    <path d="M84 158 V394" stroke="${woodDk}" stroke-width="3"/>
    ${ifWeatherBits(55, 162, 58, 228)}
    <rect x="53" y="400" width="62" height="154" rx="3" fill="${wood}"/>
    <rect x="60" y="330" width="7" height="42" rx="3.5" fill="#ffd166"/>
    <text x="84" y="138" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="${woodDk}">KING ST N</text>
    <!-- new-releases spin rack -->
    <g>
      <rect x="186" y="300" width="8" height="180" fill="${woodDk}"/>
      ${[0, 1, 2, 3].map((i) => `<ellipse cx="190" cy="${320 + i * 42}" rx="34" ry="9" fill="${wood}" stroke="${woodDk}" stroke-width="2"/>${comic(170 + (i % 2) * 14, 300 + i * 42, ["#d52b1e", "#4361ee", "#06d6a0", "#ffd166"][i], 14, 18)}`).join("")}
      <rect x="158" y="270" width="64" height="20" rx="4" fill="#d52b1e"/>
      <text x="190" y="284" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#fff">NEW THIS WEEK</text>
      <text x="190" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">THE SPIN RACK</text>
      <text x="190" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">every new release, Tuesday onwards</text>
    </g>
    <!-- long boxes of back issues -->
    <g>
      ${[250, 292, 334].map((bx, i) => `<rect x="${bx}" y="440" width="36" height="60" rx="3" fill="#b98a5a" stroke="#8a5a44" stroke-width="2.5"/><path d="M${bx} 452 h36" stroke="#8a5a44" stroke-width="2"/>${comic(bx + 6, 428, ["#7a1f2b", "#31456e", "#1f4d3a"][i], 10, 16)}${comic(bx + 20, 430, ["#5d3a6e", "#b8860b", "#41586e"][i], 10, 14)}`).join("")}
      <text x="310" y="412" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">📦 LONG BOXES</text>
      <text x="310" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">BACK ISSUES · THE LONG BOXES</text>
      <text x="310" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">flip, flip, flip — the sound of a Saturday afternoon</text>
    </g>
    <!-- graphic novel wall -->
    <g>
      <rect x="360" y="300" width="96" height="200" rx="4" fill="${wood}" stroke="${woodDk}" stroke-width="3"/>
      ${[0, 1, 2].map((r) => Array.from({ length: 5 }, (_, c) => comic(368 + c * 17, 316 + r * 60, ["#d52b1e", "#4361ee", "#06d6a0", "#9a68e0", "#ffd166"][(r + c) % 5], 13, 40)).join("")).join("")}
      ${[0, 1].map((r) => `<rect x="364" y="${358 + r * 60}" width="88" height="5" fill="${woodDk}"/>`).join("")}
      <text x="408" y="288" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">GRAPHIC NOVELS</text>
      <text x="408" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">THE GRAPHIC-NOVEL WALL</text>
      <text x="408" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">sun-faded posters guard the windows' light</text>
    </g>
    <!-- collectibles & POP! shelf -->
    <g>
      <rect x="462" y="360" width="72" height="8" fill="${wood}" stroke="${woodDk}" stroke-width="1.6"/>
      <rect x="462" y="416" width="72" height="8" fill="${wood}" stroke="${woodDk}" stroke-width="1.6"/>
      ${["#ef476f", "#4cc9f0", "#ffd166", "#06d6a0"].map((c, i) => `<g><rect x="${468 + i * 16}" y="336" width="12" height="24" rx="4" fill="${c}" stroke="rgba(0,0,0,.25)"/><circle cx="${474 + i * 16}" cy="330" r="6" fill="${c}" stroke="rgba(0,0,0,.25)"/></g>`).join("")}
      ${["#9a68e0", "#f0705a", "#4361ee", "#e8a13c"].map((c, i) => `<rect x="${468 + i * 16}" y="392" width="12" height="24" rx="3" fill="${c}" stroke="rgba(0,0,0,.25)"/>`).join("")}
      <rect x="470" y="432" width="48" height="16" rx="3" fill="#ffd166"/>
      <text x="494" y="443" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#5d4433">2 FOR $20</text>
      <text x="498" y="318" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">🎭 POP! &amp; COLLECTIBLES</text>
      <text x="498" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">COLLECTIBLES · POP! FIGURINES</text>
      <text x="498" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">originals $15–$17 — this week 2 for $20</text>
    </g>
    <!-- Bella's corner: the shop dog, not for sale -->
    <g>
      <ellipse cx="576" cy="520" rx="34" ry="12" fill="#c0392b" opacity=".8"/>
      <ellipse cx="576" cy="506" rx="26" ry="12" fill="#8a5a44"/>
      <circle cx="556" cy="492" r="11" fill="#a5713b"/>
      <path d="M548 484 q-4 -8 2 -10 M562 482 q4 -8 -2 -10" stroke="#6b4230" stroke-width="3.5" fill="none"/>
      <circle cx="552" cy="490" r="1.8" fill="#2b2d42"/><circle cx="560" cy="490" r="1.8" fill="#2b2d42"/>
      <ellipse cx="556" cy="496" rx="3.5" ry="2.5" fill="#2b2d42"/>
      <path d="M600 502 q10 -4 8 -14" stroke="#6b4230" stroke-width="4" fill="none" stroke-linecap="round"/>
      <g><circle cx="612" cy="452" r="14" fill="none" stroke="#9aa2b5" stroke-width="2.5"/><path d="M612 440 v-8 M612 464 v8 M600 452 h-8 M624 452 h8 M604 444 l-6 -6 M620 460 l6 6 M620 444 l6 -6 M604 460 l-6 6" stroke="#9aa2b5" stroke-width="2"/><rect x="609" y="466" width="6" height="30" fill="#9aa2b5"/></g>
      <text x="578" y="424" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">🐶 BELLA — NOT FOR SALE</text>
      <text x="578" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">BELLA'S CORNER · BY THE FAN</text>
      <text x="578" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">Thursdays: rubs, pats and cuddles, patiently awaited</text>
    </g>
    <!-- Free Comic Book Day poster on the wall -->
    <g>
      <rect x="636" y="150" width="64" height="110" rx="4" fill="#fffdf5" stroke="#d52b1e" stroke-width="3"/>
      <text x="668" y="172" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#d52b1e">FREE COMIC</text>
      <text x="668" y="182" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#d52b1e">BOOK DAY</text>
      <text x="668" y="198" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#2b3a67">FIRST SATURDAY</text>
      <text x="668" y="208" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#2b3a67">IN MAY</text>
      <text x="668" y="224" text-anchor="middle" font-family="Arial" font-size="5.8" fill="#4a3c28">special issues —</text>
      <text x="668" y="233" text-anchor="middle" font-family="Arial" font-size="5.8" fill="#4a3c28">given away!</text>
      <text x="668" y="248" text-anchor="middle" font-size="11">🦸</text>
      <text x="668" y="284" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">the line forms early, out the door</text>
    </g>
    <!-- Andy's counter: no computer, just paper -->
    <g>
      <rect x="700" y="430" width="72" height="70" rx="4" fill="${wood}" stroke="${woodDk}" stroke-width="3"/>
      <rect x="706" y="414" width="34" height="16" rx="2" fill="#f2ead6" stroke="#d9c4a4" stroke-width="1.4"/><path d="M723 414 v16" stroke="#d9c4a4" stroke-width="1.2"/>
      <path d="M748 424 l14 -10" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/>
      <rect x="708" y="382" width="56" height="18" rx="3" fill="#2b3a67" stroke="#ffd166" stroke-width="1.5"/>
      <text x="736" y="394" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#ffd166">ORDER ANY COMIC</text>
      <text x="736" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">ANDY'S PAPER LEDGER</text>
      <text x="736" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">"we don't even have a computer"</text>
    </g>`;
  }

  function carryOnHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St N"),
      { x: 190, emoji: "🆕", label: "Check the new-releases rack", fn: () => {
          if (!st.done.coNew) { st.done.coNew = true; GameAPI.save(); addCoins(1); }
          toast("🦸 New this week: the spin rack holds every new release — Judge Dredd trades, The Flash, Ghost Rider and whatever else came in Tuesday. +1 🪙");
          beep(392, 0.07, "triangle"); beep(494, 0.09, "triangle", 0.05, 0.08);
        } },
      { x: 310, emoji: "📦", label: "Flip through the long boxes", fn: () => {
          if (!st.done.coBoxes) { st.done.coBoxes = true; GameAPI.save(); addCoins(1); }
          toast("📦 The long boxes: stacks weighed down with back issues. Flip, flip, flip — that's the sound of a Saturday afternoon in Uptown. +1 🪙");
        } },
      { x: 408, emoji: "📚", label: "Scan the graphic-novel wall", fn: () => {
          if (!st.done.coGN) { st.done.coGN = true; GameAPI.save(); addCoins(1); }
          toast("📚 The graphic-novel wall runs the length of the shop — and sun-faded posters line the windows, protecting precious titles from the same light damage. +1 🪙");
        } },
      { x: 498, emoji: "🎭", label: "Eye the POP! figurines", fn: () => {
          if (!st.done.coPOP) { st.done.coPOP = true; GameAPI.save(); addCoins(1); }
          toast("🎭 Collectibles & POP! figurines — this week: 2 for $20 on the originals that run $15–$17. The case is glass; the prices are not. +1 🪙");
        } },
      { x: 578, emoji: "🐶", label: "Pet Bella, the shop dog", fn: () => {
          if (!st.done.coBella) { st.done.coBella = true; GameAPI.save(); addCoins(1); }
          toast("🐶 Bella is 'the only thing here that isn't for sale.' Thursdays she lies in front of the fan and waits patiently for rubs, pats and cuddles. You give her all three. +1 🪙");
          heartBurst(inside.px, IFEET - 120);
        } },
      { x: 668, emoji: "📅", label: "Read the Free Comic Book Day poster", fn: () => {
          if (!st.done.coFCBD) { st.done.coFCBD = true; GameAPI.save(); addCoins(1); }
          toast("📅 Free Comic Book Day — the first Saturday in May: special-edition issues given away, and the line forms early, stretching out the door. +1 🪙");
        } },
      { x: 736, emoji: "✏️", label: "Ask Andy to order a comic", fn: () => {
          if (!st.done.coLedger) { st.done.coLedger = true; GameAPI.save(); addCoins(1); }
          toast("✏️ 'We don't even have a computer,' Andy says with a shrug. 'I write everything down on paper.' The ledger knows every regular by name — and they'll order any comic for you. +1 🪙");
        } },
    ];
  }

  /* ---------------- Poppy's Bagel & Bakery — 35 King St N (round 105) ---------------- */
  function openPoppy() {
    showModal(`<div class="result"><div class="big-emoji">🥯👵</div>
      <h2>Poppy's Bagel &amp; Bakery — 35 King St N</h2>
      <p class="mini-sub">Family-run and <b>hand-rolling Montreal-style bagels</b> — kettle-boiled, deck-baked, <b>oven-to-table</b>. The queue moves fast and the coffee is bottomless.</p>
      <p class="mini-sub">Chalk today's <b>feature bagel</b> on the board, pick your schmears, and take the Lox or the Wake and Bake to go — or eat it warm on the bench outside.</p>
      <button class="big-btn" id="in-poppy">🚪 Step into the bakery</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="poppy-menu">🥯 The bagel board</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="poppy-late">🌙 Late nights &amp; the second counter</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just window-shopping</button>
      <p class="tiny">Sun 8:30–3 · Mon–Thu 7:30–5 · Fri–Sat 7:30–5, plus late Fri &amp; Sat 11:30 PM–3 AM · (519) 886-9686.</p></div>`);
    $("#in-poppy").addEventListener("click", () => enterInterior("poppy"));
    $("#poppy-menu").addEventListener("click", openPoppyMenu);
    $("#poppy-late").addEventListener("click", openPoppyLate);
    $("#rok").addEventListener("click", closeModal);
  }

  function openPoppyMenu() {
    showModal(`<div class="result">
      <h2>🥯 The Bagel Board</h2>
      <p class="mini-sub">35 King St N · hand-rolled, Montreal-style, oven-to-table</p>
      <p>🗓️ <b>Feature bagel, every day</b> — Mon: dill/cheddar/asiago · Tue: pretzel · Wed: caramelized onion &amp; rosemary · Thu: apple pie · Fri: jalapeño cheddar · Sat &amp; Sun: baker's choice.</p>
      <p>🐟 <b>The Lox</b> — cold-smoked salmon, red onion, capers, pickles and dill on a fresh bagel; ask for the <b>jalapeño schmear</b> and it gets interesting.</p>
      <p>🍳 <b>Wake and Bake</b> — fried egg, caramelized onions, tomato, spinach and cheddar on a bagel with <b>bacon schmear</b>. Breakfast that fixes anything.</p>
      <p>🫓 <b>The Mama</b> — any bagel, any schmear, the way the family eats it. And the classic pairing: a <b>blueberry bagel</b> with <b>cinnamon brown sugar cream cheese</b>.</p>
      <p>⭐ <b>"The Kyrie"</b> — the bagel TOQUE couldn't stop raving about. Ask at the counter; the family-run crew loves a challenge.</p>
      <button class="big-btn" id="rok">Come hungry.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function openPoppyLate() {
    showModal(`<div class="result">
      <h2>🌙 Late Nights &amp; the Second Counter</h2>
      <p class="mini-sub">35 King St N · Uptown Waterloo</p>
      <p>🦉 <b>Friday &amp; Saturday, 11:30 PM – 3 AM</b> — while King Street is still humming, Poppy's oven stays lit. Bagels for the night owls: the walk home starts with something warm in your hands.</p>
      <p>🛍️ <b>Second counter: Conestoga Mall, 550 King St N</b> — the bagels go north, too. Same hand-rolling, same schmears, mall hours.</p>
      <p>🕰️ <b>Hours</b> — Sun 8:30–3 · Mon–Thu 7:30–5 · Fri–Sat 7:30–5, plus the late window Fri &amp; Sat 11:30 PM–3 AM.</p>
      <p class="tiny">(519) 886-9686 · 35 King St N, Waterloo · N2J 2W9 · family-run, Montreal-style, oven-to-table.</p>
      <button class="big-btn" id="rok">See you at 3 AM.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function poppySvg() {
    const st = GameAPI.state;
    const night = st.night;
    const wall = night ? "#4a3626" : "#f2e4c9";
    const wall2 = night ? "#5a4430" : "#e8d6b6";
    const wood = night ? "#3d2c1e" : "#8a5a44";
    const woodDk = night ? "#2e2116" : "#5d3a2a";
    const lbl = night ? "#ffd98a" : "#5a4636";
    const sub = night ? "#e8d6b6" : "#7a6248";
    const bagel = (x, y, r = 7, c = "#d9a05b", hole = wall2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="rgba(0,0,0,.2)" stroke-width="1"/><circle cx="${x}" cy="${y}" r="${(r * 0.32).toFixed(1)}" fill="${hole}"/>`;
    return `
    <rect width="780" height="470" fill="${wall}"/>
    <rect y="380" width="780" height="90" fill="${wall2}" opacity=".5"/>
    <rect y="470" width="780" height="170" fill="${night ? "#221c14" : "#4a3b28"}"/>
    <path d="M0 520 h780 M0 570 h780 M130 470 v170 M270 470 v170 M410 470 v170 M550 470 v170 M690 470 v170" stroke="rgba(0,0,0,.22)" stroke-width="2.5"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.18)"/>
    <text x="390" y="46" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="21" fill="${lbl}">🥯 POPPY'S BAGEL &amp; BAKERY</text>
    <text x="390" y="70" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="${sub}">35 KING ST N · WATERLOO · MONTREAL-STYLE · OVEN-TO-TABLE</text>
    <!-- door back onto King St N -->
    <rect x="46" y="150" width="76" height="410" rx="5" fill="${woodDk}"/>
    <rect x="53" y="158" width="62" height="236" rx="3" fill="#cfe8f7"/>
    <path d="M84 158 V394" stroke="${woodDk}" stroke-width="3"/>
    ${ifWeatherBits(55, 162, 58, 228)}
    <rect x="53" y="400" width="62" height="154" rx="3" fill="${wood}"/>
    <rect x="60" y="330" width="7" height="42" rx="3.5" fill="#ffd166"/>
    <text x="84" y="138" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="${woodDk}">KING ST N</text>
    <!-- deck oven: oven-to-table -->
    <g>
      <rect x="150" y="330" width="80" height="150" rx="6" fill="${night ? "#33241a" : "#6b4a35"}" stroke="${woodDk}" stroke-width="3"/>
      <path d="M162 400 A28 28 0 0 1 218 400 V452 H162 Z" fill="${night ? "#1d130c" : "#3d2c1e"}"/>
      <path d="M166 402 A24 24 0 0 1 214 402 V448 H166 Z" fill="#e8632a" opacity="${night ? ".9" : ".55"}"/>
      ${bagel(180, 436, 6, "#f0b46a", night ? "#1d130c" : "#3d2c1e")}${bagel(196, 438, 6, "#f0b46a", night ? "#1d130c" : "#3d2c1e")}
      <rect x="158" y="344" width="64" height="18" rx="3" fill="#5d3a2a"/>
      <text x="190" y="356" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#ffd166">DECK OVEN</text>
      <text x="190" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">OVEN-TO-TABLE</text>
      <text x="190" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">kettle-boiled, deck-baked, straight to the counter</text>
    </g>
    <!-- the schmear wall -->
    <g>
      <rect x="270" y="300" width="80" height="8" fill="${wood}" stroke="${woodDk}" stroke-width="1.6"/>
      <rect x="270" y="356" width="80" height="8" fill="${wood}" stroke="${woodDk}" stroke-width="1.6"/>
      ${["#fdf6ec", "#fdf6ec", "#ffd9e8", "#e8f4e0", "#fff3c4"].map((c, i) => `<g><rect x="${276 + i * 14}" y="330" width="11" height="26" rx="3" fill="${c}" stroke="rgba(0,0,0,.2)"/><rect x="${276 + i * 14}" y="326" width="11" height="5" rx="2" fill="#d52b1e"/></g>`).join("")}
      ${["#fdf6ec", "#ffe9c4", "#e0e8f4", "#f4e0e8", "#fffdf5"].map((c, i) => `<g><rect x="${276 + i * 14}" y="386" width="11" height="26" rx="3" fill="${c}" stroke="rgba(0,0,0,.2)"/><rect x="${276 + i * 14}" y="382" width="11" height="5" rx="2" fill="#1f6f54"/></g>`).join("")}
      <text x="310" y="288" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">🧈 THE SCHMEAR WALL</text>
      <text x="310" y="432" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#b3567a">⭐ cinnamon brown sugar — house pride</text>
      <text x="310" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">SCHMEAR WALL</text>
      <text x="310" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">plain · scallion · jalapeño · cinnamon brown sugar</text>
    </g>
    <!-- feature-bagel chalkboard & display case -->
    <g>
      <rect x="368" y="120" width="80" height="112" rx="4" fill="#2b3a2e" stroke="${woodDk}" stroke-width="3"/>
      <text x="408" y="138" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7.5" fill="#ffd166">FEATURE BAGEL</text>
      <text x="408" y="152" text-anchor="middle" font-family="Arial" font-size="5.4" fill="#f2ead6">MON dill·cheddar·asiago</text>
      <text x="408" y="161" text-anchor="middle" font-family="Arial" font-size="5.4" fill="#f2ead6">TUE pretzel</text>
      <text x="408" y="170" text-anchor="middle" font-family="Arial" font-size="5.4" fill="#f2ead6">WED onion·rosemary</text>
      <text x="408" y="179" text-anchor="middle" font-family="Arial" font-size="5.4" fill="#f2ead6">THU apple pie</text>
      <text x="408" y="188" text-anchor="middle" font-family="Arial" font-size="5.4" fill="#f2ead6">FRI jalapeño cheddar</text>
      <text x="408" y="197" text-anchor="middle" font-family="Arial" font-size="5.4" fill="#f2ead6">SAT·SUN baker's choice</text>
      <text x="408" y="216" text-anchor="middle" font-size="10">🥯</text>
      <rect x="360" y="380" width="96" height="100" rx="5" fill="#cfe8f7" opacity=".8" stroke="${woodDk}" stroke-width="3"/>
      <path d="M360 430 h96" stroke="${woodDk}" stroke-width="2"/>
      ${[0, 1, 2, 3].map((i) => bagel(378 + i * 20, 408, 7, ["#d9a05b", "#c98d4d", "#e0b070", "#b8834a"][i])).join("")}
      ${[0, 1, 2, 3].map((i) => bagel(378 + i * 20, 456, 7, ["#e0b070", "#d9a05b", "#b8834a", "#c98d4d"][i])).join("")}
      <text x="408" y="368" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">THE DISPLAY CASE</text>
      <text x="408" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">FEATURE-OF-THE-DAY BOARD</text>
      <text x="408" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">a new feature bagel chalked up every single day</text>
    </g>
    <!-- the sandwich counter: The Lox & Wake and Bake -->
    <g>
      <rect x="462" y="420" width="72" height="60" rx="4" fill="${wood}" stroke="${woodDk}" stroke-width="3"/>
      <rect x="466" y="388" width="64" height="26" rx="3" fill="#3d2c1e" stroke="#e8a13c" stroke-width="1.4"/>
      <text x="498" y="398" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#ffd166">THE LOX</text>
      <text x="498" y="408" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#ffd166">WAKE AND BAKE</text>
      ${bagel(482, 448, 9, "#d9a05b")}${bagel(514, 448, 9, "#d9a05b")}
      <ellipse cx="482" cy="444" rx="7" ry="3" fill="#f08a7a"/><ellipse cx="514" cy="444" rx="7" ry="3" fill="#f6c453"/>
      <circle cx="514" cy="441" r="3.4" fill="#fffdf5"/><circle cx="514" cy="441" r="1.6" fill="#f6a01d"/>
      <text x="498" y="352" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="${lbl}">🥪 THE COUNTER</text>
      <text x="498" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">THE LOX &amp; WAKE AND BAKE</text>
      <text x="498" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">cold-smoked salmon · fried egg &amp; bacon schmear</text>
    </g>
    <!-- the late window: Fri & Sat 11:30 PM – 3 AM -->
    <g>
      <rect x="546" y="150" width="64" height="150" rx="4" fill="${night ? "#1d2547" : "#2b3a67"}" stroke="${woodDk}" stroke-width="3"/>
      <circle cx="592" cy="182" r="11" fill="#f6f2e6"/><circle cx="588" cy="179" r="9" fill="${night ? "#1d2547" : "#2b3a67"}"/>
      ${[[556, 170], [566, 196], [600, 210], [558, 230], [596, 246]].map(([sx, sy]) => `<circle cx="${sx}" cy="${sy}" r="1.2" fill="#fff" opacity=".9"/>`).join("")}
      <text x="578" y="266" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#ffd166">FRI &amp; SAT</text>
      <text x="578" y="276" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#ffd166">11:30 PM–3 AM</text>
      <text x="578" y="288" text-anchor="middle" font-family="Arial" font-size="5.4" fill="#c8d2ee">oven stays lit</text>
      <text x="578" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">THE LATE WINDOW</text>
      <text x="578" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">bagels for the night owls of King Street</text>
    </g>
    <!-- second counter: Conestoga Mall -->
    <g>
      <rect x="636" y="330" width="64" height="110" rx="4" fill="#fffdf5" stroke="#1f6f54" stroke-width="3"/>
      <text x="668" y="352" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#1f6f54">SECOND COUNTER</text>
      <text x="668" y="364" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#1f6f54">CONESTOGA MALL</text>
      <text x="668" y="376" text-anchor="middle" font-family="Arial" font-size="6" fill="#5a4636">550 KING ST N</text>
      <text x="668" y="398" text-anchor="middle" font-size="13">🛍️</text>
      <text x="668" y="418" text-anchor="middle" font-family="Arial" font-size="5.4" fill="#7a6248">the bagels go north, too</text>
      <text x="668" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">THE SECOND COUNTER</text>
      <text x="668" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">Conestoga Mall · 550 King St N · mall hours</text>
    </g>
    <!-- the family corner -->
    <g>
      <rect x="708" y="196" width="56" height="70" rx="3" fill="${wood}" stroke="${woodDk}" stroke-width="3"/>
      <rect x="714" y="202" width="44" height="58" rx="2" fill="#fdf6ec"/>
      <circle cx="726" cy="220" r="6" fill="#e8b88a"/><circle cx="740" cy="218" r="7" fill="#e8b88a"/><circle cx="752" cy="222" r="5" fill="#e8b88a"/>
      <path d="M718 248 q10 -12 20 0 q10 -12 20 0" stroke="#8a5a44" stroke-width="2.5" fill="none"/>
      <rect x="706" y="330" width="60" height="150" rx="4" fill="${wood}" stroke="${woodDk}" stroke-width="3"/>
      <rect x="712" y="344" width="48" height="20" rx="3" fill="#fffdf5" stroke="#b3567a" stroke-width="1.4"/>
      <text x="736" y="352" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5.6" fill="#b3567a">⭐ "THE KYRIE"</text>
      <text x="736" y="360" text-anchor="middle" font-family="Arial" font-size="4.8" fill="#5a4636">TOQUE's fave</text>
      ${bagel(724, 396, 7)}${bagel(748, 396, 7)}
      <text x="736" y="316" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="${lbl}">FAMILY-RUN</text>
      <text x="736" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">THE FAMILY CORNER</text>
      <text x="736" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">The Mama: any bagel, any schmear — the way the family eats it</text>
    </g>`;
  }

  function poppyHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St N"),
      { x: 190, emoji: "🔥", label: "Watch the deck oven", fn: () => {
          if (!st.done.poOven) { st.done.poOven = true; GameAPI.save(); addCoins(1); }
          toast("🔥 Oven-to-table: Poppy's hand-rolls Montreal-style bagels — kettle-boiled, deck-baked, straight from the oven to the counter. +1 🪙");
          beep(392, 0.07, "triangle"); beep(494, 0.09, "triangle", 0.05, 0.08);
        } },
      { x: 310, emoji: "🧈", label: "Browse the schmear wall", fn: () => {
          if (!st.done.poSchmear) { st.done.poSchmear = true; GameAPI.save(); addCoins(1); }
          toast("🧈 The schmear wall: plain, scallion, jalapeño — and the house pride, cinnamon brown sugar cream cheese, which demands a blueberry bagel. +1 🪙");
        } },
      { x: 408, emoji: "🥯", label: "Read today's feature bagel", fn: () => {
          if (!st.done.poFeature) { st.done.poFeature = true; GameAPI.save(); addCoins(1); }
          toast("🥯 Chalked fresh daily: dill/cheddar/asiago Monday, pretzel Tuesday, caramelized onion & rosemary Wednesday, apple pie Thursday, jalapeño cheddar Friday, baker's choice Saturday & Sunday. +1 🪙");
        } },
      { x: 498, emoji: "🥪", label: "Order The Lox or Wake and Bake", fn: () => {
          if (!st.done.poLox) { st.done.poLox = true; GameAPI.save(); addCoins(1); }
          toast("🥪 The Lox — cold-smoked salmon, red onion, capers, pickles, dill (ask for the jalapeño schmear) — and the Wake and Bake: fried egg, caramelized onions, tomato, spinach, cheddar, bacon schmear. +1 🪙");
        } },
      { x: 578, emoji: "🌙", label: "Check the late-night window", fn: () => {
          if (!st.done.poLate) { st.done.poLate = true; GameAPI.save(); addCoins(1); }
          toast("🌙 Friday & Saturday, 11:30 PM – 3 AM: while King Street is still humming, Poppy's oven stays lit. Bagels for the night owls. +1 🪙");
        } },
      { x: 668, emoji: "🛍️", label: "Read about the second counter", fn: () => {
          if (!st.done.poMall) { st.done.poMall = true; GameAPI.save(); addCoins(1); }
          toast("🛍️ Poppy's runs a second counter at Conestoga Mall, 550 King St N — same hand-rolling, same schmears, mall hours. +1 🪙");
        } },
      { x: 736, emoji: "⭐", label: "Ask about 'The Kyrie'", fn: () => {
          if (!st.done.poFamily) { st.done.poFamily = true; GameAPI.save(); addCoins(1); }
          toast("⭐ 'The Kyrie' — the bagel TOQUE couldn't stop raving about. Family-run to the core: The Mama is any bagel, any schmear, the way the family eats it. +1 🪙");
        } },
    ];
  }

  /* ---------------- 1858 Caesar Bar — 90 King St N (round 106) ---------------- */
  function openCaesar1858() {
    showModal(`<div class="result"><div class="big-emoji">🍹🇨🇦</div>
      <h2>1858 Caesar Bar — 90 King St N</h2>
      <p class="mini-sub">Home of <b>Canada's national cocktail</b> — <b>48 Signature Caesars</b>, or <b>Build Your Own</b> down to the rim, the garnish skewer and every flavour in between. Cocktails | Beers | Food.</p>
      <p class="mini-sub">Owned by <b>Piper &amp; Libby Walker</b>, opened October 2025 in the former Harmony Lunch spot — nicely renovated interior, a patio, and an upstairs lounge that becomes a holiday lounge every December.</p>
      <button class="big-btn" id="in-caesar1858">🚪 Step into the bar</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="caesar-menu">🍹 More than Caesars</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="caesar-happy">🎉 Happy hour &amp; events</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just window-shopping</button>
      <p class="tiny">Mon–Wed 11:30–9 · Thu 11:30–10 · Fri–Sat 11:30–11 · Sun 11:30–8 · 548-889-5774 · 4.7★ from 219 Google reviews.</p></div>`);
    $("#in-caesar1858").addEventListener("click", () => enterInterior("caesar1858"));
    $("#caesar-menu").addEventListener("click", openCaesarMenu);
    $("#caesar-happy").addEventListener("click", openCaesarHappy);
    $("#rok").addEventListener("click", closeModal);
  }

  function openCaesarMenu() {
    showModal(`<div class="result">
      <h2>🍹 More Than Caesars</h2>
      <p class="mini-sub">90 King St N · Canada's #1 Caesar Bar</p>
      <p>🍹 <b>48 Signature Caesars</b> — or <b>Build Your Own</b>: "being able to build your own Caesar and choose everything down to the rim and every garnish in between" is the house specialty. A few of the 48: <b>Korean Beef</b> (spicy) · <b>Feeling Dill</b> · <b>Bacon Bomb</b> · <b>Scorpion</b> (scorpion tabasco meets habanero elixir — extra hot) · <b>Lucky Irish</b> (smoked meat &amp; Jameson) · <b>Breakie</b> (bacon, egg &amp; sausage) · <b>Smashville</b> (chicken wings &amp; spiced rum) · <b>Maple BBQ</b> (maple bacon whiskey) · <b>Smokehouse</b> (cheese, beef skewer, bacon) · <b>Beet Drop</b> (fully vegan) · <b>Aussie</b> (a shrimpy on the rim) · <b>Booberry</b> · <b>Everything Caesar</b> — and the <b>1858 Flight</b>, a new flight every month, $18.58.</p>
      <p>🦀 <b>The Big One — $120</b>: snow crab legs, a lobster tail, chicken wings, a giant pretzel and skewers of meat — up to 45 minutes to assemble, and it arrives in a massive souvenir mug while the lights dim, a sparkler is lit and AC/DC's <i>Thunderstruck</i> blasts over the speakers.</p>
      <p>🍟 <b>The kitchen</b> — the famous <b>dill fries</b> (or tater tots), breaded mozzarella ravioli, Brazilian cheese balls, and <b>Wing Wednesday</b>: a pound of naked or dusted wings, fries and a canned pop in one combo, with free glassware to take home. A dedicated fryer keeps it gluten-free/celiac friendly.</p>
      <p>🛍️ <b>The retail shelf</b> — 1858 elixirs, rimmers and rimmer trays to build Caesars at home, plus hoodies and crewnecks.</p>
      <button class="big-btn" id="rok">Sláinte — or should we say, Cheers?</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function openCaesarHappy() {
    showModal(`<div class="result">
      <h2>🎉 Happy Hour &amp; Events</h2>
      <p class="mini-sub">90 King St N · every single day, twice</p>
      <p>🍸 <b>Happy hour: 4:30–6:30 PM &amp; 8:00 PM–close, every day</b> — $5 classic Caesars · $5 shots · $5 Cottage Springs · $5 red &amp; white wine · $6 pints &amp; tall boys · $8 margaritas, mimosas &amp; mojitos · <b>half off apps</b> (cauliflower bites, guac &amp; chips, jalapeño poppers, onion rings, mozzarella ravioli). And the double Caesar for $5 — "which is insane," say the regulars.</p>
      <p>🧠 <b>Trivia night</b> — Wednesdays at 7 PM: compete for 1858 gift cards, with a <b>secret menu</b> available exclusively on trivia nights, and happy hour before and after trivia. 🏒 <b>Leafs game nights</b> — rep your team, wear your jersey, get a free VIP shot. 🎧 DJ nights and live music round out the week.</p>
      <p>🎄 <b>Upstairs at 1858</b> — the holiday lounge is open throughout December: festive cocktails, cozy nights out and holiday gatherings. Reservations open early — the best dates go fast.</p>
      <p>🇨🇦 <b>The family</b> — 1858 Caesar Bar runs Waterloo, Collingwood, Charlottetown, Sauble Beach (back in 2027) and Blue Mountain, with Newmarket coming soon. Students: $5 Caesars all day Sunday.</p>
      <button class="big-btn" id="rok">See you at happy hour.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function caesarSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const wall = night ? "#33161f" : "#5d1a26";
    const wall2 = night ? "#3f1c27" : "#7a2233";
    const wood = night ? "#3d2c1e" : "#8a5a44";
    const woodDk = night ? "#2e2116" : "#5d3a2a";
    const lbl = night ? "#ffd98a" : "#ffe9c4";
    const sub = night ? "#e8c8d2" : "#f2d4dc";
    const glass = (x, y, rim, fill = "#d52b1e") => `<g><path d="M${x - 9} ${y} h18 l-3 34 h-12 Z" fill="${fill}" opacity=".85" stroke="rgba(0,0,0,.25)"/><rect x="${x - 10}" y="${y - 3}" width="20" height="4" rx="2" fill="${rim}"/></g>`;
    return `
    <rect width="780" height="470" fill="${wall}"/>
    <rect y="380" width="780" height="90" fill="${wall2}" opacity=".5"/>
    <rect y="470" width="780" height="170" fill="${night ? "#1d1114" : "#3d2417"}"/>
    <path d="M0 520 h780 M0 570 h780 M130 470 v170 M270 470 v170 M410 470 v170 M550 470 v170 M690 470 v170" stroke="rgba(0,0,0,.25)" stroke-width="2.5"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.2)"/>
    <text x="390" y="46" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="22" fill="${lbl}">🍹 1858 CAESAR BAR</text>
    <text x="390" y="70" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="${sub}">90 KING ST N · WATERLOO · CANADA'S #1 CAESAR BAR</text>
    <!-- door back onto King St N -->
    <rect x="46" y="150" width="76" height="410" rx="5" fill="${woodDk}"/>
    <rect x="53" y="158" width="62" height="236" rx="3" fill="#cfe8f7"/>
    <path d="M84 158 V394" stroke="${woodDk}" stroke-width="3"/>
    ${ifWeatherBits(55, 162, 58, 228)}
    <rect x="53" y="400" width="62" height="154" rx="3" fill="${wood}"/>
    <rect x="60" y="330" width="7" height="42" rx="3.5" fill="#ffd166"/>
    <text x="84" y="138" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="${woodDk}">KING ST N</text>
    <!-- build-your-own Caesar bar -->
    <g>
      <rect x="150" y="420" width="80" height="60" rx="4" fill="${wood}" stroke="${woodDk}" stroke-width="3"/>
      ${["#06d6a0", "#ffd166", "#ef476f", "#4cc9f0"].map((c, i) => `<g><rect x="${158 + i * 17}" y="398" width="12" height="20" rx="3" fill="#fdf6ec" stroke="rgba(0,0,0,.2)"/><rect x="${158 + i * 17}" y="392" width="12" height="7" rx="2" fill="${c}"/></g>`).join("")}
      <g><path d="M190 340 l0 52" stroke="#c9a227" stroke-width="2"/><circle cx="190" cy="336" r="5" fill="#ffd166"/><rect x="182" y="348" width="16" height="5" rx="2" fill="#b8834a"/><circle cx="186" cy="360" r="4" fill="#d52b1e"/><circle cx="194" cy="362" r="3.4" fill="#f6c453"/></g>
      ${glass(170, 300, "#06d6a0")}${glass(210, 300, "#ffd166")}
      <text x="190" y="284" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="${lbl}">RIMS · GARNISH · FLAVOUR</text>
      <text x="190" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">BUILD YOUR OWN CAESAR</text>
      <text x="190" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">choose everything down to the rim and every garnish in between</text>
    </g>
    <!-- the 48-signature wall -->
    <g>
      <rect x="268" y="300" width="84" height="8" fill="${wood}" stroke="${woodDk}" stroke-width="1.6"/>
      ${["#06d6a0", "#ffd166", "#ef476f", "#4cc9f0", "#9a68e0", "#f0705a", "#06d6a0", "#ffd166"].map((c, i) => glass(280 + i % 4 * 20, 258 + Math.floor(i / 4) * 56, c, ["#d52b1e", "#e8632a", "#b3271e", "#8a1f2b"][i % 4])).join("")}
      <rect x="272" y="380" width="76" height="22" rx="3" fill="#2b1d1a" stroke="#ffd166" stroke-width="1.4"/>
      <text x="310" y="394" text-anchor="middle" font-family="