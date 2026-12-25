 x="390" y="40" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="22" fill="${ink}">☕ SECOND CUP CAFÉ</text>
    <text x="390" y="60" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#c9a227">255 KING ST N · UNIT 1 · UPTOWN WATERLOO · BREWED SINCE 1975</text>
    <!-- the menu board -->
    <g>
      <rect x="252" y="84" width="276" height="152" rx="8" fill="#171310" stroke="#c9a227" stroke-width="2.5"/>
      <text x="390" y="103" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#f2e8d5">MENU · REAL PRICES</text>
      ${rows.map(([n, p], i) => `<text x="266" y="${121 + i * 16}" font-family="Arial" font-size="7" fill="#e8dcc0">${n}</text><text x="514" y="${121 + i * 16}" text-anchor="end" font-family="Arial" font-weight="bold" font-size="7" fill="#ffd166">${p}</text>`).join("")}
    </g>
    <!-- the espresso bar -->
    <g>
      <rect x="40" y="382" width="210" height="14" rx="5" fill="#5d452c"/>
      <rect x="48" y="396" width="194" height="114" rx="6" fill="#4a3624" stroke="#3a2a1e" stroke-width="3"/>
      <rect x="66" y="330" width="96" height="52" rx="6" fill="#2b2d42" stroke="#46586a" stroke-width="2"/>
      <rect x="76" y="340" width="20" height="14" rx="3" fill="#8a8a99"/>
      <rect x="104" y="340" width="20" height="14" rx="3" fill="#8a8a99"/>
      <path d="M86 354 v10 M114 354 v10" stroke="#d8d8e2" stroke-width="3" stroke-linecap="round"/>
      <path d="M148 342 q14 -6 12 12" stroke="#8a8a99" stroke-width="2.5" fill="none"/>
      <rect x="176" y="338" width="30" height="44" rx="4" fill="#2b2d42" stroke="#46586a" stroke-width="2"/>
      <circle cx="191" cy="332" r="10" fill="#5d452c" stroke="#46586a" stroke-width="2"/>
      ${[[214, "#f2e8d5"], [226, "#f2e8d5"], [238, "#ffd166"]].map(([cx2, c]) => `<rect x="${cx2}" y="368" width="10" height="14" rx="2" fill="${c}" stroke="rgba(0,0,0,.25)"/>`).join("")}
      <text x="145" y="442" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#ffd166">ESPRESSO BAR</text>
      <text x="145" y="454" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">“the owner is very friendly” — every review, basically</text>
      <text x="60" y="316" font-size="16">🧑</text>
    </g>
    <!-- the pastry case -->
    <g>
      <rect x="290" y="360" width="160" height="150" rx="6" fill="rgba(157,184,207,.28)" stroke="#c9a227" stroke-width="2.5"/>
      <path d="M290 412 h160 M290 462 h160" stroke="#c9a227" stroke-width="1.6" opacity=".7"/>
      <text x="310" y="404" font-size="16">🥐</text><text x="345" y="404" font-size="16">🧁</text><text x="380" y="404" font-size="16">🍪</text><text x="415" y="404" font-size="16">🍌</text>
      <text x="310" y="454" font-size="15">🥯</text><text x="345" y="454" font-size="15">🍰</text><text x="380" y="454" font-size="15">🥪</text><text x="415" y="454" font-size="15">🍫</text>
      <rect x="304" y="486" width="132" height="18" rx="4" fill="#171310"/>
      <text x="370" y="499" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7.5" fill="#ffd166">BAKES · SCONES · CAKE SLICE $9.45</text>
    </g>
    <!-- the window & the cozy corner -->
    <g>
      <rect x="560" y="110" width="176" height="150" rx="8" fill="${night ? "#1a2440" : "#bfe0f5"}" stroke="#5d452c" stroke-width="4"/>
      <path d="M648 110 v150 M560 185 h176" stroke="#5d452c" stroke-width="3"/>
      ${night
        ? `<circle cx="700" cy="140" r="12" fill="#f6f2e6"/><circle cx="590" cy="150" r="1.6" fill="#fff"/><circle cx="620" cy="132" r="1.4" fill="#fff"/><circle cx="676" cy="168" r="1.4" fill="#fff"/>`
        : `<circle cx="700" cy="142" r="14" fill="#ffd166" opacity=".9"/><path d="M575 235 h60 l14 -18 h44 l12 18 h50" stroke="#7fa8c9" stroke-width="5" fill="none" opacity=".7"/>`}
      <text x="648" y="250" text-anchor="middle" font-family="Arial" font-size="7" fill="${night ? "#9fc3cd" : "#3e6a8a"}">KING STREET, FROM UNIT 1</text>
      <rect x="486" y="420" width="104" height="92" rx="14" fill="#7b2cbf" stroke="#5a189a" stroke-width="3"/>
      <rect x="496" y="436" width="84" height="40" rx="10" fill="#9d4edd"/>
      <rect x="478" y="470" width="16" height="42" rx="7" fill="#5a189a"/>
      <rect x="582" y="470" width="16" height="42" rx="7" fill="#5a189a"/>
      <circle cx="622" cy="470" r="22" fill="#5d452c"/>
      <rect x="618" y="492" width="8" height="26" fill="#4a3624"/>
      <text x="622" y="452" text-anchor="middle" font-size="13">☕</text>
      <path d="M470 350 v70" stroke="#46586a" stroke-width="3"/><path d="M452 350 h36 l-8 -18 h-20 Z" fill="#ffd166"/>
      <text x="538" y="540" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8.5" fill="#f2e8d5">THE COZY CORNER — A SECOND HOME</text>
    </g>
    <!-- the club poster -->
    <g>
      <rect x="628" y="290" width="112" height="64" rx="6" fill="#ffd166" stroke="#c9a227" stroke-width="2.5"/>
      <text x="684" y="312" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#3a2a20">JOIN THE CLUB 💛</text>
      <text x="684" y="326" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#5d452c">member offers &amp;</text>
      <text x="684" y="336" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#5d452c">exclusive contests</text>
      <text x="684" y="348" text-anchor="middle" font-family="Arial" font-size="6" fill="#5d452c">155 cafés · 13 countries</text>
    </g>`;
  }

  function secondcupHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St N"),
      { x: 170, emoji: "☕", label: "Order at the espresso bar", fn: () => {
          if (!st.done.secondcupOrder) { st.done.secondcupOrder = true; GameAPI.save(); addCoins(2); sfx.buy(); }
          toast("☕ You order a <b>Vanilla Bean Latte</b> — pure Madagascar vanilla, creamy and smooth. The call button dings and the staff hand it over with a muffin-level smile. +2 🪙");
        } },
      { x: 320, emoji: "🥐", label: "Check the pastry case", fn: () => {
          toast("🥐 The case: scones, muffins, croissants, cookies and banana loaf — plus breakfast sandwiches on naan or an English muffin, and the Cake Slice of the Day at $9.45.");
        } },
      { x: 430, emoji: "📜", label: "Read the menu board", fn: () => {
          if (!st.done.secondcupMenu) { st.done.secondcupMenu = true; GameAPI.save(); addCoins(1); }
          toast("📜 Real prices on the board: Espresso $3.45 · Brewed Coffee $3.25 (Fairly Traded, 99% Rainforest Alliance) · Cappuccino $5.75 · Flash Cold Brew $5.35 · FroCho $6.95. +1 🪙");
        } },
      { x: 550, emoji: "🛋️", label: "Sink into the cozy corner", fn: () => {
          toast("🛋️ You settle into the purple armchair with your latte. Second Cup cafés are meant to be a <b>second home</b> — and this one is built for the daily rhythm of Uptown: morning coffee, afternoon meet-up, evening study spot.");
        } },
      { x: 680, emoji: "💛", label: "Join the Club", fn: () => {
          if (!st.done.secondcupClub) { st.done.secondcupClub = true; GameAPI.save(); addCoins(1); sfx.buy(); }
          toast("💛 You join the Club — member offers and exclusive contests, plus the occasional complimentary coffee on grand-opening days. +1 🪙");
        } },
    ];
  }

  /* ---------------- round 124: Madras Social — 8 Erb St W, the South Indian kitchen & bar just off King ---------------- */
  function openMadras() {
    showModal(`<div class="result"><div class="big-emoji">🍛🍹</div>
      <h2>Madras Social</h2>
      <p class="mini-sub"><b>8 Erb Street West, Waterloo</b> — just off King St: a <b>South Indian kitchen &amp; bar</b> cooking <b>Kerala and Tamil</b> food as plates for the middle of the table. "Southern roots. Social plates." Grand opening <b>Sunday, September 20, 2026</b>, rated <b>4.8★</b>. Open <b>Tue–Sun</b>: lunch 11 a.m.–3 p.m., dinner 5–10 p.m. (Fri &amp; Sat till midnight) — <b>closed Mondays</b>. A table you book rather than a counter you queue at.</p>
      <button class="big-btn" id="in-madras">🚪 Step inside &amp; order</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="madras-menu">📜 The real menu</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just window-shopping</button></div>`);
    $("#in-madras").addEventListener("click", () => enterInterior("madras"));
    $("#madras-menu").addEventListener("click", () => { closeModal(); madrasMenuModal(); });
    $("#rok").addEventListener("click", closeModal);
  }

  function madrasMenuModal() {
    showModal(`<div class="result"><div class="big-emoji">📜🍛</div>
      <h2>Madras Social — the real menu</h2>
      <p class="tiny"><b>RASAM &amp; ROOTS:</b> Nattu Kozhi Rasam $12.00 · Banana Stem Hotpot $10.50 · Madras Karamani Bowl $9.00 · Mango &amp; Clementine Salad $12.50.</p>
      <p class="tiny"><b>MADRAS TAPAS:</b> Mango Pickle Guac &amp; Tapioca Chips $7.00 · Beet Poriyal Hummus &amp; Edamame Varuval $12.50 · Mangalorean Soya Chaap Arancini $13.00 · Cheesy Chicken Punugulu $13.50 · Honey Chilli Shrimp Lettuce Wrap $13.50 · Rum-my Kozhi Roast $18.00 · Madurai Mutton Sukka $20.00.</p>
      <p class="tiny"><b>MAIN AFFAIRS (for the centre of the table):</b> Malabar Chicken Steak $28.00 · Madras Lamb Shank $36.50 · <b>Baked Kari Dosa Lasagne $22.00</b> · Lobster &amp; Shrimp Moilee $38.50 · Fish Pollichathu $27.50 · Ghee Roast Patta Paneer $23.00 · Kalan Mushroom Sambar Risotto $22.00 · Roasted Pineapple Steak $23.00.</p>
      <p class="tiny"><b>POTTALAM CLUB (celebration rice):</b> Wedding Mutton Biryani $21.00 · Ambur Chicken Biryani $19.00 · Madurai Veg Brinji $17.00 — the biryani arrives wrapped in banana leaves.</p>
      <p class="tiny"><b>TIFFIN TALES (breakfast classics, all day):</b> Medu Vada $9.00 · Sambar Vada $11.00 · Steamed Idli $9.00 · KGF Thatte Idli $11.00.</p>
      <p class="tiny"><b>DOSA DISTRICT (made to tear and share — with coconut chutney, tomato chutney &amp; vegetable sambar):</b> Masala Dosa $15.00 · Mysore Masala Dosa $16.50 · Paneer Bhurji Dosa $19.50 · Pepper Chicken Dosa $19.50 · Onion Uthappam $15.00 · Madurai Kari Uthappam $18.00. <b>BENNE BISTRO (Bangalore butter dosas):</b> Benne Masala $16.00 · Benne Mysore $17.00 · Paneer Bhurji Benne $19.00.</p>
      <p class="tiny"><b>THE CURRY CLUB (with ghee sadam):</b> Chicken Chettinad $22.00 · Uthukuli Butter Chicken $22.00 · Guntur Kara Mutton $23.00 · Malabar Veg Kurma $16.00 · Gutti Vankaya Kura $17.00. <b>BEYOND SOUTH (with ghee rice):</b> Chicken Tikka Masala $22.00 · Garlic Lamb Saag $22.50 · Paneer Tikka Lababdar $19.00 · Masala Chole $16.00.</p>
      <p class="tiny"><b>SIDE-CHICKS:</b> Ghee Sadam $7.00 · Bisi Bele Bhath $11.00 · Garlic Naan $5.00 · Flaky Parotta $5.00 · Onion Raita $4.00 · Mango Pickle $4.00 · Tapioca Chips $5.00. <b>SWEET SOCIAL (save room — seriously):</b> Tirunelveli Halwa $11.00 · Pistachio Semiya Kunafa $10.00 · Blueberry Bliss $12.50 · <b>Filter Kaapi Tiramisu $8.50</b>.</p>
      <p class="tiny">🪔 The room: warm lighting, elegant interiors and <b>brass serving plates</b>; vegetarian dishes are marked, and the kitchen also cooks chicken, mutton, lamb, pomfret, lobster and shrimp. The owner is known for serving tables personally — and the catering team runs a <b>live dosa counter</b> with idli burgers and medu vada bruschetta. Complimentary banana-stem soup for the patient. ☎ (548) 558-3841 · hello@madrassocial.ca 🌶️</p>
      <button class="big-btn" id="rok">Back</button></div>`);
    $("#rok").addEventListener("click", () => { closeModal(); openMadras(); });
  }

  function madrasSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const wall = night ? "#221832" : "#f6ead8";
    const floor = night ? "#33241a" : "#7a4a30";
    const ink = night ? "#f2e8d5" : "#2a1e3c";
    return `
    <rect width="780" height="470" fill="${wall}"/>
    <rect y="470" width="780" height="170" fill="${floor}"/>
    <path d="M0 520 h780 M0 570 h780 M120 470 v170 M260 470 v170 M400 470 v170 M540 470 v170 M680 470 v170" stroke="rgba(0,0,0,.2)" stroke-width="2.5"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.18)"/>
    <text x="390" y="40" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="22" fill="${ink}">🍛 MADRAS SOCIAL</text>
    <text x="390" y="60" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#b3562e">8 ERB ST W · WATERLOO · SOUTHERN ROOTS. SOCIAL PLATES.</text>
    <!-- the menu board -->
    <g>
      <rect x="240" y="84" width="300" height="150" rx="8" fill="#170f26" stroke="#ffd166" stroke-width="2.5"/>
      <text x="390" y="103" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#ffd166">MENU · THE REAL THING</text>
      ${[["Masala Dosa · with the three chutneys & sambar", "$15.00"], ["Mysore Masala Dosa · the fiery one", "$16.50"], ["Medu Vada · Steamed Idli · tiffin all day", "$9.00"], ["Ambur Chicken Biryani · banana-leaf wrapped", "$19.00"], ["Wedding Mutton Biryani · celebration rice", "$21.00"], ["Rum-my Kozhi Roast · Madurai mutton sukka", "$18.00"], ["Filter Kaapi Tiramisu · save room", "$8.50"]].map(([n, p], i) => `<text x="254" y="${121 + i * 16}" font-family="Arial" font-size="7" fill="#e8dcc0">${n}</text><text x="526" y="${121 + i * 16}" text-anchor="end" font-family="Arial" font-weight="bold" font-size="7" fill="#ffd166">${p}</text>`).join("")}
    </g>
    <!-- the tava counter -->
    <g>
      <rect x="40" y="382" width="200" height="14" rx="5" fill="#5d452c"/>
      <rect x="48" y="396" width="184" height="114" rx="6" fill="#4a3624" stroke="#3a2a1e" stroke-width="3"/>
      <ellipse cx="120" cy="352" rx="52" ry="16" fill="#2b2d42" stroke="#8a8a99" stroke-width="2.5"/>
      <ellipse cx="120" cy="348" rx="40" ry="11" fill="#e8b04a"/>
      <path d="M96 344 q24 -10 48 0" stroke="#c9822e" stroke-width="2.5" fill="none"/>
      <path d="M170 330 q16 -14 30 -2" stroke="#d8d8e2" stroke-width="3" fill="none" stroke-linecap="round"/>
      <rect x="188" y="336" width="26" height="46" rx="4" fill="#2b2d42" stroke="#46586a" stroke-width="2"/>
      ${[[224, "#f2e8d5"], [236, "#ffd166"]].map(([cx2, c]) => `<rect x="${cx2}" y="368" width="10" height="14" rx="2" fill="${c}" stroke="rgba(0,0,0,.25)"/>`).join("")}
      <text x="140" y="442" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#ffd166">THE TAVA</text>
      <text x="140" y="454" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">dosa batter spread thin · scrape · crackle · tear &amp; share</text>
      <text x="60" y="316" font-size="16">👨‍🍳</text>
    </g>
    <!-- the brass-plate tables -->
    <g>
      ${[[330, "🍛"], [430, "🥘"]].map(([tx, e]) => `
      <g>
        <circle cx="${tx}" cy="430" r="44" fill="#5d452c" stroke="#4a3624" stroke-width="3"/>
        <ellipse cx="${tx}" cy="422" rx="26" ry="10" fill="#c9a227" stroke="#8a6d1f" stroke-width="2"/>
        <text x="${tx}" y="428" text-anchor="middle" font-size="13">${e}</text>
        <rect x="${tx - 4}" y="474" width="8" height="40" fill="#4a3624"/>
        <text x="${tx}" y="540" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7.5" fill="#f2e8d5">BRASS PLATES</text>
      </g>`).join("")}
    </g>
    <!-- the bar -->
    <g>
      <rect x="540" y="360" width="200" height="14" rx="5" fill="#5d452c"/>
      <rect x="548" y="374" width="184" height="136" rx="6" fill="#4a3624" stroke="#3a2a1e" stroke-width="3"/>
      <path d="M556 330 h168" stroke="#c9a227" stroke-width="4" stroke-linecap="round"/>
      ${[572, 600, 628, 656, 684, 712].map((bx, i) => `<rect x="${bx}" y="${300 + (i % 2) * 6}" width="9" height="${30 - (i % 2) * 6}" rx="3" fill="${["#06d6a0", "#ef476f", "#ffd166", "#4cc9f0", "#9a68e0", "#f78c6b"][i]}" opacity=".9"/>`).join("")}
      <text x="640" y="290" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#ffd166">THE BAR 🍹</text>
      <text x="640" y="442" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8.5" fill="#ffd166">KITCHEN &amp; BAR — THE EVENING IS THE POINT</text>
      <text x="640" y="454" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">a table you book, not a counter you queue at</text>
    </g>
    <!-- banana leaf & diya details -->
    <g>
      <ellipse cx="500" cy="180" rx="46" ry="14" fill="#3f7d3a" stroke="#2e5c2a" stroke-width="2.5" transform="rotate(-8 500 180)"/>
      <path d="M462 186 q38 -14 76 -12" stroke="#2e5c2a" stroke-width="1.6" fill="none" transform="rotate(-8 500 180)"/>
      <text x="500" y="216" text-anchor="middle" font-family="Arial" font-size="6.5" fill="${night ? "#9fc3cd" : "#5d4433"}">biryani lands on a banana leaf</text>
      <path d="M120 130 q8 -14 16 0 q-8 10 -16 0" fill="#ffd166" stroke="#c9822e" stroke-width="1.5"/>
      <ellipse cx="128" cy="146" rx="16" ry="6" fill="#b3562e"/>
      <text x="128" y="168" text-anchor="middle" font-family="Arial" font-size="6" fill="${night ? "#9fc3cd" : "#5d4433"}">a diya for the evening</text>
    </g>`;
  }

  function madrasHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto the street"),
      { x: 170, emoji: "🍛", label: "Order at the tava", fn: () => {
          if (!st.done.madrasDosa) { st.done.madrasDosa = true; GameAPI.save(); addCoins(2); sfx.buy(); }
          toast("🍛 You order a <b>Masala Dosa</b> — crisp, golden, made to tear and share, with coconut chutney, tomato chutney and vegetable sambar. The tava hisses its approval. +2 🪙");
        } },
      { x: 300, emoji: "🥥", label: "Read the tiffin board", fn: () => {
          toast("🥥 Tiffin tales, welcome all day: Medu Vada $9.00, Sambar Vada $11.00, Steamed Idli $9.00 — the plate comes with two soft, fresh idlis — and the KGF Thatte Idli $11.00 for the boldly hungry.");
        } },
      { x: 430, emoji: "🍚", label: "See the biryani arrive", fn: () => {
          if (!st.done.madrasBiryani) { st.done.madrasBiryani = true; GameAPI.save(); addCoins(1); sfx.buy(); }
          toast("🍚 The Pottalam Club biryani lands on its <b>banana leaf</b>: Ambur Chicken $19.00 or Wedding Mutton $21.00 — layered, loaded, celebration rice. +1 🪙");
        } },
      { x: 545, emoji: "🪔", label: "Admire the brass plates", fn: () => {
          toast("🪔 Warm lighting, brass serving plates, and an owner who still serves tables personally — the reviews keep mentioning the smiles. The complimentary banana-stem soup is for the patient.");
        } },
      { x: 660, emoji: "🍹", label: "Pull up a stool at the bar", fn: () => {
          if (!st.done.madrasBar) { st.done.madrasBar = true; GameAPI.save(); addCoins(1); sfx.buy(); }
          toast("🍹 Madras Social is a kitchen <b>and</b> a bar — the evening is the point. You order a cocktail and watch the tava from your stool. +1 🪙");
        } },
    ];
  }

  /* ---------------- round 125: Crown Bar & Social — 56 King St N, the room that was The Drink Uptown ---------------- */
  function openCrown() {
    showModal(`<div class="result"><div class="big-emoji">👑🪩</div>
      <h2>Crown Bar &amp; Social</h2>
      <p class="mini-sub"><b>56 King St N, Unit 1</b> — where Waterloo comes alive. For years it was <b>The Drink Uptown</b>; on <b>September 4, 2025</b> it reopened as The Crown, and <b>over 2,500 students</b> packed the grand-opening weekend. Renovated with more seating upstairs, bigger TVs and a larger dance floor. <b>Fridays &amp; Saturdays, 8 p.m.–2 a.m., 19+</b>: social vibes 8–10 (food, drinks, games, music and rotating DJs), then the lights drop and club vibes run till 2.</p>
      <button class="big-btn" id="in-crown">🚪 Step inside</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="crown-menu">🍹 The drink menu</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just window-shopping</button></div>`);
    $("#in-crown").addEventListener("click", () => enterInterior("crown"));
    $("#crown-menu").addEventListener("click", () => { closeModal(); crownMenuModal(); });
    $("#rok").addEventListener("click", closeModal);
  }

  function crownMenuModal() {
    showModal(`<div class="result"><div class="big-emoji">🍹👑</div>
      <h2>Crown — the drink menu</h2>
      <p class="tiny"><b>BAR RAIL $5.29:</b> TAG Premium Vodka · Cargo Panama White Rum · Barnburner Rye Whisky · Ginslinger Gin · Hornitos Reposado Tequila. <b>SHOTS $3.99:</b> Fireball · Jäger Bomb.</p>
      <p class="tiny"><b>BOTTLED BEER 330 ML $5.99:</b> Corona · Corona Light · Corona Zero. <b>SMALL CANS 355 ML $6.29:</b> Michelob Ultra · Budweiser · Bud Light · Kokanee. <b>TALL CANS 473 ML $6.29:</b> Busch Lager · Busch Light · Busch Ice.</p>
      <p class="tiny"><b>COOLERS:</b> Truly Mike's Hard Lemonade $7.99 (335 ml) / $8.59 (473 ml) · Twisted Tea · Happy Dad · Mott's Caesar. <b>SLUSHIES $5.29</b> ($2.99 just the slush): Cherry, Watermelon, Green Apple, Blue Raspberry — or Smirnoff in Raspberry, Lime, Blueberry, Vanilla, Pink Lemonade, Berry, Peach Lemonade &amp; Creamsicle.</p>
      <p class="tiny">🍸 Known for the <b>Old Fashioned</b> and the <b>Moscow Mule</b>, plus bottle service &amp; guest list and drink specials from $3.99. All items subject to tax. ☎ (519) 600-2721 · crownsocial.ca. <b>NYE 2026:</b> Thursday December 31, doors 9 p.m., 19+ — DJ Whiteout &amp; DJ T-Smoove, tiered tickets.</p>
      <button class="big-btn" id="rok">Back</button></div>`);
    $("#rok").addEventListener("click", () => { closeModal(); openCrown(); });
  }

  function crownSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const wall = night ? "#171226" : "#241d3a";
    const floor = night ? "#241a30" : "#33254a";
    return `
    <rect width="780" height="470" fill="${wall}"/>
    <rect y="470" width="780" height="170" fill="${floor}"/>
    <path d="M0 520 h780 M0 570 h780 M120 470 v170 M260 470 v170 M400 470 v170 M540 470 v170 M680 470 v170" stroke="rgba(0,0,0,.25)" stroke-width="2.5"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.22)"/>
    <text x="390" y="40" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="22" fill="#ffd166">👑 CROWN BAR &amp; SOCIAL</text>
    <text x="390" y="60" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#e8b4c8">56 KING ST N · WHERE WATERLOO COMES ALIVE · WAS THE DRINK UPTOWN</text>
    <!-- the drink menu board -->
    <g>
      <rect x="252" y="84" width="276" height="140" rx="8" fill="#100c1e" stroke="#ffd166" stroke-width="2.5"/>
      <text x="390" y="103" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#ffd166">DRINK MENU · REAL PRICES</text>
      ${[["Bar Rail — vodka, rum, rye, gin, tequila", "$5.29"], ["Fireball · Jäger Bomb", "$3.99"], ["Bottled Beer — Corona &amp; Zero", "$5.99"], ["Cans — Bud, Bud Light, Kokanee, Ultra", "$6.29"], ["Truly Coolers · Twisted Tea · Caesar", "$7.99"], ["Slushies — Cherry to Blue Raspberry", "$5.29"]].map(([n, p], i) => `<text x="266" y="${121 + i * 15.5}" font-family="Arial" font-size="7" fill="#e8dcc0">${n}</text><text x="514" y="${121 + i * 15.5}" text-anchor="end" font-family="Arial" font-weight="bold" font-size="7" fill="#ffd166">${p}</text>`).join("")}
    </g>
    <!-- social vibes: screens & games -->
    <g>
      <rect x="48" y="120" width="120" height="70" rx="6" fill="#100c1e" stroke="#46586a" stroke-width="3"/>
      <text x="108" y="162" text-anchor="middle" font-size="24">📺</text>
      <rect x="60" y="210" width="96" height="10" rx="3" fill="#46586a"/>
      <rect x="56" y="380" width="150" height="14" rx="5" fill="#4a3624"/>
      <rect x="64" y="394" width="134" height="116" rx="6" fill="#3a2c4e" stroke="#2a1e3c" stroke-width="3"/>
      <text x="131" y="432" text-anchor="middle" font-size="18">🎮</text>
      <text x="131" y="456" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#ffd166">GAMES &amp; SCREENS</text>
      <text x="131" y="468" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">8–10 PM · SOCIAL VIBES</text>
    </g>
    <!-- the dance floor -->
    <g>
      ${Array.from({ length: 12 }, (_, i) => `<rect x="${240 + (i % 6) * 50}" y="${380 + Math.floor(i / 6) * 60}" width="50" height="60" fill="${(i + Math.floor(i / 6)) % 2 ? "#2a1e3c" : "#3a2c50"}" stroke="rgba(255,209,102,.25)" stroke-width="1"/>`).join("")}
      <circle cx="390" cy="300" r="26" fill="#ffd166" opacity=".85"/>
      ${[0, 60, 120, 180, 240, 300].map((a) => `<path d="M390 300 L${390 + 150 * Math.cos(a * Math.PI / 180)} ${300 + 150 * Math.sin(a * Math.PI / 180)}" stroke="${["#ef476f", "#4cc9f0", "#06d6a0", "#ffd166", "#9a68e0", "#f78c6b"][a / 60]}" stroke-width="5" opacity=".35"/>`).join("")}
      <text x="390" y="540" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#ffd166">THE DANCE FLOOR — 10 PM, THE LIGHTS DROP</text>
      <text x="390" y="554" text-anchor="middle" font-family="Arial" font-size="7" fill="#9fc3cd">club vibes till 2 a.m. · larger floor than The Drink ever had</text>
    </g>
    <!-- the DJ booth -->
    <g>
      <rect x="600" y="330" width="140" height="70" rx="8" fill="#100c1e" stroke="#ffd166" stroke-width="2.5"/>
      <circle cx="640" cy="360" r="14" fill="#2a1e3c" stroke="#8a8a99" stroke-width="2"/>
      <circle cx="700" cy="360" r="14" fill="#2a1e3c" stroke="#8a8a99" stroke-width="2"/>
      <path d="M640 360 h60" stroke="#ffd166" stroke-width="2"/>
      <text x="670" y="392" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#ffd166">🎧 THE DECKS</text>
      <text x="670" y="316" text-anchor="middle" font-family="Arial" font-size="7" fill="#e8b4c8">THE WEEKLY Fri · T-Smoove &amp; Isaac</text>
      <text x="670" y="306" text-anchor="middle" font-family="Arial" font-size="7" fill="#e8b4c8">Saturday Social · DJ Whiteout</text>
    </g>
    <!-- the Empire Lounge upstairs -->
    <g>
      <rect x="600" y="120" width="140" height="56" rx="6" fill="#1f1a33" stroke="#c9a227" stroke-width="2"/>
      <text x="670" y="142" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#ffd166">EMPIRE LOUNGE</text>
      <text x="670" y="156" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#e8dcc0">upstairs · more seating · big TVs</text>
      <text x="670" y="168" text-anchor="middle" font-family="Arial" font-size="6" fill="#9fc3cd">🛗</text>
    </g>
    <!-- bottle service shelf -->
    <g>
      <path d="M250 250 h130" stroke="#c9a227" stroke-width="3"/>
      ${[262, 286, 310, 334, 358].map((bx, i) => `<rect x="${bx}" y="${228 + (i % 2) * 5}" width="10" height="${24 - (i % 2) * 5}" rx="3" fill="${["#06d6a0", "#ef476f", "#ffd166", "#4cc9f0", "#9a68e0"][i]}" opacity=".9"/>`).join("")}
      <text x="315" y="270" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">bottle service · guest list</text>
    </g>`;
  }

  function crownHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St N"),
      { x: 180, emoji: "🍹", label: "Order at the bar rail", fn: () => {
          if (!st.done.crownRail) { st.done.crownRail = true; GameAPI.save(); addCoins(2); sfx.buy(); }
          toast("🍹 You order an <b>Old Fashioned</b> — one of the two Crown is known for (the Moscow Mule is the other). Bar rail $5.29, and the root beer float is always an option. +2 🪙");
        } },
      { x: 330, emoji: "🪩", label: "Hit the dance floor at 10", fn: () => {
          if (!st.done.crownDance) { st.done.crownDance = true; GameAPI.save(); addCoins(1); sfx.buy(); }
          toast("🪩 At 10 p.m. the lights drop and the party starts — the dance floor is bigger than The Drink ever had, and the beat is already loaded. +1 🪙");
        } },
      { x: 460, emoji: "📺", label: "Take in the social vibes", fn: () => {
          toast("📺 8–10 p.m. is social vibes: food, drinks, games and music in a relaxed room, with a weekly rotating DJ setting the tone. This is the student bar Waterloo said it was waiting for.");
        } },
      { x: 580, emoji: "🎧", label: "Check the DJ lineup", fn: () => {
          if (!st.done.crownDJ) { st.done.crownDJ = true; GameAPI.save(); addCoins(1); sfx.buy(); }
          toast("🎧 THE WEEKLY every Friday with DJ T-Smoove &amp; Isaac; Saturday Social with DJ Whiteout; and on December 31, NYE 2026 — doors 9 p.m., 19+, DJ Whiteout &amp; DJ T-Smoove all night. +1 🪙");
        } },
      { x: 690, emoji: "🛗", label: "Peek at the Empire Lounge", fn: () => {
          toast("🛗 Upstairs waits the Empire Lounge — more seating, big TVs, and a quieter corner of the same night. The rebrand's biggest upgrade, according to the people who were there on opening weekend.");
        } },
    ];
  }

  /* ---------------- round 126: Rosie's Burgers — 15 King St S, Unit 5, the smash-burger shop (opened Jan 17, 2026) ---------------- */
  function openRosies() {
    showModal(`<div class="result"><div class="big-emoji">🍔🍟</div>
      <h2>Rosie's Burgers</h2>
      <p class="mini-sub"><b>15 King St S, Unit 5, Uptown Waterloo</b> — the neighbourhood smash-burger shop: handcrafted smashed burgers, golden crinkle fries, poutine, onion rings and handspun shakes. Grand opening <b>Saturday, January 17, 2026</b> — the brand's <b>12th location</b> (113+ more in development), from Happy Belly Food Group. Rosie's was founded in <b>2020 by brothers Daniel &amp; Dustin Gelman</b> and named after their grandmother — "the classics were made classic for a reason." Open daily <b>11 a.m.–9 p.m.</b>, Fri &amp; Sat till <b>2 a.m.</b> Rated <b>4.6★</b>. ☎ 519-747-5555.</p>
      <button class="big-btn" id="in-rosies">🚪 Step inside &amp; order</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rosies-menu">📜 The real menu</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just window-shopping</button></div>`);
    $("#in-rosies").addEventListener("click", () => enterInterior("rosies"));
    $("#rosies-menu").addEventListener("click", () => { closeModal(); rosiesMenuModal(); });
    $("#rok").addEventListener("click", closeModal);
  }

  function rosiesMenuModal() {
    showModal(`<div class="result"><div class="big-emoji">📜🍔</div>
      <h2>Rosie's — the real menu</h2>
      <p class="tiny"><b>BURGERS</b> (each also sold as a single): <b>The Rosie $13.00</b> (single $9.00) · <b>The BBQ $13.00</b> (single $9.00) · <b>The Classic $13.00</b> (single $9.00) · <b>The Party $13.00</b> (single $9.00) — and yes, there's a veggie smashburger too, the reviewers swear by it.</p>
      <p class="tiny"><b>CHICKEN:</b> The Original Chicken Sando $12.00 · The Spicy Chicken Sando $12.00 · Popcorn Chicken $10.00 (the "sleeper hit" of the reviews — real cuts of chicken, just the right heat).</p>
      <p class="tiny"><b>DIPS — $0.99 each:</b> Rosie's Sauce · Sweet &amp; Spicy · Buttermilk Ranch · Honey Mustard · BBQ Sauce · Gravy.</p>
      <p class="tiny"><b>SIDES:</b> Fries $6.00 (crinkle-cut, crispy outside, soft inside) · Rings $7.00 · Half &amp; Half $7.00 · Poutine $9.00 (good cheese curds, good gravy).</p>
      <p class="tiny"><b>SWEETS:</b> Dad's Banana Pudding — small $7.00, large $13.00 · Rosie's Chocolate Chip Cookie $3.00 (with a sneaky bit of salt that pops the chocolate) · Handspun Shakes $7.00 — strawberry is the classic.</p>
      <p class="tiny">🍔 The story: Rosie's is named after the Gelman brothers' grandmother, a woman with an incredible ability for making anyone feel at home — "It's always family first." No fuss, no muss: fresh, honest ingredients that speak for themselves, and catering for offices, birthdays and weddings. rosiesburgers.ca ☎ 519-747-5555 🍟</p>
      <button class="big-btn" id="rok">Back</button></div>`);
    $("#rok").addEventListener("click", () => { closeModal(); openRosies(); });
  }

  function rosiesSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const wall = night ? "#2e1f24" : "#fdf1e3";
    const floor = night ? "#33241a" : "#8a5a3c";
    const ink = night ? "#fdeedd" : "#7a1f1f";
    return `
    <rect width="780" height="470" fill="${wall}"/>
    <rect y="470" width="780" height="170" fill="${floor}"/>
    <path d="M0 520 h780 M0 570 h780 M120 470 v170 M260 470 v170 M400 470 v170 M540 470 v170 M680 470 v170" stroke="rgba(0,0,0,.18)" stroke-width="2.5"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.16)"/>
    <text x="390" y="40" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="22" fill="${ink}">🍔 ROSIE'S BURGERS</text>
    <text x="390" y="60" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#c8402e">15 KING ST S · UNIT 5 · JUST THE CLASSICS · UPTOWN WATERLOO</text>
    <!-- the menu board -->
    <g>
      <rect x="250" y="84" width="280" height="150" rx="8" fill="#7a1f1f" stroke="#ffd166" stroke-width="2.5"/>
      <text x="390" y="103" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#ffd166">MENU · JUST THE CLASSICS</text>
      ${[["The Rosie · The BBQ · The Classic · The Party", "$13.00"], ["Singles of all four", "$9.00"], ["Chicken Sando (original or spicy)", "$12.00"], ["Popcorn Chicken — the sleeper hit", "$10.00"], ["Crinkle Fries · Rings · Half &amp; Half", "$6–7"], ["Poutine · Dad's Banana Pudding", "$9.00"], ["Handspun Shakes · Cookie $3.00", "$7.00"]].map(([n, p], i) => `<text x="264" y="${121 + i * 16}" font-family="Arial" font-size="7" fill="#fdeedd">${n}</text><text x="516" y="${121 + i * 16}" text-anchor="end" font-family="Arial" font-weight="bold" font-size="7" fill="#ffd166">${p}</text>`).join("")}
    </g>
    <!-- the smash griddle -->
    <g>
      <rect x="40" y="382" width="200" height="14" rx="5" fill="#5d452c"/>
      <rect x="48" y="396" width="184" height="114" rx="6" fill="#4a3624" stroke="#3a2a1e" stroke-width="3"/>
      <rect x="70" y="344" width="110" height="30" rx="6" fill="#2b2d42" stroke="#8a8a99" stroke-width="2.5"/>
      ${[[86, "🍔"], [124, "🍔"], [160, "🍔"]].map(([bx, e]) => `<text x="${bx}" y="366" text-anchor="middle" font-size="13">${e}</text>`).join("")}
      <path d="M186 336 l18 -12" stroke="#d8d8e2" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="208" cy="320" r="6" fill="#8a8a99"/>
      <text x="140" y="442" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#ffd166">THE SMASH GRIDDLE</text>
      <text x="140" y="454" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">patties pressed thin · laced onto the heat · no fuss, no muss</text>
      <text x="60" y="316" font-size="16">🧑</text>
    </g>
    <!-- the fry station -->
    <g>
      <rect x="280" y="380" width="150" height="130" rx="6" fill="#4a3624" stroke="#3a2a1e" stroke-width="3"/>
      <rect x="292" y="392" width="60" height="70" rx="4" fill="#2b2d42" stroke="#8a8a99" stroke-width="2"/>
      <path d="M300 402 h44 M300 414 h44 M300 426 h44 M300 438 h44 M300 450 h44" stroke="#ffd166" stroke-width="2" opacity=".8"/>
      <rect x="364" y="392" width="54" height="70" rx="4" fill="#2b2d42" stroke="#8a8a99" stroke-width="2"/>
      <text x="391" y="432" text-anchor="middle" font-size="16">🍟</text>
      <text x="355" y="486" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#ffd166">CRINKLE · REGULAR · RINGS</text>
      <text x="355" y="498" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">half &amp; half is the correct answer</text>
    </g>
    <!-- the shake & sweets counter -->
    <g>
      <rect x="470" y="380" width="150" height="130" rx="6" fill="#4a3624" stroke="#3a2a1e" stroke-width="3"/>
      <text x="505" y="430" text-anchor="middle" font-size="20">🥤</text>
      <text x="560" y="424" text-anchor="middle" font-size="15">🍌</text>
      <text x="600" y="432" text-anchor="middle" font-size="15">🍪</text>
      <rect x="484" y="452" width="122" height="26" rx="5" fill="#7a1f1f"/>
      <text x="545" y="469" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7.5" fill="#ffd166">HANDSPUN SHAKES $7.00</text>
      <text x="545" y="498" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">Dad's banana pudding · cookie with sneaky salt</text>
    </g>
    <!-- the cozy booths -->
    <g>
      <rect x="650" y="330" width="100" height="60" rx="10" fill="#c8402e" stroke="#8f2a1e" stroke-width="3"/>
      <rect x="660" y="344" width="80" height="28" rx="8" fill="#e05a48"/>
      <rect x="644" y="368" width="14" height="40" rx="6" fill="#8f2a1e"/>
      <rect x="742" y="368" width="14" height="40" rx="6" fill="#8f2a1e"/>
      <circle cx="700" cy="440" r="20" fill="#5d452c"/>
      <rect x="696" y="460" width="8" height="24" fill="#4a3624"/>
      <text x="700" y="446" text-anchor="middle" font-size="12">🍔</text>
      <text x="700" y="540" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#fdeedd">THE COZY BOOTHS</text>
      <text x="700" y="552" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">small room, big flavours — family first</text>
    </g>
    <!-- the family-first poster -->
    <g>
      <rect x="60" y="120" width="130" height="64" rx="6" fill="#ffd166" stroke="#c8402e" stroke-width="2.5"/>
      <text x="125" y="142" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#7a1f1f">IT'S ALWAYS</text>
      <text x="125" y="156" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#7a1f1f">FAMILY FIRST</text>
      <text x="125" y="172" text-anchor="middle" font-family="Arial" font-size="6" fill="#8f2a1e">named after grandma Rosie 💛</text>
    </g>`;
  }

  function rosiesHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St S"),
      { x: 180, emoji: "🍔", label: "Order at the smash griddle", fn: () => {
          if (!st.done.rosiesOrder) { st.done.rosiesOrder = true; GameAPI.save(); addCoins(2); sfx.buy(); }
          toast("🍔 You order <b>The Rosie</b> — $13.00, or $9.00 as a single — handcrafted, smashed thin, laced onto the heat. The griddle hisses: classics were made classic for a reason. +2 🪙");
        } },
      { x: 310, emoji: "🍟", label: "Watch the fry station", fn: () => {
          toast("🍟 Crinkle-cut fries $6.00 — crispy outside, soft inside — plus rings $7.00, poutine $9.00 with good cheese curds and gravy, and half &amp; half $7.00, which is the correct answer.");
        } },
      { x: 440, emoji: "🥤", label: "Get a handspun shake", fn: () => {
          if (!st.done.rosiesShake) { st.done.rosiesShake = true; GameAPI.save(); addCoins(1); sfx.buy(); }
          toast("🥤 A <b>handspun shake</b>, $7.00 — strawberry is the classic, but the chocolate chip cookie ($3.00, with its sneaky bit of salt) is calling too. +1 🪙");
        } },
      { x: 560, emoji: "🍌", label: "Read the sweets board", fn: () => {
          toast("🍌 Dad's Banana Pudding — small $7.00, large $13.00 — and the popcorn chicken $10.00 that reviewers call the sleeper hit: real cuts of chicken, just the right heat.");
        } },
      { x: 690, emoji: "🛋️", label: "Take a booth", fn: () => {
          toast("🛋️ The room is small and the booths are cozy — the reviewers say best to take out, but the smash burgers are worth the wait. And yes: the veggie smashburger is real. Family first.");
        } },
    ];
  }

  /* ---------------- round 127: Plutus Greek — 247 King St N, Unit 1A: scratch-made Greek food in the north-end plaza ---------------- */
  function openPlutus() {
    showModal(`<div class="result"><div class="big-emoji">🥙🫒</div>
      <h2>Plutus Greek</h2>
      <p class="mini-sub"><b>247 King St N, Unit 1A, Uptown Waterloo</b> — the scratch-made Greek kitchen in the north-end plaza by Central St, right beside Second Cup (255). Open <b>every day 10 a.m.–2 a.m.</b> (Fri &amp; Sat till 3 a.m.), rated <b>4.6★</b> — plates, bowls, wraps and pita all made in small batches throughout the day, with halal meats and vegetarian items handled separately. Named for <b>Plutus, the Greek god of abundance</b>: "The food you eat today is an investment in tomorrow." plutusgreek.com ☎ 519-466-2888</p>
      <button class="big-btn" id="in-plutus">🚪 Step inside &amp; order</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="plutus-menu">📜 The real menu</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="pok">Just window-shopping</button></div>`);
    $("#in-plutus").addEventListener("click", () => enterInterior("plutus"));
    $("#plutus-menu").addEventListener("click", () => { closeModal(); plutusMenuModal(); });
    $("#pok").addEventListener("click", closeModal);
  }

  function plutusMenuModal() {
    showModal(`<div class="result"><div class="big-emoji">📜🥙</div>
      <h2>Plutus — the real menu</h2>
      <p class="tiny"><b>GREEK PLATES</b> (all with rice, lemon potatoes, Greek salad &amp; scratch-made tzatziki): <b>Spanakopita Plate $18.88</b> (crispy, hand-folded, spinach &amp; herbs with premium cow &amp; goat feta) · <b>Lemon Oregano Chicken Leg Plate $18.88</b> · <b>Gyro Plate $21.88</b> (house-ground beef &amp; lamb, crisped fresh, with house-made garlic sauce) · <b>Souvlaki Plate $21.88</b> (grilled marinated chicken).</p>
      <p class="tiny"><b>PITA WRAPS $18.88</b> — fresh house-made pita: Beef &amp; Lamb Gyros Pita · Chicken Souvlaki Pita · Spanakopita Pita — and the <b>Greek Style</b> versions with oregano fries wrapped inside, also $18.88.</p>
      <p class="tiny"><b>GREEK BOWLS:</b> Gyro Bowl $16.88 · Souvlaki Bowl $16.88 · Roast Chicken Leg Bowl $16.08 · Spanakopita Bowl $16.08.</p>
      <p class="tiny"><b>GREEK SALADS</b> (Kalamata olives, premium cow &amp; goat feta, ladolemono dressing): Small $7.88 · Full $11.88 · 1pc Chicken Souvlaki $21.88 · 2pcs $29.23.</p>
      <p class="tiny"><b>THE PLATTER:</b> <b>Plutus Souvlaki Platter $78.88</b> — 6 skewers, 5 house-made pita, 32 oz of tzatziki, salad or fries. Perfect for family meals, gatherings and office lunches — and the catering desk does weddings too.</p>
      <p class="tiny">🫒 The story: Plutus is the Greek god of abundance and wealth — "we believe the food you eat today is an investment in tomorrow." The pita is made to order with only four simple ingredients (no fillers, no preservatives), the spanakopita is hand-folded every morning, the tzatziki is kept intentionally mild at a low-garlic level (the garlic sauce is there if you want a stronger finish), the fryer runs sunflower oil changed more often than is typical, and the spicy garlic mayo is roasted ghost peppers infused into oil. Halal meats, clean oil practices, fresh small-batch cooking all day. plutusgreek.com ☎ 519-466-2888 🥙</p>
      <button class="big-btn" id="pok">Back</button></div>`);
    $("#pok").addEventListener("click", () => { closeModal(); openPlutus(); });
  }

  function plutusSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const wall = night ? "#1c2733" : "#f1faee";
    const floor = night ? "#241d16" : "#9a6a44";
    const ink = night ? "#f1faee" : "#0d5eaf";
    return `
    <rect width="780" height="470" fill="${wall}"/>
    <rect y="470" width="780" height="170" fill="${floor}"/>
    <path d="M0 520 h780 M0 570 h780 M120 470 v170 M260 470 v170 M400 470 v170 M540 470 v170 M680 470 v170" stroke="rgba(0,0,0,.18)" stroke-width="2.5"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.16)"/>
    <text x="390" y="40" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="22" fill="${ink}">🥙 PLUTUS GREEK</text>
    <text x="390" y="60" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#0d5eaf">247 KING ST N · UNIT 1A · MADE FROM SCRATCH · UPTOWN WATERLOO</text>
    <!-- the menu board -->
    <g>
      <rect x="250" y="84" width="280" height="150" rx="8" fill="#0d5eaf" stroke="#f1faee" stroke-width="2.5"/>
      <text x="390" y="103" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#ffd166">MENU · SMALL BATCH, ALL DAY</text>
      ${[["Spanakopita Plate · Chicken Leg Plate", "$18.88"], ["Gyro Plate · Souvlaki Plate", "$21.88"], ["Pita Wraps — house-made, or Greek style", "$18.88"], ["Bowls: gyro &amp; souvlaki · chicken · spanakopita", "$16.08–16.88"], ["Greek Salads: small · full", "$7.88 · $11.88"], ["Plutus Souvlaki Platter — 6 skewers, 5 pita", "$78.88"], ["In-house specialty juices · catering", "ask"]].map(([n, p], i) => `<text x="264" y="${121 + i * 16}" font-family="Arial" font-size="7.5" fill="#f1faee">${n}</text><text x="516" y="${121 + i * 16}" text-anchor="end" font-family="Arial" font-weight="bold" font-size="7.5" fill="#ffd166">${p}</text>`).join("")}
      <text x="390" y="228" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#a8dadc">plates come with rice, lemon potatoes, Greek salad &amp; scratch tzatziki</text>
    </g>
    <!-- the pita station -->
    <g>
      <rect x="40" y="382" width="170" height="14" rx="5" fill="#5d452c"/>
      <rect x="48" y="396" width="154" height="114" rx="6" fill="#4a3624" stroke="#3a2a1e" stroke-width="3"/>
      <ellipse cx="125" cy="366" rx="52" ry="16" fill="#2b2d42" stroke="#8a8a99" stroke-width="2.5"/>
      ${[[95, "🫓"], [125, "🫓"], [155, "🫓"]].map(([bx, e]) => `<text x="${bx}" y="372" text-anchor="middle" font-size="12">${e}</text>`).join("")}
      <text x="125" y="442" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#ffd166">THE PITA STATION</text>
      <text x="125" y="454" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">made to order · four simple ingredients</text>
      <text x="125" y="464" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">no fillers, no preservatives, no shortcuts</text>
      <text x="60" y="340" font-size="15">🧑\u00a0🍳</text>
    </g>
    <!-- the grill -->
    <g>
      <rect x="240" y="380" width="150" height="130" rx="6" fill="#4a3624" stroke="#3a2a1e" stroke-width="3"/>
      <rect x="252" y="392" width="56" height="76" rx="6" fill="#2b2d42" stroke="#8a8a99" stroke-width="2"/>
      <path d="M262 402 h36 M262 414 h36 M262 426 h36 M262 438 h36 M262 450 h36" stroke="#e07a5f" stroke-width="2" opacity=".85"/>
      <text x="280" y="486" text-anchor="middle" font-family="Arial" font-size="6" fill="#9fc3cd">gyro &amp; souvlaki</text>
      <rect x="320" y="392" width="58" height="76" rx="6" fill="#2b2d42" stroke="#8a8a99" stroke-width="2"/>
      <text x="349" y="424" text-anchor="middle" font-size="14">🍗</text>
      <text x="349" y="444" text-anchor="middle" font-size="11">🥙</text>
      <text x="315" y="486" text-anchor="middle" font-family="Arial" font-size="6" fill="#9fc3cd">lemon oregano · halal</text>
      <text x="315" y="502" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#ffd166">THE GRILL</text>
    </g>
    <!-- the salad & bowl line -->
    <g>
      <rect x="420" y="380" width="150" height="130" rx="6" fill="#4a3624" stroke="#3a2a1e" stroke-width="3"/>
      <rect x="432" y="392" width="126" height="34" rx="5" fill="#e9e4d4" stroke="#8a8a99" stroke-width="1.6"/>
      <text x="452" y="414" text-anchor="middle" font-size="13">🥗</text>
      <text x="495" y="414" text-anchor="middle" font-size="13">🫒</text>
      <text x="538" y="414" text-anchor="middle" font-size="13">🍋</text>
      <rect x="432" y="434" width="126" height="34" rx="5" fill="#e9e4d4" stroke="#8a8a99" stroke-width="1.6"/>
      <text x="462" y="456" text-anchor="middle" font-size="12">🥙</text>
      <text x="500" y="456" text-anchor="middle" font-size="12">🍛</text>
      <text x="538" y="456" text-anchor="middle" font-size="12">🥣</text>
      <text x="495" y="486" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#ffd166">SALADS &amp; BOWLS</text>
      <text x="495" y="498" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">ladolemono · Kalamata · cow &amp; goat feta</text>
    </g>
    <!-- the juice & coffee counter -->
    <g>
      <rect x="600" y="380" width="140" height="130" rx="6" fill="#4a3624" stroke="#3a2a1e" stroke-width="3"/>
      <text x="635" y="428" text-anchor="middle" font-size="18">🧃</text>
      <text x="672" y="428" text-anchor="middle" font-size="15">☕</text>
      <text x="706" y="428" text-anchor="middle" font-size="13">🍊</text>
      <rect x="614" y="448" width="112" height="26" rx="5" fill="#0d5eaf"/>
      <text x="670" y="465" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7.5" fill="#f1faee">IN-HOUSE SPECIALTY JUICES</text>
      <text x="670" y="496" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">"you need to try these juices" — reviewers</text>
    </g>
    <!-- the platter poster -->
    <g>
      <rect x="60" y="120" width="150" height="70" rx="6" fill="#0d5eaf" stroke="#ffd166" stroke-width="2.5"/>
      <text x="135" y="142" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="#f1faee">"THE FOOD YOU EAT TODAY</text>
      <text x="135" y="155" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="#f1faee">IS AN INVESTMENT</text>
      <text x="135" y="168" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="#ffd166">IN TOMORROW"</text>
      <text x="135" y="182" text-anchor="middle" font-family="Arial" font-size="6" fill="#a8dadc">— Plutus, god of abundance 🏛️</text>
    </g>`;
  }

  function plutusHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St N"),
      { x: 190, emoji: "🫓", label: "Watch the pita made to order", fn: () => {
          toast("🫓 The pita is made to order with only <b>four simple ingredients</b> — no fillers, no preservatives, no shortcuts — and the spanakopita was hand-folded this morning. Every plate, bowl, wrap and snack box meets the Plutus standard.");
        } },
      { x: 315, emoji: "🍗", label: "Order at the grill", fn: () => {
          if (!st.done.plutusOrder) { st.done.plutusOrder = true; GameAPI.save(); addCoins(2); sfx.buy(); } 
          toast("🥙 You order the <b>Chicken Souvlaki Plate — $21.88</b>: grilled marinated chicken over rice and lemon potatoes with Greek salad, ladolemono and scratch-made tzatziki. The gyro plate ($21.88) is house-ground beef &amp; lamb, crisped fresh. +2 🪙");
        } },
      { x: 495, emoji: "🥗", label: "Read the salads &amp; bowls line", fn: () => {
          toast("🥗 Greek salads with Kalamata olives, premium cow &amp; goat feta and ladolemono — small $7.88, full $11.88 — and bowls from $16.08: gyro and souvlaki $16.88, roast chicken leg and spanakopita $16.08. The tzatziki is intentionally mild, low-garlic; the garlic sauce is right there if you want a stronger finish.");
        } },
      { x: 670, emoji: "🧃", label: "Try an in-house juice", fn: () => {
          if (!st.done.plutusJuice) { st.done.plutusJuice = true; GameAPI.save(); addCoins(1); sfx.buy(); } 
          toast("🧃 A specialty juice made in-house — reviewers say they're unlike anything they've tried before, in a good way. The spicy garlic mayo is roasted ghost peppers infused into oil: real flavour, buildable heat. +1 🪙");
        } },
      { x: 745, emoji: "🍢", label: "See the Plutus Souvlaki Platter", fn: () => {
          toast("🍢 The <b>Plutus Souvlaki Platter — $78.88</b>: 6 skewers, 5 house-made pita, 32 oz of tzatziki, salad or fries. “Perfect for family meals, gatherings and office lunches” — and the catering desk handles the big events, with samples and tips on how to eat it all.");
        } },
    ];
  }

  /* ---------------- round 128: The Long Haul Barber Co. — 26 Regina St N: traditional barbering, an experience not a chore ---------------- */
  function openLongHaul() {
    showModal(`<div class="result"><div class="big-emoji">💈✂️</div>
      <h2>The Long Haul Barber Co.</h2>
      <p class="mini-sub"><b>26 Regina St N, Uptown Waterloo</b> — the traditional barbershop a short walk from Seven Shores Coffee, established <b>2026</b>. It's the shop from barber <b>Frank Rimer</b>: twenty years behind the chair, working and teaching in shops across the globe, a decade running a business in England, editorials for <b>Vogue</b> and recognition from <b>GQ</b>, collaborations with <b>Wahl</b>, and a former educator &amp; Barber of the Year judge at Salon International. Open <b>Wed–Fri 9–7, Sat 9–4</b> (Sun–Tue closed), rated <b>5.0★</b>. “An experience, not a chore.” ☎ 519-746-8767</p>
      <button class="big-btn" id="in-longhaul">💈 Take a seat</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="longhaul-menu">✂️ Services &amp; house rules</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="lok">Just window-shopping</button></div>`);
    $("#in-longhaul").addEventListener("click", () => enterInterior("longhaul"));
    $("#longhaul-menu").addEventListener("click", () => { closeModal(); longHaulMenuModal(); });
    $("#lok").addEventListener("click", closeModal);
  }

  function longHaulMenuModal() {
    showModal(`<div class="result"><div class="big-emoji">✂️🪒</div>
      <h2>The Long Haul — services &amp; house rules</h2>
      <p class="tiny"><b>TRADITIONAL CUTS</b> — same chair, same hands, every time. Frank takes the time to understand what you want out of a cut before the clippers start. <b>CLASSIC SHAVES</b> — including the <b>luxury face shave</b> the reviews keep raving about: “It was healing. My mind is blown… I walked in looking like a wild animal and left feeling like a brand new man.” And the <b>hot towel &amp; neck shave</b> that comes with it. <b>Beard trims</b>, too.</p>
      <p class="tiny"><b>PRICES?</b> The shop doesn't publish a list — “Not the cheapest barber in town, but for the premium service provided, I feel it is worth every penny.” Book a chair through the online “Take A Seat” booking, or just walk in when chairs are open — appointments are guaranteed if you pre-book.</p>
      <p class="tiny"><b>HOUSE RULES:</b> walk-ins welcome · appointments guaranteed · clean hair for your appointment (hygiene matters here) · <b>complimentary espresso and soft drinks with any service</b> · a 6-hour courtesy notice for cancellations (late cancels &amp; no-shows are charged in full) · cash and card both accepted · phones on silent, so every patron gets the full experience.</p>
      <p class="tiny"><b>THE SHELF:</b> a short selection of grooming goods Frank uses behind the chairs and trusts enough to put on the shelf — <b>Captain Fawcett</b> pomades &amp; tonics (in store only: “Not available online”), In Store Oil Can Grooming's “A Road Less Travelled” coming soon, and the <b>Mercantile</b> — hand-curated 