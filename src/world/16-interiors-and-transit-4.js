 the table."}`);
        }));
      $("#daldongnae-fullmenu").addEventListener("click", () => {
        showModal(`<div class="result"><div class="big-emoji">📜🥓</div>
          <h2>Daldongnae — the real BBQ menu</h2>
          <p class="mini-sub">51 King St N · every grill is table-side · every BBQ includes steamed egg, corn cheese, lettuce, five sides and soybean stew.</p>
          <div style="max-height:340px;overflow-y:auto;text-align:left">${Object.entries(DALDONGNAE_FULL_MENU).map(([sec, items]) => `<h3 style="margin:10px 0 4px;color:#7c2d2d">${sec}</h3>${items.map((it) => `<p style="margin:3px 0"><b>${it[0]}</b> <span style="color:#b07f4f">${it[1]}</span>${it[2] ? `<br><span style="font-size:12px;opacity:.8">${it[2]}</span>` : ""}</p>`).join("")}`).join("")}</div>
          <div style="height:10px"></div>
          <button class="big-btn" id="daldongnae-back">↩️ Back to the grill side</button>
          <div style="height:8px"></div>
          <button class="big-btn" id="rok">Thanks — see you at the table!</button></div>`);
        $("#daldongnae-back").addEventListener("click", () => showMain());
        $("#rok").addEventListener("click", closeModal);
      });
      $("#in-daldongnae").addEventListener("click", () => enterInterior("daldongnae"));
      $("#rok").addEventListener("click", closeModal);
    };
    showMain();
  }

  /* ----- inside: Daldongnae Korean BBQ — 51 King St N ----- */
  function daldongnaeInteriorSvg() {
    const st = GameAPI.state;
    let floorPat = "";
    for (let x = 0; x < 780; x += 90) floorPat += `<path d="M${x} 470 v170" stroke="#8a5a44" stroke-width="4" opacity=".4"/>`;
    floorPat += `<path d="M0 530 h780 M0 590 h780" stroke="#8a5a44" stroke-width="2.5" opacity=".3"/>`;
    return `
    <rect width="780" height="470" fill="#f6e7d7"/>
    <rect y="400" width="780" height="70" fill="#8a3a3a"/>
    <rect y="396" width="780" height="6" fill="#7c2d2d"/>
    <rect y="470" width="780" height="170" fill="#c89b6c"/>${floorPat}
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.15)"/>
    <text x="390" y="46" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="27" fill="#7c2d2d">🥓 DALDONGNAE</text>
    <text x="390" y="70" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="11" fill="#b07f4f">KOREAN BBQ · 51 KING ST N · UPTOWN WATERLOO</text>
    <text x="390" y="94" text-anchor="middle" font-size="14" fill="#7c2d2d">달동네</text>
    <g> <!-- exhaust hood over the grill -->
      <rect x="372" y="56" width="36" height="76" fill="#8a92a2"/>
      <path d="M330 192 L342 132 h96 l12 60 Z" fill="#9aa2b5" stroke="#6e7686" stroke-width="3"/>
      <path d="M348 176 h84" stroke="#6e7686" stroke-width="2.5" opacity=".6"/>
    </g>
    <g> <!-- menu board -->
      <rect x="60" y="130" width="200" height="180" rx="8" fill="#2b1d1a" stroke="#8a5a44" stroke-width="5"/>
      <text x="160" y="156" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="12" fill="#e8a13c">TODAY'S GRILL</text>
      <text x="74" y="180" font-family="Courier New" font-size="9.5" fill="#f5e9d8">Pork Belly ........ 20.99</text>
      <text x="74" y="197" font-family="Courier New" font-size="9.5" fill="#f5e9d8">Thin Sliced ........ 20.99</text>
      <text x="74" y="214" font-family="Courier New" font-size="9.5" fill="#f5e9d8">Short Rib (sig.) .. 30.99</text>
      <text x="74" y="231" font-family="Courier New" font-size="9.5" fill="#f5e9d8">Wagyu cuts ...... 55.99+</text>
      <text x="74" y="248" font-family="Courier New" font-size="9.5" fill="#f5e9d8">Chicken Thigh ..... 21.99</text>
      <text x="74" y="265" font-family="Courier New" font-size="9.5" fill="#f5e9d8">Vegan Set ......... 20.99</text>
      <text x="74" y="288" font-family="Arial" font-weight="bold" font-size="8.5" fill="#e8a13c">Min 2 servings · egg, corn, 5 sides & stew incl.</text>
    </g>
    <g> <!-- sikhye shelf -->
      <rect x="70" y="344" width="180" height="8" rx="3" fill="#8a5a44"/>
      <rect x="84" y="308" width="18" height="36" rx="4" fill="#f2ead8" stroke="#d9c4a4" stroke-width="2"/>
      <rect x="116" y="304" width="18" height="40" rx="4" fill="#b0703f" stroke="#8a5a2e" stroke-width="2"/>
      <rect x="148" y="308" width="18" height="36" rx="4" fill="#e8c25a" stroke="#c9a23c" stroke-width="2"/>
      <rect x="84" y="302" width="18" height="8" rx="2" fill="#7c2d2d"/>
      <rect x="116" y="298" width="18" height="8" rx="2" fill="#7c2d2d"/>
      <rect x="148" y="302" width="18" height="8" rx="2" fill="#7c2d2d"/>
      <text x="196" y="326" font-size="9" fill="#7c2d2d">sikhye · sujeonggwa</text>
    </g>
    <g> <!-- wall poster -->
      <rect x="560" y="130" width="160" height="104" rx="6" fill="#fff" stroke="#7c2d2d" stroke-width="4"/>
      <text x="640" y="166" text-anchor="middle" font-size="20" fill="#7c2d2d">달동네</text>
      <text x="640" y="190" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#b07f4f">KOREAN BBQ</text>
      <text x="640" y="210" text-anchor="middle" font-size="9" fill="#7c2d2d">51 KING ST N · GRILL AT YOUR TABLE</text>
    </g>
    <g> <!-- pendant lamps -->
      <circle cx="200" cy="66" r="30" fill="#ffd166" opacity=".16"/>
      <path d="M200 20 v22" stroke="#8a5a44" stroke-width="3"/>
      <path d="M184 42 h32 l-6 18 h-20 Z" fill="#e0576e"/>
      <circle cx="620" cy="66" r="30" fill="#ffd166" opacity=".16"/>
      <path d="M620 20 v22" stroke="#8a5a44" stroke-width="3"/>
      <path d="M604 42 h32 l-6 18 h-20 Z" fill="#e0576e"/>
    </g>
    <g> <!-- main BBQ table -->
      <ellipse cx="390" cy="560" rx="130" ry="12" fill="rgba(0,0,0,.13)"/>
      <rect x="374" y="480" width="32" height="72" fill="#6e4630"/>
      <ellipse cx="390" cy="554" rx="44" ry="10" fill="#55371f"/>
      <ellipse cx="390" cy="462" rx="118" ry="32" fill="#a06a48" stroke="#7a4a2e" stroke-width="3"/>
      <ellipse cx="390" cy="456" rx="104" ry="24" fill="#b07a54" opacity=".55"/>
      <circle cx="390" cy="452" r="46" fill="#2b1d1a" stroke="#55575e" stroke-width="4"/>
      <path d="M347 436 h86 M344 448 h92 M345 460 h90 M349 472 h82" stroke="#6e7686" stroke-width="2.5" opacity=".85"/>
      <g id="bbq-meat">${bbqGrillArt()}</g>
      <circle cx="320" cy="436" r="16" fill="#f5c542" stroke="#e8e2d0" stroke-width="3"/>
      <path d="M312 434 q8 -6 16 0 M314 442 q6 -4 12 0" stroke="#e8a13c" stroke-width="2" fill="none" opacity=".8"/>
      <circle cx="460" cy="436" r="16" fill="#f0a830" stroke="#e8e2d0" stroke-width="3"/>
      <circle cx="454" cy="432" r="2.2" fill="#f7d488"/><circle cx="462" cy="438" r="2.2" fill="#f7d488"/><circle cx="466" cy="430" r="2.2" fill="#f7d488"/><circle cx="456" cy="442" r="2.2" fill="#f7d488"/>
      <ellipse cx="296" cy="476" rx="26" ry="9" fill="#fff" stroke="#d9c4a4" stroke-width="2.5"/>
      <circle cx="286" cy="472" r="7" fill="#5fae54"/><circle cx="298" cy="469" r="7" fill="#6bbf60"/><circle cx="308" cy="474" r="6" fill="#5fae54"/>
      <ellipse cx="350" cy="486" rx="14" ry="6" fill="#fff" stroke="#d9c4a4" stroke-width="2"/>
      <ellipse cx="350" cy="484" rx="10" ry="4" fill="#fdf6ec"/>
      <ellipse cx="430" cy="486" rx="14" ry="6" fill="#fff" stroke="#d9c4a4" stroke-width="2"/>
      <ellipse cx="430" cy="484" rx="10" ry="4" fill="#fdf6ec"/>
      <path d="M364 484 l18 -6 M364 488 l18 -4" stroke="#8a5a44" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g> <!-- banchan side table -->
      <ellipse cx="620" cy="560" rx="118" ry="10" fill="rgba(0,0,0,.12)"/>
      <rect x="522" y="460" width="12" height="96" fill="#6e4630"/>
      <rect x="706" y="460" width="12" height="96" fill="#6e4630"/>
      <rect x="522" y="520" width="196" height="8" fill="#6e4630"/>
      <rect x="510" y="444" width="220" height="16" rx="6" fill="#a06a48" stroke="#7a4a2e" stroke-width="3"/>
      <circle cx="542" cy="450" r="12" fill="#5fae54" stroke="#fff" stroke-width="2.5"/>
      <circle cx="574" cy="450" r="12" fill="#e8a13c" stroke="#fff" stroke-width="2.5"/>
      <circle cx="606" cy="450" r="12" fill="#f2d0a4" stroke="#fff" stroke-width="2.5"/>
      <circle cx="638" cy="450" r="12" fill="#9aa2b5" stroke="#fff" stroke-width="2.5"/>
      <circle cx="670" cy="450" r="12" fill="#d64545" stroke="#fff" stroke-width="2.5"/>
      <ellipse cx="706" cy="446" rx="20" ry="9" fill="#3a3a45"/>
      <ellipse cx="706" cy="443" rx="14" ry="5" fill="#8a5a2e"/>
      <path d="M698 434 q3 -8 -2 -14 M712 434 q3 -8 -2 -14" stroke="#fff" stroke-width="2" fill="none" opacity=".55"/>
    </g>
    <g> <!-- stools -->
      <g><ellipse cx="240" cy="552" rx="18" ry="5" fill="rgba(0,0,0,.15)"/><rect x="236" y="522" width="8" height="30" fill="#6e4630"/><ellipse cx="240" cy="518" rx="20" ry="8" fill="#d64545" stroke="#a02c2c" stroke-width="2.5"/></g>
      <g><ellipse cx="470" cy="556" rx="18" ry="5" fill="rgba(0,0,0,.15)"/><rect x="466" y="526" width="8" height="30" fill="#6e4630"/><ellipse cx="470" cy="522" rx="20" ry="8" fill="#d64545" stroke="#a02c2c" stroke-width="2.5"/></g>
    </g>`;
  }

  function daldongnaeHotspots() {
    const st = GameAPI.state;
    const grillLabel = !bbqTable ? "Start the table BBQ — order meat"
      : bbqTable.stage === 1 ? "Flip the meat — tongs ready!"
      : "Make an ssam — wrap it in lettuce!";
    return [
      ifDoor("Step back onto King Street"),
      { x: 200, emoji: "🥬", label: "Lettuce & ssam wraps", fn: () => {
          toast("🥬 Butter lettuce, perilla and ssamjang piled high — the wrap station is the heart of Korean BBQ.");
          heartBurst(inside.px, IFEET - 120);
          beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
        } },
      { x: 300, emoji: "🍳", label: "Steamed egg (gyeran-jjim)", fn: () => {
          toast("🍳 The egg around the grill rim is puffed and jiggly — included with every BBQ, just like at the real place.");
          beep(440, 0.06, "triangle"); beep(554, 0.07, "triangle", 0.04, 0.07);
        } },
      { x: 390, emoji: "🔥", label: grillLabel, fn: () => {
          if (!bbqTable) { openDaldongnae(); return; }
          if (bbqTable.stage === 1) {
            playTiming({ emoji: "🥓", title: "Daldongnae Grill", verb: "Flip",
              howto: "The grill is SSSS-hot. Flip with the tongs right in the green zone — three flips and it's restaurant-perfect.",
              rounds: 3, per: 1, bonus: 3, speed: 2.1, flag: "bbq", resultEmoji: "🥓🔥",
              onDone: () => { if (bbqTable) bbqTable.stage = 2; refreshBBQ(); toast("🥓 Golden-brown and dripping with flavour — the whole table is starving. Time for an ssam!"); } });
          } else {
            bbqTable.ssams++;
            addCoins(2);
            st.bbqMeals = (st.bbqMeals || 0) + 1;
            GameAPI.save(); updateHUD();
            heartBurst(inside.px, IFEET - 120);
            sfx.buy();
            if (bbqTable.ssams >= 3) {
              toast("🥬 Ssam number three — lettuce, meat, corn cheese, one perfect bite. The grill gets scraped clean… order more to keep going!");
              bbqTable = null;
            } else {
              toast(`🥬 Ssam number ${bbqTable.ssams} — wrap, squeeze, one bite. +2 🪙. The table does the happy dance.`);
            }
            refreshBBQ();
          }
        } },
      { x: 480, emoji: "🌽", label: "Corn cheese", fn: () => {
          toast("🌽 Sweet corn + melted cheese, bubbling around the grill. People write poems about this.");
          beep(494, 0.06, "triangle"); beep(587, 0.07, "triangle", 0.04, 0.07);
        } },
      { x: 560, emoji: "🥗", label: "The banchan spread — five sides", fn: () => {
          if (!st.done.banchan) {
            st.done.banchan = true; GameAPI.save();
            addCoins(1);
            toast("🥗 Five banchan: kimchi, seasoned spinach, crunchy radish, silverfish & bean sprouts — all free, all refillable. +1 🪙");
          } else {
            toast("🥗 The banchan dishes refill themselves — that's the rule, and nobody argues with the rule.");
            sfx.hit();
          }
        } },
      { x: 650, emoji: "🍲", label: "Doenjang-jjigae soybean stew", fn: () => {
          toast("🍲 The soybean stew bubbles in its stone pot — deep, savoury, the warm landing after the grill.");
          beep(392, 0.07, "triangle"); beep(494, 0.08, "triangle", 0.04, 0.08);
        } },
      { x: 720, emoji: "🍖", label: "Order more meat", fn: () => openDaldongnae() },
    ];
  }

  /* ----- inside: Four All Ice Cream — Uptown Scoop Shop ----- */
  function fourallInteriorSvg() {
    const st = GameAPI.state;
    const scoop = (x, y, c, name) => `<g><circle cx="${x}" cy="${y}" r="21" fill="${c}" stroke="#fff" stroke-width="3"/><path d="M${x - 10} ${y - 5} q10 -11 20 0" stroke="rgba(255,255,255,.6)" stroke-width="3" fill="none"/><text x="${x}" y="${y + 34}" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7.5" fill="#7a4a5e">${name}</text></g>`;
    return `
    <rect width="780" height="470" fill="#fff0f3"/>
    <rect y="470" width="780" height="170" fill="#f9dce6"/>
    <path d="M0 530 h780 M0 590 h780" stroke="#fff" stroke-width="3" opacity=".6"/>
    <path d="M90 470 v170 M270 470 v170 M450 470 v170 M630 470 v170" stroke="#fff" stroke-width="3" opacity=".5"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.1)"/>
    <text x="390" y="46" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="27" fill="#e05780">🍦 FOUR ALL ICE CREAM</text>
    <text x="390" y="70" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10.5" fill="#2a9d8f">UPTOWN SCOOP SHOP · PINTS $12 · MINI CUPS · FILL YOUR BOX</text>
    <g> <!-- bunting -->
      <path d="M160 88 q230 20 470 0" stroke="#d9a4b8" stroke-width="2.5" fill="none"/>
      ${Array.from({ length: 7 }, (_, i) => `<path d="M${172 + i * 66} 92 l14 0 l-7 14 Z" fill="${["#e05780", "#2a9d8f", "#ffd166"][i % 3]}"/>`).join("")}
    </g>
    <g> <!-- flavour wall -->
      ${scoop(170, 150, "#fdf3d9", "Vanilla Bean")}
      ${scoop(310, 150, "#7b4a2d", "Chocolate Milk")}
      ${scoop(450, 150, "#cfc4b8", "Cookies &amp; Cream")}
      ${scoop(590, 150, "#f6bccd", "Birthday Cake")}
      ${scoop(170, 250, "#d9973f", "Salted Caramel Swirl")}
      ${scoop(310, 250, "#9fd8b4", "Mint Fudge Ripple")}
      ${scoop(450, 250, "#e0c088", "Chocolate Chip Cookie Dough")}
      ${scoop(590, 250, "#f3d98b", "Hokey Pokey")}
    </g>
    <g> <!-- pink curtain over the door -->
      <rect x="38" y="316" width="96" height="6" rx="3" fill="#e05780"/>
      <rect x="42" y="322" width="26" height="76" rx="3" fill="#f6bccd"/>
      <rect x="73" y="322" width="26" height="76" rx="3" fill="#f6bccd"/>
      <rect x="104" y="322" width="26" height="76" rx="3" fill="#f6bccd"/>
      <text x="86" y="368" text-anchor="middle" font-size="15">🍦</text>
    </g>
    <g> <!-- today's scoops board -->
      <rect x="330" y="318" width="180" height="34" rx="6" fill="#2a9d8f"/>
      <text x="420" y="340" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9.5" fill="#fff">TODAY: HOKEY POKY + BIRTHDAY CAKE</text>
      <rect x="330" y="354" width="180" height="16" rx="4" fill="#e05780"/>
      <text x="420" y="365" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#fff">75 KING ST S · UNIT 56 · ENTRANCE ON WILLIS WAY</text>
    </g>
    <g> <!-- display case -->
      <rect x="280" y="400" width="280" height="70" rx="6" fill="#fdf6ec" stroke="#e05780" stroke-width="4"/>
      <rect x="288" y="370" width="264" height="32" rx="4" fill="#cfe8f7" opacity=".55" stroke="#fff" stroke-width="3"/>
      <text x="340" y="432" text-anchor="middle" font-size="20">🍦</text>
      <text x="420" y="432" text-anchor="middle" font-size="20">🍨</text>
      <text x="500" y="432" text-anchor="middle" font-size="20">🍧</text>
      <rect x="280" y="446" width="280" height="8" fill="#2a9d8f" opacity=".5"/>
    </g>
    <g> <!-- toppings bar -->
      <rect x="600" y="400" width="150" height="70" rx="6" fill="#fdf6ec" stroke="#2a9d8f" stroke-width="4"/>
      <rect x="612" y="374" width="18" height="26" rx="3" fill="#f6bccd" stroke="#e05780" stroke-width="2"/>
      <rect x="640" y="374" width="18" height="26" rx="3" fill="#7b4a2d" stroke="#5e3210" stroke-width="2"/>
      <rect x="668" y="374" width="18" height="26" rx="3" fill="#cfc4b8" stroke="#9aa2b5" stroke-width="2"/>
      <rect x="696" y="374" width="18" height="26" rx="3" fill="#f3d98b" stroke="#c9a23c" stroke-width="2"/>
      <rect x="724" y="374" width="18" height="26" rx="3" fill="#d64545" stroke="#a02c2c" stroke-width="2"/>
      <text x="621" y="368" text-anchor="middle" font-size="12">🌈</text>
      <text x="649" y="368" text-anchor="middle" font-size="12">🍫</text>
      <text x="677" y="368" text-anchor="middle" font-size="12">🍪</text>
      <text x="705" y="368" text-anchor="middle" font-size="12">🥜</text>
      <text x="733" y="368" text-anchor="middle" font-size="12">🍓</text>
      <text x="675" y="432" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#2a9d8f">TOPPINGS BAR</text>
    </g>
    <g> <!-- stools -->
      <g><ellipse cx="230" cy="552" rx="18" ry="5" fill="rgba(0,0,0,.12)"/><rect x="226" y="522" width="8" height="30" fill="#2a9d8f"/><ellipse cx="230" cy="518" rx="20" ry="8" fill="#e05780" stroke="#c04468" stroke-width="2.5"/></g>
      <g><ellipse cx="575" cy="556" rx="18" ry="5" fill="rgba(0,0,0,.12)"/><rect x="571" y="526" width="8" height="30" fill="#2a9d8f"/><ellipse cx="575" cy="522" rx="20" ry="8" fill="#e05780" stroke="#c04468" stroke-width="2.5"/></g>
    </g>
    <!-- round 131: the real Four All identity -->
    <g> <!-- the four flavour categories -->
      <rect x="40" y="482" width="164" height="118" rx="8" fill="#fff" stroke="#e05780" stroke-width="3"/>
      <text x="122" y="498" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#e05780">FOUR FLAVOUR CATEGORIES</text>
      <text x="122" y="518" text-anchor="middle" font-family="Arial" font-size="5.3" fill="#7a4a5e">CLASSIC · Timeless. Understated. Constant.</text>
      <text x="122" y="540" text-anchor="middle" font-family="Arial" font-size="5.3" fill="#7a4a5e">VEGAN · Mindful and Delightful</text>
      <text x="122" y="562" text-anchor="middle" font-family="Arial" font-size="5.3" fill="#7a4a5e">CHILDHOOD · Throwback Goodness</text>
      <text x="122" y="584" text-anchor="middle" font-family="Arial" font-size="5.3" fill="#7a4a5e">FOODIE · Adventures in Ice Cream</text>
    </g>
    <g> <!-- ten years best -->
      <rect x="636" y="96" width="128" height="56" rx="8" fill="#ffd166" stroke="#c9a23c" stroke-width="3"/>
      <text x="700" y="114" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7.5" fill="#7a4a5e">VOTED BEST ICE CREAM</text>
      <text x="700" y="128" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#7a4a5e">IN WATERLOO REGION</text>
      <text x="700" y="144" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#e05780">10 YEARS ⭐</text>
    </g>
    <text x="390" y="610" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#7a4a5e">HOUSEMADE GLUTEN-FREE CONES · ICE CREAM LATTES</text>
    <text x="390" y="626" text-anchor="middle" font-family="Arial" font-size="6" fill="#a06a7e">BLACK FEMALE FOUNDED · CANADIAN-MADE · LOCALLY SOURCED · PEANUT-FREE</text>`;
  }

  function fourallHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto the trail"),
      { x: 250, emoji: "🍦", label: "Read the flavour wall", fn: () => {
          toast(`🍦 The flavour wall: ${FOURALL_BOARD[factI % FOURALL_BOARD.length]} — ${FOURALL_BOARD.length} pints on the board today. Decisions were made here.`);
          factI++;
          beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
        } },
      { x: 430, emoji: "🍨", label: "Peek in the display case", fn: () => {
          if (!st.done.fourallCase) {
            st.done.fourallCase = true; GameAPI.save();
            addCoins(1);
            toast("🍨 The display case glitters: cones, sundaes and mini cups lined up like tiny soldiers. +1 🪙 — the scoop-shop crew insisted.");
          } else {
            toast("🍨 The case fogs up cutely. Point at one — any one — and it's yours.");
            sfx.hit();
          }
        } },
      { x: 640, emoji: "🌈", label: "Build a topping combo", fn: () => {
          toast("🌈 Sprinkles, chocolate chips, Oreo crumble, butterscotch… the toppings bar is where ice cream personalities are made.");
          heartBurst(inside.px, IFEET - 120);
          beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
        } },
      { x: 720, emoji: "🛎️", label: "Order at the scoop counter", fn: () => openIceCream() },
    ];
  }

  /* ---------------- GRT Route 7 bus ride ---------------- */
  let busRide = null;

  function busSvg() {
    return `
    <ellipse cx="0" cy="633" rx="82" ry="5" fill="rgba(0,0,0,.16)"/>
    <rect x="-78" y="558" width="156" height="62" rx="14" fill="#e8edf5" stroke="#b9c2d4" stroke-width="3"/>
    <rect x="-78" y="588" width="156" height="12" fill="#4361ee"/>
    <rect x="-70" y="566" width="26" height="17" rx="4" fill="#bcd9ea"/>
    <rect x="-38" y="566" width="26" height="17" rx="4" fill="#bcd9ea"/>
    <rect x="12" y="566" width="26" height="17" rx="4" fill="#bcd9ea"/>
    <rect x="44" y="566" width="26" height="17" rx="4" fill="#bcd9ea"/>
    <rect x="-8" y="564" width="18" height="54" rx="4" fill="#9fb4d4" stroke="#7d94bd" stroke-width="2"/>
    <text x="-55" y="583" font-family="Arial" font-weight="bold" font-size="11" fill="#2b3a67">GRT</text>
    <text x="22" y="608" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#fff">ROUTE 7 · UPTOWN</text>
    <rect x="71" y="600" width="7" height="7" rx="2" fill="#ffe9a0"/>
    <rect x="-78" y="600" width="6" height="7" rx="2" fill="#e5533d"/>
    <circle cx="-48" cy="622" r="11" fill="#33303e"/><circle cx="-48" cy="622" r="5" fill="#8a8a99"/>
    <circle cx="48" cy="622" r="11" fill="#33303e"/><circle cx="48" cy="622" r="5" fill="#8a8a99"/>`;
  }

  function openBus() {
    showModal(`<div class="result"><div class="big-emoji">🚌</div>
      <h2>GRT Route 7 — Uptown Waterloo</h2>
      <p>The bus rumbles up to the curb on King Street. The driver gives a nod: "Heading to Waterloo Public Square — hop aboard!"</p>
      <p class="tiny">Winter holiday service runs Dec 21 – Jan 3: on Christmas Day route 7 (with 51, 201 &amp; 302) runs every 30 minutes until 6 p.m.; New Year's Eve gets extended service. Ask the driver — he reads the schedule like sheet music.</p>
      <p class="mini-sub" style="margin-top:8px">Ride the bus across Uptown and the driver covers your fare: +6 🪙</p>
      <button class="big-btn" id="bus-board">Board the bus 🎫</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="bus-hifive">🙌 High-five the driver</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Stay &amp; stroll instead</button></div>`);
    $("#bus-board").addEventListener("click", boardBus);
    $("#bus-hifive").addEventListener("click", () => {
      const st = GameAPI.state;
      if (!st.done.driverHiFive) {
        st.done.driverHiFive = true; GameAPI.save();
        addCoins(1);
        sfx.hit();
        toast("🙌 The driver holds out a fist the size of a brake pedal — SMACK! 'Careful, kid, now I'll have to high-five every rider!' +1 🪙");
      } else {
        toast("🙌 The driver spots you coming and winds up early. The whole bus cheers.");
      }
      closeModal();
    });
    $("#rok").addEventListener("click", closeModal);
  }

  function boardBus() {
    closeModal();
    const svg = $("#world-svg");
    const startX = player.x;
    const endX = 2050; // Waterloo Public Square
    const dur = 5200;
    const t0 = performance.now();
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.setAttribute("id", "grt-bus");
    g.innerHTML = busSvg();
    svg.appendChild(g);
    busRide = { g };
    beep(330, 0.14, "square", 0.05);
    beep(262, 0.2, "square", 0.05, 0.16);
    toast("Wheee — Route 7 to Public Square! 🚌");
    const step = (t) => {
      if (!busRide) return;
      const p = Math.min(1, (t - t0) / dur);
      const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; // ease in-out
      const bx = startX + (endX - startX) * e;
      player.x = bx;
      g.setAttribute("transform", `translate(${bx.toFixed(1)} 0)`);
      updatePlayer();
      if (p < 1) {
        requestAnimationFrame(step);
      } else {
        g.remove();
        busRide = null;
        addCoins(6);
        markDone("bus");
        sfx.hit();
        showModal(`<div class="result"><div class="big-emoji">🚌🎉</div>
          <h2>Arrived — Waterloo Public Square!</h2>
          <p>The doors hiss open at the Square, and the busker's tune is floating through the air. "See you next stop, friend!" says the driver.</p>
          <p class="payout">Fare well spent: +6 🪙</p>
          <button class="big-btn" id="rok">Thanks, driver!</button></div>`);
        $("#rok").addEventListener("click", closeModal);
      }
    };
    requestAnimationFrame(step);
  }

  function openCafe() {
    playTiming({
      emoji: "☕", title: "Latte Art at King St. Café", verb: "Pour",
      howto: "Stop the milk stream in the green zone. Perfect pours make perfect latte art!",
      rounds: 4, per: 2, bonus: 4, speed: 1.6, flag: "cafe", resultEmoji: "🥛☕",
    });
  }
  function openBusker() {
    /* prompt 11: between verses, the busker remembers a white page riding the wind */
    if (mysteryClueLeft("busker")) {
      showModal(`<div class="result"><div class="big-emoji">🎷💨</div>
        <h2>The busker leans over between verses</h2>
        <p class="mini-sub">${MYSTERY.clues.busker}</p>
        <button class="big-btn" id="my-busker-ok">Thanks! 🎶</button></div>`);
      $("#my-busker-ok").addEventListener("click", () => { giveClue("busker", true); closeModal(); buskerJam(); });
      return;
    }
    buskerJam();
  }
  function buskerJam() {
    playTiming({
      emoji: "🎷", title: "Jam at Public Square", verb: "Play",
      howto: "Hit the note when the slider is over the green zone — keep the busker's tune going!",
      rounds: 5, per: 2, bonus: 4, speed: 2.1, flag: "busker", resultEmoji: "🎶",
    });
  }
  function openSkate() {
    playTiming({
      emoji: "⛸️", title: "Winterloo Skates", verb: "Spin",
      howto: "Time your jumps on the Public Square rink — land them in the green zone!",
      rounds: 4, per: 2, bonus: 4, speed: 1.9, flag: "skate", resultEmoji: "❄️⛸️",
    });
  }

  function openSnowCone() {
    playTiming({
      emoji: "🍧", title: "Snow Cone Hut", verb: "Sprinkle",
      howto: "Fluffy ice, rainbow syrup — layer each flavour right in the green zone. Three syrups, one masterpiece!",
      rounds: 3, per: 1, bonus: 2, speed: 1.7, flag: "snowcone", resultEmoji: "🍧",
    });
  }

  function openSled() {
    playTiming({
      emoji: "🛷", title: "Winterloo Sledding Hill", verb: "Steer",
      howto: "Tuck and steer down the hill by the market — steer through the green zone on three runs. Maximum giggles guaranteed.",
      rounds: 3, per: 1, bonus: 3, speed: 2.3, flag: "sled", resultEmoji: "🛷❄️",
    });
  }

  /* ---------------- mini-game: market scavenger hunt ---------------- */
  const MARKET_POOL = [
    { id: "tomato", e: "🍅", n: "Tomatoes" }, { id: "bread", e: "🥖", n: "Fresh Bread" },
    { id: "cheese", e: "🧀", n: "Cheese" }, { id: "flowers", e: "💐", n: "Flowers" },
    { id: "honey", e: "🍯", n: "Honey" }, { id: "apple", e: "🍎", n: "Apples" },
    { id: "pumpkin", e: "🎃", n: "Pumpkin" }, { id: "carrot", e: "🥕", n: "Carrots" },
    { id: "grapes", e: "🍇", n: "Grapes" }, { id: "sunflower", e: "🌻", n: "Sunflowers" },
    { id: "corn", e: "🌽", n: "Sweet Corn" }, { id: "jam", e: "🫙", n: "Jam Jar" },
  ];

  function openMarket() {
    const shuffled = [...MARKET_POOL].sort(() => Math.random() - 0.5);
    const targets = shuffled.slice(0, 4);
    const decoys = shuffled.slice(4, 12);
    const all = [...targets, ...decoys].sort(() => Math.random() - 0.5);
    const found = new Set();

    let slots = "";
    all.forEach((it, i) => {
      const col = i % 6, row = Math.floor(i / 6);
      const x = 70 + col * 100 + (i * 37 % 23) - 11;
      const y = 190 + row * 120 + (i * 53 % 17) - 8;
      slots += `<text class="findable" data-id="${it.id}" x="${x}" y="${y}" font-size="36" text-anchor="middle" style="cursor:pointer">${it.e}</text>`;
    });

    showModal(`<h2>🍅 Market Scavenger Hunt</h2>
      <p class="mini-sub">A list from the café next door! Tap every item on your list hiding in the market stall.</p>
      <div class="hunt-list" id="hunt-list">${targets.map((t) =>
        `<span data-t="${t.id}">${t.e} ${t.n}</span>`).join("")}</div>
      <svg viewBox="0 0 640 400" class="hunt-svg">
        <rect width="640" height="400" fill="#fdf3e0"/>
        ${Array.from({ length: 12 }, (_, i) =>
          `<path d="M${i * 56} 0 l56 0 l-14 40 l-28 0 Z" fill="${i % 2 ? "#e5533d" : "#fff"}"/>`).join("")}
        <rect x="0" y="40" width="640" height="8" fill="#c96a1b"/>
        <rect x="20" y="240" width="600" height="16" rx="6" fill="#b98a5a"/>
        <rect x="20" y="120" width="600" height="12" rx="5" fill="#c89b6c"/>
        <rect x="30" y="256" width="580" height="120" rx="10" fill="#d9b98c"/>
        ${slots}
      </svg>
      <div style="height:8px"></div>
      <button class="big-btn" id="market-haggle">🤝 Haggle for a bargain</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="market-tasting">🧀 Try the tasting flight</button>`);

    $("#market-tasting").addEventListener("click", () => {
      const st = GameAPI.state;
      if (!st.done.tasting) {
        st.done.tasting = true; GameAPI.save();
        addCoins(2);
        sfx.buy();
        toast("🧀 The tasting flight: a cheddar cube, a jam tartlet, and a pickle the vendor swears is 'artisanal.' +2 🪙 — 'now you'll know what to buy!'");
      } else {
        const l = [
          "🧀 Today's flight: a cheese so good the vendor hums.",
          "🧀 The jam tartlet is gone in one bite. Regret immediately.",
          "🧀 Someone at the next stall approves of your tasting choices. Big stall energy.",
        ];
        toast(l[gardenI % l.length]); gardenI++;
      }
      closeModal();
    });

    $("#market-haggle").addEventListener("click", () => {
      playTiming({ emoji: "🤝", title: "Market Haggle", verb: "Charm",
        howto: "A friendly chat with the tomato grower — smile, mention the sticky buns, and the price bends. Two rounds of charm!",
        rounds: 2, per: 1, bonus: 2, speed: 1.9, flag: "haggle", resultEmoji: "🍅" });
    });

    document.querySelectorAll(".findable").forEach((el) =>
      el.addEventListener("click", () => {
        const id = el.dataset.id;
        if (targets.some((t) => t.id === id)) {
          if (found.has(id)) return;
          found.add(id);
          el.setAttribute("opacity", "0.25");
          el.style.pointerEvents = "none";
          document.querySelector(`[data-t="${id}"]`).classList.add("got");
          if (found.size === targets.length) {
            setTimeout(() => {
              addCoins(12); markDone("market");
              showModal(`<div class="result"><div class="big-emoji">🧺✨</div>
                <h2>List complete!</h2>
                <p>You found everything on the list. The café lady hands you a bag of samples.</p>
                <p class="payout">You earned 12 🪙</p>
                <button class="big-btn" id="rok">Thanks!</button></div>`);
              $("#rok").addEventListener("click", closeModal);
            }, 400);
          }
        } else {
          el.animate([{ transform: "translateX(0)" }, { transform: "translateX(6px)" }, { transform: "translateX(-6px)" }, { transform: "translateX(0)" }], { duration: 250 });
        }
      }));
  }

  /* ---------------- mini-game: farm catch ---------------- */
  function openFarm() {
    let caught = 0, timeLeft = 20, running = true;
    const TREATS = ["🍎", "🥕", "🦴", "🥬", "🌽"];
    showModal(`<h2>🐄 Feed the Animals</h2>
      <p class="mini-sub">Move the basket with your mouse (or finger) and catch the snacks for 20 seconds!</p>
      <div class="farm-game" id="farm-game">
        <div class="farm-hud"><span id="f-time">20s</span><span id="f-caught">🧺 0</span></div>
        <div class="farm-sky"></div>
        <div id="f-basket">🧺</div>
      </div>`);
    const game = $("#farm-game"), basket = $("#f-basket");
    let bx = game.clientWidth / 2;
    const move = (clientX) => {
      const r = game.getBoundingClientRect();
      bx = Math.max(30, Math.min(r.width - 30, clientX - r.left));
      basket.style.left = bx + "px";
    };
    game.addEventListener("pointermove", (e) => move(e.clientX));
    game.addEventListener("touchmove", (e) => { move(e.touches[0].clientX); e.preventDefault(); }, { passive: false });

    let items = [];
    const spawn = () => {
      const el = document.createElement("div");
      el.className = "treat";
      el.textContent = TREATS[Math.floor(Math.random() * TREATS.length)];
      const x = 20 + Math.random() * (game.clientWidth - 60);
      el.style.left = x + "px"; el.style.top = "-30px";
      game.appendChild(el);
      items.push({ el, x, y: -30, v: 130 + Math.random() * 120 });
    };
    const spawnTimer = setInterval(spawn, 650);
    modalCleanup = () => { running = false; clearInterval(spawnTimer); };
    spawn();

    let ft = performance.now();
    const tick = (t) => {
      if (!running) return;
      const dt = Math.min((t - ft) / 1000, 0.05); ft = t;
      timeLeft -= dt;
      $("#f-time").textContent = Math.max(0, Math.ceil(timeLeft)) + "s";
      items = items.filter((it) => {
        it.y += it.v * dt;
        it.el.style.top = it.y + "px";
        if (it.y > 250 && it.y < 300 && Math.abs(it.x - bx) < 45) {
          caught++; $("#f-caught").textContent = "🧺 " + caught;
          it.el.remove(); return false;
        }
        if (it.y > 320) { it.el.remove(); return false; }
        return true;
      });
      if (timeLeft <= 0) {
        running = false; clearInterval(spawnTimer);
        items.forEach((it) => it.el.remove());
        const earned = Math.min(caught, 15);
        addCoins(earned); markDone("farm");
        showModal(`<div class="result"><div class="big-emoji">🐄💕</div>
          <h2>${caught >= 10 ? "The animals are thrilled!" : caught >= 5 ? "Good feeding!" : "They'll remember you!"}</h2>
          <p>You caught ${caught} snacks at Eby Farm.</p>
          <p class="payout">${earned > 0 ? `You earned ${earned} 🪙` : "No coins — the animals wanted faster baskets!"}</p>
          <button class="big-btn" id="rok">OK</button></div>`);
        $("#rok").addEventListener("click", closeModal);
        return;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------------- Eby farm hub: feed or adopt ---------------- */
  function openFarmHub() {
    const st = GameAPI.state;
    if (st.pet) { openFarm(); return; }
    showModal(`<div class="result"><div class="big-emoji">🐄🐶</div>
      <h2>Eby Farmstead</h2>
      <p class="mini-sub">The animals are hungry — and there's a little puppy here who wants a home!</p>
      <button class="big-btn" id="farm-play">🐄 Feed the Animals</button>
      <button class="big-btn" id="farm-adopt" ${st.done.farm ? "" : "disabled"}>🐶 Adopt a Puppy${st.done.farm ? "" : " (feed first!)"}</button>
      <p style="font-size:.75rem;color:#9a83a8;margin-top:10px">${st.done.farm ? "The puppy is ready for adoption — free of charge!" : "Play the feeding game once to unlock the adoption."}</p></div>`);
    $("#farm-play").addEventListener("click", openFarm);
    const ad = $("#farm-adopt");
    if (ad && !ad.disabled) ad.addEventListener("click", () => {
      st.pet = true; GameAPI.save(); sfx.buy();
      dogX = player.x - 80; dogDir = 1;
      closeModal();
      UptownWorld.refresh();
      toast("You adopted a puppy! 🐶");
    });
  }

  /* ---------------- mini-game: ION memory match ---------------- */
  function openMemory() {
    const EMO = ["🚊", "🍁", "☕", "🎷", "🌻", "🥨"];
    const deck = [...EMO, ...EMO].sort(() => Math.random() - 0.5);
    let flipped = [], moves = 0, matched = 0, lock = false;
    showModal(`<h2>🚊 ION Memory Match</h2>
      <p class="mini-sub">Match all 6 pairs of transit-town tokens. The stationmaster tips based on how few moves you use!</p>
      <div class="mem-grid" id="mem-grid">${deck.map((e, i) =>
        `<button class="mem-card" data-i="${i}"><span class="mem-face">❔</span></button>`).join("")}</div>
      <p class="tinfo" style="justify-content:center;gap:18px;margin-top:10px"><span id="mem-moves">Moves: 0</span><span id="mem-found">Pairs: 0/6</span></p>`);
    document.querySelectorAll(".mem-card").forEach((btn) =>
      btn.addEventListener("click", () => {
        if (lock || btn.classList.contains("got")) return;
        btn.classList.add("open");
        btn.querySelector(".mem-face").textContent = deck[btn.dataset.i];
        flipped.push(btn);
        if (flipped.length < 2) return;
        moves++;
        $("#mem-moves").textContent = "Moves: " + moves;
        const [a, b] = flipped;
        if (deck[a.dataset.i] === deck[b.dataset.i]) {
          matched++;
          a.classList.add("got"); b.classList.add("got");
          flipped = []; lock = false;
          sfx.hit();
          $("#mem-found").textContent = `Pairs: ${matched}/6`;
          if (matched === 6) {
            lock = true;
            const earned = Math.max(4, 16 - Math.max(0, moves - 8));
            setTimeout(() => {
              addCoins(earned); markDone("ion");
              showModal(`<div class="result"><div class="big-emoji">🚊✨</div>
                <h2>All aboard!</h2>
                <p>Solved in ${moves} moves — the whole platform is cheering.</p>
                <p class="payout">The stationmaster tips you ${earned} 🪙</p>
                <button class="big-btn" id="rok">Thanks!</button></div>`);
              $("#rok").addEventListener("click", closeModal);
            }, 500);
          }
        } else {
          lock = true;
          setTimeout(() => {
            a.classList.remove("open"); b.classList.remove("open");
            a.querySelector(".mem-face").textContent = "❔";
            b.querySelector(".mem-face").textContent = "❔";
            flipped = []; lock = false;
            sfx.miss();
          }, 650);
        }
      }));
  }

  /* ---------------- shop ---------------- */
  const SHOP_NAME_FALLBACK = { dogBandana: "Puppy Bandana", dogHat: "Dog Top Hat", dogSweater: "Dog Sweater", dogBoots: "Dog Rain Boots" };
  function shopName(id) {
    const hit = [...EXTRAS, ...TOPS].find((x) => x.id === id);
    return hit ? hit.n : (SHOP_NAME_FALLBACK[id] || "Little Uptown Surprise");
  }

  function previewSvg(id) {
    if (id === "dogBandana") return `<svg viewBox="70 60 290 240" class="shop-thumb"><path d="M110 110 L300 148 L128 226 Z" fill="#ef476f"/><path d="M110 110 q95 -26 190 38" stroke="#c73e52" stroke-width="9" fill="none"/><circle cx="168" cy="158" r="7" fill="#fff" opacity=".9"/><text x="205" y="200" text-anchor="middle" font-size="30">🐾</text></svg>`;
    if (id === "dogHat") return `<svg viewBox="70 60 290 240" class="shop-thumb"><g transform="translate(212 185)"><rect x="-55" y="-82" width="110" height="82" rx="14" fill="#2b2d42"/><rect x="-82" y="-8" width="164" height="24" rx="12" fill="#2b2d42"/><rect x="-55" y="-26" width="110" height="18" fill="#e0455a"/></g><text x="206" y="258" text-anchor="middle" font-size="26">🎩🐶</text></svg>`;
    if (id === "dogBoots") return `<svg viewBox="70 60 290 240" class="shop-thumb"><g transform="translate(212 175)"><rect x="-70" y="-40" width="44" height="64" rx="10" fill="#4cc9f0"/><rect x="-70" y="10" width="64" height="26" rx="10" fill="#4cc9f0"/><rect x="26" y="-40" width="44" height="64" rx="10" fill="#4cc9f0"/><rect x="26" y="10" width="64" height="26" rx="10" fill="#4cc9f0"/><path d="M-70 -22 h44 M26 -22 h44" stroke="#fff" stroke-width="6"/></g><text x="206" y="282" text-anchor="middle" font-size="26">👢🐶</text></svg>`;
    if (id === "dogSweater") return `<svg viewBox="70 60 290 240" class="shop-thumb"><g transform="translate(212 170)"><path d="M-90 -30 Q0 -75 90 -30 L90 30 Q0 75 -90 30 Z" fill="#06d6a0"/><path d="M-90 -5 Q0 -45 90 -5" stroke="#fff" stroke-width="9" fill="none" opacity=".85"/></g><text x="206" y="282" text-anchor="middle" font-size="26">🧶🐶</text></svg>`;
    const ext = EXTRAS.find((e) => e.id === id);
    if (ext) return `<svg viewBox="85 30 250 260" class="shop-thumb">${ext.fn()}</svg>`;
    const top = TOPS.find((t) => t.id === id);
    if (top) return `<svg viewBox="95 235 230 200" class="shop-thumb">${top.fn(OUTFIT_COLORS[0].c)}</svg>`;
    return "";
  }

  function openShop() {
    const st = GameAPI.state;
    const draw = () => {
      showModal(`<h2>🛍️ Willis Way Wears</h2>
        <p class="mini-sub">Spend your hard-earned coins on Uptown originals. The full <b>Uptown Collection</b> earns you a trophy! A hat-tip to Uptown's real fashion row: Kindred Spirit at 34 King St N, Lost Vessel's vintage & vinyl at 13, Luster & Oak's consignment rails at 2 King St S, and Unique Boutique on Young St E since 2000.</p>
        <div class="shop-grid">${UPTOWN_SHOP.map((it) => {
          const owned = st.unlocked.includes(it.id);
          const info = { n: shopName(it.id) };
          return `<div class="shop-card ${owned ? "owned" : ""} ${it.collection ? "coll" : ""}">
            ${previewSvg(it.id)}
            <b>${info.n}</b>
            ${it.collection ? `<span class="coll-tag">Uptown Collection</span>` : ""}
            ${owned ? `<span class="owned-tag">Owned ✓</span>`
              : `<button class="big-btn small" data-buy="${it.id}" ${st.coins < it.price ? "disabled" : ""}>Buy · ${it.price} 🪙</button>`}
          </div>`;
        }).join("")}</div>
        <p class="mini-sub">Your coins: <b id="shop-coins">🪙 ${st.coins}</b> — earn more with the café, busker, market and farm games.</p>
        <button class="big-btn" id="shop-salon">💇 Free blowout at the Uptown Salon</button>
        <button class="big-btn" id="shop-barber">💈 The barber's chair — a sharp trim</button>
        <div style="height:8px"></div>
        <button class="big-btn" id="in-shop">🚪 Step inside the boutique</button>`);
      document.querySelectorAll("[data-buy]").forEach((btn) =>
        btn.addEventListener("click", () => {
          const it = UPTOWN_SHOP.find((x) => x.id === btn.dataset.buy);
          if (st.coins < it.price) return;
          spend(it.price);
          st.unlocked.push(it.id);
          GameAPI.save();
          sfx.buy();
          const trophy = checkTrophy();
          if (!trophy) draw();
          toast(`Bought ${shopName(it.id)}!`);
          GameAPI.refreshEditor();
          checkFashionDog();
        }));
      document.querySelector("#shop-salon").addEventListener("click", () => {
        let pick = Math.floor(Math.random() * HAIR_STYLES.length);
        if (pick === st.hairStyle) pick = (pick + 1) % HAIR_STYLES.length;
        st.hairStyle = pick;
        const first = !st.done.salon;
        if (first) st.done.salon = true;
        GameAPI.save();
        closeModal();
        window.UptownWorld.refresh();
        sfx.buy();
        heartBurst(player.x, FEET - 130);
        if (first) addCoins(3);
        toast(`💇 The Uptown Salon stylist gasps: "${HAIR_STYLES[pick].n} — truly a classic on you!"${first ? " First visit tip: +3 🪙" : ""}`);
      });
      document.querySelector("#shop-barber").addEventListener("click", () => {
        let pick = Math.floor(Math.random() * HAIR_STYLES.length);
        if (pick === st.hairStyle) pick = (pick + 1) % HAIR_STYLES.length;
        st.hairStyle = pick;
        const first = !st.done.barber;
        if (first) st.done.barber = true;
        GameAPI.save();
        closeModal();
        window.UptownWorld.refresh();
        sfx.buy();
        heartBurst(player.x, FEET - 130);
        if (first) addCoins(3);
        toast(`💈 The barber steps back and admires the work: "${HAIR_STYLES[pick].n} — clean, sharp, King Street ready.${first ?" First trim on the house: +3 🪙" : ""}"`);
      });
      document.querySelector("#in-shop").addEventListener("click", () => enterInterior("shop"));
    };
    draw();
  }

  /* ---------------- input ---------------- */
  function onKeyDown(e) {
    if (!modeOn) return;
    if (["ArrowLeft", "a", "A"].includes(e.key)) { keys.left = true; e.preventDefault(); }
    if (["ArrowRight", "d", "D"].includes(e.key)) { keys.right = true; e.preventDefault(); }
    if (["e", "E", "Enter", " "].includes(e.key)) {
      if ($("#modal").hidden) { interact(); e.preventDefault(); }
    }
    if (e.key === "Escape" && !$("#modal").hidden) closeModal();
  }
  function onKeyUp(e) {
    if (["ArrowLeft", "a", "A"].includes(e.key)) keys.left = false;
    if (["ArrowRight", "d", "D"].includes(e.key)) keys.right = false;
  }

  /* ---------------- public API ---------------- */
  window.UptownWorld = {
    enter() {
      modeOn = true;
      if (!built) { buildScene(); built = true; }
      updateHUD();
      updateClockLabel(); /* prompt 8: show the saved clock state */
      if (!GameAPI.state.done.intro) {
        GameAPI.state.done.intro = true; GameAPI.save();
        showModal(`<div class="trophy"><div class="cup">🍁</div>
          <h2>Welcome to Uptown Waterloo!</h2>
          <p>Stroll with the ← → arrows, or press your avatar and drag it anywhere. Press <b>E</b> near spots and locals to talk.</p>
          <button class="big-btn" id="rok">Let's go!</button></div>`);
        $("#rok").addEventListener("click", closeModal);
      }
      lastT = performance.now();
      rafId = requestAnimationFrame(frame);
      window.addEventListener("keydown", onKeyDown);
      window.addEventListener("keyup", onKeyUp);
      const hold = (el, key) => {
        el.addEventListener("pointerdown", () => (keys[key] = true));
        ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => el.addEventListener(ev, () => (keys[key] = false)));
      };
      if (!window.__uptownHold) { window.__uptownHold = true; hold($("#t-left"), "left"); hold($("#t-right"), "right"); }
      /* round 79: drag-to-move wiring — press the avatar, slide, release */
      if (!window.__uptownDrag) {
        window.__uptownDrag = true;
        $("#world-svg").addEventListener("pointerdown", onAvatarPointerDown);
        $("#inside-svg").addEventListener("pointerdown", onAvatarPointerDown);
        window.addEventListener("pointermove", dragMove);
        window.addEventListener("pointerup", dragEnd);
        window.addEventListener("pointercancel", dragEnd);
        $("#world-svg").addEventListener("pointermove", (e) => {
          if (drag || e.pointerType === "touch") return;
          $("#world-svg").style.cursor = hitAvatar(e, inside ? "inside" : "world") ? "grab" : "";
        });
      }
      $("#t-use").addEventListener("click", () => { if ($("#modal").hidden) interact(); });
      mmMarker = $("#mm-marker");
      if (!window.__uptownWired) {
        window.__uptownWired = true;
        $("#modal-x").onclick = closeModal;
        $("#btn-objectives").addEventListener("click", () => {
          const o = $("#objectives"); o.hidden = !o.hidden;
        });
        $("#btn-trophies").addEventListener("click", openTrophies);
        $("#btn-shop-world").addEventListener("click", openShop);
        $("#btn-clock").addEventListener("click", () => {
          const st = GameAPI.state;
          st.clockOn = !st.clockOn; GameAPI.save();
          updateClockLabel();
          toast(st.clockOn ? "🕘 The clock is running — one Uptown day lasts twelve minutes." : "🕘 Clock paused.");
        });
        $("#btn-photo-world").addEventListener("click", () => {
          $("#world-mode").classList.add("photo-mode");
          $("#btn-photo-exit").hidden = false;
          const pc = $("#photo-caption");
          if (pc) { pc.hidden = false; updatePhotoCaption(); }
          toast("📸 Photo mode — the town frames itself for you. Tap ✕ when you're done.");
        });
        $("#btn-photo-exit").addEventListener("click", () => {
          $("#world-mode").classList.remove("photo-mode");
          $("#btn-photo-exit").hidden = true;
          const pc2 = $("#photo-caption");
          if (pc2) pc2.hidden = true;
        });
        $("#btn-night").addEventListener("click", () => {
          const st = GameAPI.state;
          st.clockOn = false; /* prompt 8: the player always wins over the clock */
          st.night = !st.night; GameAPI.save();
          updateNightUI(); updateClockLabel();
          toast(st.night ? "🌙 The lamps are glowing across Uptown…" : "☀️ Morning breaks over King Street!");
        });
        $("#btn-season").addEventListener("click", () => {
          const st = GameAPI.state;
          st.winter = !st.winter; GameAPI.save();
          updateSeasonUI();
          updateHUD();
          toast(st.winter ? "❄️ Winterloo! The Public Square rink is open…" : "☀️ Hello again, summer!");
        });
        $("#btn-sky").addEventListener("click", () => {
          const st2 = GameAPI.state;
          st2.clockOn = false; /* prompt 8: the player always wins over the clock */
          st2.skyMode = !st2.skyMode || st2.skyMode === "day" ? "golden" : st2.skyMode === "golden" ? "dawn" : "day";
          GameAPI.save();
          updateSkyUI(); updateClockLabel();
          toast(st2.skyMode === "golden" ? "🌇 Golden hour pours over Uptown — every rooftop turns to honey." : st2.skyMode === "dawn" ? "🌄 Dawn breaks soft and pink over King Street. The paper route bicycles haven't started yet." : "☀️ Bright midday skies again — Uptown at full colour.");
          beep(523, 0.06, "sine"); beep(659, 0.08, "sine", 0.05, 0.08);
        });
        $("#btn-rain").addEventListener("click", () => {
          const st = GameAPI.state;
          st.rain = !st.rain; GameAPI.save();
          updateWeatherUI();
          if (st.rain) markDone("rain");
          toast(st.rain ? "🌧️ Pitter-patter! Umbrellas up on King Street…" : "🌤️ The rain has washed away — blue skies again!");
        });
        /* prompt 13: the "⋯ More" menu — Town mood stays open after a pick,
           Extras closes it; Escape and an outside tap close it too. */
        const moreBtn = $("#btn-more"), moreMenu = $("#more-menu");
        const closeMore = () => { moreMenu.hidden = true; };
        const placeMore = () => {
          const r = moreBtn.getBoundingClientRect();
          moreMenu.style.left = Math.max(8, Math.min(r.left, window.innerWidth - 230)) + "px";
          moreMenu.style.top = (r.bottom + 6) + "px";
        };
        moreBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (moreMenu.hidden) { placeMore(); moreMenu.hidden = false; } else closeMore();
        });
        document.addEventListener("click", (e) => {
          if (!moreMenu.hidden && !moreMenu.contains(e.target) && e.target !== moreBtn) closeMore();
        });
        window.addEventListener("keydown", (e) => { if (e.key === "Escape" && !moreMenu.hidden) closeMore(); });
        moreMenu.querySelectorAll(".more-extras .action").forEach((b) => b.addEventListener("click", closeMore));
      }
    },
    exit() {
      modeOn = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null; keys.left = keys.right = false;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    },
    refresh() { if (built) { buildScene(); } updateHUD(); },
    _debug: { openMemory, openFarmHub, openCafe, openShop, openSkate, player, toast, inside: () => (inside ? { id: inside.id, px: inside.px, dir: inside.dir } : null), setInsideX: (x) => { if (inside) inside.px = x; } },
  };
})();