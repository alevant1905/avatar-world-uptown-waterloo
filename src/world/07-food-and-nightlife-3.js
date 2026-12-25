="M0 -26 L0 26 M-26 0 L26 0 M-18 -18 L18 18 M18 -18 L-18 18" stroke="#f2ead6" stroke-width="1.4"/><circle r="6" fill="#e5533d"/><path d="M-2 -34 l2 -8 l2 8 Z" fill="#ffd166"/></g>
      <text x="510" y="420" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#ffd166">THE GAMES CORNER</text>
      <text x="510" y="432" text-anchor="middle" font-family="Arial" font-size="6" fill="#cfe3d6">pool · darts · foosball · cornhole · crokinole · mini golf · video games</text>
    </g>
    <!-- kitchen pass -->
    <g>
      <rect x="600" y="380" width="120" height="120" rx="6" fill="${wood}" stroke="${woodDk}" stroke-width="3"/>
      <rect x="610" y="392" width="100" height="40" rx="4" fill="#2b2d31"/>
      <ellipse cx="640" cy="412" rx="16" ry="7" fill="#8a5a44"/><path d="M624 408 q16 -10 32 0" stroke="#ffd166" stroke-width="2.5" fill="none"/>
      <ellipse cx="684" cy="412" rx="12" ry="6" fill="#c98d5a"/>
      <text x="660" y="452" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="#ffd166">THE BIG ABE · $23.95</text>
      <text x="660" y="464" text-anchor="middle" font-family="Arial" font-size="6" fill="#cfe3d6">double smash · bacon-onion jam · Abe sauce</text>
      <text x="660" y="486" text-anchor="middle" font-family="Arial" font-size="6" fill="#9fd6b0">pretzels $14.95 · wings $19.95 · stout cake $12.95</text>
    </g>
    <!-- trivia + happy hour board -->
    <g>
      <rect x="648" y="150" width="104" height="160" rx="6" fill="#2b3a2e" stroke="${wood}" stroke-width="5"/>
      <text x="700" y="174" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#f2ead6">WHAT'S ON</text>
      <path d="M658 182 h84" stroke="#f2ead6" stroke-width="1.4" opacity=".6"/>
      <text x="700" y="200" text-anchor="middle" font-family="Arial" font-size="7" fill="#ffd166">🎯 TRIVIA THURSDAYS</text>
      <text x="700" y="214" text-anchor="middle" font-family="Arial" font-size="7" fill="#f2ead6">8 pm · teams at the bar</text>
      <text x="700" y="232" text-anchor="middle" font-family="Arial" font-size="7" fill="#4cc9f0">🍻 HAPPY HOUR</text>
      <text x="700" y="246" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#f2ead6">weekdays 3–5 · after 9 pm</text>
      <text x="700" y="260" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#9fd6b0">$2 off draft, cocktails, apps</text>
      <text x="700" y="284" text-anchor="middle" font-size="11">🍺</text>
    </g>
    <!-- window onto King St S -->
    <g>
      <rect x="652" y="340" width="92" height="130" rx="6" fill="#f2ead6" stroke="#d9cbb0" stroke-width="3"/>
      <rect x="660" y="348" width="76" height="114" rx="3" fill="${night ? "#26324a" : "#cfe8f7"}"/>
      <circle cx="686" cy="374" r="9" fill="${night ? "#f2ead6" : "#ffd166"}" opacity=".9"/>
      <path d="M660 432 q24 -12 76 -6 v36 h-76 Z" fill="#5f9e54"/>
      <rect x="678" y="420" width="26" height="14" rx="3" fill="#8a5a44"/>
      <path d="M698 348 v114 M660 402 h76" stroke="#f2ead6" stroke-width="3"/>
      ${ifWeatherBits(662, 352, 72, 100)}
      <text x="698" y="486" text-anchor="middle" font-family="Arial" font-size="6.2" fill="#cfe3d6">King St S toward the square</text>
    </g>`;
  }

  function abeErbHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St S"),
      { x: 170, emoji: "🍺", label: "Order a flight at the taps", fn: () => {
          if (!st.done.abeTaps) { st.done.abeTaps = true; GameAPI.save(); addCoins(1); }
          toast("🍺 A flight of four, $13.95: Abe Light, 1857 Kölsch, Transatlantic NEIPA, Buggywhip IPA — or the Men in Night stout and Malt Maverick amber. House brews, casual and crafted. +1 🪙");
          beep(392, 0.07, "triangle"); beep(494, 0.09, "triangle", 0.05, 0.08);
        } },
      { x: 290, emoji: "🛋️", label: "Sink into the lounge", fn: () => {
          if (!st.done.abeLounge) { st.done.abeLounge = true; GameAPI.save(); addCoins(1); }
          toast("🛋️ Sleek yet cosy — the booth by the window is made for relaxing, sipping and connecting. Trivia teams form here on Thursdays. +1 🪙");
        } },
      { x: 410, emoji: "🎱", label: "Challenge someone to pool", fn: () => {
          if (!st.done.abeGames) { st.done.abeGames = true; GameAPI.save(); addCoins(1); }
          toast("🎱 The games corner: pool, darts, foosball, cornhole, crokinole, mini golf and video games. You rack 'em up — the break is always satisfying. +1 🪙");
        } },
      { x: 530, emoji: "🍔", label: "Order The Big Abe", fn: () => {
          if (!st.done.abeFood) { st.done.abeFood = true; GameAPI.save(); addCoins(1); }
          toast("🍔 The Big Abe — double smash, American cheese, bacon-onion jam and Abe sauce. Big, messy, and worth every bite. $23.95 with house-cut fries. +1 🪙");
        } },
      { x: 655, emoji: "🎯", label: "Read the what's-on board", fn: () => {
          if (!st.done.abeBoard) { st.done.abeBoard = true; GameAPI.save(); addCoins(1); }
          toast("🎯 Trivia every Thursday at 8 pm (come as a team or form one at the bar) — and happy hour weekdays 3–5 plus after 9 pm in Waterloo: $2 off drafts, cocktails and apps. +1 🪙");
        } },
      { x: 700, emoji: "🌆", label: "Watch King St S from the window", fn: () => {
          toast("🌆 From the window: King St S heading toward the square, the fountain glinting, the ION humming past. Casual. Crafted. Intentional.");
          beep(330, 0.08, "sine");
        } },
    ];
  }

  /* ---------------- Midnight Run Café — 84 King St N (round 97) ---------------- */
  function openMidnightRun() {
    showModal(`<div class="result"><div class="big-emoji">🌙☕</div>
      <h2>Midnight Run Café — 84 King St N</h2>
      <p class="mini-sub">Uptown's cozy, slightly-European café and live music venue in the historic King Street block: low lighting, quiet corners, heavy chairs (on purpose) and a vintage soul. A favourite spot to study, meet friends, or catch a poetry open mic — and open later than most coffee shops, 8:30 am to 7 or 8 pm every day. 4.5 stars from 600+ neighbours.</p>
      <button class="big-btn" id="in-midnightrun">🚪 Step inside the café</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="mr-menu">☕ The drinks &amp; the bagel counter</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="mr-events">🎤 Poetry nights &amp; the silent book club</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just people-watching</button></div>`);
    $("#in-midnightrun").addEventListener("click", () => enterInterior("midnightrun"));
    $("#mr-menu").addEventListener("click", openMrMenu);
    $("#mr-events").addEventListener("click", openMrEvents);
    $("#rok").addEventListener("click", closeModal);
  }

  function openMrMenu() {
    showModal(`<div class="result">
      <h2>☕ Midnight Run — Drinks &amp; Bites</h2>
      <p class="mini-sub">84 King St N · hand-crafted, dairy-free milks available</p>
      <p>🥛 <b>Espresso bar</b> — cappuccino & flat white (locals rate it the best in the region), mocha latté, matcha & chai lattés, iced chai with oat milk, and the Nakamura bean latté.</p>
      <p>🥯 <b>Bagel counter</b> — smoked salmon & cream cheese bagels on sesame or whole wheat, plus Montreal smoked meat sandwiches.</p>
      <p>🍰 <b>Sweets</b> — lemon poppy seed cake, matcha cookies, and a chocolate chip cookie worth the walk down King.</p>
      <p class="tiny">Hours: Mon 8:30–7 · Tue–Sat 8:30–8 · Sun 8:30–7 · (226) 609-0128 · midnightruncafe.ca · stable Wi-Fi & grab-and-go for the GO Train.</p>
      <button class="big-btn" id="rok">One flat white, please.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function openMrEvents() {
    showModal(`<div class="result">
      <h2>🎤 Nights at the Midnight Run</h2>
      <p class="mini-sub">84 King St N · café by day, live music venue by night</p>
      <p>🎤 <b>Poetry open mic</b> — Uptown's verses come out at night. Bring yours, or just bring an ear.</p>
      <p>📖 <b>Silent book club</b> — everyone reads the same book, nobody talks, everybody is deeply understood.</p>
      <p>🎶 <b>Chill events most weekend nights</b> — it's a licensed live music venue too: the low light and calm corner booths suit a record spin or an acoustic set beautifully.</p>
      <p class="tiny">Working session? Stable fast internet, plenty of outlets-hunting chairs, and a small outside patio with a European feel.</p>
      <button class="big-btn" id="rok">See you at open mic.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function midnightRunSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const wall = night ? "#2e2420" : "#463831";
    const wains = night ? "#241c18" : "#3a2e28";
    const wood = night ? "#3d2c1e" : "#6b4f33";
    const woodDk = night ? "#2e2116" : "#4f3a26";
    return `
    <rect width="780" height="470" fill="${wall}"/>
    <rect y="380" width="780" height="90" fill="${wains}"/>
    <rect y="470" width="780" height="170" fill="${night ? "#2c211a" : "#4a3a2c"}"/>
    <path d="M0 520 h780 M0 570 h780 M120 470 v170 M260 470 v170 M400 470 v170 M540 470 v170 M680 470 v170" stroke="rgba(0,0,0,.22)" stroke-width="2.5"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.18)"/>
    <text x="390" y="46" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="23" fill="#ffd98a">🌙 MIDNIGHT RUN CAFÉ</text>
    <text x="390" y="70" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#d8c8b8">84 KING ST N · UPTOWN WATERLOO · CAFE, BAKERY & LIVE MUSIC VENUE · SINCE THE BLOCK GOT COZY</text>
    <!-- string of edison bulbs -->
    <path d="M132 102 q128 24 258 0 q128 -24 258 0" stroke="${woodDk}" stroke-width="2" fill="none"/>
    ${[152, 212, 272, 332, 392, 452, 512, 572, 632].map((bx, i) => `<circle cx="${bx}" cy="${110 + (i % 2) * 12}" r="4" fill="#ffd98a" opacity="${night ? ".95" : ".75"}"/>`).join("")}
    <!-- door back onto King St N -->
    <rect x="46" y="150" width="76" height="410" rx="5" fill="${woodDk}"/>
    <rect x="53" y="158" width="62" height="236" rx="3" fill="#cfe8f7"/>
    <path d="M84 158 V394" stroke="${woodDk}" stroke-width="3"/>
    ${ifWeatherBits(55, 162, 58, 228)}
    <rect x="53" y="400" width="62" height="154" rx="3" fill="${wood}"/>
    <rect x="60" y="330" width="7" height="42" rx="3.5" fill="#ffd166"/>
    <text x="84" y="138" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="${woodDk}">KING ST N</text>
    <!-- espresso bar -->
    <g>
      <rect x="140" y="380" width="130" height="120" rx="6" fill="${wood}" stroke="${woodDk}" stroke-width="3"/>
      <rect x="150" y="330" width="64" height="50" rx="6" fill="#8b9099" stroke="#5a6273" stroke-width="2.5"/>
      <rect x="158" y="380" width="10" height="14" fill="#5a6273"/><rect x="196" y="380" width="10" height="14" fill="#5a6273"/>
      <circle cx="166" cy="352" r="7" fill="#2b2d31"/><circle cx="198" cy="352" r="7" fill="#2b2d31"/>
      <rect x="224" y="352" width="14" height="28" rx="3" fill="#f2ead6"/><rect x="242" y="358" width="12" height="22" rx="3" fill="#e8dcc2"/>
      <circle cx="280" cy="352" r="13" fill="#e8b88a"/><path d="M267 348 q13 -11 26 0 l-2 -8 q-11 -7 -22 0 Z" fill="#2b2118"/><rect x="268" y="365" width="24" height="16" rx="5" fill="#1f6f54"/>
      <text x="205" y="420" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#ffd98a">THE ESPRESSO BAR</text>
    </g>
    <!-- bagel counter -->
    <g>
      <rect x="292" y="400" width="110" height="100" rx="6" fill="${wood}" stroke="${woodDk}" stroke-width="3"/>
      ${[[312, 388], [336, 384], [360, 388], [384, 384]].map(([bx, by]) => `<circle cx="${bx}" cy="${by}" r="11" fill="#d9a05b" stroke="#a9752f" stroke-width="2"/><circle cx="${bx}" cy="${by}" r="4" fill="${wall}"/>`).join("")}
      <rect x="300" y="366" width="26" height="10" rx="3" fill="#f2ead6"/><text x="313" y="362" text-anchor="middle" font-family="Arial" font-size="5.5" fill="#d8c8b8">cream cheese</text>
      <path d="M348 368 q14 -8 28 0 l-4 8 h-20 Z" fill="#f0705a"/><text x="362" y="362" text-anchor="middle" font-family="Arial" font-size="5.5" fill="#d8c8b8">smoked salmon</text>
      <text x="347" y="430" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="#ffd98a">SMOKED SALMON &amp; CREAM CHEESE</text>
      <text x="347" y="444" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#d8c8b8">sesame · whole wheat · Montreal smoked meat</text>
    </g>
    <!-- pastry case -->
    <g>
      <rect x="424" y="330" width="104" height="170" rx="6" fill="#cfe8f7" opacity=".35" stroke="#8b9099" stroke-width="3"/>
      <path d="M424 390 h104 M424 440 h104" stroke="#8b9099" stroke-width="2.5"/>
      <path d="M436 388 l20 -22 l4 22 Z" fill="#ffd166" stroke="#d9a23b" stroke-width="1.6"/><text x="448" y="382" text-anchor="middle" font-family="Arial" font-size="5" fill="#7a5c3e">lemon poppy</text>
      <circle cx="486" cy="378" r="8" fill="#7fb069"/><circle cx="504" cy="380" r="7" fill="#8bc78b"/>
      <circle cx="440" cy="430" r="8" fill="#8a5a44"/><circle cx="458" cy="432" r="8" fill="#7a4a34"/><circle cx="476" cy="430" r="8" fill="#8a5a44"/>
      <circle cx="444" cy="430" r="1.4" fill="#3a2418"/><circle cx="462" cy="432" r="1.4" fill="#3a2418"/><circle cx="480" cy="430" r="1.4" fill="#3a2418"/>
      <rect x="424" y="470" width="104" height="30" rx="4" fill="${wood}"/>
      <text x="476" y="490" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="#ffd98a">MATCHA COOKIE · CHOC CHIP</text>
    </g>
    <!-- silent book club corner -->
    <g>
      <rect x="548" y="300" width="86" height="120" rx="5" fill="${woodDk}" stroke="${wood}" stroke-width="2.5"/>
      ${[[556, "#e5533d"], [566, "#4361ee"], [576, "#06d6a0"], [586, "#ffd166"], [596, "#9a68e0"], [606, "#4cc9f0"], [616, "#f0705a"]].map(([bx, c]) => `<rect x="${bx}" y="312" width="8" height="44" rx="1.5" fill="${c}"/>`).join("")}
      ${[[556, "#f4a259"], [568, "#588157"], [580, "#b3271e"], [592, "#274b65"], [604, "#8a6d1f"]].map(([bx, c]) => `<rect x="${bx}" y="368" width="9" height="40" rx="1.5" fill="${c}"/>`).join("")}
      <text x="591" y="290" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#ffd98a">SILENT BOOK CLUB</text>
      <g><rect x="556" y="440" width="60" height="40" rx="10" fill="#7a1f2b"/><rect x="550" y="470" width="72" height="16" rx="8" fill="#8f2836"/><rect x="560" y="486" width="10" height="16" fill="${woodDk}"/><rect x="602" y="486" width="10" height="16" fill="${woodDk}"/></g>
    </g>
    <!-- events chalkboard -->
    <g>
      <rect x="648" y="150" width="104" height="150" rx="6" fill="#2b3a2e" stroke="${wood}" stroke-width="5"/>
      <text x="700" y="174" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#f2ead6">THIS WEEK</text>
      <path d="M658 182 h84" stroke="#f2ead6" stroke-width="1.4" opacity=".6"/>
      <text x="700" y="200" text-anchor="middle" font-family="Arial" font-size="7" fill="#ffd166">🎤 POETRY OPEN MIC</text>
      <text x="700" y="216" text-anchor="middle" font-family="Arial" font-size="7" fill="#4cc9f0">📖 SILENT BOOK CLUB</text>
      <text x="700" y="232" text-anchor="middle" font-family="Arial" font-size="7" fill="#f2ead6">🎶 CHILL NIGHTS</text>
      <text x="700" y="248" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#d8c8b8">weekends · live music venue</text>
      <text x="700" y="272" text-anchor="middle" font-size="11">🌙</text>
    </g>
    <!-- window: the european feel + patio -->
    <g>
      <rect x="652" y="330" width="92" height="140" rx="6" fill="#f2ead6" stroke="#d9cbb0" stroke-width="3"/>
      <rect x="660" y="338" width="76" height="124" rx="3" fill="${night ? "#26324a" : "#cfe8f7"}"/>
      <circle cx="686" cy="366" r="9" fill="${night ? "#f2ead6" : "#ffd166"}" opacity=".9"/>
      <path d="M660 430 q24 -12 76 -6 v38 h-76 Z" fill="#5f9e54"/>
      <rect x="676" y="418" width="26" height="14" rx="3" fill="#8a5a44"/>
      <path d="M698 338 v124 M660 400 h76" stroke="#f2ead6" stroke-width="3"/>
      ${ifWeatherBits(662, 342, 72, 110)}
      <text x="698" y="486" text-anchor="middle" font-family="Arial" font-size="6.2" fill="#d8c8b8">the little patio · heavy chairs inside</text>
    </g>`;
  }

  function midnightRunHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St N"),
      { x: 190, emoji: "☕", label: "Order at the espresso bar", fn: () => {
          if (!st.done.mrBar) { st.done.mrBar = true; GameAPI.save(); addCoins(1); }
          toast("☕ A flat white — locals rate it the best in the region — or the Nakamura bean latté, matcha, chai, or iced chai with oat milk. Dairy-free milks for everyone. +1 🪙");
          beep(392, 0.07, "triangle"); beep(494, 0.09, "triangle", 0.05, 0.08);
        } },
      { x: 320, emoji: "🥯", label: "Hit the bagel counter", fn: () => {
          if (!st.done.mrBagels) { st.done.mrBagels = true; GameAPI.save(); addCoins(1); }
          toast("🥯 Smoked salmon & cream cheese on a sesame or whole-wheat bagel — the customer favourite — or a Montreal smoked meat sandwich. +1 🪙");
        } },
      { x: 445, emoji: "🍰", label: "Peer into the pastry case", fn: () => {
          if (!st.done.mrPastries) { st.done.mrPastries = true; GameAPI.save(); addCoins(1); }
          toast("🍰 Lemon poppy seed cake, matcha cookies, and a chocolate chip cookie worth the walk down King Street. You get the last one. It's a good day. +1 🪙");
        } },
      { x: 555, emoji: "📖", label: "Join the silent book club", fn: () => {
          if (!st.done.mrBooks) { st.done.mrBooks = true; GameAPI.save(); addCoins(1); }
          toast("📖 Silent book club: everyone reads the same book, nobody talks, and somehow everybody is deeply understood. You join the armchair. +1 🪙");
        } },
      { x: 655, emoji: "🎤", label: "Read the events board", fn: () => {
          if (!st.done.mrEvents) { st.done.mrEvents = true; GameAPI.save(); addCoins(1); }
          toast("🎤 Poetry open mic, silent book club, and chill events most weekend nights — the Midnight Run is a licensed live music venue too. +1 🪙");
        } },
      { x: 700, emoji: "🌙", label: "Watch the evening settle over King St", fn: () => {
          toast("🌙 From the window: King Street at night, the patio tables emptying, the vintage lamps glowing. Study here, or just breathe — that's the whole menu.");
          beep(330, 0.08, "sine");
        } },
    ];
  }

  /* ---------------- Old Firehall Dessert Café — 35 King St N (round 97) ---------------- */
  function openOldFirehall() {
    showModal(`<div class="result"><div class="big-emoji">🍨🍪</div>
      <h2>Old Firehall Dessert Café — 35 King St N</h2>
      <p class="mini-sub">Beside the 1913 post office with its clock tower, Uptown's sweet spot since December 2025: handcrafted gelato, high-quality ice cream, gourmet ice cream cookie sandwiches and signature milkshakes built on Kawartha's. Modern, welcoming, and dangerously good — a single scoop is $6.50 and the cookie sandwiches are $10.99.</p>
      <button class="big-btn" id="in-oldfirehall">🚪 Step into the dessert café</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="of-menu">🍨 The full menu &amp; prices</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="of-about">🏛️ The old firehall &amp; hours</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just window-licking</button></div>`);
    $("#in-oldfirehall").addEventListener("click", () => enterInterior("oldfirehall"));
    $("#of-menu").addEventListener("click", openOfMenu);
    $("#of-about").addEventListener("click", openOfAbout);
    $("#rok").addEventListener("click", closeModal);
  }

  function openOfMenu() {
    showModal(`<div class="result">
      <h2>🍨 Old Firehall — The Menu</h2>
      <p class="mini-sub">35 King St N · ice cream or gelato, your call</p>
      <p>🍨 <b>Scoops</b> — cup $6.50 · classic waffle cone $7.50 · Belgian waffle cone $7.99 · decorated waffle cone (chocolate dip + toppings) $7.99. Same price whether it's ice cream or handcrafted gelato.</p>
      <p>🍪 <b>Gourmet ice cream cookie sandwiches — $10.99</b> — It's My Birthday!! (confetti cookie, vanilla, rainbow sprinkles) · The Sugar and the Diva (salty caramel + death by chocolate) · The Tuxedo (cookies & cream) · S'Mores (campfire marshmallow) · Cookie Dough (the popular one) · Vegan Lover (oat milk PB brownie) · Red Velvet Dreams · Gluten Free Lovers (mint chocolate chip). Make Your Own $10.99 · pick an OFC bakery cookie $8.99.</p>
      <p>🥤 <b>Signature milkshakes — $7.99</b> — Tall, Dark & Handsome (Kawartha's death by chocolate, whipped cream, chocolate shavings) · The Unicorn (Kawartha's cotton candy + gourmet cotton candy).</p>
      <p>🍫 <b>Toppings — $0.89 each</b> — sprinkles, peanuts, Skor, Oreo, Smarties, M&Ms.</p>
      <p class="tiny">Also: freshly roasted organic/fair-trade beans, premium teas & tea lattés, and Old Firehall hot chocolate · 905-691-1048 · oldfirehallconfectionery.com.</p>
      <button class="big-btn" id="rok">The Unicorn, obviously.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function openOfAbout() {
    showModal(`<div class="result">
      <h2>🏛️ The Old Firehall & Hours</h2>
      <p class="mini-sub">35 King St N · beside the 1913 post office clock tower</p>
      <p>🕰️ <b>The address</b> — 35 King St N is home to the old post office that opened in 1913 with its clock tower; the dessert café carries the firehall name beside it, and Uptown's sweet tooth has been winning here since December 2025.</p>
      <p>🍦 <b>The ice cream</b> — handcrafted gelato and high-quality ice cream (the milkshakes run on Kawartha's), with unique flavours, gourmet cookie sandwiches and beautifully crafted desserts.</p>
      <p>🕚 <b>Hours</b> — Sunday 10 am–10 pm · Monday–Thursday 10 am–11 pm · Friday & Saturday 10 am–1 am.</p>
      <p class="tiny">905-691-1048 · oldfirehallconfectionery.com · quick indulgence or a relaxed visit with friends — both approved.</p>
      <button class="big-btn" id="rok">Sweet dreams, Uptown.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function oldFirehallSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const wall = night ? "#b9a2ab" : "#f7e3ea";
    const wains = night ? "#8f7580" : "#e8c3d1";
    const counter = night ? "#7a5c68" : "#b3567a";
    return `
    <rect width="780" height="470" fill="${wall}"/>
    <rect y="380" width="780" height="90" fill="${wains}"/>
    <rect y="470" width="780" height="170" fill="${night ? "#d9cdd2" : "#f2e8ec"}"/>
    ${Array.from({ length: 13 }, (_, i) => `<rect x="${i * 60}" y="${470 + (i % 2) * 0}" width="60" height="85" fill="${i % 2 ? (night ? "#c9bcc2" : "#e8d5dc") : (night ? "#e5dade" : "#fff")}" opacity=".7"/>`).join("")}
    <path d="M0 555 h780 M0 600 h780" stroke="rgba(120,80,100,.2)" stroke-width="2"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.12)"/>
    <text x="390" y="46" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="22" fill="${night ? "#5d3a4a" : "#b3567a"}">🍨 OLD FIREHALL DESSERT CAFÉ</text>
    <text x="390" y="70" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="${night ? "#6e5560" : "#8a5a70"}">35 KING ST N · GELATO · ICE CREAM · GOURMET COOKIE SANDWICHES · OPENED DEC 2025</text>
    <!-- door back onto King St N -->
    <rect x="46" y="150" width="76" height="410" rx="5" fill="${counter}"/>
    <rect x="53" y="158" width="62" height="236" rx="3" fill="#cfe8f7"/>
    <path d="M84 158 V394" stroke="${counter}" stroke-width="3"/>
    ${ifWeatherBits(55, 162, 58, 228)}
    <rect x="53" y="400" width="62" height="154" rx="3" fill="${night ? "#8f7580" : "#d98aa8"}"/>
    <rect x="60" y="330" width="7" height="42" rx="3.5" fill="#ffd166"/>
    <text x="84" y="138" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="${counter}">KING ST N</text>
    <!-- gelato display case -->
    <g>
      <rect x="140" y="330" width="130" height="170" rx="8" fill="#cfe8f7" opacity=".4" stroke="#8b9099" stroke-width="3.5"/>
      ${[[160, 366, "#f4a259"], [192, 366, "#8a5a44"], [224, 366, "#7fb069"], [256, 366, "#f0705a"], [160, 402, "#ffd166"], [192, 402, "#4cc9f0"], [224, 402, "#f2ead6"], [256, 402, "#9a68e0"]].map(([gx, gy, c]) => `<ellipse cx="${gx}" cy="${gy}" rx="14" ry="7" fill="${c}" stroke="rgba(0,0,0,.15)" stroke-width="1.5"/><path d="M${gx - 6} ${gy - 2} q6 -6 12 0" stroke="rgba(255,255,255,.5)" stroke-width="1.5" fill="none"/>`).join("")}
      <path d="M140 386 h130 M140 422 h130" stroke="#8b9099" stroke-width="2.5"/>
      <rect x="140" y="452" width="130" height="48" rx="5" fill="${counter}"/>
      <text x="205" y="472" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#fff">HANDCRAFTED GELATO</text>
      <text x="205" y="486" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#ffe3ee">cup $6.50 · waffle cone $7.50 · Belgian $7.99</text>
    </g>
    <!-- gourmet cookie-sandwich wall -->
    <g>
      <rect x="292" y="300" width="120" height="130" rx="6" fill="${night ? "#e5dade" : "#fff"}" stroke="${counter}" stroke-width="3"/>
      <text x="352" y="318" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="${night ? "#5d3a4a" : "#b3567a"}">COOKIE SANDWICHES · $10.99</text>
      ${[[306, 330, "IT'S MY BIRTHDAY!!"], [306, 356, "THE TUXEDO"], [306, 382, "S'MORES · COOKIE DOUGH"], [306, 408, "VEGAN LOVER · RED VELVET"]].map(([tx, ty, label]) => `<g><circle cx="${tx + 8}" cy="${ty}" r="7" fill="#c98d5a"/><circle cx="${tx + 20}" cy="${ty}" r="7" fill="#b3763f"/><rect x="${tx + 9}" y="${ty - 2}" width="10" height="4" rx="2" fill="#f2ead6"/><text x="${tx + 34}" y="${ty + 3}" text-anchor="start" font-family="Arial" font-weight="bold" font-size="5.6" fill="#5d3a4a">${label}</text></g>`).join("")}
      <text x="352" y="446" text-anchor="middle" font-family="Arial" font-size="6" fill="#8a5a70">make your own · or pick an OFC bakery cookie $8.99</text>
    </g>
    <!-- milkshake station -->
    <g>
      <rect x="432" y="350" width="96" height="150" rx="6" fill="${counter}"/>
      ${[[452, "#4a2c1a"], [484, "#f497c4"]].map(([mx, c]) => `<g><rect x="${mx}" y="360" width="22" height="52" rx="5" fill="#8b9099" stroke="#5a6273" stroke-width="2"/><rect x="${mx + 4}" y="412" width="14" height="22" rx="3" fill="#f2ead6"/><path d="M${mx + 4} 412 q7 -10 14 0" fill="${c}"/><rect x="${mx + 7}" y="352" width="8" height="10" rx="2" fill="#5a6273"/></g>`).join("")}
      <text x="480" y="452" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="#fff">TALL, DARK & HANDSOME</text>
      <text x="480" y="464" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="#fff">THE UNICORN · $7.99</text>
      <text x="480" y="482" text-anchor="middle" font-family="Arial" font-size="6" fill="#ffe3ee">Kawartha's ice cream, whipped cream, gourmet garnish</text>
    </g>
    <!-- toppings bar -->
    <g>
      <rect x="548" y="390" width="110" height="110" rx="6" fill="${night ? "#e5dade" : "#fff"}" stroke="${counter}" stroke-width="3"/>
      ${[[562, "#ffd166", "SPRINKLES"], [584, "#d9a05b", "PEANUTS"], [606, "#b3763f", "SKOR"], [628, "#3a3d44", "OREO"], [650, "#e5533d", "SMARTIES"]].map(([tx, c, label]) => `<g><rect x="${tx}" y="410" width="18" height="30" rx="3" fill="${c}" stroke="rgba(0,0,0,.2)" stroke-width="1.5"/><text x="${tx + 9}" y="452" text-anchor="middle" font-family="Arial" font-size="4.6" fill="#5d3a4a">${label}</text></g>`).join("")}
      <text x="603" y="380" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${night ? "#5d3a4a" : "#b3567a"}">TOPPINGS · $0.89 EACH</text>
      <text x="603" y="470" text-anchor="middle" font-family="Arial" font-size="6" fill="#8a5a70">and M&M's for the sixth bin — we promise</text>
    </g>
    <!-- waffle cone iron + menu board -->
    <g>
      <rect x="676" y="150" width="88" height="180" rx="6" fill="#2b3a2e" stroke="${counter}" stroke-width="4"/>
      <text x="720" y="172" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#f2ead6">MENU</text>
      <text x="720" y="190" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#ffd166">CUP $6.50 · CONE $7.50</text>
      <text x="720" y="204" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#ffd166">BELGIAN CONE $7.99</text>
      <text x="720" y="218" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#f2ead6">SANDWICHES $10.99</text>
      <text x="720" y="232" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#f2ead6">SHAKES $7.99</text>
      <text x="720" y="246" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#f2ead6">TOPPINGS $0.89</text>
      <path d="M686 256 h68" stroke="#f2ead6" stroke-width="1.2" opacity=".5"/>
      <text x="720" y="272" text-anchor="middle" font-family="Arial" font-size="6" fill="#9fd6b0">SUN 10–10 · MON–THU 10–11</text>
      <text x="720" y="284" text-anchor="middle" font-family="Arial" font-size="6" fill="#9fd6b0">FRI–SAT 10–1 AM</text>
      <text x="720" y="304" text-anchor="middle" font-size="11">🍦</text>
      <g transform="translate(700 360)">
        <rect x="-16" y="0" width="32" height="26" rx="4" fill="#8b9099" stroke="#5a6273" stroke-width="2"/>
        <path d="M-12 6 h24 M-12 12 h24 M-12 18 h24" stroke="#5a6273" stroke-width="1.6"/>
        ${[[-8, 34], [0, 40], [8, 34]].map(([cx2, cy2]) => `<path d="M${cx2 - 6} ${cy2} l6 16 l6 -16 Z" fill="#d9a05b" stroke="#a9752f" stroke-width="1.4"/>`).join("")}
        <text x="0" y="64" text-anchor="middle" font-family="Arial" font-size="5.6" fill="#8a5a70">waffle cone iron</text>
      </g>
    </g>`;
  }

  function oldFirehallHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St N"),
      { x: 200, emoji: "🍨", label: "Pick a gelato from the case", fn: () => {
          if (!st.done.ofGelato) { st.done.ofGelato = true; GameAPI.save(); addCoins(1); }
          toast("🍨 Handcrafted gelato — cup $6.50, classic waffle cone $7.50, Belgian waffle cone $7.99. Same price whether it's gelato or ice cream. You pick salty caramel. +1 🪙");
          beep(523, 0.07, "triangle"); beep(659, 0.09, "triangle", 0.05, 0.08);
        } },
      { x: 340, emoji: "🍪", label: "Study the cookie-sandwich wall", fn: () => {
          if (!st.done.ofSandwich) { st.done.ofSandwich = true; GameAPI.save(); addCoins(1); }
          toast("🍪 It's My Birthday!!, The Tuxedo, S'Mores, Cookie Dough (the popular one), Vegan Lover, Red Velvet Dreams, Gluten Free Lovers — $10.99, or build your own. +1 🪙");
        } },
      { x: 460, emoji: "🥤", label: "Watch a signature milkshake", fn: () => {
          if (!st.done.ofShakes) { st.done.ofShakes = true; GameAPI.save(); addCoins(1); }
          toast("🥤 Tall, Dark & Handsome — Kawartha's death by chocolate with whipped cream and chocolate shavings — or The Unicorn, cotton candy with gourmet cotton candy on top. $7.99. +1 🪙");
        } },
      { x: 590, emoji: "🍫", label: "Load up the toppings bar", fn: () => {
          if (!st.done.ofToppings) { st.done.ofToppings = true; GameAPI.save(); addCoins(1); }
          toast("🍫 Sprinkles, peanuts, Skor, Oreo, Smarties, M&Ms — $0.89 each, and yes, you may load the whole cone. The waffle cone iron is right there. +1 🪙");
        } },
      { x: 720, emoji: "📋", label: "Read the menu board & hours", fn: () => {
          if (!st.done.ofMenu) { st.done.ofMenu = true; GameAPI.save(); addCoins(1); }
          toast("📋 Scoops from $6.50, sandwiches $10.99, shakes $7.99 — and hours: Sun 10–10, Mon–Thu 10–11, Fri & Sat 10–1 am. Uptown's sweet spot since December 2025. +1 🪙");
        } },
    ];
  }

  /* ---------------- The Jazz Room — inside the Huether Hotel (round 96) ---------------- */
  function openJazzRoom() {
    showModal(`<div class="result"><div class="big-emoji">🎷✨</div>
      <h2>The Jazz Room — inside the Huether Hotel</h2>
      <p class="mini-sub">59 King Street North, at the corner of King & Princess St — live jazz in Uptown Waterloo since 2011, presented by the volunteer-run Grand River Jazz Society. An exceptional stage, superb acoustics and an intimate listening room: one of Canada's premier live jazz venues. Fridays feature the local scene; Saturdays bring players in from Vancouver, Toronto and New York City — the society's dual mandate is to support exceptional local musicians and invite talent from elsewhere. Friday & Saturday nights 8–10:30 pm, Soul/R&B on select Thursdays, and special Sunday matinees. Enter through the King Street doors closest to Princess Street and the 1842 Café.</p>
      <button class="big-btn" id="in-jazzroom">🚪 Step into the listening room</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="jazz-whats-on">📻 Season 16 — what's on</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="jazz-jam">🥁 The free Jazz Jam</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just listening at the door</button></div>`);
    $("#in-jazzroom").addEventListener("click", () => enterInterior("jazzroom"));
    $("#jazz-whats-on").addEventListener("click", openJazzWhatsOn);
    $("#jazz-jam").addEventListener("click", openJazzJam);
    $("#rok").addEventListener("click", closeModal);
  }

  function openJazzWhatsOn() {
    showModal(`<div class="result">
      <h2>📻 Season 16 — The Poster Board</h2>
      <p class="mini-sub">The Jazz Room · Grand River Jazz Society · poster board as of December 2026</p>
      <p>🎤 <b>Fri Dec 4</b> — Sonja Gustafson: London's award-winning jazz songstress, with Nevin Campbell (piano), Larry Ernewein (bass) & Rich Brisco (drums).</p>
      <p>🎷 <b>Sat Dec 5</b> — Roy Patterson Quartet: the award-winning Canadian guitarist from rural Nova Scotia, with Andrew Downing, Nick Fraser & Michael Davidson on vibes.</p>
      <p>🎶 <b>Thu Dec 10</b> — Quisha Wint: A Soulful Holiday (Thursday Soul Series) — Christmas favourites with warmth and energy.</p>
      <p>🎹 <b>Fri Dec 11</b> — Rob Fekete Quintet, album release! The Canadian jazz pianist (36 years on stage, U of T Master of Music) with two self-titled releases.</p>
      <p>🎺 <b>Sat Dec 12</b> — Tom Reynolds Trio, grown out of Sunday services at St. Andrew's United Church in Toronto.</p>
      <p>🎄 <b>Fri Dec 18</b> — Tom Nagy's Christmas Spectacular — <b>sold out</b>, year after year.</p>
      <p class="tiny">Season runs September–June · doors open 6:30 pm, shows 8–10:30 pm Fri & Sat — two 1-hour sets with a half-hour intermission · no reserved seating, so arrive early for bigger shows · limited door sales, card only · Soul/R&B on select Thursdays · Sunday matinees · Season 16 Jazz Passes available · a registered charity — kwjazzroom.com · (519) 497-2786.</p>
      <button class="big-btn" id="rok">See you on a Friday.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function openJazzJam() {
    showModal(`<div class="result">
      <h2>🥁 The Free Jazz Jam</h2>
      <p class="mini-sub">First & third Saturday of every month · 2–4 pm · no charge to play or to listen</p>
      <p>🎺 <b>Everyone welcome</b> — amateur musicians of all ages, abilities and backgrounds, plus listeners who just love live jazz. Instrumentalists and singers alike.</p>
      <p>📖 <b>The Real Book, Volume 1</b> — songs vary session to session, so there's always something new. Charts on stage: three in concert C, two in B♭, one in E♭.</p>
      <p>🎹 <b>On stage</b> — a drum kit and a grand piano are there for the taking. Playing something else? Bring your own. Drummers: bring your sticks.</p>
      <p>🎧 <b>Supported</b> — each two-hour session is facilitated by a local professional musician with a sound engineer beside them. Food and bar service all afternoon, courtesy of the Huether.</p>
      <button class="big-btn" id="rok">I'll bring my horns.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function jazzRoomSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const wall = night ? "#1c1526" : "#2c2138";
    const wood = night ? "#46301f" : "#7a5c3e";
    const gold = "#ffd166";
    return `
    <rect width="780" height="470" fill="${wall}"/>
    <rect y="380" width="780" height="90" fill="${night ? "#241a2e" : "#3a2c48"}"/>
    <!-- round 135: the dark stained oak panelling -->
    ${Array.from({ length: 16 }, (_, i) => `<rect x="${i * 48 + 6}" y="386" width="36" height="78" rx="3" fill="none" stroke="rgba(255,209,102,.12)" stroke-width="2"/>`).join("")}
    <rect y="470" width="780" height="170" fill="${night ? "#33241a" : "#5d452c"}"/>
    <path d="M0 520 h780 M0 570 h780 M120 470 v170 M260 470 v170 M400 470 v170 M540 470 v170 M680 470 v170" stroke="rgba(0,0,0,.22)" stroke-width="2.5"/>
    <!-- round 135: the restored terrazzo floor — speckles everywhere -->
    ${Array.from({ length: 36 }, (_, i) => `<circle cx="${(i * 97) % 780}" cy="${486 + (i * 53) % 150}" r="${i % 3 ? 2 : 3}" fill="${["#8a6d2f", "#7a5c48", "#d8cbe8", "#4a3624"][i % 4]}" opacity=".25"/>`).join("")}
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.18)"/>
    <text x="390" y="46" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="24" fill="${gold}">🎷 THE JAZZ ROOM</text>
    <text x="390" y="70" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#d8cbe8">LIVE JAZZ IN UPTOWN WATERLOO · INSIDE THE HUETHER HOTEL · 59 KING ST N · SINCE 2011</text>
    <!-- round 135: the pressed-tin ceiling -->
    ${Array.from({ length: 19 }, (_, i) => `<g><rect x="${i * 42}" y="4" width="38" height="30" rx="3" fill="rgba(255,255,255,.05)" stroke="rgba(255,209,102,.25)" stroke-width="1.5"/><circle cx="${i * 42 + 19}" cy="19" r="8" fill="none" stroke="rgba(255,209,102,.3)" stroke-width="1.2"/><circle cx="${i * 42 + 19}" cy="19" r="3" fill="rgba(255,209,102,.2)"/></g>`).join("")}
    <!-- door back to the Huether lobby -->
    <rect x="46" y="150" width="76" height="410" rx="5" fill="#46301f"/>
    <rect x="53" y="158" width="62" height="236" rx="3" fill="#cfe8f7"/>
    <path d="M84 158 V394" stroke="#46301f" stroke-width="3"/>
    ${ifWeatherBits(55, 162, 58, 228)}
    <rect x="53" y="400" width="62" height="154" rx="3" fill="#5d452c"/>
    <rect x="60" y="330" width="7" height="42" rx="3.5" fill="${gold}"/>
    <text x="84" y="138" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#46301f">HUETHER LOBBY</text>
    <!-- spotlights over the stage -->
    <path d="M200 96 L150 380 L290 380 Z" fill="${gold}" opacity=".10"/>
    <path d="M320 96 L270 380 L400 380 Z" fill="#fff" opacity=".07"/>
    <!-- round 135: the backlit stained-glass panels over the stage -->
    <g>
      <rect x="158" y="106" width="234" height="50" rx="6" fill="#17181c" stroke="#4a3624" stroke-width="3"/>
      ${[[170, "#e5533d"], [214, "#d9a23b"], [258, "#4361ee"], [302, "#06d6a0"], [346, "#9a68e0"]].map(([gx, gc]) => `<path d="M${gx} 150 v-24 q14 -14 28 0 v24 Z" fill="${gc}" opacity=".7"/><path d="M${gx} 150 v-24 q14 -14 28 0" fill="none" stroke="#17181c" stroke-width="2"/>`).join("")}
    </g>
    <!-- the stage: grand piano, drum kit, mic -->
    <g>
      <rect x="140" y="380" width="270" height="26" rx="5" fill="${wood}" stroke="#4a3624" stroke-width="3"/>
      <path d="M150 380 q10 -8 24 -4 l96 0 q10 14 26 16 l0 10 -146 0 Z" fill="#17181c"/>
      <path d="M174 376 l100 0 q-6 -26 -44 -30 q-40 -4 -56 30 Z" fill="#22242c" stroke="#0e0f12" stroke-width="2"/>
      <path d="M180 372 q44 -18 90 0" stroke="#3a3d44" stroke-width="2" fill="none"/>
      <rect x="160" y="396" width="8" height="22" fill="#0e0f12"/><rect x="252" y="396" width="8" height="22" fill="#0e0f12"/>
      <g transform="translate(330 330)">
        <ellipse cx="0" cy="44" rx="26" ry="8" fill="#8a6d2f"/>
        <rect x="-24" y="20" width="48" height="24" rx="4" fill="#c9a227" stroke="#8a6d2f" stroke-width="2"/>
        <ellipse cx="-30" cy="8" rx="14" ry="5" fill="#e5533d" stroke="#a33526" stroke-width="2"/>
        <path d="M-30 13 V20" stroke="#5a6273" stroke-width="2"/>
        <ellipse cx="28" cy="4" rx="12" ry="4.5" fill="#4361ee" stroke="#2f47b8" stroke-width="2"/>
        <path d="M28 8 V20" stroke="#5a6273" stroke-width="2"/>
      </g>
      <g transform="translate(210 300)">
        <path d="M0 80 V20" stroke="#5a6273" stroke-width="3"/>
        <circle cx="0" cy="14" r="8" fill="#2b2d31" stroke="#5a6273" stroke-width="2"/>
        <path d="M-10 80 h20" stroke="#5a6273" stroke-width="3"/>
      </g>
    </g>
    <!-- the Season 16 poster board -->
    <g>
      <rect x="430" y="130" width="140" height="210" rx="7" fill="#16232a" stroke="${gold}" stroke-width="3"/>
      <text x="500" y="152" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="11" fill="${gold}">SEASON 16 · POSTER BOARD</text>
      <path d="M442 160 h116" stroke="${gold}" stroke-width="1.4" opacity=".6"/>
      <text x="500" y="178" text-anchor="middle" font-family="Arial" font-size="7" fill="#f2ead6">DEC 4 FRI — SONJA GUSTAFSON</text>
      <text x="500" y="193" text-anchor="middle" font-family="Arial" font-size="7" fill="#f2ead6">DEC 5 SAT — ROY PATTERSON QUARTET</text>
      <text x="500" y="208" text-anchor="middle" font-family="Arial" font-size="7" fill="#ff9ecf">DEC 10 THU — QUISHA WINT · SOULFUL HOLIDAY</text>
      <text x="500" y="223" text-anchor="middle" font-family="Arial" font-size="7" fill="#f2ead6">DEC 11 FRI — ROB FEKETE QUINTET</text>
      <text x="500" y="238" text-anchor="middle" font-family="Arial" font-size="7" fill="#f2ead6">DEC 12 SAT — TOM REYNOLDS TRIO</text>
      <text x="500" y="253" text-anchor="middle" font-family="Arial" font-size="7" fill="#ffd166">DEC 18 FRI — TOM NAGY'S CHRISTMAS</text>
      <text x="500" y="265" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.6" fill="#e5533d">— SOLD OUT, year after year —</text>
      <path d="M442 274 h116" stroke="${gold}" stroke-width="1" opacity=".4"/>
      <text x="500" y="290" text-anchor="middle" font-family="Arial" font-size="6.2" fill="#9fc3cd">poster board as of Dec 2026</text>
      <text x="500" y="302" text-anchor="middle" font-family="Arial" font-size="6.2" fill="#9fc3cd">kwjazzroom.com · Season 16 passes</text>
      <text x="500" y="322" text-anchor="middle" font-size="12">🎷</text>
    </g>
    <!-- the free Jazz Jam board -->
    <g>
      <rect x="590" y="140" width="120" height="170" rx="7" fill="#2b3a2e" stroke="#7a5c48" stroke-width="4"/>
      <text x="650" y="162" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#f2ead6">FREE JAZZ JAM</text>
      <text x="650" y="180" text-anchor="middle" font-family="Arial" font-size="7" fill="#ffd166">1st & 3rd SAT · 2–4 PM</text>
      <text x="650" y="198" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#f2ead6">all ages & abilities welcome</text>
      <text x="650" y="212" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#f2ead6">The Real Book, Vol. 1 —</text>
      <text x="650" y="224" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#f2ead6">charts in C, B♭ & E♭ on stage</text>
      <text x="650" y="242" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#4cc9f0">drum kit + grand piano provided</text>
      <text x="650" y="256" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#f2ead6">bring your own instrument</text>
      <text x="650" y="268" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#f2ead6">(drummers: bring sticks!)</text>
      <text x="650" y="290" text-anchor="middle" font-size="11">🎺🎸🎤</text>
    </g>
    <!-- GRJS placard -->
    <g>
      <rect x="600" y="340" width="150" height="110" rx="6" fill="#f2ead6" stroke="#5d452c" stroke-width="3"/>
      <text x="675" y="360" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="#2c2138">GRAND RIVER JAZZ SOCIETY</text>
      <text x="675" y="376" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#4a3624">building community through</text>
      <text x="675" y="387" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#4a3624">excellence in jazz · since 2011</text>
      <text x="675" y="403" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#4a3624">Fri & Sat 8–10:30 pm · Soul/R&B</text>
      <text x="675" y="414" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#4a3624">select Thursdays · Sun matinees</text>
      <text x="675" y="430" text-anchor="middle" font-family="Arial" font-size="6" fill="#7a6a4e">volunteer-run registered charity</text>
      <text x="675" y="442" text-anchor="middle" font-family="Arial" font-size="6" fill="#7a6a4e">food & bar by the Huether</text>
    </g>
    <!-- listening-room chairs -->
    <g>
      ${[420, 470, 520, 570].map((cx2) => `<g>
        <rect x="${cx2}" y="486" width="34" height="8" rx="3" fill="#8a6d2f"/>
        <rect x="${cx2}" y="458" width="8" height="30" rx="3" fill="#8a6d2f"/>
        <rect x="${cx2 + 3}" y="494" width="5" height="26" fill="#5d452c"/>
        <rect x="${cx2 + 26}" y="494" width="5" height="26" fill="#5d452c"/>
      </g>`).join("")}
      ${[440, 490, 540].map((cx2) => `<g opacity=".92">
        <rect x="${cx2}" y="540" width="34" height="8" rx="3" fill="#7a5f28"/>
        <rect x="${cx2}" y="514" width="8" height="28" rx="3" fill="#7a5f28"/>
        <rect x="${cx2 + 3}" y="548" width="5" height="22" fill="#4a3624"/>
        <rect x="${cx2 + 26}" y="548" width="5" height="22" fill="#4a3624"/>
      </g>`).join("")}
    </g>`;
  }

  function jazzRoomHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Back to the Huether lobby"),
      { x: 220, emoji: "🎹", label: "Sit at the grand piano", fn: () => {
          if (!st.done.jazzPiano) { st.done.jazzPiano = true; GameAPI.save(); addCoins(1); }
          toast("🎹 The full-size black grand piano — the stage's permanent fixture — is still warm. You play eight bars of a Real Book standard under the pressed-tin ceiling; the dark stained oak sends it back twice. +1 🪙");
          beep(262, 0.08, "triangle"); beep(330, 0.08, "triangle", 0.06, 0.08); beep(392, 0.1, "triangle", 0.12, 0.1); beep(440, 0.08, "triangle", 0.04, 0.2); beep(494, 0.1, "triangle", 0.05, 0.28); beep(523, 0.16, "triangle", 0.06, 0.36);
        } },
      { x: 320, emoji: "🥁", label: "Peer at the stage setup", fn: () => {
          if (!st.done.jazzStage) { st.done.jazzStage = true; GameAPI.save(); addCoins(1); }
          toast("🥁 The custom stage was engineered around one permanent fixture: a full-size black grand piano. Add the drum kit, combo amps and the mic ready for the quintet — an exceptional stage with superb acoustics and professional sound engineering behind every show. +1 🪙");
        } },
      { x: 500, emoji: "📻", label: "Read the Season 16 poster board", fn: () => {
          if (!st.done.jazzMarquee) { st.done.jazzMarquee = true; GameAPI.save(); addCoins(1); }
          toast("📻 Sonja Gustafson, the Roy Patterson Quartet, Quisha Wint's Soulful Holiday, the Rob Fekete Quintet, Tom Reynolds — and Tom Nagy's Christmas Spectacular, sold out yet again. +1 🪙");
        } },
      { x: 650, emoji: "🎺", label: "The free Jazz Jam board", fn: () => {
          if (!st.done.jazzJam) { st.done.jazzJam = true; GameAPI.save(); addCoins(1); }
          toast("🎺 Free Jazz Jams, first & third Saturdays, 2–4 pm: all ages and abilities, Real Book Vol. 1 charts, grand piano and drum kit on stage, no charge to play or listen. +1 🪙");
          beep(392, 0.07, "triangle"); beep(523, 0.09, "triangle", 0.05, 0.08);
        } },
      { x: 560, emoji: "🪑", label: "Sink into the listening room", fn: () => {
          toast("🪑 You settle into the intimate listening room — dark stained oak panelling, a pressed-tin ceiling, the backlit stained-glass oak bar and restored terrazzo floors underfoot. When John Adlys bought the hotel in 1953 a 7-oz beer was 5 cents — he had to sell 40 to make two dollars. One of the oldest rooms in the Huether, and Waterloo Region still fills it to hear some of Canada's finest jazz.");
          beep(440, 0.06, "sine");
        } },
      { x: 675, emoji: "📜", label: "Read the Grand River Jazz Society placard", fn: () => {
          if (!st.done.jazzInfo) { st.done.jazzInfo = true; GameAPI.save(); addCoins(1); }
          toast("📜 'Building community through excellence in jazz' — the volunteer-run Grand River Jazz Society has filled this stage since September 2011, with food and bar service from the Huether. +1 🪙");
        } },
    ];
  }

  /* ---------------- Roost — 85 King St N (round 95) ---------------- */
  function openRoost() {
    showModal(`<div class="result"><div class="big-emoji">🍸🏠</div>
      <h2>Roost — 85 King St N</h2>
      <p class="mini-sub">"A place to Rest" — Uptown Waterloo's cocktail-forward pub and social hub, housed in an 1871 private residence that is a now-rare example of a banked building, built into the hillside behind it. Casual but a little elevated: expertly mixed drinks without the pretense. Come for the cocktails, stay for the vibe. Open evenings 7 pm–2 am, Monday, Tuesday, Thursday, Friday & Saturday.</p>
      <button class="big-btn" id="in-roost">🚪 Step inside the Roost</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="roost-menu">🍸 The signature cocktail menu</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="roost-history">🏠 1871 → Fáilte → Dive Bar → Roost</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just window-shopping</button></div>`);
    $("#in-roost").addEventListener("click", () => enterInterior("roost"));
    $("#roost-menu").addEventListener("click", openRoostMenu);
    $("#roost-history").addEventListener("click", openRoostHistory);
    $("#rok").addEventListener("click", closeModal);
  }

  function openRoostMenu() {
    showModal(`<div class="result">
      <h2>🍸 Roost Signature Drinks</h2>
      <p class="mini-sub">85 King St N · crafted without the pretense</p>
      <p>🥃 <b>Old Fashioned — $12</b> — bourbon, bitters, sugar, orange twist.</p>
      <p>☕ <b>Espresso Martini — $14</b> — vodka, coffee liqueur, fresh espresso.</p>
      <p>🍊 <b>Negroni — $13</b> — gin, Campari, sweet vermouth.</p>
      <p>🫧 <b>Aperol Spritz — $11</b> — Aperol, prosecco, soda, orange.</p>
      <p>🍋 <b>Whiskey Sour — $13</b> — bourbon, lemon, egg white, cherry.</p>
      <p class="tiny">Ask your bartender about tonight's off-menu creations · info@roostuptown.ca · Mon, Tue, Thu, Fri & Sat 7 pm–2 am · closed Wed & Sun · @roostuptown.</p>
      <button class="big-btn" id="rok">Bottoms up.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function openRoostHistory() {
    showModal(`<div class="result">
      <h2>🏠 The House on the Hill</h2>
      <p class="mini-sub">85 King St N · built 1871 · a now-rare banked building in Waterloo</p>
      <p>🏗️ <b>1871</b> — built as a private residence, banked into the hillside behind it — a now-rare example in Waterloo. The house once faced the other way before it was turned to face King Street, and a door was put in.</p>
      <p>🍀 <b>1998</b> — Fáilte Irish Pub opens ("fáilte" means welcome): live Celtic bands weekly, a good pour of Guinness, haddock fish & chips, a rear patio — and Irish patrons who said it was "about as close to Ireland as you can get."</p>
      <p>🎉 <b>2017–2024</b> — Becky's Apartment (2017), then Dive Bar (2019–2024): the years Uptown's nightlife block rocked like the one made famous in downtown Kitchener decades ago.</p>
      <p>🍸 <b>2025</b> — Jimmy & Terry open Roost: a pub, social hub and cocktail bar. Trivia nights for teams of 2–6, live music on Thursdays, DJ nights, and movie night on the third Thursday. A place to Rest — right in Uptown Waterloo.</p>
      <button class="big-btn" id="rok">Every era left a mark.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function roostSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const wall = night ? "#1f2f35" : "#2e4147";
    const wains = night ? "#3a2c1e" : "#5d452c";
    const wood = night ? "#46301f" : "#7a5c3e";
    const gold = "#ffd166";
    return `
    <rect width="780" height="470" fill="${wall}"/>
    <rect y="380" width="780" height="90" fill="${wains}"/>
    <rect y="470" width="780" height="170" fill="${night ? "#33241a" : "#4a3624"}"/>
    <path d="M0 520 h780 M0 570 h780 M120 470 v170 M260 470 v170 M400 470 v170 M540 470 v170 M680 470 v170" stroke="rgba(0,0,0,.22)" stroke-width="2.5"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.18)"/>
    <text x="390" y="46" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="24" fill="${gold}">🍸 ROOST</text>
    <text x="390" y="70" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#cfe0e5">A PLACE TO REST · 85 KING ST N · UPTOWN WATERLOO · COCKTAIL-FORWARD PUB</text>
    <!-- door back onto King St N -->
    <rect x="46" y="150" width="76" height="410" rx="5" fill="#3d2b56"/>
    <rect x="53" y="158" width="62" height="236" rx="3" fill="#cfe8f7"/>
    <path d="M84 158 V394" stroke="#3d2b56" stroke-width="3"/>
    ${ifWeatherBits(55, 162, 58, 228)}
    <rect x="53" y="400" width="62" height="154" rx="3" fill="#4a3668"/>
    <rect x="60" y="330" width="7" height="42" rx="3.5" fill="${gold}"/>
    <text x="84" y="138" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#3d2b56">KING ST N</text>
    <!-- the 1871 brass plaque by the door -->
    <g>
      <rect x="132" y="300" width="52" height="64" rx="5" fill="#8a6d2f" stroke="#5d4a1e" stroke-width="2.5"/>
      <text x="158" y="318" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="#fff3d6">EST. 1871</text>
      <text x="158" y="332" text-anchor="middle" font-family="Arial" font-size="6" fill="#fff3d6">BANKED HOUSE</text>
      <text x="158" y="344" text-anchor="middle" font-family="Arial" font-size="5.4" fill="#fff3d6">built into the</text>
      <text x="158" y="354" text-anchor="middle" font-family="Arial" font-size="5.4" fill="#fff3d6">hillside behind</text>
    </g>
    <!-- the signature cocktail board -->
    <g>
      <rect x="196" y="140" width="112" height="190" rx="7" fill="#16232a" stroke="${gold}" stroke-width="3"/>
      <text x="252" y="162" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="11" fill="${gold}">SIGNATURE DRINKS</text>
      <path d="M206 170 h92" stroke="${gold}" stroke-width="1.4" opacity=".6"/>
      <text x="252" y="188" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#f2ead6">OLD FASHIONED — $12</text>
      <text x="252" y="204" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#f2ead6">ESPRESSO MARTINI — $14</text>
      <text x="252" y="220" text-anch