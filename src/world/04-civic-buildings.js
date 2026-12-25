        const due = wplDue();
          st.wplBag.push({ t, due });
          GameAPI.save();
          if (!st.done.wplAv) { st.done.wplAv = true; addCoins(1); }
          toast(`💿 Borrowed: ${t} — a 3-week loan, same as books.`);
          beep(587, 0.07); beep(740, 0.09, "sine", 0.05, 0.1);
        } },
      { x: 570, emoji: "🧸", label: "Story time in the children's corner", fn: () => {
          const langs = ["English", "French", "Spanish", "Chinese", "Portuguese", "Russian", "Ukrainian", "Amharic"];
          if (!st.done.wplKids) { st.done.wplKids = true; GameAPI.save(); addCoins(1); }
          toast(`🧸 Story time! Today's board book gets read in ${langs[gardenI % langs.length]} — the kids' shelf stocks all of them, plus magnet tiles, blocks and one very serious stuffed bear.`);
          gardenI++;
          beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.05, 0.09);
        } },
      { x: 665, emoji: "🗺️", label: "Peek into the local history room", fn: () => {
          if (!st.done.wplHist) { st.done.wplHist = true; GameAPI.save(); addCoins(1); }
          toast("🗺️ The Ellis W. Little Local History Room: maps of Waterloo County, city directories older than your grandparents, and photos of Uptown before it was Uptown. Shh — reverently.");
        } },
      { x: 725, emoji: "🖥️", label: "Free computer & lend-a-cable", fn: () => {
          if (!st.done.wplPc) { st.done.wplPc = true; GameAPI.save(); addCoins(1); }
          toast("🖥️ Free public computers — no fee, ever — plus the lend-a-cable station: USB-C, Micro-B and Lightning cables to borrow. The light therapy lamp glows for grey winter days.");
        } },
    ];
  }

  /* ---------------- Ethel's Lounge — 114 King St N (round 93) ---------------- */
  const ETHELS_SPECIALS = [
    "🌮 Taco Tuesday — four hard-shell beef tacos, lettuce & cheese, $3.33 after 4 pm with a drink. Guacamole or refried beans +$2.",
    "🍔 Burger Monday — a house burger with a drink for $10.",
    "🍗 Wing Ding Wednesday — a pound of brined, smoked, grill-finished wings for $11 after 4 pm. Never fried, never fried twice.",
    "🍝 Meatloaf Thursday — lunch $14, dinner $18: mashed potatoes and beef-mushroom gravy. 'Better than your mom's, but don't tell her.'",
    "🎲 Wildcard Friday — the board decides. That's the point.",
    "🍖 Sunday pulled pork from 5 pm — piled on cheese nachos, a quesadilla or a kaiser with creamy slaw & jalapeño — $11. Trivia at 7!",
  ];

  function openEthels() {
    showModal(`<div class="result"><div class="big-emoji">🍺✨</div>
      <h2>Ethel's Lounge — 114 King St N</h2>
      <p class="mini-sub">Legendary since 1994. The neon sign with the tipped martini glass was rescued from Ethel's, a Detroit R&B & soul club — and everything inside is made from scratch: house-smoked pulled pork and brisket, wings that are never fried, and a patio everyone in Uptown loves. Open 11 am daily, late every night.</p>
      <button class="big-btn" id="in-ethels">🚪 Step inside the lounge</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="ethels-menu">📋 See the menu &amp; prices</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="ethels-events">🎲 Trivia, live music &amp; hours</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just window-shopping</button></div>`);
    $("#in-ethels").addEventListener("click", () => enterInterior("ethels"));
    $("#ethels-menu").addEventListener("click", openEthelsMenu);
    $("#ethels-events").addEventListener("click", openEthelsEvents);
    $("#rok").addEventListener("click", closeModal);
  }

  function openEthelsMenu() {
    showModal(`<div class="result">
      <h2>🍺 Ethel's Lounge Menu</h2>
      <p class="mini-sub">114 King St North · made from scratch since 1994</p>
      <p>🍖 <b>Smokehouse</b> — pulled pork & beef brisket smoked in-house. Brisket sandwich $19. Saturday is rib night from 5 pm.</p>
      <p>🍗 <b>Wings</b> — brined, smoked and finished on the grill, never fried. Six for $15.50; wing night Wednesday, a pound for $12.</p>
      <p>🌮 <b>Tex-Mex</b> — antojitos, quesadillas, taquitos, enchiladas & build-your-own burrito bowls $14.50–$17. Pulled pork nachos from $20 — the reviewers' favourite.</p>
      <p>🍔 <b>Burgers & pizza</b> — house-made burgers from $16 · 12-inch pizza $16.</p>
      <p>🍳 <b>Weekend breakfast</b> — Saturdays, Sundays & holiday Mondays 11 am–3 pm, plates from $10. $6 kids' menu · gluten-free choices.</p>
      <p class="tiny">Daily specials: Burger Monday $10 · Taco Tuesday $3.33 · Wing Ding Wednesday $11 · Meatloaf Thursday $14/$18 · Wildcard Friday · Sunday pulled pork $11. 519-725-2361.</p>
      <button class="big-btn" id="rok">Mmm — nachos, please.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function openEthelsEvents() {
    showModal(`<div class="result">
      <h2>🎲 Trivia, Music & Hours</h2>
      <p class="mini-sub">114 King St N · 519-725-2361 · wheelchair accessible · parking out back</p>
      <p>🧠 <b>Sunday Night Trivia</b> — 7–9 pm, hosted by Randy. Pulled pork special from 5 pm. Reservations recommended.</p>
      <p>🎶 <b>Live music every Wednesday</b> — 7:30–10:30 pm on wing night. Turk & The Hobbits play every third Wednesday.</p>
      <p>🕚 <b>Hours</b> — Sun & Mon 11 am–midnight · Tue–Thu 11 am–1 am · Fri & Sat 11 am–2 am.</p>
      <p>📖 <b>The sign's story</b> — Glenn salvaged the neon from Ethel's, the Eastside Detroit R&B & soul club run by Ethel herself with an iron fist. The club closed in the late '80s; the sign — and the name — were liberated shortly after.</p>
      <button class="big-btn" id="rok">See you at the bar.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function ethelsSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const wall = night ? "#6b5a2e" : "#f2d15e";
    const wood = night ? "#5a3a26" : "#7a4a2e";
    const woodDk = night ? "#46301f" : "#5d3823";
    const sticker = ["#e5533d", "#4361ee", "#06d6a0", "#ffd166", "#9a68e0", "#4cc9f0"];
    return `
    <rect width="780" height="470" fill="${wall}"/>
    <rect y="470" width="780" height="170" fill="${night ? "#4a4550" : "#b9c4b9"}"/>
    <path d="M0 520 h780 M0 570 h780 M120 470 v170 M260 470 v170 M400 470 v170 M540 470 v170 M680 470 v170" stroke="rgba(60,70,60,.18)" stroke-width="2.5"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.14)"/>
    <rect x="250" y="18" width="280" height="58" rx="10" fill="#1a1a2e" stroke="#3a3a45" stroke-width="3"/>
    <text x="390" y="48" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="24" fill="#ff6fa5">ETHEL'S LOUNGE</text>
    <text x="390" y="66" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#4cc9f0">114 KING ST N · LEGENDARY SINCE 1994</text>
    <!-- door back onto King St N -->
    <rect x="46" y="150" width="76" height="410" rx="5" fill="#5d3823"/>
    <rect x="53" y="158" width="62" height="236" rx="3" fill="#cfe8f7"/>
    <path d="M84 158 V394" stroke="#5d3823" stroke-width="3"/>
    ${ifWeatherBits(55, 162, 58, 228)}
    <rect x="53" y="400" width="62" height="154" rx="3" fill="#7a4a2e"/>
    <rect x="60" y="330" width="7" height="42" rx="3.5" fill="#ffd166"/>
    <text x="84" y="138" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#5d3823">KING ST N</text>
    <!-- the daily-specials chalkboard -->
    <g>
      <rect x="136" y="120" width="104" height="150" rx="6" fill="#2b3a2e" stroke="#7a5c48" stroke-width="5"/>
      <text x="188" y="144" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="12" fill="#f2ead6">DAILY SPECIALS</text>
      <path d="M148 152 h80" stroke="#f2ead6" stroke-width="1.5" opacity=".6"/>
      <text x="188" y="170" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#ffd166">MON — Burger $10</text>
      <text x="188" y="184" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#ff9ecf">TUE — Tacos $3.33</text>
      <text x="188" y="198" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#4cc9f0">WED — Wings $11/lb</text>
      <text x="188" y="212" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#f2ead6">THU — Meatloaf $14/18</text>
      <text x="188" y="226" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#9a68e0">FRI — Wildcard!</text>
      <text x="188" y="240" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#e5533d">SUN — Pork $11 + trivia</text>
      <text x="188" y="258" text-anchor="middle" font-size="11">🍺</text>
    </g>
    <!-- the wall of thrifted treasure: starlets, band posters, the salvaged sign -->
    <g>
      <rect x="256" y="116" width="52" height="64" rx="3" fill="#fffdf5" stroke="#7a5c48" stroke-width="3"/>
      <circle cx="282" cy="138" r="12" fill="#e8b88a"/><path d="M270 134 q12 -10 24 0 l-2 -8 q-10 -6 -20 0 Z" fill="#4a3320"/><path d="M272 168 q10 -14 20 0 Z" fill="#e5533d"/>
      <text x="282" y="176" text-anchor="middle" font-family="Arial" font-size="5" fill="#7a5c48">STARLET</text>
      <rect x="316" y="120" width="56" height="42" rx="3" fill="#1a1a2e" stroke="#7a5c48" stroke-width="3"/>
      <text x="344" y="138" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#ffd166">THE BEE GEES</text>
      <text x="344" y="150" text-anchor="middle" font-family="Arial" font-size="5.5" fill="#4cc9f0">+ CAT STEVENS</text>
      <g transform="translate(300 210) rotate(-10)">
        <rect x="-34" y="-20" width="68" height="40" rx="6" fill="#1a1a2e" stroke="#3a3a45" stroke-width="2"/>
        <g transform="translate(-18 0) rotate(-14)"><path d="M-6 -8 L6 -8 L0 0 Z" fill="none" stroke="#ff9ecf" stroke-width="1.6"/><path d="M0 0 V6 M-4 6 H4" stroke="#ff9ecf" stroke-width="1.6"/></g>
        <text x="10" y="-1" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#ff6fa5">ETHEL'S</text>
        <text x="10" y="10" text-anchor="middle" font-family="Arial" font-size="5.5" fill="#4cc9f0">DETROIT → WATERLOO</text>
      </g>
      <text x="316" y="252" text-anchor="middle" font-family="Arial" font-size="6" fill="#7a5c48">RESCUED FROM THE OLD R&B CLUB</text>
    </g>
    <!-- trivia & music board -->
    <g>
      <rect x="586" y="116" width="96" height="104" rx="6" fill="#2b3a2e" stroke="#7a5c48" stroke-width="4"/>
      <text x="634" y="138" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#ffd166">TRIVIA SUN 7–9</text>
      <text x="634" y="154" text-anchor="middle" font-family="Arial" font-size="7" fill="#f2ead6">hosted by Randy</text>
      <path d="M598 162 h72" stroke="#f2ead6" stroke-width="1.2" opacity=".5"/>
      <text x="634" y="178" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#ff9ecf">LIVE MUSIC WED</text>
      <text x="634" y="194" text-anchor="middle" font-family="Arial" font-size="7" fill="#f2ead6">7:30–10:30 · wing night</text>
      <text x="634" y="208" text-anchor="middle" font-family="Arial" font-size="6" fill="#4cc9f0">Turk & The Hobbits: 3rd Wed</text>
    </g>
    <!-- three TVs, because one TV was never enough -->
    <g>
      ${[0, 1, 2].map((i) => `<g transform="translate(${700 + (i % 2) * 40} ${116 + Math.floor(i / 2) * 44})"><rect width="38" height="30" rx="3" fill="#2b2d42" stroke="#111" stroke-width="2"/><rect x="3" y="3" width="32" height="22" rx="2" fill="${["#4cc9f0", "#06d6a0", "#e5533d"][i]}" opacity=".75"/></g>`).join("")}
      <text x="724" y="196" text-anchor="middle" font-family="Arial" font-size="6" fill="#7a5c48">ONE TV? OK, THREE.</text>
    </g>
    <!-- the wrap-around bar: bumper stickers, taps, the carved macaw -->
    <g>
      <rect x="356" y="266" width="216" height="74" rx="5" fill="${woodDk}"/>
      ${[0, 1, 2].map((row) => `<rect x="364" y="${274 + row * 22}" width="200" height="5" rx="2" fill="${wood}"/>`).join("")}
      ${Array.from({ length: 14 }, (_, i) => `<rect x="${368 + i * 14}" y="${280 + (i % 3) * 22}" width="8" height="${14 + (i % 4) * 3}" rx="2" fill="${sticker[i % sticker.length]}" opacity=".9"/>`).join("")}
      <g transform="translate(464 246)"><!-- the carved wooden macaw over the taps -->
        <ellipse cx="0" cy="0" rx="14" ry="9" fill="#c0392b"/>
        <path d="M-12 2 q-12 6 -18 16 q10 -2 16 -8 Z" fill="#2a6f4e"/>
        <circle cx="12" cy="-6" r="6" fill="#e8a13c"/>
        <path d="M17 -6 l6 2 l-6 3 Z" fill="#4a3320"/>
        <circle cx="13" cy="-7" r="1.2" fill="#fff"/>
        <path d="M-2 8 q2 10 -2 16 M4 8 q4 8 2 16" stroke="#2a6f4e" stroke-width="3" fill="none"/>
      </g>
      <rect x="356" y="340" width="216" height="14" rx="4" fill="${night ? "#6b4a30" : "#a06a3e"}"/>
      <rect x="360" y="354" width="208" height="96" fill="${wood}" stroke="${woodDk}" stroke-width="3"/>
      ${Array.from({ length: 6 }, (_, i) => `<rect x="${368 + i * 34}" y="${378 + (i % 2) * 26}" width="28" height="18" rx="3" fill="${sticker[(i + 2) % sticker.length]}" opacity=".85" transform="rotate(${(i % 3) - 1} ${382 + i * 34} ${387 + (i % 2) * 26})"/>`).join("")}
      <text x="464" y="372" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#f2ead6" opacity=".9">DON'T MESS WITH TEXAS · EAT BERTHA'S MUSSELS</text>
      <g>${[0, 1, 2].map((i) => `<rect x="${420 + i * 30}" y="322" width="8" height="18" rx="2" fill="#c9c2b2"/><circle cx="${424 + i * 30}" cy="320" r="4" fill="#8a6a48"/>`).join("")}</g>
      <g><!-- Glenn at the end of the bar -->
        <circle cx="546" cy="306" r="12" fill="#e0a878"/>
        <path d="M534 302 q12 -10 24 0 l-3 -7 q-9 -6 -18 0 Z" fill="#8a8a96"/>
        <path d="M534 340 q12 -22 24 0 Z" fill="#2f3e46"/>
        <circle cx="542" cy="306" r="1.5" fill="#2b2d42"/><circle cx="550" cy="306" r="1.5" fill="#2b2d42"/>
        <path d="M541 313 q5 4 10 0" stroke="#2b2d42" stroke-width="1.5" fill="none"/>
      </g>
    </g>
    <!-- sock-hop bar stools -->
    <g>
      ${[392, 442, 492, 542].map((sx) => `<rect x="${sx - 3}" y="470" width="6" height="52" fill="#c9c2b2"/><ellipse cx="${sx}" cy="524" rx="16" ry="4" fill="#9aa3b2"/><ellipse cx="${sx}" cy="468" rx="17" ry="8" fill="#c0392b"/><ellipse cx="${sx}" cy="465" rx="17" ry="7" fill="#e05a4e"/>`).join("")}
    </g>
    <!-- chrome & formica tables with mismatched chairs -->
    <g>
      ${[[622, "#7b2cbf"], [716, "#2a6f4e"]].map(([tx, cc]) => `<ellipse cx="${tx}" cy="498" rx="40" ry="12" fill="#fffdf5" stroke="#c9c2b2" stroke-width="3"/><rect x="${tx - 4}" y="504" width="8" height="44" fill="#9aa3b2"/><ellipse cx="${tx}" cy="550" rx="20" ry="5" fill="#7d8a99"/><rect x="${tx - 52}" y="470" width="20" height="44" rx="5" fill="${cc}"/><rect x="${tx + 32}" y="470" width="20" height="44" rx="5" fill="${cc === "#7b2cbf" ? "#e8a13c" : "#4361ee"}"/><text x="${tx}" y="494" text-anchor="middle" font-size="12">🍺</text>`).join("")}
    </g>
    <!-- the legendary photo booth -->
    <g>
      <rect x="676" y="228" width="92" height="180" rx="8" fill="#8f2f5e" stroke="#5d1f3e" stroke-width="4"/>
      <rect x="684" y="236" width="76" height="30" rx="5" fill="#ffd166"/>
      <text x="722" y="256" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="11" fill="#5d1f3e">PHOTO BOOTH</text>
      <path d="M690 280 q16 12 32 0 q16 -12 32 0 V400 H690 Z" fill="#c0392b"/>
      <path d="M690 280 q16 12 32 0 q16 -12 32 0" stroke="#8f2f5e" stroke-width="3" fill="none"/>
      <circle cx="722" cy="330" r="16" fill="#fffdf5"/><circle cx="722" cy="330" r="10" fill="#2b2d42"/><circle cx="722" cy="330" r="4" fill="#4cc9f0"/>
      <text x="722" y="392" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#ffd166">SO FREAKING COOL</text>
      <circle cx="700" cy="270" r="4" fill="#ffe9a0"/><circle cx="744" cy="270" r="4" fill="#ffe9a0"/>
    </g>
    <!-- raised-patio hint by the door -->
    <g>
      <rect x="140" y="300" width="96" height="34" rx="5" fill="#2a6f4e"/>
      <text x="188" y="315" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7.5" fill="#fff">RAISED PATIO →</text>
      <text x="188" y="327" text-anchor="middle" font-family="Arial" font-size="6" fill="#c9f0d8">its own bar · uptown's best seats</text>
    </g>`;
  }

  function ethelsHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St N"),
      { x: 155, emoji: "📋", label: "Read the daily specials", fn: () => {
          toast(ETHELS_SPECIALS[gardenI % ETHELS_SPECIALS.length]); gardenI++;
          beep(500, 0.06);
        } },
      { x: 265, emoji: "🪩", label: "Study the thrifted wall", fn: () => {
          if (!st.done.ethelsSign) {
            st.done.ethelsSign = true; GameAPI.save(); addCoins(1);
            toast("🪩 Starlets, Bee Gees & Cat Stevens posters, sock-hop stools, a carved wooden macaw — and the neon rescued from Detroit's Ethel's. 'We were thrifting before it was a thing,' Glenn laughs. +1 🪙");
          } else {
            toast("🪩 The wall keeps collecting stories. The macaw has opinions about the beer taps.");
          }
        } },
      { x: 380, emoji: "🍺", label: "Chat with Glenn at the bar", fn: () => {
          if (!st.done.ethelsGlenn) {
            st.done.ethelsGlenn = true; GameAPI.save(); addCoins(2);
            toast("🍺 Glenn sits at the end of the bar and swaps lies with you — he knows everyone by name, and some of the staff have been coming here for twenty years. +2 🪙");
          } else {
            const l = ["🍺 Glenn: 'People ask how I attract such a diverse crowd. Once you find what you like, you stick to it.'", "🍺 A crispy pint lands in front of you. Glenn already ordered it. He always knows.", "🍺 The bar island is plastered in bumper stickers. 'Don't mess with Texas' faces the bar stools."];
            toast(l[gardenI % l.length]); gardenI++;
          }
          beep(392, 0.08, "sine"); beep(330, 0.1, "sine", 0.05, 0.1);
        } },
      { x: 470, emoji: "🌮", label: "Order the pulled pork nachos", fn: () => {
          if (!st.done.ethelsNachos) { st.done.ethelsNachos = true; GameAPI.save(); addCoins(1); }
          toast("🌮 Pulled pork nachos — smoked in-house, piled high, baked on cheese nachos with green onions. 'Shockingly delicious,' the reviewers say, and they mean it. +1 🪙 first order.");
          sfx.buy();
        } },
      { x: 545, emoji: "🍗", label: "Try the never-fried wings", fn: () => {
          if (!st.done.ethelsWings) { st.done.ethelsWings = true; GameAPI.save(); addCoins(1); }
          toast("🍗 Brined, smoked, finished on the grill — never fried, and it shows. Wednesday wing night: a pound for $12. +1 🪙");
          sfx.buy();
        } },
      { x: 620, emoji: "🧠", label: "Join trivia night", fn: () => {
          if (!st.done.ethelsTrivia) { st.done.ethelsTrivia = true; GameAPI.save(); addCoins(1); }
          toast("🧠 Sunday 7–9 pm, hosted by Randy: pulled pork at 5, trivia at 7, and one table argues about the capital of Ontario until closing. +1 🪙");
          beep(523, 0.07); beep(659, 0.09, "sine", 0.05, 0.1);
        } },
      { x: 710, emoji: "📸", label: "The photo booth & three TVs", fn: () => {
          if (!st.done.ethelsPhoto) { st.done.ethelsPhoto = true; GameAPI.save(); addCoins(1); }
          toast("📸 The photo booth is 'so freaking cool,' says a regular — strip printed, memories kept. Meanwhile the game's on all three TVs. +1 🪙");
          beep(700, 0.06, "triangle"); beep(880, 0.08, "triangle", 0.05, 0.08);
        } },
    ];
  }

  /* ---------------- MacGregor Public School — 32 Central St (round 93) ---------------- */
  function openMacGregor() {
    showModal(`<div class="result"><div class="big-emoji">🏫📚</div>
      <h2>MacGregor Public School — 32 Central St</h2>
      <p class="mini-sub">Grades 6–8 in the heart of Waterloo, at the corner of King & Central — on the very farm where it all started. Abraham Erb built a log schoolhouse here in 1820; Jonathan Good was the first teacher. Today: 510 students, French immersion, and the Waterloo Region District School Board.</p>
      <button class="big-btn" id="in-mac">🚪 Step inside the school</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="mac-story">📜 200 years of history</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just admiring the gates</button></div>`);
    $("#in-mac").addEventListener("click", () => enterInterior("macgregor"));
    $("#mac-story").addEventListener("click", openMacStory);
    $("#rok").addEventListener("click", closeModal);
  }

  function openMacStory() {
    showModal(`<div class="result">
      <h2>📜 The School on Erb's Farm</h2>
      <p class="mini-sub">32 Central St · King & Central · the founder's original land</p>
      <p>🪵 <b>1820</b> — Abraham Erb, founder of Waterloo, builds a log schoolhouse on his farm at the corner of King & Central Streets. Jonathan Good is the first teacher.</p>
      <p>📖 <b>1828–1842</b> — Erb sells the land, but the Central Schoolhouse carries on until 1842.</p>
      <p>🏛️ <b>1842</b> — the old schoolhouse is replaced by a stone schoolhouse.</p>
      <p>🌲 <b>Today</b> — the original log school was moved to Waterloo Park and designated a historic landmark. It still stands there, a few fields from the Grist Mill Erb's family homestead became.</p>
      <p>🎒 <b>MacGregor now</b> — senior public school, grades 6–8, about 510 students, French immersion. School hours 8:30–2:50, break at 10:30 and lunch at 1:10.</p>
      <button class="big-btn" id="rok">Wow — 200 years.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function macGregorSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const wall = night ? "#3e4a42" : "#eef0e2";
    const wains = night ? "#33403a" : "#c8d4c2";
    return `
    <rect width="780" height="470" fill="${wall}"/>
    <rect y="380" width="780" height="90" fill="${wains}"/>
    <rect y="470" width="780" height="170" fill="${night ? "#4a4a52" : "#c9cfc4"}"/>
    <path d="M0 520 h780 M0 570 h780 M130 470 v170 M260 470 v170 M390 470 v170 M520 470 v170 M650 470 v170" stroke="rgba(70,80,70,.16)" stroke-width="2.5"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.12)"/>
    <text x="390" y="48" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="24" fill="${night ? "#f2e2c4" : "#2e4a3c"}">🏫 MACGREGOR PUBLIC SCHOOL</text>
    <text x="390" y="74" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="${night ? "#c9b896" : "#5d7266"}">32 CENTRAL ST · GRADES 6–8 · WATERLOO REGION DISTRICT SCHOOL BOARD</text>
    <!-- door + school-hours sign -->
    <rect x="46" y="150" width="76" height="410" rx="5" fill="#2e4a3c"/>
    <rect x="53" y="158" width="62" height="236" rx="3" fill="#cfe8f7"/>
    <path d="M84 158 V394" stroke="#2e4a3c" stroke-width="3"/>
    ${ifWeatherBits(55, 162, 58, 228)}
    <rect x="53" y="400" width="62" height="154" rx="3" fill="#3d5f4e"/>
    <rect x="60" y="330" width="7" height="42" rx="3.5" fill="#ffd166"/>
    <text x="84" y="138" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#2e4a3c">KING &amp; CENTRAL</text>
    <g>
      <rect x="132" y="170" width="66" height="96" rx="5" fill="#fffdf5" stroke="#2e4a3c" stroke-width="2.5"/>
      <text x="165" y="188" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7.5" fill="#2e4a3c">SCHOOL HOURS</text>
      <text x="165" y="204" text-anchor="middle" font-family="Arial" font-size="7" fill="#4a4a58">8:30 – 2:50</text>
      <text x="165" y="220" text-anchor="middle" font-family="Arial" font-size="6" fill="#4a4a58">break 10:30–11:10</text>
      <text x="165" y="232" text-anchor="middle" font-family="Arial" font-size="6" fill="#4a4a58">lunch 1:10–1:50</text>
      <text x="165" y="252" text-anchor="middle" font-size="12">🔔</text>
    </g>
    <!-- the blackboard -->
    <g>
      <rect x="216" y="120" width="180" height="150" rx="6" fill="#2b4a3a" stroke="#7a5c48" stroke-width="6"/>
      <text x="306" y="150" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="14" fill="#f2ead6">WELCOME TO GRADE 6–8!</text>
      <path d="M236 162 h140" stroke="#f2ead6" stroke-width="1.4" opacity=".5"/>
      <text x="306" y="184" text-anchor="middle" font-family="Arial" font-size="9" fill="#ffd166">7 × 8 = 56 · Bonjour!</text>
      <g transform="translate(258 224)"><!-- chalk doodle: the Grist Mill -->
        <rect x="-16" y="-14" width="32" height="24" fill="none" stroke="#f2ead6" stroke-width="1.6"/>
        <path d="M-20 -14 L0 -26 L20 -14" fill="none" stroke="#f2ead6" stroke-width="1.6"/>
        <circle cx="0" cy="-2" r="7" fill="none" stroke="#f2ead6" stroke-width="1.4"/>
        <text x="0" y="24" text-anchor="middle" font-family="Arial" font-size="6" fill="#f2ead6" opacity=".85">field trip: the mill!</text>
      </g>
      <rect x="216" y="274" width="180" height="10" rx="3" fill="#7a5c48"/>
      <rect x="230" y="268" width="22" height="7" rx="2" fill="#f2ead6"/><rect x="262" y="269" width="14" height="5" rx="2" fill="#ffd166"/>
    </g>
    <!-- French immersion corner -->
    <g>
      <path d="M416 120 h120" stroke="#c9c2b2" stroke-width="2"/>
      ${[0, 1, 2, 3, 4].map((i) => `<path d="M${420 + i * 24} 120 l9 14 l-18 0 Z" fill="${["#4361ee", "#fff", "#e5533d"][i % 3]}" stroke="#c9c2b2" stroke-width="1"/>`).join("")}
      <text x="476" y="158" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="13" fill="#2f5fb8">BONJOUR !</text>
      <g transform="translate(476 190)"><!-- fleur-de-lis -->
        <path d="M0 -14 q4 8 0 14 q-4 -6 0 -14 M-10 -6 q-2 10 6 12 q4 -8 -6 -12 M10 -6 q2 10 -6 12 q-4 -8 6 -12 M-8 10 h16 v4 h-16 Z" fill="#2f5fb8"/>
      </g>
      <rect x="428" y="220" width="96" height="56" rx="5" fill="${night ? "#5a4a3a" : "#c9a86a"}" stroke="#8a6a48" stroke-width="3"/>
      ${[0, 1, 2, 3].map((i) => `<rect x="${436 + i * 22}" y="230" width="16" height="36" rx="2" fill="${["#4361ee", "#e5533d", "#06d6a0", "#ffd166"][i]}"/>`).join("")}
      <text x="476" y="292" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#2f5fb8">FRENCH IMMERSION SHELF</text>
    </g>
    <!-- announcements + the PA speaker -->
    <g>
      <rect x="560" y="116" width="44" height="30" rx="6" fill="#5a6273" stroke="#454c59" stroke-width="2"/>
      <path d="M566 124 h20 M566 132 h20 M566 140 h12" stroke="#2b303b" stroke-width="2.5"/>
      <rect x="556" y="158" width="150" height="110" rx="5" fill="${night ? "#4a3f30" : "#e8dcc0"}" stroke="#8a6a48" stroke-width="3"/>
      <rect x="566" y="168" width="60" height="42" rx="3" fill="#ffd166" transform="rotate(-3 596 189)"/>
      <text x="596" y="186" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#4a3320" transform="rotate(-3 596 189)">BUS TRIP</text>
      <text x="596" y="198" text-anchor="middle" font-family="Arial" font-size="6" fill="#4a3320" transform="rotate(-3 596 189)">to the GRIST MILL!</text>
      <rect x="636" y="168" width="60" height="42" rx="3" fill="#4cc9f0" transform="rotate(2 666 189)"/>
      <text x="666" y="186" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#123a4a" transform="rotate(2 666 189)">BOOK FAIR</text>
      <text x="666" y="198" text-anchor="middle" font-family="Arial" font-size="6" fill="#123a4a" transform="rotate(2 666 189)">friday 1:10</text>
      <rect x="566" y="222" width="130" height="36" rx="3" fill="#fffdf5"/>
      <text x="631" y="238" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#4a4a58">WRDSB · mcg.wrdsb.ca</text>
      <text x="631" y="250" text-anchor="middle" font-family="Arial" font-size="6" fill="#4a4a58">519-885-6200</text>
    </g>
    <!-- student desks -->
    <g>
      ${[[452, 470], [556, 470], [452, 540], [556, 540]].map(([dx, dy], i) => `<g>
        <rect x="${dx}" y="${dy}" width="72" height="10" rx="3" fill="${night ? "#6b5642" : "#a9825e"}"/>
        <rect x="${dx + 4}" y="${dy + 10}" width="6" height="30" fill="#5a6273"/><rect x="${dx + 62}" y="${dy + 10}" width="6" height="30" fill="#5a6273"/>
        <rect x="${dx + 12}" y="${dy - 14}" width="20" height="14" rx="2" fill="${["#e5533d", "#4361ee", "#06d6a0", "#ffd166"][i]}"/>
        <rect x="${dx + 38}" y="${dy - 8}" width="22" height="8" rx="1.5" fill="#fffdf5" stroke="#c9c2b2" stroke-width="1"/>
        <rect x="${dx + 78}" y="${dy - 20}" width="18" height="40" rx="5" fill="${["#7b2cbf", "#2a6f4e", "#c0392b", "#e8a13c"][i]}"/>
      </g>`).join("")}
      <text x="504" y="440" text-anchor="middle" font-family="Arial" font-size="6.5" fill="${night ? "#c9b896" : "#5d7266"}">510 students · grades 6, 7 &amp; 8</text>
    </g>
    <!-- book corner -->
    <g>
      <rect x="688" y="420" width="76" height="140" rx="5" fill="${night ? "#5a4a3a" : "#8a6a48"}" stroke="${night ? "#463a2e" : "#6b4f33"}" stroke-width="3"/>
      ${[0, 1, 2].map((row) => `<rect x="694" y="${452 + row * 34}" width="64" height="5" rx="2" fill="${night ? "#463a2e" : "#6b4f33"}"/>`).join("")}
      ${Array.from({ length: 12 }, (_, i) => `<rect x="${697 + (i % 6) * 10}" y="${436 + Math.floor(i / 6) * 34 + (i % 3)}" width="8" height="${16 + (i % 3) * 3}" rx="1.5" fill="${["#e5533d", "#4361ee", "#06d6a0", "#ffd166"][i % 4]}"/>`).join("")}
      <text x="726" y="414" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="${night ? "#c9b896" : "#5d7266"}">CLASSROOM LIBRARY</text>
    </g>
    <!-- 1820 homage plaque -->
    <g>
      <rect x="136" y="300" width="130" height="44" rx="5" fill="#7a5c3a" stroke="#5d4433" stroke-width="2"/>
      <text x="201" y="318" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="7.5" fill="#f2e2c4">EST. 1820 — ON ABRAHAM ERB'S FARM</text>
      <text x="201" y="332" text-anchor="middle" font-family="Georgia, serif" font-size="6" fill="#e8dcc8">the log schoolhouse still stands in Waterloo Park</text>
      <text x="201" y="341" text-anchor="middle" font-family="Arial" font-size="5" fill="#c9b896">first teacher: Jonathan Good</text>
    </g>`;
  }

  function macGregorHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King Street"),
      { x: 150, emoji: "🔔", label: "Ring the school bell", fn: () => {
          beep(880, 0.12, "triangle"); beep(880, 0.12, "triangle", 0.2, 0.32);
          if (!st.done.macBell) { st.done.macBell = true; GameAPI.save(); addCoins(1); }
          toast("🔔 BRRRING! 8:30 — doors open, office at 8:00. Break at 10:30, lunch at 1:10, out at 2:50. +1 🪙");
        } },
      { x: 280, emoji: "🖍️", label: "Read the blackboard", fn: () => {
          if (!st.done.macBoard) { st.done.macBoard = true; GameAPI.save(); addCoins(1); }
          toast("🖍️ 'WELCOME TO GRADE 6–8!' — plus 7×8=56, a 'Bonjour!' in blue chalk, and a doodle of the Grist Mill for Friday's field trip. +1 🪙");
        } },
      { x: 400, emoji: "🇫🇷", label: "The French immersion corner", fn: () => {
          if (!st.done.macFrench) { st.done.macFrench = true; GameAPI.save(); addCoins(1); }
          toast("🇫🇷 Bonjour! MacGregor offers French immersion — the shelf is stacked with bilingual books and one very proud fleur-de-lis. +1 🪙");
          beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.05, 0.09);
        } },
      { x: 520, emoji: "🎒", label: "Grab a desk", fn: () => {
          if (!st.done.macDesk) { st.done.macDesk = true; GameAPI.save(); addCoins(1); }
          toast("🎒 You slide onto a desk among 510 students in grades 6–8. Notebook open, backpack on the hook, pencil freshly sharpened. +1 🪙");
        } },
      { x: 640, emoji: "📢", label: "Hear the announcements", fn: () => {
          if (!st.done.macPa) { st.done.macPa = true; GameAPI.save(); addCoins(1); }
          toast("📢 'A big week at MacGregor: the bus trip to the Grist Mill is Friday, and the book fair runs at lunch!' The PA crackles with pride. +1 🪙");
        } },
      { x: 726, emoji: "📚", label: "Borrow from the classroom library", fn: () => {
          toast("📚 The classroom library: adventure, graphic novels, and a dog-eared copy of a book about the War of 1812 — Waterloo County's best-kept chapter.");
        } },
    ];
  }

  /* ---------------- Carnegie Library — 40 Albert St (round 100) ---------------- */
  function openCarnegie() {
    showModal(`<div class="result"><div class="big-emoji">🏛️📚</div>
      <h2>Carnegie Library — 40 Albert St</h2>
      <p class="mini-sub">Opened to the public <b>November 1, 1905</b> with Andrew Carnegie's $10,000 grant — asked for by Mayor David Bean. Red pressed brick from Milton, sandstone from the Credit River Valley, Classical Revival by architect Charles Moogk: Waterloo's only historic public building with a virtually unchanged façade. The cornerstone (laid Nov 12, 1903) still reads "Carnegie" and "1903." It stood behind Carnegie Green for 61 years as the public library — today it's Habitat for Humanity Canada's head office. Step back into its 1905 reading room.</p>
      <button class="big-btn" id="in-carnegie">🚪 Step into the 1905 reading room</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="carnegie-story">📜 The full Carnegie story</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="carnegie-today">🏢 What 40 Albert St is today</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Admire the façade</button></div>`);
    $("#in-carnegie").addEventListener("click", () => enterInterior("carnegie"));
    $("#carnegie-story").addEventListener("click", openCarnegieStory);
    $("#carnegie-today").addEventListener("click", openCarnegieToday);
    $("#rok").addEventListener("click", closeModal);
  }

  function openCarnegieStory() {
    showModal(`<div class="result">
      <h2>📜 The Carnegie Story</h2>
      <p class="mini-sub">40 Albert St · Waterloo's gift from a Pittsburgh philanthropist</p>
      <p>🪙 <b>The grant</b> — Mayor David Bean asked Andrew Carnegie for $10,000 to build a free public library for Waterloo. Carnegie, who funded thousands across the British Empire, said yes.</p>
      <p>🧱 <b>The building</b> — cornerstone laid <b>Nov 12, 1903</b>, bearing "Carnegie" and "1903"; doors opened <b>Nov 1, 1905</b>. Red pressed brick from Milton, sandstone from the Credit River Valley, Classical Revival design by architect Charles Moogk — deep eaves on rafters with a dentil cornice, a metal roof, a north chimney, and the entrance lifted well above street level on front steps.</p>
      <p>🪟 <b>The details</b> — a stained-glass window east of the door, a bronze honour roll on the south façade, symmetric tripartite windows, and central-bay pilasters with capitals. The façade is virtually unchanged — the only historic public building in Waterloo like it.</p>
      <p>📖 <b>61 years as your library</b> — 1905 to 1966, when the new library opened at 35 Albert St. Then a police detachment — and since 1990, Habitat for Humanity Canada's head office. Its first children's story hour was in 1922.</p>
      <button class="big-btn" id="rok">A gift worth keeping.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function openCarnegieToday() {
    showModal(`<div class="result">
      <h2>🏢 40 Albert St Today</h2>
      <p class="mini-sub">The Carnegie now · same brick, new mission</p>
      <p>🏗️ <b>Habitat for Humanity Canada</b> has called 40 Albert St home since 1990 — from a public library to a police detachment to building houses for families across Canada. The mission changed; the red Milton brick didn't.</p>
      <p>⛄ <b>Carnegie Green</b> — the park in front carries the gazebo where the Snow King reigns every Winterloo, and where the neighbourhood band rehearses because the green echoes so beautifully down Albert Street.</p>
      <p>📚 <b>The real library</b> — Waterloo Public Library is up the street at 35 Albert St (cards free for Waterloo Region residents, borrow up to 150 items, fines gone for good).</p>
      <p class="tiny">The 1905 reading room inside the game is a historic interpretation — oak desks, green banker's lamps, the card catalogue and the stained glass, just as Charles Moogk designed them.</p>
      <button class="big-btn" id="rok">Back to the porch at number 85.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function carnegieSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const wall = night ? "#8a7a5e" : "#e8dcc2";
    const wains = night ? "#4a3c28" : "#6b4f33";
    const wood = night ? "#3d2c1e" : "#6b4f33";
    const woodDk = night ? "#2e2116" : "#4f3a26";
    return `
    <rect width="780" height="470" fill="${wall}"/>
    <rect y="380" width="780" height="90" fill="${wains}" opacity=".25"/>
    <rect y="470" width="780" height="170" fill="${night ? "#2c211a" : "#5a4632"}"/>
    <path d="M0 520 h780 M0 570 h780 M130 470 v170 M270 470 v170 M410 470 v170 M550 470 v170 M690 470 v170" stroke="rgba(0,0,0,.2)" stroke-width="2.5"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.16)"/>
    <text x="390" y="46" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="23" fill="${night ? "#ffd98a" : "#5d4433"}">📚 CARNEGIE LIBRARY</text>
    <text x="390" y="70" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="${night ? "#d8c8a8" : "#6b5636"}">40 ALBERT ST · WATERLOO · OPENED NOVEMBER 1, 1905 · A GIFT TO THE CITY</text>
    <!-- door back onto Albert St -->
    <rect x="46" y="150" width="76" height="410" rx="5" fill="${woodDk}"/>
    <rect x="53" y="158" width="62" height="236" rx="3" fill="#cfe8f7"/>
    <path d="M84 158 V394" stroke="${woodDk}" stroke-width="3"/>
    ${ifWeatherBits(55, 162, 58, 228)}
    <rect x="53" y="400" width="62" height="154" rx="3" fill="${wood}"/>
    <rect x="60" y="330" width="7" height="42" rx="3.5" fill="#ffd166"/>
    <text x="84" y="138" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="${woodDk}">ALBERT ST</text>
    <!-- 1905 reading desks with green banker's lamps -->
    <g>
      <rect x="130" y="420" width="130" height="14" rx="3" fill="${wood}" stroke="${woodDk}" stroke-width="2"/>
      <rect x="138" y="434" width="10" height="66" fill="${woodDk}"/><rect x="242" y="434" width="10" height="66" fill="${woodDk}"/>
      <g transform="translate(170 410)"><path d="M-14 0 q14 -12 28 0 l-4 6 h-20 Z" fill="#1f6f54" stroke="#15543f" stroke-width="1.6"/><rect x="-2" y="4" width="4" height="8" fill="#c9a227"/><ellipse cx="0" cy="14" rx="8" ry="2.5" fill="#c9a227"/></g>
      <g transform="translate(226 410)"><path d="M-14 0 q14 -12 28 0 l-4 6 h-20 Z" fill="#1f6f54" stroke="#15543f" stroke-width="1.6"/><rect x="-2" y="4" width="4" height="8" fill="#c9a227"/><ellipse cx="0" cy="14" rx="8" ry="2.5" fill="#c9a227"/></g>
      <rect x="186" y="404" width="26" height="16" rx="2" fill="#f2ead6" stroke="#d9c4a4" stroke-width="1.4"/><path d="M199 404 v16" stroke="#d9c4a4" stroke-width="1.2"/>
      <text x="195" y="520" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${night ? "#ffd98a" : "#5d4433"}">THE READING ROOM · 1905</text>
      <text x="195" y="534" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${night ? "#d8c8a8" : "#6b5636"}">oak desks · green glass lamps · silence like snowfall</text>
    </g>
    <!-- card catalogue -->
    <g>
      <rect x="288" y="360" width="84" height="140" rx="4" fill="${wood}" stroke="${woodDk}" stroke-width="3"/>
      ${Array.from({ length: 4 }, (_, r) => Array.from({ length: 3 }, (_, c) => `<rect x="${294 + c * 25}" y="${368 + r * 33}" width="22" height="28" rx="2" fill="${woodDk}" stroke="${wood}" stroke-width="1.2"/><circle cx="${305 + c * 25}" cy="${382 + r * 33}" r="2" fill="#c9a227"/>`).join("")).join("")}
      <text x="330" y="350" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="${night ? "#ffd98a" : "#5d4433"}">CARD CATALOGUE</text>
      <text x="330" y="516" text-anchor="middle" font-family="Arial" font-size="6" fill="${night ? "#d8c8a8" : "#6b5636"}">every book in Waterloo, on index cards</text>
    </g>
    <!-- the stained-glass window, east of the door -->
    <g>
      <rect x="398" y="300" width="74" height="160" rx="6" fill="${sandstoneCol(night)}" stroke="${woodDk}" stroke-width="3"/>
      <path d="M408 452 V356 A27 27 0 0 1 462 356 V452 Z" fill="#31456e" stroke="${sandstoneCol(night)}" stroke-width="3"/>
      <path d="M435 330 V452 M408 386 H462 M408 420 H462" stroke="${sandstoneCol(night)}" stroke-width="2"/>
      <path d="M412 340 A23 23 0 0 1 430 330 L430 380 H412 Z" fill="#d52b1e" opacity=".85"/>
      <path d="M440 330 A23 23 0 0 1 458 340 V380 H440 Z" fill="#ffd166" opacity=".85"/>
      <rect x="412" y="392" width="20" height="24" fill="#4361ee" opacity=".8"/><rect x="438" y="392" width="20" height="24" fill="#06d6a0" opacity=".75"/>
      <rect x="412" y="426" width="20" height="22" fill="#ffd166" opacity=".8"/><rect x="438" y="426" width="20" height="22" fill="#d52b1e" opacity=".8"/>
      <text x="435" y="480" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="${night ? "#ffd98a" : "#5d4433"}">THE STAINED GLASS</text>
      <text x="435" y="494" text-anchor="middle" font-family="Arial" font-size="6" fill="${night ? "#d8c8a8" : "#6b5636"}">east of the door, as Moogk designed it</text>
    </g>
    <!-- bronze honour roll -->
    <g>
      <rect x="500" y="330" width="64" height="110" rx="3" fill="#7a5c3a" stroke="#5d4433" stroke-width="2.5"/>
      <text x="532" y="350" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="#f2e2c4">HONOUR ROLL</text>
      <path d="M508 358 h48" stroke="#f2e2c4" stroke-width="1" opacity=".6"/>
      ${Array.from({ length: 7 }, (_, i) => `<rect x="508" y="${366 + i * 10}" width="48" height="3" rx="1.5" fill="#e8dcc8" opacity=".55"/>`).join("")}
      <text x="532" y="436" text-anchor="middle" font-family="Arial" font-size="4.6" fill="#e8dcc8">IN MEMORIAM · WWI</text>
      <text x="532" y="458" text-anchor="middle" font-family="Arial" font-size="6" fill="${night ? "#d8c8a8" : "#6b5636"}">the bronze roll on the south façade</text>
    </g>
    <!-- story hour corner, est. 1922 -->
    <g>
      <rect x="580" y="440" width="86" height="60" rx="8" fill="#7a1f2b"/>
      <rect x="576" y="478" width="94" height="18" rx="8" fill="#8f2836"/>
      ${[[590, "#4361ee"], [606, "#06d6a0"], [622, "#ffd166"], [638, "#f0705a"]].map(([bx, c]) => `<rect x="${bx}" y="424" width="12" height="16" rx="2" fill="${c}" stroke="rgba(0,0,0,.2)" stroke-width="1"/>`).join("")}
      <text x="623" y="416" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="${night ? "#ffd98a" : "#5d4433"}">STORY HOUR · EST. 1922</text>
      <text x="623" y="516" text-anchor="middle" font-family="Arial" font-size="6" fill="${night ? "#d8c8a8" : "#6b5636"}">Waterloo's families borrowed here first</text>
    </g>
    <!-- today's plaque: Habitat for Humanity -->
    <g>
      <rect x="678" y="330" width="86" height="120" rx="5" fill="${night ? "#e5dade" : "#fffdf5"}" stroke="${wood}" stroke-width="3"/>
      <text x="721" y="350" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="7.6" fill="${night ? "#5d4433" : "#7a1f2b"}">40 ALBERT ST TODAY</text>
      <path d="M686 356 h70" stroke="${wood}" stroke-width="1" opacity=".5"/>
      <text x="721" y="372" text-anchor="middle" font-family="Arial" font-size="6" fill="${night ? "#4a3c28" : "#5d4433"}">🏗️ Habitat for Humanity</text>
      <text x="721" y="382" text-anchor="middle" font-family="Arial" font-size="6" fill="${night ? "#4a3c28" : "#5d4433"}">Canada head office</text>
      <text x="721" y="392" text-anchor="middle" font-family="Arial" font-size="6" fill="${night ? "#4a3c28" : "#5d4433"}">since 1990</text>
      <text x="721" y="408" text-anchor="middle" font-family="Arial" font-size="5.6" fill="${night ? "#6b5636" : "#8a6a48"}">police detachment 1966–1990</text>
      <text x="721" y="418" text-anchor="middle" font-family="Arial" font-size="5.6" fill="${night ? "#6b5636" : "#8a6a48"}">public library 1905–1966</text>
      <text x="721" y="434" text-anchor="middle" font-size="10">🏛️</text>
    </g>
    <!-- window onto Carnegie Green -->
    <g>
      <rect x="668" y="150" width="96" height="130" rx="6" fill="${sandstoneCol(night)}" stroke="${woodDk}" stroke-width="3"/>
      <rect x="676" y="158" width="80" height="114" rx="3" fill="${night ? "#26324a" : "#cfe8f7"}"/>
      <circle cx="700" cy="182" r="9" fill="${night ? "#f2ead6" : "#ffd166"}" opacity=".9"/>
      <path d="M676 240 q26 -12 80 -6 v38 h-80 Z" fill="#5f9e54"/>
      <path d="M716 226 l14 -10 l14 10 Z" fill="#8a5a44"/><rect x="718" y="226" width="24" height="14" fill="#fff" opacity=".85"/>
      <path d="M716 240 v-14 M744 240 v-14" stroke="#fff" stroke-width="2"/>
      <path d="M716 212 v14" stroke="#ffd166" stroke-width="2"/>
      <path d="M716 158 v114 M676 216 h80" stroke="${sandstoneCol(night)}" stroke-width="3"/>
      ${ifWeatherBits(678, 162, 76, 100)}
      <text x="716" y="296" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${night ? "#d8c8a8" : "#6b5636"}">Carnegie Green &amp; the gazebo</text>
    </g>`;
  }

  function sandstoneCol(night) { return night ? "#cfc3a4" : "#e9dfc6"; }

  function carnegieHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto Albert St"),
      { x: 180, emoji: "🕯️", label: "Take a seat at the 1905 reading desk", fn: () => {
          if (!st.done.carnegieDesks) { st.done.carnegieDesks = true; GameAPI.save(); addCoins(1); }
          toast("🕯️ Oak desks, green glass banker's lamps, and a silence like snowfall — this is how 40 Albert St felt in 1905. You borrow nothing and read everything. +1 🪙");
          beep(392, 0.07, "triangle"); beep(494, 0.09, "triangle", 0.05, 0.08);
        } },
      { x: 300, emoji: "🗂️", label: "Work the card catalogue", fn: () => {
          if (!st.done.carnegieCards) { st.done.carnegieCards = true; GameAPI.save(); addCoins(1); }
          toast("🗂️ Every book in Waterloo on index cards — pull a drawer, read the card, find the shelf. No screens, no fines, just the small brass handles. +1 🪙");
        } },
      { x: 420, emoji: "🪟", label: "Study the stained glass", fn: () => {
          if (!st.done.carnegieGlass) { st.done.carnegieGlass = true; GameAPI.save(); addCoins(1); }
          toast("🪟 The stained-glass window east of the door — red, gold, blue and green, exactly where Charles Moogk designed it. At dusk it throws colour across the reading room floor. +1 🪙");
        } },
      { x: 520, emoji: "🎖️", label: "Read the honour roll", fn: () => {
          if (!st.done.carnegieRoll) { st.done.carnegieRoll = true; GameAPI.save(); addCoins(1); }
          toast("🎖️ The bronze honour roll on the south façade: IN MEMORIAM. Waterloo names its fallen here, every day, in the library it built for them. +1 🪙");
        } },
      { x: 615, emoji: "📖", label: "Join the story hour", fn: () => {
          if (!st.done.carnegieStories) { st.done.carnegieStories = true; GameAPI.save(); addCoins(1); }
          toast("📖 Story hour — the first one was back in 1922. Little chairs, big picture books, and the whole family library of Waterloo singing along. +1 🪙");
        } },
      { x: 700, emoji: "🏗️", label: "Read today's plaque", fn: () => {
          if (!st.done.carnegieToday) { st.done.carnegieToday = true; GameAPI.save(); addCoins(1); }
          toast("🏗️ Public library 1905–1966 · police detachment 1966–1990 · Habitat for Humanity Canada since 1990. Same red Milton brick, ever-changing mission. +1 🪙");
        } },
      { x: 745, emoji: "⛄", label: "Look out at Carnegie Green", fn: () => {
          toast("⛄ Carnegie Green outside: the gazebo, the picnic lawns, and every Winterloo the Snow King reigning beside a 1905 library. Number 85's porch is a short stroll up Albert.");
          beep(330, 0.08, "sine");
        } },
    ];
  }

  /* ---------------- Words Worth Books — 96 King St S (round 101) ---------------- */
  function openWordsWorth() {
    showModal(`<div class="result"><div class="big-emoji">📚🕵️</div>
      <h2>Words Worth Books — 96 King St S</h2>
      <p class="mini-sub">Uptown's independent bookshop <b>since 1984</b> — opened by Tricia Siemens & Chuck Erion, women-owned since 2011 when staff David Worsley & Mandy Brouse bought the store. Forty-two years at the same address on King St S, through e-readers, Amazon, the pandemic and the ION construction.</p>
      <p class="mini-sub">The best in new Canadian & international fiction, a carefully considered backlist, a <b>top-notch Mystery section</b>, a children's reading nook — and special orders for the <b>hard-to-find and the out-of-print</b> from a catalogue of 5,000,000+ titles.</p>
      <button class="big-btn" id="in-wordsworth">🚪 Step into the bookshop</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="ww-story">📜 The Words Worth story</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="ww-clubs">📚 Book clubs &amp; events</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just browsing the window</button>
      <p class="tiny">Mon–Wed 9–6 · Thu–Fri 9–8 · Sat 9–6 · Sun 12–5 · (519) 884-2665 · wordsworthbooks.com · special orders &amp; holds for pickup.</p></div>`);
    $("#in-wordsworth").addEventListener("click", () => enterInterior("wordsworth"));
    $("#ww-story").addEventListener("click", openWWStory);
    $("#ww-clubs").addEventListener("click", openWWClubs);
    $("#rok").addEventListener("click", closeModal);
  }

  function openWWStory() {
    showModal(`<div class="result">
      <h2>📜 The Words Worth Story</h2>
      <p class="mini-sub">96 King St S · Waterloo's bookshop that kept being worth it</p>
      <p>🔑 <b>1984</b> — the lease is signed in June, and the window carries a hand-painted question: <i>"Wouldn't a good bookstore look great here?"</i> Tricia Siemens & Chuck Erion say yes, and Words Worth Books opens. Within its first year the shop moves one door down — to 96 King St S, where it has stayed for 42 years.</p>
      <p>📖 <b>1999 & 2005</b> — David Worsley joins as manager (the 2006 Harper Collins Hand-Selling Award follows), and Mandy Brouse joins the staff — the first-ever <b>"Young Bookseller of the Year"</b> of the Canadian Booksellers Association (2010).</p>
      <p>🤝 <b>2011</b> — Siemens & Erion retire, and Worsley & Brouse <b>buy the store</b>. Uptown's bookshop is women-owned, and the handover never felt like an ending — more like passing the book to the next reader.</p>
      <p>🌪️ <b>The hard years</b> — e-readers, Amazon, the pandemic and the great ION construction all try to close the shop. They don't. The shelves just get more careful, the staff picks more personal.</p>
      <p>🎂 <b>May 11, 2024</b> — forty years: 250+ visitors fill the shop for the anniversary, and the first <b>Words Worthy Award</b> goes to a Canadian author. The window sign's question, forty years on, still reads like a good investment.</p>
      <button class="big-btn" id="rok">Every bookshop is a neighbourhood's memory. This one's 42 years deep.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function openWWClubs() {
    showModal(`<div class="result">
      <h2>📚 Book Clubs &amp; Events</h2>
      <p class="mini-sub">96 King St S · dozens of reasons to linger</p>
      <p>🕵️ <b>Blomkvist Wannabes</b> — the men's crime-fiction club. Second Thursday of every month, 7 pm, meeting at a <b>"top secret location"</b> (the kind of secrecy a Le Carré novel would admire). 12–15 members strong.</p>
      <p>🚀 <b>Spec-Fics and Chill</b> — speculative fiction fans, last Wednesday of every month, 7 pm. Space operas, quiet apocalypses and everything in between.</p>
      <p>📖 <b>The official club</b> — the store's own literary club met at the end of each month (on hiatus since December 2022, but the board still lists it). <b>Book clubs get 20% off orders of 6+ copies.</b></p>
      <p>🎤 <b>Events</b> — dozens every year: readings, launches and talks, the in-store literary salon, and ticketing for regional concerts. Partners include the Wild Writer's Literary Festival, St. Jerome's University, <b>Perimeter Institute</b> and <b>CIGI</b>, the Waterloo & Kitchener public libraries, and the Woolwich Community Health Centre.</p>
      <p>⭐ <b>The staff</b> — Chris (manager), Alex (queer fiction), Sena (manga), Jess (poetry), Sarah (kids) and Tom (fiction & sci-fi) — review books on the store blog and interview authors in-store.</p>
      <p class="tiny">Mon–Wed 9–6 · Thu–Fri 9–8 · Sat 9–6 · Sun 12–5 · (519) 884-2665 · hello@wordsworthbooks.com · wordsworthbooks.com.</p>
      <button class="big-btn" id="rok">See you at the club meeting. (Well — at the shop. The rest is top secret.)</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function wordsWorthSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const wall = night ? "#6e5f49" : "#f0e7d2";
    const wains = night ? "#4a3c28" : "#6b4f33";
    const wood = night ? "#3d2c1e" : "#6b4f33";
    const woodDk = night ? "#2e2116" : "#4f3a26";
    const green = night ? "#24463a" : "#2f5d46";
    const lbl = night ? "#ffd98a" : "#5d4433";
    const sub = night ? "#d8c8a8" : "#6b5636";
    const spine = (x, y, c) => `<rect x="${x}" y="${y}" width="12" height="38" rx="1.5" fill="${c}" stroke="rgba(0,0,0,.18)" stroke-width="1"/>`;
    return `
    <rect width="780" height="470" fill="${wall}"/>
    <rect y="380" width="780" height="90" fill="${wains}" opacity=".25"/>
    <rect y="470" width="780" height="170" fill="${night ? "#2c211a" : "#5a4632"}"/>
    <path d="M0 520 h780 M0 570 h780 M130 470 v170 M270 470 v170 M410 470 v170 M550 470 v170 M690 470 v170" stroke="rgba(0,0,0,.2)" stroke-width="2.5"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.16)"/>
    <text x="390" y="46" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="23" fill="${lbl}">📚 WORDS WORTH BOOKS</text>
    <text x="390" y="70" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="${sub}">96 KING ST S · WATERLOO · SINCE 1984 · INDEPENDENT · WOMEN-OWNED</text>
    <!-- door back onto King St S -->
    <rect x="46" y="150" width="76