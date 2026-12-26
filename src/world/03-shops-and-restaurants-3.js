pre-loved garments and accessories, from jackets to knives: “Items in it for the long haul. Stocked in store only. No carts, no online shop. If you see something you like, please come in.”</p>
      <p class="tiny">💈 Parking front and rear of the building, free street parking nearby. Traditional cuts · classic shaves · honest goods · uptown waterloo · established 2026. @thelonghaulbarberco 🪒</p>
      <button class="big-btn" id="lok">Back</button></div>`);
    $("#lok").addEventListener("click", () => { closeModal(); openLongHaul(); });
  }

  function longHaulSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const wall = night ? "#20241f" : "#f3efe4";
    const floor = night ? "#241d16" : "#7a5236";
    const ink = night ? "#f2ead6" : "#17301f";
    return `
    <rect width="780" height="470" fill="${wall}"/>
    <rect y="470" width="780" height="170" fill="${floor}"/>
    <path d="M0 520 h780 M0 570 h780 M120 470 v170 M260 470 v170 M400 470 v170 M540 470 v170 M680 470 v170" stroke="rgba(0,0,0,.18)" stroke-width="2.5"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.16)"/>
    <text x="390" y="40" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="21" fill="${ink}">✂️ THE LONG HAUL BARBER CO.</text>
    <text x="390" y="60" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#8a6a3a">26 REGINA ST N · AN EXPERIENCE, NOT A CHORE · EST. 2026</text>
    <!-- the chair & the mirror -->
    <g>
      <rect x="64" y="100" width="156" height="196" rx="10" fill="#b9c8d6" stroke="#8a6a3a" stroke-width="4"/>
      <path d="M80 120 l40 40 M150 250 l50 -50" stroke="rgba(255,255,255,.5)" stroke-width="6" stroke-linecap="round"/>
      <rect x="76" y="300" width="132" height="10" rx="3" fill="#8a6a3a"/>
      <text x="106" y="296" font-size="10">🧴</text><text x="142" y="296" font-size="10">🪮</text><text x="176" y="296" font-size="10">🧴</text>
      <rect x="104" y="356" width="84" height="26" rx="8" fill="#5d3a2a" stroke="#3a2418" stroke-width="2.5"/>
      <rect x="96" y="330" width="16" height="52" rx="7" fill="#5d3a2a" stroke="#3a2418" stroke-width="2"/>
      <rect x="180" y="330" width="16" height="52" rx="7" fill="#5d3a2a" stroke="#3a2418" stroke-width="2"/>
      <rect x="112" y="382" width="68" height="12" rx="5" fill="#4a2e20"/>
      <rect x="138" y="394" width="16" height="52" fill="#8a8a99"/>
      <ellipse cx="146" cy="452" rx="44" ry="10" fill="#3a3a45"/>
      <rect x="118" y="440" width="56" height="10" rx="4" fill="#4a2e20"/>
      <text x="146" y="352" text-anchor="middle" font-size="13">🧑</text>
      <text x="216" y="340" font-size="15">🧔</text>
      <text x="60" y="360" font-size="12">✂️</text>
      <text x="146" y="500" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#e8c872">THE CHAIR</text>
      <text x="146" y="512" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">same chair, same hands, every time</text>
    </g>
    <!-- the shelf: Captain Fawcett & the mercantile -->
    <g>
      <rect x="262" y="330" width="140" height="180" rx="6" fill="#5d452c" stroke="#3a2a1e" stroke-width="3"/>
      <path d="M262 388 h140 M262 446 h140" stroke="#3a2a1e" stroke-width="3"/>
      <circle cx="292" cy="368" r="11" fill="#17301f" stroke="#e8c872" stroke-width="1.6"/><text x="292" y="372" text-anchor="middle" font-size="8">CF</text>
      <circle cx="330" cy="368" r="11" fill="#7a1f2b" stroke="#e8c872" stroke-width="1.6"/><text x="330" y="372" text-anchor="middle" font-size="7">🪒</text>
      <circle cx="368" cy="368" r="11" fill="#0d5eaf" stroke="#e8c872" stroke-width="1.6"/><text x="368" y="372" text-anchor="middle" font-size="8">✂️</text>
      <text x="332" y="420" text-anchor="middle" font-size="12">🧥</text>
      <text x="300" y="420" font-size="10">👔</text>
      <text x="362" y="420" font-size="10">🗡️</text>
      <text x="332" y="478" text-anchor="middle" font-size="11">🧴</text>
      <text x="300" y="478" font-size="9">🪮</text>
      <text x="360" y="478" font-size="9">📦</text>
      <text x="332" y="528" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="#e8c872">CAPTAIN FAWCETT · IN STORE ONLY</text>
      <text x="332" y="540" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">no carts, no online shop — if you see it, come in</text>
    </g>
    <!-- the espresso corner -->
    <g>
      <rect x="432" y="380" width="120" height="130" rx="6" fill="#4a3624" stroke="#3a2a1e" stroke-width="3"/>
      <rect x="446" y="392" width="56" height="52" rx="5" fill="#2b2d42" stroke="#8a8a99" stroke-width="2"/>
      <rect x="456" y="400" width="36" height="18" rx="3" fill="#8a8a99"/>
      <text x="474" y="436" text-anchor="middle" font-size="11">☕</text>
      <text x="524" y="416" text-anchor="middle" font-size="14">🥤</text>
      <text x="524" y="440" text-anchor="middle" font-size="11">☕</text>
      <rect x="444" y="456" width="96" height="24" rx="5" fill="#17301f"/>
      <text x="492" y="472" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#e8c872">ON THE HOUSE</text>
      <text x="492" y="498" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">complimentary espresso &amp; soft drinks</text>
      <text x="492" y="508" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">with any service</text>
      <text x="452" y="372" font-size="12">♨️</text>
    </g>
    <!-- the shave station -->
    <g>
      <rect x="582" y="380" width="96" height="130" rx="6" fill="#4a3624" stroke="#3a2a1e" stroke-width="3"/>
      <rect x="594" y="392" width="72" height="46" rx="5" fill="#2b2d42" stroke="#8a8a99" stroke-width="2"/>
      <text x="630" y="422" text-anchor="middle" font-size="14">🧖</text>
      <text x="630" y="458" text-anchor="middle" font-size="12">🪒</text>
      <rect x="592" y="468" width="76" height="24" rx="5" fill="#7a1f2b"/>
      <text x="630" y="484" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.8" fill="#f2ead6">LUXURY FACE SHAVE</text>
      <text x="630" y="510" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">hot towel &amp; neck shave</text>
      <text x="630" y="520" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">“it was healing”</text>
    </g>
    <!-- house rules board -->
    <g>
      <rect x="694" y="120" width="74" height="180" rx="6" fill="#17301f" stroke="#e8c872" stroke-width="2.5"/>
      <text x="731" y="140" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="#e8c872">HOUSE RULES</text>
      ${["walk-ins welcome", "appointments guaranteed", "clean hair, please", "phones on silent", "cash &amp; card", "6-hr cancel notice"].map((r, i) => `<text x="731" y="${158 + i * 22}" text-anchor="middle" font-family="Arial" font-size="6" fill="#f2ead6">${r}</text>`).join("")}
      <text x="731" y="292" text-anchor="middle" font-size="10">💈</text>
    </g>
    <!-- the experience poster -->
    <g>
      <rect x="262" y="120" width="150" height="64" rx="6" fill="#17301f" stroke="#e8c872" stroke-width="2.5"/>
      <text x="337" y="144" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#f2ead6">AN EXPERIENCE,</text>
      <text x="337" y="158" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#e8c872">NOT A CHORE</text>
      <text x="337" y="174" text-anchor="middle" font-family="Arial" font-size="6" fill="#bcd9c4">take a break from the day · frank rimer, 20 yrs ✂️</text>
    </g>`;
  }

  function longHaulHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back toward Seven Shores"),
      { x: 190, emoji: "💈", label: "Take the chair", fn: () => {
          if (!st.done.longhaulCut) { st.done.longhaulCut = true; GameAPI.save(); addCoins(2); sfx.buy(); } 
          toast("💈 You take the chair. <b>Frank</b> — twenty years behind the chair, from Vogue editorials to Salon International — takes the time to understand what you want out of the cut, then the clippers hum and the cape snaps shut. Traditional cut, classic shop. +2 🪙");
        } },
      { x: 320, emoji: "🧴", label: "Browse the shelf", fn: () => {
          toast("🧴 The shelf: <b>Captain Fawcett</b> pomades and tonics — in store only, “not available online” — plus the Mercantile's hand-curated pre-loved garments, from jackets to knives. “Items in it for the long haul. No carts, no online shop. If you see something you like, please come in.”");
        } },
      { x: 450, emoji: "☕", label: "Pour an espresso", fn: () => {
          if (!st.done.longhaulEspresso) { st.done.longhaulEspresso = true; GameAPI.save(); addCoins(1); sfx.buy(); } 
          toast("☕ An espresso — <b>complimentary with any service</b>, and soft drinks too. That's the house rule: come in, take a break from the day, recharge yourself, and let them take care of the rest. +1 🪙");
        } },
      { x: 560, emoji: "🪒", label: "Book the luxury face shave", fn: () => {
          toast("🪒 The <b>luxury face shave</b>: hot towel, neck shave, straight razor — “It was healing. My mind is blown… months of stress had melted away.” Reviewers also swear by the hot towel &amp; neck shave that comes with the cut. Worth every penny, they say.");
        } },
      { x: 690, emoji: "📜", label: "Read the house rules", fn: () => {
          toast("📜 The house rules, by the door: walk-ins welcome, appointments guaranteed, clean hair for your appointment (hygiene matters here), phones on silent so everyone gets the full experience, cash and card both accepted — and a 6-hour courtesy notice for cancellations. Tips: cash is king.");
        } },
    ];
  }

  /* ---------------- round 129: Loloan Lobby Bar — 14 Princess St W, Suite 509: Southeast Asian lobby bar in the Marsland building ---------------- */
  function openLoloan() {
    showModal(`<div class="result"><div class="big-emoji">🍸🌺</div>
      <h2>Loloan Lobby Bar</h2>
      <p class="mini-sub"><b>14 Princess St W, Suite 509, Waterloo</b> — the upscale Southeast Asian lobby bar in <b>the Marsland building</b>: the seven-storey former bowling alley next to the MacGregor Albert heritage district. A tribute to the original Loloan built in <b>Petitenget, Bali in 2004</b>, and inspired by the iconic lobby bars of Southeast Asia — Indonesian, Thai &amp; Filipino cuisine with classical refinement, from the team behind <b>Bhima's Warung</b>: GM &amp; head chef <b>Paul Boehmer</b> (Langdon Hall &amp; Three Small Rooms apprenticeships, five years running a fine-dining restaurant in Bali) with chef <b>Jon Rennie</b> and certified sommelier <b>Wes Klassen</b>. Bar from 5 p.m. (till 1 a.m. Fri &amp; Sat); dinner from 5 p.m. ☎ 519-883-1010</p>
      <button class="big-btn" id="in-loloan">🍸 Step inside &amp; take a seat</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="loloan-menu">📜 The real drink &amp; dining menu</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="lok2">Just window-shopping</button></div>`);
    $("#in-loloan").addEventListener("click", () => enterInterior("loloan"));
    $("#loloan-menu").addEventListener("click", () => { closeModal(); loloanMenuModal(); });
    $("#lok2").addEventListener("click", closeModal);
  }

  function loloanMenuModal() {
    showModal(`<div class="result"><div class="big-emoji">📜🍸</div>
      <h2>Loloan — the real menus</h2>
      <p class="tiny"><b>SIGNATURE COCKTAILS</b> — each one a postcard from a hotel bar: <b>Ingat Loloan Bali $18</b> (gin, wildflower honey, fresh kunyit, mint, tamarind &amp; grapefruit — remembering the original Loloan in Petitenget) · <b>Pho Thoi Trang $18</b> (The Metropole Hotel, Hanoi — bourbon, pho spices, lime nam plaa, Thai basil, bird's eye chili) · <b>Mona Lisa $20</b> (The Bamboo Bar, Mandarin Oriental, Bangkok — good scotch, sloe gin, roselle mead) · <b>Bo.lan Hattan $18</b> (Thai style whiskey, chili salt, green mango, pandan water) · <b>Code 55 and 2 Bulat Majestic Hotel KL $20</b> (“A long story, ask your bartender” — beer, lemonade, gin &amp; whisky) · <b>Butterfly Pea Flower Martini $18</b> (Siam Kempinski, Bangkok — it turns from blue to violet with the lychee sidecar) · <b>Pegu Club Strand Hotel Yangon $16</b> (created for the British officers of Burma — elephant gin, orange curaçao) · <b>Straits Sling $16</b> &amp; <b>Under Bridge $16</b> (The Press Club, Hanoi).</p>
      <p class="tiny"><b>CLASSICS — $16:</b> Daiquiri · Toronto (rye &amp; Fernet-Branca) · Last Word · Mexican Razor Blade · Paloma · Pisco Sour · Mai Tai · Clover Club · Bee's Knees · Bijou · Corpse Reviver No. 2 · Moscow Mule · Gimlet · Salty Dog · Presidente · Mary Pickford · Jungle Bird · Charlie Chaplin · Pimm's Cup · Sidecar · Bloody Mary · East India · Widow's Kiss · Rob Roy · Whisky Sour · Boulevardier · Air Mail — plus an extensive whiskey, tequila &amp; mezcal list and a wine list.</p>
      <p class="tiny"><b>DINE:</b> <b>Early Bird</b> — three-course prix fixe Mon–Thu, 5–6 p.m., <b>$63</b> · <b>Weekend Tasting</b> — the chef's menu · <b>Oyster Sunday</b> — a dozen oysters with nam jims &amp; toppings plus a bottle of prosecco, <b>$75</b> · À la carte appetisers: <b>Ngo Hiang</b> (pork fried bean curd rolls, sambal kecap) · <b>Chạo Tôm</b> (grilled minced shrimp on sugarcane, nước chấm) · <b>Okoy</b> (pumpkin, carrot &amp; onion rice-flour fritters, crushed peanuts, pinakurat) · <b>Sop Kambing</b> (Sulu-Sabah dark toasted coconut goat soup) · mains like <b>Ikan Bakar</b> (fish in aromatic spice paste, grilled in banana leaf, sambal tomat) · dessert: the chef's creation.</p>
      <p class="tiny">🌺 The room: elegant booths and button-tufted banquettes with a window over the kitchen — and the <b>Map Room</b> upstairs for private parties. Parking: free at the Marsland Centre (BMO building), or the Waterloo Public Library after 5 p.m. on weekdays and all day on weekends. loloanlobbybar.com ☎ 519-883-1010 🍸</p>
      <button class="big-btn" id="lok2">Back</button></div>`);
    $("#lok2").addEventListener("click", () => { closeModal(); openLoloan(); });
  }

  function loloanSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const wall = night ? "#14231d" : "#e9f0e9";
    const floor = night ? "#1d1712" : "#6d4c33";
    const ink = night ? "#f2ead6" : "#12352b";
    return `
    <rect width="780" height="470" fill="${wall}"/>
    <rect y="470" width="780" height="170" fill="${floor}"/>
    <path d="M0 520 h780 M0 570 h780 M120 470 v170 M260 470 v170 M400 470 v170 M540 470 v170 M680 470 v170" stroke="rgba(0,0,0,.18)" stroke-width="2.5"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.16)"/>
    <text x="390" y="40" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="21" fill="${ink}">🍸 LOLOAN LOBBY BAR</text>
    <text x="390" y="60" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#2a6b57">14 PRINCESS ST W · SUITE 509 · SOUTHEAST ASIAN INSPIRED · THE MARSLAND BUILDING</text>
    <!-- the signature menu board -->
    <g>
      <rect x="250" y="84" width="280" height="150" rx="8" fill="#12352b" stroke="#e8c872" stroke-width="2.5"/>
      <text x="390" y="103" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#e8c872">SIGNATURES · POSTCARDS FROM HOTEL BARS</text>
      ${[["Ingat Loloan Bali — gin, kunyit, tamarind", "$18"], ["Pho Thoi Trang — Metropole, Hanoi", "$18"], ["Mona Lisa — Bamboo Bar, Bangkok", "$20"], ["Butterfly Pea Flower Martini — Siam", "$18"], ["Pegu Club — Strand Hotel, Yangon", "$16"], ["Straits Sling / Under Bridge, Hanoi", "$16"], ["Classics — Daiquiri to Boulevardier", "$16"]].map(([n, p], i) => `<text x="264" y="${121 + i * 16}" font-family="Arial" font-size="7" fill="#f2ead6">${n}</text><text x="516" y="${121 + i * 16}" text-anchor="end" font-family="Arial" font-weight="bold" font-size="7" fill="#e8c872">${p}</text>`).join("")}
      <text x="390" y="228" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#a8dadc">plus an extensive whiskey, tequila &amp; mezcal list</text>
    </g>
    <!-- the bar counter -->
    <g>
      <rect x="40" y="382" width="220" height="14" rx="5" fill="#3d2f24"/>
      <rect x="48" y="396" width="204" height="114" rx="6" fill="#2b211a" stroke="#1f1712" stroke-width="3"/>
      <rect x="60" y="330" width="180" height="52" rx="5" fill="#3d2f24" stroke="#e8c872" stroke-width="1.6"/>
      ${[[76, "🍸"], [104, "🥃"], [132, "🍾"], [160, "🍶"], [188, "🥂"], [216, "🍹"]].map(([bx, e]) => `<text x="${bx}" y="362" text-anchor="middle" font-size="13">${e}</text>`).join("")}
      <rect x="120" y="416" width="60" height="10" rx="3" fill="#e8c872" opacity=".8"/>
      <text x="150" y="448" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#e8c872">THE LOBBY BAR</text>
      <text x="150" y="460" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">“let us make you a delicious signature”</text>
      <text x="270" y="420" font-size="14">🧑\u00a0🍸</text>
      <circle cx="80" cy="530" r="13" fill="#5d3a2a" stroke="#3a2418" stroke-width="2"/>
      <circle cx="150" cy="536" r="13" fill="#5d3a2a" stroke="#3a2418" stroke-width="2"/>
      <circle cx="220" cy="530" r="13" fill="#5d3a2a" stroke="#3a2418" stroke-width="2"/>
      <rect x="77" y="543" width="6" height="20" fill="#3a2418"/><rect x="147" y="549" width="6" height="20" fill="#3a2418"/><rect x="217" y="543" width="6" height="20" fill="#3a2418"/>
    </g>
    <!-- the banquette booths -->
    <g>
      <rect x="300" y="330" width="150" height="64" rx="10" fill="#7a1f2b" stroke="#571420" stroke-width="3"/>
      ${[316, 346, 376, 406].map((bx) => `<circle cx="${bx}" cy="352" r="4" fill="#571420"/>`).join("")}
      <rect x="310" y="394" width="130" height="26" rx="8" fill="#9a2f3d"/>
      <rect x="294" y="368" width="14" height="44" rx="6" fill="#571420"/>
      <rect x="442" y="368" width="14" height="44" rx="6" fill="#571420"/>
      <circle cx="375" cy="452" r="19" fill="#3d2f24"/>
      <rect x="371" y="471" width="8" height="22" fill="#2b211a"/>
      <text x="375" y="458" text-anchor="middle" font-size="11">🥂</text>
      <text x="375" y="516" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="#e8c872">BOOTHS &amp; TUFTED BANQUETTES</text>
      <text x="375" y="528" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">seats around 40 · the Map Room upstairs for private parties</text>
    </g>
    <!-- the kitchen window -->
    <g>
      <rect x="490" y="330" width="120" height="80" rx="6" fill="#2b2d42" stroke="#e8c872" stroke-width="2"/>
      <rect x="500" y="340" width="100" height="44" rx="4" fill="#3a2f28"/>
      <text x="550" y="368" text-anchor="middle" font-size="15">🍳</text>
      <text x="550" y="398" text-anchor="middle" font-family="Arial" font-size="6" fill="#9fc3cd">a window over the kitchen</text>
      <text x="550" y="430" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="#e8c872">IKAN BAKAR · NGO HIANG</text>
      <text x="550" y="442" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">fish in banana leaf · bean-curd rolls · chạo tôm</text>
      <text x="550" y="470" text-anchor="middle" font-size="12">🌶️</text>
    </g>
    <!-- oyster sunday & the chef's dessert -->
    <g>
      <rect x="640" y="330" width="110" height="140" rx="6" fill="#2b211a" stroke="#1f1712" stroke-width="3"/>
      <text x="695" y="368" text-anchor="middle" font-size="16">🦪</text>
      <text x="695" y="392" text-anchor="middle" font-size="13">🍾</text>
      <rect x="652" y="404" width="86" height="24" rx="5" fill="#12352b"/>
      <text x="695" y="420" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#e8c872">OYSTER SUNDAY $75</text>
      <text x="695" y="446" text-anchor="middle" font-family="Arial" font-size="6.3" fill="#9fc3cd">a dozen oysters, nam jims</text>
      <text x="695" y="456" text-anchor="middle" font-family="Arial" font-size="6.3" fill="#9fc3cd">+ prosecco · Early Bird $63</text>
      <text x="695" y="482" text-anchor="middle" font-size="11">🍮</text>
    </g>
    <!-- the Bali tribute poster -->
    <g>
      <rect x="60" y="120" width="150" height="70" rx="6" fill="#12352b" stroke="#e8c872" stroke-width="2.5"/>
      <text x="135" y="142" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="#f2ead6">REMEMBERING THE ORIGINAL</text>
      <text x="135" y="155" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="#e8c872">LOLOAN · PETITENGET, BALI</text>
      <text x="135" y="168" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="#f2ead6">BUILT IN 2004</text>
      <text x="135" y="182" text-anchor="middle" font-family="Arial" font-size="6" fill="#a8dadc">“ingat” means take care 🌺</text>
    </g>`;
  }

  function loloanHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto Princess St W"),
      { x: 190, emoji: "🍸", label: "Order at the lobby bar", fn: () => {
          if (!st.done.loloanDrink) { st.done.loloanDrink = true; GameAPI.save(); addCoins(2); sfx.buy(); } 
          toast("🍸 You order the <b>Ingat Loloan Bali — $18</b>: gin, wildflower honey, fresh kunyit, mint, tamarind and grapefruit — remembering the original Loloan built in Petitenget in 2004. “Ingat” means take care. +2 🪙");
        } },
      { x: 320, emoji: "📜", label: "Read the signature board", fn: () => {
          toast("📜 The signatures are postcards from hotel bars: <b>Pho Thoi Trang $18</b> (The Metropole, Hanoi — bourbon, pho spices, nam plaa, Thai basil, bird's eye chili) · <b>Mona Lisa $20</b> (The Bamboo Bar, Bangkok) · <b>Pegu Club $16</b> (Strand Hotel, Yangon — created for the British officers of Burma) · and the Butterfly Pea Flower Martini that turns blue to violet with the lychee sidecar.");
        } },
      { x: 450, emoji: "🛋️", label: "Take a booth", fn: () => {
          toast("🛋️ Elegant booths and button-tufted banquettes, seats around 40 — with a well-placed window over the kitchen, and the <b>Map Room</b> upstairs for private parties (reservations &amp; menu consultation in advance). Dinner from 5 p.m.; the bar runs till 1 a.m. Friday &amp; Saturday.");
        } },
      { x: 560, emoji: "🍳", label: "Watch the kitchen pass", fn: () => {
          toast("🍳 Through the window: <b>Ikan Bakar</b> — fish marinated in aromatic spice paste, grilled in banana leaf, jasmine rice and sambal tomat — plus ngo hiang, chạo tôm on sugarcane, okoy fritters and the dark toasted-coconut Sop Kambing. Heat and flavour in equal parts, the way the warungs do it.");
        } },
      { x: 695, emoji: "🦪", label: "Check Oyster Sunday", fn: () => {
          if (!st.done.loloanOyster) { st.done.loloanOyster = true; GameAPI.save(); addCoins(1); sfx.buy(); } 
          toast("🦪 <b>Oyster Sunday — $75</b>: a dozen oysters with a selection of nam jims and toppings, plus a bottle of prosecco. And Monday to Thursday, the <b>Early Bird</b> three-course prix fixe runs 5–6 p.m. for $63. “Because Sundays are better with oysters and bubbly.” +1 🪙");
        } },
    ];
  }

  function openLeeAndMe() {
    showModal(`<div class="result"><div class="big-emoji">🛍️💗</div>
      <h2>Lee &amp; Me Boutique</h2>
      <p class="mini-sub"><b>75 King St South, Waterloo</b> — the Shops at Waterloo Town Square plaza, with the <b>entrance via Willis Way</b> (the same building as the Four All Ice Cream cart and the Public Square banner at King &amp; Willis Way). A female-owned boutique, and the <b>baby sister of Denise Boutique</b>: Lee's dad opened the first Denise in Bloor West Village back in 1990, Lee spent ten years managing Fairweather, Dalmy's &amp; Winners stores, opened the third Denise at Toronto Eaton Centre in the mid-90s, and helped grow Denise into its largest store at Mapleview Mall in Burlington.</p>
      <p class="tiny">Lee &amp; Me opened in <b>October 2020, right in the middle of the pandemic</b> — the boutique and the online shop launching the same month. The Burlington “Studio” relaunched in early March 2024 and Hamilton (154 James St N) followed in late March — “we basically opened two boutiques in one month.” <b>Waterloo is the third location</b>, opened October 2026. 🎉</p>
      <p class="tiny">🕐 <b>Tue–Sat 10–5 · Sun 12–4 · closed Mondays</b> ☎ (905) 639-2936 · leeandme.ca · IG @leeandmeboutique</p>
      <button class="big-btn" id="in-leeandme">🛍️ Step inside the boutique</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="leeandme-menu">👗 The collections &amp; the 50+ brands</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="leok">Just window-shopping</button></div>`);
    $("#in-leeandme").addEventListener("click", () => enterInterior("leeandme"));
    $("#leeandme-menu").addEventListener("click", () => { closeModal(); leeAndMeMenuModal(); });
    $("#leok").addEventListener("click", closeModal);
  }

  function leeAndMeMenuModal() {
    showModal(`<div class="result"><div class="big-emoji">👗🛍️</div>
      <h2>Lee &amp; Me — collections &amp; brands</h2>
      <p class="tiny"><b>WHAT'S ON THE RACKS:</b> tops · sweaters · denim · trousers · dresses · outerwear · shoes · bags — plus <b>Pilgrim jewellery</b> at the counter. A curated collection drawn from <b>50+ brands</b>, with <b>new stock arriving almost weekly</b>.</p>
      <p class="tiny"><b>THE BRANDS:</b> <b>Free People</b> (bohemian romance) · <b>Gentle Fawn</b> (Vancouver-made, everyday luxe) · <b>Dolce Vita</b> (shoes &amp; accessories) · <b>Pixie Mood</b> (vegan-leather bags) · <b>Z Supply</b> (buttery-soft basics &amp; lounge) — and dozens more, curated by Lee.</p>
      <p class="tiny">💻 <b>Online, 24/7</b> at leeandme.ca — the boutique that never closes, with free shipping on orders $200+. The real shop doesn't publish apparel prices, so the racks here keep the prices a secret too — just like uptown, you have to pop in to see the tags. 🏷️</p>
      <button class="big-btn" id="leok2">Back</button></div>`);
    $("#leok2").addEventListener("click", () => { closeModal(); openLeeAndMe(); });
  }

  function leeAndMeSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const wall = night ? "#2b1a24" : "#f9edf2";
    const floor = night ? "#241a17" : "#a06a45";
    const ink = night ? "#f6e8ee" : "#7a2547";
    return `
    <rect width="780" height="470" fill="${wall}"/>
    <rect y="470" width="780" height="170" fill="${floor}"/>
    <path d="M0 520 h780 M0 570 h780 M120 470 v170 M260 470 v170 M400 470 v170 M540 470 v170 M680 470 v170" stroke="rgba(0,0,0,.18)" stroke-width="2.5"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.16)"/>
    <text x="390" y="40" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="21" fill="${ink}">🛍️ LEE &amp; ME BOUTIQUE</text>
    <text x="390" y="60" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#b04a80">75 KING ST S · SHOPS AT WATERLOO TOWN SQUARE · ENTRANCE VIA WILLIS WAY</text>
    <!-- the Denise-family poster -->
    <g>
      <rect x="40" y="110" width="150" height="76" rx="6" fill="#7a2547" stroke="#e8c872" stroke-width="2.5"/>
      <text x="115" y="132" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="#f6e8ee">BABY SISTER OF DENISE BOUTIQUE</text>
      <text x="115" y="146" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="#e8c872">DAD'S FIRST DENISE · 1990</text>
      <text x="115" y="162" text-anchor="middle" font-family="Arial" font-size="6" fill="#f0c9d8">Lee &amp; Me opened October 2020, mid-pandemic</text>
      <text x="115" y="172" text-anchor="middle" font-family="Arial" font-size="6" fill="#f0c9d8">Waterloo · Burlington · Hamilton — 3 locations</text>
    </g>
    <!-- the denim wall -->
    <g>
      <rect x="134" y="110" width="112" height="200" rx="6" fill="#33507a" stroke="#22375a" stroke-width="3"/>
      <path d="M134 176 h112 M134 242 h112" stroke="#22375a" stroke-width="3"/>
      ${[142, 170, 198].map((bx) => `<rect x="${bx}" y="126" width="22" height="42" rx="3" fill="#5b83b8"/><rect x="${bx}" y="192" width="22" height="42" rx="3" fill="#4a6f9e"/><rect x="${bx}" y="258" width="22" height="42" rx="3" fill="#6b93c4"/>`).join("")}
      <text x="190" y="330" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="#b04a80">THE DENIM WALL</text>
      <text x="190" y="342" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9a6a80">jeans &amp; trousers, every wash</text>
    </g>
    <!-- the clothing racks -->
    <g>
      <rect x="262" y="352" width="6" height="112" fill="#8a8a99"/>
      <rect x="376" y="352" width="6" height="112" fill="#8a8a99"/>
      <rect x="256" y="346" width="130" height="7" rx="3" fill="#8a8a99"/>
      ${[276, 296, 316, 336, 356].map((hx, i) => {
        const cols = ["#e05780", "#b04a80", "#7a5ea8", "#e08a57", "#5e9aa8"];
        return `<path d="M${hx} 353 h8 l6 44 h-20 Z" fill="${cols[i]}"/><circle cx="${hx + 4}" cy="349" r="2.5" fill="#8a8a99"/>`;
      }).join("")}
      <text x="321" y="486" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="#e8c872">50+ BRANDS ON THE RACKS</text>
      <text x="321" y="498" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">Free People · Gentle Fawn · Dolce Vita · Pixie Mood · Z Supply</text>
    </g>
    <!-- the Pilgrim jewellery counter & checkout -->
    <g>
      <rect x="404" y="380" width="96" height="120" rx="6" fill="#5d3a4a" stroke="#3f2532" stroke-width="3"/>
      <rect x="398" y="372" width="108" height="12" rx="4" fill="#e8c872"/>
      <text x="452" y="410" text-anchor="middle" font-size="13">💎</text>
      <text x="426" y="434" font-size="10">📿</text>
      <text x="468" y="434" font-size="10">💍</text>
      <rect x="414" y="444" width="76" height="22" rx="5" fill="#7a2547"/>
      <text x="452" y="459" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.8" fill="#f6e8ee">PILGRIM JEWELLERY</text>
      <text x="452" y="486" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">earrings, necklaces &amp; the checkout</text>
      <text x="452" y="498" text-anchor="middle" font-size="11">🧾</text>
    </g>
    <!-- the fitting rooms -->
    <g>
      <rect x="520" y="120" width="84" height="230" rx="6" fill="#5d3a4a" stroke="#3f2532" stroke-width="3"/>
      <rect x="528" y="132" width="32" height="206" rx="3" fill="#e9d7de"/>
      <rect x="564" y="132" width="32" height="206" rx="3" fill="#e9d7de"/>
      <path d="M532 136 q6 100 0 198 M544 136 q-6 100 0 198 M556 136 q6 100 0 198" stroke="#d8b8c4" stroke-width="2" fill="none"/>
      <path d="M568 136 q6 100 0 198 M580 136 q-6 100 0 198 M592 136 q6 100 0 198" stroke="#d8b8c4" stroke-width="2" fill="none"/>
      <circle cx="556" cy="240" r="2.5" fill="#8a6a48"/><circle cx="568" cy="240" r="2.5" fill="#8a6a48"/>
      <text x="562" y="368" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="#b04a80">FITTING ROOMS</text>
      <text x="562" y="380" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9a6a80">see how it moves 👗</text>
    </g>
    <!-- the new-stock crate -->
    <g>
      <rect x="648" y="404" width="84" height="66" rx="4" fill="#8a6a48" stroke="#5d452c" stroke-width="3"/>
      <path d="M648 426 h84 M648 448 h84" stroke="#5d452c" stroke-width="2"/>
      <text x="690" y="398" text-anchor="middle" font-size="12">📦</text>
      <text x="690" y="490" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="#e8c872">NEW STOCK WEEKLY</text>
      <text x="690" y="502" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">online 24/7 · free shipping $200+</text>
    </g>
    <!-- the boutique pennants -->
    <path d="M200 84 Q390 108 580 84" stroke="#d8b8c4" stroke-width="2.5" fill="none"/>
    ${Array.from({ length: 9 }, (_, i) => {
      const t = i / 8, px = 200 + t * 380, py = 84 + Math.sin(Math.PI * t) * 18;
      const cols = ["#e05780", "#e8c872", "#b04a80", "#7a5ea8", "#5e9aa8"];
      return `<path d="M${px} ${py} l8 0 l-4 13 Z" fill="${cols[i % 5]}"/>`;
    }).join("")}
    <text x="390" y="560" text-anchor="middle" font-family="Arial" font-size="7" fill="${night ? "#c9a8b8" : "#7a5236"}">🛍️ female-owned · curated by Lee · “the baby sister of @deniseboutique”</text>`;
  }

  function leeAndMeHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto Willis Way"),
      { x: 190, emoji: "👖", label: "Browse the denim wall", fn: () => {
          if (!st.done.leeandmeDenim) { st.done.leeandmeDenim = true; GameAPI.save(); addCoins(2); sfx.buy(); } 
          toast("👖 The denim wall: jeans &amp; trousers in every wash — the everyday staple that anchors the whole collection. Flip through the folds, find your rise, and check the racks for what it pairs with. +2 🪙");
        } },
      { x: 320, emoji: "👗", label: "Flip through the racks", fn: () => {
          toast("👗 Tops, sweaters, dresses, outerwear, shoes &amp; bags — a curated collection from <b>50+ brands</b>: <b>Free People</b>, <b>Gentle Fawn</b>, <b>Dolce Vita</b>, <b>Pixie Mood</b> and <b>Z Supply</b>, with new stock arriving almost weekly.");
        } },
      { x: 450, emoji: "💎", label: "Try some Pilgrim jewellery", fn: () => {
          if (!st.done.leeandmeJewellery) { st.done.leeandmeJewellery = true; GameAPI.save(); addCoins(1); sfx.buy(); } 
          toast("💎 <b>Pilgrim jewellery</b> at the counter — delicate gold-tone chains, stacking rings and the little statement earrings everyone in uptown is wearing. And right here: the checkout, where Lee wraps every bag by hand. +1 🪙");
        } },
      { x: 560, emoji: "👗", label: "Peek in the fitting room", fn: () => {
          toast("👗 Two fitting rooms with soft curtains and a full-length mirror — the real test of any piece: how it moves when you do. “Buy it if it makes you happy; leave it if it doesn't.”");
        } },
      { x: 690, emoji: "📦", label: "Check the new-stock crate", fn: () => {
          toast("📦 Fresh drops almost every week — that's the Lee &amp; Me rhythm: new stock lands, the regulars come browsing, and the online shop at leeandme.ca keeps selling 24/7 (free shipping on $200+). Waterloo is the third location after Burlington &amp; Hamilton.");
        } },
    ];
  }

  function sperlingFig(poseId, w) {
    return `<svg viewBox="96 44 228 536" style="width:${w || 150}px;height:auto" role="img" aria-label="Dr. Erin Sperling — long dark hair, charcoal coat, lavender floral scarf">${buildCharacter(SPERLING, poseId)}</svg>`;
  }

  function laurSperlingOffice() {
    const st = GameAPI.state;
    showModal(`<div class="result"><div style="text-align:center">${sperlingFig("stand", 150)}</div>
      <h2>Dr. Sperling's Office</h2>
      <p class="mini-sub">Up on the third floor of the Science Building — the door is open to the curious. <b>Dr. Erin Sperling (she/her), PhD, OCT</b> teaches future teachers how young people learn science: <b>citizen science, science &amp; technology methods, nature-based and place-based learning</b>, and environmental sustainability education. She has classroomed in Ontario, England and Tanzania, and her 2025 paper <i>"Skating on Thinning Ice"</i> turned backyard skating into citizen science for climate awareness.</p>
      <p class="tiny">The office: a whiteboard covered in citizen-science maps, towers of science-education books, a gold-and-black Laurier pennant, and a window that faces the laurels. Office hours: by appointment — the kettle is always on. 🫖</p>
      <button class="big-btn" id="laur-knock">✊ Knock and pop in</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Back</button></div>`);
    $("#laur-knock").addEventListener("click", () => {
      const first = !st.done.laurSperling;
      closeModal();
      showModal(`<div class="result"><div style="text-align:center">${sperlingFig("highfive", 150)}</div>
        <h2>${first ? "The door opens!" : "Back at the office door"}</h2>
        <p class="mini-sub">${first
          ? `Dr. Erin Sperling looks up from her citizen-science maps and beams: <b>"Oh, a visitor! Come in — every backyard is a laboratory!"</b>`
          : `Dr. Sperling waves from her desk, the kettle still on: <b>"Citizen science never sleeps — back again?"</b>`}</p>
        <button class="big-btn" id="sperling-highfive">✋ ${first ? "High-five!" : "Say hello"}</button>
        <div style="height:8px"></div>
        <button class="big-btn" id="rok">Back to the office</button></div>`);
      $("#sperling-highfive").addEventListener("click", () => {
        if (first && !st.done.laurSperling) {
          markDone("laurSperling");
          addCoins(2);
          sfx.coin();
          toast("🧪 Dr. Sperling high-fives you at the door: \"Every backyard is a laboratory!\" +2 🪙");
        } else {
          toast("🧪 Dr. Sperling waves from her desk — citizen science never sleeps.");
        }
        closeModal();
      });
      $("#rok").addEventListener("click", () => { closeModal(); laurSperlingOffice(); });
    });
    $("#rok").addEventListener("click", () => { closeModal(); openLaurier(); });
  }

  function openBookstore() {
    showModal(`<div class="result"><div class="big-emoji">📚✨</div>
      <h2>Chapter &amp; Verse Books</h2>
      <p class="mini-sub">A used &amp; new bookshop on Public Square — tall shelves, a reading nook, and one resident cat with strong opinions about every genre. Uptown's real book row backs it up: <b>Words Worth Books</b> on King St S since 1984, <b>Carry-On Comics & Books</b> since 1980, and <b>Old Goat Books</b> on William St E.</p>
      <button class="big-btn" id="in-books">🚪 Step inside the shop</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just window-shopping</button></div>`);
    $("#in-books").addEventListener("click", () => enterInterior("books"));
    $("#rok").addEventListener("click", closeModal);
  }

  function bookstoreSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const cols = ["#e5533d", "#4361ee", "#06d6a0", "#ffd166", "#9a68e0", "#ef476f", "#4cc9f0", "#e8a13c"];
    const shelf = (sx) => {
      let s = `<rect x="${sx}" y="140" width="190" height="310" rx="6" fill="#7a5c48" stroke="#5d4433" stroke-width="4"/>`;
      for (let row = 0; row < 4; row++) {
        const by = 208 + row * 72;
        s += `<rect x="${sx + 8}" y="${by}" width="174" height="8" rx="3" fill="#5d4433"/>`;
        for (let i = 0; i < 9; i++) {
          const bh = 40 + ((i * 7 + row * 5) % 14);
          s += `<rect x="${sx + 14 + i * 18}" y="${by - bh}" width="13" height="${bh}" rx="2" fill="${cols[(i + row * 3) % cols.length]}"/>`;
        }
      }
      return s;
    };
    return `
    <rect width="780" height="470" fill="${night ? "#3a3550" : "#f5ead9"}"/>
    <rect y="470" width="780" height="170" fill="#a9825e"/>
    <path d="M0 530 h780 M0 590 h780" stroke="#8a6a48" stroke-width="3" opacity=".7"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.12)"/>
    <text x="390" y="58" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="30" fill="${night ? "#f2e2c4" : "#5d4433"}">📚 CHAPTER &amp; VERSE</text>
    <text x="390" y="84" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="${night ? "#c9b896" : "#8a6a48"}">USED &amp; NEW · PUBLIC SQUARE · CAT RESIDENT</text>
    ${shelf(50)}${shelf(270)}
    <rect x="500" y="130" width="130" height="180" rx="8" fill="${night ? "#2b3a67" : "#cfe8f7"}" stroke="#7a5c48" stroke-width="6"/>
    <path d="M565 130 v180 M500 220 h130" stroke="#7a5c48" stroke-width="4"/>
    ${ifWeatherBits(506, 136, 118, 168)}
    <g transform="translate(668 470) rotate(6)">
      <rect x="-4" y="-330" width="8" height="330" fill="#8a6a48"/>
      ${[0, 1, 2, 3].map((r) => `<rect x="-26" y="${-300 + r * 74}" width="52" height="6" rx="3" fill="#5d4433"/>`).join("")}
    </g>
    <g transform="translate(556 560)">
      <rect x="-52" y="-64" width="104" height="64" rx="14" fill="#b04a80"/>
      <rect x="-60" y="-88" width="24" height="60" rx="10" fill="#9a3d70"/>
      <rect x="36" y="-88" width="24" height="60" rx="10" fill="#9a3d70"/>
      <ellipse cx="0" cy="-70" rx="30" ry="12" fill="#f2e2c4"/>
      <g transform="translate(-4 -80)">
        <ellipse cx="0" cy="0" rx="16" ry="10" fill="#5a5e7a"/>
        <circle cx="14" cy="-8" r="8" fill="#5a5e7a"/>
        <path d="M9 -13 l2 -7 l5 5 Z M17 -14 l4 -6 l3 7 Z" fill="#5a5e7a"/>
        <path d="M-16 0 q-10 -4 -8 -14" stroke="#5a5e7a" stroke-width="4" fill="none"/>
        <circle cx="17" cy="-9" r="1.4" fill="#fff"/>
      </g>
    </g>
    <g transform="translate(200 596)">
      <rect x="-24" y="-10" width="48" height="10" rx="2" fill="#4361ee"/>
      <rect x="-20" y="-20" width="40" height="10" rx="2" fill="#e5533d"/>
      <rect x="-22" y="-30" width="44" height="10" rx="2" fill="#06d6a0"/>
    </g>
    <ellipse cx="390" cy="600" rx="120" ry="18" fill="#c96a4b" opacity=".5"/>
    <!-- round 65: new-arrivals table + corner plant + reading lamp -->
    <rect x="508" y="418" width="112" height="10" rx="4" fill="#8a6a48"/><rect x="514" y="428" width="8" height="42" fill="#6b4f33"/><rect x="606" y="428" width="8" height="42" fill="#6b4f33"/>
    <rect x="520" y="404" width="24" height="14" rx="2" fill="#4361ee"/><rect x="522" y="394" width="20" height="10" rx="2" fill="#e5533d"/><rect x="548" y="400" width="28" height="18" rx="2" fill="#06d6a0"/><rect x="582" y="406" width="22" height="12" rx="2" fill="#ffd166"/>
    <rect x="530" y="368" width="70" height="22" rx="4" fill="#fffdf5" stroke="#8a6a48" stroke-width="2"/><text x="565" y="383" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#5d4433">NEW ARRIVALS</text>
    <path d="M452 470 q-8 -34 6 -56 q4 26 10 34 q-4 -34 14 -46 q6 30 2 50 q6 -20 18 -24 q-2 26 -12 42 Z" fill="#5fae54"/><rect x="448" y="466" width="40" height="26" rx="5" fill="#b04a80"/>
    <rect x="636" y="300" width="5" height="170" fill="#5d4433"/><path d="M622 300 L656 300 L648 282 L630 282 Z" fill="#e8a13c"/><circle cx="638" cy="306" r="13" fill="#ffe9a0" opacity=".25"/>`;
  }

  function bookstoreHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto Public Square"),
      { x: 260, emoji: "📖", label: "Flip through a picture book", fn: () => {
          const l = [
            "📖 A picture book about a heron on Herbertville Creek. You read three pages to nobody in particular. Ten out of ten.",
            "📖 A cookbook of Waterloo County recipes. The sticky bun page has flour thumbprints — reviews from the past.",
            "📖 An atlas with Waterloo spelled wrong on one page. The shop keeps it framed as a mascot.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(500, 0.06);
        } },
      { x: 430, emoji: "⭐", label: "Ask for a staff pick", fn: () => {
          if (!st.done.bookPick) {
            st.done.bookPick = true; GameAPI.save();
            addCoins(2);
            toast("⭐ The staff pick: a worn adventure novel with a pressed maple leaf on page 42. 'It chose you,' says the cashier. +2 🪙 — first-time-browser discount.");
          } else {
            const l = ["⭐ Staff pick board: one book a week, zero regrets.", "⭐ 'Bring us whatever you finished and loved,' the shop says. The shelf remembers.", "⭐ The staff pick is a book about a dog. It's always a book about a dog."];
            toast(l[gardenI % l.length]); gardenI++;
          }
        } },
      { x: 580, emoji: "🐈", label: "Say hi to the shop cat", fn: () => {
          if (!st.done.bookCat) {
            st.done.bookCat = true; GameAPI.save();
            addCoins(1);
            toast("🐈 The shop cat blinks slowly, stands, stretches, and sits directly on your book. +1 🪙 — 'that's the cover fee,' the shop grins.");
          } else {
            const l = ["🐈 The shop cat supervises the browsing. Rigorously.", "🐈 The cat has opinionated takes on every genre. Mystery, yes. Poetry, no.", "🐈 The cat purrs at page corners. It's checking for dogs."];
            toast(l[gardenI % l.length]); gardenI++;
          }
          beep(392, 0.08, "sine"); beep(330, 0.1, "sine", 0.05, 0.1);
        } },
    ];
  }

  /* ---------------- Waterloo Public Library — 35 Albert St (round 92) ---------------- */
  const WPL_BOOKS = [
    "a mystery that starts at the ION station",
    "a cookbook of Waterloo Region family recipes",
    "a graphic novel about a raccoon mayor",
    "a biography of Abraham Erb, mill-builder and founder",
    "a poetry chapbook about the Grand River",
    "a dragon story with a dog on the cover",
    "a cold-climate balcony gardening guide",
    "a history of the old Waterloo Square Mall",
    "a spy thriller set in a public library",
    "a picture book about a heron on Herbertville Creek",
  ];
  const WPL_AV = [
    "a live jazz album recorded downtown",
    "the newest graphic novel on DVD",
    "a vinyl reissue of a Canadian classic",
    "a kids' sing-along CD",
    "a documentary about the ION line",
    "an audiobook on CD of an Uptown mystery",
  ];

  function wplDue() {
    return new Date(Date.now() + 21 * 86400000).toLocaleDateString(undefined, { month: "short", day: "numeric" });
  }

  function wplCardCeremony() {
    const st = GameAPI.state;
    st.done.wplCard = true; GameAPI.save();
    sfx.trophy();
    showModal(`<div class="result"><div class="big-emoji">🪪✨</div>
      <h2>You're a library card holder!</h2>
      <p>Your card is <b>FREE</b> for Waterloo Region residents — and cards from Kitchener, Cambridge, Guelph, Hamilton and Brant borrow here too.</p>
      <p>You can take out <b>up to 150 items</b> — books to ice skates — and the library is <b>permanently fine-free</b>.</p>
      <button class="big-btn" id="wpl-go">🚪 Now step inside</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Maybe later</button></div>`);
    $("#wpl-go").addEventListener("click", () => enterInterior("library"));
    $("#rok").addEventListener("click", closeModal);
  }

  function wplBagModal() {
    const st = GameAPI.state;
    const bag = st.wplBag || [];
    const rows = bag.length
      ? bag.map((b) => `<p>📖 <b>${b.t}</b> — due <b>${b.due}</b> (3-week loan)</p>`).join("")
      : `<p class="mini-sub">Nothing out yet — the stacks, the CD wall and the children's corner are all waiting.</p>`;
    showModal(`<div class="result"><h2>🎒 Your borrowing bag</h2>
      <p class="mini-sub">${bag.length} of up to 150 items out · fine-free · renew at any desk or online</p>
      ${rows}
      <p class="tiny">Books 3 weeks (renewable) · CDs/DVDs/vinyl 3 weeks · FastReads 7 days · Cool Things not renewable.</p>
      <button class="big-btn" id="rok">Back to the lobby</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function wplHoursModal() {
    showModal(`<div class="result"><h2>🕘 Waterloo Public Library — main branch</h2>
      <p class="mini-sub">35 Albert St, Waterloo · 519-886-1310</p>
      <p>🕘 <b>Mon–Thu</b> 9:30 am – 9 pm · <b>Fri &amp; Sat</b> 9:30 am – 5:30 pm · <b>Sun</b> 1 – 4 pm</p>
      <p>🪪 Cards <b>free</b> for Waterloo Region residents — reciprocal borrowing with Kitchener, Cambridge, Guelph, Hamilton &amp; Brant. Non-residents: $20 / 6 months or $35 / year.</p>
      <p>📚 Up to <b>150 items</b> at a time · permanently <b>fine-free</b> · books &amp; AV 3 weeks · FastReads 7 days.</p>
      <p>♿ Wheelchair accessible · free Wi-Fi · paid parking nearby · free public computers · VHS-to-digital converter &amp; photo scanner on site.</p>
      <button class="big-btn" id="rok">See you at the library!</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function openLibrary() {
    const st = GameAPI.state;
    const bagN = (st.wplBag || []).length;
    showModal(`<div class="result"><div class="big-emoji">📚🏛️</div>
      <h2>Waterloo Public Library — 35 Albert St</h2>
      <p class="mini-sub">Uptown's main library, right here on Albert Street between number 85 and the Carnegie. Cards are <b>free</b> for Waterloo Region residents, you can borrow <b>up to 150 items</b> — books to ice skates — and fines are <b>gone for good</b>. Open Mon–Thu 9:30–9, Fri &amp; Sat 9:30–5:30, Sun 1–4.</p>
      ${mysteryClueLeft("library") ? '<button class="big-btn" id="my-lib">🔍 Ask about the missing scrapbook page</button><div style="height:8px"></div>' : ""}
      ${mysteryActive() && st.mystery.clues.length >= 4 ? '<button class="big-btn" id="my-theory">✍️ Tell the librarian what you think happened</button><div style="height:8px"></div>' : ""}
      <button class="big-btn" id="wpl-card">${st.done.wplCard ? `🎒 Your borrowing bag (${bagN})` : "🪪 Get your FREE library card"}</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="wpl-sale">🏷️ Book sale table — 1 🪙 a book</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="wpl-in">🚪 Step inside the library</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="wpl-hours">🕘 Hours, phone &amp; fine print</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just window-shopping</button></div>`);
    /* prompt 11: the librarian checks the shelves — and listens to theories */
    const myLib = $("#my-lib");
    if (myLib) myLib.addEventListener("click", () => { giveClue("library"); openLibrary(); });
    const myTheory = $("#my-theory");
    if (myTheory) myTheory.addEventListener("click", openMysteryEndings);
    $("#wpl-card").addEventListener("click", () => { GameAPI.state.done.wplCard ? wplBagModal() : wplCardCeremony(); });
    $("#wpl-sale").addEventListener("click", () => {
      if (GameAPI.state.coins >= 1) {
        spend(1); markDone("wplSale"); sfx.buy();
        toast("🏷️ One good book for 1 🪙 — every book-sale dollar funds library programs. The sale shelf restocks weekly.");
      } else {
        toast("🏷️ The book sale takes coins: 1 🪙 buys a good book and the proceeds fund every program. Come back with coin!");
      }
    });
    $("#wpl-in").addEventListener("click", () => enterInterior("library"));
    $("#wpl-hours").addEventListener("click", wplHoursModal);
    $("#rok").addEventListener("click", closeModal);
  }

  function librarySvg() {
    const st = GameAPI.state;
    const night = st.night;
    const wall = night ? "#3b4150" : "#f0efe6";
    const wallDk = night ? "#333947" : "#e3e1d3";
    const floorC = night ? "#4b4752" : "#ddd6c8";
    const wood = night ? "#5a4a3a" : "#8a6a48";
    const woodDk = night ? "#463a2e" : "#6b4f33";
    const spine = ["#e5533d", "#4361ee", "#06d6a0", "#ffd166", "#9a68e0", "#ef476f", "#4cc9f0", "#e8a13c"];
    const shelf = (sx, w, label) => {
      let s = `<rect x="${sx}" y="252" width="${w}" height="308" rx="5" fill="${wood}" stroke="${woodDk}" stroke-width="3.5"/>`;
      for (let row = 0; row < 4; row++) {
        const by = 322 + row * 60;
        s += `<rect x="${sx + 6}" y="${by}" width="${w - 12}" height="6" rx="3" fill="${woodDk}"/>`;
        for (let i = 0; i < Math.floor((w - 16) / 13); i++) {
          const bh = 34 + ((i * 5 + row * 7) % 12);
          s += `<rect x="${sx + 10 + i * 13}" y="${by - bh}" width="10" height="${bh}" rx="1.5" fill="${spine[(i + row * 3) % spine.length]}"/>`;
        }
      }
      s += `<rect x="${sx - 4}" y="228" width="${w + 8}" height="18" rx="4" fill="#1f6f54"/><text x="${sx + w / 2}" y="241" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7.5" fill="#fff">${label}</text>`;
      return s;
    };
    return `
    <rect width="780" height="470" fill="${wall}"/>
    <rect y="396" width="780" height="74" fill="${wallDk}"/>
    <rect y="470" width="780" height="170" fill="${floorC}"/>
    <path d="M0 520 h780 M0 570 h780 M130 470 v170 M260 470 v170 M390 470 v170 M520 470 v170 M650 470 v170" stroke="rgba(90,80,60,.16)" stroke-width="2.5"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.12)"/>
    <text x="390" y="52" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="27" fill="${night ? "#f2e2c4" : "#2e4a3c"}">📚 WATERLOO PUBLIC LIBRARY</text>
    <text x="390" y="78" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="${night ? "#c9b896" : "#5d7266"}">35 ALBERT ST · MAIN LIBRARY · FREE WI-FI · FINE-FREE</text>
    <!-- entrance: glass doors onto Albert St + hours poster -->
    <rect x="46" y="148" width="76" height="412" rx="5" fill="#1f6f54"/>
    <rect x="53" y="156" width="62" height="240" rx="3" fill="#cfe8f7"/>
    <path d="M84 156 V396" stroke="#1f6f54" stroke-width="3"/>
    ${ifWeatherBits(55, 160, 58, 232)}
    <rect x="53" y="402" width="62" height="152" rx="3" fill="#2a8a68"/>
    <rect x="59" y="330" width="7" height="44" rx="3.5" fill="#ffd166"/>
    <rect x="102" y="330" width="7" height="44" rx="3.5" fill="#ffd166"/>
    <text x="84" y="136" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#1f6f54">35 ALBERT ST</text>
    <g>
      <rect x="130" y="160" width="46" height="112" rx="4" fill="#fffdf5" stroke="#c9c2b2" stroke-width="2"/>
      <text x="153" y="176" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#2e4a3c">HOURS</text>
      <text x="153" y="192" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#4a4a58">Mon–Thu 9:30–9</text>
      <text x="153" y="204" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#4a4a58">Fri·Sat 9:30–5:30</text>
      <text x="153" y="216" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#4a4a58">Sun 1–4</text>
      <text x="153" y="232" text-anchor="middle" font-family="Arial" font-size="5.5" fill="#8a8a96">519-886-1310</text>
      <text x="153" y="244" text-anchor="middle" font-size="10">♿</text>
    </g>
    <!-- the public pay phone in the entryway -->
    <g>
      <rect x="182" y="180" width="30" height="56" rx="5" fill="#5a6273" stroke="#454c59" stroke-width="2"/>
      <rect x="187" y="188" width="20" height="14" rx="2" fill="#2b303b"/>
      <path d="M186 210 h22 M186 216 h22 M186 222 h14" stroke="#9aa3b2" stroke-width="2"/>
      <path d="M197 236 q-6 10 0 16 q6 6 0 14" stroke="#454c59" stroke-width="2.5" fill="none"/>
      <rect x="192" y="266" width="10" height="14" rx="3" fill="#5a6273"/>
      <text x="197" y="172" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#5a6273">PAY PHONE</text>
    </g>
    <!-- BLOOM: ceramic-flowers art installation -->
    <g>
      <rect x="178" y="300" width="42" height="84" rx="5" fill="${night ? "#2f3644" : "#fffdf5"}" stroke="#c96a4b" stroke-width="3"/>
      ${[0, 1, 2, 3, 4].map((i) => `<path d="M${186 + i * 7} 372 V${338 - (i % 3) * 8}" stroke="#5fae54" stroke-width="2"/><circle cx="${186 + i * 7}" cy="${334 - (i % 3) * 8}" r="5" fill="${spine[i]}"/><circle cx="${186 + i * 7}" cy="${334 - (i % 3) * 8}" r="1.8" fill="#ffd166"/>`).join("")}
      <text x="199" y="396" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#c96a4b">BLOOM</text>
    </g>
    <!-- library card desk -->
    <g>
      <rect x="232" y="168" width="106" height="46" rx="6" fill="#1f6f54"/>
      <text x="285" y="187" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#fff">FREE LIBRARY CARDS</text>
      <text x="285" y="203" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#ffd166">UP TO 150 ITEMS · FINE-FREE</text>
      <g><!-- librarian -->
        <circle cx="262" cy="392" r="13" fill="#e8b88a"/>
        <path d="M249 388 q13 -12 26 0 l-3 -8 q-10 -6 -20 0 Z" fill="#4a3320"/>
        <path d="M248 430 q14 -26 28 0 Z" fill="#1f6f54"/>
        <circle cx="257" cy="392" r="1.6" fill="#2b2d42"/><circle cx="267" cy="392" r="1.6" fill="#2b2d42"/>
        <path d="M257 400 q5 4 10 0" stroke="#2b2d42" stroke-width="1.6" fill="none"/>
      </g>
      <rect x="228" y="430" width="114" height="14" rx="4" fill="${night ? "#6b5642" : "#a9825e"}"/>
      <rect x="232" y="444" width="106" height="88" fill="${wood}" stroke="${woodDk}" stroke-width="3"/>
      <rect x="244" y="414" width="26" height="16" rx="2" fill="#fff" stroke="#c9c2b2" stroke-width="1.5"/>
      <text x="257" y="425" text-anchor="middle" font-size="8">🪪</text>
      <rect x="286" y="416" width="30" height="14" rx="2" fill="#e5533d"/><rect x="288" y="410" width="26" height="8" rx="2" fill="#ffd166"/>
      <!-- Cool Things cubbies in front of the desk -->
      <g>
        <rect x="238" y="534" width="24" height="24" rx="4" fill="#e8a13c"/><text x="250" y="551" text-anchor="middle" font-size="11">🏀</text>
        <rect x="266" y="534" width="24" height="24" rx="4" fill="#4cc9f0"/><text x="278" y="551" text-anchor="middle" font-size="11">🛼</text>
        <rect x="294" y="534" width="24" height="24" rx="4" fill="#06d6a0"/><text x="306" y="551" text-anchor="middle" font-size="11">🎫</text>
        <text x="285" y="530" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#5d7266">COOL THINGS TO BORROW</text>
      </g>
    </g>
    ${shelf(352, 62, "FICTION")}
    ${shelf(424, 62, "GRAPHIC NOVELS")}
    <g><!-- FastReads tag on the second stack -->
      <rect x="430" y="540" width="50" height="16" rx="3" fill="#e5533d"/>
      <text x="455" y="551" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#fff">FASTREADS · 7 DAYS</text>
    </g>
    <!-- CD / DVD / vinyl wall -->
    <g>
      <rect x="496" y="168" width="88" height="22" rx="5" fill="#1f6f54"/>
      <text x="540" y="183" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#fff">CDs · DVDs · VINYL</text>
      ${[0, 1, 2].map((row) => {
        let s = `<rect x="498" y="${200 + row * 40}" width="84" height="30" rx="3" fill="${night ? "#2f3644" : "#fffdf5"}" stroke="#c9c2b2" stroke-width="2"/>`;
        for (let i = 0; i < 7; i++) s += `<rect x="${503 + i * 11}" y="${204 + row * 40}" width="8" height="22" rx="1.5" fill="${spine[(i + row * 2) % spine.length]}" opacity=".9"/>`;
        return s;
      }).join("")}
      <text x="540" y="336" text-anchor="middle" font-family="Arial" font-size="6.5" fill="${night ? "#c9b896" : "#5d7266"}">DAISY BOOKS &amp; READERS TOO · 3-WEEK LOANS</text>
      <g><!-- vinyl crate -->
        <rect x="506" y="486" width="68" height="74" rx="5" fill="${wood}" stroke="${woodDk}" stroke-width="3"/>
        ${[0, 1, 2, 3, 4].map((i) => `<circle cx="${518 + i * 11}" cy="492" r="13" fill="${i % 2 ? "#2b2d42" : "#4361ee"}" stroke="#111" stroke-width="1.5"/><circle cx="${518 + i * 11}" cy="492" r="3.4" fill="#ffd166"/>`).join("")}
        <text x="540" y="536" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#fff">VINYL</text>
      </g>
    </g>
    <!-- children's corner -->
    <g>
      ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${588 + i * 16} 150 l8 12 l-16 0 Z" fill="${spine[i]}"/>`).join("")}
      <path d="M584 150 h100" stroke="#c9c2b2" stroke-width="2"/>
      <rect x="592" y="170" width="84" height="20" rx="4" fill="#e8a13c"/>
      <text x="634" y="184" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#4a3320">CHILDREN'S</text>
      <text x="634" y="202" text-anchor="middle" font-family="Arial" font-size="6" fill="${night ? "#c9b896" : "#8a7a5a"}">KIDS' BOOKS IN MANY LANGUAGES</text>
      <rect x="590" y="430" width="72" height="130" rx="5" fill="${night ? "#6b5642" : "#c9a86a"}" stroke="${woodDk}" stroke-width="3"/>
      ${[0, 1].map((row) => [0, 1, 2].map((i) => `<rect x="${598 + i * 22}" y="${444 + row * 56}" width="18" height="24" rx="2" fill="${spine[(i + row * 3 + 2) % spine.length]}"/><text x="${607 + i * 22}" y="${460 + row * 56}" text-anchor="middle" font-size="9">${["🦊", "🚀", "🐶", "🌲", "🐝", "🚂"][(i + row * 3) % 6]}</text>`).join("")).join("")}
      <ellipse cx="632" cy="576" rx="46" ry="11" fill="#e8a13c" opacity=".45"/>
      <rect x="600" y="548" width="14" height="14" rx="2" fill="#e5533d"/><text x="607" y="559" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#fff">A</text>
      <rect x="616" y="548" width="14" height="14" rx="2" fill="#4361ee"/><text x="623" y="559" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#fff">B</text>
      <rect x="632" y="548" width="14" height="14" rx="2" fill="#06d6a0"/><text x="639" y="559" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#fff">C</text>
    </g>
    <!-- Ellis W. Little Local History Room -->
    <g>
      <rect x="676" y="168" width="96" height="20" rx="4" fill="#7a5c3a" stroke="#5d4433" stroke-width="1.5"/>
      <text x="724" y="181.5" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="6.5" fill="#f2e2c4">ELLIS W. LITTLE HISTORY ROOM</text>
      <rect x="678" y="258" width="92" height="130" rx="5" fill="${wood}" stroke="${woodDk}" stroke-width="3"/>
      <rect x="684" y="264" width="80" height="84" fill="#cfe8f7" opacity=".55"/>
      <path d="M684 306 h80" stroke="${woodDk}" stroke-width="2.5"/>
      <circle cx="700" cy="286" r="9" fill="#e8dcc8" stroke="#8a6a48" stroke-width="2"/><path d="M695 286 h10 M700 281 v10" stroke="#8a6a48" stroke-width="1.2"/>
      <rect x="714" y="276" width="20" height="20" fill="#dce8d9" stroke="#8a6a48" stroke-width="2"/><path d="M714 286 l20 -8" stroke="#5fae54" stroke-width="1.6"/>
      <rect x="690" y="316" width="12" height="26" fill="#e5533d"/><rect x="704" y="316" width="12" height="26" fill="#4361ee"/><rect x="718" y="316" width="12" height="26" fill="#5fae54"/><rect x="732" y="316" width="12" height="26" fill="#ffd166"/>
      <text x="724" y="362" text-anchor="middle" font-family="Arial" font-size="6" fill="#f2e2c4">MAPS · CITY DIRECTORIES · PHOTOS</text>
      <!-- reading table beneath -->
      <rect x="686" y="470" width="76" height="10" rx="3" fill="${night ? "#6b5642" : "#a9825e"}"/>
      <rect x="692" y="480" width="7" height="56" fill="${woodDk}"/><rect x="749" y="480" width="7" height="56" fill="${woodDk}"/>
      <path d="M706 466 l10 -8 l10 8 l10 -8 l10 8" stroke="#fffdf5" stroke-width="3" fill="none"/>
    </g>
    <!-- free public computers + lend-a-cable + light therapy lamp -->
    <g>
      <rect x="742" y="300" width="34" height="60" rx="4" fill="${night ? "#2f3644" : "#fffdf5"}" stroke="#c9c2b2" stroke-width="2"/>
      ${[0, 1, 2].map((i) => `<path d="M${749 + i * 10} 310 q-4 12 2 20" stroke="${["#4361ee", "#06d6a0", "#e5533d"][i]}" stroke-width="2.5" fill="none"/><rect x="${747 + i * 10}" y="330" width="6" height="7" rx="1.5" fill="${["#4361ee", "#06d6a0", "#e5533d"][i]}"/>`).join("")}
      <text x="759" y="352" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#5d7266">LEND-A-CABLE</text>
      <rect x="738" y="440" width="42" height="10" rx="3" fill="${night ? "#6b5642" : "#a9825e"}"/>
      <rect x="742" y="450" width="6" height="86" fill="${woodDk}"/><rect x="770" y="450" width="6" height="86" fill="${woodDk}"/>
      <rect x="746" y="398" width="32" height="26" rx="3" fill="#2b303b"/><rect x="749" y="401" width="26" height="18" rx="2" fill="#4cc9f0" opacity=".8"/>
      <rect x="756" y="424" width="12" height="6" fill="#2b303b"/><rect x="748" y="430" width="28" height="5" rx="2" fill="#454c59"/>
      <g><!-- light therapy lamp -->
        <rect x="734" y="380" width="4" height="60" fill="#5a6273"/>
        <rect x="726" y="366" width="20" height="16" rx="4" fill="#fff3d6" stroke="#e8a13c" stroke-width="2"/>
        <circle cx="736" cy="374" r="14" fill="#ffe9a0" opacity=".28"/>
      </g>
    </g>
    <!-- study-room notice by the door side -->
    <g>
      <rect x="128" y="292" width="46" height="58" rx="4" fill="${night ? "#2f3644" : "#fffdf5"}" stroke="#1f6f54" stroke-width="2.5"/>
      <text x="151" y="308" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#1f6f54">STUDY ROOM</text>
      <text x="151" y="320" text-anchor="middle" font-family="Arial" font-size="5.5" fill="#4a4a58">books at the</text>
      <text x="151" y="330" text-anchor="middle" font-family="Arial" font-size="5.5" fill="#4a4a58">desk · up to 6</text>
      <text x="151" y="344" text-anchor="middle" font-size="9">📅</text>
    </g>`;
  }

  function libraryHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto Albert St"),
      { x: 152, emoji: "☎️", label: "Ring the lobby pay phone", fn: () => {
          beep(660, 0.07, "square"); beep(660, 0.07, "square", 0.16, 0.24);
          if (!st.done.wplPhone) {
            st.done.wplPhone = true; GameAPI.save();
            addCoins(1);
            toast("☎️ A real public pay phone in the Albert Street entryway — you let it ring twice out of respect, then hang up gently. +1 🪙");
          } else {
            toast("☎️ The pay phone rings twice for nobody. Some things are worth keeping.");
          }
        } },
      { x: 245, emoji: "🪪", label: st.done.wplCard ? "Show your library card" : "Get a FREE library card", fn: () => {
          st.done.wplCard ? wplBagModal() : wplCardCeremony();
        } },
      { x: 355, emoji: "📖", label: "Borrow a book — 3 weeks", fn: () => {
          if (!st.done.wplCard) {
            toast("📖 Shelves full of books — but first, a FREE library card at the desk! Loans run 3 weeks and renewals are easy.");
            beep(440, 0.06);
            return;
          }
          st.wplBag = st.wplBag || [];
          if (st.wplBag.length >= 10) {
            toast("🎒 Your bag is stuffed! Real WPL lends up to 150 items — books to ice skates — so consider this a compliment.");
            return;
          }
          const t = WPL_BOOKS[gardenI % WPL_BOOKS.length]; gardenI++;
          const due = wplDue();
          st.wplBag.push({ t, due });
          GameAPI.save();
          if (!st.done.wplBook) { st.done.wplBook = true; addCoins(2); }
          toast(`📖 Borrowed: ${t} — due ${due}, 3 weeks, renewable at any desk or online.`);
          beep(523, 0.07); beep(659, 0.09, "sine", 0.05, 0.1);
        } },
      { x: 470, emoji: "💿", label: "Borrow a CD, DVD or vinyl", fn: () => {
          if (!st.done.wplCard) {
            toast("💿 The AV wall lends CDs, DVDs, vinyl — even Daisy books &amp; readers for blind and low-vision patrons. A free card unlocks it all.");
            beep(440, 0.06);
            return;
          }
          st.wplBag = st.wplBag || [];
          if (st.wplBag.length >= 10) {
            toast("🎒 Ten items out already! (Up to 150 in real life — but one bag at a time keeps the stroll honest.)");
            return;
          }
          const t = WPL_AV[gardenI % WPL_AV.length]; gardenI++;
  