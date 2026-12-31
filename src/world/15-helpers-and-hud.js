  function starbucksHotspots() {
    const st = GameAPI.state;
    const spot = (x, emoji, label, fn) => ({ x, emoji, label, fn });
    return [
      ifDoor("Step back onto King St S"),
      spot(183, "🪑", "Take the window booth", () => {
        /* round 297: New Year's week at the booth */
        if (nyeCountdown() !== null) {
          toast("🪑 New Year's week at the Starbucks booth: King & Willis Way already lit up across the square, the Waterloo Bell keeping time — and the nitro tap pouring something worth toasting with.");
          beep(392, 0.06); beep(494, 0.08, "sine", 0.04, 0.07);
          return;
        }
        toast("🪑 The booth by the window: perfect for people-watching King & Willis Way — the Waterloo Bell rings softly across the square.");
        beep(392, 0.06); beep(494, 0.08, "sine", 0.04, 0.07);
      }),
      /* round 239: the work-from-uptown corner between the booth and the nitro tap */
      spot(267, "📶", "Ask about Wi-Fi & the patio", () => {
        const l = [
          "📶 You ask about the Wi-Fi: free, and the outdoor seating by King & Willis Way is open when the square is. Laptop, latte, long afternoon.",
          "📶 'Can I work here?' — free Wi-Fi, outdoor seating, and the Waterloo Bell ringing softly across the square. Uptown's corner office.",
          "📶 The Wi-Fi is free and the booth is yours — mobile order any time, or just say hi like a regular. The bell provides the soundtrack.",
        ];
        toast(l[gardenI % l.length]); gardenI++;
        beep(523, 0.06, "triangle"); beep(659, 0.08, "sine", 0.04, 0.08);
      }),
      spot(352, "🍺", "Watch the Nitro Cold Brew pour", () => {
        toast("🍺 Nitro on tap — cascading, creamy, zero dairy needed. The foam settles into that famous cascading wave.");
        heartBurst(inside.px, IFEET - 120); beep(523, 0.06, "triangle"); beep(659, 0.08, "sine", 0.04, 0.07);
      }),
      spot(475, "🥐", "Pick something from the bakery case", () => {
        toast("🥐 Croissant, muffin or cookie — oven-warmed if you ask nicely. The barista slides the case tray toward you.");
        heartBurst(inside.px, IFEET - 120); beep(440, 0.06, "triangle");
      }),
      spot(565, "🫖", "Share this two-top", () => shareTable("starbucks")),
      spot(645, "☕", "Order a Flat White", () => {
        if (!st.done.sbuxOrder) {
          st.done.sbuxOrder = true; GameAPI.save();
          addCoins(2); sfx.buy();
          showModal(`<div class="result"><div class="big-emoji">🥤💚</div>
            <h2>Flat White, coming right up!</h2>
            <p>Two ristretto shots, silky steamed milk, latte art you almost hate to disturb. “Mobile order &amp; pay any time — or just say hi like a regular.”</p>
            <p class="payout">+2 🪙 — your first Starbucks run in Uptown.</p>
            <button class="big-btn" id="rok">Cheers — see you tomorrow!</button></div>`);
          $("#rok").addEventListener("click", closeModal);
        } else {
          toast("☕ 'The usual Flat White?' You nod. The cup gets your name — slightly misspelled, as is tradition.");
          beep(440, 0.06, "triangle");
        }
      }),
      spot(720, "📋", "Read the menu board", () => {
        openSbuxMenu();
      }),
      spot(755, "📱", "Peek at mobile order & pay", () => {
        toast("📱 MOP ASAP + Scheduled Ordering: order from the sofa, skip the line, pick up when it's ready. Uptown coffee, upgraded.");
        beep(587, 0.06, "triangle");
      }),
    ];
  }

  /* ----- prompt 7: King Street North, its own wide outdoor scene -----
     Walking right walks south: the highest street numbers come first.
     It shows the same pictures as the main street: the east side of King, from Morty's to Erb St. */
  const KING_N_X0 = 4340, KING_N_X1 = 9910;

  function kingNorthSvg() {
    const st = GameAPI.state, w = KING_N_X1 - KING_N_X0, m = st.skyMode || "day";
    const sky = st.night ? "night" : st.rain ? "grey" : m !== "day" ? m : st.winter ? "winter" : "day";
    return `<g class="kn-sky"><rect width="${SCREEN_W}" height="640" fill="url(#sky-${sky})"/>${st.night ? "" : `<image href="art/clouds.webp" y="6" width="${CLOUD_W}" height="400"/>`}${sprite("skyline", 0, 158, SKYLINE_W, 319)}${sprite("skyline", SKYLINE_W, 158, SKYLINE_W, 319)}</g>
      ${artStrip(KING_N_X0, KING_N_X1)}<g transform="translate(${-KING_N_X0} 0)">${princessMarquee()}</g>
      ${st.night ? "" : `<rect class="${m === "golden" ? "tint-gold" : "tint-dawn"}" width="${w}" height="640" fill="url(#${m === "golden" ? "goldGrad" : "dawnGrad"})" opacity="${m === "day" ? 0 : 1}"/>`}`;
  }

  function kingNorthHotspots() {
    const hs = [{ x: 60, emoji: "⬅️", label: "Back to the main street", fn: () => { kingNorthAt = null; exitInterior(); } }];
    SPOTS.filter((sp) => sp.id && sp.id !== "bus" && sp.x > KING_N_X0 && sp.x < KING_N_X1).forEach((sp) => {
      const x = sp.x - KING_N_X0;
      hs.push({ x, emoji: sp.icon, label: sp.label, fn: () => { kingNorthAt = x; openSpot(sp); } });
    });
    return hs;
  }

  function roomLink(x, emoji, label, to, at = 150) {
    return { x, emoji, label, fn: () => enterInterior(to, at) };
  }
  function visitLibraryRooms() {
    showModal(`<div class="result"><h2>Main Library</h2>
      <p>Lower level</p>
      <button class="big-btn" data-library="libraryHall">Auditorium</button>
      <button class="big-btn" data-library="libraryBoard">Board Room</button>
      <p>Study spaces</p>
      <button class="big-btn" data-library="libraryStudy">Study Room</button></div>`);
    for (const el of document.querySelectorAll("[data-library]")) {
      el.onclick = () => enterInterior(el.dataset.library);
    }
  }

  const INTERIORS = {
    loft:clubInterior('loft'), juice:clubInterior('juice'), dream:clubInterior('dream'), prize:clubInterior('prize'),
    cityAtrium: { svg: () => bakedRoom("cityAtrium"), hotspots: () => [
      ifDoor("Step outside City Hall"),
      { x: 212, emoji: "📋", label: "Visit the service counter", fn: openCityHall },
      roomLink(421, "🛗", "Council chambers · floor 3", "cityhall"),
      roomLink(675, "🪜", "Take the stairs to the gallery", "cityhall", 649)
    ] },
    libraryBoard: { svg: () => bakedRoom("libraryBoard"), hotspots: () => [
      roomLink(84, "⬆️", "Back to the main library", "library", 416),
      { x: 390, emoji: "🧠", label: "Host an Uptown quiz", fn: openQuiz },
      roomLink(695, "🚪", "Go to the auditorium", "libraryHall")
    ] },
    libraryHall: { svg: () => bakedRoom("libraryHall"), hotspots: () => [
      roomLink(84, "⬆️", "Back to the main library", "library", 416),
      { x: 390, emoji: "🃏", label: "Play a memory game", fn: openMemory },
      roomLink(695, "🚪", "Go to the Board Room", "libraryBoard")
    ] },
    libraryStudy: { svg: () => bakedRoom("libraryStudy"), hotspots: () => [
      roomLink(84, "🚪", "Back to the main library", "library", 416),
      { x: 250, emoji: "📖", label: "Open a storybook", fn: () => moveItem("book","hand",undefined,undefined,true) },
      { x: 610, emoji: "👜", label: "Unpack at the study table", fn: openBag }
    ] },
    kingNorth: { width: KING_N_X1 - KING_N_X0, svg: kingNorthSvg, hotspots: kingNorthHotspots },
    home: { svg: homeInteriorSvg, hotspots: homeHotspots },
    seven: { svg: () => bakedRoom("seven"), hotspots: sevenHotspots },
    shop: { svg: () => bakedRoom("shop"), hotspots: shopHotspots },
    hotel: { svg: () => bakedRoom("hotel"), hotspots: hotelHotspots },
    mill: { svg: () => bakedRoom("mill"), hotspots: millHotspots },
    ion: { svg: ionInteriorSvg, hotspots: ionHotspots },
    backyard: { svg: backyardSvg, hotspots: backyardHotspots },
    books: { svg: () => bakedRoom("books"), hotspots: bookstoreHotspots },
    watami: { svg: () => bakedRoom("watami"), hotspots: watamiHotspots },
    daldongnae: { svg: () => bakedRoom("daldongnae"), hotspots: daldongnaeHotspots },
    fourall: { svg: () => bakedRoom("fourall"), hotspots: fourallHotspots },
    cityhall: { svg: () => bakedRoom("cityhall"), hotspots: cityhallHotspots },
    timhortons: { svg: () => bakedRoom("timhortons"), hotspots: timhortonsHotspots },
    starbucks: { svg: () => bakedRoom("starbucks"), hotspots: starbucksHotspots },
    princessTwin: { svg: () => bakedRoom("princessTwin"), hotspots: princessTwinHotspots },
    library: { svg: () => bakedRoom("library"), hotspots: libraryHotspots },
    ethels: { svg: () => bakedRoom("ethels"), hotspots: ethelsHotspots },
    dawb: { svg: () => bakedRoom("dawb"), hotspots: dawbHotspots },
    commstudies: { svg: () => bakedRoom("commstudies"), hotspots: commStudiesHotspots },
    macgregor: { svg: () => bakedRoom("macgregor"), hotspots: macGregorHotspots },
    logschool: { svg: () => bakedRoom("logschool"), hotspots: logSchoolHotspots },
    roost: { svg: () => bakedRoom("roost"), hotspots: roostHotspots },
    rebel: { svg: () => bakedRoom("rebel"), hotspots: rebelHotspots },
    secondcup: { svg: () => bakedRoom("secondcup"), hotspots: secondcupHotspots },
    madras: { svg: () => bakedRoom("madras"), hotspots: madrasHotspots },
    crown: { svg: () => bakedRoom("crown"), hotspots: crownHotspots },
    rosies: { svg: () => bakedRoom("rosies"), hotspots: rosiesHotspots },
    plutus: { svg: () => bakedRoom("plutus"), hotspots: plutusHotspots },
    longhaul: { svg: () => bakedRoom("longhaul"), hotspots: longHaulHotspots },
    loloan: { svg: () => bakedRoom("loloan"), hotspots: loloanHotspots },
    leeandme: { svg: () => bakedRoom("leeandme"), hotspots: leeAndMeHotspots },
    jazzroom: { svg: () => bakedRoom("jazzroom"), hotspots: jazzRoomHotspots },
    midnightrun: { svg: () => bakedRoom("midnightrun"), hotspots: midnightRunHotspots },
    oldfirehall: { svg: () => bakedRoom("oldfirehall"), hotspots: oldFirehallHotspots },
    abeerb: { svg: () => bakedRoom("abeerb"), hotspots: abeErbHotspots },
    mortys: { svg: () => bakedRoom("mortys"), hotspots: mortysHotspots },
    ...Object.fromEntries(Object.keys(carnegiePlan).map(id => [id, {
      svg: () => bakedRoom(id), hotspots: () => carnegieHotspots(id)
    }])),

    wordsworth: { svg: () => bakedRoom("wordsworth"), hotspots: wordsWorthHotspots },
    carryon: { svg: () => bakedRoom("carryon"), hotspots: carryOnHotspots },
    poppy: { svg: () => bakedRoom("poppy"), hotspots: poppyHotspots },
    caesar1858: { svg: () => bakedRoom("caesar1858"), hotspots: caesarHotspots },
  };

  function openPub() {
    showModal(`<div class="result"><div class="big-emoji">🍺🎶</div>
      <h2>The Huether Pub</h2>
      <p class="mini-sub">Warm light, creaky floorboards and live music on weekends. It's a family-friendly establishment in this game — the root beer floats are legendary, though!${nyeCountdown() !== null ? " New Year's week, and the creaky floorboards are already rehearsing the celebration — root beer floats raised at midnight." : ""}</p>
      <button class="big-btn" id="pub-order">🍺 Order a root beer float · 3 🪙</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="pub-listen">🎶 Listen to a song</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just people-watching</button></div>`);
    $("#pub-order").addEventListener("click", () => {
      addCoins(3);
      markDone("puborder");
      sfx.buy();
      toast("🍺 A towering root beer float with a frothy crown — the Huether does it best!");
      closeModal();
    });
    $("#pub-listen").addEventListener("click", () => {
      toast("🎶 The trio strikes up an old folk tune — you tap your foot until the last note fades.");
      beep(392, 0.12, "triangle"); beep(494, 0.12, "triangle", 0.04, 0.14); beep(587, 0.16, "triangle", 0.04, 0.28);
      heartBurst(inside.px, IFEET - 130);
    });
    $("#rok").addEventListener("click", closeModal);
  }

  /* ---------------- Café 1842 — inside the Huether (round 103) ---------------- */
  function openCafe1842() {
    showModal(`<div class="result"><div class="big-emoji">☕🏛️</div>
      <h2>☕ Café 1842 — inside the Huether</h2>
      <p class="mini-sub">59 King St N · the corner of King & Princess · (519) 886-3350 — the Huether's in-house café: <b>coffee, lattes, fresh-baked pastries, and a relaxed atmosphere</b> — perfect for a quiet meeting or a casual catch-up. The Jazz Room sits adjacent to the lobby and the café: follow the sound of the grand piano.${nyeCountdown() !== null ? " New Year's week: one London Fog, one pastry, and the best view of King Street getting ready for the countdown." : ""}</p>
      <p>🫖 <b>The espresso bar</b> — drip coffee & decaf/caffeinated tea · latte · cappuccino · americano · hot chocolate · <b>mochaccino</b> (hot chocolate with espresso) · chai latte · <b>London Fog</b> · matcha latte (sweetened matcha with steamed milk).</p>
      <p>🧊 <b>Cold &amp; sweet</b> — iced latte <b>$4.65</b> · Iced Capp <b>$3.85</b> (add espresso — <b>EXTREME</b>) · Frappuccino <b>$5.75</b> (espresso, ice cream and flavor) · milkshake <b>$6.35</b> (chocolate or vanilla) · chocolate milk <b>$3.25</b> · soft drinks <b>$2.50</b> · Monster <b>$2.95</b> · juice <b>$2.95</b> · bottled water <b>$1.95</b>.</p>
      <p>🥤 <b>Smoothies</b> — Mango Sunrise <b>$6.85</b> · Matcha Madness <b>$7.25</b> · Strawberry Cyclone <b>$7.25</b> · Nutty Bean <b>$7.25</b> (almond milk, bananas, almond butter, espresso beans, chia seeds) · Chocolate PB Paradise <b>$7.25</b> · Banana Chai <b>$6.85</b> · build-your-own <b>$6.25</b>.</p>
      <p>🥐 <b>And the food</b> — fresh-baked pastries plus café eats: soups, salads and pizzas — while the hotel kitchen claims <b>the best Eggs Benedict in town</b> for breakfast. (The Lion Brewery Restaurant next door handles the pub fare.)</p>
      <p>🕰️ <b>Why "1842"?</b> — in 1842 brewer <b>Wilhelm Rebscher</b> bought this land from <b>Elias Snider</b> and ran Waterloo's first brewery here until 1856; Adam & Christopher Huether took over and renamed it the <b>Lion Brewery</b>. The café is named for the brewery's founding year — the same decade the vaulted cavern under our feet was dug.</p>
      <p>👵 <b>The family fight Sonia won</b> — "Some of us wanted it, some of us didn't, but eventually we won out," says Sonia Adlys of the café's creation. The café keeps the lighter menu — pastries, soups, salads, pizza — against the pub's heartier fare, and the espresso selection got a recent upgrade worth seeking out.</p>
      <p class="tiny">Hours: Sun–Wed 8am–11pm · Thu 8am–midnight · Fri–Sat 8am–1am · (519) 886-3350 · huetherhotel.com.</p>
      ${hoursNote("cafe1842")}
      <button class="big-btn" id="rok">One London Fog, for the piano across the hall.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function openHotel() {
    showModal(`<div class="result"><div class="big-emoji">🏨🍁</div>
      <h2>The Huether Hotel</h2>
      <p class="mini-sub">59 King Street North, at the corner of King & Princess — built 1855 with additions in 1870 and 1880, on the site of Waterloo's first brewery (est. 1842, the Lion Brewery). Today it's a whole village under one historic roof: Café 1842 for espresso and fresh-baked pastries, the Lion Brewery Restaurant pouring 10 house-crafted brews, the Jazz Room for live music, a pool hall and a rooftop patio over King Street — plus that vaulted stone cavern in the basement.</p>
      <p class="tiny">📜 The name game: brewer <b>Wilhelm Rebscher</b> bought the land from <b>Elias Snider</b> in <b>1842</b> and ran Waterloo's first brewery here until 1856; <b>Adam &amp; Christopher Huether</b>, fresh from Germany, took over and renamed it the <b>Lion Brewery</b>. In the 1880s the hotel kept <b>40 well-lighted rooms and seven parlours — $1 a night</b>. Christopher died in 1898; <b>Theresa Kuntz</b> bought it at auction, it became the <b>Ewald House</b> (1911) and then Albert Snyder's <b>Hotel Kent</b> (1934), until the <b>Adlys family</b> restored her in 1953 and the Huether name came back in 1987 — heritage-designated in 1988. ☎ (519) 886-3350.</p>
      <button class="big-btn" id="in-hotel">🚪 Step into the lobby</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="hotel-breakfast">🥞 Breakfast at the Huether</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="hotel-cafe">☕ Café 1842 — the real menu &amp; the name's story</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="hotel-story">📜 Hear the hotel's stories</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just admiring the bricks</button></div>`);
    $("#in-hotel").addEventListener("click", () => enterInterior("hotel"));
    $("#hotel-cafe").addEventListener("click", openCafe1842);
    $("#hotel-breakfast").addEventListener("click", () => {
      const st = GameAPI.state;
      if (!st.done.huetherBreakfast) {
        st.done.huetherBreakfast = true; GameAPI.save();
        addCoins(2);
        sfx.buy();
        showModal(`<div class="result"><div class="big-emoji">🥞🍁</div>
          <h2>Pancakes at the Huether!</h2>
          <p>A tower of buttermilk pancakes with local maple syrup, served with a side of King Street people-watching. The 1905 tea radio plays something swingy.</p>
          <p class="payout">+2 🪙 — you tipped the breakfast staff with change from the bus.</p>
          <button class="big-btn" id="rok">Delicious!</button></div>`);
        $("#rok").addEventListener("click", closeModal);
      } else {
        toast("🥞 The Huether breakfast nook saves you your usual table. Pancakes, obviously.");
        closeModal();
      }
    });
    $("#hotel-story").addEventListener("click", () => {
      const st = GameAPI.state;
      if (!st.done.huetherStory) {
        st.done.huetherStory = true; GameAPI.save();
        addCoins(2);
        sfx.buy();
        showModal(`<div class="result"><div class="big-emoji">🏨📜</div>
          <h2>Over a century of King Street</h2>
          <p>The desk clerk leans in: "1842 — brewer Wilhelm Rebscher builds Waterloo's first brewery on this land. The Huether family takes over and names it the Lion Brewery. 1855 — the hotel rises; 1870 and 1880 — the additions, the buff brick and that Victorian façade with its mansard roof and dormers. 1953 — the Adlys family restores her to her original glory. And the name game never stopped — Ewald House in 1911, Hotel Kent in 1934, Huether again in 1987. In the 1880s she kept 40 well-lighted rooms and seven parlours, a dollar a night. Every brick has a story."</p>
          <p class="payout">+2 🪙 — the clerk's grandfather used to say stories pay their own way.</p>
          <button class="big-btn" id="rok">Fascinating!</button></div>`);
        $("#rok").addEventListener("click", closeModal);
      } else {
        toast("📜 The desk clerk saves you the corner armchair for story hour. Tonight: the night the organ player came to town.");
        closeModal();
      }
    });
    $("#rok").addEventListener("click", closeModal);
  }

  function openMill() {
    showModal(`<div class="result"><div class="big-emoji">🌾🏛️</div>
      <h2>Abraham Erb Grist Mill</h2>
      <p class="mini-sub"><b>The original:</b> Waterloo's founder <b>Abraham Erb</b> — a Mennonite who arrived in 1806 — built the settlement's first industry here: a grist mill on Beaver Creek in <b>1816</b>, its <b>18-foot mill wheel</b> turning grain for farmers who drove from miles around. It was called <b>“the best mill site west of the Grand River”</b> — and while their wheat was ground, they lingered in the basement by the great fireplace, trading news and deals. The mill stood on <b>King Street, north of the Public Square</b> — the site of today's Abe Erb brewpub — and its creek, <b>Laurel Creek</b>, still flows under Waterloo Public Square.</p>
      <p class="mini-sub"><b>The Snider years:</b> Jacob C. Snider took ownership in <b>1829</b>, and <b>four generations of the Snider family</b> ran the mill into the late 1920s — then the foundations were blasted away. A few stones and the old fireplace may still lie buried beneath the backfill.</p>
      <p class="mini-sub"><b>The building you see:</b> a <b>replica raised in 1997</b> on the bank of Silver Lake at Caroline Street N — the lake began as Erb's 1816 mill pond. Its <b>12-foot water wheel</b> turns beside walls of <b>1840s hand-hewn elm, cherry &amp; maple</b>, field stones recovered from barns of the same era, and handmade basswood tables — donated materials valued near <b>$50,000</b>. Today the mill hosts weddings, events and photo shoots, and serves as the meeting point for guided heritage tours.</p>
      ${mysteryClueLeft("mill") ? '<button class="big-btn" id="my-mill">🔍 Ask about the missing scrapbook page</button><div style="height:8px"></div>' : ""}
      <button class="big-btn" id="in-mill">🚪 Step inside the mill</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Admire it from outside</button></div>`);
    /* prompt 11: the miller remembers something white breaking loose by the creek */
    const myMill = $("#my-mill");
    if (myMill) myMill.addEventListener("click", () => { giveClue("mill"); openMill(); });
    $("#in-mill").addEventListener("click", () => enterInterior("mill"));
    $("#rok").addEventListener("click", closeModal);
  }

  /* ---------------- shared UI: modal, toast, coins, objectives ---------------- */
  let modalCleanup = null;
  function showModal(html) { cancelWalk(); keys.left = keys.right = false; $("#modal-body").innerHTML = html; $("#modal").hidden = false; }
  function closeModal() {
    if (modalCleanup) { modalCleanup(); modalCleanup = null; }
    $("#modal").hidden = true; $("#modal-body").innerHTML = "";
  }

  /* ---------------- tiny sound effects (WebAudio, no files) ---------------- */
  let audioCtx = null;
  function beep(freq, dur = 0.09, type = "sine", vol = 0.045, delay = 0) {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const t0 = audioCtx.currentTime + delay;
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = type; o.frequency.value = freq;
      g.gain.setValueAtTime(vol, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(t0); o.stop(t0 + dur + 0.02);
    } catch (e) { /* audio unavailable — fine */ }
  }
  const sfx = {
    coin: () => { beep(880, 0.08); beep(1318, 0.12, "sine", 0.04, 0.08); },
    hit: () => beep(660, 0.07, "triangle"),
    miss: () => beep(196, 0.12, "square", 0.03),
    buy: () => { beep(523, 0.08); beep(659, 0.08, "sine", 0.04, 0.09); beep(784, 0.14, "sine", 0.04, 0.18); },
    trophy: () => { [523, 659, 784, 1046].forEach((f, i) => beep(f, 0.16, "sine", 0.05, i * 0.14)); },
  };

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), Math.max(1800, Math.min(9000, 1200 + String(msg).length * 55)));
  }

  function addCoins(n) {
    const st = GameAPI.state;
    st.coins += n; st.earned = (st.earned || 0) + Math.max(n, 0);
    if (st.earned >= 40) st.done.earned = true;
    GameAPI.save(); updateHUD();
    if (n > 0) {
      toast(`+${n} 🪙`); sfx.coin();
      const hc = $("#hud-coins");
      if (hc) { hc.classList.remove("coin-pop"); void hc.offsetWidth; hc.classList.add("coin-pop"); }
    }
  }

  function spend(n) { GameAPI.state.coins -= n; GameAPI.save(); updateHUD(); }

  function markDone(id) {
    const st = GameAPI.state;
    if (!st.done[id]) { st.done[id] = true; GameAPI.save(); }
    updateHUD();
  }

  function updateHUD() {
    const st = GameAPI.state;
    $("#hud-coins").textContent = `🪙 ${st.coins}`;
    const objs = [
      ["cafe", "☕ Nail the latte art at King St. Café"],
      ["busker", "🎷 Jam with the busker at Public Square"],
      ["market", "🍅 Finish the market scavenger hunt"],
      ["farm", "🐄 Feed the animals at Eby Farm"],
      ["ion", "🚊 Solve the ION memory match"],
      ["bus", "🚌 Ride GRT Route 7 to Public Square"],
      ["seven", "🥐 Visit Seven Shores Community Cafe"],
      ["earned", "🪙 Earn 40 coins in total"],
      ["collection", "👑 Buy the full Uptown Collection"],
      ["quests", "🗺️ Complete all three Uptown quests"],
      ["deco", "🛋️ Decorate your room at 85 Albert St"],
      ["rain", "☔ Experience a rainy day in Uptown"],
      ["friend", "🥮 Make a new Uptown bestie"],
      ["dogtricks", "🐶 Teach the pup all four tricks"],
      ["explore6", "🗺️ Stroll all six districts of Uptown"],
      ["finds", "🕵️ Uncover all " + FINDS.length + " street secrets"], /* round 51: count-driven, like the badge */
    ];
    if (GameAPI.state.winter) objs.splice(7, 0, ["skate", "⛸️ Land a spin at the Winterloo rink"]);
    $("#objectives").innerHTML = objs.map(([id, label]) =>
      `<li class="${st.done[id] ? "done" : ""}">${st.done[id] ? "✅" : "⬜"} ${label}</li>`).join("");
    /* prompt 11: while the mystery runs, the scrapbook lives in the objectives panel */
    if (st.mystery && st.mystery.step >= 1) {
      const li = document.createElement("li");
      li.id = "obj-scrapbook";
      li.className = "scrapbook";
      li.textContent = `📖 Scrapbook — ${st.mystery.clues.length}/6 clues found`;
      li.addEventListener("click", openScrapbook);
      $("#objectives").appendChild(li);
    }
  }

  function checkTrophy() {
    const st = GameAPI.state;
    if (COLLECTION_IDS.every((id) => st.unlocked.includes(id))) {
      markDone("collection");
      if (!st.done.trophyShown) {
        st.done.trophyShown = true; GameAPI.save();
        showModal(`<div class="trophy"><div class="cup">🏆</div>
          <h2>Uptown Champion!</h2>
          <p>You collected the full Uptown Waterloo outfit — the Uptown Cap, Market Tote and Maple Scarf. The whole neighbourhood is impressed!</p>
          <p class="tiny">Keep strolling, keep earning, and show off your look in the Studio. 🎨</p></div>`);
        confetti();
        sfx.trophy();
        return true;
      }
    }
    return false;
  }

  function confetti() {
    const box = document.createElement("div");
    box.className = "confetti";
    const cols = ["#ef476f", "#ffd166", "#06d6a0", "#4cc9f0", "#9a68e0"];
    for (let i = 0; i < 50; i++) {
      const s = document.createElement("span");
      s.style.left = Math.random() * 100 + "%";
      s.style.background = cols[i % cols.length];
      s.style.animationDelay = Math.random() * 0.8 + "s";
      box.appendChild(s);
    }
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 3600);
  }

  /* ---------------- mini-game: timing bar (café & busker) ---------------- */
  function playTiming(cfg) {
    let round = 0, hits = 0, zone = 0.2 + Math.random() * 0.5, marker = 0, dirn = 1, active = true;
    const draw = () => {
      showModal(`<h2>${cfg.emoji} ${cfg.title}</h2>
        <p class="mini-sub">${cfg.howto}</p>
        <div class="timing">
          <div class="tbar"><div class="tzone" style="left:${zone * 100}%;width:16%"></div><div class="tmarker" id="tmark"></div></div>
          <div class="tinfo"><span id="tround">Round ${round + 1}/${cfg.rounds}</span><span id="tscore">Hits: ${hits}</span></div>
          <button class="big-btn" id="tgo">${cfg.verb}!</button>
        </div>`);
      const mark = $("#tmark");
      let lastTs = 0;
      const step = (ts) => {
        if (!active || !mark.isConnected) return;
        const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0;
        lastTs = ts;
        marker += dirn * cfg.speed * dt;
        if (marker > 1) { marker = 1; dirn = -1; } if (marker < 0) { marker = 0; dirn = 1; }
        mark.style.left = `calc(${marker * 100}% - 5px)`;
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      modalCleanup = () => { active = false; };
      $("#tgo").addEventListener("click", () => {
        if (!active) return;
        const inZone = marker >= zone && marker <= zone + 0.16;
        if (inZone) { hits++; toast("✨ Nice!"); sfx.hit(); } else { toast("Oops!"); sfx.miss(); }
        round++;
        if (round >= cfg.rounds) {
          active = false;
          const bonus = hits === cfg.rounds ? cfg.bonus : 0;
          const earned = hits * cfg.per + bonus;
          addCoins(earned);
          markDone(cfg.flag);
          showModal(`<div class="result"><div class="big-emoji">${cfg.resultEmoji}</div>
            <h2>${hits === cfg.rounds ? "Perfect performance!" : hits > 1 ? "Solid effort!" : "Rough round…"}</h2>
            <p>${hits}/${cfg.rounds} hits ${bonus ? `+ ${cfg.bonus} bonus!` : ""}</p>
            <p class="payout">${earned > 0 ? `You earned ${earned} 🪙` : "No coins this time — try again!"}</p>
            <button class="big-btn" id="rok">OK</button></div>`);
          $("#rok").addEventListener("click", () => { closeModal(); if (cfg.onDone) cfg.onDone(hits, earned); });
        } else {
          zone = 0.12 + Math.random() * 0.6;
          draw();
        }
      });
    };
    draw();
  }

  /* ---------------- Seven Shores Community Cafe ---------------- */
  const SEVEN_MENU = [
    ["🍳", "The Urban Farmer", "$14 · Three free-range eggs your style, peameal bacon, 7-grain toast and a side of seasonal fruit."],
    ["🍳", "Uptown Omelette", "$14 · Eggs with old cheddar and your choice of spinach, mushroom, ham, tomato or red pepper. 7-grain toast + fruit."],
    ["🥞", "Buttermilk Pancakes", "$14 · Three fluffy pancakes with rich maple syrup and seasonal fruit. Vegan gluten-free pancakes too!"],
    ["🥮", "Sticky Buns", "Baked in-house daily. The smell alone is worth the visit!"],
    ["🥢", "Fresh Spring Rolls", "$16 · Four rice paper rolls — carrot, mango, red pepper, green onion, purple cabbage, cilantro + spicy Thai sauce."],
    ["🍲", "Soup of the Day", "$8 / $12 · Changes on a regular basis — always comforting, always local."],
  ];

  /* the REAL Seven Shores menu, straight from the community cafe */
  const SEVEN_FULL_MENU = {
    "🍳 Breakfast (until 3pm)": [
      ["The Urban Farmer", "$14", "3 free-range eggs your style, peameal bacon, 7-grain toast, seasonal fruit"],
      ["Breakfast Burrito", "$14", "Eggs, red peppers, sautéed mushrooms, ham, old cheddar, salsa, sour cream"],
      ["Uptown Omelette", "$14", "Eggs + old cheddar with spinach, mushroom, ham, tomato or red pepper"],
      ["Buttermilk Pancakes", "$14", "Three fluffy pancakes, maple syrup, seasonal fruit (vegan GF too!)"],
      ["Egg & Old Cheddar", "$6", "Fried egg, yogurt dressing, old cheddar on an English muffin"],
      ["Oatmeal", "$10", "Cinnamon, fruit, nutty granola, maple syrup drizzle, side of milk"],
      ["Toast", "$5", "Buttered 7-grain toast with organic almond butter or homemade jam"],
      ["Bagelwich", "$14", "Toasted Poppy's bagel, peameal, avocado, fried egg, sriracha mayo, cheddar, tomato & spinach"],
      ["Toasted Bagel & Cream Cheese", "$9", "Buttered bagel, cream cheese, jam or salsa"],
      ["Kids Pancakes", "$9", "Kids-sized pancakes + a Kuji juice box"],
    ],
    "🥗 Lunch (until 3pm — features change every few weeks)": [
      ["Soup of the Day", "$8/$12", "Always local, always comforting"],
      ["Mexican Corn & Black Bean Salad", "$9/$13", "Greens, peppers, grape tomatoes, corn, black beans, toasted pumpkin seeds"],
      ["Chicken, Brie, Cranberry Kaiser", "$17", "Roasted chicken, brie, baby spinach, cranberry sage mayo"],
      ["Avocado Tempeh Goat Cheese Wrap", "$17", "Avocado, goat cheese, tempeh bacon, tomato, greens, balsamic glaze"],
      ["Turkey Red Pepper Wrap", "$17", "Turkey, havarti, lettuce, tomato, red pepper pesto mayo"],
      ["Veggie Burger", "$17", "Black bean + red pepper burger, flavour changes weekly"],
      ["Fresh Spring Rolls", "$16", "Four rice paper rolls with spicy Thai dipping sauce"],
      ["Grilled Cheese", "$13.50", "Cheddar, havarti on cheese bread — the childhood classic, only cheesier"],
      ["—", "", "Every lunch main is served with your choice of soup, salad or kettle chips"],
    ],
    "🧊 Cold Drinks": [
      ["Iced Latte", "$5.00", "Espresso over ice with creamy organic milk"],
      ["Hitchhiker Lemonade", "$4.00", "The house refresher — sweet, citrusy, cold"],
      ["Kuji Juice Box", "$2.65", "The kids' favourite, straight from the fridge"],
    ],
    "🥮 Baked Goods (in-house daily)": [
      ["Muffin", "$3.75", "Flavour changes daily — regular & gluten-free"],
      ["Scone", "$3.75", "Flavour changes daily — regular & gluten-free"],
      ["Loaf Slice", "$3.75", "Flavour changes daily — always vegan!"],
      ["Cookie", "$3.30", "M&M Sunbutter · Ginger Molasses · Cranberry Oatmeal"],
      ["GF/V Granola Bars", "$3.75", "GF oats, coconut, almonds, cranberries, maple syrup"],
      ["Sticky Buns", "—", "The famous ones. Baked in-house every single day."],
    ],
    "☕ Hot Drinks (fairly traded)": [
      ["Drip Coffee / Tea", "$2.85", "Freshly brewed, community-approved"],
      ["Americano / Espresso", "$3.75", ""],
      ["Cappuccino / Flat White", "$4.65", "With creamy organic milk"],
      ["Cortado", "$4.50", ""],
      ["Latte", "$5.00", "Ask about the lavender & cardamom lattes!"],
    ],
  };

  function openSeven() {
    const draw = (served) => {
      if (served) {
        showModal(`<div class="result"><div class="big-emoji">${served[0]}💛</div>
          <h2>${served[1]} — enjoy!</h2>
          <p class="mini-sub">${served[2]}</p>
          <p class="payout">+3 🪙 — worth every penny, and the staff are always a friendly face.</p>
          <button class="big-btn" id="seven-again">Order something else</button>
          <div style="height:8px"></div>
          <button class="big-btn" id="rok">Thanks — see you next time!</button></div>`);
        $("#seven-again").addEventListener("click", () => draw(null));
        $("#rok").addEventListener("click", closeModal);
        return;
      }
      showModal(`<div class="result"><div class="big-emoji">🥐☕</div>
        <h2>Seven Shores Community Cafe</h2>
        <p class="mini-sub">Community-owned since 2007 · 10 Regina St N · locally sourced, fairly traded, always a friendly face.${GameAPI.state.rain ? " ☔ Rainy day? The coziest excuse for a sticky bun." : ""}</p>
        <p>What can I get you?</p>
        ${SEVEN_MENU.map((m, i) => `<button class="big-btn seven-order" data-i="${i}">${m[0]} ${m[1]}</button>`).join("")}
        <div style="height:8px"></div>
        <button class="big-btn" id="seven-takeout" ${GameAPI.state.coins < 2 ? "disabled" : ""}>🥮 Buns to go · 2 🪙${GameAPI.state.buns ? ` — carrying ${GameAPI.state.buns}` : ""}</button>
        <div style="height:8px"></div>
        <button class="big-btn" id="seven-shift">💼 Work a shift behind the counter</button>
        <div style="height:8px"></div>
        <button class="big-btn" id="seven-fullmenu">📜 The full menu — breakfast, lunch, bakes & drinks</button>
        <div style="height:8px"></div>
        <button class="big-btn" id="seven-bakecase">🥖 Peek in the bake case</button>
        <div style="height:8px"></div>
        <button class="big-btn" id="seven-mic">🎤 Open mic night</button>
        <div style="height:8px"></div>
        <button class="big-btn" id="in-seven">🚪 Step inside the cafe</button>
        <div style="height:8px"></div>
        <button class="big-btn" id="rok">Just browsing</button></div>`);
      document.querySelectorAll(".seven-order").forEach((btn) =>
        btn.addEventListener("click", () => {
          const item = SEVEN_MENU[+btn.dataset.i];
          addCoins(3);
          markDone("seven");
          sfx.buy();
          draw(item);
        }));
      $("#seven-takeout").addEventListener("click", () => {
        if (GameAPI.state.coins < 2) return;
        spend(2);
        GameAPI.state.buns++;
        GameAPI.save(); updateHUD();
        sfx.buy();
        toast("Sticky buns to go! 🥮 Gift one to any local — talk to them and use the gift button!");
        draw(null);
      });
      $("#seven-shift").addEventListener("click", () => { closeModal(); openShift(); });
      $("#seven-fullmenu").addEventListener("click", () => {
        showModal(`<div class="result"><div class="big-emoji">📜🥐</div>
          <h2>Seven Shores — the real menu</h2>
          <p class="mini-sub">10 Regina St N · community-owned since 2007 · open Mon–Fri 7am–5pm, Sat & Sun 8am–4pm · kitchen closes at 3pm daily · breakfast until 3pm, lunch features change every few weeks · mains come with your choice of soup, salad or kettle chips.</p>
          <div style="max-height:340px;overflow-y:auto;text-align:left">${Object.entries(SEVEN_FULL_MENU).map(([sec, items]) => `<h3 style="margin:10px 0 4px;color:#588157">${sec}</h3>${items.map((it) => `<p style="margin:3px 0"><b>${it[0]}</b> <span style="color:#b07f4f">${it[1]}</span>${it[2] ? `<br><span style="font-size:12px;opacity:.8">${it[2]}</span>` : ""}</p>`).join("")}`).join("")}</div>
          <div style="height:10px"></div>
          <button class="big-btn" id="seven-back">↩️ Back to the counter</button>
          <div style="height:8px"></div>
          <button class="big-btn" id="rok">Thanks — see you next time!</button></div>`);
        $("#seven-back").addEventListener("click", () => draw(null));
        $("#rok").addEventListener("click", closeModal);
      });
      $("#seven-bakecase").addEventListener("click", () => {
        const st = GameAPI.state;
        if (!st.done.bakeCase) {
          st.done.bakeCase = true; GameAPI.save();
          addCoins(1);
          toast("🥖 The bake case glows like a jewellery store: cardamom buns, oat-maple cookies, and one sticky bun with your name on it. +1 🪙 — the staff insisted.");
        } else {
          const lines = [
            "🥖 Fresh from the oven: something cinnamon and dangerous.",
            "🥖 The day-old shelf is a bargain — and the best-kept secret on King Street.",
            "🥖 A croissant so flaky the whole counter goes quiet.",
            "🥖 Regulars swear by the apple cheddar roll — flaky, salty, sweet. Beat someone to it.",
          ];
          toast(lines[bakeI % lines.length]); bakeI++;
        }
        closeModal();
      });
      $("#seven-mic").addEventListener("click", () => {
        closeModal();
        playTiming({ emoji: "🎤", title: "Open Mic Night — Seven Shores", verb: "Sing",
          howto: "The Thursday open mic! One song at a time — land each note right in the green zone and the whole cafe is your audience.",
          rounds: 3, per: 1, bonus: 3, speed: 1.9, flag: "openMic", resultEmoji: "🎤💛",
          onDone: (hits) => toast(hits === 3 ? "🎤 Standing ovation! Someone requests an encore. The regulars are already tearing up." : "🎤 The cafe applauds politely — open mic night is the brave kind of wonderful.") });
      });
      $("#in-seven").addEventListener("click", () => enterInterior("seven"));
      $("#rok").addEventListener("click", closeModal);
    };
    draw(null);
  }

  /* ---------------- Watami Sushi — 14 King St N ---------------- */
  const WATAMI_MENU = [
    ["🍣", "California Roll", "Crab, cucumber, avocado — the classic that started it all."],
    ["🌶️", "Spicy Tuna Roll", "Chopped tuna, spicy mayo, scallion — rolled to order."],
    ["🔥", "Dynamite Roll", "Tempura bits and spicy sauce, torched right at the bar."],
    ["🐉", "Red Dragon Roll", "Salmon and avocado draped over a dynamite roll — the red one."],
    ["👑", "Watami on King Roll", "The house signature — assorted raw fish, mayo, crab meat & tobiko."],
    ["🍱", "Chicken Teriyaki Bento", "Teriyaki chicken, stir-fried vegetables & mixed rice — $17."],
    ["🍜", "Salmon Don", "Chef-marinated salmon with ikura over mixed rice — $27."],
    ["🍮", "Tofu Cheesecake", "Silky, light and famously not too sweet — the famous finale."],
  ];
  const WATAMI_FULL_MENU = {
    "Hand rolls & maki": [
      ["California Roll", "$10", "Crab stick, cucumber, avocado — the classic"],
      ["Rice Paper Roll", "$12", "Spicy salmon, avocado, crab, shrimp tempura & lettuce"],
      ["Jade Roll", "$12", "Crab, avocado, tobiko & salmon wrapped in cucumber"],
      ["Futo Maki", "$12", "Avocado, cucumber, yellow radish, yam tempura"],
      ["Mango Tango Roll", "$16", "Avocado & cucumber wrapped in fresh mango"],
      ["Ginger Wasabi Roll", "$18", "Ginger, wasabi, cucumber & tobiko wrapped in salmon"],
      ["Ice & Fire Roll", "$19", "Shrimp tempura & crab topped with baked red snapper"],
      ["Baked Scallop Roll", "$19", "Seared scallop with creamy mayo & mushrooms"],
      ["Salmon Crunch Roll", "$19", "Deep-fried roll: crab, salmon, tobiko & spicy mayo"],
      ["Watami on King Roll", "$19", "House signature — assorted raw fish, mayo, crab & tobiko"],
      ["Dynamite Roll", "$19", "Tempura shrimp, tobiko, avocado, lettuce & mayo"],
      ["Black Dragon Roll", "$16", "Dynamite roll topped with BBQ eel & avocado"],
      ["Green Dragon Roll", "$19", "Dynamite roll topped with avocado"],
      ["Red Dragon Roll", "$18", "Dynamite roll topped with salmon & avocado"],
      ["Las Vegas Roll (5 pc)", "$19", "Deep-fried: avocado, cream cheese, crab & assorted fish"],
    ],
    "Bento boxes (lunch only — all with miso soup & salad)": [
      ["Kid's Bento", "$14", "The crowd-pleaser for little hands"],
      ["Garden Select Bento", "$17", "6 pc avocado cucumber roll + stir-fried vegetables"],
      ["Chicken Teriyaki Bento", "$17", "Stir-fried mix vegetables & mixed rice"],
      ["Salmon Teriyaki Bento", "$17", ""],
      ["Katsu Bento", "$17", "Pork cutlet"],
      ["Tempura Bento", "$18", "Shrimp tempura & vegetable tempura"],
      ["Unagi Bento", "$19", "Torched BBQ eel"],
      ["Maki Bento", "$20", "Salmon maki, California roll & shrimp tempura roll"],
      ["Salmon Lover Bento", "$22", "Salmon maki, sashimi & sushi — all salmon"],
      ["Mix Bento", "$23", "Assorted sashimi, sushi & salmon maki"],
      ["Traditional Nigiri Bento", "$24", "8 pc assorted sushi & 6 pc salmon maki"],
      ["Sashimi Bento", "$26", "12 pc assorted sashimi with mixed rice"],
    ],
    "Donburi bowls": [
      ["Salmon Don", "$27", "Chef-marinated salmon with ikura & mixed rice — the house donburi"],
    ],
    "Entrées & noodles": [
      ["Chicken Katsu", "$25", "Panko-fried chicken cutlet"],
      ["Fish Bowl", "$32", "The chef's seafood bowl"],
      ["Shioyaki Set", "$28", "Salt-grilled fish set meal"],
      ["Seafood Yakimeshi", "$29", "Stir-fried seafood rice"],
      ["Yaki Udon", "$16", "Stir-fried udon noodles"],
      ["Soup Udon", "$16", "Udon noodles in hot broth"],
      ["Stir Fry Veg Set", "$18", "Vegetarian stir-fry set"],
    ],
    "Small plates (beginners)": [
      ["Miso Shiru", "$4", "Miso soup with mixed mushrooms"],
      ["Goma Wakame", "$5", "Seaweed salad with sesame"],
      ["Edamame", "$6", "Steamed soybeans with sea salt"],
      ["Takowasa", "$8", "Marinated octopus with wasabi stem"],
      ["Deep Fried Tako Yaki", "$9", "Fried octopus bits with radish"],
      ["Gyoza", "$12", "Pork & shrimp dumplings — soup or fried"],
      ["Chicken Karaage", "$12", "Soy-marinated Japanese fried chicken"],
      ["Watami Green Salad", "$12", "Salad mix with avocado"],
    ],
    "Sushi & sashimi": [
      ["Nigiri Selection (3 pc)", "$10", ""],
      ["Nigiri Set (8 pc + tuna toro maki)", "$44", ""],
      ["Salmon Oshizushi", "$18", "Pressed salmon over seasoned rice"],
      ["Saba Oshizushi", "$18", "Pressed mackerel"],
      ["Shiro Maguro Carpaccio", "$16", "Seared albacore with ponzo & scallion"],
      ["Salmon Carpaccio", "$17", ""],
      ["Sashimi Selection", "$46", "9 pc chef's selection"],
    ],
    "Sweets & drinks": [
      ["Tofu Cheesecake", "$8", "The famous light finale"],
      ["Green Tea / Lemon Tea", "$3", ""],
      ["Ramune", "$4", "The marble-soda classic"],
      ["Cold Sake (21+)", "$9", "Ask the bar for this week's pour"],
    ],
    "Hours": [
      ["Monday", "closed", ""],
      ["Tuesday – Thursday", "12 – 9:30 pm", ""],
      ["Friday – Saturday", "12 – 10 pm", ""],
      ["Sunday", "12 – 9 pm", ""],
    ],
  };

  function openWatami() {
    const draw = (served) => {
      if (served) {
        showModal(`<div class="result"><div class="big-emoji">${served[0]}🍣</div>
          <h2>${served[1]} — itadakimasu!</h2>
          <p class="mini-sub">${served[2]}</p>
          <p class="payout">+3 🪙 — rolled fresh, served with a bow.</p>
          <button class="big-btn" id="watami-again">Order something else</button>
          <div style="height:8px"></div>
          <button class="big-btn" id="rok">Thanks — arigatou!</button></div>`);
        $("#watami-again").addEventListener("click", () => draw(null));
        $("#rok").addEventListener("click", closeModal);
        return;
      }
      showModal(`<div class="result"><div class="big-emoji">🍣🏮</div>
        <h2>Watami Sushi — 14 King St N</h2>
        <p class="mini-sub">Uptown's sushi & sake bar at 14 King St N: hand rolls, bento, donburi and the famous tofu cheesecake — rolled right in front of you at the bar. Open Tue–Thu 12–9:30pm, Fri–Sat 12–10pm, Sun 12–9pm (Mondays: closed).</p>
        <p>What can I get you?</p>
        ${WATAMI_MENU.map((m, i) => `<button class="big-btn watami-order" data-i="${i}">${m[0]} ${m[1]}</button>`).join("")}
        <div style="height:8px"></div>
        <button class="big-btn" id="watami-fullmenu">📜 The full menu — rolls, bento, donburi & more</button>
        <div style="height:8px"></div>
        <button class="big-btn" id="in-watami">🚪 Step inside the sushi bar</button>
        <div style="height:8px"></div>
        <button class="big-btn" id="rok">Just browsing</button></div>`);
      document.querySelectorAll(".watami-order").forEach((btn) =>
        btn.addEventListener("click", () => {
          const item = WATAMI_MENU[+btn.dataset.i];
          addCoins(3);
          markDone("watami");
          sfx.buy();
          draw(item);
        }));
      $("#watami-fullmenu").addEventListener("click", () => {
        showModal(`<div class="result"><div class="big-emoji">📜🍣</div>
          <h2>Watami Sushi — the real menu</h2>
          <p class="mini-sub">14 King St N · Watami Sushi &amp; Sake Bar · hand rolls, bento, donburi, sashimi · the bar seats are the best seats on King Street. Open Tue–Thu 12–9:30pm, Fri–Sat 12–10pm, Sun 12–9pm — closed Mondays.</p>
          <div style="max-height:340px;overflow-y:auto;text-align:left">${Object.entries(WATAMI_FULL_MENU).map(([sec, items]) => `<h3 style="margin:10px 0 4px;color:#c0392b">${sec}</h3>${items.map((it) => `<p style="margin:3px 0"><b>${it[0]}</b> <span style="color:#b07f4f">${it[1]}</span>${it[2] ? `<br><span style="font-size:12px;opacity:.8">${it[2]}</span>` : ""}</p>`).join("")}`).join("")}</div>
          <div style="height:10px"></div>
          <button class="big-btn" id="watami-back">↩️ Back to the counter</button>
          <div style="height:8px"></div>
          <button class="big-btn" id="rok">Thanks — arigatou!</button></div>`);
        $("#watami-back").addEventListener("click", () => draw(null));
        $("#rok").addEventListener("click", closeModal);
      });
      $("#in-watami").addEventListener("click", () => enterInterior("watami"));
      $("#rok").addEventListener("click", closeModal);
    };
    draw(null);
  }

  function watamiHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King Street"),
      { x: 200, emoji: "🥢", label: "Chopstick practice", fn: () => {
          playTiming({ emoji: "🥢", title: "Chopstick Challenge", verb: "Pick",
            howto: "Pick up the edamame without dropping it — tap right in the green zone, three times in a row. The chef is watching (lovingly).",
            rounds: 3, per: 1, bonus: 2, speed: 2.0, flag: "chopsticks", resultEmoji: "🥢✨",
            onDone: (hits) => toast(hits === 3 ? "🥢 Not a single edamame lost! The chef nods — the highest honour at the sushi bar." : "🥢 A few edamame escaped, but your chopstick form is improving. The chef encourages another go.") });
        } },
      { x: 300, emoji: "🪑", label: "Take a seat at the sushi bar", fn: () => {
        /* round 278: in NYE week the counter seats are the best seats in the house */
        toast(nyeCountdown() !== null
          ? "🪑 The sushi bar at Watami in New Year's week: best seat on King Street, and the whole year seems to want a seat at the counter — every roll made fresh, right in front of you."
          : "🪑 The sushi bar at Watami: watch every roll get made right in front of you. Best seat on King Street.");
          heartBurst(inside.px, IFEET - 120);
          beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
        } },
      { x: 365, emoji: "🍙", label: "Watch a roll take shape", fn: () => {
        /* round 218: the rolling station between the bar seat and the slicing board */
        const l = [
          "🍙 Bamboo mat, seasoned rice, one firm press — the roll takes shape right in front of you. Best seat on King Street.",
          "🍙 The chef rolls with quiet economy: nori shining, rice packed even, knife work precise. Precision is the whole philosophy.",
          "🍙 You try to imitate the roll. The chef laughs — kindly — and squares the last turn. Your roll is officially 'rustic.'",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(587, 0.06, "triangle"); beep(700, 0.08, "triangle", 0.04, 0.08);
      } },
      { x: 430, emoji: "👨‍🍳", label: "Watch the chef slice", fn: () => {
          toast("👨‍🍳 The chef slices a log of salmon so thin it turns to light. Precision is the whole philosophy here.");
          heartBurst(inside.px, IFEET - 120);
          beep(587, 0.07, "triangle"); beep(784, 0.08, "triangle", 0.04, 0.08);
        } },
      { x: 495, emoji: "🍵", label: "Pour the green tea", fn: () => {
          /* round 119: the tea service between the slicing board and the counter */
          /* round 315: New Year's week — the tea travels one more pour */
          if (nyeCountdown() !== null) {
            toast("🍵 New Year's week at the Watami counter: the tea travels further than expected — poured for the whole bar at once, because every seat on King Street is part of the toast.");
            beep(659, 0.06, "sine");
            return;
          }
          const l = [
            "🍵 The teapot at the sushi bar: pour for your neighbour, and your neighbour pours for you. That's the way. Uptown manners, Japanese precision.",
            "🍵 Green tea, poured slow — the chef refills your cup before you notice it's empty. The bar sees everything.",
            "🍵 You pour the tea for the whole counter at once. Someone at the end says arigato. The tea travels further than expected.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(659, 0.06, "sine");
        } },
      { x: 560, emoji: "🍣", label: "Order at the counter", fn: () => openWatami() },
      { x: 612, emoji: "🫖", label: "Share this two-top", fn: () => shareTable("watami") },
      { x: 660, emoji: "🍲", label: "Warm miso break", fn: () => {
          if (!st.done.watamiMiso) {
            st.done.watamiMiso = true; GameAPI.save();
            addCoins(1);
            toast("🍲 A small bowl of miso with real dashi — warm, salty, perfect. 'Uptown warmth,' the chef says. +1 🪙");
          } else {
            toast("🍲 The miso pot keeps warm for whoever needs it. That's the sushi bar way.");
            sfx.hit();
          }
        } },
      { x: 720, emoji: "🍮", label: "Tofu cheesecake counter", fn: () => {
          toast("🍮 Tofu cheesecake — Watami's famous light-for-dessert. Silky, mild, dangerously good. $8 well spent.");
          heartBurst(inside.px, IFEET - 120);
          beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
        } },
    ];
  }

  /* ---------------- Daldongnae Korean BBQ — 51 King St N ---------------- */
  const DALDONGNAE_MENU = [
    ["🥓", "Pork Belly (Samgyeopsal)", "Thick-cut classic — sizzle, dip in sesame oil, wrap it up."],
    ["🥩", "Beef Boneless Short Rib", "The signature: sweet-marinated LA galbi, grilled fast and gone fast."],
    ["🐄", "Wagyu Rib Eye Roll", "Marbled Wagyu, rolled and sliced at the table. A special-occasion grill."],
    ["🍗", "Marinated Chicken Thigh", "Sweet-savoury, forgiving on the grill, beloved by everyone at the table."],
    ["🌱", "Vegan Set", "Marinated veggie cuts — the full table BBQ experience, plant-based."],
    ["🐖", "Pork Jowl (Moksal)", "The locals' favourite: juicy, slightly fatty, perfect with a ssamjang squeeze."],
  ];
  const DALDONGNAE_FULL_MENU = {
    "Pork": [
      ["Pork Belly (Samgyeopsal)", "$20.99", "The classic"],
      ["Thin Sliced Pork Belly", "$20.99", "Grills extra fast"],
      ["Pork Shoulder Butt", "$20.99", ""],
      ["Marinated Pork Shoulder Butt", "$21.99", "Lean and tender with a savoury marinade"],
      ["Pork Belly with Skin", "$20.99", "More chewy and crispy than pork belly"],
      ["Pork Jowl (Moksal)", "$21.99", "Tender and fatty — rich and juicy"],
      ["Pork Skirt", "$22.99", "Herbal seasoning & sesame oil"],
    ],
    "Beef": [
      ["Beef Short Plate", "$23.99", "Thin sliced beef belly — fatty and juicy"],
      ["Rib Finger", "$24.99", "Slender rib strips, herb-seasoned"],
      ["Beef Chuck Steak", "$24.99", "Balance of tenderness and meatiness"],
      ["Beef Hanging Tender", "$25.99", "Meaty and chewy, sesame-oil seasoned"],
      ["Chuck Flap", "$26.99", "Thinly sliced from the shoulder"],
      ["Beef Tenderloin", "$26.99", "Medallion cut — less fat, high meatiness"],
      ["Beef Rib Eye Roll", "$27.99", "Marbled steak — tender and juicy"],
      ["Beef Boneless Short Rib (LA Galbi)", "$30.99", "The signature meat — thin-medium cut, rich marbling"],
      ["Wagyu selections", "$55.99–78.99", "Chuck Steak $55.99 · Tenderloin $69.99 · Rib Eye Roll $78.99 (200g servings)"],
    ],
    "Chicken & vegan": [
      ["Marinated Chicken Thigh", "$21.99", ""],
      ["Vegan Set", "$20.99", "The full table experience, plant-based"],
    ],
    "Included with every BBQ": [
      ["Steamed egg (gyeran-jjim)", "included", "Bubbles around the grill rim"],
      ["Corn cheese", "included", "Sweet corn + melted cheese"],
      ["Lettuce & ssam wraps", "included", "For building the perfect ssam"],
      ["Five seasonal banchan sides", "included", "Refillable, always"],
      ["Doenjang-jjigae soybean stew", "included", "Bubbling in its stone pot"],
    ],
    "Grill sides & extras": [
      ["Assorted Mushroom", "$6.99", "Grill-ready mushrooms"],
      ["Black Tiger Shrimp (5 pc)", "$11.99", "For the grill"],
      ["Marinated Pork Skin", "$15.99", "150g — chewy, smoky, beloved"],
    ],
    "Drinks (all non-alcoholic)": [
      ["Sikhye", "$4.50", "Sweet rice drink, served chilled"],
      ["Sujeonggwa", "$4.50", "Cinnamon punch with pine nut"],
    ],
    "Hours": [
      ["Sunday – Thursday", "12 pm – 12 am", ""],
      ["Friday – Saturday", "12 pm – 1 am", ""],
    ],
    "House rules": [
      ["Minimum 2 servings", "per table", "The table grill starts with at least two orders"],
      ["One serving per person", "", "Your server can manage the grill at first!"],
    ],
  };

  let bbqTable = null; // { meat: [emoji,name,blurb], stage: 1 raw | 2 cooked, ssams: n }

  function bbqGrillArt() {
    if (!bbqTable) return "";
    if (bbqTable.stage === 1) {
      return `<g>
        <rect x="358" y="430" width="30" height="12" rx="5" fill="#f2a0a0" stroke="#d97f7f" stroke-width="1.5" transform="rotate(-8 373 436)"/>
        <rect x="392" y="444" width="32" height="12" rx="5" fill="#f2a0a0" stroke="#d97f7f" stroke-width="1.5" transform="rotate(6 408 450)"/>
        <rect x="366" y="460" width="28" height="11" rx="5" fill="#eda8a8" stroke="#d97f7f" stroke-width="1.5" transform="rotate(-4 380 465)"/>
        <path d="M364 436 h16 M398 450 h18" stroke="#fff" stroke-width="1.6" opacity=".75"/>
      </g>`;
    }
    return `<g>
      <rect x="358" y="430" width="30" height="12" rx="5" fill="#c9772e" stroke="#8a4d1a" stroke-width="1.5" transform="rotate(-8 373 436)"/>
      <rect x="392" y="444" width="32" height="12" rx="5" fill="#d98a3a" stroke="#8a4d1a" stroke-width="1.5" transform="rotate(6 408 450)"/>
      <rect x="366" y="460" width="28" height="11" rx="5" fill="#bf6a24" stroke="#8a4d1a" stroke-width="1.5" transform="rotate(-4 380 465)"/>
      <path d="M362 434 l22 6 M396 448 l24 6 M370 464 l20 5" stroke="#5e3210" stroke-width="2" opacity=".8"/>
      <path d="M352 424 q4 -10 -2 -18 M390 418 q4 -10 -2 -18 M428 424 q4 -10 -2 -18" stroke="#fff" stroke-width="2.5" fill="none" opacity=".55"/>
      <path d="M348 472 q3 -8 0 -14 M432 472 q-3 -8 0 -14" stroke="#f77f00" stroke-width="3" fill="none" opacity=".8"/>
    </g>`;
  }

  function refreshBBQ() {
    if (!inside || inside.id !== "daldongnae") return;
    inside.hotspots = INTERIORS.daldongnae.hotspots();
    const m = document.getElementById("bbq-meat");
    if (m) m.innerHTML = bbqGrillArt();
    promptFor = null;
  }

  function openDaldongnae() {
    const showMain = () => {
      showModal(`<div class="result"><div class="big-emoji">🥓🔥</div>
        <h2>Daldongnae Korean BBQ — 51 King St N</h2>
        <p class="mini-sub">Table-grill Korean BBQ: the grill is built into your table, and every BBQ comes with steamed egg, corn cheese, lettuce, five seasonal sides and soybean stew. House rule: the grill starts with a minimum of 2 servings.</p>
        <p>What's hitting the grill?</p>
        ${DALDONGNAE_MENU.map((m, i) => `<button class="big-btn daldongnae-order" data-i="${i}">${m[0]} ${m[1]}</button>`).join("")}
        <div style="height:8px"></div>
        <button class="big-btn" id="daldongnae-fullmenu">📜 The full BBQ menu — cuts, prices & house rules</button>
        <div style="height:8px"></div>
        <button class="big-btn" id="in-daldongnae">🚪 Step inside the BBQ room</button>
        <div style="height:8px"></div>
        <button class="big-btn" id="rok">Just browsing</button></div>`);
      document.querySelectorAll(".daldongnae-order").forEach((btn) =>
        btn.addEventListener("click", () => {
          const item = DALDONGNAE_MENU[+btn.dataset.i];
          if (bbqTable && bbqTable.stage === 1) { toast("The grill is already sizzling — finish those flips first!"); sfx.miss(); return; }
          bbqTable = { meat: item, stage: 1, ssams: 0 };
          addCoins(3);
          markDone("daldongnae");
          sfx.buy();
          GameAPI.save();
          closeModal();
          refreshBBQ();
          toast(`${item[0]} ${item[1]} hits the grill — SSSSS! ${inside && inside.id === "daldongnae" ? "Head to the grill and flip it." : "Step inside and grill it at