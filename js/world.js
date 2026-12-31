/* =========================================================
   Uptown Waterloo — world mode
   A side-scrolling stroll through an original, hand-drawn
   tribute to Uptown Waterloo, Ontario. All art is original.
   ========================================================= */

(function () {
  const W = 30160, VIEW = 1386, FEET = 560; /* round 76: iPhone-sideways widescreen viewport (2.17:1). Round 87: VIEWW adapts the horizontal field of view to the real screen ratio so phones never letterbox. */
  /* people are drawn to match the doors on the street, and larger inside a room */
  const SCALE = 0.26, ROOM_SCALE = 0.52;
  const $ = (s) => document.querySelector(s);

  let built = false, rafId = null, lastT = 0, modeOn = false;
  const player = { x: 1898, dir: 1 };
  const keys = { left: false, right: false };
  let dogX = 1838, dogDir = 1, mmMarker = null;

  const SPOTS = [
    { id: "home",     x: 1898,  icon: "🏠", label: "Home — 85 Albert St", game: "home" },
    { id: "wpl",      x: 325,  icon: "📚", label: "Waterloo Public Library — 35 Albert St", game: "library" },
    { id: "bike",     x: 650,  icon: "🚲", label: "Willis Wheels — Bike Rental", game: "bike" },
    { id: "bus",      x: 4390, icon: "🚌", label: "GRT Route 7 — Ride the Bus", game: "bus" },
    /* round 145: the street is one true loop (see scripts/street/layout.py): Albert St heading north, down the
       east side of King St, Regina St, then back up the west side of King St and home through Waterloo Park.
       Every building stands beside its real neighbours. */
    { id: "cafe",     x: 9390, icon: "☕", label: "Latte Art at King St. Café", game: "cafe" },
    { id: "boutique", x: 14160, icon: "🛍️", label: "Willis Way Wears — Boutique", game: "shop" },
    { id: "ethels", x: 5360, icon: "🍺", label: "Ethel's Lounge — 114 King St N", game: "ethels" },
    { id: "macgregor", x: 23550, icon: "🏫", label: "MacGregor Public School — 32 Central St", game: "macgregor" },
    { id: "logschool", x: 25030, icon: "🛖", label: "1820 Log Schoolhouse — Waterloo Park", game: "logschool" },
    { id: "roost", x: 22570, icon: "🍸", label: "Roost — 85 King St N", game: "roost" },
    { id: "rebel", x: 6200, icon: "💿", label: "Rebel Rebel Vinyl & Vintage — 78 King St N", game: "rebel" },
    { id: "secondcup", x: 24120, icon: "☕", label: "Second Cup Café — 255 King St N", game: "secondcup" },
    { id: "madras", x: 18240, icon: "🍛", label: "Madras Social — 8 Erb St W (just off King)", game: "madras" },
    { id: "crown", x: 6600, icon: "👑", label: "Crown Bar & Social — 56 King St N", game: "crown" },
    { id: "rosies", x: 17508, icon: "🍔", label: "Rosie's Burgers — 15 King St S, Unit 5", game: "rosies" },
    { id: "plutus", x: 23910, icon: "🥙", label: "Plutus Greek — 247 King St N, Unit 1A", game: "plutus" },
    { id: "longhaul", x: 8502, icon: "💈", label: "The Long Haul Barber Co. — 26 Regina St N", game: "longhaul" },
    { id: "loloan", x: 21245, icon: "🍸", label: "Loloan Lobby Bar — 14 Princess St W, Suite 509", game: "loloan" },
    { id: "leeandme", x: 14434, icon: "🛍️", label: "Lee & Me Boutique — 75 King St S (entrance via Willis Way)", game: "leeandme" },
    { id: "midnightrun", x: 5895, icon: "🌙", label: "Midnight Run Café — 84 King St N", game: "midnightrun" },
    { id: "carryon", x: 7822, icon: "🦸", label: "Carry-On Comics & Books — 32 King St N", game: "carryon" },
    { id: "poppy", x: 20180, icon: "🥯", label: "Poppy's Bagel & Bakery — 35 King St N", game: "poppy" },
    { id: "caesar1858", x: 5724, icon: "🍹", label: "1858 Caesar Bar — 90 King St N", game: "caesar1858" },
    { id: "bell", x: 15820, icon: "🔔", label: "The Waterloo Bell — Bell for Kepler · Public Square", game: "bell" },
    { x: 14680, icon: "📌", label: "Read the community bulletin board", game: "bulletin" }, /* round 71: a board, not a door — no id, no passport stamp */
    { x: 9760, icon: "🐈", label: "Pet the shop cat", game: "shopcat" }, /* round 72: the King Street windowsill cat — also not a door */
    { id: "triad", x: 16710, icon: "🕯️", label: "Triad: Dual, Interface & Reunited — Ann Roberts, 1981 · MISSING", game: "triad" },
    { id: "laureltrail", x: 29130, icon: "🥾", label: "Laurel Trail Trailhead — 8 km along Laurel Creek", game: "laureltrail" },
    { id: "oldfirehall", x: 19770, icon: "🍨", label: "Old Firehall Dessert Café — 35 King St N", game: "oldfirehall" },
    { id: "abeerb", x: 17272, icon: "🍺", label: "Abe Erb — 15 King St S", game: "abeerb" },
    { id: "mortys", x: 4810, icon: "🍗", label: "Morty's Pub — 272 King St N", game: "mortys" },
    { id: "carnegie", x: 950, icon: "🏛️", label: "Carnegie Library — 40 Albert St (1905)", game: "carnegie" },
    { id: "dawb", x: 3030, icon: "🎓", label: "Laurier — Dr. Alvin Woods Building (DAWB)", game: "dawb" },
    { id: "laurier", x: 3580, icon: "🎓", label: "Wilfrid Laurier University — Science Building, 75 University Ave W", game: "laurier" },
    { id: "seven",    x: 8249, icon: "🥐", label: "Seven Shores — 10 Regina St N", game: "seven" },
    { id: "watami",   x: 9165, icon: "🍣", label: "Watami Sushi — 14 King St N", game: "watami" },
    { id: "daldongnae", x: 20775, icon: "🥓", label: "Daldongnae Korean BBQ — 51 King St N", game: "daldongnae" },
    { id: "hotel",    x: 21637, icon: "🏨", label: "Huether Hotel — 59 King St N", game: "hotel" },
    { id: "jazzroom", x: 21991, icon: "🎷", label: "The Jazz Room — inside the Huether, 59 King St N", game: "jazzroom" },
    { id: "mill",     x: 27337, icon: "🌾", label: "Abraham Erb Grist Mill — est. 1816 · replica 1997", game: "mill" },
    { id: "ionride",  x: 16890, icon: "🚊", label: "ION — Ride the Light Rail", game: "ionride" },
    { id: "splash",   x: 26255, icon: "💦", label: "Splash Pad — Waterloo Park", game: "splash" },
    { id: "fish",     x: 26680, icon: "🎣", label: "Silver Lake Dock — Cast a Line", game: "fish" },
    { id: "icecream", x: 14826, icon: "🍦", label: "Four All Ice Cream — 75 King St S · Town Square", game: "icecream" },
    { id: "mural",    x: 29560, icon: "🎨", label: "Laurel Community Mural", game: "mural" },
    { id: "busker",   x: 15660, icon: "🎷", label: "Jam with the Busker — Public Square", game: "busker" },
    { id: "ion",      x: 16530, icon: "🚊", label: "Memory Match at ION Station", game: "memory" },
    { id: "market",   x: 16190, icon: "🍅", label: "Farmers' Market Scavenger Hunt", game: "market" },
    { id: "farm",     x: 25360, icon: "🐄", label: "Eby Farmstead — Feed & Adopt", game: "farmHub" },
    { id: "dogpark", x: 25960,  icon: "🐾", label: "Paws & Reflect Dog Park", game: "dogpark" },
    { id: "books",    x: 15500,  icon: "📚", label: "Chapter & Verse Books — Public Square", game: "books" },
    { id: "cityhall", x: 12735,  icon: "🏛️", label: "Waterloo City Hall — 100 Regina St", game: "cityhall" },
    { x: 15050, icon: "🪑", label: "Marlowe — the fountain-side neighbour", game: "marlowe" }, /* prompt 12: no id — a person, not a passport spot */
    { x: 16360, icon: "🎡", label: "Wheel of Uptown — one free spin a day", game: "wheel" }, /* round 136: no id — a cart, not a passport spot */
    { x: 14600, icon: "🗺️", label: "The Uptown Treasure Hunt — a map on the lamppost", game: "hunt" }, /* round 137: no id — a map, not a passport spot */
    { x: 26780, icon: "🦆", label: "Rock-Paper-Scissors with the Lake Duck", game: "duckrock" }, /* round 139: no id — a duck, not a passport spot */
    { x: 9470, icon: "🔮", label: "Madame Maple reads today's Uptown fortune", game: "fortune" }, /* round 140: no id — a fortune, not a passport spot */
    { x: 12560, icon: "❓", label: "The Uptown Quiz Board — three questions a day", game: "uptownquiz" }, /* round 156: no id — a quiz board, not a passport spot */
    { id: "timhortons", x: 23095, icon: "🍩", label: "Tim Hortons — 109 King St N", game: "timhortons" },
    { id: "starbucks", x: 13905, icon: "🥤", label: "Starbucks — 95 King St S", game: "starbucks" },
    { id: "wordsworth", x: 11615, icon: "📚", label: "Words Worth Books — 96 King St S", game: "wordsworth" },
    { id: "princesstwin", x: 7485, icon: "🎬", label: "Princess Twin Cinemas — 46 King St N", game: "princessTwin" },
    { id: "kiosk",     x: 4535,  icon: "🧭", label: "King St N Directory — walking guide", game: "kioskGuide" },
    { id: "cgarden",  x: 24770,  icon: "🌱", label: "Uptown Community Garden", game: "communityGarden" },
    { id: "kci",      x: 13320,  icon: "🏫", label: "KCI — Kitchener-Waterloo Collegiate & Vocational, 787 King St W", game: "kci" },
    /* prompt 7: the corner that leads to the King Street North scene (no id — not a passport door) */
    { x: 4198, icon: "🧭", label: "King Street North — turn the corner", game: "kingnorth" },
    /* round 145: the street loops, so both sides of King St are here. Each real cross street has a zebra
       crossing to the other side, and the Laurel Trail comes back out at Erb & Albert (no ids: not doors) */
    { x: 4255, icon: "🚸", label: "Cross King St at University Ave", game: "cross", to: 24335 },
    { x: 24335, icon: "🚸", label: "Cross King St at University Ave", game: "cross", to: 4255 },
    { x: 5130, icon: "🚸", label: "Cross King St at Central St", game: "cross", to: 23270 },
    { x: 23270, icon: "🚸", label: "Cross King St at Central St", game: "cross", to: 5130 },
    { x: 7040, icon: "🚸", label: "Cross King St at Princess St", game: "cross", to: 21420 },
    { x: 21420, icon: "🚸", label: "Cross King St at Princess St", game: "cross", to: 7040 },
    { x: 8074, icon: "🚸", label: "Cross King St at Dupont St", game: "cross", to: 19670 },
    { x: 19670, icon: "🚸", label: "Cross King St at Dupont St", game: "cross", to: 8074 },
    { x: 9955, icon: "🚸", label: "Cross King St at Erb St", game: "cross", to: 18085 },
    { x: 18085, icon: "🚸", label: "Cross King St at Erb St", game: "cross", to: 9955 },
    { x: 11725, icon: "🚸", label: "Cross King St at Willis Way", game: "cross", to: 14315 },
    { x: 14315, icon: "🚸", label: "Cross King St at Willis Way", game: "cross", to: 11725 },
    { x: 74, icon: "🥾", label: "Erb & Albert — cut through to the Laurel Trail", game: "cross", to: 30070 },
    { x: 30070, icon: "🏠", label: "The trail loops home — Erb & Albert", game: "cross", to: 74 },
  ];

  const RINK_SPOT = { id: "rink", x: 15230, icon: "⛸️", label: "Winterloo Skates — Public Square", game: "skate" };
  const WINTER_SPOTS = [
    { id: "snowcone", x: 5258, icon: "🍧", label: "Snow Cone Hut — King Street", game: "snowcone" },
    { id: "sled", x: 24585, icon: "🛷", label: "Winterloo Sledding Hill", game: "sled" },
  ];
  const HOLIDAY_SPOT = { id: "holidayMarket", x: 15392, icon: "🎁", label: "Holiday Market — Willis Way", game: "holidayMarket" };

  /* ---------------- prompt 11: quest 4 — The Missing Page (entirely fictional) ----------------
     A page is missing from the neighbourhood scrapbook at the library. Six townspeople
     remember it differently; two of the memories contradict. All text lives in one object. */
  const MYSTERY = {
    clues: {
      library: "📚 The scrapbook's summer-picnic page is gone. Nobody checked it out. The librarian has checked behind the counter twice. Pages don't walk — but out here, they fly.",
      paperboy: "📰 Saw a corner of white paper flutter into the alley behind the news rack Saturday. Picked it up — scrapbook stock, but the picture had blown right off it.",
      mill: "🌾 A girl flying a kite by the creek watched something white break loose and ride the wind toward the trail. 'Kites collect things,' she said. 'This one collected.'",
      ion: "🚊 A rider found a loose page near the platform doors and tucked it into the scrapbook herself — 'it looked lonely.' The librarian says it was already half-lost when it arrived.",
      mural: "🎨 A kid painting the new panel swears the wind pinned a white page to the easel overnight. This one had a drawn maple leaf — no picnic photo. Different page, maybe?",
      busker: "🎷 A loose page landed on the music stand mid-set. 'Looked like a story page,' said the busker. 'I played two whole songs before the wind came back for it.'",
    },
    endings: {
      kite: { title: "🪁 The Kite's Delivery",
        text: "The kite carried the picnic page over the trail; a kid at the mural taped it to the easel as a 'found flag,' and it rode home with a paper kite stuck to it. What this version leaves out: the stops at the ION platform and the music stand.",
        page: "the picnic page, framed with a paper kite 🪁" },
      wind: { title: "🌬️ The Wind's Long Errand",
        text: "The wind carried the page all over town — alley, station, music stand, mural — and everyone along the way tucked it somewhere safe before passing it on. What this version leaves out: who set the page loose. The kite is nowhere in this telling.",
        page: "the picnic page with a hand-drawn wind map 🌬️" },
      joke: { title: "📖 The Scrapbook's Joke",
        text: "Nothing was ever lost. A helper folded the picnic page into a paper boat and floated it down the creek as a prank; the boat came back water-stained, and the page went home. What this version leaves out: the blank corner and the painted leaf — those were always something else.",
        page: "the water-stained page, framed like a relic 📖" },
    },
  };

  /* the mystery starts once the first three quests are done (qIdx 3+) */
  function mysteryEnsure() {
    const st = GameAPI.state;
    if (st.qIdx >= 3 && st.mystery && st.mystery.step === 0 && !st.mystery.guess) {
      st.mystery.step = 1; GameAPI.save(); updateQuestUI(); updateHUD();
    }
  }
  function mysteryActive() {
    const st = GameAPI.state;
    return !!(st.mystery && st.mystery.step >= 1 && !st.mystery.guess);
  }
  function mysteryClueLeft(key) {
    return mysteryActive() && !GameAPI.state.mystery.clues.includes(key);
  }
  function giveClue(key, quiet) {
    const st = GameAPI.state;
    if (!mysteryClueLeft(key)) return false;
    st.mystery.clues.push(key); GameAPI.save();
    sfx.hit();
    if (!quiet) {
      const extra = st.mystery.clues.length === 4 ? " … Four clues now — the librarian at the library wants to hear your theory!" : "";
      toast(MYSTERY.clues[key] + extra);
    }
    updateQuestUI(); updateHUD();
    return true;
  }

  function openScrapbook() {
    const st = GameAPI.state;
    const clues = st.mystery.clues;
    showModal(`<div class="result"><div class="big-emoji">📖🔍</div>
      <h2>The neighbourhood scrapbook</h2>
      <p class="mini-sub">${clues.length ? "Clues found, in the order you found them:" : "No clues yet. Ask around Uptown — the library, the paperboy, the Grist Mill, the ION, the mural, the busker."}</p>
      ${clues.map((k, i) => `<p class="mini-sub"><b>${i + 1}.</b> ${MYSTERY.clues[k]}</p>`).join("")}
      ${st.mystery.guess ? `<p class="payout">Your ending: ${MYSTERY.endings[st.mystery.guess].title} — ${MYSTERY.endings[st.mystery.guess].page} hangs at home.</p>`
        : clues.length >= 4 ? `<p class="tiny">That's ${clues.length} clues — enough for a theory. Tell the librarian at 35 Albert St what you think happened.</p>` : ""}
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Close the scrapbook</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function openMysteryEndings() {
    showModal(`<div class="result"><div class="big-emoji">📖🔍</div>
      <h2>The Missing Page — your theory</h2>
      <p class="mini-sub">You've gathered ${GameAPI.state.mystery.clues.length} clues. The librarian listens, then asks: "So — what do you think happened to the page?" Pick the version that fits. None is wrong.</p>
      <button class="big-btn" id="my-e-kite">🪁 The kite carried it</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="my-e-wind">🌬️ The wind carried it all over town</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="my-e-joke">📖 It was the scrapbook's joke</button>
      <div style="height:8px"></div>
      <button class="big-btn small" id="rok">Not yet — more clues first</button></div>`);
    $("#my-e-kite").addEventListener("click", () => chooseEnding("kite"));
    $("#my-e-wind").addEventListener("click", () => chooseEnding("wind"));
    $("#my-e-joke").addEventListener("click", () => chooseEnding("joke"));
    $("#rok").addEventListener("click", closeModal);
  }

  function chooseEnding(id) {
    const st = GameAPI.state;
    st.mystery.guess = id; st.mystery.step = 2; GameAPI.save();
    markDone("mystery");
    const e = MYSTERY.endings[id];
    confetti(); sfx.trophy();
    showModal(`<div class="trophy"><div class="cup">📖✨</div>
      <h2>${e.title}</h2>
      <p>${e.text}</p>
      <p class="payout">A new page hangs at home — ${e.page}. Look for it on the main-floor wall at 85 Albert St.</p>
      <button class="big-btn" id="rok">The end? 🎉</button></div>`);
    $("#rok").addEventListener("click", closeModal);
    updateQuestUI();
  }

  /* ---------------- quest system ---------------- */
  function questSpots() {
    mysteryEnsure();
    const st = GameAPI.state, out = [];
    if (st.qIdx === 0 && st.qStep === 1) out.push({ x: 15960, icon: "🐈", label: "Bitsy is hiding here!", qid: "cat", mid: "qm-cat" });
    if (st.qIdx === 1) {
      if (!st.qPages.includes("ion")) out.push({ x: 16458, icon: "🎵", label: "A music page!", qid: "page-ion", mid: "qm-ion" });
      if (!st.qPages.includes("mill")) out.push({ x: 27496, icon: "🎵", label: "A music page!", qid: "page-mill", mid: "qm-mill" });
      if (!st.qPages.includes("home")) out.push({ x: 2070, icon: "🎵", label: "A music page!", qid: "page-home", mid: "qm-home" });
    }
    if (st.qIdx === 2 && st.winter && st.qSnow < 3) out.push({ x: 1330, icon: "⛄", label: "Build the Snow King", qid: "snow", mid: "qm-snow" });
    /* prompt 11: while the mystery runs, the library is the place to bring theories */
    if (mysteryActive()) out.push({ x: 325, icon: "📖", label: "Ask about the missing page", qid: "mystery", mid: null });
    return out;
  }

  function questMarkers() {
    const m = (id, x, e, cy = 440) => `<g id="${id}" class="qmarker" style="display:none"><circle cx="${x}" cy="${cy}" r="25" fill="rgba(255,255,255,.82)" stroke="#ffd166" stroke-width="3"/><text x="${x}" y="${cy + 10}" text-anchor="middle" font-size="26">${e}</text></g>`;
    return m("qm-cat", 15960, "🐈") + m("qm-ion", 16458, "🎵") + m("qm-mill", 27496, "🎵") +
      m("qm-home", 2070, "🎵") + m("qm-snow", 1330, "⛄", 330) +
      /* prompt 5: a gently bobbing arrow over the neighbour until quest 1 starts */
      `<g id="qm-neighbour" style="display:none"><text x="1640" y="${FEET - 176}" text-anchor="middle" font-size="26">👇</text></g>`;
  }

  function questBannerText() {
    mysteryEnsure();
    const st = GameAPI.state;
    if (st.qIdx === 0 && st.qStep === 0) return "👋 Your neighbour looks worried — say hello, just left of your door";
    if (st.qIdx === 0 && st.qStep === 1) return "🧶 Quest 1 · Bitsy Got Loose — find Bitsy 🐈 near the Farmers' Market";
    if (st.qIdx === 0 && st.qStep === 2) return "🧶 Quest 1 · Bitsy Got Loose — bring Bitsy home to 85 Albert St 🏠";
    if (st.qIdx === 1) return `🎵 Quest 2 · The Lost Sheet Music — pages found: ${st.qPages.length}/3 (ION station · Grist Mill · Albert St)`;
    if (st.qIdx === 2) return st.winter
      ? `⛄ Quest 3 · The Snow King — snow packed: ${st.qSnow}/3 at the Carnegie Green gazebo`
      : "⛄ Quest 3 · The Snow King — wait for Winterloo ❄ (toggle the season!)";
    if (st.dogQ === 1) return "🐶 A Good Doggo's Day — show the pup the busker at Public Square 🎷";
    if (st.dogQ === 2) return "🐶 A Good Doggo's Day — visit Seven Shores for a pup-sized treat 🥐";
    /* prompt 11: quest 4 — The Missing Page */
    if (mysteryActive()) return `📖 The Missing Page — a page is gone from the neighbourhood scrapbook at the library (${st.mystery.clues.length}/6 clues) — ask around Uptown`;
    return null;
  }

  function updateQuestUI() {
    mysteryEnsure();
    const st = GameAPI.state;
    const active = new Set(questSpots().map((q) => q.mid));
    for (const id of ["qm-cat", "qm-ion", "qm-mill", "qm-home", "qm-snow"]) {
      const el = document.getElementById(id);
      if (el) el.style.display = active.has(id) ? "" : "none";
    }
    const nb = document.getElementById("qm-neighbour");
    if (nb) nb.style.display = (st.qIdx === 0 && st.qStep === 0) ? "" : "none";
    const banner = $("#quest-banner");
    if (banner) {
      const txt = questBannerText();
      if (txt) {
        banner.textContent = txt; banner.hidden = false;
        /* prompt 5: quest 3 in summer — offer the season switch right in the banner */
        if (st.qIdx === 2 && !st.winter) {
          const b = document.createElement("button");
          b.className = "banner-winter";
          b.textContent = "❄ Turn on Winterloo";
          b.addEventListener("click", () => {
            const s2 = GameAPI.state;
            s2.winter = !s2.winter; GameAPI.save();
            updateSeasonUI(); updateHUD(); updateQuestUI();
            toast(s2.winter ? "❄️ Winterloo! The Public Square rink is open…" : "☀️ Hello again, summer!");
          });
          banner.appendChild(b);
        }
      } else { banner.textContent = ""; banner.hidden = true; }
    }
  }

  function npcDialog(i) {
    const d = npcDialogBase(i);
    const st = GameAPI.state;
    /* prompt 8: an evening line for the three night-owl townspeople, only when
       they would otherwise say their ordinary greeting */
    if (st.clockOn && (st.clockMin >= 1080 || st.clockMin < 360)) {
      const ev = EVENING_NPCS[i];
      if (ev && ev.line && d.text === NPCS[i].text) d.text = ev.line;
    }
    const f = (st.friends && st.friends[i]) || 0;
    if (st.buns > 0 && f < 3) d.gift = { label: "Gift a sticky bun 🥮", fn: () => giftBun(i) };
    return d;
  }

  /* round 57: every local receives a sticky bun in their own words */
  const BUN_REACTIONS = [
    "🥮 The neighbour holds the bun like a trophy. 'For me? On Albert Street nobody turns down a sticky bun.'",
    "🥐 The foodie inspects the bun like a critic — then approves. 'Seven Shores quality. Suspiciously local.'",
    "🎪 The Square regular splits the imaginary bun in half — one for you, one for the bandstand.",
    "🚊 'Bun on the platform?' The ION regular checks the departure board and decides the train can wait.",
    "🦆 The lake walker offers the first bite to a duck. The duck declines, on principle.",
    "🌾 The mill regular nods slowly. 'Tastes like history with butter. 1816 would approve.'",
    "📰 The paperboy catches the bun mid-route. 'Extra! Local hero leaves a trail of crumbs. Scoop.'",
    "🎧 The bandmate logs the bun as rehearsal fuel. 'We'll name a song after it. Maybe two.'",
    "🏃 The jogger checks their watch: 'Cool-down bun. Technically part of the training plan.'",
    "🧪 Dr. Sperling files the bun under 'field research.' The kettle files under 'essential.'",
    "🎓 The student leaves the DAWB for exactly one bun. Study break: declared, official, sweet.",
  ];

  /* round 58: and the bestie finale — three buns deep, every local says it their own way */
  const BUN_BESTIE = [
    "🥮 'Three buns! You're family now,' says the neighbour, already setting out the good teacups. Number 85's porch just got two more chairs.",
    "🥐 'Three buns deep,' the foodie declares, 'and you know the queue is a scam.' The window booth by the King Street view is yours by acclamation.",
    "🎪 'Third bun!' The Square regular waves over the bandstand crew — there will be a small spontaneous celebration, and you are conducting it.",
    "🚊 'Three buns,' says the ION regular, stamping your transit card with unofficial approval. 'Consider yourself a lifelong local.'",
    "🦆 'Three buns,' says the lake walker — and this time the duck accepts the first bite. It is the highest honour Silver Lake confers.",
    "🌾 'Third time,' says the mill regular, nodding slowly. 'The water wheel would be proud. You're part of the history files now.'",
    "📰 'Extra! Extra!' shouts the paperboy — third bun confirmed. Your photo runs on the back page. Slightly blurry. Extremely flattering.",
    "🎧 'Okay,' says the bandmate, 'the song is finished. It's about you. It's called 'Three Buns.' Debut at the Busker Carnival — front row, obviously.'",
    "🏃 'Third bun,' says the jogger, stretching it out. 'Training plan complete. The bench by the lake is yours now — the view is better with company.'",
    "🧪 'Three buns,' says Dr. Sperling, opening a fresh notebook page. 'Hypothesis confirmed: the way to an Uptown heart is through baked goods. Kettle's on.'",
    "🎓 'Three buns,' says the student, closing the laptop with great seriousness. 'Study break extended indefinitely. You are officially my favourite person on campus.'",
  ];

  function giftBun(i) {
    const st = GameAPI.state;
    if (st.buns <= 0) return;
    st.buns--;
    st.friends[i] = (st.friends[i] || 0) + 1;
    const f = st.friends[i];
    GameAPI.save(); updateHUD();
    heartBurst(NPCS[i].x, FEET - 130);
    beep(523, 0.08); beep(659, 0.1, "sine", 0.04, 0.09);
    closeModal();
    if (f >= 3) {
      addCoins(5);
      markDone("friend");
      sfx.trophy();
      showModal(`<div class="trophy"><div class="cup">🥮💛</div>
        <h2>Uptown Besties!</h2>
        <p>${BUN_BESTIE[i] || `${NPCS[i].emoji} is thrilled — three sticky buns deep! "The way to the heart is through baked goods," they laugh.`}</p>
        <p class="payout">+5 🪙 — a new Uptown friendship!</p>
        <button class="big-btn" id="rok">Cheers to community!</button></div>`);
      $("#rok").addEventListener("click", closeModal);
      confetti();
    } else {
      toast(BUN_REACTIONS[i] ? BUN_REACTIONS[i] + ` (${f}/3 toward besties)` : `${NPCS[i].emoji} beams with joy! (${f}/3 toward besties)`); /* round 57 */
    }
  }

  let bakeI = 0;
  let gardenI = 0;
  let rareI = 0;
  function npcDialogBase(i) {
    const st = GameAPI.state;
    const def = NPCS[i];
    const base = { emoji: def.emoji, text: def.text };
    const save = () => GameAPI.save();

    /* prompt 10: a fully funded neighbourhood project gives its townspeople a new line */
    const proj = PROJECTS.find((p) => p.npc === i);
    if (proj && st.projects && st.projects[proj.id] >= proj.cost) base.text = proj.line;

    if (i === 1) { // the Seven Shores regular on King St.
      const bakes = [
        "🥐 Today's bake: cardamom buns, still warm from the oven — the whole King St. sidewalk smells like a holiday.",
        "🥮 The sticky buns are glazed with local honey. The queue out the door is a compliment.",
        "🍪 Fresh today: oat-and-maple cookies, baked for the Laurel Trail walkers.",
      ];
      const line = bakes[bakeI % bakes.length]; bakeI++;
      return { ...base, action: { label: "🥐 Ask about today's bake", fn: () => { toast(line); closeModal(); beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08); } } };
    }

    if (i === 0) { // the neighbour at 85 Albert St
      if (st.qIdx === 0 && st.qStep === 0) return { ...base, action: { label: "Start the search!", fn: () => { st.qStep = 1; save(); updateQuestUI(); closeModal(); toast("Quest started: Bitsy Got Loose 🧶"); } } };
      if (st.qIdx === 0 && st.qStep === 1) return { ...base, text: "Bitsy? Oh! She's probably sniffing around the Farmers' Market — look for something orange glowing near the stalls!" };
      if (st.qIdx === 0 && st.qStep === 2) return { ...base, emoji: "😻", text: "BITSY! You actually found her?! Oh, thank you, neighbour! Please — take these coins, and stay for tea sometime.", action: { label: "Accept 8 🪙", fn: () => { addCoins(8); st.qIdx = 1; st.qStep = 0; save(); updateQuestUI(); updateHUD(); closeModal(); } } };
      if (st.qIdx === 1) return { ...base, text: "The busker's sheet music blew all across Uptown in the wind! The station by the ION, the old Grist Mill, even my own porch — check everywhere and bring the pages back to my friend at Public Square." };
      if (st.qIdx === 2) {
        if (!st.winter) return { ...base, text: "The Snow King can only be built in winter, friend. Toggle the season and he'll be the coolest ruler Carnegie Green has ever seen! ❄" };
        if (st.qSnow === 0) return { ...base, emoji: "👑", text: "Every Winterloo we build the Snow King at the Carnegie Green gazebo! Pack three rounds of snow at the gazebo and he'll reign over Uptown. Will you help?", action: { label: "Build the Snow King!", fn: () => { st.qStep = 1; save(); updateQuestUI(); closeModal(); toast("Quest started: The Snow King ⛄"); } } };
        if (st.qSnow < 3) return { ...base, text: `More snow at the gazebo! We're at ${st.qSnow}/3 rounds. He's taking shape!` };
      }
      if (st.qIdx === 3) {
        if (!st.pet) return { ...base, text: "All three quests done, neighbour! One thing this street still needs: a puppy. Adopt one at Eby Farm and come back — I know just the outing." };
        if (st.dogQ === 0) return { ...base, emoji: "🐶", text: "Word on King Street is the pup learned ALL four tricks! Take them out on the town — show them the busker at Public Square, then treat them to Seven Shores. Trust me, the whole street will gather.", action: { label: "Take the pup on the town!", fn: () => { st.dogQ = 1; save(); updateQuestUI(); closeModal(); toast("Side quest started: A Good Doggo's Day 🐶"); } } };
        if (st.dogQ === 1) return { ...base, text: "Off to Public Square! Walk up close to the busker by the fountain and they'll notice the pup." };
        if (st.dogQ === 2) return { ...base, text: "Now for the important part: Seven Shores on King Street. The staff have a special something for well-behaved pups." };
        if (st.dogQ === 3) return { ...base, emoji: "🎉", text: "The busker jingle, a bun from Seven Shores — the whole street is talking about your doggo! Please, take these coins.", action: { label: "Accept 12 🪙", fn: () => { addCoins(12); st.dogQ = 4; save(); updateQuestUI(); updateHUD(); closeModal(); confetti(); sfx.trophy(); showModal(`<div class="trophy"><div class="cup">🐶</div><h2>A GOOD DOGO'S DAY!</h2><p>Busker jingle at Public Square, a sticky bun at Seven Shores, and the coziest pup in all of Uptown Waterloo. Best. Side quest. Ever.</p><button class="big-btn" id="rok">Good doggo! 🐾</button></div>`); $("#rok").addEventListener("click", closeModal); } } };
      }
      if (st.winter) return { ...base, emoji: "🎄", text: "Winterloo at number 85! The tree's going up, the market's open on Willis Way, and Carnegie Green smells like cocoa.", action: { label: "🎄 Ask about holiday cheer", fn: () => {
          const l = [
            "🎄 Neighbour wisdom: the best carol is the one slightly off-key, sung with the whole family.",
            "🎄 The Winter Market on Willis Way wraps gifts for anyone who visits — the neighbour vouches for you personally.",
            "🎄 Number 85's tree tradition: one ornament per year the street did something kind. This year it's stacked higher than ever.",
          ];
          toast(l[gardenI % l.length]); gardenI++; closeModal();
        } } };
    }
    if (i === 2) { // friend at Public Square
      if (st.qIdx === 1 && st.qStep === 0) return { ...base, emoji: "🎼", text: "Shh — it's the busker! His sheet music blew away in the wind and he can't play a single note without it. Pages are scattered near the ION station, the Grist Mill, and down on Albert St. Find all 3 and bring them back to me!", action: { label: "Start the search!", fn: () => { st.qStep = 1; save(); updateQuestUI(); closeModal(); toast("Quest started: The Lost Sheet Music 🎵"); } } };
      if (st.qIdx === 1 && st.qStep === 1 && st.qPages.length < 3) return { ...base, text: `You have ${st.qPages.length} of 3 pages! Check the glow near the ION station, the Grist Mill, and my neighbour's porch on Albert St.` };
      if (st.qIdx === 1 && st.qPages.length === 3) return { ...base, emoji: "🎼", text: "ALL THREE PAGES?! You're a miracle worker. The busker is going to play all night! Please, take these coins.", action: { label: "Hand over the pages · 12 🪙", fn: () => { addCoins(12); heartBurst(2200, 430); st.qIdx = 2; st.qStep = 0; save(); updateQuestUI(); updateHUD(); closeModal(); } } };
      if (st.night) return { ...base, emoji: "🎷", text: "Jazz night at Public Square! The busker's got the music back, the string lights are glowing, and the whole square smells like popcorn. Stick around — this set is good." };
    }

    if (i === 3) { // the ION local on the platform
      const l = [
        /* round 281: in NYE week the transit tip is the one everyone needs */
        ...(nyeCountdown() !== null ? ["🚊 New Year's week tip: GRT runs extended service on the 31st — routes 7, 8, 12, 51, 53, 61, 201, 202, 204, 205, 206 and the 302 ION bus. Ride uptown, ride home, no scramble."] : []),
        "🚊 Fun fact: the ION runs on electricity — quiet, smooth, zero exhaust. The whole corridor just glides.",
        "🚊 The platform doors ding the friendliest ding in Waterloo Region. You could set your watch to it.",
        "🚊 Want the coziest way to see Uptown? Ride the ION and watch King Street slide by the window.",
        "🚊 Winter hack: the warmest ION stop is the one right next to the hot chocolate at Seven Shores. Science.",
      ];
      return { ...base, action: { label: "🚊 Ask for transit tips", fn: () => { toast(l[gardenI % l.length]); gardenI++; closeModal(); } } };
    }
    if (i === 4) { // the Silver Lake local
      const l = [
        /* round 323: in NYE week the lake has one more secret */
        ...(nyeCountdown() !== null ? ["🦆 New Year's week tip: the lake keeps the year's secrets under the ice — and the ducks are counting down to midnight in perfect formation. Don't tell them they're showing off."] : []),
        "🦆 Silver Lake tip: the ducks have a favourite bench. Sit anywhere else and they will absolutely judge you.",
        "🛶 The boardwalk at sunset is the best 200 metres in Waterloo Park. Golden light, gentle ripples, zero rush.",
        "🌊 Legend says if you skip one stone THREE times, the lake grants a very small, very reasonable wish.",
        "🦆 Winter tip: the ducks huddle near the warm outflow pipe and pretend they invented the idea.",
      ];
      return { ...base, action: { label: "🦆 Ask for lake secrets", fn: () => { toast(l[gardenI % l.length]); gardenI++; closeModal(); } } };
    }
    if (i === 5) { // the Grist Mill historian
      const l = [
        /* round 323: in NYE week the mill marks the year too */
        ...(nyeCountdown() !== null ? ["🌾 New Year's week at the mill: the wheel keeps turning the way it has since 1816 — slow, patient, and unbothered by the calendar. Every year is just another revolution."] : []),
        "🌾 The millstone grinds the way it did in 1816 — slow, patient, and it makes the best flour in the region. Probably.",
        "🏛️ Abraham Erb founded Waterloo and built this mill first. Everything else — the streets, the shops, the sticky buns — followed.",
        "⚙️ On a windy day the weather vane spins like it's showing off. Bring a coat; the creek breeze is real.",
        "📜 The mill is older than Canada itself — it watched Confederation happen and never once creaked about it.",
      ];
      return { ...base, action: { label: "🌾 Ask for mill history", fn: () => { toast(l[gardenI % l.length]); gardenI++; closeModal(); } } };
    }
    if (i === 9) { // Dr. Sperling — Science Building lawn, Albert St
      const l = [
        /* round 324: in NYE week the hypothesis writes itself */
        ...(nyeCountdown() !== null ? ["🧪 New Year's week hypothesis: all of uptown is a study in celebration — sample size: everyone. The kettle in the Science Building office stays on for the countdown."] : []),
        "🧪 Citizen science 101: you, your backyard and a question — that's a real study. My 2025 paper was literally kids skating on backyard ice.",
        "🔬 Place-based learning: the best classroom in Uptown is outside — Silver Lake, the Grist Mill, even this lawn under the laurels.",
        "🌍 I've classroomed in Ontario, England and Tanzania — same kids, same curiosity, three continents.",
        "🫖 The kettle's on in my Science Building office, third floor. Bring a question, leave with a hypothesis.",
      ];
      return { ...base, action: { label: "🧪 Ask about her science", fn: () => { toast(l[gardenI % l.length]); gardenI++; closeModal(); } } };
    }
    if (i === 6) { // the paperboy on King Street
      /* prompt 11: while the mystery runs, the paperboy remembers the white corner */
      if (mysteryClueLeft("paperboy")) {
        return { emoji: def.emoji, text: MYSTERY.clues.paperboy, action: { label: "📰 Thanks! (and help toss papers)", fn: () => {
          giveClue("paperboy", true);
          playTiming({ emoji: "📰", title: "Paper Round Helper", verb: "Toss",
            howto: "The Saturday round! Toss each Uptown Times onto the right doorstep — three deliveries, perfect arc, no wind blows.",
            rounds: 3, per: 1, bonus: 3, speed: 1.7, flag: "papers", resultEmoji: "📰" });
        } } };
      }
      return { ...base, action: { label: "📰 Help toss papers", fn: () => {
        playTiming({ emoji: "📰", title: "Paper Round Helper", verb: "Toss",
          howto: "The Saturday round! Toss each Uptown Times onto the right doorstep — three deliveries, perfect arc, no wind blows.",
          rounds: 3, per: 1, bonus: 3, speed: 1.7, flag: "papers", resultEmoji: "📰" });
      } } };
    }
    return base;
  }

  function handleQuest(qid) {
    const st = GameAPI.state;
    if (qid === "cat") {
      st.qStep = 2; GameAPI.save();
      beep(660, 0.08); beep(880, 0.1, "sine", 0.04, 0.09);
      showModal(`<div class="result"><div class="big-emoji">🐈💛</div>
        <h2>Gotcha, Bitsy!</h2>
        <p>You scoop up the orange cat from behind the tomato crates. She purrs like a tiny engine.</p>
        <p class="mini-sub" style="margin-top:8px">Carry her home — 85 Albert St, first house on the left. Your neighbour will be thrilled!</p>
        <button class="big-btn" id="rok">Off we go</button></div>`);
      $("#rok").addEventListener("click", closeModal);
      updateQuestUI();
    } else if (qid.startsWith("page-")) {
      const p = qid.slice(5);
      if (!st.qPages.includes(p)) st.qPages.push(p);
      if (st.qPages.length === 3) st.qStep = 2;
      GameAPI.save(); sfx.hit();
      showModal(`<div class="result"><div class="big-emoji">🎵</div>
        <h2>A music page!</h2>
        <p>Found ${st.qPages.length}/3 pages of the busker's sheet music.</p>
        <p class="mini-sub" style="margin-top:8px">${st.qPages.length === 3 ? "That's all of them! Bring them to your friend at Public Square." : "Keep searching — the ION, the Mill, and Albert St are the known spots."}</p>
        <button class="big-btn" id="rok">Keep going</button></div>`);
      $("#rok").addEventListener("click", closeModal);
      updateQuestUI(); updateHUD();
    } else if (qid === "snow") {
      st.qSnow = Math.min(3, st.qSnow + 1);
      GameAPI.save();
      if (st.qSnow < 3) {
        sfx.hit();
        showModal(`<div class="result"><div class="big-emoji">⛄</div>
          <h2>Snow packed! (${st.qSnow}/3)</h2>
          <p>The Snow King is taking shape at the gazebo. ${3 - st.qSnow} more round${3 - st.qSnow > 1 ? "s" : ""} to go!</p>
          <button class="big-btn" id="rok">More snow!</button></div>`);
        $("#rok").addEventListener("click", closeModal);
      } else {
        st.qIdx = 3;
        addCoins(10);
        markDone("quests");
        sfx.trophy();
        showModal(`<div class="trophy"><div class="cup">👑⛄</div>
          <h2>Long live the Snow King!</h2>
          <p>The Snow King reigns over Carnegie Green — crown, scarf and all. The whole street is applauding, and so is your neighbour.</p>
          <p class="payout">You earned 10 🪙 and completed all three Uptown quests!</p>
          <p class="tiny">🌟 UPTOWN HERO 🌟 — every quest done: Bitsy, the sheet music, and the Snow King.</p>
          <button class="big-btn" id="rok">All in a day's stroll</button></div>`);
        $("#rok").addEventListener("click", closeModal);
        confetti();
      }
      UptownWorld.refresh();
      updateQuestUI(); updateHUD();
    } else if (qid === "mystery") {
      /* prompt 11: the library is where the missing page is heard about — and where theories land */
      openLibrary();
    }
  }

  /* round 117: Dr. Erin Sperling — drawn from her photo: long dark hair with a
     soft part, warm open smile, rosy cheeks, charcoal coat, lavender floral
     scarf and small stud earrings. */
  /* Sylvia Hoang, program assistant in Laurier's Department of Communication Studies. A plain, friendly
     figure in Laurier purple, not a portrait: change the numbers here to change how Sylvia looks */
  const SYLVIA = { skin: 1, hairStyle: 11, hairColor: 1, eyes: 0, brows: 0, mouth: 0, blush: true,
    top: "jacket", topColor: 6, bottom: "jeans", bottomColor: 8, shoes: "flats", shoeColor: 10, extra: "none", bg: 0 };
  const STUDENT = { skin: 3, hairStyle: 8, hairColor: 0, eyes: 0, brows: 0, mouth: 0, blush: false,
    top: "hoodie", topColor: 6, bottom: "jeans", bottomColor: 5, shoes: "sneakers", shoeColor: 7, extra: "backpack", bg: 0 };
  const SPERLING = { skin: 1, hairStyle: 2, hairColor: 0, eyes: 0, brows: 0, mouth: 1, blush: true,
    top: "jacket", topColor: 8, bottom: "jeans", bottomColor: 8, shoes: "boots", shoeColor: 10,
    extra: "floralScarf", bg: 0 };

  /* round 118: Stella — teaches art at KCI, drawn to order: long, a-bit-wavy
     brown hair, blue eyes, long dress. */
  const STELLA = { skin: 1, hairStyle: 11, hairColor: 1, eyes: 0, brows: 0, mouth: 0, blush: true,
    top: "dress", topColor: 6, bottom: "none", bottomColor: 8, shoes: "flats", shoeColor: 9,
    extra: "none", eyeColor: "#4a90d9", bg: 0 };

  const NPCS = [
    { x: 1640, emoji: "👋", text: "Hi neighbour! Albert Street is one of the loveliest streets in Uptown — beautiful old homes, and Carnegie Green with its gazebo is perfect for a picnic. Number 85 definitely has the best porch on the street!" },
    { x: 8179, emoji: "🥐", text: "That's Seven Shores — a community-owned cafe at 10 Regina St N! They bake sticky buns in-house every day and source as local as they can. Grab a booth, people-watch King Street, and say hi to the staff!" },
    { x: 15400, emoji: "🎪", text: "This is Waterloo Public Square! Every summer it hosts the Uptown Waterloo Jazz Festival and the Busker Carnival, and in winter it becomes a skating rink." },
    { x: 17000, emoji: "🚊", text: "The ION light rail connects Uptown Waterloo to the rest of the region. Jump aboard and anywhere in Waterloo Region is a ride away!" },
    { x: 27120, emoji: "🦆", text: "Silver Lake! Waterloo Park is called the jewel of the city — there's a boardwalk, an accessible playground, and even a splash pad in summer." },
    { x: 27214, emoji: "🌾", text: "That's the Abraham Erb Grist Mill — Waterloo's first industry! Erb settled here in 1806, and his 1816 mill drew farmers from miles around. This Caroline Street beauty is the 1997 replica." },
    { x: 5480, emoji: "📰", text: "Paper round done! I deliver the Uptown Times up and down King Street every Saturday morning. Headline today: the Public Square jazz nights are back, and Seven Shores' sticky buns sold out in twenty minutes. Shocking!" },
    { x: 1440, emoji: "🎧", text: "Headphones on, practice loop! My band plays the Busker Carnival on the Square — we rehearse down on Albert Street because the gazebo echoes so beautifully. Number 85's porch is our unofficial sound check." },
    { x: 26820, emoji: "🏃", text: "Morning lap of Silver Lake and done! The boardwalk loop is the best 2K in Waterloo — herons at dawn, geese with strong opinions, and a Four All scoop for the cool-down. Never skip the cool-down scoop." },
    { x: 3740, emoji: "🧪", name: "Dr. Sperling", state: SPERLING, text: "Hi! I'm Dr. Erin Sperling — Faculty of Education at Laurier. I study how young people learn science: citizen science, nature-based and place-based learning, sustainability. My favourite field site? Your backyard — every backyard is a laboratory! My office is on the third floor of the Science Building; the kettle is always on. 🫖" },
    { x: 2745, emoji: "🎓", name: "a Laurier student", state: STUDENT, text: "I basically live in the DAWB. That's the Dr. Alvin Woods Building: five floors, opened in 1970 as the Central Teaching Building. Faculty of Arts upstairs, Hawk Shop in the concourse, and quiet study rooms from the third floor to the fifth. Looking for Communication Studies? Take the elevator to 3-134." },
  ];

  /* round 69: daily routines — every local patrols their patch of Uptown.
     They freeze when you're near, so a hello is never missed. */
  const NPC_ROUTINES = [
    { min: 1595, max: 1685, speed: 22 },   // 👋 the Albert St neighbour strolls the block (round 116: east of the new Laurier campus)
    { min: 8139, max: 8214, speed: 18 }, // 🥐 the King St foodie wanders past Seven Shores (round 113)
    { min: 15365, max: 15435, speed: 20 }, // 🎪 square walker
    { min: 16950, max: 17050, speed: 17 }, // 🚊 ION platform pacing
    { min: 27080, max: 27160, speed: 19 }, // 🦆 lake loop walker
    { min: 27190, max: 27260, speed: 16 }, // 🌾 mill historic-society regular
    { min: 5455, max: 5525, speed: 30 }, // 📰 the paper route — fastest wheels in Uptown
    { min: 1410, max: 1485,  speed: 15 }, // 🎧 the band's practice loop down Albert St
    { min: 26710, max: 26930, speed: 34 }, // 🏃 the Silver Lake morning jogger
    { min: 3680, max: 3790, speed: 14 },   // 🧪 Dr. Sperling strolls the Science Building lawn (round 117)
    { min: 2700, max: 2790, speed: 15 },   // 🎓 a Laurier student crosses the quad by the DAWB (round 147)
  ];
  const npcWalk = NPCS.map((n, i) => ({ x: n.x, dir: i % 2 ? -1 : 1, ...NPC_ROUTINES[i] }));

  /* prompt 8: three townspeople with a day spot, an evening spot and an evening line */
  const EVENING_NPCS = {
    0: { x: 1680, line: "🌆 Evenings on Albert are the best — the windows glow and everybody says goodnight from their porch." },
    2: { x: 15145, line: "🌆 The fountain lights are my favourite hour — stay until nine and you'll see them." },
    6: { x: 6026, line: "🌆 Last papers of the day! Evenings are for reading them slow with something hot." },
    /* round 59: the rest of the neighbourhood joins the evening shift */
    1: { x: 8210, line: "🌆 Evening at Seven Shores — the window seats are booked, but the community board always has one more story." },
    3: { x: 16960, line: "🌆 The last ION of the night glides in right on time. The platform hums a different tune after dark." },
    4: { x: 27150, line: "🌆 Evening walk on the lake — the ducks file their night reports and the boardwalk smells like rain that hasn't fallen yet." },
    5: { x: 27250, line: "🌆 The mill at dusk — the water wheel keeps evening hours. Some things don't need a light." },
    7: { x: 1460, line: "🎧 Night practice at the gazebo — the echo is better after dark. Sound check: perfect." },
    8: { x: 26870, line: "🏃 Evening laps count double, says I. The lake goes silver out here — best cool-down of the day." },
    9: { x: 3760, line: "🌆 Night in the Science Building: the atrium glows and somewhere a kettle is still on. Curiosity doesn't keep office hours." },
    10: { x: 2760, line: "🎓 Late study session in the DAWB — the quiet rooms on three hum, and the vending machine hums along." },
  };

  function npcRoutine(dt) {
    const els = document.querySelectorAll("#world-svg .npc");
    if (!els.length) return;
    const s = SCALE * 0.92;
    const stC = GameAPI.state;
    const evening = stC.clockOn && (stC.clockMin >= 1080 || stC.clockMin < 360);
    els.forEach((el) => {
      const i = +el.getAttribute("data-i");
      if (!NPC_ROUTINES[i]) return;
      const w = npcWalk[i];
      const eve = evening ? EVENING_NPCS[i] : null;
      if (eve && Math.abs(player.x - w.x) > 700 && w.x !== eve.x) {
        w.x = eve.x; /* change position only when off screen */
        el.setAttribute("transform", `translate(${(w.x - s * 210).toFixed(1)} ${(FEET - s * 590).toFixed(1)}) scale(${s})`);
        NPCS[i].x = w.x;
        return;
      }
      w.min = eve ? eve.x - 25 : NPC_ROUTINES[i].min;
      w.max = eve ? eve.x + 25 : NPC_ROUTINES[i].max;
      if (Math.abs(player.x - w.x) > 240) {
        w.x += w.speed * w.dir * dt;
        if (w.x > w.max) { w.x = w.max; w.dir = -1; }
        else if (w.x < w.min) { w.x = w.min; w.dir = 1; }
        el.setAttribute("transform", `translate(${(w.x - s * 210).toFixed(1)} ${(FEET - s * 590).toFixed(1)}) scale(${s})`);
      }
      NPCS[i].x = w.x;
    });
  }

  /* ---------------- trophy cabinet ---------------- */
  const TROPHY_SHELF = [
    { key: "explore6", icon: "🗺️", n: "Uptown Explorer", d: "Stroll all six districts of Uptown Waterloo." },
    { key: "finds", icon: "🕵️", n: "Street Detective", d: "Uncover all twelve street secrets." }, /* round 51: eight to eleven; round 93: the kite made twelve */
    { key: "uptownLocal", icon: "🏡", n: "Uptown Local", d: "Collect the special moments hiding around town." },
    { key: "dogtricks", icon: "🐶", n: "Good Doggo", d: "Teach the pup its first four tricks." },
    { key: "fashionDog", icon: "🎀", n: "Fashion Dogo", d: "A trick-starred pup in a red bandana — maximum dapper." },
    { key: "fullCollar", icon: "🐕", n: "The Full Collar", d: "Bandana, hat, sweater and boots — the pup outfitted head to paw." },
    { key: "friend", icon: "🥮", n: "Uptown Besties", d: "Gift any local three sticky buns." },
    { key: "quests", icon: "🎖️", n: "Quest Champion", d: "Complete all three Uptown quests." },
    { key: "collection", icon: "👒", n: "Uptown Collection", d: "Own the full Willis Way Wears collection." },
    { key: "holidayHero", icon: "🎄", n: "Holiday Hero", d: "Wrap gifts at the Winter Market and light the tree at number 85." },
    { key: "momentMaster", icon: "📸", n: "Moment Collector", d: "Discover 40 of Uptown's hidden street moments." }, /* round 54: the town grew to 70 moments — 20 was too easy */
    { key: "passport", icon: "🛂", n: "Uptown Passport", d: "Collect a stamp at every spot in Uptown Waterloo." },
    { key: "postmaster", icon: "📮", n: "The Postmaster", d: "Send a postcard from every photo op in Uptown." }, /* round 70 */
    { key: "historian", icon: "📕", n: "Town Historian", d: "Read all ten chapters of the Uptown Storybook." }, /* round 75; eight to nine in round 84, nine to ten in round 95 */
    { key: "treasureHunt", icon: "🗺️", n: "Treasure Hunter", d: "Follow all five riddles and dig up the shoebox at the porch of 85 Albert St." }, /* round 138 */
    { key: "legend", icon: "🌟", n: "Uptown Legend", d: "Earn every other trophy on the shelf — the whole town's worth." }, /* round 85 */
  ];

  /* ---------------- round 109: Uptown Passport — a stamp at every spot ---------------- */
  const SPOT_IDS = SPOTS.map((s) => s.id).filter(Boolean);
  const SPOT_ID_SET = new Set(SPOT_IDS);
  function stampPassport(spot) {
    const st = GameAPI.state;
    if (!st.passport) st.passport = [];
    if (st.passport.includes(spot.id)) return;
    st.passport.push(spot.id);
    GameAPI.save();
    const total = SPOT_IDS.length;
    if (st.passport.length >= total) {
      if (!st.done.passport) {
        st.done.passport = true; GameAPI.save();
        confetti(); sfx.trophy();
        showModal(`<div class="trophy"><div class="cup">🛂</div>
          <h2>UPTOWN PASSPORT — COMPLETE!</h2>
          <p>Every stamp in Uptown Waterloo — all ${total} of them, from the Carnegie Library to the missing plinth at the Parkade. Cafés, landmarks, parks and public art: you've been everywhere, and the whole uptown knows it.</p>
          <button class="big-btn" id="rok">Stamp it officially 🛂</button></div>`);
        $("#rok").addEventListener("click", closeModal);
      }
      return;
    }
    toast(`🛂 Passport stamped — ${st.passport.length}/${total}: ${spot.icon} ${spot.label}`);
    beep(523, 0.1, "sine"); beep(659, 0.12, "sine", 0.07);
  }

  function openTrophies() {
    const st = GameAPI.state;
    /* round 85: the capstone — every other trophy on the shelf makes you an Uptown Legend */
    if (!st.done.legend && TROPHY_SHELF.filter((t) => t.key !== "legend").every((t) => st.done[t.key])) {
      st.done.legend = true; GameAPI.save();
      addCoins(8); confetti(); sfx.trophy();
      showModal(`<div class="trophy"><div class="cup">🌟</div>
        <h2>THE UPTOWN LEGEND!</h2>
        <p>Every trophy on the shelf, every district strolled, every story read, every postcard sent — the whole town's worth, earned one walk at a time. From the porch at 85 Albert St to the Laurel mural: Uptown Waterloo is officially yours. The shelf glows, the gazebo echoes, and the donation jar tips +8 🪙 one last time.</p>
        <button class="big-btn" id="rok">Stand in the spotlight!</button></div>`);
      $("#rok").addEventListener("click", closeModal);
      return;
    }
    const n = TROPHY_SHELF.filter((t) => st.done[t.key]).length;
    showModal(`<h2>🏆 Trophy Cabinet</h2>
      <p class="mini-sub">Shelf earned: ${n}/${TROPHY_SHELF.length} — every spot tells a Uptown story.</p>
      ${TROPHY_SHELF.map((t) => `<div class="trophy-row ${st.done[t.key] ? "earned" : ""}">${st.done[t.key] ? t.icon : "🔒"} <b>${st.done[t.key] ? t.n : "???"}</b><span>${st.done[t.key] ? t.d : "Keep exploring to earn this one."}</span></div>`).join("")}
      <h2 style="margin-top:14px">🛂 Uptown Passport</h2>
      <p class="mini-sub">Stamps: ${(st.passport || []).length}/${SPOT_IDS.length} — press E at every spot on the street to collect them all.</p>
      ${SPOTS.map((s) => (st.passport || []).includes(s.id)
        ? `<div class="trophy-row earned">${s.icon} <b>${s.label}</b></div>`
        : `<div class="trophy-row">🔒 <b>??? — keep exploring Uptown</b></div>`).join("")}
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Back to the street</button>`);
    $("#rok").addEventListener("click", closeModal);
  }

  /* ---------------- Chapter & Verse Books ---------------- */
  /* ---------------- Wilfrid Laurier University — Science Building (round 116) ---------------- */
  function openLaurier() {
    showModal(`<div class="result"><div class="big-emoji">🎓🔬</div>
      <h2>Wilfrid Laurier University</h2>
      <p class="mini-sub">The <b>Science Building — 75 University Ave W</b>, watching over the north end of Albert St. Laurier began in 1911 as the Evangelical Lutheran Seminary of Canada → <b>Waterloo College</b> (1924) → Waterloo Lutheran University (1960) → <b>Wilfrid Laurier University</b> (1973). The Science Building opened in <b>January 1995</b> and heads the Faculty of Science.</p>
      <button class="big-btn" id="laur-sperling">🚪 Visit Dr. Sperling's office</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="laur-tour">🏛️ The atrium &amp; eleven departments</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="laur-src">🔬 Science Research Centre &amp; CCRWS</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="laur-hours">🕰️ Building hours</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just passing by</button></div>`);
    $("#laur-sperling").addEventListener("click", laurSperlingOffice);
    $("#laur-tour").addEventListener("click", () => {
      showModal(`<div class="result"><div class="big-emoji">🏛️🌳</div>
        <h2>The Atrium &amp; the Eleven Departments</h2>
        <p class="mini-sub">The atrium is a big open space — rows of tables between trees and pillars wrapped in Laurier banners, room for around 200 people, and it tends to be loud in the best way.${nyeCountdown() !== null ? " New Year's week: the atrium is extra loud in the best way — someone has started a countdown playlist between the trees." : ""}</p>
        <p class="tiny">When it opened in 1995 the building housed <b>Physics &amp; Computing, Psychology, Chemistry and Biology</b>. Today the Faculty of Science runs eleven departments from here: <b>Biology · Chemistry &amp; Biochemistry · Computer Science &amp; Physics · Data Science · Environmental Science · Geography &amp; Environmental Studies · Health Sciences · Kinesiology &amp; Physical Education · Mathematics · Psychology · Water Science &amp; Environmental Health</b>. Science advising lives on the main floor.</p>
        <button class="big-btn" id="rok">Back</button></div>`);
      $("#rok").addEventListener("click", () => { closeModal(); openLaurier(); });
    });
    $("#laur-src").addEventListener("click", () => {
      showModal(`<div class="result"><div class="big-emoji">🔬🏢</div>
        <h2>Science Research Centre &amp; CCRWS</h2>
        <p class="mini-sub">Next door stands the <b>Science Research Centre</b> — a four-storey research building from <b>2004</b> where much of the Faculty's cutting-edge work happens: research labs for psychology, kinesiology, computer science, biology and chemistry, plus the <b>Science Maker Lab</b> where student enterprises prototype their big ideas.</p>
        <p class="tiny">And since <b>2013</b>, the <b>Centre for Cold Regions and Water Science (CCRWS)</b> on campus houses the Cold Regions Research Centre and the Laurier Institute for Water Science — state-of-the-art analytical equipment, from frozen cores to river water. Waterloo winters are a research instrument here. ❄️</p>
        <button class="big-btn" id="rok">Back</button></div>`);
      $("#rok").addEventListener("click", () => { closeModal(); openLaurier(); });
    });
    $("#laur-hours").addEventListener("click", () => {
      showModal(`<div class="result"><div class="big-emoji">🕰️</div>
        <h2>Science Building Hours</h2>
        <p class="mini-sub">Monday to Thursday <b>6 a.m. – 11 p.m.</b> · Friday <b>6 a.m. – 9 p.m.</b> · Weekends &amp; holidays <b>9 a.m. – 6 p.m.</b></p>
        <p class="tiny">Late-night library-energy realness: the atrium stays open long after the labs close, and somewhere a graduate student is nursing the 11 p.m. coffee. ☕</p>
        <button class="big-btn" id="rok">Back</button></div>`);
      $("#rok").addEventListener("click", () => { closeModal(); openLaurier(); });
    });
    $("#rok").addEventListener("click", closeModal);
  }

  function stellaFig(poseId, w) {
    return `<svg viewBox="96 44 228 536" style="width:${w || 150}px;height:auto" role="img" aria-label="Stella Andonoff — art teacher at KCI">${buildCharacter(STELLA, poseId)}</svg>`;
  }

  /* ---------------- KCI — Kitchener-Waterloo Collegiate & Vocational (round 118) ---------------- */
  function openKci() {
    showModal(`<div class="result"><div class="big-emoji">🏫🚩</div>
      <h2>KCI</h2>
      <p class="mini-sub"><b>Kitchener-Waterloo Collegiate &amp; Vocational School</b> — 787 King St W, down King Street toward downtown. Founded <b>1855</b> as the Berlin Grammar School; the school took its present name on <b>April 4, 1924</b>. Grades 9–12, about <b>1,600 students</b>, and the whole school calls itself <b>"ONE KCI"</b>. Motto: <b>Veritas Vincat</b> — "may truth prevail". Colours red, yellow &amp; black; the teams are the <b>Raiders</b>, mascot Rodney Raider the pirate. 🏴☠️ Her Visual Arts teacher is <b>Stella Andonoff</b> — French Immersion &amp; Visual Arts.</p>
      <button class="big-btn" id="kci-stella">🎨 Meet Stella in the art room</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="kci-about">🏫 About KCI — 1855 to today</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="kci-arts">🎭 The arts at KCI</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Back to the street</button></div>`);
    $("#kci-stella").addEventListener("click", kciArtRoom);
    $("#kci-about").addEventListener("click", () => {
      closeModal();
      showModal(`<div class="result"><div class="big-emoji">🏫📜</div>
        <h2>Since 1855</h2>
        <p class="mini-sub"><b>1855</b> — the Berlin Grammar School opens, one of the oldest schools in the region. <b>1922–23</b> — the old building is modernised and a new gymnasium, auditorium, front hall and classrooms rise in front of it; the new school opens <b>September 4, 1923</b>. <b>April 4, 1924</b> — it is renamed Kitchener Collegiate &amp; Vocational Institute. <b>1948</b> — KCI introduces driver education, one of the first schools in the country to do so. <b>1955</b> — the centennial, the only public high school between Kitchener and Waterloo.</p>
        <p class="tiny">Today: school hours <b>8:20 a.m. – 2:30 p.m.</b>, office <b>7:45 a.m. – 3:15 p.m.</b> Every December the students run the whole <b>Community Dinner</b> — a hot meal, entertainment and prizes for hundreds of neighbours. 🍲</p>
        <button class="big-btn" id="rok">Back</button></div>`);
      $("#rok").addEventListener("click", () => { closeModal(); openKci(); });
    });
    $("#kci-arts").addEventListener("click", () => {
      closeModal();
      showModal(`<div class="result"><div class="big-emoji">🎭</div>
        <h2>The Arts at KCI</h2>
        <p class="mini-sub">Four arts doors down one hallway: <b>Visual Arts</b>, <b>Drama</b>, <b>Media &amp; Film</b> and <b>Music</b>. The Visual Arts program runs two streams — <b>studio</b> (drawing, painting, printmaking, sculpture) and <b>digital</b> (photography, graphic design, Photoshop, Illustrator, InDesign).</p>
        <p class="tiny">Co-curricular: <b>Arts Council</b> plans the big murals (the table is made big enough for everyone), <b>After Hours</b> showcases 100+ creators, and <b>Open Studio</b> runs all year. Music students play the semi-annual <b>OSSIA</b> showcase — decades and centuries in one evening (OSSIA 39 was December 2026). 🖌️</p>
        <button class="big-btn" id="rok">Back</button></div>`);
      $("#rok").addEventListener("click", () => { closeModal(); openKci(); });
    });
    $("#rok").addEventListener("click", closeModal);
  }

  function kciArtRoom() {
    const lines = [
      "🎨 Art-room rule number one: draw what you see, not what you think you see. Start with the Huether — it's kinder than it looks.",
      "🇨🇦 French Immersion art is AVI1OF — on a good day the whole room thinks in two languages and paints in one.",
      "🖌️ In my room we do it all: painting, drawing, printmaking, sculpture — and the digital side, photography and graphic design.",
      "🏴‍☠️ Raider colours: red, yellow and black. Wear them to every game — and to every paint-off.",
      "🎭 Visual Arts, Drama, Media & Film, Music — four doors, one hallway, endless mess. That's the good kind.",
    ];
    /* round 49: Stella notices an Artist's Beret */
    if (GameAPI.state.unlocked.includes("artistBeret")) lines.unshift("🎨 Oh — a beret with a paintbrush tucked in! You came to the art room dressed for it. In my class that counts as a warm-up. The kettle's already on.");
    /* round 329: New Year's week — the art room plans one more piece */
    if (nyeCountdown() !== null) lines.push("🎆 New Year's week in the art room: the drying rack fills with countdown sketches — one burst of confetti per student, and the kettle stays on until the last one is signed.");
    let li = 0;
    closeModal();
    showModal(`<div class="result"><div style="text-align:center">${stellaFig("wave", 150)}</div>
      <h2>Stella Andonoff — Visual Arts</h2>
      <p class="mini-sub"><b>Stella Andonoff</b> teaches <b>Visual Arts</b> and the <b>French Immersion</b> art course (AVI1OF) at KCI. Her room lives by the stairwell — students experiment with painting, drawing, printmaking, sculpture and digital media among drying racks full of Uptown sketches, a wall of Raider-red, yellow and black, and the kettle that keeps the paint from cracking. 🫖</p>
      <button class="big-btn" id="kci-stella-ask">🎨 Ask Stella about art</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Back</button></div>`);
    $("#kci-stella-ask").addEventListener("click", () => { toast(lines[li % lines.length]); li++; closeModal(); openKci(); });
    $("#rok").addEventListener("click", () => { closeModal(); openKci(); });
  }

  /* ---------------- Rebel Rebel Vinyl & Vintage — 78 King St N (round 121) ---------------- */
  const REBEL_RECORDS = [
    { t: "Jazz Samba", a: "Vince Guaraldi Trio", g: "bossa jazz", r: [392, 494, 587, 494, 659] },
    { t: "It's the Great Pumpkin, Charlie Brown", a: "Vince Guaraldi", g: "holiday classic", r: [440, 415, 392, 330, 392] },
    { t: "Rumours", a: "Fleetwood Mac", g: "rock", r: [523, 587, 659, 784] },
    { t: "Blue", a: "Joni Mitchell", g: "folk", r: [330, 392, 440, 494] },
    { t: "Moving Pictures", a: "Rush", g: "prog rock", r: [294, 349, 440, 349] },
    { t: "Fresh Fruit for Rotting Vegetables", a: "Dead Kennedys", g: "punk", r: [220, 233, 220, 196, 175] },
    { t: "Jolene", a: "Dolly Parton", g: "country", r: [494, 440, 494, 587, 494] },
    { t: "Random Access Memories", a: "Daft Punk", g: "electro", r: [392, 311, 392, 466] },
    /* round 56: the used-bin Canadian shelf and a rock heartbreaker */
    { t: "Funeral", a: "Arcade Fire", g: "indie", r: [330, 392, 440, 523, 440, 392, 330, 262] },
    { t: "Harvest", a: "Neil Young", g: "folk rock", r: [392, 440, 494, 392, 440, 330, 392, 294] },
    { t: "Born to Run", a: "Bruce Springsteen", g: "rock", r: [294, 330, 392, 330, 440, 392, 330, 294] },
  ];
  function playRiff(r, type = "triangle") {
    r.forEach((f, i) => { if (f) beep(f, 0.11, type, 0.05, i * 0.13); });
  }

  function openRebel() {
    showModal(`<div class="result"><div class="big-emoji">💿👗</div>
      <h2>Rebel Rebel Vinyl &amp; Vintage</h2>
      <p class="mini-sub"><b>78 King St N, Uptown Waterloo</b> — the record store and vintage shop: crates of <b>vinyl</b>, CDs and DVDs, plus <b>vintage fashion</b> on the racks. A <b>Record Store Day Canada</b> pledge store, rated <b>4.9★</b> by the people who dig. Hours: <b>Mon–Tue 12–6 · Wed–Sat 12–7 · Sun 12–5</b>.</p>
      ${hoursNote("rebel")}
      <button class="big-btn" id="in-rebel">🚪 Step inside &amp; listen</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rebel-about">📻 About the shop</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just window-shopping</button></div>`);
    $("#in-rebel").addEventListener("click", () => enterInterior("rebel"));
    $("#rebel-about").addEventListener("click", () => {
      closeModal();
      showModal(`<div class="result"><div class="big-emoji">📻</div>
        <h2>Why Rebels dig here</h2>
        <p class="mini-sub">Wide bins, a cool vibe, and a selection that runs from jazz 45s to Portland punk classics. The staff are the kind who pull a record down mid-bin just because you asked. New arrivals land every week — and the Halloween shelf is sacred: <b>Vince Guaraldi's "It's the Great Pumpkin, Charlie Brown"</b>, every year. The used bins lean local and legendary: <b>Neil Young</b>, <b>Arcade Fire</b>, and every heartbreak rock ever pressed.</p>
        <p class="tiny">Vinyl + vintage + CDs &amp; DVDs under one roof at 78 King St N — a Record Store Day Canada pledge store, and one of the highest-rated record shops in the region. 🐦‍</p>
        <button class="big-btn" id="rok">Back</button></div>`);
      $("#rok").addEventListener("click", () => { closeModal(); openRebel(); });
    });
    $("#rok").addEventListener("click", closeModal);
  }

  /* round 94: the request board — name a record, the needle drops, and the crew takes note.
     Hear all eleven and you're a regular. */
  function openRebelRequest() {
    const st = GameAPI.state;
    const heard = REBEL_RECORDS.filter((_, i) => st.done["rebelReq" + i]).length;
    const rows = REBEL_RECORDS.map((r, i) =>
      `<button class="big-btn" id="req-${i}">${st.done["rebelReq" + i] ? "✅" : "💿"} <b>${r.t}</b> — ${r.a} <span class="tiny">(${r.g})</span></button>`).join("");
    showModal(`<div class="result"><div class="big-emoji">🎵💿</div>
      <h2>The request board</h2>
      <p class="mini-sub">Name a record and the needle drops. Heard ${heard}/${REBEL_RECORDS.length} — hear them all and the crew names you a regular.</p>
      <div style="max-height:300px;overflow-y:auto">${rows}</div>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Back to the bins</button></div>`);
    $("#rok").addEventListener("click", closeModal);
    REBEL_RECORDS.forEach((r, i) => {
      const b = $("#req-" + i);
      if (!b) return;
      b.addEventListener("click", () => {
        closeModal();
        playRiff(r.r);
        if (st.done["rebelReq" + i]) {
          toast(`🎵 Again! <b>${r.a} — ${r.t}</b> (${r.g}). The turntable doesn't mind. Neither do you.`);
          return;
        }
        st.done["rebelReq" + i] = true; GameAPI.save();
        addCoins(1);
        const all = REBEL_RECORDS.every((_, j) => st.done["rebelReq" + j]);
        if (all && !st.done.rebelRegular) {
          st.done.rebelRegular = true; GameAPI.save();
          addCoins(3);
          toast(`🎵 <b>${r.a} — ${r.t}</b> (${r.g}) — and that's all eleven. The crew slides you a regular's nod: +3 🪙. The Halloween shelf acknowledges you.`);
        } else {
          toast(`🎵 The needle drops: <b>${r.a} — ${r.t}</b> (${r.g}). +1 🪙 — the crew notes your taste.`);
        }
      });
    });
  }

  function rebelHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St N"),
      { x: 150, emoji: "🎧", label: "Drop the needle at the listening station", fn: () => {
        /* round 308: New Year's week — the listening station picks the last spin of the year */
        if (nyeCountdown() !== null) {
          toast("🎧 New Year's week at the listening station: the turntable spins and the room fills with wax — the crew's pick for the last spin of the year, heads down, no talking, just the groove.");
          playRiff([392, 494, 587, 494, 659, 587, 494, 392]);
          heartBurst(inside.px, IFEET - 130);
          return;
        }
        toast("🎧 The turntable spins and the room fills with wax — heads down, no talking, just the groove.");
        playRiff([392, 494, 587, 494, 659, 587, 494, 392]);
        heartBurst(inside.px, IFEET - 130);
        } },
      { x: 235, emoji: "🎵", label: "Request a record at the turntable", fn: openRebelRequest }, /* round 94 */
      { x: 320, emoji: "📦", label: "Dig in the crates", fn: () => {
          const r = REBEL_RECORDS[Math.floor(Math.random() * REBEL_RECORDS.length)];
          if (!st.done.rebelDig) { st.done.rebelDig = true; GameAPI.save(); addCoins(2); }
          toast(`📦 You pull a gem from the crate: <b>${r.a} — ${r.t}</b> (${r.g}). The staff nod: good ear.`);
          playRiff(r.r);
        } },
      { x: 399, emoji: "🕯️", label: "Share this two-top", fn: () => shareTable("rebel") },
      { x: 480, emoji: "🆕", label: "Read the new-arrivals board", fn: () => {
          if (!st.done.rebelArr) { st.done.rebelArr = true; GameAPI.save(); addCoins(1); }
          toast("🆕 New arrivals this week: Guaraldi for the Halloween crowd, Portland punk classics, jazz 45s, used records the bins don't list — plus CDs and DVDs. +1 🪙");
        } },
      { x: 540, emoji: "💿", label: "Browse the CD &amp; DVD bins", fn: () => {
          /* round 122: the bins beside the vintage rack — vinyl AND discs */
          const l = [
            "💿 The CD & DVD bins: Rebel is vinyl first, but the disc shelves keep their own treasure — soundtracks, compilations, and one DVD nobody can explain.",
            "💿 You flip through the CD bins and find a gem with a cracked case. The staff pull a clean replacement from back without being asked. That's the crew.",
            "💿 Vinyl for the soul, discs for the road — Rebel stocks both, and the bins are organized 'mostly.' Mostly counts.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(494, 0.06, "triangle");
        } },
      { x: 600, emoji: "👗", label: "Flip through the vintage rack", fn: () => {
          toast("👗 The vintage side of the shop: denim jackets, band tees and retro dresses — Rebel Rebel has always been vinyl AND vintage.");
        } },
      { x: 710, emoji: "🙋", label: "Chat with the crew", fn: () => {
          toast("🙋 “Best record store in KW” — the crew knows every crate by heart and will pull anything you ask for.");
        } },
    ];
  }

  /* ---------------- round 123: Second Cup Café — 255 King St N, Uptown's first (opened April 2, 2026) ---------------- */
  function openSecondCup() {
    showModal(`<div class="result"><div class="big-emoji">☕🕰️</div>
      <h2>Second Cup Café</h2>
      <p class="mini-sub"><b>255 King St N, Unit 1, Uptown Waterloo</b> — the coffee chain's <b>first Uptown Waterloo location</b>, opened <b>April 2, 2026</b> and owned &amp; operated by local franchisees <b>Anil &amp; Minal Pablani</b>. Open <b>every day 7 a.m.–9 p.m.</b>, rated <b>4.6★</b> — and Second Cup itself has been brewing since <b>1975</b>, when it started as a shopping-mall kiosk selling six blends of coffee beans.</p>
      <button class="big-btn" id="in-secondcup">🚪 Step inside &amp; order</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="secondcup-menu">📜 The real menu</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just window-shopping</button></div>`);
    $("#in-secondcup").addEventListener("click", () => enterInterior("secondcup"));
    $("#secondcup-menu").addEventListener("click", () => { closeModal(); secondcupMenuModal(); });
    $("#rok").addEventListener("click", closeModal);
  }

  function secondcupMenuModal() {
    showModal(`<div class="result"><div class="big-emoji">📜☕</div>
      <h2>Second Cup — the real menu</h2>
      <p class="tiny"><b>LATTES &amp; ESPRESSO:</b> Caffe Latte $5.75 · Cappuccino $5.75 · Flat White $5.75 (8 oz) · Americano $4.65 · Espresso $3.45 · <b>Vanilla Bean Latte $6.55</b> (pure Madagascar vanilla) · Caramel Corretto $6.55 · Moccaccino $6.15 (whipped cream) · <b>Cinnamon Toast Latte $7.05</b> (caramelized sugar &amp; sweet cinnamon, caramel snowflake drizzle — a holiday favourite) · Iced Eggnog Latte $7.05.</p>
      <p class="tiny"><b>TEA &amp; HOT CHOCOLATE:</b> London Fog $5.95 · Chai Latte $6.45 (Bandung-region black tea, high cinnamon &amp; cardamom) · Honey Vanilla Tea Latte $6.55 · Matcha Tea Latte $6.45 (Japanese-style matcha + Chinese Sencha, with honey) · Classic / White / Vanilla Bean Hot Chocolate $5.45 (all with whipped cream).</p>
      <p class="tiny"><b>COLD &amp; BLENDED:</b> <b>Flash Cold Brew $5.35</b> — brewed directly over ice, smoother than iced coffee · Mocca &amp; Vanilla Bean Flash Cold Brew $5.75 · Oatmilk Mocca Flash Cold Brew $5.95 · Iced Latte $5.75 · Iced Vanilla Bean Latte $6.55 · Iced Caramel Corretto $6.55 · Iced Cinnamon Toast Latte $7.05 · Espresso Frappé $6.75 · Caramel / Mocca / Vanilla Bean Frappé $6.95 · <b>FroCho® $6.95</b> (their exclusive cocoa-and-vanilla blend) · White Chocolate Mint FroCho (holiday) · Matcha Tea Frappé $6.95.</p>
      <p class="tiny"><b>BREWED &amp; TEA:</b> Brewed Coffee $3.25 — Fairly Traded, 99% Rainforest Alliance Certified™ · Medium Coffee $3.45 (today's feature dark roast) · Brewed Tea $3.35 — whole leaf, from an Ethical Tea Partnership member.</p>
      <p class="tiny"><b>FOOD:</b> Turkey &amp; Swiss on Ciabatta with pesto mayo $10.55 · Ham &amp; Cheese Melt with honey mustard $9.35 · Classic 3 Cheese Melt with mayonnaise &amp; sun-dried tomatoes $8.85 · Maple Bacon Bagel Breakfast Sandwich $9.35 · Egg &amp; Sausage Breakfast Sandwich $6.75 · Bar-Brownie $5.55 · Cake Slice of the Day $9.45 — plus scones, muffins, croissants, cookies, banana loaf, bagels with cream cheese and egg breakfasts on naan or an English muffin (some items vary by location).</p>
      <p class="tiny">☕ The story: Second Cup opened in <b>August 1975</b> as a mall kiosk selling six blends of coffee beans; within five years there were 130+ cafés across Canada, and in 2025 the brand celebrated <b>50 years of Canadian coffee</b> — now 155 cafés in 13 countries. At the Uptown Waterloo grand opening (<b>April 2, 2026, 11 a.m.</b>) there were discounts all day and the first 50 customers between 1–2 p.m. got a complimentary coffee, with MP Bardish Chagger, Mayor Dorothy McCabe and Councillor Julie Wright in attendance. 💛</p>
      <button class="big-btn" id="rok">Back</button></div>`);
    $("#rok").addEventListener("click", () => { closeModal(); openSecondCup(); });
  }

  function secondcupHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St N"),
      { x: 170, emoji: "☕", label: "Order at the espresso bar", fn: () => {
          if (!st.done.secondcupOrder) { st.done.secondcupOrder = true; GameAPI.save(); addCoins(2); sfx.buy(); }
          toast("☕ You order a <b>Vanilla Bean Latte</b> — pure Madagascar vanilla, creamy and smooth. The call button dings and the staff hand it over with a muffin-level smile. +2 🪙");
        } },
      { x: 282, emoji: "🫖", label: "Share this two-top", fn: () => shareTable("secondcup") },
      { x: 320, emoji: "🥐", label: "Check the pastry case", fn: () => {
          /* round 296: New Year's week adds one sentence to the case */
          if (nyeCountdown() !== null) {
            toast("🥐 New Year's week at Second Cup — Uptown's first location since April 2, 2026 is running the full case: scones, muffins, cookies, banana loaf, and the Cake Slice of the Day at $9.45. Celebrate early, celebrate caffeinated.");
            beep(494, 0.06, "triangle");
            return;
          }
          toast("🥐 The case: scones, muffins, croissants, cookies and banana loaf — plus breakfast sandwiches on naan or an English muffin, and the Cake Slice of the Day at $9.45.");
        } },
      { x: 375, emoji: "🪟", label: "Watch King St N roll by", fn: () => {
          /* round 111: the window seat between the pastry case and the menu board */
          const l = [
            "🪟 The window seat: latte in hand, King St N rolling past — the ION, a dog with places to be, and the whole slow parade of uptown.",
            "🪟 From the Second Cup window, every passer-by looks like they're heading to something good. They probably are.",
            "🪟 The window seat is the café's best real estate, and it knows it. You take it. The street approves.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(494, 0.06, "triangle");
        } },
      { x: 430, emoji: "📜", label: "Read the menu board", fn: () => {
          if (!st.done.secondcupMenu) { st.done.secondcupMenu = true; GameAPI.save(); addCoins(1); }
          toast("📜 Real prices on the board: Espresso $3.45 · Brewed Coffee $3.25 (Fairly Traded, 99% Rainforest Alliance) · Cappuccino $5.75 · Flash Cold Brew $5.35 · FroCho $6.95. +1 🪙");
        } },
      { x: 550, emoji: "🛋️", label: "Sink into the cozy corner", fn: () => {
          toast("🛋️ You settle into the purple armchair with your latte. Second Cup cafés are meant to be a <b>second home</b> — and this one is built for the daily rhythm of Uptown: morning coffee, afternoon meet-up, evening study spot.");
        } },
      { x: 615, emoji: "🎉", label: "Ask about opening day", fn: () => {
        /* round 226: the April 2 story between the cozy corner and the Club counter */
        const l = [
          "🎉 April 2, 2026: the chain's first Uptown Waterloo location opens its doors at 255 King St N — run by local franchisees Anil & Minal Pablani. Uptown's second home, officially open.",
          "🎉 You ask about opening day: April 2, 2026 — the chain's first uptown store, a local family's shop. The purple armchair has been earning its keep ever since.",
          "🎉 'Second Cup, first of its kind uptown,' says the barista — April 2, 2026, Anil & Minal Pablani's store. A second home with a Waterloo accent.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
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

  function madrasHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto the street"),
      { x: 170, emoji: "🍛", label: "Order at the tava", fn: () => {
          if (!st.done.madrasDosa) { st.done.madrasDosa = true; GameAPI.save(); addCoins(2); sfx.buy(); }
          toast("🍛 You order a <b>Masala Dosa</b> — crisp, golden, made to tear and share, with coconut chutney, tomato chutney and vegetable sambar. The tava hisses its approval. +2 🪙");
        } },
      { x: 246, emoji: "🫖", label: "Share this two-top", fn: () => shareTable("madras") },
      { x: 300, emoji: "🥥", label: "Read the tiffin board", fn: () => {
          toast("🥥 Tiffin tales, welcome all day: Medu Vada $9.00, Sambar Vada $11.00, Steamed Idli $9.00 — the plate comes with two soft, fresh idlis — and the KGF Thatte Idli $11.00 for the boldly hungry.");
        } },
      { x: 365, emoji: "👀", label: "Watch the live dosa counter", fn: () => {
          /* round 111: the catering team's live dosa counter — idli burgers and medu vada bruschetta */
          /* round 295: in New Year's week the counter has one story to tell */
          if (nyeCountdown() !== null) {
            toast("👀 The live dosa counter in New Year's week — the batter hits the tava with a hiss and the whole room goes quiet for it anyway. Uptown eats celebrating.");
            beep(523, 0.06, "triangle");
            return;
          }
          const l = [
            "👀 The live dosa counter sizzles — the catering team's idli burgers and medu vada bruschetta are the stuff of legend at every Uptown event. Today it's your turn to watch from the best seat.",
            "👀 At the dosa counter, the batter hits the tava with a hiss and the whole room turns to watch. It's theatre. You're front row.",
            "👀 The dosa counter never really stops — events, pop-ups, catering runs. Somewhere between the hiss and the serve, uptown gets fed.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(523, 0.06, "triangle");
        } },
      { x: 430, emoji: "🍚", label: "See the biryani arrive", fn: () => {
          if (!st.done.madrasBiryani) { st.done.madrasBiryani = true; GameAPI.save(); addCoins(1); sfx.buy(); }
          toast("🍚 The Pottalam Club biryani lands on its <b>banana leaf</b>: Ambur Chicken $19.00 or Wedding Mutton $21.00 — layered, loaded, celebration rice. +1 🪙");
        } },
      { x: 487, emoji: "🍽️", label: "Ask about the table philosophy", fn: () => {
        /* round 221: the sharing-table creed between the dosa counter and the biryani */
        /* round 295: New Year's week shortens the creed to one sentence */
        if (nyeCountdown() !== null) {
          toast("🍽️ The Madras Social rule in New Year's week: Kerala and Tamil cooking as plates for the middle of the table — book the table, skip the queue. The Baked Kari Dosa Lasagne is making its case again.");
          beep(587, 0.06, "triangle"); beep(700, 0.08, "triangle", 0.04, 0.08);
          return;
        }
        const l = [
          "🍽️ The Madras Social rule: Kerala and Tamil cooking as plates for the middle of the table — 'Southern roots. Social plates.' It's a table you book, not a counter you queue at.",
          "🍽️ The mains are made for the centre: Malabar Chicken Steak $28.00, Madras Lamb Shank $36.50 — and yes, the Baked Kari Dosa Lasagne $22.00. The kitchen is not afraid of ideas.",
          "🍽️ Hours matter here: Tue–Sun, lunch 11–3, dinner 5–10 (Fri & Sat till midnight), closed Mondays. Book the table, skip the queue.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(587, 0.06, "triangle"); beep(700, 0.08, "triangle", 0.04, 0.08);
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

  function crownHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St N"),
      { x: 180, emoji: "🍹", label: "Order at the bar rail", fn: () => {
          if (!st.done.crownRail) { st.done.crownRail = true; GameAPI.save(); addCoins(2); sfx.buy(); }
          toast("🍹 You order an <b>Old Fashioned</b> — one of the two Crown is known for (the Moscow Mule is the other). Bar rail $5.29, and the root beer float is always an option. +2 🪙");
        } },
      { x: 255, emoji: "🥂", label: "Ask about the guest list", fn: () => {
          /* round 112: bottle service & the guest list, by the bar */
          /* round 320: New Year's week — the list is doing overtime */
          if (nyeCountdown() !== null) {
            toast("🥂 New Year's week guest list at the Crown: December 31, doors 9 p.m., 19+ with tiered tickets — and your name is on the list twice, because the bouncer believes in second chances and New Year's resolutions.");
            beep(587, 0.06, "triangle");
            return;
          }
          const l = [
            "🥂 The guest list is open and the bottle service shelf gleams — drink specials from $3.99, and the Old Fashioned holder never rattles. You add your name. It counts.",
            "🥂 'Plus the list?' — the bouncer smiles like he's heard it before, because he has, exactly this many times. You're on it.",
            "🥂 Bottle service at the Crown: the night arrives in a sparkler. Tonight it's root beer float territory — it's always an option.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(587, 0.06, "triangle");
        } },
      { x: 330, emoji: "🪩", label: "Hit the dance floor at 10", fn: () => {
        if (!st.done.crownDance) { st.done.crownDance = true; GameAPI.save(); addCoins(1); sfx.buy(); }
        /* round 320: New Year's week — the floor knows the score */
        toast(nyeCountdown() !== null
          ? "🪩 New Year's week at the Crown: December 31, the lights drop and DJ Whiteout & DJ T-Smoove run all night — the uptown countdown moves here at 9, and the dance floor is bigger than it's been all year."
          : "🪩 At 10 p.m. the lights drop and the party starts — the dance floor is bigger than The Drink ever had, and the beat is already loaded. +1 🪙");
        } },
      { x: 395, emoji: "🕗", label: "Ask when the room changes over", fn: () => {
        /* round 219: the two-lives clock between the dance floor and the social room */
        /* round 275: in NYE week the clock only knows one answer */
        if (nyeCountdown() !== null) {
          toast("🕗 New Year's week at the Crown: December 31, doors 9 p.m., 19+ with tiered tickets — DJ Whiteout & DJ T-Smoove all night, and the uptown countdown moves here at 9.");
          beep(494, 0.06, "triangle"); beep(587, 0.08, "triangle", 0.04, 0.08);
          return;
        }
        const l = [
          "🕗 The room has two lives: Fridays & Saturdays, doors at 8 — social vibes till 10, then the lights drop and club mode runs till 2. 19+, all night.",
          "🕗 'What time does it turn up?' — ten. Social first, club after; the Crown keeps both hours in one room on 56 King St N.",
          "🕗 You check the clock: 8 to 10 is food, drinks and games; after ten it's the dance floor's turn. The changeover is the point.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(494, 0.06, "triangle"); beep(587, 0.08, "triangle", 0.04, 0.08);
      } },
      { x: 460, emoji: "📺", label: "Take in the social vibes", fn: () => {
        /* round 275: the social room is already warming up for the 31st */
        toast(nyeCountdown() !== null
          ? "📺 The social vibes at the Crown in New Year's week — the room is already buzzing like it's Friday, and everyone agrees on one thing: December 31 belongs to the dance floor."
          : "📺 8–10 p.m. is social vibes: food, drinks, games and music in a relaxed room, with a weekly rotating DJ setting the tone. This is the student bar Waterloo said it was waiting for.");
        } },
      { x: 520, emoji: "🎓", label: "Ask about opening weekend", fn: () => {
        /* round 233: the rebrand's big night, between the social room and the DJ board */
        const l = [
          "🎓 September 4, 2025: The Drink Uptown closed and The Crown reopened — over 2,500 students packed the grand-opening weekend. The rebrand stuck.",
          "🎓 You ask about opening night: September 4, 2025 — 2,500+ students through the doors that first weekend, and the dance floor has been busy ever since.",
          "🎓 'The Crown?' — the room that was The Drink Uptown, reopened September 4, 2025 with more seating upstairs and a bigger dance floor. Waterloo answered all at once.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
      } },
      { x: 580, emoji: "🎧", label: "Check the DJ lineup", fn: () => {
          if (!st.done.crownDJ) { st.done.crownDJ = true; GameAPI.save(); addCoins(1); sfx.buy(); }
          toast("🎧 THE WEEKLY every Friday with DJ T-Smoove &amp; Isaac; Saturday Social with DJ Whiteout; and on December 31, NYE 2026 — doors 9 p.m., 19+, DJ Whiteout &amp; DJ T-Smoove all night. +1 🪙");
        } },
      { x: 634, emoji: "🕯️", label: "Share this two-top", fn: () => shareTable("crown") },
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

  function rosiesHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St S"),
      { x: 180, emoji: "🍔", label: "Order at the smash griddle", fn: () => {
          if (!st.done.rosiesOrder) { st.done.rosiesOrder = true; GameAPI.save(); addCoins(2); sfx.buy(); }
          toast("🍔 You order <b>The Rosie</b> — $13.00, or $9.00 as a single — handcrafted, smashed thin, laced onto the heat. The griddle hisses: classics were made classic for a reason. +2 🪙");
        } },
      { x: 245, emoji: "📜", label: "Ask about the Rosie's story", fn: () => {
        /* round 220: the story board between the griddle and the fry station */
        /* round 294: in NYE week the griddle keeps its own countdown */
        if (nyeCountdown() !== null) {
          toast("📜 The Rosie's story in New Year's week: founded in 2020 by brothers, twelfth location, open since January 17, 2026 — and the griddle does not take holidays. The smash continues.");
          beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
          return;
        }
        const l = [
          "📜 The Rosie's story: founded in 2020 by brothers, now the brand's 12th location — and this one opened Saturday, January 17, 2026, smashing burgers on King St S ever since.",
          "📜 The family playbook: handcrafted smashed burgers, golden crinkle fries, shakes spun to order. Happy Belly Food Group raised it; Uptown Waterloo adopted it.",
          "📜 'Twelve locations and counting, 113+ in development,' says the menu — but Unit 5 on King St S is the one with the crinkle-cut attitude.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
      } },
      { x: 310, emoji: "🍟", label: "Watch the fry station", fn: () => {
          toast("🍟 Crinkle-cut fries $6.00 — crispy outside, soft inside — plus rings $7.00, poutine $9.00 with good cheese curds and gravy, and half &amp; half $7.00, which is the correct answer.");
        } },
      { x: 375, emoji: "🧂", label: "Study the dip wall", fn: () => {
          /* round 112: the dips — $0.99 each, between the fry station and the shakes */
          const l = [
            "🧂 The dip wall: Rosie's Sauce, Sweet & Spicy, Buttermilk Ranch, Honey Mustard, BBQ and Gravy — $0.99 each. You point at all six. The fry station nods respectfully.",
            "🧂 Dip strategy at Rosie's: start with Rosie's Sauce, end with Gravy, never admit a favourite. The crinkle cuts approve.",
            "🧂 Half & Half is the correct answer — and the dip wall agrees. Six dollars a bag? Ninety-nine cents. Uptown math.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(523, 0.06, "triangle");
        } },
      { x: 440, emoji: "🥤", label: "Get a handspun shake", fn: () => {
          if (!st.done.rosiesShake) { st.done.rosiesShake = true; GameAPI.save(); addCoins(1); sfx.buy(); }
          toast("🥤 A <b>handspun shake</b>, $7.00 — strawberry is the classic, but the chocolate chip cookie ($3.00, with its sneaky bit of salt) is calling too. +1 🪙");
        } },
      { x: 560, emoji: "🍌", label: "Read the sweets board", fn: () => {
          toast("🍌 Dad's Banana Pudding — small $7.00, large $13.00 — and the popcorn chicken $10.00 that reviewers call the sleeper hit: real cuts of chicken, just the right heat.");
        } },
      { x: 633, emoji: "🫖", label: "Share this two-top", fn: () => shareTable("rosies") },
      { x: 690, emoji: "🛋️", label: "Take a booth", fn: () => {
        /* round 294: the cozy booth is prime NYE-week real estate */
        toast(nyeCountdown() !== null
          ? "🛋️ The cozy booth in New Year's week — half of uptown seems to be arguing about where to spend the countdown, and this booth has strong opinions. The veggie smashburger is real. Family first."
          : "🛋️ The room is small and the booths are cozy — the reviewers say best to take out, but the smash burgers are worth the wait. And yes: the veggie smashburger is real. Family first.");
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

  function plutusHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St N"),
      { x: 190, emoji: "🫓", label: "Watch the pita made to order", fn: () => {
        /* round 308: New Year's week — the pita counter folds one more */
        if (nyeCountdown() !== null) {
          toast("🫓 New Year's week at Plutus: the pita made to order with only four simple ingredients, the spanakopita hand-folded this morning — and the catering desk is already thinking about every gathering uptown is planning for the New Year.");
          return;
        }
        toast("🫓 The pita is made to order with only <b>four simple ingredients</b> — no fillers, no preservatives, no shortcuts — and the spanakopita was hand-folded this morning. Every plate, bowl, wrap and snack box meets the Plutus standard.");
        } },
      { x: 252, emoji: "🫒", label: "Read the Plutus story", fn: () => {
          /* round 113: the god of abundance by the door */
          const l = [
            "🫒 Plutus is the Greek god of abundance and wealth — and the shop's belief is simple: 'the food you eat today is an investment in tomorrow.' Scratch-made, small batches, all day long.",
            "🫒 The name says it: abundance. Halal meats handled separately, vegetarian items too — abundance with care attached.",
            "🫒 'An investment in tomorrow' — the sign by the pita station means it: four simple ingredients, no fillers, no preservatives.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(440, 0.07, "triangle");
        } },
      { x: 315, emoji: "🍗", label: "Order at the grill", fn: () => {
          if (!st.done.plutusOrder) { st.done.plutusOrder = true; GameAPI.save(); addCoins(2); sfx.buy(); } 
          toast("🥙 You order the <b>Chicken Souvlaki Plate — $21.88</b>: grilled marinated chicken over rice and lemon potatoes with Greek salad, ladolemono and scratch-made tzatziki. The gyro plate ($21.88) is house-ground beef &amp; lamb, crisped fresh. +2 🪙");
        } },
      { x: 378, emoji: "🕐", label: "Ask about the late-night hours", fn: () => {
        /* round 235: the late kitchen, between the grill and the two-top */
        const l = [
          "🕐 Plutus runs every day 10 a.m. to 2 a.m. — Friday and Saturday till 3. Late Greek food on King St N is the whole point.",
          "🕐 You ask when the kitchen stops: 2 a.m. most nights, 3 a.m. Friday & Saturday — the 4.6★ kind of waiting.",
          "🕐 The clock says late: open every day 10 a.m. to 2 a.m., till 3 on the weekend. Souvlaki doesn't sleep.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(440, 0.06, "sine"); beep(554, 0.08, "sine", 0.04, 0.08);
      } },
      { x: 441, emoji: "🫖", label: "Share this two-top", fn: () => shareTable("plutus") },
      { x: 495, emoji: "🥗", label: "Read the salads &amp; bowls line", fn: () => {
          toast("🥗 Greek salads with Kalamata olives, premium cow &amp; goat feta and ladolemono — small $7.88, full $11.88 — and bowls from $16.08: gyro and souvlaki $16.88, roast chicken leg and spanakopita $16.08. The tzatziki is intentionally mild, low-garlic; the garlic sauce is right there if you want a stronger finish.");
        } },
      { x: 582, emoji: "📦", label: "Ask about snack boxes & catering", fn: () => {
        /* round 212: the catering corner between the bowls line and the juice fridge */
        const l = [
          "📦 Snack boxes travel well — and the catering desk handles the big events, with samples and tips on how to eat it all.",
          "🥗 Vegetarian items get the same care as everything else — halal meats handled separately, small batches, scratch-made all day long.",
          "🫓 The catering desk's tip: start with the pita. Four simple ingredients make the best argument.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(494, 0.06, "triangle"); beep(587, 0.08, "triangle", 0.04, 0.08);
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
      <p class="tiny"><b>THE SHELF:</b> a short selection of grooming goods Frank uses behind the chairs and trusts enough to put on the shelf — <b>Captain Fawcett</b> pomades &amp; tonics (in store only: “Not available online”), In Store Oil Can Grooming's “A Road Less Travelled” coming soon, and the <b>Mercantile</b> — hand-curated pre-loved garments and accessories, from jackets to knives: “Items in it for the long haul. Stocked in store only. No carts, no online shop. If you see something you like, please come in.”</p>
      <p class="tiny">💈 Parking front and rear of the building, free street parking nearby. Traditional cuts · classic shaves · honest goods · uptown waterloo · established 2026. @thelonghaulbarberco 🪒</p>
      <button class="big-btn" id="lok">Back</button></div>`);
    $("#lok").addEventListener("click", () => { closeModal(); openLongHaul(); });
  }

  function longHaulHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back toward Seven Shores"),
      { x: 190, emoji: "💈", label: "Take the chair", fn: () => {
          if (!st.done.longhaulCut) { st.done.longhaulCut = true; GameAPI.save(); addCoins(2); sfx.buy(); } 
          toast("💈 You take the chair. <b>Frank</b> — twenty years behind the chair, from Vogue editorials to Salon International — takes the time to understand what you want out of the cut, then the clippers hum and the cape snaps shut. Traditional cut, classic shop. +2 🪙");
        } },
      { x: 255, emoji: "🎬", label: "Ask Frank about the road years", fn: () => {
        /* round 216: the story between the chair and the product shelf */
        /* round 311: New Year's week — Frank's road story ends uptown */
        if (nyeCountdown() !== null) {
          toast("🎬 New Year's week at the Long Haul: twenty years, Vogue editorials, a decade in England — and Frank's road story ends where it matters most, at 26 Regina St N, chair ready for the New Year.");
          beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
          return;
        }
        const l = [
          "🎬 Frank's résumé hangs over the chair in story form: twenty years, Vogue editorials, recognition from GQ, a decade running a shop in England — and Salon International in the mix.",
          "🎬 'Working and teaching in shops across the globe,' Frank says, cape snapping shut. The England decade came first; 26 Regina St N came home.",
          "🎬 You ask about the editorial years. Frank smiles: 'Every head is a shoot day.' The clippers hum their approval.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
      } },
      { x: 320, emoji: "🧴", label: "Browse the shelf", fn: () => {
          toast("🧴 The shelf: <b>Captain Fawcett</b> pomades and tonics — in store only, “not available online” — plus the Mercantile's hand-curated pre-loved garments, from jackets to knives. “Items in it for the long haul. No carts, no online shop. If you see something you like, please come in.”");
        } },
      { x: 385, emoji: "🪞", label: "Study yourself in the mirror", fn: () => {
          /* round 108: the barber-chair mirror — the look before the cut */
          /* round 308: New Year's week — the mirror agrees on one last look */
          if (nyeCountdown() !== null) {
            toast("🪞 New Year's week in the Long Haul mirror: no judgement, only angles — and the mirror has one suggestion for the countdown: a fresh cut, because every year deserves a good chair.");
            beep(523, 0.06, "triangle");
            return;
          }
          const l = [
            "🪞 The mirror over the chair: you, pre-cut, full of potential. Frank nods once. 'We'll work with that.' It's the highest praise in the shop.",
            "🪞 Every chair has a mirror, because a good cut is a conversation — and the mirror listens in. You wave. The reflection waves back, sharper.",
            "🪞 The mirror rule at Long Haul: no judgement, only angles. You find your good side. It was always there.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(523, 0.06, "triangle");
        } },
      { x: 450, emoji: "☕", label: "Pour an espresso", fn: () => {
          if (!st.done.longhaulEspresso) { st.done.longhaulEspresso = true; GameAPI.save(); addCoins(1); sfx.buy(); } 
          toast("☕ An espresso — <b>complimentary with any service</b>, and soft drinks too. That's the house rule: come in, take a break from the day, recharge yourself, and let them take care of the rest. +1 🪙");
        } },
      { x: 560, emoji: "🪒", label: "Book the luxury face shave", fn: () => {
          toast("🪒 The <b>luxury face shave</b>: hot towel, neck shave, straight razor — “It was healing. My mind is blown… months of stress had melted away.” Reviewers also swear by the hot towel &amp; neck shave that comes with the cut. Worth every penny, they say.");
        } },
      { x: 625, emoji: "✂️", label: "Ask about the shave menu", fn: () => {
        /* round 237: the two edges, between the luxury shave and the house rules */
        const l = [
          "✂️ Two ways to put an edge on it: the classic shave and the luxury face shave — hot towel, neck shave, straight razor. Reviewers say months of stress just melt away.",
          "✂️ You ask about the shave menu: classic and luxury — the luxury one brings the hot towel, the neck shave and the straight razor, and a review that says 'my mind is blown.'",
          "✂️ 'Shave or trim?' — both, done properly: traditional cuts, classic shaves, and a luxury face shave reviewers call healing.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(587, 0.06, "triangle"); beep(700, 0.08, "triangle", 0.04, 0.08);
      } },
      { x: 690, emoji: "📜", label: "Read the house rules", fn: () => {
          toast("📜 The house rules, by the door: walk-ins welcome, appointments guaranteed, clean hair for your appointment (hygiene matters here), phones on silent so everyone gets the full experience, cash and card both accepted — and a 6-hour courtesy notice for cancellations. Tips: cash is king.");
        } },
      /* round 200: the booking etiquette by the door — six hours' courtesy and cash tips */
      { x: 735, emoji: "📅", label: "Ask about the booking etiquette", fn: () => {
          toast("📅 The booking etiquette: six hours' courtesy notice for cancellations, tips in cash, phones on silent — the house rules by the door keep the chair honest for everyone.");
          beep(392, 0.06, "triangle"); beep(494, 0.08, "triangle", 0.05, 0.07);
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
      { x: 385, emoji: "🗺️", label: "Peek at the Map Room", fn: () => {
          /* round 113: the Map Room upstairs — private parties, reservations in advance */
          /* round 306: New Year's week — the Map Room keeps one more celebration */
          if (nyeCountdown() !== null) {
            toast("🗺️ New Year's week in the Map Room: the calendar upstairs already counts engagements, toasts and one thesis defense — and December 31 gets its own entry, written in cocktail pen.");
            beep(523, 0.06, "triangle");
            return;
          }
          const l = [
            "🗺️ The Map Room upstairs: private parties and menu consultations in advance — the kind of room where a birthday turns into an event and the cocktails arrive with a story.",
            "🗺️ 'The Map Room?' — the host points upstairs. Private parties, reserved ahead, and the best view of the kitchen pass from anywhere in the building.",
            "🗺️ The Map Room keeps its own calendar: engagements, toasts, one table that celebrated a thesis defense. Every map leads to a good night.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(523, 0.06, "triangle");
        } },
      { x: 450, emoji: "🛋️", label: "Take a booth", fn: () => {
          toast("🛋️ Elegant booths and button-tufted banquettes, seats around 40 — with a well-placed window over the kitchen, and the <b>Map Room</b> upstairs for private parties (reservations &amp; menu consultation in advance). Dinner from 5 p.m.; the bar runs till 1 a.m. Friday &amp; Saturday.");
        } },
      { x: 498, emoji: "🕯️", label: "Share this two-top", fn: () => shareTable("loloan") },
      { x: 560, emoji: "🍳", label: "Watch the kitchen pass", fn: () => {
          toast("🍳 Through the window: <b>Ikan Bakar</b> — fish marinated in aromatic spice paste, grilled in banana leaf, jasmine rice and sambal tomat — plus ngo hiang, chạo tôm on sugarcane, okoy fritters and the dark toasted-coconut Sop Kambing. Heat and flavour in equal parts, the way the warungs do it.");
        } },
      { x: 627, emoji: "🏛️", label: "Look up at the Marsland's story", fn: () => {
        /* round 224: the building's first life, between the kitchen pass and Oyster Sunday */
        const l = [
          "🏛️ Suite 509 lives in the Marsland building — a seven-storey former bowling alley beside the MacGregor Albert heritage district. A lobby bar where lanes once rolled: uptown does rewrite the endings.",
          "🏛️ The building remembers bowling; the bar remembers Bali — the original Loloan, Petitenget, 2004. Seven floors of history over one lobby bar.",
          "🏛️ You picture the Marsland before: lanes below, cocktails above. The heritage district keeps the neighbours; Loloan keeps the nights.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(440, 0.07, "sine"); beep(554, 0.09, "sine", 0.05, 0.09);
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

  function leeAndMeHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto Willis Way"),
      { x: 190, emoji: "👖", label: "Browse the denim wall", fn: () => {
          if (!st.done.leeandmeDenim) { st.done.leeandmeDenim = true; GameAPI.save(); addCoins(2); sfx.buy(); } 
          toast("👖 The denim wall: jeans &amp; trousers in every wash — the everyday staple that anchors the whole collection. Flip through the folds, find your rise, and check the racks for what it pairs with. +2 🪙");
        } },
      { x: 255, emoji: "🧥", label: "Feel the outerwear wall", fn: () => {
          /* round 108: the outerwear wall between the denim and the racks */
          /* round 297: New Year's week dresses the wall for one night */
          if (nyeCountdown() !== null) {
            toast("🧥 New Year's week at Lee & Me: the outerwear wall is stacked with everything Uptown winter deserves — and one jacket that is officially reserved for December 31. Nobody has to know which one.");
            beep(494, 0.07, "triangle");
            return;
          }
          const l = [
            "🧥 The outerwear wall: coats in every colour Uptown winter deserves. You try on the grey one. The grey one was made for you. Everyone knows it.",
            "🧥 Outerwear wall check: zips up, hood on, pockets deep enough for a whole afternoon of browsing. Winterloo-approved.",
            "🧥 The outerwear wall rotates with the seasons — right now it's all layers and warmth, and one jacket that is only there to be admired.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(494, 0.07, "triangle");
        } },
      { x: 320, emoji: "👗", label: "Flip through the racks", fn: () => {
          toast("👗 Tops, sweaters, dresses, outerwear, shoes &amp; bags — a curated collection from <b>50+ brands</b>: <b>Free People</b>, <b>Gentle Fawn</b>, <b>Dolce Vita</b>, <b>Pixie Mood</b> and <b>Z Supply</b>, with new stock arriving almost weekly.");
        } },
      /* round 202: the shoe wall between the racks and the jewellery counter */
      { x: 385, emoji: "👟", label: "Find the shoe wall", fn: () => {
          toast("👟 Shoes & bags share the curated racks — Free People to Pixie Mood, one aisle — and the full-length mirror by the fitting rooms gives every purchase its final verdict.");
          beep(494, 0.06, "triangle"); beep(587, 0.08, "triangle", 0.05, 0.07);
        } },
      { x: 450, emoji: "💎", label: "Try some Pilgrim jewellery", fn: () => {
          if (!st.done.leeandmeJewellery) { st.done.leeandmeJewellery = true; GameAPI.save(); addCoins(1); sfx.buy(); } 
          toast("💎 <b>Pilgrim jewellery</b> at the counter — delicate gold-tone chains, stacking rings and the little statement earrings everyone in uptown is wearing. And right here: the checkout, where Lee wraps every bag by hand. +1 🪙");
        } },
      { x: 560, emoji: "👗", label: "Peek in the fitting room", fn: () => {
          toast("👗 Two fitting rooms with soft curtains and a full-length mirror — the real test of any piece: how it moves when you do. “Buy it if it makes you happy; leave it if it doesn't.”");
        } },
      { x: 625, emoji: "🧵", label: "Ask about the boutique family", fn: () => {
        /* round 234: the family tree, between the fitting rooms and the new-stock crate */
        const l = [
          "🧵 The family tree: Lee's dad opened the first Denise Boutique in Bloor West Village back in 1990; Lee & Me opened in October 2020 — right in the middle of the pandemic, boutique and online shop the same month.",
          "🧵 You ask about the sisters: Burlington's Studio relaunched in early March 2024, Hamilton followed in late March — 'we basically opened two boutiques in one month.' Waterloo is the third, October 2026.",
          "🧵 A female-owned boutique and the baby sister of Denise — 1990 in Bloor West Village, 2020 through a pandemic, and now King St S with the entrance via Willis Way.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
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
          /* round 327: New Year's week — the kettle joins the countdown */
          toast(nyeCountdown() !== null
            ? "🧪 New Year's week at Dr. Sperling's desk: citizen science never sleeps, and the kettle stays on for the countdown. The whiteboard has one new hypothesis — uptown, sample size: everyone."
            : "🧪 Dr. Sperling waves from her desk — citizen science never sleeps.");
        }
        closeModal();
      });
      $("#rok").addEventListener("click", () => { closeModal(); laurSperlingOffice(); });
    });
    $("#rok").addEventListener("click", () => { closeModal(); openLaurier(); });
  }

  /* ---------------- Wilfrid Laurier University — Dr. Alvin Woods Building (round 147) ---------------- */
  function openDawb() {
    showModal(`<div class="result"><div class="big-emoji">🎓🏛️</div>
      <h2>Dr. Alvin Woods Building</h2>
      <p class="mini-sub">Everyone calls it <b>the DAWB</b>. It opened in <b>1970</b> as Laurier's Central Teaching Building, took Dr. Alvin Woods's name in <b>1996</b>, and was renovated from top to bottom in <b>2007</b>. Five floors, home of the <b>Faculty of Arts</b>.</p>
      <button class="big-btn" id="dawb-in">🚪 Step into the lobby</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="dawb-cs">🛗 Up to Communication Studies, 3-134</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just passing by</button></div>`);
    $("#dawb-in").addEventListener("click", () => enterInterior("dawb"));
    $("#dawb-cs").addEventListener("click", () => enterInterior("commstudies"));
    $("#rok").addEventListener("click", closeModal);
  }

  /* the first look at something in the building is worth a coin */
  function dawbOnce(key, msg) {
    const st = GameAPI.state;
    if (!st.done[key]) { st.done[key] = true; GameAPI.save(); addCoins(1); msg += " +1 🪙"; }
    toast(msg);
  }

  function dawbHotspots() {
    return [
      ifDoor("Step back out to Albert Street"),
      { x: 241, emoji: "🟣", label: "Read the Faculty of Arts timeline", fn: () =>
          dawbOnce("dawbTimeline", "🟣 1924 Waterloo College · 1960 Waterloo Lutheran University · 1970 this building opens · 1973 Wilfrid Laurier University · 2007 the DAWB, renovated.") },
      { x: 333, emoji: "🤫", label: "Ask about the quiet study floors", fn: () => {
          /* round 109: floors 3 to 5 — the quiet study rooms the regulars keep coming back to */
          /* round 309: New Year's week — the quiet floors keep one more silence */
          if (nyeCountdown() !== null) {
            toast("🤫 New Year's week on the DAWB quiet floors: highlighters pause, the thesis paragraph waits politely, and even the silence agrees — some years deserve a good bookend.");
            beep(440, 0.06, "sine");
            return;
          }
          const l = [
            "🤫 Floors 3 to 5: the quiet study rooms. A student gives you a respectful thumbs-up. The silence here is community-built.",
            "🤫 The quiet study floors hum with highlighters and quiet triumph. Somewhere on 4, a thesis paragraph finally works.",
            "🤫 'Save me a seat?' — the universal DAWB greeting. You point at the good window chair. It's taken. It's always taken.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(440, 0.06, "sine");
        } },
      { x: 425, emoji: "🦅", label: "Browse the Hawk Shop", fn: () =>
          dawbOnce("dawbHawkShop", "🦅 Laurier's campus store: hoodies in purple and gold, textbooks, supplies, giftware and tech.") },
      { x: 520, emoji: "🎒", label: "Chat with a student", fn: () =>
          toast("🎒 \"There used to be a one-way escalator in here. The 2007 renovation took it out. Now we wait for the elevator together!\"") },
      { x: 591, emoji: "🛗", label: "Take the elevator to the third floor", fn: () => {
          beep(784, 0.12, "triangle"); beep(988, 0.16, "triangle", 0.05, 0.14);
          enterInterior("commstudies");
        } },
      { x: 657, emoji: "🎓", label: "Ask what DAWB stands for", fn: () => {
        /* round 228: the name on the door, between the elevator and the directory */
        const l = [
          "🎓 DAWB stands for Dr. Alvin Woods Building — five floors of Laurier, one busy concourse, and a name the whole campus shortens to four letters.",
          "🎓 You ask what the letters mean: Dr. Alvin Woods Building. Purple and gold outside, quiet study floors within.",
          "🎓 'DAWB?' — a student translates: Dr. Alvin Woods Building. 'But everyone just says DAWB. It's faster between classes.'",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
      } },
      { x: 723, emoji: "🧭", label: "Check the directory", fn: () => {
          showModal(`<div class="result"><div class="big-emoji">🧭</div>
            <h2>DAWB directory</h2>
            <p class="mini-sub"><b>5-106</b> Faculty of Arts and Arts academic advising<br><b>3-134</b> Department of Communication Studies<br><b>Floors 3 to 5</b> Quiet study rooms<br><b>1-102</b> Graduate Admissions<br><b>Main concourse</b> Hawk Shop</p>
            <p class="tiny">How to read a Laurier room number: the first digit is the floor. DAWB 3-134 is on the third floor, room 134.</p>
            <button class="big-btn" id="rok">Got it</button></div>`);
          $("#rok").addEventListener("click", closeModal);
        } },
    ];
  }

  function commStudiesHotspots() {
    return [
      { x: 84, emoji: "🛗", label: "Take the elevator down to the lobby", fn: () => {
          beep(988, 0.12, "triangle"); beep(784, 0.16, "triangle", 0.05, 0.14);
          enterInterior("dawb", 591);
        } },
      { x: 176, emoji: "📬", label: "Peek at the mail slots", fn: () =>
          dawbOnce("csMail", "📬 One slot for everyone in the department, stuffed with envelopes, journals and essays.") },
      { x: 240, emoji: "📣", label: "Read the student association poster", fn: () =>
          dawbOnce("csStudents", "📣 The Communications Student Association is run by students, for students in the program. New members welcome!") },
      { x: 411, emoji: "💬", label: "Talk to Sylvia Hoang, program assistant", fn: openSylvia },
      { x: 325, emoji: "🔢", label: "Decode a Laurier room number", fn: () => {
          /* round 115: the DAWB directory rule — first digit is the floor */
          const l = [
            "🔢 The rule on the directory board: the first digit is the floor. DAWB 3-134 is the third floor, room 134 — the Communication Studies home. You decode 5-106 (Faculty of Arts) without looking up. Show-off.",
            "🔢 1-102 is Graduate Admissions, 3-134 is Comm Studies, and the quiet study rooms live on 3 to 5. The building reads like a map once you know the trick.",
            "🔢 You decode your own locker number using the Laurier rule. It works. The directory board approves silently.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(587, 0.06, "triangle");
        } },
      { x: 521, emoji: "🤫", label: "Respect the quiet floor", fn: () =>
          /* round 207: the hush between Sylvia's desk and the department board */
          dawbOnce("csQuiet", "🤫 You slow to a whisper on the Comm Studies floor — home is 3-134, and the quiet study rooms run from 3 to 5. Somewhere down the hall, a page turns like a secret.") },
      { x: 632, emoji: "📋", label: "See what the department studies", fn: () => {
          showModal(`<div class="result"><div class="big-emoji">📋📡</div>
            <h2>What we study</h2>
            <p class="mini-sub">Communication Studies looks at where <b>language, media and culture</b> meet. It is one of the largest programs at Laurier, with six areas of strength:</p>
            <p class="mini-sub">📻 Media and communication history<br>💭 Media and cultural theory<br>📷 Visual communication<br>🌍 Global communication<br>🎬 Cultural and creative industries<br>📱 Digital media studies</p>
            <button class="big-btn" id="rok">Fascinating!</button></div>`);
          $("#rok").addEventListener("click", closeModal);
        } },
      { x: 730, emoji: "📺", label: "Explore a century of media", fn: () =>
          dawbOnce("csShelf", "📺 A wooden radio, a typewriter, a film camera, a rotary phone and a television with rabbit ears. Everything your phone does now!") },
    ];
  }

  function openSylvia() {
    const st = GameAPI.state;
    const fig = `<svg viewBox="70 44 280 300" style="height:min(170px,28vh);width:auto" role="img" aria-label="Sylvia Hoang at the front desk">${buildCharacter(SYLVIA, "wave")}</svg>`;
    const say = (title, html) => {
      showModal(`<div class="result"><h2>${title}</h2>${html}<button class="big-btn" id="rok">Back to the desk</button></div>`);
      $("#rok").addEventListener("click", openSylvia);
    };
    showModal(`<div class="result"><div style="text-align:center">${fig}</div>
      <h2>Sylvia Hoang</h2>
      <p class="mini-sub"><b>Program Assistant, Department of Communication Studies</b> · DAWB 3-134</p>
      <p class="mini-sub">"Hi, welcome to Communication Studies! What can I help you with?"</p>
      <button class="big-btn" id="syl-prog">🎓 Which programs are here?</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="syl-adv">🧭 Who do I see about advising?</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="syl-form">📄 Hand in a form</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="syl-bye">👋 Thanks, Sylvia!</button></div>`);
    $("#syl-prog").addEventListener("click", () => say("🎓 The programs", `<p class="mini-sub">A <b>BA in Communication Studies</b>, a combined <b>BA in Cultural Studies</b>, and an <b>MA in Communication Studies</b> with a co-op option: a work term in communications as part of the degree.</p>`));
    $("#syl-adv").addEventListener("click", () => say("🧭 Advising", `<p class="mini-sub">Undergraduate and graduate advising each have their own contact on the department's web page. For anything about an Arts degree as a whole, <b>Arts academic advising</b> is two floors up, in <b>DAWB 5-106</b>.</p>`));
    $("#syl-form").addEventListener("click", () => {
      closeModal();
      if (!st.done.csForm) { markDone("csForm"); addCoins(2); }
      sfx.coin();
      toast("📄 Stamped, dated and in the right tray before you've put your pen away. Thank you, Sylvia!");
    });
    $("#syl-bye").addEventListener("click", () => { closeModal(); toast("👋 \"Have a great day!\""); });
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

  function bookstoreHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto Public Square"),
      { x: 260, emoji: "📖", label: "Flip through a picture book", fn: () => {
          /* round 310: New Year's week — the picture book reads one more page */
          if (nyeCountdown() !== null) {
            toast("📖 New Year's week at Chapter & Verse: the picture book about the heron on Herbertville Creek gets read one more page — the resident cat supervises, with strong opinions about every genre, especially this one.");
            beep(500, 0.06);
            return;
          }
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
      { x: 350, emoji: "🪑", label: "Sink into the reading nook", fn: () => {
          /* round 106: the shop's reading nook — tall shelves, one armchair, zero hurry */
          const l = [
            "🪑 The reading nook at Chapter & Verse: one armchair, one lamp, and a 'just one more chapter' that lasts an hour.",
            "🪑 Someone left a bookmark in the nook book — page 88, pressed maple leaf. The shop frames it every winter.",
            "🪑 The nook chair is reserved for browsers who found something good. You qualify. Sit.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(440, 0.07, "triangle");
        } },
      /* round 197: bookstore time on the left wall — the clock that runs slow on purpose */
      { x: 160, emoji: "🕰️", label: "Check the shop clock", fn: () => {
          toast("🕰️ The shop clock runs a little slow — in a bookstore, that's practically a policy. Nobody has complained since 1984.");
          beep(392, 0.06, "sine"); beep(494, 0.08, "sine", 0.05, 0.07);
        } },
      { x: 505, emoji: "📚", label: "Browse the local shelf", fn: () => {
        /* round 211: the local authors shelf between the staff pick and the shop cat */
        const l = [
          "📚 The local authors shelf: three memoirs about winter, one novel set entirely on King Street in November, and a poetry pamphlet that smells faintly of the Grist Mill.",
          "📚 You flip through the local shelf — a history of bridges, a mystery at the log schoolhouse, and a cookbook that argues about gravy. Correctly.",
          "📚 The local shelf is small and well-read. Someone dog-eared the bridge chapter. The shop pretends not to see.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(500, 0.06); beep(590, 0.08, "triangle", 0.04, 0.08);
      } },
      { x: 699, emoji: "🕯️", label: "Share this two-top", fn: () => shareTable("books") },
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
      ${hoursNote("library")}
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
          } else if (nyeCountdown() !== null) {
            /* round 307: New Year's week — the pay phone rings for one last call */
            toast("☎️ New Year's week at the library pay phone: it rings twice for nobody, and twice for everybody — the Albert Street entryway keeping one old-fashioned way to say 'see you at midnight.'");
          } else {
            toast("☎️ The pay phone rings twice for nobody. Some things are worth keeping.");
          }
        } },
      { x: 207, emoji: "🕯️", label: "Share this two-top", fn: () => shareTable("library") },
      { x: 245, emoji: "🪪", label: st.done.wplCard ? "Show your library card" : "Get a FREE library card", fn: () => {
          st.done.wplCard ? wplBagModal() : wplCardCeremony();
        } },
      { x: 300, emoji: "🖥️", label: "Search the catalogue", fn: () => {
          /* round 109: the catalogue computer — every shelf in Uptown, searchable */
          /* round 319: New Year's week — the catalogue knows one more title */
          if (nyeCountdown() !== null) {
            toast("🖥️ New Year's week at the catalogue computer: it finds it in four keystrokes — 'books to read on the couch of January 1' — and the shelf is two rows over, right where the warm window seat is.");
            beep(660, 0.06, "sine");
            return;
          }
          const l = [
            "🖥️ The catalogue computer finds it in four keystrokes: title, author, 'available.' The shelf is two rows over. The library grins.",
            "🖥️ You search the catalogue for 'dragon stories with dogs on the cover.' Zero results, somehow. The librarian suggests 'ask at the desk.' You do.",
            "🖥️ The catalogue knows where every book lives — and holds the ones that are out. Reserves are free, like everything else here.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(660, 0.06, "sine");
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
          toast(`📖 Borrowed: ${t} — due ${due}, 3 weeks, renewable at any desk or online.${nyeCountdown() !== null ? " New Year's week reading, officially sanctioned." : ""}`);
          beep(523, 0.07); beep(659, 0.09, "sine", 0.05, 0.1);
        } },
      { x: 416, emoji: "🪜", label: "Lower level and study rooms", fn: visitLibraryRooms },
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
      ${hoursNote("ethels")}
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
          } else if (nyeCountdown() !== null) {
            /* round 302: New Year's week — the wall keeps one more story */
            toast("🪩 New Year's week at Ethel's: the thrifted wall keeps collecting stories — the neon rescued from Detroit's Ethel's glowing over a room already planning its favourite night of the year.");
          } else {
            toast("🪩 The wall keeps collecting stories. The macaw has opinions about the beer taps.");
          }
        } },
      { x: 320, emoji: "🎶", label: "Scout the live-music stage", fn: () => {
          if (!st.done.ethelsLive) { st.done.ethelsLive = true; GameAPI.save(); addCoins(1); }
          const l = ["🎶 Wednesday nights the stage wakes up: live music 7:30–10:30 pm, right on wing night. Today the mics are cold — but the cord stands by.", "🎶 Turk & The Hobbits play every third Wednesday. The regulars already know; they're saving the front tables.", "🎶 Someone taped a set list to the monitor: 'requests welcome, volume negotiable.' Glenn calls that the Ethel's covenant."];
          toast(l[gardenI % l.length]); gardenI++;
          beep(440, 0.06, "sine"); beep(554, 0.08, "sine", 0.05, 0.08);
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
      { x: 583, emoji: "🫖", label: "Share this two-top", fn: () => shareTable("ethels") },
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
      ${hoursNote("macgregor")}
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

  function macGregorHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King Street"),
      { x: 150, emoji: "🔔", label: "Ring the school bell", fn: () => {
        beep(880, 0.12, "triangle"); beep(880, 0.12, "triangle", 0.2, 0.32);
        if (!st.done.macBell) { st.done.macBell = true; GameAPI.save(); addCoins(1); }
        /* round 310: New Year's week — the last bell of the year rings louder */
        if (nyeCountdown() !== null) {
          toast("🔔 BRRRING! New Year's week at MacGregor — the last bell of the year rings a little louder: 8:30 doors, break at 10:30, lunch at 1:10, out at 2:50, and the holidays officially begin.");
        } else {
          toast("🔔 BRRRING! 8:30 — doors open, office at 8:00. Break at 10:30, lunch at 1:10, out at 2:50. +1 🪙");
        }
        } },
      { x: 215, emoji: "🕰️", label: "Ask about two centuries of school", fn: () => {
        /* round 227: the school's long memory, between the bell and the blackboard */
        /* round 311: New Year's week — two centuries add one more */
        if (nyeCountdown() !== null) {
          toast("🕰️ New Year's week at MacGregor: 1820 to now, more than 200 years of school bells at King & Central — and the count is about to tick over into another one. Jonathan Good would approve of the math.");
          beep(440, 0.07, "sine"); beep(554, 0.09, "sine", 0.05, 0.09);
          return;
        }
        const l = [
          "🕰️ Two centuries in one corner: Erb builds a log schoolhouse here in 1820, a stone school takes over in 1842, and MacGregor carries on — grades 6 to 8, about 510 students.",
          "🕰️ The school's memory is long: the log schoolhouse moved to Waterloo Park, the years at Central Schoolhouse carried on until 1842, and the lessons never missed a day.",
          "🕰️ You do the math: 1820 to today, more than 200 years of school bells at King & Central. Jonathan Good started it; the blackboard keeps writing.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(440, 0.07, "sine"); beep(554, 0.09, "sine", 0.05, 0.09);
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
      { x: 580, emoji: "🍲", label: "Read the community dinner flyer", fn: () => {
          /* round 114: the December Community Dinner — hot meal, entertainment, prizes */
          /* round 309: New Year's week — the flyer gets one more read */
          if (nyeCountdown() !== null) {
            toast("🍲 New Year's week at MacGregor: the December Community Dinner flyer is up by the office — hot meal, entertainment, prizes — and every student reads it twice, because December is officially almost over.");
            beep(494, 0.06, "triangle");
            return;
          }
          const l = [
            "🍲 The December Community Dinner flyer is up by the office: hot meal, entertainment, prizes — the whole school eating together. The bell rings in sympathy.",
            "🍲 Community dinner at MacGregor: the kind of night where grade 6 teaches grade 8 the table manners and everyone wins a prize. Flyers already up.",
            "🍲 'Hot meal, entertainment, prizes' — three words every student on King Street reads twice. December is coming. The flyer knows.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(494, 0.06, "triangle");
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
      <button class="big-btn" id="in-carnegie">🚪 Enter the 1905 vestibule</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="carnegie-story">📜 The full Carnegie story</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="carnegie-today">🏢 What 40 Albert St is today</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Admire the façade</button></div>`);
    $("#in-carnegie").addEventListener("click", () => enterInterior("carnegieEntry", 340));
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

  // The two rows follow the historic plan, viewed from the front steps.
  const carnegiePlan = {
    carnegieReference: "Reference room", carnegieStacks: "Stack room", carnegieOffice: "Librarian’s room",
    carnegie: "General reading room", carnegieLobby: "Delivery lobby", carnegieKids: "Children’s room",
    carnegieEntry: "Vestibule"
  };
  function openCarnegiePlan() {
    const rooms = Object.entries(carnegiePlan).map(([id, name]) =>
      `<button data-visit="${id}" aria-current="${inside.id === id ? "location" : "false"}">${name}</button>`);
    showModal(`<div class="archive-map">
      <h2>Carnegie Library</h2>
      <p>1905 layout · Select a room to visit</p>
      <div class="archive-rooms">${rooms.join("")}</div>
      <button id="archive-out">Front steps · Albert Street ↓</button>
    </div>`);
    document.querySelectorAll("[data-visit]").forEach(el => {
      el.onclick = () => enterInterior(el.dataset.visit, 390);
    });
    $("#archive-out").onclick = () => { closeModal(); exitInterior(); };
  }
  const carnegieRoutes = {
    carnegieEntry: () => [ifDoor("Front steps to Albert Street"),
      roomLink(390,"🪜","Up to the delivery lobby","carnegieLobby",390)],
    carnegieLobby: () => [
      roomLink(84,"📖","General reading room","carnegie",90),
      roomLink(390,"📚","Look behind the desk into the stacks","carnegieStacks",390),
      roomLink(490,"🪜","Down to the vestibule","carnegieEntry",390),
      roomLink(696,"🧸","Children’s room","carnegieKids",84)],
    carnegie: () => [
      roomLink(84,"🚪","Back to the lobby","carnegieLobby",84),
      roomLink(700,"📚","Go to the reference room","carnegieReference",695)],
    carnegieKids: () => [
      roomLink(84,"🚪","Back to the lobby","carnegieLobby",696),
      roomLink(700,"🗝️","View the librarian’s room","carnegieOffice",84)],
    carnegieStacks: () => [roomLink(390,"🚪","Back to the desk","carnegieLobby",390),
      { x: 184, emoji: "📚", label: "Browse the collection", fn: openCarnegieStory }],
    carnegieOffice: () => [roomLink(84,"🚪","Back to the children’s room","carnegieKids",700),
      { x: 350, emoji: "📜", label: "Read the library’s story", fn: openCarnegieStory }],
    carnegieReference: () => [roomLink(695,"🚪","Back to the reading room","carnegie",700)]
  };

  function carnegieHotspots(id) {
    const st = GameAPI.state;
    const activities = [
      { room: "carnegie", x: 222, emoji: "🕯️", label: "Take a seat at the 1905 reading desk", fn: () => {
          if (!st.done.carnegieDesks) { st.done.carnegieDesks = true; GameAPI.save(); addCoins(1); }
          toast("🕯️ Oak desks, green glass banker's lamps, and a silence like snowfall — this is how 40 Albert St felt in 1905. You borrow nothing and read everything. +1 🪙");
          beep(392, 0.07, "triangle"); beep(494, 0.09, "triangle", 0.05, 0.08);
        } },
      { room: "carnegie", x: 142, emoji: "🕯️", label: "Share this two-top", fn: () => shareTable("carnegie") },
      { room: "carnegieEntry", x: 240, emoji: "🏛️", label: "Ask how old the room is", fn: () => {
        /* round 231: the library's age, between the reading desk and the card catalogue */
        const l = [
          "🏛️ You ask how old the room is: 1905 — the Carnegie at 40 Albert St has been keeping light and stories ever since, and Habitat for Humanity Canada has called it head office since 1990.",
          "🏛️ 'How long has this been here?' — since 1905. The card catalogue remembers; the banker's lamps still glow; the stained glass still holds the light.",
          "🏛️ The Carnegie's math is simple: 1905 to now, one address — a library first, a charity's head office since 1990, and always a seat by the window.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(440, 0.07, "sine"); beep(554, 0.09, "sine", 0.05, 0.09);
      } },
      { room: "carnegieLobby", x: 300, emoji: "🗂️", label: "Work the card catalogue", fn: () => {
          if (!st.done.carnegieCards) { st.done.carnegieCards = true; GameAPI.save(); addCoins(1); }
          toast("🗂️ Every book in Waterloo on index cards — pull a drawer, read the card, find the shelf. No screens, no fines, just the small brass handles. +1 🪙");
        } },
      { room: "carnegieReference", x: 350, emoji: "💡", label: "Read under the banker's lamp", fn: () => {
          if (!st.done.carnegieLamp) { st.done.carnegieLamp = true; GameAPI.save(); addCoins(1); toast("💡 Green glass, brass stem, warm pool of light — the banker's lamp is the 1905 reading room's favourite sentence, and you just read it. +1 🪙"); }
          else {
            const l = ["💡 You tilt the shade; the light pools again. Some traditions are just good lighting.", "💡 The lamp hums its one note. Nobody minds — it's the quietest band in Waterloo."];
            toast(l[gardenI % l.length]); gardenI++;
          }
          beep(660, 0.05, "sine"); beep(524, 0.08, "sine", 0.05, 0.07);
        } },
      { room: "carnegie", x: 420, emoji: "🪟", label: "Study the stained glass", fn: () => {
          if (!st.done.carnegieGlass) { st.done.carnegieGlass = true; GameAPI.save(); addCoins(1); }
          toast("🪟 The stained-glass window east of the door — red, gold, blue and green, exactly where Charles Moogk designed it. At dusk it throws colour across the reading room floor. +1 🪙");
        } },
      { room: "carnegie", x: 560, emoji: "🎖️", label: "Read the honour roll", fn: () => {
          if (!st.done.carnegieRoll) { st.done.carnegieRoll = true; GameAPI.save(); addCoins(1); }
          toast("🎖️ The bronze honour roll on the south façade: IN MEMORIAM. Waterloo names its fallen here, every day, in the library it built for them. +1 🪙");
        } },
      { room: "carnegieKids", x: 615, emoji: "📖", label: "Join the story hour", fn: () => {
          if (!st.done.carnegieStories) { st.done.carnegieStories = true; GameAPI.save(); addCoins(1); }
          toast("📖 Story hour — the first one was back in 1922. Little chairs, big picture books, and the whole family library of Waterloo singing along. +1 🪙");
        } },
      { room: "carnegieEntry", x: 690, emoji: "🏗️", label: "Read today's plaque", fn: () => {
          if (!st.done.carnegieToday) { st.done.carnegieToday = true; GameAPI.save(); addCoins(1); }
          toast("🏗️ Public library 1905–1966 · police detachment 1966–1990 · Habitat for Humanity Canada since 1990. Same red Milton brick, ever-changing mission. +1 🪙");
        } },
      { room: "carnegie", x: 745, emoji: "⛄", label: "Look out at Carnegie Green", fn: () => {
          /* round 302: New Year's week from the Carnegie window */
          if (nyeCountdown() !== null) {
            toast("⛄ New Year's week over Carnegie Green: the gazebo standing quiet in the cold, the picnic lawns waiting for Winterloo — and the Snow King's reign one countdown away.");
            beep(330, 0.08, "sine");
            return;
          }
          /* round 350: the Winterloo bridge — Jan 1–23, 2027, the green gets festival-ready */
          const wloo = winterlooCountdown();
          if (wloo !== null) {
            toast(wloo === 0
              ? "⛄ Today is Winterloo 2027: the Snow King reigns at the Carnegie Green gazebo — ice-carving demonstrations and family entertainment uptown-wide, right past this 1905 window."
              : `⛄ Winterloo 2027 is in ${wloo} day${wloo === 1 ? "" : "s"} over Carnegie Green: the gazebo is being readied for the Snow King's reign, and the whole green is counting down to Saturday, January 23, uptown-wide.`);
            beep(330, 0.08, "sine");
            return;
          }
          toast("⛄ Carnegie Green outside: the gazebo, the picnic lawns, and every Winterloo the Snow King reigning beside a 1905 library. Number 85's porch is a short stroll up Albert.");
          beep(330, 0.08, "sine");
        } },
    ];
    return [...carnegieRoutes[id](), ...activities.filter(h => h.room === id)].sort((a,b) => a.x - b.x);
  }

  /* ---------------- Words Worth Books — 96 King St S (round 101) ---------------- */
  function openWordsWorth() {
    showModal(`<div class="result"><div class="big-emoji">📚🕵️</div>
      <h2>Words Worth Books — 96 King St S</h2>
      <p class="mini-sub">Uptown's independent bookshop <b>since 1984</b> — opened by Tricia Siemens & Chuck Erion, women-owned since 2011 when staff David Worsley & Mandy Brouse bought the store. Forty-two years at the same address on King St S, through e-readers, Amazon, the pandemic and the ION construction.</p>
      <p class="mini-sub">The best in new Canadian & international fiction, a carefully considered backlist, a <b>top-notch Mystery section</b>, a children's reading nook — and special orders for the <b>hard-to-find and the out-of-print</b> from a catalogue of 5,000,000+ titles.</p>
      ${hoursNote("wordsworth")}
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
      { x: 280, emoji: "📖", label: "Wander the backlist shelves", fn: () => {
          if (!st.done.wwBacklist) { st.done.wwBacklist = true; GameAPI.save(); addCoins(1); toast("📖 The carefully considered backlist — the quiet shelves where books wait for their next reader. Forty-two years of good instincts, spine out. +1 🪙"); }
          else if (nyeCountdown() !== null) {
            /* round 303: New Year's week — the quiet shelves make one recommendation */
            toast("📖 New Year's week in the backlist: forty-two years of good instincts, and the quiet shelves make exactly one recommendation — a book to finish before the year turns, and a sequel-shaped excuse to stay up past midnight.");
          } else {
            const l = ["📖 You pull a decade-old paperback; the bookclub sticker is still on the first page. Somebody never finished it.", "📖 The backlist hums. Every shelf here earned its spot."];
            toast(l[gardenI % l.length]); gardenI++;
          }
          beep(494, 0.06, "triangle"); beep(587, 0.08, "triangle", 0.05, 0.08);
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
      { x: 585, emoji: "🕯️", label: "Share this two-top", fn: () => shareTable("wordsworth") },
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
      ${hoursNote("carryon")}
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

  function carryOnHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St N"),
      { x: 190, emoji: "🆕", label: "Check the new-releases rack", fn: () => {
          if (!st.done.coNew) { st.done.coNew = true; GameAPI.save(); addCoins(1); }
          toast("🦸 New this week: the spin rack holds every new release — Judge Dredd trades, The Flash, Ghost Rider and whatever else came in Tuesday. +1 🪙");
          beep(392, 0.07, "triangle"); beep(494, 0.09, "triangle", 0.05, 0.08);
        } },
      { x: 250, emoji: "🖼️", label: "Study the shop's history wall", fn: () => {
          if (!st.done.coHistory) { st.done.coHistory = true; GameAPI.save(); addCoins(1); toast("🖼️ Since 1980 — 46 years of graphic novels, comics and collectibles, and Andy Brast has run the shop for 35 of them. The walls remember every long box that passed through. +1 🪙"); }
          else if (nyeCountdown() !== null) {
            /* round 303: New Year's week — the history wall counts down too */
            toast("🖼️ New Year's week at Carry-On: forty-six years on King St N, and the history wall is already framing the next one — Bella the shop dog approves of anyone browsing the long boxes at midnight-ish.");
          } else {
            const l = ["🖼️ Forty-six years on King St N. The shelves have moved; the comics haven't.", "🖼️ You count the years on the history wall. Andy just smiles and hands you a long box."];
            toast(l[gardenI % l.length]); gardenI++;
          }
          beep(440, 0.06, "triangle"); beep(554, 0.08, "triangle", 0.05, 0.08);
        } },
      { x: 310, emoji: "📦", label: "Flip through the long boxes", fn: () => {
          if (!st.done.coBoxes) { st.done.coBoxes = true; GameAPI.save(); addCoins(1); }
          toast("📦 The long boxes: stacks weighed down with back issues. Flip, flip, flip — that's the sound of a Saturday afternoon in Uptown. +1 🪙");
        } },
      { x: 408, emoji: "📚", label: "Scan the graphic-novel wall", fn: () => {
          if (!st.done.coGN) { st.done.coGN = true; GameAPI.save(); addCoins(1); }
          toast("📚 The graphic-novel wall runs the length of the shop — and sun-faded posters line the windows, protecting precious titles from the same light damage. +1 🪙");
        } },
      { x: 453, emoji: "🕯️", label: "Share this two-top", fn: () => shareTable("carryon") },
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
      ${hoursNote("poppy")}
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

  function poppyHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St N"),
      { x: 190, emoji: "🔥", label: "Watch the deck oven", fn: () => {
          if (!st.done.poOven) { st.done.poOven = true; GameAPI.save(); addCoins(1); }
          toast("🔥 Oven-to-table: Poppy's hand-rolls Montreal-style bagels — kettle-boiled, deck-baked, straight from the oven to the counter. +1 🪙");
          beep(392, 0.07, "triangle"); beep(494, 0.09, "triangle", 0.05, 0.08);
        } },
      { x: 250, emoji: "☕", label: "Refill the bottomless coffee", fn: () => {
          if (!st.done.poCoffee) { st.done.poCoffee = true; GameAPI.save(); addCoins(1); toast("☕ The coffee is bottomless — that's not a slogan, it's a policy. Bagel warm, cup refilled, queue moving. +1 🪙"); }
          else {
            const l = ["☕ The pot comes back before you ask. That's the Poppy's rhythm.", "☕ Steam curls off the refill. Somewhere, a bagel is being hand-rolled."];
            toast(l[gardenI % l.length]); gardenI++;
          }
          beep(523, 0.06, "sine"); beep(659, 0.08, "sine", 0.05, 0.08);
        } },
      { x: 310, emoji: "🧈", label: "Browse the schmear wall", fn: () => {
          if (!st.done.poSchmear) { st.done.poSchmear = true; GameAPI.save(); addCoins(1); }
          toast("🧈 The schmear wall: plain, scallion, jalapeño — and the house pride, cinnamon brown sugar cream cheese, which demands a blueberry bagel. +1 🪙");
        } },
      { x: 364, emoji: "🫖", label: "Share this two-top", fn: () => shareTable("poppy") },
      { x: 408, emoji: "🥯", label: "Read today's feature bagel", fn: () => {
          if (!st.done.poFeature) { st.done.poFeature = true; GameAPI.save(); addCoins(1); }
          toast("🥯 Chalked fresh daily: dill/cheddar/asiago Monday, pretzel Tuesday, caramelized onion & rosemary Wednesday, apple pie Thursday, jalapeño cheddar Friday, baker's choice Saturday & Sunday. +1 🪙");
        } },
      { x: 498, emoji: "🥪", label: "Order The Lox or Wake and Bake", fn: () => {
          if (!st.done.poLox) { st.done.poLox = true; GameAPI.save(); addCoins(1); }
          toast("🥪 The Lox — cold-smoked salmon, red onion, capers, pickles, dill (ask for the jalapeño schmear) — and the Wake and Bake: fried egg, caramelized onions, tomato, spinach, cheddar, bacon schmear. +1 🪙");
        } },
      { x: 578, emoji: "🌙", label: "Check the late-night window", fn: () => {
        /* round 298: the first-dip rule — the payout fires before the calendar branch */
        if (!st.done.poLate) { st.done.poLate = true; GameAPI.save(); addCoins(1); }
        else if (nyeCountdown() !== null) {
          toast("🌙 New Year's week at Poppy's: the late window runs Friday & Saturday, 11:30 PM – 3 AM — and the family-run oven is already thinking about the weekend ahead. Montreal-style, oven-to-table, all year.");
          beep(523, 0.06, "sine"); beep(659, 0.08, "sine", 0.05, 0.08);
          return;
        }
        toast("🌙 Friday & Saturday, 11:30 PM – 3 AM: while King Street is still humming, Poppy's oven stays lit. Bagels for the night owls. +1 🪙");
        beep(523, 0.06, "sine"); beep(659, 0.08, "sine", 0.05, 0.08);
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
      ${hoursNote("caesar1858")}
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

  function caesarHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St N"),
      { x: 190, emoji: "🍹", label: "Build your own Caesar", fn: () => {
          if (!st.done.cyBYO) { st.done.cyBYO = true; GameAPI.save(); addCoins(1); }
          toast("🍹 Build Your Own: choose everything down to the rim and every garnish in between — celery salt, dill, a shrimpy on the rim, beef skewers, wings, pickles. 'A Caesar lover's dream come true.' +1 🪙");
          beep(392, 0.07, "triangle"); beep(494, 0.09, "triangle", 0.05, 0.08);
        } },
      { x: 250, emoji: "🛋️", label: "Peek at the upstairs lounge", fn: () => {
          if (!st.done.cyLounge) { st.done.cyLounge = true; GameAPI.save(); addCoins(1); toast("🛋️ The upstairs lounge — Piper & Libby Walker's quiet second floor. Every December it becomes the holiday lounge, mugs in hand while the street glittered below. +1 🪙"); }
          else {
            /* round 298: New Year's week — the holiday lounge is already in full swing */
            if (nyeCountdown() !== null) {
              toast("🛋️ New Year's week in the upstairs lounge: December mode is at full swing — mugs in hand while the street glittered below. Piper & Libby would call this the best seat in Uptown for watching the year out.");
            } else {
              const l = ["🛋️ The lounge keeps its own hours: December, holiday mode, always.", "🛋️ Up here the Caesar hums lower. The downtown lights do the rest."];
              toast(l[gardenI % l.length]); gardenI++;
            }
          }
          beep(440, 0.06, "sine"); beep(554, 0.08, "sine", 0.05, 0.08);
        } },
      { x: 310, emoji: "🧱", label: "Scan the 48 signature Caesars", fn: () => {
          if (!st.done.cyWall) { st.done.cyWall = true; GameAPI.save(); addCoins(1); }
          toast("🧱 The signature wall: 48 Caesars — Korean Beef, Feeling Dill, Bacon Bomb, Scorpion (extra hot), Lucky Irish, Smashville, Maple BBQ, Beet Drop (vegan), Everything Caesar… and the 1858 Flight, $18.58, new every month. +1 🪙");
        } },
      { x: 408, emoji: "🦀", label: "Stand before The Big One", fn: () => {
          if (!st.done.cyBig) { st.done.cyBig = true; GameAPI.save(); addCoins(1); }
          toast("🦀 The Big One — $120: snow crab legs, lobster tail, wings, a giant pretzel and meat skewers. 45 minutes to assemble, delivered to a souvenir mug as the lights dim, a sparkler is lit and Thunderstruck blasts. +1 🪙");
        } },
      { x: 498, emoji: "🍟", label: "Hit the kitchen pass", fn: () => {
          if (!st.done.cyKitchen) { st.done.cyKitchen = true; GameAPI.save(); addCoins(1); }
          toast("🍟 The kitchen pass: famous dill fries, breaded mozzarella ravioli, Brazilian cheese balls — and Wing Wednesday, 1 lb of naked or dusted wings with fries and free glassware. Dedicated fryer for the gluten-free crew. +1 🪙");
        } },
      { x: 578, emoji: "🎉", label: "Read the happy hour board", fn: () => {
          if (!st.done.cyHappy) { st.done.cyHappy = true; GameAPI.save(); addCoins(1); }
          toast("🎉 Happy hour, every day, twice: 4:30–6:30 PM & 8 PM–close — $5 Caesars, $5 shots, $6 pints, $8 margs, half off apps, and the double Caesar for $5. 'It's called happy hour for a reason.' +1 🪙");
        } },
      { x: 624, emoji: "🫖", label: "Share this two-top", fn: () => shareTable("caesar1858") },
      { x: 668, emoji: "🧠", label: "Check the events board", fn: () => {
          if (!st.done.cyEvents) { st.done.cyEvents = true; GameAPI.save(); addCoins(1); }
          toast("🧠 Trivia Wednesdays at 7 PM — gift cards and a secret menu exclusive to trivia nights. Leafs game nights: wear your jersey for a free VIP shot. And upstairs becomes the holiday lounge every December. +1 🪙");
        } },
      { x: 736, emoji: "🛍️", label: "Browse the retail shelf", fn: () => {
          if (!st.done.cyRetail) { st.done.cyRetail = true; GameAPI.save(); addCoins(1); }
          toast("🛍️ Take 1858 home: elixirs, rimmers and rimmer trays for building Caesars at home — plus hoodies and crewnecks. +1 🪙");
        } },
    ];
  }

  /* ---------------- The Waterloo Bell — Bell for Kepler (round 107) ---------------- */
  function openBell() {
    showModal(`<div class="result"><div class="big-emoji">🔔</div>
      <h2>The Waterloo Bell — Bell for Kepler</h2>
      <p class="mini-sub">Public art at Waterloo Public Square · the corner of King Street South &amp; Willis Way · installed May 2009</p>
      <p>🗿 <b>The Bell</b> — 10 feet of <b>corten steel</b>, 6,750 pounds, cut, rolled, fitted and welded over 30 days by Double R Steel for internationally renowned sculptor <b>Royden Rabinowitch O.C.</b> (Officer of the Order of Canada; Governor General's Award in Visual and Media Arts, 2012).</p>
      <p>🧪 <b>It marinated at IQC</b> — before its permanent home, the 10-foot sculpture oxidized and "marinated" in the intellectual ferment of the <b>Institute for Quantum Computing</b> at the University of Waterloo until the end of May 2009.</p>
      <p>🪐 <b>Bell for Kepler</b> — a tribute to agricultural traditions, faith and knowledge: the balance between faith and science in our modern world, as <b>Johannes Kepler</b> — mathematician, astronomer and astrologer of the 17th-century scientific revolution — kept it. Coincidence or not, the Kepler space telescope launched the very week of Rabinowitch's IQC lecture.</p>
      <p>🛢️ <b>Barrel staves &amp; hoops</b> — the parts refer to the shapes of barrel staves and hoops: barrels are domestic, agricultural, industrial and commercial Waterloo artefacts. And the Bell is <b>asymmetric</b> — head, body and legs slightly out of balance, "like humans or communities in motion," accommodating something new and finding a new balance and movement forward.</p>
      <p>🔔 <b>A call to gather</b> — humans have used bells to gather civic and faith communities to celebrate, inform and debate, or to sound the alarm. The Waterloo Bell is the square's call to gather, celebrate and commune as citizens.</p>
      <button class="big-btn" id="bell-ring">🔔 Ring the Bell</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Leave it ringing</button>
      <p class="tiny">Corten steel · Royden Rabinowitch · 2009 · City of Waterloo public art · King &amp; Willis Way, 75 King St S.</p></div>`);
    $("#bell-ring").addEventListener("click", () => {
      const stt = GameAPI.state;
      if (!stt.done.bellRing) {
        stt.done.bellRing = true; GameAPI.save(); addCoins(2);
        toast("🔔 You ring the Waterloo Bell — the call to gather rolls across Public Square. Buskers look up, the rink skips a beat, and somewhere a telescope keeps orbiting. +2 🪙");
      } else if (nyeCountdown() !== null) {
        /* round 280: the call to gather, in NYE week */
        toast("🔔 BRRRONG! The asymmetric Bell hums — head, body and legs all finding their balance again. In New Year's week the call to gather rings a little louder: the Square gathers at 6, and uptown gathers at 9.");
      } else {
        toast("🔔 BRRRONG! The asymmetric Bell hums — head, body and legs all finding their balance again. The square answers.");
      }
      beep(196, 0.25, "sine"); beep(294, 0.2, "sine", 0.05, 0.3); beep(392, 0.18, "sine", 0.1, 0.25);
      heartBurst(player.x, 430);
    });
    $("#rok").addEventListener("click", closeModal);
  }

  /* ---------------- Triad — the missing bronze (round 108) ---------------- */
  function openTriad() {
    showModal(`<div class="result"><div class="big-emoji">🕯️</div>
      <h2>Triad: Dual, Interface and Reunited</h2>
      <p class="mini-sub">Ann Roberts · 1981 · lost-wax bronze · in front of the Uptown Parkade, 60 King St S · the City of Waterloo's first public art commission</p>
      <p>🕳️ <b>The plinth is empty.</b> On <b>October 29, 2026</b>, <b>Triad</b> — three bronze sculptures by ceramic sculptor <b>Ann Roberts</b> — was stolen from in front of the Uptown Parkade at the corner of King Street South and Willis Way. The city values it near <b>$175,000</b>. The Waterloo Regional Police Service is investigating, and anyone with information can call the tip line at <b>519-570-9777 ext. 6399</b>.</p>
      <p>🦴 <b>What Triad means</b> — references to bones, armour and helmets speak to the futility of war. By suggesting that these objects possess human or vegetative qualities, Roberts offers hope through nature's ability to regenerate in times of harsh and menacing conflict. "I purposefully introduce hope and regeneration into the detritus of harsh and menacing war time conflicts," she said.</p>
      <p>🎨 <b>The artist</b> — Ann Roberts was born in South Africa: 18 solo exhibitions and 131 invitational/juried shows, eight major sculpture and mural commissions, illustrations in 15 books, and work held in 22 museums including the Royal Ontario Museum and the Canadian Clay &amp; Glass Gallery. Twice nominated for a Governor General's Award, finalist for the Saidye Bronfman Arts Award, elected to the International Academy of Ceramics (1988) and the Royal Canadian Academy of Arts (1997).</p>
      <p>💔 <b>The family</b> — "The Roberts family is deeply saddened by the theft of Triad… Our mother, Ann Roberts, has been a longtime and passionate supporter of the arts in Waterloo… We are hopeful that the work will be found and returned so that it can once again be enjoyed by the community."</p>
      <p>🏙️ <b>The city</b> — culture program specialist Sonya Poweska: "Theft of public artwork is particularly disappointing because these pieces belong to the entire community. Public art helps make our public spaces welcoming, engaging and unique."</p>
      <button class="big-btn" id="triad-candle">🕯️ Leave a candle</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Stand a while in silence</button>
      <p class="tiny">City of Waterloo public art · tour order 3 · stolen October 29, 2026 · WRPS tip line 519-570-9777 ext. 6399.</p></div>`);
    $("#triad-candle").addEventListener("click", () => {
      const stt = GameAPI.state;
      if (!stt.done.triadCandle) {
        stt.done.triadCandle = true; GameAPI.save(); addCoins(2);
        toast("🕯️ You leave a candle at the empty plinth. Triad spoke of hope and regeneration even amid the detritus of war — tonight the whole square hopes it finds its way home. +2 🪙");
      } else {
        toast("🕯️ The candles at the plinth flicker quietly. Bones, armour, helmets — and one small hope: that Triad comes home.");
      }
      beep(330, 0.2, "sine"); beep(262, 0.25, "sine", 0.1, 0.3);
      heartBurst(player.x, 470);
    });
    $("#rok").addEventListener("click", closeModal);
  }

  /* ---------------- Laurel Trail Trailhead (round 111) ---------------- */
  function openLaurelTrail() {
    showModal(`<div class="result"><div class="big-emoji">🥾🌲</div>
      <h2>Laurel Trail Trailhead</h2>
      <p class="mini-sub">8 km of multi-use trail along Laurel Creek · from Waterloo City Centre east to Hillside Park, west through Waterloo Park toward the U of W · year-round · family friendly</p>
      <p>🌲 <b>The trail</b> — the Laurel Trail runs <b>8 kilometres</b> along Laurel Creek: the west leg threads through <b>Waterloo Park</b> — the city's "jewel," 111 acres that opened in 1893 as West Side Park — past the Grist Mill and Silver Lake toward the University of Waterloo, on to Columbia Lake and the <b>Laurel Creek Conservation Area</b>. The east leg runs through uptown to <b>Hillside Park</b> near Conestoga College.</p>
      <p>🚲 <b>How it's used</b> — flat, mostly paved and multi-use: hiking, walking, cycling and — in a Waterloo winter — cross-country skiing. The city even counts the traffic: the busiest stretch of the whole green network is the Laurel Creek / Silver Lake pedestrian bridge.</p>
      <p>🎨 <b>The greenway to be</b> — Waterloo's <b>Laurel Greenway Master Plan</b> (2023) envisions a nearly two-kilometre linear park wrapping the trail from Waterloo Park to Weber Street, in three character sections — <b>The Park</b> (past the Manulife Clocktower, the Clay &amp; Glass Gallery and Perimeter Institute), <b>Uptown</b>, and the woodland <b>Urban Wild</b> along the creek.</p>
      <p>💧 <b>The creek itself</b> — Laurel Creek flows out of Silver Lake, dives underground toward City Hall and resurfaces by the Cenotaph before slipping underground again on its long way to the Grand River. Follow the white-and-blue blazes and you'll never get lost.</p>
      <button class="big-btn" id="laurel-walk">🥾 Walk a stretch of the trail</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Head back to Uptown</button>
      <p class="tiny">City of Waterloo trails — a 150 km network, year-round · Ontario Trails Council · Laurel Greenway Master Plan, 2023.</p></div>`);
    $("#laurel-walk").addEventListener("click", () => {
      const stt = GameAPI.state;
      if (!stt.done.laurelWalk) {
        stt.done.laurelWalk = true; GameAPI.save(); addCoins(2);
        toast("🥾 You follow the blazes west out of Uptown — 8 km of trail along the creek, from the park's jewel-green to the conservation woods. +2 🪙");
      } else {
        toast("🥾 Another stretch of Laurel Trail — flat, mostly paved, and green the whole way. The blazes keep company.");
      }
      beep(392, 0.12, "triangle"); beep(494, 0.14, "triangle", 0.09);
      heartBurst(player.x, 470);
    });
    $("#rok").addEventListener("click", closeModal);
  }

  /* ---------------- Morty's Pub — 272 King St N (round 99) ---------------- */
  function openMortys() {
    showModal(`<div class="result"><div class="big-emoji">🍗🍺</div>
      <h2>Morty's Pub — 272 King St N</h2>
      <p class="mini-sub">Serving Waterloo's best wings and community <b>since 1981</b> — Morty Taylor opened the doors on the corner of King Street & University Avenue with 76 seats, and it became the comfortable local hangout it always is. On July 27, 2000 the pub moved to 272 King St N — movers weren't in the budget, so the day before, family, friends, staff and loyal customers grabbed tables and chairs and <b>walked them ~300 steps up the street</b>. Three decades on: still independent, still family-owned, still tens of millions of wings deep. 4.2★ from 2,400+ neighbours, sports on the TVs and a patio out back. Step inside and you'll find the real room: a winding, cramped layout, vintage beer signs and sports jerseys on the walls, posters beside the televisions, and secluded booths where the regulars have been eating wings since the tables walked up the street in 2000.</p>
      ${hoursNote("mortys")}
      <button class="big-btn" id="in-mortys">🚪 Step into the pub</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="morty-menu">🍗 The famous wings &amp; the menu</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="morty-about">📜 The Morty's story &amp; hours</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just sniffing the fryer</button></div>`);
    $("#in-mortys").addEventListener("click", () => enterInterior("mortys"));
    $("#morty-menu").addEventListener("click", openMortyMenu);
    $("#morty-about").addEventListener("click", openMortyAbout);
    $("#rok").addEventListener("click", closeModal);
  }

  function openMortyMenu() {
    showModal(`<div class="result">
      <h2>🍗 Morty's — The Famous Wings</h2>
      <p class="mini-sub">272 King St N · breaded or unbreaded · your choice of 12 wing sauces</p>
      <p>🍗 <b>Famous Chicken Wings from $15.99</b> — the wings Waterloo asks about: big (six to a pound), juicy, seasoned perfectly, drenched in just the right amount of sauce — breaded or unbreaded, and yes, you can split a pound unevenly across flavours. Sizes: <b>Small (6) $15.99 · Medium (12) $28.99 · Large (18) $38.99 · Party Pack (25) $51.99</b>. Dippings: ranch, blue cheese or dill.</p>
      <p>🌶️ <b>The twelve house sauces</b> — Mild · Medium · <b>Hot</b> · <b>Suicide</b> · BBQ · <b>Honey Garlic</b> · Honey Mustard · <b>Sweet Thai Chili</b> · Chipotle · Butter Hot · Salt &amp; Pepper Dry · Cajun Wet. Anything on the menu can be tossed in any sauce — the fingers, the buffalo salads &amp; wraps included.</p>
      <p>🔥 <b>Wing nights</b> — the eat-in specials start at noon: <b>Monday &amp; Thursday: Wing Special</b> · Tuesday: Nacho Special · Wednesday: Foot-Long Dog · Sunday: Burger Special.</p>
      <p>🍔 <b>The 10 oz house-made burgers</b> (brioche, house salad) — The Morty Burger $19.99 (one of KW's best-kept secrets) · Cheddar $21.49 · Cheddar &amp; Bacon $22.99 · The Deluxe $23.99 (bacon, cheddar, sautéed onions &amp; mushrooms).</p>
      <p>🥨 <b>Pub favourites</b> — Mom's Home-made Chilli $18.99 (with cheesy garlic bread &amp; chips) · Morty's Classic Panzerotti $12.99 · Fish &amp; Chips $23.99 (10 oz battered haddock) · All Dressed Fries $14.99 · Spinach Dip $16.99 · Traditional Poutine $12.99 · Buffalo Chicken Fingers $20.99 (tossed in any wing sauce).</p>
      <p class="tiny">Take-out via mortys.com (better value than the apps) or phone 519-886-0440 · beer cans &amp; alcohol to go with food, 19+ · Good Friday: the iconic battered-haddock fish &amp; chips, take-out only, by pre-order.</p>
      <button class="big-btn" id="rok">Honey Garlic + Suicide, split down the middle. (You’ve been warned.)</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function openMortyAbout() {
    showModal(`<div class="result">
      <h2>📜 The Morty's Story</h2>
      <p class="mini-sub">272 King St N · family-owned since 1981 · Jay Taylor &amp; Steve Campbell</p>
      <p>🪵 <b>1981</b> — Morty Taylor establishes Morty's Pub on the corner of King Street & University Avenue. It seats 76 people and quickly becomes the comfortable local hangout.</p>
      <p>🛋️ <b>July 27, 2000</b> — the move to 272 King St N. Movers weren't in the budget, so the day before the big move, the family, friends, staff and loyal customers grabbed tables and chairs and walked the ~300 steps up the street. The community carried the pub — which is exactly what a pub is for.</p>
      <p>🍗 <b>Since the beginning</b> — millions of guests hosted, tens of millions of wings prepared, and a menu of unique homemade items: daily soup, panzerottis, pizzas, 10 oz burgers, lasagna and, of course, the chicken wings. "Morty's is like a home for many of us, and we hope that you feel at home when you're in our home."</p>
      <p>🕕 <b>Hours</b> — Sun–Wed 11:30 am–11 pm · Thu–Sat 11:30 am–12 am. Open 7 days, open late, sports on the TVs, patio seating. Loud, casual, good for groups.</p>
      <p class="tiny">(519) 886-0440 · mortys.com · jay@mortys.com · $25 &amp; $50 gift cards · wheelchair accessible.</p>
      <button class="big-btn" id="rok">Feel at home.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  /* round 134: the booth ordering flow — sizes, the real twelve sauces, dig in */
  const MORTY_SAUCES = [["mild", "Mild"], ["medium", "Medium"], ["hot", "Hot"], ["suicide", "Suicide"], ["bbq", "BBQ"], ["honeygarlic", "Honey Garlic"], ["honeymustard", "Honey Mustard"], ["sweetthaichili", "Sweet Thai Chili"], ["chipotle", "Chipotle"], ["butterhot", "Butter Hot"], ["saltpepper", "Salt & Pepper Dry"], ["cajunwet", "Cajun Wet"]];
  const MORTY_SIZES = [["small", "Small", 6, "$15.99"], ["medium", "Medium", 12, "$28.99"], ["large", "Large", 18, "$38.99"], ["party", "Party Pack", 25, "$51.99"]];
  const mortyOrder = { size: null, sauce: null };
  /* prompt 15: the booth scene — who sits with you, and what is on the table */
  const MORTY_CREW = [[0, "the neighbour"], [6, "the paperboy"], [7, "the band member"], [8, "the morning jogger"]];
  let mortyMeal = null; /* { sauce, color, size, eaten } — the wings on your table, wing by wing */
  const mortyGuests = []; /* the seeds of the friends on the far bench */
  const MORTY_SAUCE_COLORS = { Mild: "#c9302a", Medium: "#e07a2a", Hot: "#8a3a18", Suicide: "#e0b03a", BBQ: "#5a2a18", "Honey Garlic": "#d9502a", "Honey Mustard": "#a84a1f", "Sweet Thai Chili": "#f0d9a0", Chipotle: "#7a1f1a", "Butter Hot": "#c98a2a", "Salt & Pepper Dry": "#3f6b2a", "Cajun Wet": "#b3401f" };
  const MORTY_WING_LINES = [
    "big, juicy, seasoned perfectly — drenched in just the right amount of sauce.",
    "six to a pound, and the napkin stack is losing the war.",
    "you dip, you twist, you don't make eye contact with the sauces shelf.",
    "the booth absorbs the evidence without comment.",
    "crumbs on the shirt, sauce on the knuckles, zero regrets.",
  ];
  function mortyOrderSizes() {
    showModal(`<div class="result"><div class="big-emoji">🍗📋</div>
      <h2>What size, friend?</h2>
      <p class="mini-sub">Breaded or unbreaded · six to a pound · dippings: ranch, blue cheese or dill · fries upgradeable to poutine (+$3.99)</p>
      ${MORTY_SIZES.map(([id, n, pcs, price]) => `<div style="height:8px"></div><button class="big-btn" id="ws-${id}">${n} — ${pcs} pieces · ${price}</button>`).join("")}
      <div style="height:8px"></div>
      <button class="big-btn" id="morty-back">← Back to the booth</button></div>`);
    MORTY_SIZES.forEach(([id, n, pcs, price]) => { $("#ws-" + id).addEventListener("click", () => { mortyOrder.size = { n, pcs, price }; mortyOrderSauces(); }); });
    $("#morty-back").addEventListener("click", () => { closeModal(); toast("📋 The menu is patient. The booth keeps your place."); });
  }
  function mortyOrderSauces() {
    const s = mortyOrder.size;
    showModal(`<div class="result"><div class="big-emoji">🌶️🍗</div>
      <h2>${s.n} — ${s.pcs} pieces · ${s.price}</h2>
      <p class="mini-sub">The twelve house sauces — pick your toss. Ask for a split; the kitchen doesn't judge.</p>
      <div style="display:flex;flex-wrap:wrap;gap:6px">
        ${MORTY_SAUCES.map(([id, n]) => `<button class="big-btn" id="sauce-${id}" style="flex:1 1 44%;font-size:12px">${n}</button>`).join("")}
      </div>
      <div style="height:10px"></div>
      <button class="big-btn" id="morty-back">← Back</button></div>`);
    MORTY_SAUCES.forEach(([id, n]) => { $("#sauce-" + id).addEventListener("click", () => { mortyOrder.sauce = n; mortyConfirm(); }); });
    $("#morty-back").addEventListener("click", mortyOrderSizes);
  }
  function mortyConfirm() {
    const { size, sauce } = mortyOrder;
    showModal(`<div class="result"><div class="big-emoji">🍗🔥</div>
      <h2>Order up!</h2>
      <p>${size.n} wings (${size.pcs} pieces, ${size.price}) — tossed in <b>${sauce}</b>. Ranch, blue cheese or dill on the side, and yes — the fries upgrade to poutine for +$3.99.</p>
      <button class="big-btn" id="morty-serve">🍗 Send them to my booth</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="morty-back">← Change the order</button></div>`);
    $("#morty-serve").addEventListener("click", mortyServe);
    $("#morty-back").addEventListener("click", mortyOrderSauces);
  }

  /* ---------------- the booth scene: you, your friends, the wings ---------------- */
  function mortySitDown() {
    const st = GameAPI.state;
    st.pose = "sit"; inside.px = 330; GameAPI.save();
    if (!st.done.mortyBooth) {
      st.done.mortyBooth = true; GameAPI.save();
      addCoins(2); sfx.buy();
      toast("🛋️ The booth was yours the moment you sat down. +2 🪙");
    }
    rerenderInside();
    mortyBoothHub();
  }

  function mortyBoothHub() {
    const left = mortyMeal ? Math.max(0, mortyMeal.size.pcs - mortyMeal.eaten) : 0;
    const crew = mortyGuests.map((g) => (MORTY_CREW.find((c) => c[0] === g) || [])[1]).filter(Boolean);
    showModal(`<div class="result"><div class="big-emoji">🛋️🍗</div>
      <h2>The booth — your corner</h2>
      <p class="mini-sub">The secluded, atmospheric booth where regulars have been sitting since the tables walked 300 steps up King Street in 2000. Vintage beer signs and sports jerseys on the walls, a game on the TVs, and the fryer singing in the back.</p>
      <p class="mini-sub">${mortyMeal
        ? (left ? `On the table: <b>${left} of ${mortyMeal.size.pcs}</b> wings — <b>${mortyMeal.sauce}</b>, sauce on the knuckles.` : "On the table: the scraped-clean plate. The napkins say thank you.")
        : "On the table: nothing yet. The twelve sauces are watching."}
        ${crew.length ? `At the far bench: <b>${crew.join(", ")}</b>.` : "The far bench is empty."}${nyeCountdown() !== null ? " New Year's week: the booth is the best seat in the pub — order the famous wings, invite the crew, and watch the countdown roll in through the front windows." : ""}</p>
      ${mortyMeal && left ? `<button class="big-btn" id="morty-eat">🍗 Eat a wing (${mortyMeal.sauce})</button><div style="height:8px"></div>` : ""}
      ${!mortyMeal ? `<button class="big-btn" id="morty-order">🍗 Order the famous wings</button><div style="height:8px"></div>` : ""}
      <button class="big-btn" id="morty-guests">👥 ${crew.length ? "Friends at the booth" : "Invite friends to the booth"}</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="morty-chat">💬 Chat with the booth</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="morty-look">👀 Look around the pub</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="morty-stand">🧍 Stand up &amp; soak it in</button></div>`);
    const eat = $("#morty-eat"); if (eat) eat.addEventListener("click", mortyEatWing);
    const ord = $("#morty-order"); if (ord) ord.addEventListener("click", mortyOrderSizes);
    $("#morty-guests").addEventListener("click", mortyGuestModal);
    $("#morty-chat").addEventListener("click", mortyChat);
    $("#morty-look").addEventListener("click", mortyLookAround);
    $("#morty-stand").addEventListener("click", () => { GameAPI.state.pose = "stand"; GameAPI.save(); rerenderInside(); toast("🧍 You stand up and stretch — the booth keeps your place."); closeModal(); });
  }

  function mortyGuestModal() {
    showModal(`<div class="result"><div class="big-emoji">👥🍗</div>
      <h2>Who's at the booth?</h2>
      <p class="mini-sub">The far bench seats two. Wave them over — they were halfway through their coffee anyway.</p>
      ${MORTY_CREW.map(([seed, name]) => { const on = mortyGuests.includes(seed); return `<div style="height:8px"></div><button class="big-btn" id="guest-${seed}">${on ? "✅" : "➕"} ${name}${on ? " — already seated" : ""}</button>`; }).join("")}
      <div style="height:10px"></div>
      <button class="big-btn" id="morty-back">← Back to the booth</button></div>`);
    MORTY_CREW.forEach(([seed]) => {
      $("#guest-" + seed).addEventListener("click", () => {
        const i = mortyGuests.indexOf(seed);
        if (i >= 0) mortyGuests.splice(i, 1);
        else if (mortyGuests.length >= 2) { toast("👥 The far bench seats two — the rest are standing and liking it."); return; }
        else { mortyGuests.push(seed); sfx.hit(); }
        rerenderInside(); mortyGuestModal();
      });
    });
    $("#morty-back").addEventListener("click", mortyBoothHub);
  }

  /* prompt 17b: the booth talks too — chats cycle the seated crew's lines */
  let mortyChatN = 0;
  function mortyChat() {
    if (!mortyGuests.length) {
      toast("💬 The far bench is empty — the booth hums to itself: wings, jerseys, and a game on the TVs. Invite someone over.");
      return;
    }
    const seed = mortyGuests[mortyChatN % mortyGuests.length];
    const lines = TABLE_CHATS[seed] || [];
    const name = (MORTY_CREW.find((c) => c[0] === seed) || [0, "the regulars"])[1];
    const line = lines.length ? lines[mortyChatN % lines.length] : "the company is good enough that no words are needed.";
    mortyChatN++;
    toast(`💬 ${name}: “${line}”`);
    heartBurst(inside.px, IFEET - 120);
    beep(523, 0.06, "triangle"); beep(659, 0.07, "triangle", 0.04, 0.07);
    if (mortyChatN % 3 === 0) setTimeout(() => addCoins(1), 1200);
  }

  function mortyLookAround() {
    showModal(`<div class="result"><div class="big-emoji">👀🍺</div>
      <h2>Look around Morty's</h2>
      <p class="mini-sub">From your booth, the whole room at a glance:</p>
      <p>🪵 <b>Your booth</b> — vintage beer signs and sports jerseys on the walls, the neon DRAFT glowing on the left, and the secluded corner regulars have claimed since the tables walked 300 steps up King Street in 2000.</p>
      <p>📺 <b>The TVs &amp; the specials</b> — a game on at all times, the EAT-IN SPECIALS board (Mon &amp; Thu wings, Tue nachos, Wed foot-long dog, Sun burgers), and beer singles from $3.99 at the bar.</p>
      <p>🌶️ <b>The sauce shelf</b> — all twelve house sauces in three rows behind the counter, Mild through Cajun Wet, and the wings board overhead reading "from $15.99 · since 1981".</p>
      <p>🍟 <b>The back</b> — the fryer singing, the kitchen passing panzerottis and the 10 oz Morty Burger out, and the patio door out back with King St N passing by.</p>
      <button class="big-btn" id="morty-back">← Back to the booth</button></div>`);
    $("#morty-back").addEventListener("click", mortyBoothHub);
  }

  function mortyServe() {
    const { size, sauce } = mortyOrder;
    mortyMeal = { sauce, color: MORTY_SAUCE_COLORS[sauce] || "#c9302a", size, eaten: 0 };
    closeModal(); rerenderInside();
    toast(`🍗 Order up — ${size.pcs} big wings tossed in ${sauce}, straight to your booth. Ranch, blue cheese and dill on the side.`);
    beep(392, 0.07, "triangle"); beep(523, 0.09, "triangle", 0.04, 0.08);
  }

  function mortyEatWing() {
    const st = GameAPI.state;
    mortyMeal.eaten++;
    rerenderInside();
    const line = MORTY_WING_LINES[mortyMeal.eaten % MORTY_WING_LINES.length];
    if (mortyMeal.sauce === "Suicide" && mortyMeal.eaten % 3 === 0) toast(`🍗 Wing ${mortyMeal.eaten} of ${mortyMeal.size.pcs} — ${line} Your face files a formal complaint; the wings do not care.`);
    else toast(`🍗 Wing ${mortyMeal.eaten} of ${mortyMeal.size.pcs} — ${line}`);
    heartBurst(inside.px, IFEET - 120);
    beep(330, 0.05, "triangle"); beep(392, 0.06, "triangle", 0.04, 0.06);
    if (mortyMeal.eaten >= mortyMeal.size.pcs) {
      if (!st.done.mortyFeast) { st.done.mortyFeast = true; GameAPI.save(); addCoins(5); }
      setTimeout(() => { const t = $("#toast"); if (t && /🍗 Wing|🪙/.test(t.textContent)) toast("🍽️ The plate is scraped clean. The TVs are still buzzing. Perfect."); }, 900);
    }
    mortyBoothHub();
  }

  /* the overlay on the baked room: friends on the far bench, your wings on the table */
  function mortysBoothArt() {
    if (!mortyMeal && !mortyGuests.length) return "";
    let s = "";
    if (mortyGuests.length) {
      s += `<g id="morty-guests">` + mortyGuests.map((seed, i) =>
        standing({ ...npcState(seed), eyes: 0, mouth: 1 }, 450 + i * 64, 524, "sit", 0.44)).join("") + `</g>`;
    }
    if (mortyMeal) {
      const left = Math.max(0, mortyMeal.size.pcs - mortyMeal.eaten);
      s += `<g id="morty-table">
        <rect x="360" y="424" width="14" height="4" rx="1" fill="#fffdf5"/>
        ${mortyMeal.eaten ? `<rect x="${340 + Math.min(mortyMeal.eaten, 6) * 3}" y="428" width="10" height="4" rx="1" fill="#f3ead2" transform="rotate(${-10 - mortyMeal.eaten * 2} 345 430)"/>` : ""}
        <ellipse cx="420" cy="426" rx="30" ry="6" fill="#fffdf5" stroke="#d9c4a4" stroke-width="1.5"/>
        ${Array.from({ length: Math.min(left, 8) }, (_, i) => `<text x="${400 + (i % 4) * 12}" y="${422 - Math.floor(i / 4) * 9}" font-size="9">🍗</text>`).join("")}
        ${left > 8 ? `<text x="444" y="422" font-size="7" fill="#7a5c48">+${left - 8}</text>` : ""}
        <rect x="456" y="404" width="9" height="17" rx="2" fill="${mortyMeal.color}"/><rect x="458.5" y="399" width="4" height="6" fill="#3a3f4b"/>
        <circle cx="472" cy="424" r="4" fill="#f6f1e4" stroke="#d9c4a4" stroke-width="1"/><circle cx="481" cy="426" r="4" fill="#eef0e9" stroke="#d9c4a4" stroke-width="1"/><circle cx="490" cy="424" r="4" fill="#e8efe0" stroke="#d9c4a4" stroke-width="1"/>
        <rect x="496" y="410" width="8" height="13" rx="1.5" fill="#c9ccd0"/><rect x="496" y="414" width="8" height="5" fill="#b3401f"/>
      </g>`;
    }
    return s;
  }

  function mortysHotspots() {
    const st = GameAPI.state;
    /* seated: the booth is the whole world — order, eat, friends, stand up */
    if (st.pose === "sit") return [
      ifDoor("Step back onto King St N"),
      { x: 356, emoji: "🛋️", label: "At the booth — order, eat & your friends", fn: mortyBoothHub },
    ];
    return [
      ifDoor("Step back onto King St N"),
      { x: 170, emoji: "🍗", label: "Watch the wings get tossed", fn: () => {
          if (!st.done.mortyWings) { st.done.mortyWings = true; GameAPI.save(); addCoins(1); }
          toast("🍗 The famous wings — big, juicy, seasoned perfectly, drenched in just the right sauce. Breaded or unbreaded, from $15.99, six to a pound. You get Honey Garlic. +1 🪙");
          beep(392, 0.07, "triangle"); beep(494, 0.09, "triangle", 0.05, 0.08);
        } },
      { x: 230, emoji: "📜", label: "Ask about the day the tables walked", fn: () => {
        /* round 232: the 2000 move, between the wing toss and the sauce wall */
        const l = [
          "📜 July 27, 2000: no movers' budget, so family, friends, staff and regulars grabbed the tables and chairs and walked them ~300 steps up the street to 272 King St N. The booths still remember the walk.",
          "📜 You ask how the pub got to 272: it walked. July 27, 2000 — tables and chairs, ~300 steps, carried by everyone who loved the place. Morty Taylor opened the corner original in 1981.",
          "📜 The day the tables walked: July 27, 2000. No truck, no budget — just ~300 steps and a neighbourhood's worth of arms. Three decades on, the wings are still deep.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(392, 0.07, "triangle"); beep(494, 0.09, "triangle", 0.05, 0.09);
      } },
      { x: 290, emoji: "🌶️", label: "Read the 12-sauce wall", fn: () => {
          if (!st.done.mortySauces) { st.done.mortySauces = true; GameAPI.save(); addCoins(1); }
          toast("🌶️ The real twelve: Mild, Medium, Hot, Suicide, BBQ, Honey Garlic, Honey Mustard, Sweet Thai Chili, Chipotle, Butter Hot, Salt & Pepper Dry, Cajun Wet — and the kitchen lets you split a pound unevenly. +1 🪙");
        } },
      { x: 356, emoji: "🛋️", label: "Slide into the booth", fn: mortySitDown },
      { x: 445, emoji: "📺", label: "Grab a seat for the game", fn: () => {
          /* round 277: the coin pays first, then the room talks about the 31st */
          if (!st.done.mortyBar) { st.done.mortyBar = true; GameAPI.save(); addCoins(1); }
          toast(nyeCountdown() !== null
            ? "📺 Sports on the TVs, beer singles from $3.99 — and in New Year's week the room is full of people deciding that the first sauce of the year is serious business. Somebody orders a pound, split unevenly, as the kitchen allows."
            : "📺 Sports on the TVs, beer singles from $3.99, and a loud-casual room that's good for groups. This is what a neighbourhood pub is for. +1 🪙");
        } },
      { x: 517, emoji: "🍟", label: "Eye the pub-favourite sides", fn: () => {
          if (!st.done.mortySides) { st.done.mortySides = true; GameAPI.save(); addCoins(1); toast("🍟 The sides board: All Dressed Fries $14.99, Spinach Dip $16.99, Traditional Poutine $12.99 — the table that shares everything, in fry form. +1 🪙"); }
          else {
            const l = ["🍟 All Dressed means everything, and everything means you should have ordered extra napkins.", "🍟 The spinach dip arrives with chips enough to build a neighbourhood. It does."];
            toast(l[gardenI % l.length]); gardenI++;
          }
          sfx.buy();
        } },
      { x: 590, emoji: "🍲", label: "Order Mom's home-made chilli", fn: () => {
          if (!st.done.mortyEats) { st.done.mortyEats = true; GameAPI.save(); addCoins(1); }
          toast("🍲 Mom's Home-made Chilli $18.99 — beef, beans, corn, peppers and onions stewed hearty, with cheesy garlic bread and tortilla chips. Plus panzerotti and the 10 oz Morty Burger. +1 🪙");
        } },
      { x: 655, emoji: "🔥", label: "Read the specials board", fn: () => {
          if (!st.done.mortySpecials) { st.done.mortySpecials = true; GameAPI.save(); addCoins(1); }
          toast("🔥 Eat-in specials from noon — Monday & Thursday: WINGS. Tuesday: nachos. Wednesday: foot-long dog. Sunday: burgers. And Good Friday means battered-haddock fish & chips. +1 🪙");
        } },
      { x: 700, emoji: "🌆", label: "Look out at the patio", fn: () => {
          toast("🌆 The patio out back, King St N passing by, and a room that's felt like everyone's home since 1981. The community carried these tables up the street once — it can carry you to your next round.");
          beep(330, 0.08, "sine");
        } },
    ];
  }

  /* ---------------- Abe Erb — 15 King St S (round 98) ---------------- */
  function openAbeErb() {
    showModal(`<div class="result"><div class="big-emoji">🍺🍻</div>
      <h2>Abe Erb — 15 King St S</h2>
      <p class="mini-sub">Uptown Waterloo's flagship pub: a sleek yet cosy lounge named for Abraham Erb, the visionary who founded Waterloo. <b>Casual. Crafted. Intentional.</b> House brews on six taps, bold cocktails, global comfort eats — and a games room worth staying late for: mini golf, pool, cornhole, darts, shuffleboard, foosball, crokinole and video games. 4.3★ from 2,000+ neighbours. Trivia every Thursday at 8 pm, and happy hour weekdays 3–5 pm plus after 9 pm in Waterloo — $2 off drafts, cocktails and apps.</p>
      ${hoursNote("abeerb")}
      <button class="big-btn" id="in-abeerb">🚪 Step into the lounge</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="abe-menu">🍔 The food &amp; the taps</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="abe-about">🏛️ The Abe story &amp; hours</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just people-watching</button></div>`);
    $("#in-abeerb").addEventListener("click", () => enterInterior("abeerb"));
    $("#abe-menu").addEventListener("click", openAbeMenu);
    $("#abe-about").addEventListener("click", openAbeAbout);
    $("#rok").addEventListener("click", closeModal);
  }

  function openAbeMenu() {
    showModal(`<div class="result">
      <h2>🍔 Abe Erb — Food &amp; Drinks</h2>
      <p class="mini-sub">15 King St S · global comfort eats &amp; house brews</p>
      <p>🍺 <b>Abe taps</b> — Flight Sampler $13.95 (build your own four) · Abe Light $8.45 · 1857 Kölsch $8.45 · Transatlantic NEIPA $9.25 · Buggywhip IPA $9.25 · Men in Night Stout $8.85 · Malt Maverick Amber $8.85.</p>
      <p>🍔 <b>Burgers &amp; handhelds</b> (house-cut fries included) — <b>The Big Abe $23.95</b> (double smash, American, bacon-onion jam, Abe sauce — the reason people come back) · The Belt Buster $22.95 (cheese-curd-infused patty, smoked cheddar, black pepper bacon, housemade apple butter) · The Crust Burger $17.95 (fried onions + the holy trio) · The Classic $15.95 (smash or chickpea) · Braised Beef Grilled Cheese $23.95 · Fried Chicken Sandwich $20.95 (ask for it Nashville Hot) · The Big Fish $21.95 (beer-battered cod).</p>
      <p>🥨 <b>Starters</b> — Chicken Cheddar Jalapeño Bites $14.95 (house sri-rancha) · Garlic Butter Pretzels $14.95 (sauerkraut, crispy onions, pastrami-spiced mustard) · Crispy Brussels Sprouts $12.95 · Sawmill Nachos $23.95 · Chicken Wings $19.95.</p>
      <p>🍸 <b>Cocktails</b> — Red &amp; White Sangria $11.95 · Strawberry Aperol Margarita $13.95 · Caesar $11.95 · mocktails from $9.95. 🍦 <b>Desserts</b> — Chocolate Stout Cake $12.95 · Pretzel Praline Sundae $10.95. Kids' menu from $9.95.</p>
      <p class="tiny">Happy hour: weekdays 3–5 pm &amp; after 9 pm in Waterloo — $2 off draft, cocktails & apps · (519) 208-0858 · abeerb.com · take-out &amp; beer-shop cans to go.</p>
      <button class="big-btn" id="rok">A flight of four, please.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function openAbeAbout() {
    showModal(`<div class="result">
      <h2>🏛️ The Abe Story</h2>
      <p class="mini-sub">15 King St S · Uptown Waterloo · three good locations</p>
      <p>🪵 <b>The name</b> — Abraham Erb (1772–1830), the first Mennonite settler from Pennsylvania and founder of Waterloo, offered immigrants education, shelter and employment. "Like Abe, intention is behind everything we do — from our own beers, to the cocktails we shake, and the food we craft."</p>
      <p>🍻 <b>Three locations</b> — Uptown Waterloo at 15 King St S (this sleek yet cosy lounge), Downtown Kitchener at 151 Charles St W (the games area with mini golf, cornhole and bocce), and Ayr Village at 143 Northumberland St (the family favourite).</p>
      <p>🕓 <b>Hours</b> — Monday closed · Tue–Thu 4–10 pm · Fri 4 pm–12 am · Sat 11:30 am–12 am · Sun 11:30 am–9 pm.</p>
      <p>🎯 <b>What's on</b> — trivia every Thursday at 8 pm (come as a team or form one at the bar) · private events &amp; weddings: full restaurant buyouts for 50–130 guests and a 12-seat communal table.</p>
      <p class="tiny">(519) 208-0858 · info@abeerb.com · abeerb.com · casual, group-friendly, kid-friendly, Wi-Fi &amp; reservations.</p>
      <button class="big-btn" id="rok">Cheers to Abe.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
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
      { x: 230, emoji: "🏛️", label: "Ask about the name behind the taps", fn: () => {
        /* round 230: the founder's name, between the taps and the lounge */
        const l = [
          "🏛️ The name says it: Abe Erb — Waterloo's founder, who settled here in 1806 and built the mill in 1816. The brews carry his name; the street carries his story.",
          "🏛️ 'Abe Erb?' — the founder of Waterloo. Settlement in 1806, mill in 1816, and a pint in his honour at 15 King St S.",
          "🏛️ You ask about the name. Waterloo's founder gets the taps — and 'casual and crafted' gets the rest of the page.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(392, 0.07, "sine"); beep(494, 0.09, "sine", 0.05, 0.09);
      } },
      { x: 290, emoji: "🛋️", label: "Sink into the lounge", fn: () => {
          if (!st.done.abeLounge) { st.done.abeLounge = true; GameAPI.save(); addCoins(1); }
          toast("🛋️ Sleek yet cosy — the booth by the window is made for relaxing, sipping and connecting. Trivia teams form here on Thursdays. +1 🪙");
        } },
      { x: 350, emoji: "🎯", label: "Throw a few darts", fn: () => {
          /* round 102: the dartboard between the lounge and the games corner — five darts, find the zone */
          playTiming({
            emoji: "🎯", title: "Darts at Abe Erb", verb: "Throw",
            howto: "Five darts — time your throw and land it in the scoring zone. Bullseye bragging rights included.",
            rounds: 5, per: 1, bonus: 2, speed: 2.2, flag: "abeDarts", resultEmoji: "🎯✨",
          });
        } },
      { x: 410, emoji: "🎱", label: "Challenge someone to pool", fn: () => {
          if (!st.done.abeGames) { st.done.abeGames = true; GameAPI.save(); addCoins(1); }
          toast("🎱 The games corner: pool, darts, foosball, cornhole, crokinole, mini golf and video games. You rack 'em up — the break is always satisfying. +1 🪙");
        } },
      { x: 470, emoji: "🛝", label: "Flick a frame of crokinole", fn: () => {
          /* round 89: the games corner's crokinole board — flick, score, defend the centre hole */
          playTiming({
            emoji: "🛝", title: "Crokinole at the Games Corner", verb: "Flick",
            howto: "Flick the disc down the board — land it in the green ring and keep it out of the centre hole!",
            rounds: 4, per: 1, bonus: 3, speed: 2.0, flag: "abeCrokinole", resultEmoji: "🛝✨",
          });
        } },
      { x: 530, emoji: "🍔", label: "Order The Big Abe", fn: () => {
          if (!st.done.abeFood) { st.done.abeFood = true; GameAPI.save(); addCoins(1); }
          toast("🍔 The Big Abe — double smash, American cheese, bacon-onion jam and Abe sauce. Big, messy, and worth every bite. $23.95 with house-cut fries. +1 🪙");
        } },
      { x: 573, emoji: "🫖", label: "Share this two-top", fn: () => shareTable("abeerb") },
      { x: 655, emoji: "🎯", label: "Read the what's-on board", fn: () => {
          if (!st.done.abeBoard) { st.done.abeBoard = true; GameAPI.save(); addCoins(1); }
          toast("🎯 Trivia every Thursday at 8 pm (come as a team or form one at the bar) — and happy hour weekdays 3–5 plus after 9 pm in Waterloo: $2 off drafts, cocktails and apps. +1 🪙");
        } },
      { x: 700, emoji: "🌆", label: "Watch King St S from the window", fn: () => {
          /* round 299: New Year's week from the Abe Erb window */
          if (nyeCountdown() !== null) {
            toast("🌆 New Year's week from the Abe Erb window: King St S heading toward the square, the fountain glinting, the ION humming past — and the whole street already warming up for the countdown.");
            beep(330, 0.08, "sine");
            return;
          }
          /* round 355: the Winterloo bridge — Jan 1–23, 2027, from the Abe Erb window */
          const wloo = winterlooCountdown();
          if (wloo !== null) {
            toast(wloo === 0
              ? "🌆 Today is Winterloo 2027 from the Abe Erb window: King St S heading toward the square, the festival uptown-wide, the ION humming past — a perfect afternoon for it."
              : `🌆 Winterloo 2027 is in ${wloo} day${wloo === 1 ? "" : "s"} from the Abe Erb window: King St S heading toward the square, the fountain glinting — and uptown is getting festival-ready for Saturday, January 23.`);
            beep(330, 0.08, "sine");
            return;
          }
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
      ${hoursNote("midnightrun")}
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

  function midnightRunHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St N"),
      { x: 190, emoji: "☕", label: "Order at the espresso bar", fn: () => {
          if (!st.done.mrBar) { st.done.mrBar = true; GameAPI.save(); addCoins(1); }
          toast("☕ A flat white — locals rate it the best in the region — or the Nakamura bean latté, matcha, chai, or iced chai with oat milk. Dairy-free milks for everyone. +1 🪙");
          beep(392, 0.07, "triangle"); beep(494, 0.09, "triangle", 0.05, 0.08);
        } },
      { x: 240, emoji: "🫖", label: "Share this two-top", fn: () => shareTable("midnightrun") },
      { x: 320, emoji: "🥯", label: "Hit the bagel counter", fn: () => {
          if (!st.done.mrBagels) { st.done.mrBagels = true; GameAPI.save(); addCoins(1); }
          toast("🥯 Smoked salmon & cream cheese on a sesame or whole-wheat bagel — the customer favourite — or a Montreal smoked meat sandwich. +1 🪙");
        } },
      { x: 380, emoji: "🪑", label: "Claim a quiet corner", fn: () => {
          /* round 121: the heavy chairs are on purpose — the quiet corner is the point */
          const l = [
            "🪑 The heavy chairs are on purpose: they make sitting down feel like deciding. You claim the quiet corner, laptop half-open, latte steaming. The café approves.",
            "🪑 Quiet corner, low light, vintage lamps — the Midnight Run's favourite seat is the one nobody rushes out of. Stay another hour.",
            "🪑 You sink into the deliberately heavy chair. The chair holds. The espresso refills itself out of respect. This is the study spot King Street kept secret.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(440, 0.07, "sine");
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
          /* round 296: New Year's week from the window */
          if (nyeCountdown() !== null) {
            toast("🌙 New Year's week from the Midnight Run window: King Street twinkling, the vintage lamps glowing, the quiet corner fully booked. Everyone in here is writing down one resolution and ordering a second pastry.");
            beep(330, 0.08, "sine");
            return;
          }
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
      ${hoursNote("oldfirehall")}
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

  function oldFirehallHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St N"),
      { x: 200, emoji: "🍨", label: "Pick a gelato from the case", fn: () => {
          if (!st.done.ofGelato) { st.done.ofGelato = true; GameAPI.save(); addCoins(1); }
          toast("🍨 Handcrafted gelato — cup $6.50, classic waffle cone $7.50, Belgian waffle cone $7.99. Same price whether it's gelato or ice cream. You pick salty caramel. +1 🪙");
          beep(523, 0.07, "triangle"); beep(659, 0.09, "triangle", 0.05, 0.08);
        } },
      { x: 270, emoji: "🕰️", label: "Look out at the 1913 clock tower", fn: () => {
          /* round 114: the post office clock tower beside 35 King St N */
          /* round 296: in New Year's week the tower has one message */
          if (nyeCountdown() !== null) {
            toast("🕰️ New Year's week beside the 1913 clock tower: Old Firehall's case is full, the cookie sandwiches are stacked, and the tower ticks on like it's seen every December sweet tooth this street has produced. Because it has.");
            beep(660, 0.06, "sine");
            return;
          }
          const l = [
            "🕰️ From the café window: the 1913 post office clock tower keeps perfect time over King St N. Uptown's sweet tooth has been winning here since December 2025 — the tower approves.",
            "🕰️ The clock tower has watched every hour of this street since 1913. Tonight it reads: ice cream o'clock.",
            "🕰️ Beside the old post office, the tower ticks like it's in no hurry — because it isn't. Neither is the line at the case.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(660, 0.06, "sine");
        } },
      { x: 340, emoji: "🍪", label: "Study the cookie-sandwich wall", fn: () => {
          if (!st.done.ofSandwich) { st.done.ofSandwich = true; GameAPI.save(); addCoins(1); }
          toast("🍪 It's My Birthday!!, The Tuxedo, S'Mores, Cookie Dough (the popular one), Vegan Lover, Red Velvet Dreams, Gluten Free Lovers — $10.99, or build your own. +1 🪙");
        } },
      { x: 460, emoji: "🥤", label: "Watch a signature milkshake", fn: () => {
          if (!st.done.ofShakes) { st.done.ofShakes = true; GameAPI.save(); addCoins(1); }
          toast("🥤 Tall, Dark & Handsome — Kawartha's death by chocolate with whipped cream and chocolate shavings — or The Unicorn, cotton candy with gourmet cotton candy on top. $7.99. +1 🪙");
        } },
      { x: 650, emoji: "🫖", label: "Share this two-top", fn: () => shareTable("oldfirehall") },
      { x: 525, emoji: "🧇", label: "Watch a waffle cone come off the iron", fn: () => {
        /* round 214: the waffle-cone iron between the shake station and the toppings bar */
        const l = [
          "🧇 The waffle cone iron hisses and folds — classic $7.50, Belgian $7.99, and the smell does half the selling. The iron has been folding cones since December 2025.",
          "🧇 You watch a Belgian waffle cone come off the iron, crisp at the edges, warm in the middle. The café lets you hold it under the gelato case light for exactly as long as you like.",
          "🧇 'Waffle cone or cup?' — same price either way, and the iron answers with a fold. Salted caramel, obviously. You're not the only one who knows.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(587, 0.06, "triangle"); beep(700, 0.08, "triangle", 0.04, 0.08);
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

  function jazzRoomHotspots() {
    const st = GameAPI.state;
    return [
      roomLink(84, "🚪", "Back to the Huether lobby", "hotel", 630),
      { x: 220, emoji: "🎹", label: "Sit at the grand piano", fn: () => {
          if (!st.done.jazzPiano) { st.done.jazzPiano = true; GameAPI.save(); addCoins(1); }
          toast("🎹 The full-size black grand piano — the stage's permanent fixture — is still warm. You play eight bars of a Real Book standard under the pressed-tin ceiling; the dark stained oak sends it back twice. +1 🪙");
          beep(262, 0.08, "triangle"); beep(330, 0.08, "triangle", 0.06, 0.08); beep(392, 0.1, "triangle", 0.12, 0.1); beep(440, 0.08, "triangle", 0.04, 0.2); beep(494, 0.1, "triangle", 0.05, 0.28); beep(523, 0.16, "triangle", 0.06, 0.36);
        } },
      { x: 320, emoji: "🥁", label: "Peer at the stage setup", fn: () => {
          if (!st.done.jazzStage) { st.done.jazzStage = true; GameAPI.save(); addCoins(1); }
          toast("🥁 The custom stage was engineered around one permanent fixture: a full-size black grand piano. Add the drum kit, combo amps and the mic ready for the quintet — an exceptional stage with superb acoustics and professional sound engineering behind every show. +1 🪙");
        } },
      { x: 410, emoji: "🍸", label: "Admire the stained-glass bar", fn: () => {
          /* round 117: the backlit stained-glass oak bar of the listening room */
          const l = [
            "🍸 The backlit stained-glass oak bar glows like a window into another decade — the Huether's food and bar service runs all afternoon during the Jams, courtesy of the hotel.",
            "🍸 At the bar, the glass throws colour across the terrazzo floor. Someone orders a root beer float 'for the road.' The bartender pretends not to be delighted.",
            "🍸 The stained-glass bar has lit every set since 2011 — quintets, jam sessions, sold-out Christmases. Tonight it lit you.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(494, 0.07, "triangle");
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
      { x: 606, emoji: "🫖", label: "Share this two-top", fn: () => shareTable("jazzroom") },
      { x: 560, emoji: "🪑", label: "Sink into the listening room", fn: () => {
          /* round 299: New Year's week — the oldest room in the Huether keeps a seat warm */
          if (nyeCountdown() !== null) {
            toast("🪑 New Year's week in the listening room: dark stained oak, pressed tin, the stained-glass bar glowing — one of the oldest rooms in the Huether keeps a seat warm for anyone watching the year out with a drink in hand.");
            beep(440, 0.06, "sine");
            return;
          }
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

  function roostHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St N"),
      { x: 155, emoji: "🪧", label: "Read the 1871 brass plaque", fn: () => {
          if (!st.done.roostPlaque) { st.done.roostPlaque = true; GameAPI.save(); addCoins(1); }
          toast("🪧 EST. 1871 — a private residence banked into the hillside behind it, a now-rare example in Waterloo. The house even faced the other way once, before it was turned to face King Street. +1 🪙");
        } },
      { x: 195, emoji: "🫖", label: "Share this two-top", fn: () => shareTable("roost") },
      { x: 235, emoji: "🍸", label: "Read the signature cocktail board", fn: () => {
          if (!st.done.roostMenu) { st.done.roostMenu = true; GameAPI.save(); addCoins(1); }
          toast("🍸 Old Fashioned $12 · Espresso Martini $14 · Negroni $13 · Aperol Spritz $11 · Whiskey Sour $13 — and tonight's off-menu creations, if you ask the bartender nicely. +1 🪙");
          beep(587, 0.06, "triangle"); beep(740, 0.08, "triangle", 0.05, 0.09);
        } },
      { x: 310, emoji: "🪺", label: "Ask what the name means", fn: () => {
        /* round 225: the name's quiet work, between the cocktail board and the bar */
        const l = [
          "🪺 The name does its work quietly: a roost is where you land, rest, and gather before the night goes on. 'Casual but a little elevated' — that's the whole philosophy, right there.",
          "🪺 You ask about the name. 'A place to Rest,' comes the answer — no pretense, just a good pour, and the whole uptown night block says thanks.",
          "🪺 The house was banked into its hill in 1871 and it still holds the night easy. Land, settle, order one more. The hill outside keeps watch.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(494, 0.06, "triangle"); beep(587, 0.08, "triangle", 0.04, 0.08);
      } },
      { x: 385, emoji: "🍹", label: "Chat with Jimmy & Terry at the bar", fn: () => {
          if (!st.done.roostBar) { st.done.roostBar = true; GameAPI.save(); addCoins(1); }
          toast("🍹 Jimmy & Terry — the guys behind the Roost — pour without the pretense: 'casual but a little elevated.' A place to Rest, and the whole uptown night block says thanks. +1 🪙");
        } },
      { x: 460, emoji: "🍸", label: "Ask for tonight's off-menu creation", fn: () => {
          /* round 118: the bartender's off-menu creations — ask nicely */
          /* round 301: New Year's week gets the bartender's best build */
          if (nyeCountdown() !== null) {
            toast("🍸 New Year's week off-menu at the Roost: something bright, something bitter, and one stir too many — Jimmy builds it twice, because the first one is a practice pour for midnight.");
            beep(587, 0.06, "triangle");
            return;
          }
          const l = [
            "🍸 'What's off-menu tonight?' Jimmy considers, then builds it: something bright, something bitter, and one stir too many. 'A place to Rest,' he says, sliding it over. It tastes like a Tuesday turned around.",
            "🍸 The off-menu creation arrives in a glass with a single carved ice cube. Terry writes the name on a napkin. The napkin goes home a legend.",
            "🍸 Ask nicely, as the board says. You ask nicely. The bartender nods like he'd been waiting for someone to ask all week.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(587, 0.06, "triangle");
        } },
      { x: 535, emoji: "📜", label: "Read the history panel", fn: () => {
          if (!st.done.roostHistory) { st.done.roostHistory = true; GameAPI.save(); addCoins(1); }
          toast("📜 1871 residence → 1998 Fáilte Irish Pub ('fáilte' means welcome, with its Celtic bands and good pours) → Becky's Apartment → Dive Bar → 2025: Roost. Every era of uptown left a mark on this house. +1 🪙");
        } },
      { x: 655, emoji: "⛰️", label: "Look at the banked hillside", fn: () => {
          /* round 301: New Year's week from the banked window */
          if (nyeCountdown() !== null) {
            toast("⛰️ New Year's week through the Roost window: the banked hill outside all white and quiet, the 1871 house holding the night easy — a place to Rest, three days from midnight.");
            beep(392, 0.07, "sine"); beep(494, 0.09, "sine", 0.05, 0.08);
            return;
          }
          toast("⛰️ Through the window: the grassy bank the house is built into — that's what makes it a 'banked' building. In summer the hill glows; in winter it's all white and quiet.");
          beep(392, 0.07, "sine"); beep(494, 0.09, "sine", 0.05, 0.08);
        } },
      { x: 745, emoji: "🎲", label: "Check what's on", fn: () => {
          if (!st.done.roostEvents) { st.done.roostEvents = true; GameAPI.save(); addCoins(1); }
          toast("🎲 Trivia night at 8 (teams of 2–6, win bar tabs), live music Thursdays with doors at 7, DJ nights, and movie night on the third Thursday. Open 7 pm–2 am Mon, Tue, Thu, Fri & Sat. +1 🪙");
        } },
    ];
  }

  /* ---------------- 1820 Log Schoolhouse — Waterloo Park (round 94) ---------------- */
  function openLogSchool() {
    showModal(`<div class="result"><div class="big-emoji">🛖📜</div>
      <h2>1820 Log Schoolhouse — Waterloo Park</h2>
      <p class="mini-sub">Waterloo's first school and Ontario's oldest standing schoolhouse — hand-hewn squared logs, V-notched corners, lime chinking, not a nail in sight. Built in 1820 by Pennsylvania German settlers on land donated by Abraham Erb at the corner of King & Central, right where MacGregor stands today. The park's own heritage landmark, a short stroll past the picnic tables.</p>
      <button class="big-btn" id="in-logschool">🚪 Step inside the one-room school</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="log-history">📜 How it came to the park</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="log-carroll">🕯️ The story of Levi Carroll</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just reading the marker</button></div>`);
    $("#in-logschool").addEventListener("click", () => enterInterior("logschool"));
    $("#log-history").addEventListener("click", openLogHistory);
    $("#log-carroll").addEventListener("click", openLogCarroll);
    $("#rok").addEventListener("click", closeModal);
  }

  function openLogHistory() {
    showModal(`<div class="result">
      <h2>📜 From King & Central to the Park</h2>
      <p class="mini-sub">Two hundred years, two moves and one very determined park commissioner</p>
      <p>🪵 <b>1820</b> — Abraham Erb conveys five acres, one rood and 25 perches on the south side of Church Street (today's Central St), west of King St, as a common school district. The log schoolhouse goes up; Jonathan Good is the first teacher. School meets in winter months — the teachers are farmers themselves.</p>
      <p>🏛️ <b>1842</b> — the log school is too small for the growing village, so a stone Central School replaces it. Benjamin Burkholder, the last teacher in the log building, moves across to the new school. The old log building is moved to Greenbush (now Kitchener), beside where K-W Collegiate stands now.</p>
      <p>🌲 <b>1894</b> — Isaac E. Bowman — MPP, park commissioner and descendant of Abraham Erb — campaigns to save the rotting building. The town buys it and moves it to Waterloo Park the year the park opens. In 1895 the last class of 1842 reunites beside it, with Benjamin Burkholder (number 14, centre of the photograph) as a featured speaker.</p>
      <p>🔨 <b>1971–72</b> — students of Laurel Vocational School restore the building; in 1995 they write and perform a play called 'A Schoolhouse of Yesteryear'.</p>
      <p>🪧 <b>2012</b> — designated under Part IV of the Ontario Heritage Act (April 23, 2012). It opens to the public for Doors Open Waterloo Region in 2012 and 2013 — the oldest standing schoolhouse in Ontario, finally getting visitors.</p>
      <button class="big-btn" id="rok">Two hundred years.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function openLogCarroll() {
    showModal(`<div class="result">
      <h2>🕯️ Levi Carroll — Freedom Seeker</h2>
      <p class="mini-sub">The log schoolhouse's second life — and why it stands in the park as a tribute to education and Black resilience</p>
      <p>🔗 <b>1843</b> — Levi Carroll, born into enslavement in Maryland, makes himself free and crosses into Canada via the Underground Railroad. The log schoolhouse at Greenbush becomes his home.</p>
      <p>👨‍👩‍👦 <b>Family</b> — his wife Lucretia and young son Charles join him. He later marries Margaret, and the little log house becomes home to her children too.</p>
      <p>🏠 <b>1860</b> — Levi buys the King Street land that includes the schoolhouse, where he has now lived some 17 years. It serves as a place for friends seeking temporary shelter — a quiet station on the road to freedom.</p>
      <p>📜 <b>1891–94</b> — Levi sells the land to the school board but lives in the log house two more years. In 1894 the building is moved to Waterloo Park, where it stands today: a tribute to the legacy of education, and to the people who found freedom here.</p>
      <button class="big-btn" id="rok">Remembered.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function logSchoolHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back into Waterloo Park"),
      { x: 175, emoji: "🪵", label: "Touch the hand-hewn logs", fn: () => {
          if (!st.done.logschoolLogs) { st.done.logschoolLogs = true; GameAPI.save(); addCoins(1); }
          toast("🪵 Hand-hewn squared logs, V-notched at the corners so they lock without a single nail — gaps stuffed with wood shims and chinked with lime mortar. Two centuries of weather, still standing. +1 🪙");
          beep(196, 0.09, "sine"); beep(262, 0.07, "sine", 0.06, 0.09);
        } },
      { x: 242, emoji: "📖", label: "Ask about the hornbook", fn: () => {
        /* round 236: the one-room school's textbook, between the logs and the blackboard */
        /* round 307: New Year's week — the hornbook spells out one more letter */
        if (nyeCountdown() !== null) {
          toast("📖 New Year's week at the one-room school: the hornbook's alphabet under its horn cover — A-B-C, the same three letters the blackboard has read for two centuries, and one more year about to be added to the count.");
          beep(440, 0.06, "sine"); beep(554, 0.08, "sine", 0.04, 0.08);
          return;
        }
        const l = [
          "📖 A hornbook: a board holding the alphabet, covered with a thin translucent horn so it survives small hands. In a one-room school, this was the textbook.",
          "📖 You ask about the hornbook on the desk — letters under horn, tied on with a cord. Schoolbooks were scarce, so the hornbook was the schoolbook.",
          "📖 One hornbook per student: A-B-C under a horn cover that kept the page whole. Two centuries on, the blackboard still reads the same three letters.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(440, 0.06, "sine"); beep(554, 0.08, "sine", 0.04, 0.08);
      } },
      { x: 310, emoji: "🖍️", label: "Read the blackboard", fn: () => {
          if (!st.done.logschoolBoard) { st.done.logschoolBoard = true; GameAPI.save(); addCoins(1); }
          toast("🖍️ 'A B C — est. 1820.' Schoolbooks were scarce, so lessons went on the board — sometimes in German, the settlers' own tongue. Jonathan Good, the first teacher, started right here. +1 🪙");
        } },
      { x: 385, emoji: "🌬️", label: "Listen to the park wind", fn: () => {
          /* round 115: the wind through the chinks — shims and lime mortar, two centuries on */
          const l = [
            "🌬️ Stand still and listen: the park wind moves through the chinks — wood shims and lime mortar keeping the weather out since 1820. The logs hum, low and old.",
            "🌬️ The wind has a job here: it tests the V-notched corners every gust and reports back to the trees. The corners hold. They always hold.",
            "🌬️ Two centuries of weather, one steady hum. The log schoolhouse doesn't creak — it breathes.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(262, 0.08, "sine"); beep(196, 0.1, "sine", 0.05, 0.09);
        } },
      { x: 460, emoji: "🪟", label: "Peek out the window", fn: () => {
        /* round 307: New Year's week from the schoolhouse window */
        if (nyeCountdown() !== null) {
          toast("🪟 New Year's week from the schoolhouse window: open park toward King & Central, the stone school that became MacGregor less than a mile off — and Silver Lake glitters the other way, early for winter.");
          beep(523, 0.06, "triangle");
          return;
        }
        toast("🪟 From this window you'd see open farmland toward King & Central — less than a mile to the stone school that became MacGregor. Silver Lake glitters the other way.");
        beep(523, 0.06, "triangle");
        } },
      { x: 560, emoji: "🪑", label: "Sit at a one-room desk", fn: () => {
          if (!st.done.logschoolDesk) { st.done.logschoolDesk = true; GameAPI.save(); addCoins(1); }
          toast("🪑 You slide onto a one-room desk. For 23 years Waterloo's schoolchildren sat here — some walking up to five miles from the farms, winter-only terms, hornbook and all. +1 🪙");
        } },
      { x: 660, emoji: "🕯️", label: "Read the Levi Carroll panel", fn: () => {
          if (!st.done.logschoolCarroll) { st.done.logschoolCarroll = true; GameAPI.save(); addCoins(1); }
          toast("🕯️ Levi Carroll was born enslaved in Maryland and made himself free in 1843, crossing into Canada via the Underground Railroad. The log schoolhouse became his home — and a place where friends seeking shelter could stay. +1 🪙");
          beep(330, 0.08, "sine"); beep(392, 0.1, "sine", 0.06, 0.09);
        } },
      { x: 730, emoji: "🪧", label: "Read the heritage plaque", fn: () => {
          if (!st.done.logschoolPlaque) { st.done.logschoolPlaque = true; GameAPI.save(); addCoins(1); }
          toast("🪧 The blue-and-gold Ontario plaque: designated under the Heritage Act on April 23, 2012 — the oldest standing schoolhouse in Ontario, saved from rot by one determined park commissioner. +1 🪙");
        } },
    ];
  }

  /* ---------------- Uptown community garden ---------------- */
  function gardenWaterGame() {
    playTiming({ emoji: "💧", title: "Water the Community Garden", verb: "Water",
      howto: "Three beds, three drinks — tip each can right in the green zone. Overwater the zucchini and it will let you know.",
      rounds: 3, per: 1, bonus: 2, speed: 1.6, flag: "communityGarden", resultEmoji: "🌱",
      onDone: (hits) => toast(hits === 3 ? "🌱 Every bed watered to the millimetre. The zucchini awards a silent, vegetable nod." : "🌱 Watered with love. The marigolds are pretending to be taller than they are.") });
  }

  function openCommunityGarden() {
    const st = GameAPI.state;
    if (!st.done.communityGarden) {
      showModal(`<div class="result"><div class="big-emoji">🌱🍅</div>
        <h2>Uptown Community Garden</h2>
        <p class="mini-sub">Raised beds shared by the whole street — tomatoes, beans, marigolds, and one very political zucchini. The watering can is your way in.${nyeCountdown() !== null ? " New Year's week: the zucchini has opinions about the countdown, and they are all in favour." : ""}</p>
        <button class="big-btn" id="cg-water">💧 Water the plots</button>
        <div style="height:8px"></div>
        <button class="big-btn" id="rok">Just admiring</button></div>`);
      $("#cg-water").addEventListener("click", () => { closeModal(); gardenWaterGame(); });
      $("#rok").addEventListener("click", closeModal);
      return;
    }
    gardenWaterGame();
  }

  /* ---------------- Paws & Reflect dog park ---------------- */
  function openDogPark() {
    const st = GameAPI.state;
    if (!st.pet) {
      showModal(`<div class="result"><div class="big-emoji">🐾🌳</div>
        <h2>Paws & Reflect Dog Park</h2>
        <p class="mini-sub">The best off-leash spot in Waterloo Park — fenced, shady, and permanently empty. It's waiting for a pup. Eby Farmstead has one who looks ready.${nyeCountdown() !== null ? " New Year's week: even the pups are counting down to the fireworks they are absolutely not supposed to chase." : ""}</p>
        <button class="big-btn" id="rok">We'll think about it 🐶</button></div>`);
      $("#rok").addEventListener("click", closeModal);
      return;
    }
    playTiming({ emoji: "🥏", title: "Frisbee at Paws & Reflect", verb: "Throw",
      howto: "Arc the frisbee down the long fence — three throws, perfect timing, maximum zoomies.",
      rounds: 3, per: 1, bonus: 3, speed: 1.5, flag: "dogPark", resultEmoji: "🥏🐶",
      onDone: (hits) => toast(hits === 3 ? "🥏 Three for three! The pup retrieves every single one and takes a bow. Maximum zoomies achieved." : "🥏 The pup retrieves whatever you throw — that's the whole secret of the dog park.") });
  }

  /* ---------------- winter holiday market ---------------- */
  function checkHolidayTrophy() {
    const st = GameAPI.state;
    if (st.done.holidayHero || !(st.done.holidayGifts && st.done.tree)) return;
    markDone("holidayHero");
    confetti(); sfx.trophy();
    showModal(`<div class="trophy"><div class="cup">🎄</div>
      <h2>HOLIDAY HERO!</h2>
      <p>Gifts wrapped at the Winter Market, a lit-up tree at number 85 — you've brought the holiday spirit to all of Uptown Waterloo.</p>
      <p class="mini-sub">The whole street feels a bit cosier already. That's on you. 🎁</p>
      <button class="big-btn" id="rok">Ho ho ho!</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function openHolidayMarket() {
    const st = GameAPI.state;
    const gifts = [
      { key: "hGiftNeighbour", icon: "🧣", who: "the neighbour at number 85", line: "🎁 A hand-knitted scarf for the neighbour at number 85. 'You shouldn't have!' They absolutely should have. +2 🪙 from the thank-you box of fudge." },
      { key: "hGiftBusker", icon: "🎷", who: "the busker at Public Square", line: "🎁 A shiny new reed for the busker's sax. They play a little jingle just for you — it's definitely for you. +2 🪙 from the tip jar in thanks." },
      { key: "hGiftCafe", icon: "🍪", who: "the Seven Shores crew", line: "🎁 A tin of maple shortbread for the Seven Shores crew. The sticky bun oven now smells exactly like the holidays. +2 🪙 — 'on the house,' says nobody, but close." },
    ];
    const left = gifts.filter((g) => !st.done[g.key]);
    /* round 270: in NYE week the market stalls wave you on toward the countdown */
    const nyeNote = nyeCountdown() !== null ? " New Year's week, everyone — wrap fast, the countdown starts at 6." : "";
    /* round 349: the Winterloo bridge — Jan 1–23, 2027, the stalls look ahead to the festival */
    const wloo = winterlooCountdown();
    const wlooNote = wloo === null ? "" : wloo === 0
      ? " Today is Winterloo — the stalls are part of it, uptown-wide."
      : ` Winterloo 2027 is in ${wloo} day${wloo === 1 ? "" : "s"} — the stalls are already looking ahead to Saturday, uptown-wide.`;
    showModal(`<h2>🎁 Holiday Market — Willis Way</h2>
      <p class="mini-sub">${left.length ? "Wrap a gift for someone who brought Uptown a little sparkle this year. Everyone says thank you in coin." + nyeNote + wlooNote : "Every gift is wrapped and delivered — the whole street is glowing. Literal light strings, actually." + nyeNote + wlooNote}</p>
      ${left.map((g) => `<button class="big-btn" data-gift="${g.key}">${g.icon} Gift ${g.who}</button>`).join("")}
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Back to the street</button>`);
    left.forEach((g) => {
      const b = [...document.querySelectorAll("#modal-body [data-gift]")].find((el) => el.dataset.gift === g.key);
      b.addEventListener("click", () => {
        st.done[g.key] = true; GameAPI.save();
        addCoins(2);
        toast(g.line);
        closeModal();
        if (gifts.every((x) => st.done[x.key])) {
          markDone("holidayGifts");
          addCoins(3);
          confetti();
          toast("🎁 All three gifts delivered! The Winter Market presses +3 🪙 of thank-you coins into your hands.");
          checkHolidayTrophy();
        } else {
          openHolidayMarket();
        }
      });
    });
    $("#rok").addEventListener("click", closeModal);
  }

  /* ---------------- street secrets (ambient finds) ---------------- */
  const FINDS = [
    { id: "mailbox", x: 2066, icon: "💌", label: "Peek in the mailbox", coins: 2,
      title: "Mail for Number 85!",
      text: "Tucked behind the bills is a watercolour postcard from Lake Erie — 'Wish you were here, from the other shore.' Someone downstairs has excellent taste.",
      again: "The mailbox is empty again — but it still smells faintly of envelopes." },
    { id: "bench", x: 2340, icon: "🪑", label: "Take five on the bench", coins: 1,
      title: "Porch-sitting duties",
      text: "You take five and watch Albert St. drift by. A kid on bikes pedals past, waves, and peddles off. This really is the best porch on the street — and now the best bench, too.",
      again: "The bench creaks a happy hello. Regulars nod as they pass." },
    { id: "newsrack", x: 5825, icon: "🗞️", label: "Read the Uptown Times", coins: 2,
      title: "Extra! Extra!",
      text: "HEADLINE: 'ION extends platform hours — riders cheer.' Below the fold: the Grist Mill's water wheel turns again after a very long nap. You feel richer for the news (and the coin someone folded into the rack).",
      again: "You re-read your favourite headline. It's still your favourite headline." },
    { id: "fountain", x: 15155, icon: "🪙", label: "Toss a coin in the fountain", coins: 2,
      title: "Wish granted!",
      text: "Your coin joins a glittering heap at the bottom of the Public Square fountain. Somewhere, a wish you didn't even know you had gets granted. +2 🪙 back for lucky you!",
      again: "You dip your fingers in the cool water. The fountain burbles approval." },
    { id: "ducks", x: 26700, icon: "🦆", label: "Befriend the ducks", coins: 2,
      title: "Quack protocol established",
      text: "You scatter a few crumbs along Silver Lake's edge. The ducks form an orderly queue — leadership! One especially dignified duck shakes your hand with its wing.",
      again: "The ducks waddle in a line to greet you. They remember you. Good." },
    { id: "squirrel", x: 26056, icon: "🐿️", label: "Say hi to the squirrel", coins: 2,
      title: "Snack Inspector promoted",
      text: "The park squirrel stands up very straight, holds one acorn like a microphone, and salutes you. You have been officially promoted to Snack Inspector of Waterloo Park. It hides a shiny coin in your pocket as a signed contract.",
      again: "The squirrel salutes again. The acorn microphone is ready." },
    { id: "picnic", x: 25720, icon: "📝", label: "Check under the picnic table", coins: 3,
      title: "A note left behind",
      text: "Taped under the table: a handwritten recipe for Seven Shores' famous sticky buns — and one line: 'Share with a friend.' Someone meant for you to find this.",
      again: "The note is still taped there, waiting to be shared." },
    { id: "balloon", x: 29300, icon: "🎈", label: "Chat with the balloon seller", coins: 3,
      title: "A balloon, for free!",
      text: "The balloon seller grins and ties a maple-leaf balloon to your wrist. 'On the house — someone who actually stops to talk to people on Laurel Trail deserves one.' It bobbs along nicely.",
      again: "Your balloon bobbs happily. Traffic would pay good money for this energy." },
    /* round 43: three more secrets — the library box, a quiet bend in the trail, the water wheel */
    { id: "libbox", x: 1794, icon: "📚", label: "Trade at the little library box", coins: 1,
      title: "The oldest exchange in Uptown",
      text: "You trade at the little library box on Albert St: your adventure goes in, the dragon story with the dog on the cover comes out. Leave a book, take a book — the exchange rate is friendship.",
      again: "The box creaks happily. Dragons inside." },
    { id: "trailbend", x: 28500, icon: "🥾", label: "Rest at the quiet bend", coins: 1,
      title: "The quiet bend",
      text: "You pause at a quiet bend in Laurel Trail. The creek talks to itself below, the wind carries the valley's news, and nobody in particular is in a hurry. You decide not to spread it.",
      again: "The creek keeps talking. The wind keeps listening." },
    { id: "millwheel", x: 27400, icon: "🌾", label: "Listen to the water wheel", coins: 2,
      title: "Slow, patient, 1816",
      text: "You lean by the mill creek and listen — the water wheel turns the way it did in 1816: slow, patient, and it makes the best flour in the region. Probably.",
      again: "The wheel turns. The creek agrees." },
    /* round 169: the fourteenth secret — a scarf with a second act, by the garden */
    { id: "scarf", x: 23800, icon: "🧣", label: "Rescue the snagged scarf", coins: 2,
      title: "The scarf's second act",
      text: "A woolly scarf, deep green, is snagged on a fence near the community garden — dropped mid-stroll, waiting for its second act. You fold it neat and tuck it behind the fence post for its owner to find. Somewhere, a neighbour is already feeling cold. +2 🪙 for the good deed.",
      again: "The fence post keeps the scarf's secret. Winter keeps its opinions." },
    /* round 154: the thirteenth secret — a lost mitten by the poplars */
    { id: "mitten", x: 10900, icon: "🧤", label: "Pick up the lost mitten", coins: 2,
      title: "One mitten, two halves",
      text: "A woolly mitten, red with a snowflake, lies on the sidewalk by the poplars on King St S. Taped to the cuff is a note: 'If found, this mitten has completed its journey. Thank it for the warmth.' You slip it into your pocket — officially off duty. +2 🪙 for the rescue.",
      again: "The poplars keep the sidewalk tidy. No mittens today." },
    /* round 93: the twelfth secret — the kite that is 'nowhere in this telling' turns up on King St */
    { id: "kite", x: 12200, icon: "🪁", label: "Chase the kite", coins: 2,
      title: "The kite, caught at last",
      text: "The kite that is 'nowhere in this telling' tumbles out of the poplar on King Street — tangled but harmless, and someone downstairs is already running it back up. The wind keeps the receipt. +2 🪙 — caught mid-flight, the way stories should be.",
      again: "The poplar holds the kite's place. The wind is still holding its receipt." },
  ];

  /* ---------------- round 41: the photo walk — photo-op zones along the whole loop ---------------- */
  const PHOTO_SPOTS = [
    { id: "carnegie", x: 1050, icon: "📸", label: "Photo op — the Carnegie's 1905 front",
      title: "The 1905 front",
      text: "Photo in front of the Carnegie at 40 Albert St — built 1905, Moogk stained glass inside, Habitat for Humanity Canada's head office since 1990. The gazebo's echo reaches even here.",
      again: "The Carnegie holds its front. The stained glass holds the light." },
    { id: "gazebo", x: 1280, icon: "📸", label: "Photo op — the Carnegie Green gazebo",
      title: "The gazebo pose",
      text: "You strike a pose under the Carnegie Green gazebo. The whole green is built for echoes and picnics — this photo is both, in one frame.",
      again: "The gazebo holds its pose. The echo does too." },
    { id: "dawb", x: 3150, icon: "📸", label: "Photo op — outside the DAWB",
      title: "Purple and gold, standing",
      text: "Photo outside the DAWB: five floors, quiet study rooms from 3 to 5, and a Hawk Shop hoodie wave in the concourse window. Laurier purple, forever.",
      again: "The DAWB stands at attention. The study rooms approve." },
    /* round 153: the Science Building atrium joins the photo walk */
    { id: "science", x: 3900, icon: "📸", label: "Photo op — the Science Building atrium",
      title: "Under the atrium glass",
      text: "Photo in the Science Building's glowing atrium at Laurier's 75 University Ave W — the glass roof, the hum of curiosity, and somewhere upstairs a kettle is always on.",
      again: "The atrium glows. The kettle approves." },
    { id: "busstop", x: 8850, icon: "📸", label: "Photo op — the King St bus stop",
      title: "The No. 20 waves back",
      text: "Photo at the King St bus stop — the No. 20 hums up to the curb and the driver gives a friendly two-beep hello just for you. The timetable reads like poetry; you're in the frame like a local.",
      again: "The bus stop poses again. The driver saves you a seat by the window." },
    /* round 204: the crate pose — Rebel Rebel joins the photo walk */
    { id: "rebel", x: 6350, icon: "📸", label: "Photo op — outside Rebel Rebel Vinyl & Vintage",
      title: "The crate pose",
      text: "Photo at 78 King St N, Rebel Rebel Vinyl & Vintage — records and vintage stacked floor to ceiling, the listening station mid-album inside, and you mid-pose between crates out here. Rare-groove energy, captured.",
      again: "The crate pose again. Somewhere inside, the listening station flips the record." },
    { id: "cityhall", x: 12350, icon: "📸", label: "Photo op — the City Hall lawn",
      title: "Council adjourns for the photo",
      text: "Photo on the City Hall lawn — a frisbee arcs over and lands, gloriously, in a bush. The retrieval party arrives with snacks. Council adjourns for sunshine, and for you, specifically.",
      again: "The lawn holds the photo. The bush keeps the frisbee." },
    { id: "fountain", x: 15210, icon: "📸", label: "Photo op — the Public Square fountain",
      title: "Wish territory",
      text: "Photo beside the Public Square fountain — the glittering heap at the bottom is years of wishes, and the fountain lights turn the Square gold until nine. This photo caught the good hour.",
      again: "The fountain burbles approval. The heap of wishes grows." },
    { id: "market", x: 16100, icon: "📸", label: "Photo op — the farmers' market",
      title: "Tomato pyramid, centre frame",
      text: "Photo at the farmers' market — the vendors are stacking tomato pyramids again, each more perfect than the last. 'For admiring,' says the vendor. 'But yes.' You're in the frame; the tomatoes are not amused.",
      again: "The vendor salutes the photo. The tomato pyramid holds." },
    { id: "ion", x: 16800, icon: "📸", label: "Photo op — the ION at the platform",
      title: "The ION, right on time",
      text: "Photo as the ION glides in — the doors ding, a grandmother explains the light rail to a visitor with the pride of a city mayor, and the whole platform pretends not to watch you take the picture.",
      again: "The ION dings hello. The platform approves the photo." },
    { id: "huether", x: 21750, icon: "📸", label: "Photo op — under the Huether bell",
      title: "Under the bell",
      text: "You tip your hat under the old Huether bell — it chimes the hour over King Street, and this photo is the only one that heard it first.",
      again: "The bell chimes. You wave. It counts that as a hello." },
    { id: "logschool", x: 25120, icon: "📸", label: "Photo op — the 1820 Log Schoolhouse",
      title: "Older than King Street",
      text: "Photo in front of the 1820 Log Schoolhouse — older than every building on King Street combined. It holds still for the camera, like it has all the time in the world. (It does.)",
      again: "The log schoolhouse creaks — that's logspeak for 'again?'" },
    { id: "boardwalk", x: 26980, icon: "📸", label: "Photo op — the Silver Lake boardwalk",
      title: "Lake hour",
      text: "Boardwalk photo: Silver Lake, a dignified duck, and you mid-wave. The geese with strong opinions have declined to comment.",
      again: "The ducks pose again. One of them is now, technically, a model." },
    { id: "mural", x: 29460, icon: "📸", label: "Photo op — the Laurel mural",
      title: "In the art now",
      text: "You step into the Laurel mural for a photo — the kid who painted a tiny you into the corner finally gets to meet you. You both try to look cool.",
      again: "Tiny-you waves from the wall. Big-you waves back." },
  ];

  function doPhoto(f) {
    const st = GameAPI.state;
    const key = "shot" + f.id;
    if (st.done[key]) { toast(`${f.icon} ${f.again}`); sfx.hit(); return; }
    st.done[key] = true;
    /* round 168: every photo is dated the day it was taken — like a real photo */
    if (!st.shotDates) st.shotDates = {};
    st.shotDates[f.id] = new Date().toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
    GameAPI.save();
    sfx.hit();
    heartBurst(f.x, FEET - 110);
    addCoins(1);
    const n = PHOTO_SPOTS.filter((q) => st.done["shot" + q.id]).length;
    const complete = n === PHOTO_SPOTS.length;
    if (complete && !st.done.photoWalk) {
      st.done.photoWalk = true; GameAPI.save();
      setTimeout(() => { addCoins(5); toast("📸 PHOTO WALK COMPLETE — every photo op in Uptown has your camera in it. The whole street poses. +5 🪙"); }, 1400);
    }
    showModal(`<div class="result"><div class="big-emoji">📸</div>
      <h2>${f.title}</h2>
      <p>${f.text}</p>
      <p class="mini-sub">${st.unlocked.includes("uptownCamera") ? "📷 Shot through the Uptown Camera — " : ""}📸 Photo walk ${n}/${PHOTO_SPOTS.length} — and +1 🪙 for the film</p>
      <button class="big-btn" id="rok">${complete ? "See the whole street pose!" : "Keep walking"}</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function doFind(f) {
    const st = GameAPI.state;
    const key = "find" + f.id;
    if (st.done[key]) { toast(`${f.icon} ${f.again}`); sfx.hit(); return; }
    st.done[key] = true; GameAPI.save();
    sfx.hit();
    heartBurst(f.x, FEET - 110);
    if (f.coins) addCoins(f.coins);
    const n = FINDS.filter((q) => st.done["find" + q.id]).length;
    const complete = n === FINDS.length;
    if (complete) { markDone("finds"); }
    showModal(`<div class="result"><div class="big-emoji">${f.icon}</div>
      <h2>${f.title}</h2>
      <p>${f.text}</p>
      <p class="mini-sub">🕵️ Street secret ${n}/${FINDS.length} discovered</p>
      <button class="big-btn" id="rok">${complete ? "See my detective badge!" : "Keep exploring"}</button></div>`);
    $("#rok").addEventListener("click", () => {
      closeModal();
      if (complete) {
        confetti(); sfx.trophy();
        showModal(`<div class="trophy"><div class="cup">🕵️</div>
          <h2>STREET DETECTIVE!</h2>
          <p>All ${FINDS.length} Uptown street secrets uncovered — from the mailbox on Albert to the ducks of Silver Lake. You notice <b>everything</b> in this town.</p>
          <p class="tiny">The whole neighbourhood feels a little brighter when you're around. 🍁</p>
          <button class="big-btn" id="rok">Case closed!</button></div>`);
        $("#rok").addEventListener("click", closeModal);
      }
    });
  }

  /* pigeons that scatter when you get close */
  const PIGEONS = [
    { x: 6404, el: "pig-king", key: "pig1", text: "🕊️ SPLOT! The King St. pigeons explode into a grey blur — one leaves a tiny feather like an apology." },
    { x: 15590, el: "pig-square", key: "pig2", text: "🕊️ The Public Square pigeons scatter off the flags — they were winning the statue-sharing contest and didn't want to lose to you." },
    { x: 16418, el: "pig-market", key: "pig3", text: "🕊️ A market pigeon flap-offs in slow motion, stealing one strawberry. Consider it a market tax." },
  ];

  function firePigeon(p) {
    const st = GameAPI.state;
    st.done[p.key] = true; GameAPI.save();
    const el = document.getElementById(p.el);
    if (el) el.classList.add("gone");
    toast(p.text);
    beep(880, 0.05, "triangle"); beep(990, 0.06, "triangle", 0.03, 0.06);
  }

  function pigeonWatch() {
    const st = GameAPI.state;
    const t = $("#toast");
    if (t && t.classList.contains("show")) return; // never stomp another toast
    for (const p of PIGEONS) {
      if (!st.done[p.key] && Math.abs(player.x - p.x) < 55) { firePigeon(p); return; }
    }
  }

  /* ---------------- scenery helpers (original art) ---------------- */
  function shopBuilding(x, w, h, body, sign, awning, extra = "", display = []) {
    const y = FEET - h;
    const winY = y + 84, winH = h * 0.32;
    const signFs = Math.min(16, Math.max(8.5, (w - 30) / Math.max(6, String(sign).length * 0.62)));
    // window display: goods lined up along the bottom of each window
    const disp = (wx, items) => items.map((e, i) =>
      `<text x="${wx + 10 + i * 24}" y="${winY + winH - 8}" font-size="17">${e}</text>`).join("") +
      `<rect x="${wx + 2}" y="${winY + winH - 22}" width="${w * 0.3 - 4}" height="4" rx="2" fill="rgba(122,92,72,.5)"/>`;
    return `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${body}" rx="6"/>
    <rect x="${x - 6}" y="${y - 14}" width="${w + 12}" height="18" rx="6" fill="rgba(0,0,0,.18)"/>
    <rect x="${x - 6}" y="${y - 14}" width="${w + 12}" height="4" rx="2" fill="rgba(255,255,255,.4)"/>
    <rect x="${x}" y="${y + 4}" width="${w}" height="7" fill="rgba(0,0,0,.06)"/>
    <rect x="${x + w - 44}" y="${y - 26}" width="22" height="12" rx="2" fill="#8b93a5"/>
    <path d="M${x + w - 40} ${y - 22} h14 M${x + w - 40} ${y - 18} h14" stroke="rgba(0,0,0,.2)" stroke-width="1.5"/>
    <rect x="${x + 12}" y="${y + 34}" width="${w - 24}" height="34" rx="8" fill="#fffdf5" stroke="rgba(0,0,0,.15)" stroke-width="3"/>
    <text x="${x + w / 2}" y="${y + 57}" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="${signFs >= 16 ? 16 : signFs.toFixed(1)}" fill="#5a4636">${sign}</text>
    <rect x="${x + 18}" y="${winY}" width="${w * 0.3}" height="${winH}" rx="6" fill="#cfe8f7" stroke="#fff" stroke-width="4"/>
    <rect x="${x + w * 0.55}" y="${winY}" width="${w * 0.3}" height="${winH}" rx="6" fill="#cfe8f7" stroke="#fff" stroke-width="4"/>
    ${display.length ? disp(x + 18, display.slice(0, 2)) + disp(x + w * 0.55, display.slice(2, 4)) : ""}
    <path d="M${x + 26} ${winY + winH - 8} L${x + 10 + w * 0.3} ${winY + 8}" stroke="#fff" stroke-width="5" opacity=".18" stroke-linecap="round"/>
    <path d="M${x + w * 0.55 + 26} ${winY + winH - 8} L${x + w * 0.55 + 10 + w * 0.3} ${winY + 8}" stroke="#fff" stroke-width="5" opacity=".18" stroke-linecap="round"/>
    <rect x="${x + w / 2 - 20}" y="${FEET - 78}" width="40" height="78" rx="6" fill="#7a5c48"/>
    <circle cx="${x + w / 2 + 12}" cy="${FEET - 40}" r="3" fill="#ffd166"/>
    ${awning ? `<g>${Array.from({ length: Math.ceil(w / 26) }, (_, i) =>
      `<path d="M${x + 8 + i * 26} ${y + 120} l26 0 l-6 22 l-14 0 Z" fill="${i % 2 ? "#ffffff" : awning}"/>`).join("")}</g>` : ""}
    ${extra}`;
  }

  function house(x, w, num, color, roof, door, special = false) {
    const y0 = FEET - 200;
    const cx = x + w / 2;
    // clapboard siding lines
    let siding = "";
    for (let sy = y0 + 14; sy < FEET - 4; sy += 14) {
      siding += `<path d="M${x + 3} ${sy} h${w - 6}" stroke="rgba(0,0,0,.055)" stroke-width="2"/>`;
    }
    // roof shingle rows
    let shingles = "";
    for (let r = 1; r <= 3; r++) {
      const yy = y0 - 64 + r * 16;
      const half = (r * 16 / 64) * (w / 2 + 12);
      shingles += `<path d="M${cx - half + 4} ${yy} h${half * 2 - 8}" stroke="rgba(0,0,0,.14)" stroke-width="2.5"/>`;
    }
    // one detailed window (kept at the classic spot so the night glow lines up)
    const win = (wx) => `
      <rect x="${wx - 12}" y="${y0 + 42}" width="10" height="48" rx="2" fill="#5a6273"/>
      <rect x="${wx + 42}" y="${y0 + 42}" width="10" height="48" rx="2" fill="#5a6273"/>
      <path d="M${wx - 10} ${y0 + 50} h6 M${wx - 10} ${y0 + 62} h6 M${wx - 10} ${y0 + 74} h6 M${wx + 44} ${y0 + 50} h6 M${wx + 44} ${y0 + 62} h6 M${wx + 44} ${y0 + 74} h6" stroke="rgba(255,255,255,.35)" stroke-width="2"/>
      <rect x="${wx}" y="${y0 + 40}" width="40" height="52" rx="4" fill="#cfe8f7" stroke="#fff" stroke-width="4"/>
      <path d="M${wx + 20} ${y0 + 40} v52 M${wx} ${y0 + 66} h40" stroke="#fff" stroke-width="2.5"/>
      <path d="M${wx + 6} ${y0 + 84} L${wx + 30} ${y0 + 48}" stroke="#fff" stroke-width="4" opacity=".25" stroke-linecap="round"/>
      <rect x="${wx - 5}" y="${y0 + 92}" width="50" height="6" rx="2" fill="#fff" stroke="rgba(0,0,0,.12)" stroke-width="1.5"/>
      <rect x="${wx + 2}" y="${y0 + 98}" width="36" height="10" rx="3" fill="#8a5a44"/>
      <circle cx="${wx + 8}" cy="${y0 + 96}" r="4.5" fill="#ef476f"/><circle cx="${wx + 20}" cy="${y0 + 94}" r="4.5" fill="#ffd166"/><circle cx="${wx + 32}" cy="${y0 + 96}" r="4.5" fill="#9a68e0"/>
      <circle cx="${wx + 4}" cy="${y0 + 100}" r="3.2" fill="#5a9e4b"/><circle cx="${wx + 14}" cy="${y0 + 102}" r="3" fill="#4c8a3f"/><circle cx="${wx + 26}" cy="${y0 + 102}" r="3" fill="#5a9e4b"/><circle cx="${wx + 36}" cy="${y0 + 100}" r="3.2" fill="#4c8a3f"/>`;
    return `<g>
      <rect x="${x}" y="${y0}" width="${w}" height="200" fill="${color}"/>
      ${siding}
      <rect x="${x}" y="${y0}" width="${w}" height="7" fill="rgba(0,0,0,.08)"/>
      <path d="M${x - 12} ${y0} L${cx} ${y0 - 64} L${x + w + 12} ${y0} Z" fill="${roof}"/>
      ${shingles}
      <path d="M${x - 12} ${y0} L${cx} ${y0 - 64} L${x + w + 12} ${y0}" stroke="rgba(0,0,0,.15)" stroke-width="3" fill="none"/>
      <rect x="${x + w - 48}" y="${y0 - 54}" width="18" height="42" fill="${roof}"/>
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

  function updateSeasonUI() {
    const on = GameAPI.state.winter;
    const wl = document.querySelector("#winter-layer");
    const sf = document.querySelector("#snowfall");
    const pt = document.querySelector("#petal-fall");
    if (wl) wl.classList.toggle("off", !on);
    if (sf) sf.classList.toggle("off", !on);
    if (pt) pt.classList.toggle("off", on);
    const ff2 = document.querySelector("#firefly-layer"); /* round 287: winter sends the fireflies home */
    if (ff2) ff2.classList.toggle("off", !(GameAPI.state.night && !on));
    const sg = document.querySelector("#snow-glimmer"); /* round 289: the snow sparkles in Winterloo */
    if (sg) sg.classList.toggle("off", !on);
    $("#world-svg").classList.toggle("is-winter", on);
    syncSprites(); syncSky(); refreshStreetScene();
    const b = $("#btn-season");
    if (b) b.textContent = on ? "☀️ Summer" : "❄️ Winterloo";
  }

  function updateNightUI() {
    const on = GameAPI.state.night;
    const layer = document.querySelector("#night-layer");
    if (layer) layer.classList.toggle("off", !on);
    const world = $("#world-svg");
    if (world && world.classList.contains("is-night") !== on) { world.classList.toggle("is-night", on); syncSprites(); lightFigures(); }
    syncSky(); refreshStreetScene();
    const rl = document.querySelector("#rain-layer");
    if (rl) rl.classList.toggle("lightning", on && GameAPI.state.rain);
    const ff = document.querySelector("#firefly-layer"); /* round 287: fireflies only after dark, never in winter */
    if (ff) ff.classList.toggle("off", !(on && !GameAPI.state.winter));
    const mm = document.querySelector("#minimap");
    if (mm) mm.classList.toggle("dim", on);
    const b = $("#btn-night");
    if (b) b.textContent = on ? "☀️ Daytime" : "🌙 Nighttime";
  }

  /* round 68: golden hour + dawn sky moods */
  function updateSkyUI() {
    const m = GameAPI.state.skyMode || "day";
    syncSky(); refreshStreetScene();
    const b = $("#btn-sky");
    if (b) b.textContent = m === "golden" ? "🌄 Dawn Sky" : m === "dawn" ? "☀️ Midday Sky" : "🌇 Golden Hour";
  }

  function updateWeatherUI() {
    const on = GameAPI.state.rain;
    const layer = document.querySelector("#rain-layer");
    if (layer) layer.classList.toggle("off", !on);
    syncSky(); refreshStreetScene();
    const umb = document.querySelector("#player-umb");
    if (umb) umb.style.display = on ? "" : "none";
    const rl2 = document.querySelector("#rain-layer");
    if (rl2) rl2.classList.toggle("lightning", GameAPI.state.night && on);
    const b = $("#btn-rain");
    if (b) b.textContent = on ? "🌤️ Clear Skies" : "🌧️ Rainy Day";
  }

  function petDog() {
    heartBurst(dogX, FEET - 110);
    const tail = document.querySelector("#dog-tail");
    if (tail) { tail.classList.add("wag"); setTimeout(() => tail.classList.remove("wag"), 1300); }
    beep(520, 0.05, "triangle"); beep(660, 0.07, "triangle", 0.04, 0.06);
  }

  function heartBurst(x, y) {
    const svg = $(inside ? "#inside-svg" : "#world-svg");
    if (!svg) return;
    for (let i = 0; i < 3; i++) {
      const h = document.createElementNS("http://www.w3.org/2000/svg", "text");
      h.setAttribute("x", x + (i - 1) * 20);
      h.setAttribute("y", y);
      h.setAttribute("class", "heart");
      h.style.animationDelay = i * 0.15 + "s";
      h.textContent = "💗";
      svg.appendChild(h);
      setTimeout(() => h.remove(), 1800);
    }
  }

  function updatePlayer() {
    const tx = player.x - SCALE * 210;
    const ty = FEET - SCALE * 590;
    const g = document.querySelector("#player-g");
    if (g) g.setAttribute("transform", `translate(${tx} ${ty}) scale(${SCALE})`);
    const body = document.querySelector("#player-facing");
    if (body && body.__dir !== player.dir) {
      body.__dir = player.dir;
      body.setAttribute("transform", player.dir < 0 ? "translate(420 0) scale(-1 1)" : "");
    }
  }

  function nearest() {
    let best = null, bd = 1e9;
    const spots = GameAPI.state.winter ? SPOTS.concat([RINK_SPOT, HOLIDAY_SPOT, ...WINTER_SPOTS]) : SPOTS;
    for (const sp of spots) { const d = Math.abs(player.x - sp.x); if (d < 58 && d < bd) { bd = d; best = { kind: "spot", o: sp }; } }
    for (const q of questSpots()) { const d = Math.abs(player.x - q.x); if (d < 58 && d < bd) { bd = d; best = { kind: "quest", o: q }; } }
    NPCS.forEach((n, i) => { const d = Math.abs(player.x - n.x); if (d < 46 && d < bd) { bd = d; best = { kind: "npc", o: n, i }; } });
    for (const f of FINDS) { const d = Math.abs(player.x - f.x); if (d < 44 && d < bd) { bd = d; best = { kind: "find", o: f }; } }
    for (const p of PHOTO_SPOTS) { const d = Math.abs(player.x - p.x); if (d < 44 && d < bd) { bd = d; best = { kind: "photo", o: p }; } }
    if (GameAPI.state.pet) {
      const d = Math.abs(player.x - dogX);
      if (d < 46 && d < bd) { bd = d; best = { kind: "dog" }; }
    }
    return best;
  }

  /* Bitsy sightings & the puppy outing side-quest */
  const BITSY_SPOTS = [
    { x: 5762, key: "bitsyKing", text: "🐈 Meow! A flash of orange on the King St. sidewalk — Bitsy was definitely just here!" },
    { x: 27510, key: "bitsyMill", text: "🐈 A tail tip disappears behind the Grist Mill… Bitsy's been chasing mill mice again!" },
    /* round 112: Bitsy ranges wider */
    { x: 17130, key: "bitsyIon", text: "🐈 An orange blur trots the ION platform edge — Bitsy was chasing the light rail again. The doors opened; she was not on it." },
    { x: 29890, key: "bitsyLaurel", text: "🐈 Bitsy is sunbathing on a Laurel Trail rock, tail flicking at nothing in particular. The trail's unofficial supervisor." },
  ];

  function critterWatch() {
    const st = GameAPI.state;
    let fired = false;
    for (const b of BITSY_SPOTS) {
      if (!st.done[b.key] && Math.abs(player.x - b.x) < 70) {
        st.done[b.key] = true; GameAPI.save();
        toast(b.text);
        beep(700, 0.06, "triangle"); beep(560, 0.09, "triangle", 0.04, 0.08);
        fired = true;
      }
    }
    return fired;
  }

  function dogWatch() {
    const st = GameAPI.state;
    if (st.pet && !st.winter && !st.done.dogBall && Math.abs(player.x - 26255) < 70) {
      st.done.dogBall = true; GameAPI.save();
      toast("🎾 The pup spots a splash-pad tennis ball by the fountain and retrieves it like a champion. It presents it, dripping, for inspection.");
      heartBurst(dogX, FEET - 80);
      beep(700, 0.05, "sine"); beep(880, 0.07, "sine", 0.04, 0.07);
    }
    if (st.pet && !st.done.dogLake && Math.abs(player.x - 26930) < 80) {
      st.done.dogLake = true; GameAPI.save();
      toast("🐶 The pup sniffs up a driftwood stick by Silver Lake — officially the best stick in the Waterloo Region!");
      heartBurst(dogX, FEET - 80);
      beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
    }
    if (!st.dogQ || !st.pet) return;
    if (st.dogQ === 1 && Math.abs(player.x - 15660) < 90) {
      st.dogQ = 2; GameAPI.save(); updateQuestUI();
      toast("🎷 The busker plays a special jingle — the pup's tail goes WWOOOSH! Next stop: Seven Shores!");
      heartBurst(dogX, FEET - 80);
      beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
    } else if (st.dogQ === 2 && Math.abs(player.x - 8249) < 90) { /* round 113: Seven Shores moved to its Regina St slot */
      st.dogQ = 3; st.buns++; GameAPI.save(); updateQuestUI(); updateHUD();
      toast("🥐 The Seven Shores staff adores the pup — a sticky bun, on the house! Head home to show the neighbour!");
      heartBurst(dogX, FEET - 80);
    }
  }

  /* round 50: every dog accessory owned — the fashion parade trophy */
  function checkFullCollar() {
    const st = GameAPI.state;
    if (st.done.fullCollar) return;
    const dog = ["dogBandana", "dogHat", "dogSweater", "dogBoots"];
    if (!dog.every((id) => st.unlocked.includes(id))) return;
    markDone("fullCollar");
    addCoins(8);
    confetti(); sfx.trophy();
    showModal(`<div class="trophy"><div class="cup">🐕</div>
      <h2>THE FULL COLLAR!</h2>
      <p>Bandana, hat, sweater AND boots — your pup is outfitted head to paw. The whole King Street sidewalk stops for the fashion parade, and the audience tosses +8 🪙 into the treat jar.</p>
      <button class="big-btn" id="rok">Parade time! 🐾</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function checkFashionDog() {
    const st = GameAPI.state;
    if (st.done.fashionDog) return;
    if (st.tricks && st.tricks.length >= 4 && st.unlocked.includes("dogBandana")) {
      markDone("fashionDog");
      confetti(); sfx.trophy();
      showModal(`<div class="trophy"><div class="cup">🐾</div>
        <h2>FASHION DOGO!</h2>
        <p>All four tricks <b>and</b> the red bandana? Your pup is the most well-dressed, well-behaved doggo in Waterloo Region. The neighbours stop everything for pets.</p>
        <button class="big-btn" id="rok">Such a good doggo 🐶</button></div>`);
      $("#rok").addEventListener("click", closeModal);
    }
  }

  /* district discovery */
  function updatePhotoCaption() {
    const pc = $("#photo-caption");
    if (!pc || pc.hidden) return;
    const d = DISTRICTS.find((dd) => player.x >= dd[1] && player.x < dd[2]) || DISTRICTS[DISTRICTS.length - 1];
    /* round 168: photos are timestamped like real photos — the real date rides along */
    const stamp = new Date().toLocaleDateString(undefined, { month: "short", day: "numeric" });
    const label = `✦ ${d[0]} · Uptown Waterloo · ${stamp} ✦`;
    if (pc.textContent !== label) pc.textContent = label;
  }

  const DISTRICTS = [
    ["Albert St.", 0, 4210],
    ["King Street", 4210, 14360], /* the east side, with Regina St */
    ["Public Square", 14360, 15940],
    ["Farmers' Market", 15940, 16440],
    ["Public Square", 16440, 17150], /* the ION stop */
    ["King Street", 17150, 24380], /* the west side */
    ["Waterloo Park", 24380, 29040],
    ["Laurel Trail", 29040, 30161],
  ];

  function checkDistrict() {
    const st = GameAPI.state;
    const d = DISTRICTS.find((dd) => player.x >= dd[1] && player.x < dd[2]) || DISTRICTS[DISTRICTS.length - 1];
    const key = "exp" + d[0];
    if (st.done[key]) return;
    st.done[key] = true; GameAPI.save();
    toast(`🗺️ District discovered: ${d[0]}!`);
    beep(520, 0.06); beep(660, 0.08, "sine", 0.04, 0.07);
    if (DISTRICTS.every((dd) => st.done["exp" + dd[0]])) {
      markDone("explore6");
      confetti(); sfx.trophy();
      showModal(`<div class="trophy"><div class="cup">🗺️</div>
        <h2>UPTOWN EXPLORER!</h2>
        <p>You've strolled every district of Uptown Waterloo — from your porch on <b>Albert St.</b> past the <b>Huether Hotel</b>, the <b>Public Square</b> fountain, the <b>Farmers' Market</b>, <b>Waterloo Park</b>'s Silver Lake and Grist Mill, all the way east to <b>Laurel Trail</b>.</p>
        <p class="mini-sub">Not many locals can say they've seen it all. You're officially one of them. 🍁</p>
        <button class="big-btn" id="rok">Keep exploring!</button></div>`);
      $("#rok").addEventListener("click", closeModal);
    }
  }

  function jazzWatch() {
    const st = GameAPI.state;
    if (!st.night || st.done.jazzNight) return;
    if (player.x <= 14360 || player.x >= 17150) return;
    const t = $("#toast");
    if (t && t.classList.contains("show")) return; // never stomp another toast
    st.done.jazzNight = true; GameAPI.save();
    toast("🎷 It's Jazz Fest night at Public Square — the busker's playing, the string lights are glowing, and someone saved you a front-row spot!");
    beep(523, 0.1, "sine"); beep(659, 0.1, "sine", 0.05, 0.1); beep(784, 0.14, "sine", 0.05, 0.2);
  }

  /* rainy-day puddle hopping */
  const PUDDLES = [
    { x: 480, key: "pud1", line: "💦 SPLASH! You hop the Albert St. puddle — boots first, giggle second." },
    { x: 5040, key: "pud2", line: "💦 SPLASH! The King St. puddle erupts in a crown of sparkles. Chef's kiss." },
    { x: 15120, key: "pud3", line: "💦 SPLASH! Three perfect hops across the Public Square puddles. Not a sock wet." },
    { x: 25780, key: "pud4", line: "💦 SPLASH! A hidden puddle by the picnic table — the sneaky one. +1 🪙 (a frog dares you)." },
  ];

  function puddleWatch() {
    const st = GameAPI.state;
    if (!st.rain) return;
    const t = $("#toast");
    if (t && t.classList.contains("show")) return; // never stomp another toast
    for (const p of PUDDLES) {
      if (!st.done[p.key] && Math.abs(player.x - p.x) < 42) {
        st.done[p.key] = true; GameAPI.save();
        addCoins(1);
        toast(p.line);
        beep(700, 0.05, "sine"); beep(520, 0.08, "sine", 0.04, 0.07);
        return;
      }
    }
  }

  /* night owl at the Grist Mill */
  function owlWatch() {
    const st = GameAPI.state;
    if (!st.night || st.done.owlNight) return;
    if (Math.abs(player.x - 27337) > 90) return;
    const t = $("#toast");
    if (t && t.classList.contains("show")) return;
    st.done.owlNight = true; GameAPI.save();
    toast("🦉 Hoo! An owl has moved into the Grist Mill chimney — it keeps watch over the water wheel all night long.");
    beep(392, 0.12, "sine", 0.04); beep(330, 0.16, "sine", 0.04, 0.16);
  }

  /* winter snow angel at Carnegie Green */
  function winterWatch() {
    const st = GameAPI.state;
    if (!st.winter || st.done.snowAngel) return;
    if (Math.abs(player.x - 1330) > 60) return;
    const t = $("#toast");
    if (t && t.classList.contains("show")) return;
    st.done.snowAngel = true; GameAPI.save();
    addCoins(2);
    toast("⛄ You flop into the fresh snow and spread your arms — a perfect snow angel by the gazebo! +2 🪙 (found in an old mittens pocket)");
    heartBurst(player.x, FEET - 100);
    beep(659, 0.08, "sine"); beep(784, 0.1, "sine", 0.04, 0.09); beep(988, 0.12, "sine", 0.04, 0.18);
  }

  /* the Huether history plaque */
  function plaqueWatch() {
    const st = GameAPI.state;
    if (st.done.plaqueHuether) return;
    if (Math.abs(player.x - 21525) > 40) return; /* round 113: plaque by the Huether at 59 King St N */
    const t = $("#toast");
    if (t && t.classList.contains("show")) return;
    st.done.plaqueHuether = true; GameAPI.save();
    addCoins(3);
    toast("📜 Bronze plaque: 'The Huether — a King Street landmark since the early 1900s, home to hoteliers, musicians and one very good breakfast.' +3 🪙 (someone left a coin for readers)");
    beep(523, 0.07, "triangle"); beep(659, 0.09, "triangle", 0.04, 0.08);
  }

  /* GRT bus announcement */
  function busWatch() {
    const st = GameAPI.state;
    if (st.done.busAnn) return;
    if (Math.abs(player.x - 4390) > 45) return;
    const t = $("#toast");
    if (t && t.classList.contains("show")) return;
    st.done.busAnn = true; GameAPI.save();
    toast("📢 'Stop requested — King Street at Regina!' The GRT driver gives you a nod through the mirror. Smooth ride!");
    beep(440, 0.1, "sine", 0.04); beep(554, 0.12, "sine", 0.04, 0.13);
  }

  /* UPTOWN LOCAL — collect the special moments */
  const SPECIAL_MOMENTS = ["jazzNight", "owlNight", "familyPortrait", "bitsyPhoto", "roomKey", "dogLake", "pud1", "pud2", "pud3", "bitsyMural"];
  function checkLocal() {
    const st = GameAPI.state;
    if (st.done.uptownLocal) return;
    if (!SPECIAL_MOMENTS.every((k) => st.done[k])) return;
    st.done.uptownLocal = true; GameAPI.save();
    addCoins(10);
    confetti(); sfx.trophy();
    showModal(`<div class="trophy"><div class="cup">🍁💛</div>
      <h2>UPTOWN LOCAL!</h2>
      <p>Jazz nights, the mill owl, the family portrait, the Brass Key, Bitsy's photo call, puddle hops, the best stick in the region — you've lived the whole Uptown story.</p>
      <p class="payout">+10 🪙 — the whole neighbourhood raises a (decaf) toast.</p>
      <p class="tiny">You're not a visitor anymore. You're one of us. 🏡</p>
      <button class="big-btn" id="rok">Home sweet Uptown!</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  /* little one-time moments hiding around town */
  const MOMENTS = [
    { x: 2350, key: "momDandelion", text: "💨 You blow a dandelion clock on Albert Street and the seeds ride the breeze toward Carnegie Green. Make a wish!" },
    { x: 1180, key: "momKite", cond: (st) => !st.winter, text: "🪁 A kite dances over Carnegie Green and the gazebo crowd applauds every loop. A free summer show!" },
    { x: 1390, key: "momBook", text: "📗 A library book tumbles out of a bag near the gazebo — 'The Story of Waterloo, Grade 3.' Someone's homework is due!" },
    { x: 4255, key: "momZebra", text: "🚸 You cross King Street at the zebra stripes exactly like a local: eyes open, snack in pocket, no thoughts." },
    { x: 1898, key: "momPorch", cond: (st) => st.night, text: "🏡 The porch light at number 85 is on just for you. Home is the coziest word in Uptown." },
    { x: 1330, key: "momGazeboStars", cond: (st) => st.winter && st.night, text: "⭐ Snow hush, warm stars — the Carnegie Green gazebo sparkles like a Winterloo snow globe." },
    { x: 6730, key: "momBandana", cond: (st) => st.pet && st.unlocked.includes("dogBandana"), text: "📸 A visitor on King Street stops everything: 'Is that bandana PUP real?!' The pup poses. The pup knows." },
    { x: 19950, key: "momRainbow", cond: (st) => st.rain, text: "🌈 A rainbow arcs over the King Street shops while the rain keeps falling. Double weather!" },
    { x: 15230, key: "momRink", cond: (st) => st.winter, text: "⛸️ You lace up for a lap of the Winterloo rink — the blades sing on the cold square." },
    { x: 15660, key: "momEncore", cond: (st) => st.done.busker, text: "🎷 The busker spots a fan and plays a full encore just for you. The tip jar is officially jingling." },
    { x: 16530, key: "momPiano", coins: 2, text: "🎹 Someone left a street piano by the ION platform. You play a wobbly little tune — a commuter drops coins in your pocket. +2 🪙" },
    { x: 1560, key: "momYellowDoor", text: "🚪 Someone on Albert repainted their front door sunshine yellow over the weekend. The whole street agreed it was the right call before a single word was said." },
    { x: 25650, key: "momMapleBench", text: "🍁 You take a breather under the big maple in Waterloo Park. A leaf detaches, spirals down, and lands precisely on your knee. It chose you. Destiny." },
    { x: 16030, key: "momMarketPyramid", text: "🍅 The market vendors are stacking tomato pyramids — each one more perfect than the last. A customer asks if they're for sale. 'For admiring,' says the vendor. 'But yes.'" },
    { x: 1690, key: "momFrontYard", text: "🌼 The front garden at number 81 is in full bloom — tulips straight as soldiers. The neighbours water each other's plants when away. That's the Uptown way." },
    { x: 29155, key: "momTrailSign", text: "🌲 The trail fork signpost: Carnegie Green this way, Laurel Trail that way. Every path in Uptown smells like adventure and fresh-cut grass." },
    { x: 29465, key: "momMuralPre", text: "🎨 You stop to admire the Laurel mural up close — you can see every brushstroke. A kid painted a tiny you into the corner. You're in the art now!" },
    { x: 8790, key: "momBusStop", text: "🚌 The No. 20 bus hums up to the King St stop. The driver gives a friendly two-beep hello just for you." },
    { x: 9390, key: "momCafeBun", text: "🥐 Warm sticky-bun air drifts out of the King St café. You grab one and hold it like a little edible mug warmer." },
    { x: 19670, key: "momCrosswalkSnack", text: "🚸 You nail the King St crosswalk like a true local — eyes forward, snack in pocket, not a crumb dropped." },
    { x: 26870, key: "momDuckQueue", text: "🦆 The Silver Lake ducks have formed an orderly queue by the boardwalk. One waddles up and inspect your pockets for crumbs. Clean bill of health!" },
    { x: 16240, key: "momSparrow", text: "🐦 A sparrow lands on the market awning, tilts its head, and judgementally eyeballs your tomato choices." },
    { x: 27470, key: "momFrog", cond: (st) => st.night, text: "🐸 A frog by the mill creek serenades the water wheel all night. It's better than the busker. (Don't tell the busker.)" },
    { x: 25360, key: "momChicken", coins: 1, text: "🐔 A farm chicken marches across the road like she owns Eby Farmstead (she does). +1 🪙 dropped in the scuffle!" },
    { x: 30000, key: "momTrailEnd", text: "🌲 Mile marker: the far end of Laurel Trail! You made it all the way from the porch at 85 Albert St. What a stroll." },
    { x: 21697, key: "momBell", cond: (st) => st.night, text: "🕰️ The old Huether bell chimes the hour over King Street. Night owls and early risers both look up." }, /* round 113: follows the Huether to 59 King St N */
    { x: 15460, key: "momBubbles", cond: (st) => !st.winter, text: "🫧 A kid at Public Square blows a handful of bubbles and the whole square chases them. One pops on your nose. Perfect." },
    { x: 25790, key: "momMaple", cond: (st) => !st.winter, text: "🍁 A maple seed spins down and lands in your hair. The park trees are practicing their helicopter impressions." },
    { x: 11955, key: "momFactory", text: "🎨 The old Button Factory's arts wall: giant painted buttons where real ones used to be stamped. Uptown keeps making things — just prettier ones now." },
    { x: 1794, key: "momLibrary", cond: (st) => !st.winter, text: "📚 The little library box on Albert St: leave a book, take a book. Tonight it's a dragon story with a dog on the cover. Perfect." },
    { x: 14160, key: "momWindow", cond: (st) => !st.winter, text: "🛍️ Window-shopping spree on King Street: scarves, sneakers, one hat you absolutely must try on. The mannequin judges. You buy the hat anyway." }, /* round 113: follows Willis Way Wears */
    { x: 27060, key: "momBirds", cond: (st) => !st.winter, text: "🐦 You share your snack crumbs with the park birds and they form a tiny, chirping queue. Customer service at its finest." },
    { x: 29700, key: "momFireflies", cond: (st) => st.night, text: "✨ Fireflies blink on along the trail edge — someone starts counting, loses track at nine, and starts over. Nobody wins." },
    { x: 15140, key: "momRainDance", cond: (st) => st.rain, text: "💃🌧️ In the rain at Public Square, an umbrella spins like a dance partner. Someone starts a two-step. The rain applauds in splashes." },
    { x: 5010, key: "momSnail", cond: (st) => st.rain, text: "🐌 A garden snail crosses the King Street sidewalk with the confidence of a parade marshal. You cheer it on all the way to the storm drain." },
    { x: 16620, key: "momCircus", cond: (st) => !st.winter, text: "🎪 A new poster flaps up by the ION platform: BUSKER CARNIVAL — one night only, all ages, infinite applause. Mark it on your calendar." },
    { x: 29800, key: "momStars", cond: (st) => st.night, text: "🔭 Someone set up a telescope on Laurel Trail. Through the eyepiece: the moon, a few honest stars, and one very impressed squirrel." },
    { x: 1350, key: "momPicnic", cond: (st) => !st.winter, text: "🧺 A picnic blanket spreads out by the Carnegie Green gazebo — sandwiches, lemonade, and a very official referee dog." },
    { x: 16340, key: "momBee", cond: (st) => !st.winter, text: "🐝 A honeybee inspects the market flowers with total professionalism. The bee gives the sunflowers a B+." },
    { x: 18750, key: "momCarols", cond: (st) => st.winter, text: "🎶 Carollers wanders up King Street with a hand-cranked organ. Someone tosses in change, someone joins in badly, and the whole block sings anyway." },
    { x: 16820, key: "momIonDing", text: "🔔 The ION doors ding as the train glides in — a grandmother explains the light rail to a visitor with the pride of a city mayor. The visitor leaves convinced." },
    { x: 25220, key: "momDeer", cond: (st) => !st.winter, text: "🦌 A deer steps to the edge of Waterloo Park, considers the picnic crowds, and decides Uptown is officially the wilder place. It bows out like a gentleman." },
    { x: 16110, key: "momTomato", text: "🍅 You catch a perfect-red tomato tossed gently between the market stalls. The vendor salutes your catching skills and slips you a second one, for your troubles." },
    { x: 25500, key: "momCarrot", text: "🥕 A farm dog trots up with a carrot the size of your arm. 'Found it,' say its eyes. 'It's mine now.' The dog disagrees with nothing and walks off proud." },
    { x: 29370, key: "momEcho", text: "🗣️ You call out once on Laurel Trail and the valley calls back in three languages. The echo is clearly the more dramatic one." },
    /* round 112: three more hiding around town */
    { x: 7822, key: "momComicWind", cond: (st) => !st.winter, text: "🦸 A longbox comic blows out of Carry-On and lands at your feet, face-up: a hero's first issue. You read it standing under the lamppost." }, /* round 113: follows Carry-On 32 */
    { x: 16710, key: "momTriadNight", cond: (st) => st.night, text: "🕯️ At night the candles at the empty plinth glow soft and gold. The whole street keeps a light on for Triad." },
    { x: 7485, key: "momMarquee", cond: (st) => st.night, text: "🎬 The Princess Twin marquee chases its bulbs across King St N. Whatever's playing, the line around the block says it's worth it." }, /* round 113: follows the Princess Twin 46 */
    /* round 139: three more hiding in the quiet stretches of the walk */
    { x: 4350, key: "momBusShelter", text: "🚌 At the GRT shelter someone reads the timetable aloud like poetry. Route 7 is two minutes away, the bench is taken, and the sky is doing that Uptown thing." },
    { x: 15330, key: "momRinkLace", cond: (st) => st.winter, text: "⛸️ At the Public Square rink, a skater laces up with ceremony — double knots, standing ovation from the bench. Out on the ice, the whole square glides." },
    { x: 24890, key: "momPretzel", text: "🥨 A warm soft pretzel changes hands on the park path — salted, steamy, and shared 50/50 like the best things in Uptown are." },
    /* round 38: the quiet stretches that were never covered — Laurier's campus, the restaurant row, the school row */
    { x: 3030, key: "momDawbBooks", cond: (st) => !st.winter, text: "🎓 Someone leaves the DAWB with an armload of books and a new Hawk Shop hoodie — purple and gold, in that order. The quiet study rooms on floors 3 to 5 are calling them back." },
    { x: 3580, key: "momScienceKettle", text: "🧪 From the sidewalk you can almost hear the kettle on the third floor of the Science Building. Dr. Sperling's office door is open — the knowledge is free, the tea is on her." },
    { x: 21245, key: "momLoloanIngat", cond: (st) => st.night, text: "🍸 The rattan pendants glow over Loloan's door, and the sign says 'Ingat' — take care. The kitchen translates: stay another hour." },
    { x: 22570, key: "momRoostTeams", text: "🍸 Trivia teams of 2–6 are gathering at the Roost — bar tabs on the line at 8. The 1871 hillside leans in to listen." },
    { x: 23550, key: "momMacgBell", cond: (st) => !st.winter, text: "🏫 MacGregor Public School holds its breath between bells — school hours 8:20 to 2:30. The December Community Dinner flyers are already up: hot meal, entertainment, prizes." },
    { x: 25030, key: "momLogSchool", text: "🛖 The 1820 Log Schoolhouse creaks happily in the park wind — older than every building on King Street combined, and it knows it." },
    /* round 47: the six quiet stretches that had nothing to say — one moment each */
    { x: 5560, key: "momKingStringLights", cond: (st) => st.night, text: "💡 String lights buzz on over the King Street sidewalk — the kind of glow that makes every walk home the scenic route. Somebody left the good one on." },
    { x: 6050, key: "momCrateDig", cond: (st) => !st.winter, text: "🎶 Two crates of records are out on the sidewalk near the vintage shop — a flip-through session in progress. The find of the day goes to a passing stranger with excellent taste." },
    { x: 10600, key: "momMapleRow", cond: (st) => !st.winter, text: "🍁 On the quiet stretch of King Street, the maples drop leaves one at a time, on purpose. A dog behind a fence files a formal complaint about the mail." },
    { x: 12300, key: "momCityHallLawn", cond: (st) => !st.winter, text: "🥏 A frisbee arcs over the City Hall lawn and lands, gloriously, in a bush. The retrieval party arrives with snacks. Council adjourns for sunshine." },
    { x: 17900, key: "momKingSSunset", text: "🌇 Golden hour on King Street South: the old brick holds the light a few minutes longer, like it's saving the best seat for itself." },
    { x: 24300, key: "momGardenRow", cond: (st) => !st.winter, text: "🌱 The community garden plots lean toward the sidewalk like sunflowers with opinions. A watering can makes the rounds; every plant gets its turn." },
    { x: 28200, key: "momLaurelHeron", cond: (st) => !st.winter, text: "🪶 A heron stands in the creek shallows on Laurel Trail — absolutely still, entirely unimpressed. You hold your breath out of respect. It nods. Probably." },
    /* round 49: the wardrobe gets noticed on the fashion row */
    { x: 14600, key: "momBeret", cond: (st) => st.unlocked.includes("artistBeret"), text: "🎨 A passing art kid stops dead on Willis Way: 'IS that a real beret?!' You tip it with two fingers. The beret acknowledges. All credit to the shops on fashion row." },
    /* round 52: Winterloo gets its own moments — three of them */
    { x: 12900, key: "momSnowMayor", cond: (st) => st.winter, text: "⛄ A snowman stands on the City Hall lawn wearing a paper sash and a carrot with real ambition. The council has not commented. The snowman is running for something." },
    { x: 24585, key: "momSledRun", cond: (st) => st.winter, text: "🛷 Third run down the sledding hill and the sled finally listens. You come off grinning, the snow files no complaints, and the hill is already booked for the next generation." },
    { x: 5258, key: "momSnowCone", cond: (st) => st.winter, text: "🍧 At the Snow Cone Hut, steam rises off two queues — yours and the one ahead. Snow cone in negative-one weather: a Uptown paradox the whole city enjoys anyway." },
    /* round 53: rainy days get moments too — three of them */
    { x: 9100, key: "momPuddleJump", cond: (st) => st.rain, text: "💦 The biggest puddle on King Street is exactly your size — science! One jump, one splash, one grin. The reflection reassembles itself politely afterwards." },
    { x: 17000, key: "momUmbrellaClub", cond: (st) => st.rain, text: "☔ At the ION platform, a spontaneous umbrella club forms — four strangers, one awning, excellent chat. The train arrives right on schedule and nobody wants to leave." },
    { x: 26500, key: "momSplashPadOff", cond: (st) => st.rain, text: "🎈 The Splash Pad is off duty in the rain — jets stowed, flags heavy. It's the one place in Waterloo Park already swimming in water. See you next sunny day." },
    /* round 55: two more for the night shift */
    { x: 11300, key: "momLampsOn", cond: (st) => st.night, text: "💡 On the quiet stretch, the streetlamps click on one by one — a relay with perfect timing. Somewhere a window across the street clicks on right after. The whole block is doing it together." },
    { x: 20400, key: "momBakeryLight", cond: (st) => st.night, text: "🥐 A bakery light is still on late on King Street — someone is proving there are no secrets, only early mornings. The smell alone could wake a whole block." },
    /* round 65: three more hiding where the walk goes quiet */
    { x: 9750, key: "momShopCat", cond: (st) => !st.winter, text: "🐈 An Uptown cat holds court on a King Street windowsill — unbothered, tail curled like a full stop at the end of a good sentence. It allows exactly one head pat." },
    { x: 23050, key: "momChalk", cond: (st) => !st.winter, text: "🖍️ A hopscotch court in sidewalk chalk outside MacGregor — someone's recess legacy. You give it one honest hop. The chalk numbers approve." },
    { x: 28000, key: "momWinterTrail", cond: (st) => st.winter, text: "❄️ Snow on Laurel Trail muffles the whole valley — your boot crunch is the only sound. A fox track crosses the path, heading somewhere warm. Uptown, but wilder." },
    /* round 100: the quiet stretch of Albert between the porch and the bus stop — two more */
    { x: 3200, key: "momAlbertMailbox", cond: (st) => !st.winter, text: "📬 The mailboxes on Albert fill up at the same time every evening — a whole street's news arriving together. One is already half-open with a letter from home." },
    { x: 5100, key: "momAlbertGarden", cond: (st) => !st.winter, text: "🌷 An Albert Street front garden leans over the picket fence, sunflowers turning to follow you down the sidewalk. Polite, but persistent. You wave back." },
    /* round 105: the two biggest remaining gaps on King Street */
    { x: 13500, key: "momHerbWindow", text: "🪟 A King Street window slides open and someone waters the herbs on the sill. The whole street smells like basil for exactly one minute. Worth the wait." },
    { x: 17500, key: "momLeafSkate", cond: (st) => !st.winter, text: "🍂 A gust on King St S flips a leaf across the sidewalk like a tiny skateboard. It lands a perfect 360 and stays down. Show-off." },
    /* round 130: the King & Regina corner — the biggest remaining gap on King St N */
    { x: 8500, key: "momReginaBoard", cond: (st) => !st.winter, text: "📌 Someone pins a new note to the community board by the King & Regina corner — a lost mitten claimed, a lemonade stand announced for Saturday. The board always has one more story." },
    /* round 131: the quiet King St S stretch between the carollers and the Dupont crosswalk */
    { x: 19200, key: "momKingSPigeon", cond: (st) => !st.winter, text: "🕊️ A King St S pigeon gives the storefront windows a full head-turn inspection — mirror check complete. The ledge is claimed, the crumb count is zero, and the pigeon is at peace." },
    /* round 132: the restaurant row after dark — the 20400-21245 gap, both neighbours are night moments */
    { x: 20550, key: "momBBQDrift", cond: (st) => st.night, text: "🥓 A drift of Korean BBQ smoke rolls down King St N — somewhere a grill is doing its thing and the corn cheese is bubbling. Every nose on the block agrees: dinner plans changed." },
    /* round 133: the stretch between the Huether and the Roost — jazz leaks out after dark */
    { x: 22250, key: "momJazzDrift", cond: (st) => st.night, text: "🎷 Jazz leaks out of the Huether's doors and pools on the King St N sidewalk — a trumpet note or two, then the hush of a crowd that doesn't want the set to end." },
    /* round 134: the quiet middle of Laurel Trail — the creek gets a moment */
    { x: 28680, key: "momCreekTalk", cond: (st) => !st.winter, text: "🌿 The Laurel Trail bends with the creek and the water talks to itself — a quick conversation about where the heron was right. You walk on so as not to interrupt." },
    /* round 135: the stretch between the record crates and the bandana pup */
    { x: 6390, key: "momSandwichBoard", text: "🪧 A sandwich board on King St N announces something wonderful — the chalk is fresh, the arrow is emphatic, and three strangers have already changed their plans." },
    /* round 152: the next gap west — King St N between the bandana pup and the marquee */
    { x: 7100, key: "momSignalHand", text: "🚦 The crossing signal counts itself down like a metronome — walk, walk, walk — and a pigeon conducts from the hydrant, wings up on the last two beats. Nobody honks. This is uptown traffic." },
    /* round 151: the next-widest gap — mid-block on King St S, between the shop cat and the maple row */
    { x: 10175, key: "momHedgeBirds", text: "🐦 Two chickadees argue over who owns the hedge — one insists, one files a rebuttal, and a third arrives with a clearer claim than either. The hedge remains unimpressed." },
    /* round 150: the biggest gap on the board — the King St S stretch between the sunset and the carols */
    { x: 18500, key: "momKingSGust", text: "🌬️ A gust runs the length of King St S — it rattles an awning, flips a chalkboard sign, and races north toward the uptown lights like it has somewhere to be. The poplars agree with it." },
    /* round 146: the real calendar knocks — the New Year's Eve countdown at the Square */
    { x: 15560, key: "momNyeCountdown", cond: () => nyeCountdown() !== null, text: () => {
        const days = nyeCountdown();
        const when = days === 0 ? "TODAY is New Year's Eve" : days === 1 ? "New Year's Eve is tomorrow" : `New Year's Eve is in ${days} days`;
        return `🎆 ${when} — the Public Square rink lights up for the countdown at 6 pm: DJ King Kadeem, hot chocolate for the first 100 visitors, and the uptown countdown moves to Crown Bar & Social at 9. Mark it on your calendar.`;
      } },
    /* round 171: the widest gap on the board — mid-block on King St N between the school bell and the garden rows */
    { x: 24000, key: "momCoffeeDrift", text: "☕ The espresso machine at Second Cup hisses like it's part of the traffic, the sidewalk sign is already chalked for tomorrow, and the school bell rings somewhere behind the fence. The community garden's watering cans pause to sniff the drift. Uptown runs on this." },
    /* round 172: the next-widest gap — the Waterloo Park path between the maples and the Splash Pad */
    { x: 26200, key: "momAntCrumb", text: "🐜 An ant crosses the park path carrying a crumb of Seven Shores sticky bun with the focus of a marathoner. You give it the wide walk and a tiny cheerleading section. Nobody rushes a bun rescue in Waterloo Park." },
    /* round 173: the next-widest gap — King St S between the poplars and the streetlamps */
    { x: 11050, key: "momPoplarLeaf", cond: (st) => !st.winter, text: "🍂 A poplar leaf detaches from the King St S row, spirals down the block, and lands on a parked car's hood with the weight of a gavel. The car alarm considers protesting, then stands down. King St S closes court for the day." },
    /* round 174: the widest gap left — King St N mid-block, between Daldongnae's door and Loloan's corner */
    { x: 20897, key: "momKingNMidblock", text: "🧭 Mid-block on King St N, between Daldongnae's door and Loloan's corner, the sidewalk settles into a perfect stride — brick, beat, repeat. Uptown's quietest stretch still keeps the best rhythm." },
    /* round 175: the widest gap left — Albert Street between Carnegie Green and the DAWB */
    { x: 2690, key: "momAlbertStride", text: "🎒 On the Albert Street sidewalk between Carnegie Green and the DAWB, a Laurier student executes the perfect campus power-walk — latte steady, backpack high, deadline aware. This stretch of sidewalk has seen a thousand all-nighters and raised them well." },
    /* round 176: the quiet pocket between Carry-On Comics and the King & Regina corner */
    { x: 7940, key: "momKingNBreath", text: "🧱 Mid-block on King St N between the comic shop and the King & Regina corner, the sidewalk slows down for a breath — one block of calm between two blocks of uptown buzz. Even the windows pause to enjoy the view." },
    /* round 177: the campus-to-downtown stretch between the Science Building lawn and the zebra stripes */
    { x: 3860, key: "momCampusMarch", text: "🎓 Between the Science Building lawn and the zebra stripes, a pack of Laurier students crosses in loose formation — coffees in hand, backpacks in wedge. Campus march mode: engaged. The zebra stripes have seen this drill before." },
    /* round 179: the next-widest silent stretch — King St S mid-block west of Starbucks */
    { x: 13690, key: "momWindowClock", text: "🕰️ Mid-block on King St S, a wall clock in a shop window runs three minutes fast on purpose — 'so nobody is ever late for fun,' says the note taped behind it. The block has decided to trust it." },
    /* round 180: the longest dry-weather stretch — King St N between the directory kiosk and Morty's door */
    { x: 4672, key: "momWingDrift", text: "🍗 Half a block before Morty's door, the air itself orders — a drift of those delicious wings makes every passerby double-take. The sidewalk votes: yes, and make it spicy." },
    /* round 181: the King St S stretch between the maple row and Words Worth Books */
    { x: 11450, key: "momBenchBook", text: "📖 Outside Words Worth, a reader leaves a book on the bench — open to the best page, with a note that says 'you're welcome in advance.' Someone else is already reaching for it." },
    /* round 182: the King St W corridor approaching KCI */
    { x: 13102, key: "momArtRoomGlow", text: "🎨 The King St W corridor toward KCI still glows after the bell — Stella's art-room hallway smells like poster paint and floor wax, and every wall in there is next year's canvas." },
    /* round 183: the Huether's daytime stretch — both neighbours are night moments */
    { x: 21836, key: "momHuetherSun", text: "☀️ The Huether's 1855 brick holds the midday sun on King St N like it's been doing it for a century and a half — because it has. Café 1842 cups clink outside, and somewhere inside a piano clears its throat." },
    /* round 184: the middle of Laurel Trail — frog is nights, snow-hush is winters, daylight needed its own */
    { x: 27735, key: "momTrailHeron", text: "🌲 Mid-Laurel Trail the path goes dappled and the creek keeps a low running commentary. A heron lands, considers the afternoon, and decides the trail was excellent all along." },
    /* round 185: the sidewalk stretch between Four All and the Public Square fountain — both bracketing moments are conditional */
    { x: 14938, key: "momConeCrumbs", text: "🍦 Between Four All and the Public Square fountain, Uptown walks its slowest and sweetest block — waffle-cone crumbs, skateboard wheels ticking over the sidewalk joints, and Marlowe already saving the best fountain-side seat." },
    /* round 186: King St S past Madras Social — sunset is west, the gust is east, this is the quiet middle */
    { x: 18378, key: "momMadrasSpice", text: "🍛 A little past Madras Social on King St S, the evening air carries cardamom and cumin north up the street. Somebody's takeaway bag swings in time with their steps, and the poplars lean in to check the recipe." },
    /* round 187: the middle of the City Hall lawn-to-Quiz-Board stretch — the bracketing moments are seasonal opposites */
    { x: 12448, key: "momQuizChalk", text: "📋 Between the City Hall lawn and the Quiz Board, the chalk dust of this morning's three questions still hangs in the air. Somebody leans in to read the answer they're hoping is right, and the board keeps its secrets." },
    /* round 188: the only pocket between the Willis Way cross and the Button Factory arts wall */
    { x: 11848, key: "momLostButton", text: "🧵 On the sidewalk approaching the Button Factory's arts wall, a real navy button — four holes, one thread left — catches the light. Someone pockets it for luck. The painted buttons overhead look briefly concerned, then flattered." },
    /* round 190: the last open pocket on the board — east of Seven Shores, west of the King & Regina corner */
    { x: 8375, key: "momCroissantTrim", text: "💈 Half a block east of Seven Shores, the sidewalk carries window-seat crumbs toward Long Haul's chair — somebody is walking out of the café and straight into a trim, croissant still in hand. The King & Regina corner ahead is already buzzing with its next story." },
  ];

  /* round 146: the real calendar — days until New Year's Eve (Dec 27–31 only), or null off-season */
  function nyeCountdown() {
    const n = new Date();
    if (n.getMonth() + 1 !== 12) return null;
    const days = 31 - n.getDate();
    if (days < 0 || n.getDate() < 27) return null;
    return days;
  }

  /* round 347: resolution season — New Year's week plus the first days of January, so a pinned resolution stays pinned */
  function resolutionSeason() {
    const n = new Date();
    return n.getFullYear() === 2027 && n.getMonth() === 0 && n.getDate() <= 7;
  }

  /* round 155: the real calendar rings in the new year — once per new year, on January 1st */
  function nyGreetWatch() {
    const st = GameAPI.state;
    const n = new Date();
    if (n.getMonth() + 1 !== 1 || n.getDate() !== 1) return;
    const key = "newyear" + n.getFullYear();
    if (st.done[key]) return;
    st.done[key] = true; GameAPI.save();
    toast(`🎆 HAPPY NEW YEAR ${n.getFullYear()}! The brooms are sweeping up New Year's Eve, the rink is waiting for its first skaters of the year, and Uptown Waterloo is ready for every single day of it. Winterloo is next — mark January 23.`);
    beep(523, 0.12, "sine"); beep(659, 0.12, "sine", 0.05, 0.12); beep(784, 0.16, "sine", 0.05, 0.24);
  }

  /* round 147: the real calendar — days until Winterloo 2027 (Jan 1–23, 2027 only), or null */
  function winterlooCountdown() {
    const n = new Date();
    if (n.getFullYear() !== 2027) return null;
    const m = n.getMonth() + 1, d = n.getDate();
    if (m !== 1 || d > 23) return null;
    return 23 - d;
  }
  /* round 147: is tonight a Skate Night Date Night? (Wednesday, January & February 2027) */
  function skateNightTonight() {
    const n = new Date();
    return n.getDay() === 3 && n.getFullYear() === 2027 && (n.getMonth() === 0 || n.getMonth() === 1);
  }

  function momentsWatch() {
    const st = GameAPI.state;
    const t = $("#toast");
    if (t && t.classList.contains("show")) return; // never stomp another toast
    for (const m of MOMENTS) {
      if (st.done[m.key]) continue;
      if (m.cond && !m.cond(st)) continue;
      if (Math.abs(player.x - m.x) > 42) continue;
      st.done[m.key] = true; GameAPI.save();
      if (m.coins) addCoins(m.coins);
      toast(typeof m.text === "function" ? m.text() : m.text); /* round 146: moments can read the real calendar */
      const momCount = Object.keys(st.done).filter((k) => k.indexOf("mom") === 0).length;
      if (momCount >= 40 && !st.done.momentMaster) { /* round 54: raised from 20 — there are 70 moments to find now */
        st.done.momentMaster = true; GameAPI.save(); updateHUD();
        setTimeout(() => toast("📸 MOMENT COLLECTOR — 40 hidden moments discovered! You see Uptown like a local artist sees it."), 2000); /* round 54 */
      }
      beep(659, 0.06, "triangle"); beep(784, 0.08, "triangle", 0.04, 0.07);
      return;
    }
  }

  /* round 79: drag-to-move — press your avatar and slide it along the street.
     The natural way to stroll on a phone: works with mouse and touch, out on
     King St and inside rooms. Grab anywhere near the avatar; the camera and
     the walk cycle follow your finger. */
  let drag = null;
  /* round 80: letterbox-aware mapping — the SVG scales with
     preserveAspectRatio="xMidYMid meet", so when the element box and the
     scene ratio differ, the content centres with bars either side. Pointer
     maths must run through that mapping or drags drift on odd screens. */
  function svgMap(svg) {
    const r = svg.getBoundingClientRect();
    const vb = (svg.getAttribute("viewBox") || "0 0 100 100").split(/[\s,]+/).map(Number);
    const vw = vb[2] || 100, vh = vb[3] || 100;
    if (!r.width || !r.height) return { vb, scale: 1, ox: 0, oy: 0, left: 0, top: 0 };
    const scale = Math.min(r.width / vw, r.height / vh);
    return { vb, scale, ox: (r.width - vw * scale) / 2, oy: (r.height - vh * scale) / 2, left: r.left, top: r.top };
  }
  function hitAvatar(e, mode) {
    const svg = $(mode === "world" ? "#world-svg" : "#inside-svg");
    const r = svg.getBoundingClientRect();
    if (!r.width || !r.height) return false;
    const m = svgMap(svg);
    const px = mode === "world" ? player.x : inside.px;
    const feet = mode === "world" ? FEET : inside.feetY ?? IFEET;
    const small = mode === "world" || inside.id === "kingNorth";
    const lx = (e.clientX - m.left - m.ox) / m.scale;
    const ly = (e.clientY - m.top - m.oy) / m.scale;
    let ax = (m.vb ? m.vb[0] : 0) + lx; /* translate through the camera — world view, or a wide room's scrolling viewBox */
    return Math.abs(ax - px) < (small ? 45 : 85) && ly > feet - (small ? 165 : 380) && ly < feet + 20;
  }
  function startDrag(e, mode) {
    drag = { mode, startClientX:e.clientX, startClientY:e.clientY, startPX:mode==="world" ? player.x : inside.px,
      startFeet:inside?.feetY ?? IFEET, room:inside, moved:false };
    try { if (e.target && e.target.setPointerCapture) e.target.setPointerCapture(e.pointerId); } catch (err) { /* jsdom / older browsers */ }
    if (e.preventDefault) e.preventDefault();
    const svg = $(mode === "world" ? "#world-svg" : "#inside-svg");
    if (svg) svg.style.cursor = "grabbing";
  }
  function dragMove(e) {
    if (!drag) return;
    const mode = drag.mode;
    const svg = $(mode === "world" ? "#world-svg" : "#inside-svg");
    if (drag.room!==inside) { drag=null; return; }
    const depth = inside && inside.id!=="kingNorth" && !(GameAPI.state.pose==="sit" && (inside.id==="mortys" || seatedTableSeat()));
    const dy = depth ? e.clientY-drag.startClientY : 0;
    if (!drag.moved && Math.hypot(e.clientX-drag.startClientX,dy)<5) return;
    press = null; drag.moved = true;
    const scale=svgMap(svg).scale;
    const dx = (e.clientX - drag.startClientX) / scale;
    if (depth) inside.feetY=Math.max(438,Math.min(580,drag.startFeet+dy/scale));
    if (mode === "world") {
      const nx = Math.max(60, Math.min(W - 60, drag.startPX + dx));
      if (nx !== player.x) { if (dx > 0.5) player.dir = 1; else if (dx < -0.5) player.dir = -1; player.x = nx; }
    } else if (inside) {
      const roomW = (INTERIORS[inside.id] && INTERIORS[inside.id].width) || 780;
      const nx = Math.max(46, Math.min(roomW - 46, drag.startPX + dx));
      if (nx !== inside.px) { if (dx > 0.5) inside.dir = 1; else if (dx < -0.5) inside.dir = -1; inside.px = nx; }
    }
  }
  function dragEnd() {
    if (drag && drag.moved) {
      const st = GameAPI.state;
      if (!st.done.dragStroll) {
        st.done.dragStroll = true; GameAPI.save();
        addCoins(2); sfx.buy();
        toast("👟 Smooth moves! Pressing your avatar and dragging is the fastest way to stroll Uptown — +2 🪙 for a first-timer.");
      }
    }
    drag = null;
    const svg = $("#world-svg");
    if (svg) svg.style.cursor = "";
    const isvg = $("#inside-svg");
    if (isvg) isvg.style.cursor = "";
  }
  /* Point to a door, a local or a floor position. The normal frame loop
     walks there, so camera tracking, weather and nearby events keep running. */
  let trip = null, press = null;
  function cancelWalk() {
    trip = press = null;
    $("#walk-target")?.remove();
  }
  function scenePoint(e, svg) {
    const m = svg.getScreenCTM();
    if (!m) return null;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    return pt.matrixTransform(m.inverse());
  }
  function roomTarget(x, y, el) {
    const marker = el.closest("[data-hotspot]");
    if (marker) return inside.hotspots[Number(marker.dataset.hotspot)];
    // A generous hit area for the small, sometimes staggered, room icons.
    let best = null, distance = 25;
    const group = $("#if-marks");
    const offset = group.transform.baseVal.numberOfItems ? group.transform.baseVal.getItem(0).matrix.f : 0;
    for (const node of group.children) {
      const pos = node.transform.baseVal.getItem(0).matrix;
      const d = Math.hypot(x - pos.e, y - pos.f - offset);
      if (d < distance) { best = inside.hotspots[Number(node.dataset.hotspot)]; distance = d; }
    }
    if (best || y < 165 || y > 495) return best;
    distance = inside.id === "kingNorth" ? 65 : 40;
    for (const h of inside.hotspots) {
      if (Math.abs(x - h.x) < distance) { best = h; distance = Math.abs(x - h.x); }
    }
    return best;
  }
  function streetTarget(x, y) {
    if (y < 220 || y > FEET + 6) return null;
    if (y >= FEET - 180) {
      const person = NPCS.findIndex(n => Math.abs(n.x - x) < 26);
      if (person >= 0) return { kind: "npc", o: NPCS[person], i: person };
    }
    const entries = nearbyAll(x).filter(e => e.kind !== "npc");
    return entries[0] || null;
  }
  function beginWalk(e, el) {
    if (busRide || railRide || !modeOn || !$("#modal").hidden || $("#world-mode").classList.contains("photo-mode")) return;
    const svg = $(inside ? "#inside-svg" : "#world-svg");
    const pt = scenePoint(e, svg);
    if (!pt) return;
    const choice = inside ? roomTarget(pt.x, pt.y, el) : streetTarget(pt.x, pt.y);
    const roomW = inside && (INTERIORS[inside.id].width || 780);
    const dest = inside ? choice?.x : choice?.o.x;
    const x = inside ? Math.max(46, Math.min(roomW - 46, dest ?? pt.x)) : Math.max(60, Math.min(W - 60, dest ?? pt.x));
    if (inside && GameAPI.state.pose === "sit" && (inside.id === "mortys" || seatedTableSeat())) {
      interact(); return;
    }
    trip = { room: inside, x, choice };
    const ns = "http://www.w3.org/2000/svg";
    const mark = document.createElementNS(ns, "g");
    mark.id = "walk-target";
    mark.setAttribute("transform", "translate(" + x + " " + ((inside ? IFEET : FEET) + 5) + ")");
    mark.innerHTML = '<ellipse rx="24" ry="7" fill="#166852" fill-opacity=".65" stroke="white" stroke-width="2"/><ellipse rx="7" ry="2.5" fill="white"/>';
    svg.appendChild(mark);
  }
  function walkStep(dt) {
    if (!trip) return false;
    if (trip.room !== inside || keys.left || keys.right || drag || !$("#modal").hidden || busRide || railRide) {
      cancelWalk(); return false;
    }
    const { choice } = trip;
    const actor = inside || player, key = inside ? "px" : "x";
    if (!inside && choice?.kind === "npc") trip.x = choice.o.x;
    const delta = trip.x - actor[key], distance = Math.abs(delta);
    const step = dt * (inside && inside.id !== "kingNorth" ? 365 : 480);
    if (distance > 0) actor.dir = Math.sign(delta);
    if (distance > step) {
      actor[key] += actor.dir * step;
      $("#walk-target")?.setAttribute("transform", "translate(" + trip.x + " " + ((inside ? IFEET : FEET) + 5) + ")");
      return true;
    }
    actor[key] = trip.x;
    cancelWalk();
    if (choice) {
      if (inside) {
        if (inside.hotspots.includes(choice)) { sfx.hit(); choice.fn(); }
      } else if (choice.kind !== "quest" || questSpots().some(q => q.qid === choice.o.qid)) tapEntry(choice);
    }
    return false;
  }
  function tapEntry(choice) {
    // E keeps the full place menu available. A tap goes through a walk-in door.
    if (choice.kind === "spot") {
      const spot = choice.o;
      const room = spot.game === "cityhall" ? "cityAtrium" : spot.game === "carnegie" ? "carnegieEntry" : spot.game;
      if (INTERIORS[room] && room !== "kingNorth" && room !== "ion") {
        enterInterior(room, room === "carnegieEntry" ? 340 : undefined);
        if (spot.id && SPOT_ID_SET.has(spot.id)) stampPassport(spot);
        return;
      }
    }
    doEntry(choice);
  }
  function finishPress(e) {
    const down = press;
    if (!down || down.id !== e.pointerId) return;
    press = null;
    if (down.room !== inside || Math.hypot(e.clientX-down.x, e.clientY-down.y) > 12) return;
    if (down.avatar) {
      if (!$("#modal").hidden) return;
      const entries = inside ? [] : nearbyAll();
      if (entries.length === 1) tapEntry(entries[0]);
      else interact();
    }
    else beginWalk(e, down.el);
  }
  function onAvatarPointerDown(e) {
    if (!modeOn || kitDrag || drag || castDrag || carryingDrag || !$("#modal").hidden || !e.isPrimary || e.button !== 0 || busRide || railRide) return;
    if (!$("#more-menu").hidden || $("#world-mode").classList.contains("photo-mode")) return;
    cancelWalk();
    const item = e.target.closest("[data-item]");
    if (item) { grabItem(e, item); return; }
    const companion = e.target.closest("[data-companion]");
    if (companion) { grabCompanion(e, companion); return; }
    hideCast(); closeKit();
    const mode = inside ? "inside" : "world";
    const avatar = !e.target.closest("[data-hotspot]") && hitAvatar(e, mode);
    press = { id: e.pointerId, x: e.clientX, y: e.clientY, room: inside, avatar, el: e.target };
    if (avatar) startDrag(e, mode);
  }

  /* round 87: the viewport breathes with the screen. The vertical field stays
     640 world units (nothing squashes or crops); the horizontal field grows or
     shrinks to match the element's real aspect ratio, clamped so an ultrawide
     monitor doesn't zoom out to nothing and a portrait phone doesn't zoom in
     to a brick wall. Widescreen iPhones now see MORE of Uptown edge to edge
     instead of grey bars either side. */
  let VIEWW = VIEW, fitDirty = true;
  function fitViewport() {
    const svg = $("#world-svg");
    if (!svg) return;
    const w = svg.clientWidth, h = svg.clientHeight;
    if (!w || !h) return;
    const nw = Math.max(w < h ? 460 : 980, Math.min(2100, Math.round(640 * (w / h))));
    if (nw !== VIEWW) { VIEWW = nw; fitDirty = true; }
  }
  if (typeof window.ResizeObserver === "function") {
    try { new ResizeObserver(() => { fitDirty = true; }).observe($("#world-svg")); } catch (e) { /* jsdom */ }
  }
  window.addEventListener("resize", () => { fitViewport(); fitDirty = true; });
  window.addEventListener("orientationchange", () => { fitViewport(); fitDirty = true; });

  /* iPhone: Safari can leave the page shifted or half-measured after a turn, when its bars slide away,
     or when the keyboard closes. Put it back to the corner and measure again once things settle. */
  function recentre() {
    if ($("#world-mode").hidden || /^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName)) return;
    if (window.scrollX || window.scrollY) window.scrollTo(0, 0);
    fitDirty = true;
  }
  const settle = () => [60, 350, 900].forEach((ms) => setTimeout(recentre, ms));
  ["resize", "orientationchange"].forEach((ev) => window.addEventListener(ev, settle));
  if (window.visualViewport) window.visualViewport.addEventListener("resize", settle);
  document.addEventListener("focusout", settle);
  document.addEventListener("gesturestart", (e) => e.preventDefault()); /* Safari ignores user-scalable=no */

  let promptFor = null;
  /* ----- prompt 8: the day passes — one game day in 12 real minutes -----
     dawn 6–8, day 8–18, golden 18–20, night 20–6. Paused while a modal is open. */
  let clockLastPhase = null, clockSaveAt = 0;
  function clockPhase(min) {
    if (min >= 360 && min < 480) return "dawn";
    if (min >= 480 && min < 1080) return "day";
    if (min >= 1080 && min < 1200) return "golden";
    return "night";
  }
  function updateClockLabel() {
    const el = $("#btn-clock");
    if (!el) return;
    const st = GameAPI.state;
    if (!st.clockOn) { el.textContent = "🕘"; el.title = "Let the day pass — click to turn the clock on"; return; }
    const h24 = Math.floor(st.clockMin / 60) % 24, m = Math.floor(st.clockMin % 60);
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    el.textContent = `🕘 ${h12}:${String(m).padStart(2, "0")} ${h24 < 12 ? "am" : "pm"}`;
    el.title = "Click to turn the clock off";
  }
  function clockTick(dt, t) {
    const st = GameAPI.state;
    if (!st.clockOn || !$("#modal").hidden) return;
    st.clockMin = (st.clockMin + dt * 2) % 1440; /* 1440 minutes in 720 seconds */
    const ph = clockPhase(st.clockMin);
    if (ph !== clockLastPhase) {
      clockLastPhase = ph;
      st.night = ph === "night";
      if (ph !== "night") st.skyMode = ph;
      updateNightUI(); updateSkyUI();
    }
    if (t - clockSaveAt > 10000) { clockSaveAt = t; GameAPI.save(); } /* save at most every 10 s */
    updateClockLabel();
  }

  /* the longer you keep walking, the faster you go: the street is about 310 metres long */
  let stride = 0;
  function walkSpeed(dt) {
    stride = keys.left || keys.right ? stride + dt : 0;
    return 250 + 350 * Math.max(0, Math.min(1, (stride - 0.8) / 1.6));
  }

  function placeDog() {
    const el = document.querySelector("#dog-g");
    if (el) el.setAttribute("transform", `translate(${dogX.toFixed(1)} ${FEET}) scale(${dogDir * 0.5} .5)`);
  }

  /* keep the sky, weather and street pictures lined up with the camera */
  let camLocked = null, camTiled = null, camRoot = null;
  function followCamera(camX, dt, t) {
    const svg = $("#world-svg"), sky = document.querySelector("#sky");
    if (camRoot !== sky) { camRoot = sky; camLocked = svg.querySelectorAll(".camlock"); camTiled = svg.querySelectorAll(".camtile"); }
    if (!camRoot) return;
    const x = camX.toFixed(1);
    camLocked.forEach((el) => el.setAttribute("transform", `translate(${x} 0)`));
    camTiled.forEach((el) => el.setAttribute("transform", `translate(${Math.floor(camX / WEATHER_P) * WEATHER_P} 0)`));
    $("#cloud-bank").setAttribute("transform", `translate(${(-((camX * 0.06 + t * 0.006) % CLOUD_W)).toFixed(1)} 0)`);
    /* Wrap the distant skyline before it runs out at the park end. */
    $("#par-mid").setAttribute("transform", `translate(${(camX - (camX * 0.28) % SKYLINE_W).toFixed(1)} 0)`);
    syncArt(document.querySelector("#street-art .art-strip"), camX, camX + VIEWW);
    moveTraffic(dt, camX);
  }

  function frame(t) {
    const dt = Math.min((t - lastT) / 1000, 0.05); lastT = t;
    clockTick(dt, t);
    const walking = walkStep(dt);
    followCast(dt);
    if (inside) {
      frameInside(dt, walking);
      rafId = requestAnimationFrame(frame);
      return;
    }
    const speed = walkSpeed(dt);
    let moving = walking || !!(drag && drag.moved);
    if (keys.left) { player.x -= speed * dt; player.dir = -1; moving = true; }
    if (keys.right) { player.x += speed * dt; player.dir = 1; moving = true; }
    player.x = Math.max(60, Math.min(W - 60, player.x));

    if (fitDirty) { fitViewport(); fitDirty = false; }
    const camX = Math.max(0, Math.min(W - VIEWW, player.x - VIEWW / 2));
    $("#world-svg").setAttribute("viewBox", `${camX.toFixed(1)} 0 ${VIEWW} 640`);
    followCamera(camX, dt, t);
    const pcEl = $("#photo-caption");
    if (pcEl && !pcEl.hidden) updatePhotoCaption();

    const bob = document.querySelector("#player-bob");
    if (bob) bob.classList.toggle("walk", moving);
    updatePlayer();
    npcRoutine(dt);

    // puppy follows behind
    const dogEl = document.querySelector("#dog-g");
    if (dogEl && GameAPI.state.pet) {
      const target = player.x - 62 * player.dir;
      const dx = target - dogX;
      dogX += dx * Math.min(1, dt * 2.4);
      if (Math.abs(dx) > 6) dogDir = dx > 0 ? 1 : -1;
      placeDog();
    }
    if (mmMarker) mmMarker.style.left = ((player.x / W) * 100).toFixed(2) + "%";
    /* prompt 5: bob the neighbour arrow, and point toward any quest target off screen */
    const nb = document.getElementById("qm-neighbour");
    if (nb && nb.style.display !== "none") nb.setAttribute("transform", `translate(0 ${(Math.sin(t * 0.004) * 7).toFixed(1)})`);
    questEdgeArrow(camX);
    checkDistrict();
    critterWatch();
    pigeonWatch();
    jazzWatch();
    puddleWatch();
    owlWatch();
    winterWatch();
    plaqueWatch();
    busWatch();
    checkLocal();
    momentsWatch();
    nyGreetWatch(); /* round 155: the game itself rings in the new year */
    huntWatch();
    luckyWatch();
    dogWatch();

    const near = nearest();
    const allNear = nearbyAll();
    const pr = $("#prompt");
    let label = null;
    if (allNear.length >= 2) label = `${entryLabel(allNear[0])} + ${allNear.length - 1} more — press E`;
    else if (near) label = near.kind === "spot" || near.kind === "quest" || near.kind === "find" || near.kind === "photo"
      ? `${near.o.icon} ${near.o.label} — press E`
      : near.kind === "npc"
        ? `${near.o.emoji} ${near.o.name ? "Talk to " + near.o.name : "Talk"} — press E`
        : "🐶 Pet the pup — press E";
    if (trip) label = trip.choice ? "Walking to " + entryLabel(trip.choice) : null;
    if (label !== promptFor) {
      promptFor = label;
      if (label) { pr.textContent = label; pr.hidden = false; } else { pr.hidden = true; }
    }
    rafId = requestAnimationFrame(frame);
  }

  /* prompt 5: a small arrow at the screen edge pointing toward the nearest
     quest target, hidden while the target is in view */
  function questEdgeArrow(camX) {
    const el = $("#quest-edge");
    if (!el) return;
    const st = GameAPI.state;
    const targets = questSpots().map((q) => q.x);
    if (st.qIdx === 0 && st.qStep === 2) targets.push(1898); /* bring Bitsy home */
    if (!targets.length) { el.hidden = true; return; }
    let tx = targets[0];
    for (const x of targets) if (Math.abs(x - player.x) < Math.abs(tx - player.x)) tx = x;
    if (tx >= camX - 30 && tx <= camX + VIEWW + 30) { el.hidden = true; return; }
    el.hidden = false;
    el.textContent = tx > player.x ? "▶" : "◀";
    el.style.left = tx > player.x ? "auto" : "10px";
    el.style.right = tx > player.x ? "10px" : "auto";
  }

  function interact() {
    cancelWalk();
    if (railRide) return;
    if (inside) {
      /* prompt 17: while seated at a shared two-top, the table hub is in reach */
      const vspot = seatedTablePrompt();
      if (vspot && Math.abs(inside.px - vspot.x) < 52) { sfx.hit(); vspot.fn(); return; }
      let best = null, bd = 52;
      for (const h of inside.hotspots) { const d = Math.abs(inside.px - h.x); if (d < bd) { bd = d; best = h; } }
      if (best) { sfx.hit(); best.fn(); }
      return;
    }
    const allNear = nearbyAll();
    if (allNear.length >= 2 && !busRide) { openChooser(allNear); return; }
    const near = nearest();
    if (!near || busRide) return;
    if (near.kind === "dog") { petDog(); return; }
    doEntry(near);
  }

  /* do what E would have done for one nearby entry */
  function doEntry(e) {
    if (e.kind === "quest") { handleQuest(e.o.qid); return; }
    if (e.kind === "find") { doFind(e.o); return; }
    if (e.kind === "photo") { doPhoto(e.o); return; }
    if (e.kind === "npc") { talkToNpc(e.i); return; }
    openSpot(e.o);
  }

  /* round 83: uptown notices what you wear — one comment per accessory, the first time you talk to anyone */
  const OUTFIT_REACTIONS = {
    shades: "🕶️ 'Cool shades on King Street — confidence in accessory form.' The whole street agrees.",
    beret: "🎨 'A beret!' A passing art kid stops dead. You tip it with two fingers. The beret acknowledges.",
    tiara: "👑 A small child points and announces to the whole street: 'A princess!' The street agrees, unanimously.",
    cowboyHat: "🤠 'Howdy!' A farmer at the market tips an imaginary hat back. The standoff is friendly.",
    flowerCrown: "🌸 'Flower crown!' A grandmother at the Farmers' Market nods — Waterloo Park, worn on the head.",
    headphones: "🎧 'What're you listening to?' 'The ION, arriving on time.' Nobody believes you. Everybody hopes.",
    uptownCap: "🧢 'The Uptown Cap!' The barista at Seven Shores raises a coffee flask in salute. Local pride, worn daily.",
    nyeHat: "🎉 Somebody at Public Square starts a countdown you didn't know you were in. The hat accepts full credit — midnight is a state of mind.", /* round 192 */
    wlooBeanie: "⛸️ A skater at the rink points: 'Winterloo beanie!' You wave. The pom-pom waves back — January 23 energy, worn early.", /* round 240 */
    wlooMuffs: "🧤 'Earmuffs!' A kid at the rink trades you one mitten for one pat. Rink cocoa always tastes better after a trade.", /* round 250 */
  };
  function outfitReaction(extra) {
    const st = GameAPI.state;
    const line = OUTFIT_REACTIONS[extra];
    if (!line || st.done["outfit_" + extra]) return "";
    st.done["outfit_" + extra] = true; GameAPI.save();
    return line + " ";
  }

  function talkToNpc(i) {
    const d = npcDialog(i);
    const react = outfitReaction(GameAPI.state.extra); /* round 83 */
    showModal(`<div class="dlg"><div class="dlg-face">${d.emoji}</div><p>${react}${d.text}</p>${d.action ? `<button class="big-btn" id="dlg-action">${d.action.label}</button>` : ""}${d.gift ? `<button class="big-btn" id="dlg-gift">${d.gift.label}</button>` : ""}</div>`);
    if (d.action) $("#dlg-action").addEventListener("click", d.action.fn);
    if (d.gift) $("#dlg-gift").addEventListener("click", d.gift.fn);
  }

  /* every spot, quest, npc and find within the same distances nearest() uses,
     nearest first, in { kind, o, i } format. The dog is left out. */
  function nearbyAll(x = player.x) {
    const out = [];
    const spots = GameAPI.state.winter ? SPOTS.concat([RINK_SPOT, HOLIDAY_SPOT, ...WINTER_SPOTS]) : SPOTS;
    for (const sp of spots) { const d = Math.abs(x - sp.x); if (d < 58) out.push({ kind: "spot", o: sp, d }); }
    for (const q of questSpots()) { const d = Math.abs(x - q.x); if (d < 58) out.push({ kind: "quest", o: q, d }); }
    NPCS.forEach((n, i) => { const d = Math.abs(x - n.x); if (d < 46) out.push({ kind: "npc", o: n, i, d }); });
    for (const f of FINDS) { const d = Math.abs(x - f.x); if (d < 44) out.push({ kind: "find", o: f, d }); }
    for (const p of PHOTO_SPOTS) { const d = Math.abs(x - p.x); if (d < 44) out.push({ kind: "photo", o: p, d }); }
    out.sort((a, b) => a.d - b.d);
    return out;
  }

  function entryLabel(e) {
    if (e.kind === "npc") return `${e.o.emoji} ${e.o.name ? "Talk to " + e.o.name : "Talk"}`;
    return `${e.o.icon} ${e.o.label}`;
  }

  /* two or more things within reach: let the player choose */
  function openChooser(all) {
    const entries = all.slice().sort((a, b) => (a.kind === "quest" ? 0 : 1) - (b.kind === "quest" ? 0 : 1)).slice(0, 6);
    sfx.hit();
    showModal(`<div class="chooser"><h3>What's here?</h3>` + entries.map((e, k) => `<button class="big-btn chooser-btn" data-k="${k}">${entryLabel(e)}</button>`).join("") + `</div>`);
    const btns = Array.from(document.querySelectorAll("#modal .chooser-btn"));
    btns.forEach((b, k) => b.addEventListener("click", () => { closeModal(); doEntry(entries[k]); }));
    if (btns[0]) btns[0].focus();
    const onChooserKey = (ev) => {
      if (!["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(ev.key)) return;
      ev.preventDefault(); ev.stopImmediatePropagation();
      const cur = btns.indexOf(document.activeElement);
      const step = (ev.key === "ArrowDown" || ev.key === "ArrowRight") ? 1 : btns.length - 1;
      btns[(Math.max(0, cur) + step) % btns.length].focus();
    };
    window.addEventListener("keydown", onChooserKey, true);
    modalCleanup = () => window.removeEventListener("keydown", onChooserKey, true);
  }

  /* round 145: walk over a zebra crossing and come out on the other side of the street */
  function crossStreet(to) {
    cancelWalk();
    const veil = $("#world-svg"), st = GameAPI.state;
    beep(660, 0.05, "square", 0.03); beep(660, 0.05, "square", 0.03, 0.12);
    veil.classList.add("crossing");
    setTimeout(() => {
      player.x = to; dogX = to - 62 * player.dir;
      if (st.pet) placeDog();
      veil.classList.remove("crossing");
    }, 260);
  }

  /* open a street door and stamp the passport, exactly as before */
  function openSpot(spot) {
    if (spot.game === "cross") { crossStreet(spot.to); return; }
    const table = ({ dawb: openDawb, cafe: openCafe, bus: openBus, seven: openSeven, watami: openWatami, daldongnae: openDaldongnae, busker: openBusker, memory: openMemory, market: openMarket, farmHub: openFarmHub, shop: openShop, home: openHome, skate: openSkate, hotel: openHotel, mill: openMill, ionride: openIonRide, splash: openSplash, icecream: openIceCream, mural: openMural, fish: openFishing, bike: openBike, marlowe: openMarlowe, bulletin: openBulletin, shopcat: openShopCat, snowcone: openSnowCone, sled: openSled, holidayMarket: openHolidayMarket, dogpark: openDogPark, books: openBookstore, laurier: openLaurier, kci: openKci, rebel: openRebel, secondcup: openSecondCup, madras: openMadras, crown: openCrown, rosies: openRosies, plutus: openPlutus, longhaul: openLongHaul, loloan: openLoloan, leeandme: openLeeAndMe, communityGarden: openCommunityGarden, cityhall: openCityHall, timhortons: openTimHortons, starbucks: openStarbucks, kioskGuide: openKioskGuide, princessTwin: () => enterInterior("princessTwin"), library: openLibrary, ethels: openEthels, macgregor: openMacGregor, logschool: openLogSchool, roost: openRoost, jazzroom: openJazzRoom, midnightrun: openMidnightRun, oldfirehall: openOldFirehall, abeerb: openAbeErb, mortys: openMortys, carnegie: openCarnegie, wordsworth: openWordsWorth, carryon: openCarryOn, poppy: openPoppy, caesar1858: openCaesar1858, bell: openBell, triad: openTriad, laureltrail: openLaurelTrail, kingnorth: () => { kingNorthAt = null; enterInterior("kingNorth", 190); }, wheel: openWheel, hunt: openHunt, duckrock: openDuckRock, fortune: openFortune, uptownquiz: openQuiz }); /* round 156: the quiz board */
    const open = table[spot.game] || (() => {});
    open();
    if (spot.id && SPOT_ID_SET.has(spot.id)) stampPassport(spot);
  }

  /* ---------------- round 136: the Wheel of Uptown — one free spin a day at the market ---------------- */
  const WHEEL_SEGS = [
    { emoji: "🪙", color: "#e8b04a", prize: "coins2" },
    { emoji: "🥮", color: "#d96c4f", prize: "bun" },
    { emoji: "💰", color: "#7fae6e", prize: "coins5" },
    { emoji: "🎡", color: "#b56ec9", prize: "jackpot" },
    { emoji: "🌈", color: "#5b9bd5", prize: "almost" },
    { emoji: "⭐", color: "#e07a5f", prize: "coins2" },
  ];
  const WHEEL_WEIGHTS = { coins2: 25, bun: 20, coins5: 16, jackpot: 7, almost: 32 };
  function openWheel() {
    const st = GameAPI.state;
    const d = new Date();
    const today = d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
    const spunToday = st.spinDay === today;
    const segCss = WHEEL_SEGS.map((s, i) => `${s.color} ${i * 60}deg ${(i + 1) * 60}deg`).join(", ");
    const labels = WHEEL_SEGS.map((s, i) =>
      `<span style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(${i * 60 + 30}deg) translateY(-82px);font-size:22px">${s.emoji}</span>`).join("");
    showModal(`<div class="result">
      <div style="position:relative;width:230px;height:230px;margin:6px auto 2px">
        <div style="position:absolute;left:50%;top:-8px;transform:translateX(-50%);z-index:2;font-size:18px">🔻</div>
        <div id="wheel" style="position:absolute;left:5px;top:5px;width:220px;height:220px;border-radius:50%;background:conic-gradient(${segCss});border:5px solid #5b4632">${labels}</div>
        <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:46px;height:46px;border-radius:50%;background:#f6f1e4;border:4px solid #5b4632;display:flex;align-items:center;justify-content:center;font-size:18px;z-index:2">🎡</div>
      </div>
      <h2>Wheel of Uptown</h2>
      <p class="mini-sub">One free spin a day — the market crowd is counting on you. Coins, sticky buns, and one legendary jackpot.${nyeCountdown() !== null ? " New Year's week: the crowd is extra loud — the jackpot segment has been voted 'countdown prize' by acclamation." : ""}</p>
      ${spunToday ? `<p class="tiny">✅ Already spun today — the wheel is resting. Come back tomorrow for the next spin.</p>` : ""}
      <div style="height:8px"></div>
      <button class="big-btn" id="wheel-spin" ${spunToday ? "disabled" : ""}>${spunToday ? "🌙 Back tomorrow" : "🎡 Spin the wheel!"}</button>
      <div style="height:6px"></div>
      <button class="big-btn" id="wheel-close">Back to the market</button>
    </div>`);
    let spinTimer = null;
    modalCleanup = () => { if (spinTimer) clearTimeout(spinTimer); };
    $("#wheel-close").addEventListener("click", closeModal);
    const spinBtn = $("#wheel-spin");
    if (spunToday) return;
    spinBtn.addEventListener("click", () => {
      if (st.spinDay === today) return;
      st.spinDay = today; GameAPI.save();
      spinBtn.disabled = true; spinBtn.textContent = "🎡 Spinning…";
      let r = Math.random() * Object.values(WHEEL_WEIGHTS).reduce((a, b) => a + b, 0);
      let prize = "almost";
      for (const k in WHEEL_WEIGHTS) { r -= WHEEL_WEIGHTS[k]; if (r < 0) { prize = k; break; } }
      const cand = WHEEL_SEGS.map((s, i) => ({ s, i })).filter((o) => o.s.prize === prize);
      const seg = cand[Math.floor(Math.random() * cand.length)];
      const target = 360 * 5 - (seg.i * 60 + 30);
      const wheelEl = $("#wheel");
      wheelEl.style.transition = "transform 2.6s cubic-bezier(0.15, 0.6, 0.1, 1)";
      wheelEl.style.transform = `rotate(${target}deg)`;
      beep(440, 0.05, "square", 0.03); beep(554, 0.05, "square", 0.03, 0.12);
      spinTimer = setTimeout(() => {
        const head = prize === "jackpot" ? "🎡 JACKPOT!" : prize === "coins5" ? "💰 Five!" : prize === "coins2" ? "🪙 Two!" : prize === "bun" ? "🥮 A sticky bun!" : "🌈 Almost!";
        const line = prize === "coins2" ? "Two coins drop into your pocket. The wheel is feeling generous today."
          : prize === "coins5" ? "Five coins! The tomato pyramid applauds."
          : prize === "jackpot" ? "Eight coins and confetti! The market announcer says your name — they don't know it, but they say it."
          : prize === "bun" ? "A sticky bun, warm from the cart. Gift it to a local — they'll lose their heads (gently)."
          : "The wheel lands on 'Almost!' — and the crowd applauds anyway. That's the Uptown way.";
        showModal(`<div class="result"><div class="big-emoji">${head.split(" ")[0]}</div>
          <h2>${head}</h2>
          <p>${line}</p>
          <div style="height:8px"></div>
          <button class="big-btn" id="rok">One more spin tomorrow!</button></div>`);
        $("#rok").addEventListener("click", closeModal);
        if (prize === "coins2") addCoins(2);
        else if (prize === "coins5") addCoins(5);
        else if (prize === "jackpot") { addCoins(8); confetti(); sfx.trophy(); }
        else if (prize === "bun") { st.buns++; GameAPI.save(); toast("🥮 A sticky bun for your gift box — locals feel very strongly about these."); }
        else toast("🌈 'Almost' pays in applause. The loudest prize on the wheel.");
      }, 2700);
    });
  }

  /* ---------------- round 141: The Lucky Three — wheel, duck and fortune in one day ---------------- */
  function luckyWatch() {
    const st = GameAPI.state;
    const d = new Date();
    const today = d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
    if (st.luckyDay === today) return;
    const spun = st.spinDay === today;
    const ducked = typeof st.duckDay === "string" && st.duckDay.startsWith(today + "|");
    const read = st.fortuneDay === today;
    if (!(spun && ducked && read)) return;
    st.luckyDay = today; GameAPI.save();
    addCoins(3);
    toast("🍀 The Lucky Three! The wheel, the duck and Madame Maple all agree on one thing: today is your day. The whole street feels a little luckier now. +3 🪙");
    beep(523, 0.07, "sine"); beep(659, 0.09, "sine", 0.05, 0.1); beep(784, 0.12, "sine", 0.1, 0.13);
  }

  /* ---------------- round 140: Madame Maple's Uptown fortune — one reading a day, near the café ---------------- */
  const FORTUNES = [
    "🔮 “A sticky bun arrives at your table by Thursday. Guard it generously.”",
    "🔮 “The ION you're waiting for is the one that arrives on time. Trust the schedule.”",
    "🔮 “You will find a quarter you've been carrying for years — and spend it on the best decision of the day.”",
    "🔮 “A stranger on King Street will compliment your shoes. Answer honestly.”",
    "🔮 “The gazebo echo carries your laugh further than you think. Use it kindly.”",
    "🔮 “You will win a small prize today. The wheel, the duck, or a friend — all three are the same thing.”",
    "🔮 “An old song finds you on a quiet street. Hum along. That's the whole fortune.”",
    "🔮 “You will take the scenic route. It is not a detour. It is the route.”",
    "🔮 “Someone at the market remembers your order. Uptown is smaller than it looks.”",
    "🔮 “The lake will be calm when you need it. The ducks will be chaotic anyway.”",
    "🔮 “You will find a book you were meant to read. The backlist shelves know.”",
    "🔮 “A porch light on Albert St is on for you. It always is.”",
  ];
  function openFortune() {
    const st = GameAPI.state;
    const d = new Date();
    const today = d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
    const read = st.fortuneDay === today;
    const fortune = FORTUNES[Math.floor(Date.now() / 86400000) % FORTUNES.length];
    /* round 165: the cosmos reads the real calendar too — Winterloo joins the fortune in January */
    const wloo = winterlooCountdown();
    const wlooNote = wloo === null ? "" : wloo === 0
      ? ` <b>🎪 And one more: TODAY is Winterloo 2027 — the whole uptown is holding its breath for you.</b>`
      : ` <b>🎪 And one more: Winterloo 2027 is ${wloo} day${wloo === 1 ? "" : "s"} away — the cosmos has already booked you a Saturday on January 23.</b>`;
    /* round 166: and the NYE window gets its own addendum (the two never overlap) */
    const nyed = nyeCountdown();
    const nyeNote = nyed === null ? "" : nyed === 0
      ? ` <b>🎆 And one more: TODAY is New Year's Eve — the rink lights up at 6, Crown Bar at 9, and the cosmos is taking requests.</b>`
      : ` <b>🎆 And one more: New Year's Eve is in ${nyed} day${nyed === 1 ? "" : "s"} — the cosmos has already reserved you a spot by the rink.</b>`;
    if (read) {
      showModal(`<div class="result"><div class="big-emoji">🔮</div>
        <h2>Madame Maple's Uptown Fortune</h2>
        <p>${fortune}${wlooNote}${nyeNote}</p>
        <p class="tiny">Madame Maple has already read today's fortune — it doesn't change, but the smiling does.</p>
        <div style="height:8px"></div>
        <button class="big-btn" id="rok">Back to King St</button></div>`);
      $("#rok").addEventListener("click", closeModal);
      return;
    }
    showModal(`<div class="result"><div class="big-emoji">🔮🍁</div>
      <h2>Madame Maple's Uptown Fortune</h2>
      <p class="mini-sub">A folding table, a velvet scarf, and a crystal ball the size of a softball. Madame Maple has been reading the streets since the ION was still a dream — free readings, one per day, no refunds from the cosmos.</p>
      <p class="tiny">“Sit,” says the chair you are not sitting in. “The day is already written. Let us read it together.”</p>
      <div style="height:8px"></div>
      <button class="big-btn" id="ft-read">🔮 Read today's fortune</button></div>`);
    $("#ft-read").addEventListener("click", () => {
      st.fortuneDay = today; GameAPI.save();
      addCoins(1);
      showModal(`<div class="result"><div class="big-emoji">🔮✨</div>
        <h2>The day is read</h2>
        <p>${fortune}${wlooNote}${nyeNote}</p>
        <p class="tiny">Madame Maple nods slowly. “Accurate,” says the cosmos, +1 🪙 for the reading. Come back tomorrow — the streets change their minds.</p>
        <div style="height:8px"></div>
        <button class="big-btn" id="rok">Back to King St</button></div>`);
      $("#rok").addEventListener("click", closeModal);
      beep(587, 0.07, "sine"); beep(880, 0.1, "sine", 0.05, 0.1);
    });
  }

  /* ---------------- round 156: the Uptown Quiz Board — three questions a day ---------------- */
  /* every fact here is already established elsewhere in the game */
  const QUIZ_POOL = [
    { q: "The Carnegie Library on Albert St was built in…", a: ["1905", "1885", "1925"], ok: 0, fact: "Built 1905 — Moogk stained glass inside, Habitat for Humanity Canada's head office since 1990." },
    { q: "The Abraham Erb Grist Mill dates from…", a: ["1796", "1816", "1836"], ok: 1, fact: "Est. 1816 — the replica at the mill creek turns the same water in 1997." },
    { q: "Morty's Pub has been serving Waterloo's best wings since…", a: ["1981", "1994", "2000"], ok: 0, fact: "Morty Taylor opened in 1981; the pub moved to 272 King St N on July 27, 2000." },
    { q: "Four All ice cream is made with milk from…", a: ["Holstein cows", "Jersey cows", "Guernsey cows"], ok: 2, fact: "Guernsey milk — its protein is typically better tolerated by folks with milk sensitivities." },
    { q: "The Huether Hotel was built in…", a: ["1855", "1842", "1880"], ok: 0, fact: "Built 1855 with additions in 1870 and 1880 — on the site of Waterloo's first brewery." },
    { q: "Waterloo's first brewery — the Lion Brewery — was founded in…", a: ["1826", "1842", "1856"], ok: 1, fact: "Brewer Wilhelm Rebscher bought the land in 1842; Café 1842 is named for it." },
    { q: "The 1820 Log Schoolhouse in Waterloo Park dates from…", a: ["the 1820s", "the 1850s", "the 1790s"], ok: 0, fact: "Older than King Street itself — the name is on the door." },
    { q: "Winterloo 2027 lands on…", a: ["January 10", "January 23", "February 1"], ok: 1, fact: "Saturday, January 23, 2027 — uptown-wide." },
    { q: "The New Year's Eve rink celebration runs…", a: ["6–9 p.m.", "noon–4 p.m.", "8–11 p.m."], ok: 0, fact: "December 31, 6–9 p.m. at the Waterloo Public Square rink — then the countdown moves to Crown Bar at 9." },
    { q: "The DJ at the Public Square NYE countdown is…", a: ["DJ Whiteout", "King Kadeem", "DJ T-Smoove"], ok: 1, fact: "King Kadeem on the ice; Whiteout & T-Smoove hold down Crown Bar & Social." },
    { q: "The stained glass inside the Carnegie is by…", a: ["The Moogk family", "The Gelley studio", "The Dunn workshop"], ok: 0, fact: "Moogk stained glass — it still holds the light over Albert St." },
    { q: "Since 1990, the Carnegie has been head office for…", a: ["Habitat for Humanity Canada", "The Salvation Army", "Special Olympics"], ok: 0, fact: "Habitat for Humanity Canada — the library story and the charity story share one address." },
    /* round 157: four more from the repo's established facts */
    { q: "Skate rentals for Skate Night come from…", a: ["McPhail's Cycle and Sport, 95 King St N", "Willis Wheels on King St", "The Public Square rink shack"], ok: 0, fact: "McPhail's Cycle and Sport at 95 King St N rents the skates for the free rink's Wednesday nights." },
    { q: "The live-jazz room inside the Huether Hotel is called…", a: ["The Blue Note", "The Jazz Room", "King Street Sessions"], ok: 1, fact: "The Jazz Room — follow the sound of the grand piano past Café 1842." },
    { q: "At the Waterloo Public Library you can borrow up to… items at a time", a: ["50", "100", "150"], ok: 2, fact: "150 items — books to ice skates — and fines are gone for good." },
    { q: "Second Cup on King St N made history in April 2026 as…", a: ["the chain's first Uptown Waterloo location", "Canada's smallest branch", "the chain's first drive-thru"], ok: 0, fact: "The chain's first Uptown Waterloo location, run by local franchisees Anil & Minal Pablani." },
    /* round 161: four more from the repo's established facts */
    { q: "The Princess Twin has been screening movies since…", a: ["January 1995", "January 2005", "January 2012"], ok: 1, fact: "Screening since January 2005 — converted from the Alan Rigby House of Furniture at 46 King St N." },
    { q: "The Original Princess cinema above the old brewery seats…", a: ["177", "250", "96"], ok: 0, fact: "177 seats at 6 Princess St W, est. 1985 — behind the Huether Hotel." },
    { q: "Abraham Erb settled in what would become Waterloo in…", a: ["1786", "1806", "1816"], ok: 1, fact: "Erb settled in 1806; his 1816 mill drew farmers from miles around." },
    { q: "The DAWB opened in 1970 under a different name — the…", a: ["Central Teaching Building", "Faculty Club", "Normal School Annex"], ok: 0, fact: "The Central Teaching Building — five floors, Hawk Shop in the concourse, quiet study rooms 3 to 5." },
    /* round 170: four more from the repo's established facts */
    { q: "Starbucks on King St waits at…", a: ["95 King St S, by Willis Way", "109 King St N", "14 King St N"], ok: 0, fact: "Starbucks at 95 King St S where King meets Willis Way — Tim Hortons answers the call at 109 King St N." },
    { q: "The bus that hums up to the King St bus stop is…", a: ["the No. 20", "the No. 16", "the No. 30"], ok: 0, fact: "The No. 20 — the timetable reads like poetry, and the driver gives a friendly two-beep hello." },
    { q: "Dr. Sperling keeps office hours in…", a: ["Laurier's Science Building", "the Carnegie Library", "the Huether Hotel"], ok: 0, fact: "The Science Building at 75 University Ave W — the glass atrium, and somewhere upstairs a kettle is always on." },
    { q: "The backyard at 85 Albert St opens onto…", a: ["Waterloo Park", "the Public Square", "Silver Lake"], ok: 0, fact: "Waterloo Park — and the kidney-shaped pool is right where the grass ends." },
    /* round 178: four more from the repo's established facts */
    { q: "Daldongnae Korean BBQ fires up its grills at…", a: ["51 King St N", "85 King St N", "35 King St N"], ok: 0, fact: "51 King St N — where the corn cheese bubbles and the table grill does the cooking. The Roost answers at 85, the bagels at 35." },
    { q: "The sign over Loloan Lobby Bar says 'Ingat' — it means…", a: ["Take care", "Come back soon", "One more round"], ok: 0, fact: "Ingat — take care. The kitchen translates it as: stay another hour." },
    { q: "A trim at The Long Haul Barber Co. happens at…", a: ["26 Regina St N", "10 Regina St N", "32 King St N"], ok: 0, fact: "26 Regina St N — near the King & Regina corner, where the community board keeps its latest story." },
    { q: "The Silver Lake plaque calls Waterloo Park…", a: ["the jewel of the city", "the crown of King Street", "the mill's backyard"], ok: 0, fact: "The jewel of the city — boardwalk, accessible playground, and a splash pad in summer." },
    /* round 189: four more from the repo's established facts */
    { q: "Madras Social keeps its doors at…", a: ["51 King St N", "8 Erb St W, just off King", "85 King St N"], ok: 1, fact: "8 Erb St W — just off King, where the cardamom and cumin drift north up the street." },
    { q: "Words Worth Books is at…", a: ["96 King St S", "96 King St N", "26 Regina St N"], ok: 0, fact: "96 King St S — and the bench outside always has a book left open to the best page." },
    { q: "The old Button Factory's arts wall shows…", a: ["stamped brass buttons", "a button quilt", "giant painted buttons"], ok: 2, fact: "Giant painted buttons where real ones used to be stamped — Uptown keeps making things, just prettier ones now." },
    { q: "Inside the DAWB, the Hawk Shop lives in the…", a: ["concourse", "atrium", "third floor"], ok: 0, fact: "The concourse — with quiet study rooms waiting on floors 3 to 5." },
    /* round 191: four more from the repo's established facts */
    { q: "Carry-On Comics & Books keeps its pull-list at…", a: ["32 King St N", "51 King St N", "96 King St S"], ok: 0, fact: "32 King St N — heroes and paperbacks in the quiet pocket west of the King & Regina corner." },
    { q: "Seven Shores keeps its window seats at…", a: ["26 Regina St N", "10 Regina St N", "32 King St N"], ok: 1, fact: "10 Regina St N — the window seats are booked, but the community board always has one more story." },
    { q: "Marlowe's favourite hour by the Public Square fountain is…", a: ["high noon", "the lights at nine", "closing time"], ok: 1, fact: "Stay until nine — the fountain lights are the fountain-side neighbour's favourite hour." },
    { q: "Overnight, the Community Bulletin Board…", a: ["re-pins itself with fresh stories", "folds up and goes home", "loses a pin forever"], ok: 0, fact: "It re-pins itself — the town's stories rotate, and nobody has ever seen it sweep." },
    /* round 193: four more from the repo's established facts */
    { q: "The Winter Market on Willis Way wraps gifts for…", a: ["members only", "anyone who visits", "kids under 12"], ok: 1, fact: "Anyone who visits — the neighbour vouches for you personally." },
    { q: "At the ION platform in the rain, four strangers form…", a: ["an umbrella club", "a busker circle", "a percussion ensemble"], ok: 0, fact: "One awning, excellent chat — and the train arrives right on schedule." },
    { q: "Madame Maple's fortune for today…", a: ["doesn't change once read", "changes every visit", "changes at midnight"], ok: 0, fact: "It doesn't change — but the smiling does." },
    { q: "On fashion row, Lost Vessel's vintage & vinyl sits at…", a: ["34 King St N", "2 King St S", "13 King St N"], ok: 2, fact: "13 King St N — Kindred Spirit answers at 34, Luster & Oak's rails at 2 King St S, and Unique Boutique has been on Young St E since 2000." },
    /* round 201: four more from the repo's established facts */
    { q: "Four All Ice Cream's doors open at…", a: ["96 King St S", "75 King St. S, Unit 56", "51 King St N"], ok: 1, fact: "75 King St. S, Unit 56 — Willis Way entrance, and the flavour wall decides tomorrow." },
    { q: "At Long Haul, espresso with any service is…", a: ["complimentary", "two dollars", "only on Fridays"], ok: 0, fact: "Complimentary with any service — soft drinks too. That's the house rule." },
    { q: "The 2007 DAWB renovation removed the…", a: ["old mail slots", "chalkboard wall", "one-way escalator"], ok: 2, fact: "The one-way escalator — now the regulars wait for the elevator, and the quiet floors keep their silence." },
    { q: "Frank has been behind the Long Haul chair for…", a: ["twenty years", "five years", "forty years"], ok: 0, fact: "Twenty years behind the chair — from Vogue editorials to the chair at 26 Regina St N." },
    /* round 205: quiz pool 44 → 48 */
    { q: "Tim Hortons on King St answers from…", a: ["109 King St N", "109 King St S", "78 King St N"], ok: 0, fact: "109 King St N — and Starbucks answers the other call at 95 King St S, by Willis Way." },
    { q: "The KCI teams are called…", a: ["the Pirates", "the Raiders", "the Redcoats"], ok: 1, fact: "The Raiders — mascot Rodney Raider the pirate, colours red, yellow & black, and the whole school calls itself ONE KCI." },
    { q: "The French Immersion art course (AVI1OF) at KCI is taught by…", a: ["Ms. Marchetti", "Ms. Kowalski", "Stella Andonoff"], ok: 2, fact: "Stella Andonoff — Visual Arts and the French Immersion art course, in the room by the stairwell." },
    { q: "Ethel's Lounge keeps its doors at…", a: ["114 King St N", "142 King St N", "98 King St N"], ok: 0, fact: "114 King St N — uptown's living-room lounge, a short walk north of the Public Square." },
    /* round 209: quiz pool 48 → 52 */
    { q: "The Waterloo Public Library answers from…", a: ["35 Albert St", "40 Albert St", "25 Albert St"], ok: 0, fact: "35 Albert St — the Carnegie's own address is 40; uptown keeps its two great libraries one streetcar hop apart." },
    { q: "Rebel Rebel Vinyl & Vintage digs into…", a: ["78 King St N", "88 King St N", "68 King St N"], ok: 0, fact: "78 King St N — records and vintage, with a listening station that never quite stops spinning." },
    { q: "The Roost answers the call at…", a: ["85 King St N", "75 King St N", "95 King St N"], ok: 0, fact: "85 King St N — Daldongnae fires up the grills at 51, and the bagels wait at 35." },
    { q: "The Huether Hotel keeps its bell at…", a: ["59 King St N", "69 King St N", "49 King St N"], ok: 0, fact: "59 King St N — built 1855 on the site of Waterloo's first brewery, and the Jazz Room plays inside." },
    /* round 217: quiz pool 52 → 56 */
    { q: "Madras Social opened its doors on…", a: ["September 20, 2026", "January 17, 2026", "April 2, 2026"], ok: 0, fact: "September 20, 2026 at 8 Erb St W — just off King, where the cardamom and cumin drift north up the street." },
    { q: "Rosie's Burgers opened on King Street South on…", a: ["January 17, 2026", "September 4, 2025", "December 2025"], ok: 0, fact: "January 17, 2026 — smash burgers at 15 King St S, Unit 5, and the smash has been pressing happy since." },
    { q: "Before it was The Crown, 56 King St N was…", a: ["The Drink Uptown", "The Silver Lake", "Café 1842"], ok: 0, fact: "The Drink Uptown — for years, until September 4, 2025, when over 2,500 students packed the grand-opening weekend for The Crown." },
    { q: "The Marsland building, home of Loloan Lobby Bar, started life as…", a: ["a bowling alley", "a brewery", "a train station"], ok: 0, fact: "A seven-storey former bowling alley beside the MacGregor Albert heritage district — now home to Suite 509 and its Bali-inspired lobby bar." },
    /* round 223: quiz pool 56 → 60 */
    { q: "The Original Princess cinema screens at…", a: ["6 Princess St W", "16 Princess St W", "46 Princess St W"], ok: 0, fact: "6 Princess St W — est. 1985 with 177 seats, behind the Huether Hotel. The Twin answers at 46 King St N." },
    { q: "Gold Crown Brewery pours at…", a: ["71 King St N", "61 King St N", "81 King St N"], ok: 0, fact: "71 King St N — between the Huether's bell at 59 and the Roost at 85, on the north end's long list." },
    { q: "Pur & Simple holds which corner?", a: ["King & Erb", "King & Regina", "King & Willis Way"], ok: 0, fact: "King & Erb — the corner kitchen in the middle of the map, between downtown's pull and uptown's stroll." },
    { q: "Empress of India spices at…", a: ["34 King St S", "24 King St S", "44 King St S"], ok: 0, fact: "34 King St S — on King Street South's hungry row, near McCabe's Irish Pub at 44." },
    /* round 229: quiz pool 60 → 64 */
    { q: "Poppy's Bagel & Bakery bakes at…", a: ["35 King St N", "25 King St N", "45 King St N"], ok: 0, fact: "35 King St N — early risers welcome: the ovens are on before the buses are." },
    { q: "Ethel's trivia night runs on…", a: ["Sundays, 7–9 pm", "Wednesdays, 7–10 pm", "Fridays, 9–11 pm"], ok: 0, fact: "Sundays 7–9 pm, hosted by Randy — pulled pork at 5, trivia at 7, and one table argues about the capital of Ontario until closing." },
    { q: "The MacGregor school bell lets out at…", a: ["2:50 pm", "3:30 pm", "2:15 pm"], ok: 0, fact: "2:50 pm — doors open 8:30, break at 10:30, lunch at 1:10, and Erb's old farmland out the window the whole time." },
    { q: "Oyster Sunday at Loloan pairs a dozen oysters with…", a: ["a bottle of prosecco", "a carafe of red wine", "a pot of tea"], ok: 0, fact: "Prosecco — $75 with the nam jims and toppings. 'Because Sundays are better with oysters and bubbly.'" },
    /* round 241: quiz pool 64 → 68 */
    { q: "Triad by the Uptown Parkade was cast in…", a: ["1981", "1991", "2001"], ok: 0, fact: "1981 — lost-wax bronze by ceramic sculptor Ann Roberts, the City of Waterloo's first public art commission." },
    { q: "TRIO on King St N is the next evolution of…", a: ["the King Street Trio", "the Waterloo Trio", "the Erb Street Trio"], ok: 0, fact: "The King Street Trio's next evolution — one of uptown's 2026 newcomers, right on King St N." },
    { q: "Uptown Purrk Cat Café pours at…", a: ["41 Princess St E", "31 Princess St E", "51 Princess St E"], ok: 0, fact: "41 Princess St E — where the cat café counts whiskers and the coffee counts double." },
    { q: "Harmony Jewelry glitters at…", a: ["42 King St S", "32 King St S", "52 King St S"], ok: 0, fact: "42 King St S — between Empress of India at 34 and McCabe's Irish Pub at 44, on King Street South's hungry row." },
    /* round 249: quiz pool 68 → 72 */
    { q: "Snow Day Bingsu melts on King St N at…", a: ["57 King St N", "47 King St N", "67 King St N"], ok: 0, fact: "57 King St N — the North End's bingsu stop, between Gold Crown Brewery at 71 and Grillies at 50." },
    { q: "Grillies at 50 King St N never closes — it's open…", a: ["24/7", "till midnight", "weekends only"], ok: 0, fact: "Around the clock at 50 King St N — uptown's always-on grill, right between Snow Day Bingsu at 57 and Hop House at 49." },
    { q: "Luster & Oak at 2 King St S is a shop for…", a: ["vintage & consignment", "bikes & skates", "records & comics"], ok: 0, fact: "Vintage & consignment at 2 King St S — on King Street South's doorstep, where last season's treasures get their second act." },
    { q: "Words Worth Books has been reading to King St S since…", a: ["1984", "1974", "1994"], ok: 0, fact: "Since 1984 at 96 King St S — the shelves outlasted two decades of coffee shops opening and closing up the street." },
    /* round 260: quiz pool 72 → 76 */
    { q: "Carry-On Comics & Books at 32 King St N has been trading since…", a: ["1980", "1970", "1990"], ok: 0, fact: "Since 1980 — the North End's comics and books shop, block-mates with Poppy's Bagel and the Old Firehall at 35." },
    { q: "The Old Post Office at 35 King St N dates from…", a: ["1913", "1893", "1933"], ok: 0, fact: "1913 — it shares the number 35 block with Poppy's Bagel and the Old Firehall, and keeps its century quietly." },
    { q: "Beertown, Piper Arms and Nougat Bakery all call ___ home", a: ["75 King St S", "25 King St S", "175 King St S"], ok: 0, fact: "75 King St S — three uptown favourites at one address, next to Lee & Me Boutique (entrance via Willis Way)." },
    { q: "The pub holding down 100 King St S is…", a: ["the Duke of Wellington", "The Drink", "McCabe's"], ok: 0, fact: "The Duke of Wellington at 100 King St S — between Words Worth Books at 96 and Pilot Coffee at 114." },
    /* round 267: quiz pool 76 → 80 */
    { q: "Stacked Burger & Chicken and Jersey Mike's joined uptown in 2026 on…", a: ["King St N", "King St S", "Regina St N"], ok: 0, fact: "Two of uptown's 2026 newcomers, both on King St N — the North End's burger dose, doubled." },
    { q: "Fire Wheels BBQ is listed among uptown's…", a: ["2026 newcomers", "1975 drive-ins", "summer food-truck roster"], ok: 0, fact: "The 2026 newcomers list — alongside Madras Social, TRIO and Crown Bar & Social at 56 King St N." },
    { q: "Denise Boutique hangs its shingle in…", a: ["the Bauer Lofts", "the Huether Hotel", "the Old Post Office"], ok: 0, fact: "The Bauer Lofts — uptown's boutique row stretches from Kindred Spirit at 34 King St N down to Lee & Me at 75 King St S." },
    { q: "Rosie's Burgers opened its Unit 5 doors on…", a: ["January 17, 2026", "December 25, 2025", "March 1, 2026"], ok: 0, fact: "January 17, 2026, at 15 King St S — smash burgers on King Street South's hungry row, next to Abe Erb and Famoso." },
    /* round 282: quiz pool 80 → 84 */
    { q: "Old Goat Books sets up its shelves at…", a: ["8 William St E", "8 King St N", "8 Albert St"], ok: 0, fact: "8 William St E — uptown's bookshop keeps a side-street address and a King St N heartbeat (Tim Hortons answers at 109)." },
    { q: "The North End ramen run includes Ajisen Ramen at…", a: ["15 King St N", "25 King St N", "35 King St N"], ok: 0, fact: "15 King St N — between Champa at 21 and Katsuya at 23, on the North End's hungry stretch." },
    { q: "Gold Crown Brewery pours at…", a: ["71 King St N", "17 King St N", "171 King St N"], ok: 0, fact: "71 King St N — right up the street from Crown Bar & Social at 56 and Snow Day Bingsu at 57." },
    { q: "Cinnaholic and Hanoi Viet are block-mates at…", a: ["130 King St S", "30 King St S", "230 King St S"], ok: 0, fact: "130 King St S — cinnamon rolls and Vietnamese cooking, sharing a number on King Street South's far end." },
    /* round 293: quiz pool 84 → 88 */
    { q: "Lost Vessel at 13 King St N deals in vintage &…", a: ["vinyl", "espresso", "sneakers"], ok: 0, fact: "Vintage & vinyl — one of the fashion-row originals Willis Way Wears tips its hat to, next to Kindred Spirit at 34 King St N." },
    { q: "Unique Boutique has dressed Young St E since…", a: ["2000", "1990", "2010"], ok: 0, fact: "Since 2000 — the boutique the uptown fashion row acknowledges on its way to the collection rails." },
    { q: "Fuwa Fuwa whips its soft serve at…", a: ["80 King St S", "8 King St S", "18 King St S"], ok: 0, fact: "80 King St S — between Lee & Me Boutique at 75 and The Bingsu at 92 on the South end's dessert crawl." },
    { q: "Pilot Coffee keeps its kettles at…", a: ["114 King St S", "14 King St S", "414 King St S"], ok: 0, fact: "114 King St S — just up the street from the Duke of Wellington at 100, on the long quiet stretch of King Street South." },
    /* round 300: quiz pool 88 → 92 */
    { q: "Madras Social opened its doors on…", a: ["September 20, 2026", "June 1, 2026", "December 20, 2025"], ok: 0, fact: "September 20, 2026, at 8 Erb St W — a South Indian kitchen & bar just off King, home of the live dosa counter." },
    { q: "Madras Social's kitchen takes its rest day on…", a: ["Mondays", "Tuesdays", "Sundays"], ok: 0, fact: "Closed Mondays — Tue–Sun it runs lunch 11–3 and dinner 5–10, with Friday & Saturday going till midnight." },
    { q: "Second Cup's first Uptown Waterloo location opened on…", a: ["April 2, 2026", "April 2, 2020", "January 2, 2026"], ok: 0, fact: "April 2, 2026, at 255 King St N — owned & operated by local franchisees Anil & Minal Pablani; Second Cup itself has been brewing since 1975." },
    { q: "Old Firehall Dessert Café has fed the uptown sweet tooth since…", a: ["December 2025", "December 2020", "June 2025"], ok: 0, fact: "Since December 2025, at 35 King St N beside the 1913 clock tower — gelato, cookie sandwiches and shakes built on Kawartha's." },
    /* round 333: quiz pool 92 → 96 */
    { q: "Crown Bar & Social at 56 King St N was formerly…", a: ["The Drink Uptown", "The Harvest Grill", "The King Street Tap"], ok: 0, fact: "The Drink Uptown — reopened as the Crown on September 4, 2025, with over 2,500 students packing the grand-opening weekend." },
    { q: "The Big One at 1858 Caesar Bar arrives…", a: ["in a souvenir mug, with Thunderstruck blasting", "on a silver trolley", "inside a jack-in-the-box"], ok: 0, fact: "Snow crab legs, lobster tail, wings, a giant pretzel and meat skewers — $120, 45 minutes to assemble, sparkler lit as the lights dim." },
    { q: "The Waterloo Bell — 'Bell for Kepler' — was installed in…", a: ["May 2009", "May 1999", "May 2019"], ok: 0, fact: "May 2009 at King & Willis Way — 10 feet of corten steel by Royden Rabinowitch O.C., marinating at IQC before its permanent home." },
    { q: "The Princess Twin has been Uptown's picture house since…", a: ["January 2005", "January 1995", "January 2015"], ok: 0, fact: "January 2005 — converted from the Alan Rigby House of Furniture at 46 King St N, freshly renovated October 2, 2026." },
    /* round 342: quiz pool 96 → 100 */
    { q: "Second Cup's first Uptown Waterloo location answers from…", a: ["255 King St N", "155 King St N", "355 King St N"], ok: 0, fact: "255 King St N — run by local franchisees Anil & Minal Pablani since April 2, 2026, and the pastry case does the talking." },
    { q: "On Fridays & Saturdays, Madras Social's kitchen runs till…", a: ["midnight", "11 pm", "1 am"], ok: 0, fact: "Till midnight Fri & Sat — Tue–Sun it serves lunch 11–3 and dinner 5–10, and rests on Mondays." },
    { q: "The Jazz Room sets run…", a: ["two one-hour sets with a half-hour intermission", "one two-hour set", "four thirty-minute sets"], ok: 0, fact: "Two one-hour sets with a half-hour intermission — doors at 6:30, with the Grand River Jazz Society in town." },
    { q: "At Four All Ice Cream, 'Fill Your Box' means…", a: ["four or more scoops, up to eight", "three scoops, up to six", "any size, one flavour"], ok: 0, fact: "Four or more, up to eight — the Fill Your Box debate is officially at peak intensity in New Year's week." },
  ];
  function openQuiz() {
    const st = GameAPI.state;
    const d = new Date();
    const today = d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
    const seed = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86400000); /* day of the year */
    const rec = typeof st.quizDay === "string" && st.quizDay.startsWith(today + "|") ? +st.quizDay.split("|")[1] : null;
    if (rec !== null) {
      showModal(`<div class="result"><div class="big-emoji">❓📌</div>
        <h2>The Uptown Quiz Board</h2>
        <p class="mini-sub">Today's board is chalked up: you scored <b>${rec}/3</b>. The chalk gets wiped every midnight — come back tomorrow for three new questions about the town you live in.</p>
        <button class="big-btn" id="rok">See you tomorrow</button></div>`);
      $("#rok").addEventListener("click", closeModal);
      return;
    }
    const qs = [0, 1, 2].map((i) => QUIZ_POOL[(seed * 5 + i * 3) % QUIZ_POOL.length]);
    let qi = 0, score = 0;
    const showQ = () => {
      const q = qs[qi];
      const rot = (seed + qi) % 3; /* the right answer moves every day, and every question */
      const order = [0, 1, 2].map((p) => (p + rot) % 3);
      const okPos = order.indexOf(q.ok);
      showModal(`<div class="result"><div class="big-emoji">❓</div>
        <h2>Uptown Quiz — question ${qi + 1} of 3</h2>
        <p class="mini-sub"><b>${q.q}</b></p>
        ${order.map((orig, p) => `<button class="big-btn quiz-a" data-i="${p}">${q.a[orig]}</button><div style="height:6px"></div>`).join("")}
        <p class="tiny">+1 🪙 a right answer — and every answer comes with the story behind it.</p></div>`);
      document.querySelectorAll(".quiz-a").forEach((b) => b.addEventListener("click", () => {
        const right = +b.dataset.i === okPos;
        if (right) score++;
        qi++;
        if (qi < 3) {
          showModal(`<div class="result"><div class="big-emoji">${right ? "✅" : "❌"}</div>
            <h2>${right ? "Right you are!" : "Not quite —"}</h2>
            <p>${q.fact}</p>
            <button class="big-btn" id="quiz-next">Question ${qi + 1} of 3 →</button></div>`);
          $("#quiz-next").addEventListener("click", showQ);
        } else {
          st.quizDay = today + "|" + score;
          if (score > 0) addCoins(score);
          GameAPI.save();
          showModal(`<div class="result"><div class="big-emoji">📌❓</div>
            <h2>Board's chalked: ${score}/3</h2>
            <p>${score === 3 ? "Three for three — you know this town like a local who reads every plaque." : score === 0 ? "Zero for three — but every answer above is a reason to walk King Street again." : "Solid work — Uptown knowledge, one plaque at a time."}</p>
            <p class="mini-sub">The chalk gets wiped at midnight. Three new questions tomorrow.</p>
            <button class="big-btn" id="rok">Back to the street</button></div>`);
          $("#rok").addEventListener("click", closeModal);
        }
      }));
    };
    showModal(`<div class="result"><div class="big-emoji">❓📌</div>
      <h2>The Uptown Quiz Board</h2>
      <p class="mini-sub">Three questions a day about the town you're standing in — every fact is real, and every answer tells the story behind it. One board a day; the chalk gets wiped at midnight.</p>
      <button class="big-btn" id="quiz-go">Chalk me up →</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just browsing</button></div>`);
    $("#quiz-go").addEventListener("click", showQ);
    $("#rok").addEventListener("click", closeModal);
  }

  /* ---------------- round 139: rock-paper-scissors with the Silver Lake duck ---------------- */
  const DUCK_THROWS = [
    { id: "rock", duck: "✊ The duck throws rock — and looks very proud of itself." },
    { id: "paper", duck: "🖐️ The duck spreads its wings — paper, technically. The duck counts wings as fingers." },
    { id: "scissors", duck: "✌️ The duck pinches its bill — scissors! Nobody knows how." },
  ];
  const DUCK_BEATS = { rock: "scissors", paper: "rock", scissors: "paper" };
  function openDuckRock() {
    const st = GameAPI.state;
    const d = new Date();
    const today = d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
    const rec = typeof st.duckDay === "string" && st.duckDay.startsWith(today + "|") ? st.duckDay.split("|")[1] : "";
    const rest = rec === "win" || rec === "loss";
    showModal(`<div class="result"><div class="big-emoji">🦆</div>
      <h2>Rock-Paper-Scissors with the Lake Duck</h2>
      <p class="mini-sub">Silver Lake's most competitive duck has never lost a matchup. Today might be the day that changes — one throw decides it, and draws go to a rematch.${nyeCountdown() !== null ? " New Year's week: the duck has been training — it counts wings as fingers, and it is counting down to midnight too." : ""}</p>
      ${rest
        ? `<p>${rec === "win" ? "🏆 Today's matchup: you win. The duck is preening now, dignity intact." : "🦆 Today's matchup: the duck wins. It did the victorious spin — one full rotation, tail feathers flared."} Come back tomorrow — the lake always has another duck.</p>`
        : `${rec === "draw" ? `<p>🤝 Today's matchup: a draw — and the duck insists on a rematch. The lake respects persistence.</p>` : ""}
      <p id="dr-result" class="tiny">Pick your throw. The duck is stretching a wing.</p>
      <div style="height:8px"></div>
      <button class="big-btn" id="dr-rock">✊ Rock</button>
      <div style="height:6px"></div>
      <button class="big-btn" id="dr-paper">🖐️ Paper</button>
      <div style="height:6px"></div>
      <button class="big-btn" id="dr-scissors">✌️ Scissors</button>`}
      <div style="height:6px"></div>
      <button class="big-btn" id="dr-close">Back to the boardwalk</button>
    </div>`);
    $("#dr-close").addEventListener("click", closeModal);
    if (rest) return;
    ["rock", "paper", "scissors"].forEach((k) => {
      $("#dr-" + k).addEventListener("click", () => {
        const duckPick = DUCK_THROWS[Math.floor(Math.random() * DUCK_THROWS.length)];
        let outcome;
        if (k === duckPick.id) outcome = "draw";
        else if (DUCK_BEATS[k] === duckPick.id) outcome = "win";
        else outcome = "loss";
        st.duckDay = today + "|" + outcome; GameAPI.save();
        const res = $("#dr-result");
        if (outcome === "win") {
          res.textContent = duckPick.duck + " 🎉 You beat the lake duck! It files a formal quack of protest, then offers a flipper-shake. +2 🪙";
          addCoins(2); beep(523, 0.07, "sine"); beep(784, 0.1, "sine", 0.05, 0.1);
          ["rock", "paper", "scissors"].forEach((b) => { $("#dr-" + b).disabled = true; });
        } else if (outcome === "loss") {
          res.textContent = duckPick.duck + " 🦆 The duck wins — the victorious spin, tail feathers flared. The lake applauds in ripples. Rematch tomorrow?";
          beep(196, 0.15, "sine");
          ["rock", "paper", "scissors"].forEach((b) => { $("#dr-" + b).disabled = true; });
        } else {
          res.textContent = duckPick.duck + " 🤝 Dead even. The duck's eyes narrow: rematch. The duck has never lost here. (It hasn't played anyone here.)";
          beep(392, 0.08, "triangle"); beep(392, 0.08, "triangle", 0.06, 0.12);
        }
      });
    });
  }

  /* ---------------- round 137: the Uptown Treasure Hunt — five riddles, one porch ---------------- */
  const HUNT_CLUES = [
    { x: 950, riddle: "“Five clues hide around Uptown. The first waits where the old red-brick library keeps its green lamps and a silence like snowfall.”", found: "🗺️ Clue one, from Carnegie Green (+2 🪙)! The note inside reads: 'Where a corten-steel bell keeps the square's time — and a telescope's namesake — look again.'" },
    { x: 15820, riddle: "'Where a corten-steel bell keeps the square's time — and a telescope's namesake — look again.'", found: "🔔 Clue two, from the Waterloo Bell (+2 🪙)! 'Where the boardwalk creaks and the lake keeps its silver secrets, dig a little deeper.'" },
    { x: 26680, riddle: "'Where the boardwalk creaks and the lake keeps its silver secrets, dig a little deeper.'", found: "🐟 Clue three, from Silver Lake (+2 🪙)! 'Where the water wheel still turns and Waterloo's first industry hums, one more turn remains.'" },
    { x: 27337, riddle: "'Where the water wheel still turns and Waterloo's first industry hums, one more turn remains.'", found: "🌾 Clue four, from the Grist Mill (+2 🪙)! 'Where the trail forks and the valley echoes in three languages, the last clue waits.'" },
    { x: 29130, riddle: "'Where the trail forks and the valley echoes in three languages, the last clue waits.'", found: "🌲 Clue five, from the Laurel Trail (+2 🪙)! The final note reads: 'The treasure was never far from home. Back to the porch at 85 Albert St — dig where the sunflowers nod.'" },
    { x: 1898, riddle: "'The treasure was never far from home. Back to the porch at 85 Albert St — dig where the sunflowers nod.'", found: "" },
  ];
  function huntWatch() {
    const st = GameAPI.state;
    if (typeof st.huntStep !== "number") st.huntStep = 0;
    if (st.huntStep >= HUNT_CLUES.length) return;
    const c = HUNT_CLUES[st.huntStep];
    if (Math.abs(player.x - c.x) > 70) return;
    st.huntStep++; GameAPI.save();
    if (st.huntStep < HUNT_CLUES.length) {
      addCoins(2);
      toast(c.found + " Next: " + HUNT_CLUES[st.huntStep].riddle);
      beep(523, 0.07, "sine"); beep(659, 0.09, "sine", 0.05, 0.1);
    } else {
      if (!st.done.treasureHunt) { st.done.treasureHunt = true; GameAPI.save(); }
      addCoins(15); confetti(); sfx.trophy();
      showModal(`<div class="trophy"><div class="cup">🗺️💛</div>
        <h2>THE UPTOWN TREASURE!</h2>
        <p>Under the sunflowers at the porch of 85 Albert St: a shoebox. Inside — a passport full of stamps, a sticky-bun recipe card, five well-folded riddles, and a note in a familiar hand: <i>"The treasure was always the walk. Come back tomorrow — Uptown hides new things every day."</i></p>
        <p class="payout">+15 🪙 — and the whole street applauds from its porches.</p>
        <button class="big-btn" id="rok">Home sweet treasure!</button></div>`);
      $("#rok").addEventListener("click", closeModal);
    }
  }
  function openHunt() {
    const st = GameAPI.state;
    if (typeof st.huntStep !== "number") st.huntStep = 0;
    const done = st.huntStep >= HUNT_CLUES.length;
    const here = DISTRICTS.find((dd) => player.x >= dd[1] && player.x < dd[2]) || DISTRICTS[DISTRICTS.length - 1];
    showModal(`<div class="result"><div class="big-emoji">🗺️</div>
      <h2>The Uptown Treasure Hunt</h2>
      <p class="mini-sub">A map folded around a note, pinned to a lamppost on King St S. Clues collected: ${Math.min(st.huntStep, HUNT_CLUES.length)}/${HUNT_CLUES.length}.${nyeCountdown() !== null ? " New Year's week: the note has one extra line — 'the treasure is extra sweet this week.'" : ""}</p>
      ${done
        ? `<p>🏡 You've already found the treasure — the porch at 85 Albert St. The map is just a souvenir now. (It smells faintly of sunflowers.)</p>`
        : `<p><b>${HUNT_CLUES[st.huntStep].riddle}</b></p>
           <p class="tiny">You're standing in <b>${here[0]}</b>. The clue is wherever the riddle points — walk there, and it will find you.</p>`}
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Back to the street</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  /* ---------------- round 71: the community bulletin board on Public Square ----------------
     what's on around town, in the town's own words — every line from what the town already says */
  const BULLETIN = [
    "🎷 Summer on the Square: the Uptown Waterloo Jazz Festival and the Busker Carnival — every summer the Square hosts both, and the whole town turns out.",
    "⛸️ When Winterloo arrives, the Square becomes a skating rink — skates, cocoa, and the whole town waving at each other. That's the whole recipe.",
    "🥮 Seven Shores is community-owned and bakes sticky buns in-house every day. They sold out in twenty minutes once. Shocking!",
    "🍅 The Farmers' Market tomato pyramids are 'for admiring,' the vendors say. 'But yes.'",
    "🍗 Morty's tosses its wings in twelve house sauces — Mild through Cajun Wet — and in 2000 the whole community moved the pub some 300 steps up King Street.",
    "🍺 Ethel's: Sunday Night Trivia 7–9 with Randy, pulled pork special from 5, and Turk & The Hobbits play live every Wednesday 7:30–10:30.",
    "🍸 The Roost runs trivia at 8 — teams of 2–6, bar tabs on the line. The 1871 hillside leans in to listen.",
    "🍹 Caesar 1858: Trivia Wednesday at 7 for gift cards — and Wing Wednesday arrives with free glassware.",
    "🚊 The ION connects Uptown Waterloo to the rest of the region — jump aboard and anywhere in Waterloo Region is a ride away.",
    "🌳 Waterloo Park is the jewel of the city: the Silver Lake boardwalk, an accessible playground, and a splash pad that runs all summer.",
  ];
  let bulletinN = 0; /* session only — the board re-pins itself on every read */
  function openBulletin() {
    const st = GameAPI.state;
    /* round 245: in the final week of the year the board pins New Year's Eve notices only —
       every line below is something the town already says elsewhere */
    const nye = nyeCountdown();
    if (nye !== null) {
      const pins = [
        "🎆 New Year's Eve countdown at the Public Square rink: December 31, 6–9 p.m., with DJ King Kadeem on the ice — hot chocolate for the first 100 visitors.",
        "🍸 At 9 p.m. the uptown countdown moves to Crown Bar & Social. Two countdowns, one night.",
        "🚌 GRT runs extended service on New Year's Eve: routes 7, 8, 12, 51, 53, 61, 201, 202, 204, 205, 206 and the 302 ION bus.",
        "⛸️ And when the confetti settles: Winterloo is next — mark Saturday, January 23, 2027.",
      ];
      const head = nye === 0 ? "It's tonight!" : nye === 1 ? "One day to go!" : `${nye} days to go!`;
      bulletinN++;
      showModal(`<div class="result"><div class="big-emoji">🎆</div>
        <h2>The Community Bulletin Board</h2>
        <p class="mini-sub">New Year's Eve week in uptown Waterloo — ${head}</p>
        ${pins.map((p) => `<p style="margin:8px 0;text-align:left">${p}</p>`).join("")}
        <div style="height:10px"></div>
        <button class="big-btn" id="rok">See you on the Square!</button></div>`);
      $("#rok").addEventListener("click", closeModal);
      return;
    }
    /* winter talks about the rink first — the board reads the weather */
    const pool = st.winter ? [BULLETIN[1]].concat(BULLETIN.filter((_, i) => i !== 1)) : BULLETIN;
    const pins = [0, 1, 2].map((k) => pool[(bulletinN * 3 + k) % pool.length]);
    if (st.winter) pins[0] = BULLETIN[1]; /* the rink always takes the top pin in Winterloo */
    bulletinN++;
    showModal(`<div class="result"><div class="big-emoji">📌</div>
      <h2>The Community Bulletin Board</h2>
      <p class="mini-sub">Pinned by the town, for the town. Three fresh pins every read — walk back for more.</p>
      ${pins.map((p) => `<p style="margin:8px 0;text-align:left">${p}</p>`).join("")}
      <div style="height:10px"></div>
      <button class="big-btn" id="rok">See you on the Square!</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  /* ---------------- round 72: the King Street windowsill cat ----------------
     session-only counter — the cat's opinions do not survive a reload */
  let shopCatN = 0;
  function openShopCat() {
    shopCatN++;
    const lines = [
      "🐈 You offer one head pat. The cat permits it, purrs like a small engine, and pretends it was entirely its idea.",
      "🐈 Two pats in. The cat leans into your hand with the confidence of a regular. Somewhere upstairs, a shopkeeper files a noise complaint.",
      "🐈 Third pat — and the cat headbutts your knee: official adoption. You are now staff. Staff get the good windowsill.",
    ];
    const line = shopCatN <= 3 ? lines[shopCatN - 1] : "🐈 The cat has opinions about the pacing of pats. Staff only. It allows exactly one more.";
    toast(line);
    heartBurst(player.x, FEET - 100);
    beep(660, 0.05, "sine"); beep(880, 0.07, "sine", 0.04, 0.06);
  }

  /* ---------------- room decorating: 85 Albert St ---------------- */
  const WALLS = [
    { n: "Sunny Cream", c: "#fff3d6", a: "#ffe1a0", pat: "plain" },
    { n: "Blush Rose", c: "#ffe4ec", a: "#f6bccd", pat: "dots" },
    { n: "Morning Sky", c: "#e3f2fd", a: "#bcd9ea", pat: "dots" },
    { n: "Maple Mint", c: "#e0f5e9", a: "#a9dcbf", pat: "plain" },
    { n: "Lavender", c: "#f0e8fa", a: "#d3b8ee", pat: "dots" },
    { n: "Blue Stripes", c: "#eaf3fb", a: "#c3ddf2", pat: "stripes" },
  ];
  const FLOORS = [
    { n: "Warm Wood", c: "#d9a066", a: "#b07f4f", pat: "wood" },
    { n: "Cool Tile", c: "#d8dce6", a: "#b8bfcc", pat: "tile" },
    { n: "Red Carpet", c: "#c0453a", a: "#a53a31", pat: "plain" },
    { n: "Checkerboard", c: "#f2ead8", a: "#9a94a8", pat: "checker" },
  ];
  const DECO_ITEMS = [
    { id: "sofa", icon: "🛋️", n: "Sofa" },
    { id: "rug", icon: "🟥", n: "Rug" },
    { id: "tv", icon: "📺", n: "TV" },
    { id: "lamp", icon: "💡", n: "Lamp" },
    { id: "plant", icon: "🪴", n: "Plant" },
    { id: "art", icon: "🖼️", n: "Wall Art" },
    { id: "records", icon: "📀", n: "Record Player" },
    { id: "fishtank", icon: "🐠", n: "Fish Tank" },
  ];

  function roomSVG(r) {
    const wall = WALLS[r.wall] || WALLS[0];
    const floor = FLOORS[r.floor] || FLOORS[0];
    let wallPat = "";
    if (wall.pat === "dots") {
      for (let y = 20; y < 180; y += 34) for (let x = 16; x < 390; x += 34)
        wallPat += `<circle cx="${x}" cy="${y}" r="4" fill="${wall.a}" opacity=".6"/>`;
    } else if (wall.pat === "stripes") {
      for (let x = 10; x < 400; x += 28) wallPat += `<rect x="${x}" y="0" width="12" height="190" fill="${wall.a}" opacity=".5"/>`;
    }
    let floorPat = "";
    if (floor.pat === "wood") {
      for (let x = 0; x < 400; x += 50) floorPat += `<path d="M${x} 190 v90" stroke="${floor.a}" stroke-width="3" opacity=".7"/>`;
      floorPat += `<path d="M0 220 h400 M0 250 h400" stroke="${floor.a}" stroke-width="2" opacity=".5"/>`;
    } else if (floor.pat === "tile") {
      for (let x = 0; x < 400; x += 40) floorPat += `<path d="M${x} 190 v90" stroke="${floor.a}" stroke-width="2.5"/>`;
      floorPat += `<path d="M0 235 h400" stroke="${floor.a}" stroke-width="2.5"/>`;
    } else if (floor.pat === "checker") {
      for (let y = 0; y < 3; y++) for (let x = 0; x < 10; x++)
        if ((x + y) % 2) floorPat += `<rect x="${x * 40}" y="${190 + y * 30}" width="40" height="30" fill="${floor.a}" opacity=".45"/>`;
    }
    const has = (id) => (r.items || []).includes(id);
    let fu = "";
    if (has("rug")) fu += `<ellipse cx="215" cy="252" rx="100" ry="20" fill="#e8a13c" opacity=".85"/><ellipse cx="215" cy="252" rx="70" ry="13" fill="none" stroke="#c96a4b" stroke-width="4"/>`;
    if (has("sofa")) fu += `
      <rect x="42" y="170" width="136" height="44" rx="12" fill="#4cc9f0"/>
      <rect x="36" y="200" width="148" height="34" rx="12" fill="#3aa8d0"/>
      <rect x="30" y="188" width="18" height="46" rx="9" fill="#2f93b8"/>
      <rect x="172" y="188" width="18" height="46" rx="9" fill="#2f93b8"/>
      <path d="M110 200 v34" stroke="#2f93b8" stroke-width="3"/>
      <rect x="46" y="234" width="8" height="12" fill="#7a5c48"/><rect x="166" y="234" width="8" height="12" fill="#7a5c48"/>`;
    if (has("tv")) fu += `
      <rect x="282" y="146" width="76" height="50" rx="5" fill="#2b2d42"/>
      <rect x="288" y="152" width="64" height="38" rx="3" fill="#4cc9f0"/>
      <path d="M296 176 q10 -12 20 0 q10 -12 20 0" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>
      <rect x="314" y="196" width="12" height="10" fill="#2b2d42"/>
      <rect x="298" y="206" width="44" height="6" rx="3" fill="#2b2d42"/>`;
    if (has("lamp")) fu += `
      <circle cx="205" cy="140" r="26" fill="#ffe9a0" opacity=".35"/>
      <path d="M191 128 L219 128 L213 152 L197 152 Z" fill="#ffd166"/>
      <rect x="203" y="152" width="4" height="92" fill="#4a4a58"/>
      <ellipse cx="205" cy="246" rx="16" ry="5" fill="#4a4a58"/>`;
    if (has("plant")) fu += `
      <path d="M352 224 h32 l-5 26 h-22 Z" fill="#c96a4b"/>
      <ellipse cx="368" cy="212" rx="10" ry="16" fill="#5fae54"/>
      <ellipse cx="356" cy="216" rx="8" ry="12" fill="#6dbb60" transform="rotate(-24 356 216)"/>
      <ellipse cx="380" cy="216" rx="8" ry="12" fill="#6dbb60" transform="rotate(24 380 216)"/>`;
    if (has("art")) fu += `
      <rect x="58" y="42" width="64" height="52" rx="4" fill="#7a5c48"/>
      <rect x="64" y="48" width="52" height="40" rx="2" fill="#fffdf5"/>
      <text x="90" y="77" text-anchor="middle" font-size="24">🍁</text>`;
    if (has("records")) fu += `
      <rect x="238" y="218" width="46" height="26" rx="4" fill="#8a5a44"/>
      <circle cx="252" cy="226" r="8" fill="#2b2d42"/><circle cx="252" cy="226" r="2.5" fill="#ef476f"/>
      <rect x="268" y="210" width="3" height="12" fill="#4a4a58"/><circle cx="270" cy="209" r="3" fill="#4361ee"/>`;
    if (has("fishtank")) fu += `
      <rect x="120" y="240" width="40" height="26" rx="4" fill="#7fc8e8" opacity=".85" stroke="#4a4a58" stroke-width="2"/>
      <path d="M128 252 q6 -6 12 0 q-6 6 -12 0 Z" fill="#ef476f"/><circle cx="150" cy="246" r="2" fill="#fff"/>
      <path d="M126 262 h28" stroke="#5fae54" stroke-width="3"/>`;
    return `<svg viewBox="0 0 400 280" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="190" fill="${wall.c}"/>${wallPat}
      <rect y="190" width="400" height="90" fill="${floor.c}"/>${floorPat}
      <rect y="186" width="400" height="6" fill="rgba(0,0,0,.12)"/>
      <rect x="168" y="26" width="114" height="100" rx="6" fill="#fff" stroke="#d9c4a4" stroke-width="5"/>
      <rect x="176" y="34" width="98" height="84" fill="#cfe8f7"/>
      <rect x="176" y="96" width="98" height="22" fill="#8fd07c"/>
      <rect x="186" y="72" width="30" height="26" fill="#f2e2c4"/><path d="M184 72 L201 58 L218 72 Z" fill="#8a5a44"/>
      <rect x="232" y="76" width="28" height="22" fill="#dce8d9"/><path d="M230 76 L246 64 L262 76 Z" fill="#6b6f8f"/>
      <circle cx="252" cy="48" r="9" fill="#ffd166"/>
      <path d="M225 34 v84 M176 76 h98" stroke="#fff" stroke-width="4"/>
      ${fu}
    </svg>`;
  }

  function openDecorate() {
    const st = GameAPI.state;
    if (!st.room) st.room = { wall: 0, floor: 0, items: [] };
    showModal(`<div class="result">
      <h2>🛋️ Decorate your room — 85 Albert St</h2>
      <div id="deco-preview">${roomSVG(st.room)}</div>
      <h3>Wallpaper</h3>
      <div class="swatch-row" id="deco-walls">${WALLS.map((wl, i) => `<button class="swatch ${st.room.wall === i ? "on" : ""}" data-i="${i}" style="background:${wl.c}" title="${wl.n}"></button>`).join("")}</div>
      <h3>Floor</h3>
      <div class="swatch-row" id="deco-floors">${FLOORS.map((fl, i) => `<button class="swatch ${st.room.floor === i ? "on" : ""}" data-i="${i}" style="background:${fl.c}" title="${fl.n}"></button>`).join("")}</div>
      <h3>Furniture</h3>
      <div class="grid" id="deco-items">${DECO_ITEMS.map((it) => `<button class="tile ${st.room.items.includes(it.id) ? "on" : ""}" data-id="${it.id}"><span style="font-size:1.5rem">${it.icon}</span><span>${it.n}</span></button>`).join("")}</div>
      <button class="big-btn" id="deco-done">Perfect — save &amp; close</button></div>`);
    const preview = $("#deco-preview");
    const refresh = () => {
      preview.innerHTML = roomSVG(st.room);
      $("#deco-walls").querySelectorAll(".swatch").forEach((b) => b.classList.toggle("on", +b.dataset.i === st.room.wall));
      $("#deco-floors").querySelectorAll(".swatch").forEach((b) => b.classList.toggle("on", +b.dataset.i === st.room.floor));
      $("#deco-items").querySelectorAll(".tile").forEach((b) => b.classList.toggle("on", st.room.items.includes(b.dataset.id)));
    };
    $("#deco-walls").querySelectorAll(".swatch").forEach((b) => b.addEventListener("click", () => {
      st.room.wall = +b.dataset.i; GameAPI.save(); markDone("deco"); beep(520, 0.07); refresh();
    }));
    $("#deco-floors").querySelectorAll(".swatch").forEach((b) => b.addEventListener("click", () => {
      st.room.floor = +b.dataset.i; GameAPI.save(); markDone("deco"); beep(440, 0.07); refresh();
    }));
    $("#deco-items").querySelectorAll(".tile").forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.id;
      const i = st.room.items.indexOf(id);
      if (i >= 0) st.room.items.splice(i, 1); else st.room.items.push(id);
      GameAPI.save(); markDone("deco"); beep(600, 0.07); refresh();
    }));
    $("#deco-done").addEventListener("click", () => {
      closeModal();
      toast("Cozy! Your room at 85 Albert St looks amazing 🛋️💛");
    });
  }

  /* ---------------- puppy trick training ---------------- */
  const TRICKS = [
    { id: "sit", name: "Sit", emoji: "🐶", howto: "Toss the treat up — tap while the marker is in the golden zone and the pup settles down.", result: "Bottom meets grass. Textbook sit!" },
    { id: "spin", name: "Spin", emoji: "🌀", howto: "Lure with a treat in slow circles — tap in the zone to keep the spin going without a wobble.", result: "One, two, three — full spin cycle, not a wobble in sight!" },
    { id: "five", name: "High Five", emoji: "✋", howto: "Raise your hand and wait — tap right in the zone for the perfect high five.", result: "Smack! A high five the whole street could hear." },
    { id: "paw", name: "Shake Paw", emoji: "🐾", howto: "Offer your hand — tap in the zone and the pup offers a dainty paw shake.", result: "A polite paw shake fit for the Mayor of Uptown." },
    { id: "roll", name: "Roll Over", emoji: "🔄", howto: "Lure the pup in a full loop with a treat — tap in the zone to keep it rolling right over.", result: "Full loop! The pup rolls across the lawn like a golden croissant." },
    { id: "bow", name: "Play Bow", emoji: "🎀", howto: "Front paws down, tail wagging — tap right in the zone on the count of three.", result: "A theatre-kid bow, nose to the ground, tail at full wag. The street applauds." },
  ];

  function openTricks() {
    const st = GameAPI.state;
    const learned = st.tricks || [];
    showModal(`<div class="result"><div class="big-emoji">🎾🐶</div>
      <h2>Trick training with the pup!</h2>
      <p class="mini-sub">Pick a trick, then tap the golden zone on the timing bar to land it. Learned: ${learned.length}/${TRICKS.length}.${learned.length >= 4 ? " A dashing red collar honours a trick-star pup!" : " Learn all four for a surprise…"}</p>
      ${TRICKS.map((t) => `<button class="big-btn trick-btn" data-id="${t.id}" ${learned.includes(t.id) ? "disabled" : ""}>${learned.includes(t.id) ? "✅" : t.emoji} Teach “${t.name}”</button>`).join("")}
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">That's enough for now</button></div>`);
    document.querySelectorAll(".trick-btn").forEach((b) => b.addEventListener("click", () => teachTrick(b.dataset.id)));
    $("#rok").addEventListener("click", closeModal);
  }

  function teachTrick(id) {
    const t = TRICKS.find((x) => x.id === id);
    playTiming({
      emoji: t.emoji, title: `Teach “${t.name}”`,
      howto: t.howto, verb: "Go",
      rounds: 3, per: 1, bonus: 2, speed: 1.4,
      flag: "trick_" + id,
      resultEmoji: t.emoji,
      onDone: () => learnTrick(t),
    });
  }

  function learnTrick(t) {
    const st = GameAPI.state;
    st.tricks = st.tricks || [];
    if (!st.tricks.includes(t.id)) st.tricks.push(t.id);
    GameAPI.save(); updateHUD();
    toast(`${t.emoji} “${t.name}” learned! ${t.result} Good doggo! ❤️`);
    heartBurst(inside ? inside.px : dogX, FEET - 90);
    beep(523, 0.07, "triangle"); beep(659, 0.07, "triangle", 0.04, 0.08); beep(784, 0.1, "triangle", 0.04, 0.16);
    if (st.tricks.length >= 4 && !st.done.dogtricks) {
      markDone("dogtricks");
      confetti(); sfx.trophy();
      if (window.UptownWorld && window.UptownWorld.refresh) window.UptownWorld.refresh();
      showModal(`<div class="trophy"><div class="cup">🏆</div>
        <h2>Good Doggo!</h2>
        <p>All four tricks learned — Sit, Spin, High Five and Shake Paw! To celebrate, the pup gets a dashing <b>red collar</b> with a golden tag.</p>
        <p class="mini-sub">Objective complete: 🐶 Teach the pup all four tricks.</p>
        <button class="big-btn" id="rok">What a good doggo! 🐶</button></div>`);
      $("#rok").addEventListener("click", () => { closeModal(); checkFashionDog(); }); /* round 50: fullCollar is checked at the shop too */
    }
  }

  /* round 163: the real calendar visits the porch too */
  /* round 195: the in-window note also points ahead — Winterloo starts counting January 1 */
  function homeCalendarLine() {
    const days = nyeCountdown();
    if (days === null) return "";
    return days === 0
      ? `<p class="tiny">🗓️ Real-calendar note: TODAY is New Year's Eve — the rink countdown is at 6 pm and Crown Bar's doors open at 9. The porch light stays on early for everyone heading uptown.</p>`
      : `<p class="tiny">🗓️ Real-calendar note: New Year's Eve is in ${days} day${days === 1 ? "" : "s"} — someone has already claimed the good hot-chocolate mugs for the morning after. Winterloo starts counting on January 1 — mark Saturday, January 23.</p>`;
  }

  /* ---------------- home: 85 Albert St ---------------- */
  function openHome() {
    showModal(`<div class="result"><div class="big-emoji">🏠💛</div>
      <h2>Welcome home — 85 Albert St!</h2>
      <p class="mini-sub">The porch light is on, the flower pots are watered, and your look is saved. This is the best porch on Albert Street.</p>
      ${homeCalendarLine()}
      <button class="big-btn" id="in-home">🚪 Step inside our house</button>
      <button class="big-btn" id="home-deco">🛋️ Decorate our room</button>
      <button class="big-btn" id="home-portrait">${GameAPI.state.done.familyPortrait ? "🖼️ Admire the family portrait" : "🖼️ Hang a family portrait"}</button>
      <button class="big-btn" id="home-pots">🌷 Water the porch flower pots</button>
      <button class="big-btn" id="home-bake">🥮 Bake sticky buns in our kitchen</button>
      <button class="big-btn" id="home-gift">🎁 Open today's gift box</button>
      <button class="big-btn" id="home-garden">🥕 Tend the garden patch</button>
      <button class="big-btn" id="home-party">🎂 Throw a birthday party</button>
      ${GameAPI.state.pet && (GameAPI.state.tricks || []).length >= 4 ? `<button class="big-btn" id="home-showcase">🌟 Show off the pup's tricks</button>` : ""}
      ${GameAPI.state.pet ? `<button class="big-btn" id="home-trick">🎾 Teach the pup a trick</button>` : ""}
      <button class="big-btn" id="home-nap">😴 Take a nap</button>
      <button class="big-btn" id="home-studio">🎨 Visit the Studio</button>
      <p style="font-size:.75rem;color:#9a83a8;margin-top:10px">Progress saves automatically — home is always here when you get back.</p></div>`);
    $("#in-home").addEventListener("click", () => enterInterior("home"));
    $("#home-deco").addEventListener("click", openDecorate);
    $("#home-portrait").addEventListener("click", () => {
      const st = GameAPI.state;
      if (!st.done.familyPortrait) {
        st.done.familyPortrait = true; GameAPI.save();
        heartBurst(player.x, FEET - 130);
        addCoins(5);
        sfx.buy();
        showModal(`<div class="result"><div class="big-emoji">🖼️💛</div>
          <h2>A portrait for the wall!</h2>
          <p>You hang a framed portrait by the staircase — you and your pup, grinning like the best day ever. Step inside and it's waiting on the wall above the bookshelf.</p>
          <p class="payout">+5 🪙 — the neighbour insisted on paying for the golden frame.</p>
          <button class="big-btn" id="rok">Family! 🐶</button></div>`);
        $("#rok").addEventListener("click", closeModal);
      } else {
        toast("🖼️ The portrait by the staircase still makes you smile. Family.");
        closeModal();
      }
    });
    $("#home-pots").addEventListener("click", () => {
      const st = GameAPI.state;
      if (!st.done.porchPots) {
        st.done.porchPots = true; GameAPI.save();
        addCoins(1);
        heartBurst(player.x, FEET - 120);
        toast("🌷 The porch pots at number 85 drink up: geraniums, already. The neighbour peeks out: 'Best watering on the street!' +1 🪙.");
        closeModal();
      } else {
        /* round 258: the porch pots read the week too */
        if (nyeCountdown() !== null) {
          toast("🌷 The porch pots are happy and watered — and in New Year's week the neighbour adds one evergreen sprig for luck. Geraniums appreciate consistency.");
        } else {
          toast("🌷 The porch pots are happy and watered. Geraniums appreciate consistency.");
        }
        closeModal();
      }
    });
    $("#home-bake").addEventListener("click", () => openBake(0));
    $("#home-gift").addEventListener("click", () => {
      const st = GameAPI.state;
      const today = new Date().toDateString();
      if (st.giftDay === today) {
        toast("🎁 The gift box refills at midnight — come back tomorrow for today's surprise!");
        closeModal();
        return;
      }
      st.giftDay = today;
      const bonus = Math.floor(Math.random() * 3);
      st.done.giftBox = true; GameAPI.save();
      addCoins(2 + bonus);
      sfx.buy();
      /* round 252: in NYE week the neighbour's note gets a countdown wish */
      const nyed = nyeCountdown();
      const note = nyed !== null
        ? `<i>"For the best porch on Albert Street — the neighbours. ${nyed === 0 ? "Happy New Year's Eve!" : "New Year's Eve in " + nyed + " day" + (nyed === 1 ? "" : "s") + " — bring your lucky mugs."}</i>`
        : `<i>"For the best porch on Albert Street — the neighbours."</i>`;
      const extra = nyed !== null ? " a countdown wish in gift-box form" : "";
      showModal(`<div class="result"><div class="big-emoji">🎁✨</div>
        <h2>A gift, just for you!</h2>
        <p>A little box on the porch step with a note in looping handwriting: ${note} Inside: <b>${2 + bonus} 🪙</b> and a warm hug in gift-box form${extra}.</p>
        <button class="big-btn" id="rok">Thank you! 💛</button></div>`);
      $("#rok").addEventListener("click", closeModal);
    });
    $("#home-garden").addEventListener("click", () => {
      const st = GameAPI.state;
      if (!st.done.garden) {
        st.done.garden = true; GameAPI.save();
        addCoins(2);
        heartBurst(player.x, FEET - 120);
        toast("🥕 You till the backyard patch at number 85 and plant the neighbour's seed swap: carrots, beans and a sunflower row. They'll 'call you when they're ready.' +2 🪙 for the starter kit!");
        closeModal();
      } else {
        const lines = [
          "🥕 The carrot row is looking serious, and the sunflowers are already taller than you.",
          "🥕 'Rain helps,' the neighbour says. Today's weather: approved.",
          "🥕 A worm inspects the patch and gives it a thumbs up. (In worm.)",
          "🥕 The beans are climbing the trellis — Uptown Waterloo's first vertical farm!",
        ];
        toast(lines[gardenI % lines.length]); gardenI++;
        closeModal();
      }
    });
    if (GameAPI.state.pet && (GameAPI.state.tricks || []).length >= 4) $("#home-showcase").addEventListener("click", () => {
      const st = GameAPI.state;
      if (!st.done.showcase) {
        st.done.showcase = true; GameAPI.save();
        addCoins(4);
        confetti(); sfx.trophy();
        showModal(`<div class="trophy"><div class="cup">🌟🐶</div>
          <h2>TRICK SHOWCASE!</h2>
          <p>You line up the whole street on the porch at number 85: sit, spin, high five, shake — the pup performs it all without a single treat. The neighbours are on their feet.</p>
          <p class="payout">+4 🪙 — collections passed hat in hand. Encore at Seven Shores tomorrow!</p>
          <button class="big-btn" id="rok">What. A. Doggo. 🐶</button></div>`);
        $("#rok").addEventListener("click", closeModal);
      } else {
        toast("🌟 The pup rehearses its porch routine for an imaginary crowd. Standing ovation (in bark).");
        closeModal();
      }
    });
    $("#home-party").addEventListener("click", () => {
      const st = GameAPI.state;
      if (!st.done.party) {
        st.done.party = true; GameAPI.save();
        addCoins(3);
        confetti(); sfx.trophy();
        showModal(`<div class="result"><div class="big-emoji">🎂🎉</div>
          <h2>It's your party at number 85!</h2>
          <p>Cake from the Seven Shores bake case, lemonade from the fridge, and the whole street over for porch cards. The neighbour brought a mystery dessert. It's perfect.</p>
          <p class="payout">+3 🪙 — the street chip in on party supplies, plus tip.</p>
          <button class="big-btn" id="rok">Many happy returns! 🎈</button></div>`);
        $("#rok").addEventListener("click", closeModal);
      } else {
        /* round 248: in NYE week the porch bunting gets a countdown bunting */
        if (nyeCountdown() !== null) {
          toast("🎂 The porch bunting is still up — and in New Year's week it doubles as countdown bunting. Birthdays are a state of mind, and so is every day uptown.");
        } else {
          toast("🎂 The party bunting is still up on the porch. Birthdays are a state of mind!");
        }
        closeModal();
      }
    });
    if (GameAPI.state.pet) $("#home-trick").addEventListener("click", openTricks);
    $("#home-nap").addEventListener("click", () => {
      heartBurst(player.x, FEET - 130);
      beep(392, 0.12); beep(330, 0.16, "sine", 0.04, 0.12);
      toast("You feel rested! 💛");
      closeModal();
    });
    $("#home-studio").addEventListener("click", () => {
      closeModal();
      if (window.__enterStudio) window.__enterStudio();
    });
  }

  function openBake(step) {
    const st = GameAPI.state;
    if (step === 0) {
      /* round 256: in NYE week the buns get an extra-batch greeting */
      const nyed = nyeCountdown();
      const bakeSub = "Warm kitchen, big bowl, and the sticky bun recipe the neighbour gave us. Three steps: mix, bake, glaze!" +
        (nyed === null ? "" : nyed === 0
          ? " Extra batch tonight — New Year's Eve is a bun kind of night."
          : ` New Year's Eve is in ${nyed} day${nyed === 1 ? "" : "s"} — the buns are practising their swirls.`);
      showModal(`<div class="result"><div class="big-emoji">🥣🥮</div>
        <h2>Sticky bun kitchen — 85 Albert St</h2>
        <p class="mini-sub">${bakeSub}</p>
        <button class="big-btn" id="bake-1">🥣 Step 1 — Mix the dough</button>
        <div style="height:8px"></div>
        <button class="big-btn" id="rok">Maybe later</button></div>`);
      $("#bake-1").addEventListener("click", () => openBake(1));
      $("#rok").addEventListener("click", closeModal);
      return;
    }
    if (step === 1) {
      showModal(`<div class="result"><div class="big-emoji">🌾🔥</div>
        <h2>Step 2 — Into the oven!</h2>
        <p class="mini-sub">The dough rose perfectly — you can see it through the oven door. Preheat to 180°C and slide the tray in.</p>
        <button class="big-btn" id="bake-2">🔥 Bake the buns</button>
        <div style="height:8px"></div>
        <button class="big-btn" id="rok">Maybe later</button></div>`);
      $("#bake-2").addEventListener("click", () => openBake(2));
      $("#rok").addEventListener("click", closeModal);
      return;
    }
    st.buns++;
    const first = !st.done.baker;
    if (first) st.done.baker = true;
    GameAPI.save();
    updateHUD();
    sfx.hit();
    heartBurst(player.x, FEET - 130);
    if (first) addCoins(3);
    showModal(`<div class="result"><div class="big-emoji">🥮💛</div>
      <h2>Fresh sticky buns!</h2>
      <p>Cinnamon swirls, gooey caramel glaze, still warm. You box one up for the neighbour — they always return the favour with garden vegetables.</p>
      <p class="payout">${first ? "Baker badge earned: +3 🪙 — word travels fast on Albert Street!" : "Sticky bun count: " + st.buns + " — the smell alone brings everyone to the porch."}</p>
      <button class="big-btn" id="rok">Delicious! 😋</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  /* ---------------- fishing at Silver Lake ---------------- */
  function openFishing() {
    playTiming({
      emoji: "🎣", title: "Fishing at Silver Lake", verb: "Reel",
      howto: GameAPI.state.winter
        ? (nyeCountdown() !== null
            ? "You've cracked a hole in the winter ice — New Year's week fishing, Uptown style! Press Reel when the bobber dips into the green zone. Three casts, and the lake keeps the year's secrets."
            : "You've cracked a hole in the winter ice — patient fishing, Uptown style! Press Reel when the bobber dips into the green zone. Three casts.")
        : "A silver lake, a patient line, and the boardwalk creaking softly. Press Reel when the bobber dips into the green zone — three casts, and the perch bite!",
      rounds: 3, per: 1, bonus: 3, speed: 1.8, flag: "fishing", resultEmoji: "🐟",
      onDone: (hits) => {
        const rares = [
          "🐠 A RAINBOW TROUT! The whole dock cheers — +3 🪙 bonus catch!",
          "🐟 A northern pike long as a baguette! The dock whistle goes wild — +3 🪙 bonus catch!",
          "🫖 You reel in a 1974 teacup. The lake files no charges — +3 🪙 for the dock museum.",
          "🥾 An ol' boot, size 11. Somebody's lost foot is finally at peace — +3 🪙 for the find.",
        ];
        if (hits === 3) { addCoins(3); toast(rares[rareI % rares.length]); rareI++; }
        else if (hits === 0) toast("🎣 Not one nibble — the fish are on tea break. The boardwalk creaks supportively.");
      },
    });
  }

  /* ---------------- Willis Wheels bike rental ---------------- */
  function openBike() {
    playTiming({
      emoji: "🚲", title: "Cruising with Willis Wheels", verb: "Pedal",
      howto: nyeCountdown() !== null
        ? "Saddle up on Albert Street for the New Year's week cruise! Pedal in rhythm and tour the whole uptown loop — past the gazebo, down King Street, and home again before midnight. Four pedals, smooth strokes, no wobbles."
        : "Saddle up on Albert Street! Pedal in rhythm and cruise the whole uptown loop — past the gazebo, down King Street, and home again. Four pedals, smooth strokes, no wobbles.",
      rounds: 4, per: 1, bonus: 4, speed: 2.2, flag: "bikeRide", resultEmoji: "🚴",
    });
  }

  /* ---------------- Seven Shores barista shift ---------------- */
  /* prompt 9: the barista shift is a memory game — each customer shows an order,
     hides it, and the player taps the items back in order from a tray of eight. */
  const SHIFT_TRAY = [
    { e: "🥐", n: "cardamom bun" }, { e: "☕", n: "latte" }, { e: "🥯", n: "bagel" },
    { e: "🧋", n: "bubble tea" }, { e: "🥮", n: "sticky bun" }, { e: "🍵", n: "matcha" },
    { e: "🥪", n: "panini" }, { e: "🍪", n: "cookie" },
  ];
  const SHIFT_LENS = [2, 3, 3, 4, 5];

  function openShift() {
    let cust = 0, order = [], pos = 0, served = 0, streak = 0, retried = false, closed = false;
    let revealTimer = null, nextTimer = null, patienceRAF = null, patienceStart = 0;

    const stopTimers = () => {
      closed = true;
      clearTimeout(revealTimer); clearTimeout(nextTimer);
      if (patienceRAF) cancelAnimationFrame(patienceRAF);
      patienceRAF = null;
    };
    modalCleanup = stopTimers;

    showModal(`<div class="shift-game">
      <h2>💼 Barista Shift — Seven Shores</h2>
      <p class="mini-sub">Customer <b id="sg-cust">1</b> of 5 · watch the order, then tap it back in order. Two coins an order — five in a row earns four more.</p>
      <div id="sg-order" class="sg-order"></div>
      <div id="sg-status" class="sg-status"></div>
      <div id="sg-tray" class="sg-tray" hidden></div>
      <div id="sg-pwrap" class="sg-patience" hidden><div id="sg-pbar"></div></div>
      <button class="big-btn small" id="sg-retry" hidden>🔁 Sorry, could you say that again?</button>
    </div>`);
    const orderEl = $("#sg-order"), statusEl = $("#sg-status"), trayEl = $("#sg-tray"),
          pwrap = $("#sg-pwrap"), pbar = $("#sg-pbar"), retryBtn = $("#sg-retry"), custEl = $("#sg-cust");

    trayEl.innerHTML = SHIFT_TRAY.map((t, i) => `<button class="big-btn small sg-tap" data-i="${i}">${t.e} ${t.n}</button>`).join("");
    trayEl.querySelectorAll(".sg-tap").forEach((b) => b.addEventListener("click", () => tap(+b.dataset.i)));
    retryBtn.addEventListener("click", () => {
      if (retried || closed) return;
      retried = true;
      stopPatience();
      showOrder(true);
    });

    function showOrder(again) {
      custEl.textContent = cust + 1;
      orderEl.innerHTML = order.map((i) => `<span class="sg-item">${SHIFT_TRAY[i].e}</span>`).join("");
      statusEl.textContent = again ? "One more look — then it's tap time!" : "Memorise it!";
      retryBtn.hidden = true; trayEl.hidden = true; pwrap.hidden = true;
      revealTimer = setTimeout(() => {
        if (closed) return;
        orderEl.innerHTML = "";
        statusEl.textContent = "Now tap the order — in order!";
        retryBtn.hidden = retried;
        trayEl.hidden = false; pwrap.hidden = false;
        startPatience();
      }, SHIFT_LENS[cust] * 700);
    }

    function startPatience() {
      patienceStart = performance.now();
      const tick = (now) => {
        if (closed) return;
        const left = 12 - (now - patienceStart) / 1000;
        pbar.style.width = Math.max(0, (left / 12) * 100).toFixed(1) + "%";
        if (left <= 0) { failOrder("⏰ Time ran out — the order went cold!"); return; }
        patienceRAF = requestAnimationFrame(tick);
      };
      patienceRAF = requestAnimationFrame(tick);
    }
    function stopPatience() {
      if (patienceRAF) cancelAnimationFrame(patienceRAF);
      patienceRAF = null;
    }

    function tap(i) {
      if (closed || trayEl.hidden) return;
      if (i !== order[pos]) { failOrder("❌ Not quite — that order ends here, but the shift goes on!"); return; }
      pos++;
      if (pos >= order.length) {
        stopPatience();
        served++; streak++;
        statusEl.textContent = "✅ Perfect order! +2 🪙";
        sfx.buy();
        trayEl.hidden = true; retryBtn.hidden = true;
        nextTimer = setTimeout(nextCustomer, 900);
      } else {
        statusEl.textContent = `${pos} of ${order.length} — keep going!`;
      }
    }

    function failOrder(msg) {
      stopPatience();
      streak = 0;
      statusEl.textContent = msg;
      trayEl.hidden = true; retryBtn.hidden = true;
      nextTimer = setTimeout(nextCustomer, 1100);
    }

    function nextCustomer() {
      if (closed) return;
      cust++;
      if (cust >= SHIFT_LENS.length) { finish(); return; }
      newOrder();
      showOrder(false);
    }

    function finish() {
      stopTimers();
      const bonus = streak === 5 ? 4 : 0;
      const total = served * 2 + bonus;
      markDone("shift");
      if (total > 0) addCoins(total);
      if (bonus) { confetti(); sfx.trophy(); }
      showModal(`<div class="result"><div class="big-emoji">☕💛</div>
        <h2>Shift done!</h2>
        <p class="mini-sub">${served} of 5 orders served perfectly${bonus ? " — and five in a row! Four extra coins." : "."}</p>
        <p class="payout">+${total} 🪙 — the regulars approve.</p>
        <button class="big-btn" id="rok">Thanks — see you tomorrow!</button></div>`);
      $("#rok").addEventListener("click", closeModal);
    }

    function newOrder() {
      order = [];
      for (let i = 0; i < SHIFT_LENS[cust]; i++) order.push(Math.floor(Math.random() * SHIFT_TRAY.length));
      pos = 0;
    }

    newOrder();
    showOrder(false);
  }

  /* ---------------- prompt 10: neighbourhood projects ---------------- */
  /* One array holds every project: id, board picture + sentence, cost, and the
     townspeople (NPCS index) who gets a new line once it is fully funded. */
  const PROJECTS = [
    { id: "lights", emoji: "✨", name: "Lights over King Street", cost: 40,
      sentence: "Warm string lights across King Street — uptown dusk, just a little prettier.",
      npc: 6, line: "✨ Did YOU hang those lights? King Street at dusk looks like a jewellery box. Every shopkeeper keeps stopping to stare." },
    { id: "fridge", emoji: "🥕", name: "Community fridge at the garden", cost: 60,
      sentence: "A community fridge by the garden — extra groceries always find a new home.",
      npc: 3, line: "🥕 The community fridge is stocked and proud — garden veg and cafe leftovers. Uptown feeding uptown!" },
    { id: "trees", emoji: "🌳", name: "Trees along the square", cost: 80,
      sentence: "Young maples along Waterloo Public Square — shade for the next generation.",
      npc: 2, line: "🌳 The new saplings on the square are already shading the benches. Planting trees is the kindest thing a town does." },
    { id: "mural", emoji: "🎨", name: "New mural panel on Laurel Trail", cost: 100,
      sentence: "A fresh panel on the Laurel Trail wall, painted by neighbourhood kids.",
      npc: 5, line: "🎨 A brand-new panel joined the Laurel mural — the kids who painted it haven't stopped talking about it. Go see it!" },
    { id: "bandstand", emoji: "🎺", name: "Bandstand at Public Square", cost: 150,
      sentence: "A little bandstand on the square, built for busker nights and band debuts.",
      npc: 7, line: "🎺 Our band has a booking at the new bandstand — first gig on the new stage! Busker Carnival just moved over." },
  ];

  function openProjects() {
    const st = GameAPI.state;
    const row = (p) => {
      const given = st.projects[p.id] || 0;
      const need = Math.max(0, p.cost - given);
      const funded = need === 0;
      const pct = Math.min(100, (given / p.cost) * 100);
      return `<div class="proj-row${funded ? " funded" : ""}">
        <div class="proj-head"><span class="proj-emoji">${p.emoji}</span> <b>${p.name}</b>${funded ? " ✅" : ""}</div>
        <p class="mini-sub">${p.sentence}</p>
        <div class="proj-bar"><div class="proj-fill" style="width:${pct.toFixed(1)}%"></div></div>
        <div class="proj-meta">${funded ? "Fully funded — thank you!" : `${given} of ${p.cost} 🪙 pledged`}</div>
        ${funded ? "" : `<div class="proj-btns">
          <button class="big-btn small proj-give" data-id="${p.id}" data-amt="5" ${st.coins < 5 ? "disabled" : ""}>+5 🪙</button>
          <button class="big-btn small proj-give" data-id="${p.id}" data-amt="20" ${st.coins < 20 ? "disabled" : ""}>+20 🪙</button>
          <button class="big-btn small proj-give" data-id="${p.id}" data-amt="0" ${st.coins < 1 ? "disabled" : ""}>All I can 💛</button>
        </div>`}
      </div>`;
    };
    showModal(`<div class="projects-board">
      <h2>🏗️ Neighbourhood Projects</h2>
      <p class="mini-sub">Pledge coins to make Uptown better. Every finished project stays — forever, and for everyone.</p>
      ${PROJECTS.map(row).join("")}
      <div style="height:10px"></div>
      <button class="big-btn" id="proj-done">Back to the City Hall steps</button>
    </div>`);
    $("#proj-done").addEventListener("click", closeModal);
    document.querySelectorAll(".proj-give").forEach((b) =>
      b.addEventListener("click", () => pledgeProject(b.dataset.id, +b.dataset.amt)));
  }

  function pledgeProject(id, amt) {
    const st = GameAPI.state;
    const p = PROJECTS.find((x) => x.id === id);
    if (!p) return;
    const given = st.projects[id] || 0;
    const need = p.cost - given;
    /* never take more than is still needed, and never more than the player has */
    const take = Math.min(amt === 0 ? st.coins : amt, need, st.coins);
    if (take <= 0) return;
    st.projects[id] = given + take;
    spend(take);
    if (given + take >= p.cost) {
      confetti(); sfx.trophy();
      toast(`${p.emoji} ${p.name} is funded — Uptown says thank you!`);
    } else {
      toast(`💛 +${take} 🪙 pledged to ${p.name} — ${need - take} 🪙 to go.`);
    }
    buildScene();
    openProjects(); /* re-render the board with the new progress */
  }

  /* ---------------- prompt 12: Marlowe, the optional local-model neighbour ---------------- */
  /* Settings live in their own localStorage key — never in the game save.
     The model can only talk: no coins, no quests, no state changes. */
  const MARLOWE_KEY = "marloweSettings_v1";
  const MARLOWE_FALLBACK = [
    "Ah, a fellow fountain-watcher! The herons come right to the edge if you're quiet enough.",
    "I've sat on this bench longer than I care to count — best seat in Uptown, and I'm not taking applications.",
    "People-watching is my favourite sport. Nobody wins, everybody scores.",
    "The fountain sounds different in every season. I wouldn't trade this bench for any theatre.",
    "I used to rush everywhere. Then I found this bench, and the rushing forgot where it left off.",
    "Ask me anything — though my advice is usually 'take the scenic route'.",
    "The pigeons and I have an understanding: crumbs for conversation, and they never overshare.",
    "Stay a while. The good conversations always start with 'do you live here too?'",
  ];
  let marloweHistory = []; /* session only — never saved, never in GameAPI.state */
  let marloweTimer = null;

  function marloweLoad() {
    try { const raw = localStorage.getItem(MARLOWE_KEY); if (raw) return Object.assign({ on: false, address: "http://localhost:1234/v1", model: "" }, JSON.parse(raw)); } catch (e) {}
    return { on: false, address: "http://localhost:1234/v1", model: "" };
  }
  function marloweStore(cfg) {
    try { localStorage.setItem(MARLOWE_KEY, JSON.stringify(cfg)); } catch (e) {}
  }

  async function marloweAsk(cfg) {
    const st = GameAPI.state;
    const banner = questBannerText() || "no quest running right now";
    const near = SPOTS.map((s) => ({ s, d: Math.abs(s.x - player.x) })).sort((a, b) => a.d - b.d)
      .slice(0, 5).map((o) => o.s.label).join(", ");
    const timeOfDay = st.night ? "night"
      : st.clockOn ? (st.clockMin < 720 ? "morning" : st.clockMin < 1080 ? "daytime" : "evening")
      : "daytime";
    const system = "You are Marlowe, a friendly fictional neighbour who spends the day on a bench by the fountain at Waterloo Public Square in the game Avatar Uptown Waterloo. You love people-watching and gentle small talk. "
      + "It is " + (st.winter ? "winter" : "summer") + (st.rain ? " and raining" : "") + ", " + timeOfDay + ". "
      + "Current quest banner: " + banner + ". "
      + "Nearest spots: " + near + ". "
      + "Answer in at most 2 sentences. Do not state facts about real businesses that are not listed here. If unsure, say so.";
    const body = { messages: [{ role: "system", content: system }, ...marloweHistory.slice(-6)], stream: false, max_tokens: 400 };
    if (cfg.model) body.model = cfg.model;
    const ctrl = new AbortController();
    marloweTimer = setTimeout(() => ctrl.abort(), 20000);
    try {
      const res = await fetch(cfg.address.replace(/\/+$/, "") + "/chat/completions", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body), signal: ctrl.signal,
      });
      clearTimeout(marloweTimer); marloweTimer = null;
      if (!res.ok) throw new Error("http " + res.status);
      const data = await res.json();
      let text = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || "";
      text = String(text).replace(/<think>[\s\S]*?<\/think>/g, "").trim();
      if (!text) throw new Error("empty reply");
      return text;
    } catch (e) {
      clearTimeout(marloweTimer); marloweTimer = null;
      return MARLOWE_FALLBACK[Math.floor(Math.random() * MARLOWE_FALLBACK.length)];
    }
  }

  function openMarloweSettings() {
    const cfg = marloweLoad();
    showModal(`<div class="result marlowe-cfg">
      <h2>🤖 Marlowe's settings</h2>
      <p class="mini-sub">Marlowe can talk through a local model on your computer — any OpenAI-compatible server. Off by default; then Marlowe just chats in writing.</p>
      <label class="mrow"><input type="checkbox" id="ml-on"> <span>Turn the local model on</span></label>
      <label class="mrow"><span>Server address</span> <input type="text" id="ml-addr" placeholder="http://localhost:1234/v1"></label>
      <label class="mrow"><span>Model name</span> <input type="text" id="ml-model" placeholder="(the server's default)"></label>
      <button class="big-btn small" id="ml-test">🔌 Test the connection</button>
      <div id="ml-test-out" class="mini-sub"></div>
      <div style="height:8px"></div>
      <button class="big-btn" id="ml-done">Done</button></div>`);
    const onEl = $("#ml-on"), addrEl = $("#ml-addr"), modelEl = $("#ml-model");
    onEl.checked = cfg.on; addrEl.value = cfg.address; modelEl.value = cfg.model || "";
    const readCfg = () => ({ on: onEl.checked, address: addrEl.value.trim() || "http://localhost:1234/v1", model: modelEl.value.trim() });
    $("#ml-test").addEventListener("click", async () => {
      const out = $("#ml-test-out");
      out.textContent = "Testing…";
      const cfg2 = readCfg();
      const ctrl = new AbortController();
      if (marloweTimer) clearTimeout(marloweTimer);
      marloweTimer = setTimeout(() => ctrl.abort(), 20000);
      try {
        const res = await fetch(cfg2.address.replace(/\/+$/, "") + "/chat/completions", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: [{ role: "user", content: "ping" }], stream: false, max_tokens: 5 }),
          signal: ctrl.signal,
        });
        clearTimeout(marloweTimer); marloweTimer = null;
        out.textContent = res.ok ? "✅ Connected — the server answered." : "❌ The server answered with " + res.status + ".";
      } catch (e) {
        clearTimeout(marloweTimer); marloweTimer = null;
        out.textContent = "❌ No answer from the server. Check the address and that it allows cross-origin requests.";
      }
    });
    $("#ml-done").addEventListener("click", () => { marloweStore(readCfg()); openMarlowe(); });
    modalCleanup = () => { if (marloweTimer) { clearTimeout(marloweTimer); marloweTimer = null; } };
  }

  function openMarlowe() {
    const cfg = marloweLoad();
    showModal(`<div class="result marlowe-talk">
      <h2>🪑 Marlowe</h2>
      <p class="mini-sub" id="ml-label">${cfg.on ? "🤖 running on a local model" : "A fountain-side regular — say hello"}</p>
      <div id="ml-log" class="ml-log"></div>
      <div class="ml-input-row">
        <input type="text" id="ml-say" placeholder="Say something to Marlowe…" maxlength="200">
        <button class="big-btn small" id="ml-send">Send</button>
      </div>
      <div style="height:8px"></div>
      <button class="big-btn small" id="ml-cfg">⚙️ Marlowe's settings</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Leave Marlowe to the fountain</button></div>`);
    const log = $("#ml-log");
    /* textContent only — never innerHTML for anything Marlowe or the model says */
    const addLine = (who, text) => {
      const d = document.createElement("div"); d.className = "ml-line " + who;
      const b = document.createElement("b"); b.textContent = who === "me" ? "You: " : "Marlowe: ";
      const s = document.createElement("span"); s.textContent = text;
      d.appendChild(b); d.appendChild(s); log.appendChild(d); log.scrollTop = log.scrollHeight;
      return s;
    };
    if (!marloweHistory.length) {
      const hello = MARLOWE_FALLBACK[Math.floor(Math.random() * MARLOWE_FALLBACK.length)];
      addLine("him", hello);
      marloweHistory.push({ role: "assistant", content: hello });
    } else {
      marloweHistory.slice(-6).forEach((m) => addLine(m.role === "user" ? "me" : "him", m.content));
    }
    let busy = false;
    const send = async () => {
      const input = $("#ml-say");
      const text = input.value.trim();
      if (!text || busy) return;
      input.value = "";
      busy = true;
      addLine("me", text);
      marloweHistory.push({ role: "user", content: text });
      const cfg2 = marloweLoad();
      const slot = addLine("him", "…");
      const line = cfg2.on ? await marloweAsk(cfg2) : MARLOWE_FALLBACK[Math.floor(Math.random() * MARLOWE_FALLBACK.length)];
      slot.textContent = line;
      marloweHistory.push({ role: "assistant", content: line });
      busy = false;
    };
    $("#ml-send").addEventListener("click", send);
    $("#ml-say").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); send(); } });
    $("#ml-cfg").addEventListener("click", openMarloweSettings);
    $("#rok").addEventListener("click", closeModal);
    modalCleanup = () => { if (marloweTimer) { clearTimeout(marloweTimer); marloweTimer = null; } };
  }

  /* ---------------- interiors: step inside the buildings ---------------- */
  let inside = null; // { id, px, dir, hotspots }
  const IFEET = 560;
  let factI = 0;

  const UPTOWN_FACTS = [
    "📌 Seven Shores has been community-owned since 2007 — the cafe belongs to the neighbourhood!",
    "📌 The ION is one of the longest light-rail transit lines in North America.",
    "📌 The Huether Hotel on King Street is one of Waterloo's oldest buildings.",
    "📌 The Grist Mill in Waterloo Park is a 1997 replica of Abraham Erb's 1816 mill — Waterloo's first industry.",
    "📌 Uptown's farmers' market is a beloved weekly hangout for locals.",
    "🍣 Watami Sushi on King St N rolls its hand rolls right at the bar — the 'Watami on King' roll is named for the street it lives on.",
    "🥓 At Daldongnae the grill is built into the table: every BBQ comes with steamed egg, corn cheese, lettuce, five sides and soybean stew.",
    "🍺 Abe Erb, the pub on King St S, is named for Abraham Erb — builder of the Grist Mill and founder of Waterloo. The mill ground the grain; the pub raises a pint to it.",
    "🥯 Poppy's Bagel & Bakery on King St N bakes the very bagels Seven Shores toasts for the Bagelwich — Uptown feeding Uptown.",
    "☕ Pilot Coffee Roasters on King St S roasts its own beans — the Pilot Cold Brew is the locals' standing iced order.",
    "📚 Words Worth Books has been Uptown's independent bookshop since 1984 — ask them for the hard-to-find and the out-of-print.",
    "📚 Words Worth Books opened in 1984 and moved one door down within its first year — 96 King St S has been home for 42 years, through e-readers, Amazon, the pandemic and the ION construction.",
    "📚 In 2011 the Words Worth staff bought the store: David Worsley & Mandy Brouse — who'd joined in 1999 and 2005 — took over from founders Tricia Siemens & Chuck Erion. Uptown's bookshop is women-owned.",
    "🦸 Carry-On Comics & Books has been on King St N since 1980 — nearly half a century of graphic novels, across from Poppy's.",
    "🦸 Carry-On's shop dog Bella is 'the only thing here that isn't for sale' — on Thursdays she lies in front of the fan and waits patiently for rubs, pats and cuddles.",
    "🦸 Every first Saturday in May is Free Comic Book Day at Carry-On on King St N — special-edition issues given away, and the line forms early, stretching out the door.",
    "🥯 Poppy's hand-rolls Montreal-style bagels oven-to-table at 35 King St N — and on Friday & Saturday nights the oven stays lit until 3 AM.",
    "🥯 Poppy's feature-bagel board changes daily — dill/cheddar/asiago Monday, pretzel Tuesday, apple pie Thursday, jalapeño cheddar Friday — and The Mama pairs any bagel with any schmear.",
    "🍹 The Big One at 1858 Caesar Bar (90 King St N) is a $120 mountain of pub fare — snow crab legs, lobster tail, chicken wings, a giant pretzel and meat skewers — 45 minutes to assemble, served in a souvenir mug with a sparkler lit and AC/DC's Thunderstruck blasting.",
    "🍹 1858 Caesar Bar pours 48 Signature Caesars — or Build Your Own, down to the rim, the garnish skewer and every flavour in between. Home of Canada's national cocktail, owned by Piper & Libby Walker since October 2025.",
    "🔔 The Waterloo Bell — Bell for Kepler is 10 feet of corten steel (6,750 lbs) by Royden Rabinowitch O.C., built by Double R Steel over 30 days — and it 'marinated' at the Institute for Quantum Computing until May 2009 before finding its home at King & Willis Way.",
    "🔔 Bell for Kepler honours Johannes Kepler's balance of faith and science, and its asymmetric head, body and legs are 'like humans or communities in motion' — barrel staves and hoops for a Waterloo built on barrels.",
    "🕯️ Triad: Dual, Interface and Reunited — Ann Roberts' lost-wax bronzes from 1981 — was the City of Waterloo's FIRST public art commission, and it stood in front of the Uptown Parkade at 60 King St S, tour order 3.",
    "🕯️ Triad was stolen on October 29, 2026 and is valued near $175,000. WRPS is investigating (tip line 519-570-9777 ext. 6399) and the Roberts family hopes it will be found and returned to the community.",
    "🥾 The Laurel Trail is 8 km of multi-use trail along Laurel Creek — the west leg runs through Waterloo Park toward the U of W and the Laurel Creek Conservation Area, the east leg through uptown to Hillside Park near Conestoga College.",
    "🥾 Waterloo's 2023 Laurel Greenway Master Plan envisions a nearly 2 km linear park wrapping the trail from Waterloo Park to Weber Street — its sections are named The Park, Uptown and Urban Wild.",
    "💿 Lost Vessel at 13 King St N is vintage AND vinyl — secondhand threads and records under one roof.",
    "🐐 Old Goat Books relocated to 8 William Street East after the 2024 fire — the densely-packed shelves, the buy/sell/trade flow and the hunt all carried on.",
    "📚 The Carnegie Library at 40 Albert St opened on November 1, 1905 — Andrew Carnegie's $10,000 grant, requested by Mayor David Bean. Its cornerstone still reads 'Carnegie' and '1903'.",
    "🧱 The library is red pressed brick from Milton with sandstone from the Credit River Valley, designed by architect Charles Moogk in the Classical Revival style — Waterloo's only historic public building with a virtually unchanged façade.",
    "🏛️ When the library outgrew its building (the new one opened at 35 Albert St in 1966), the Carnegie building became a police detachment — and since 1990 it has been Habitat for Humanity Canada's head office. Its first children's story hour was in 1922.",
    "🍦 Four All Ice Cream stirs its pints in the Waterloo Region — 21 flavours on the board, from Birthday Cake to Hokey Pokey.",
    "🍦 Four All was founded by UW chemical-engineering alum Ajoa Mintah — and the ice cream is made with Guernsey cow's milk, which folks with milk sensitivities often tolerate better. Gluten-free waffle cones, dairy-free whipped cream, vegan options.",
    "🍦 The Four All board works in fours: four standard flavours — Vanilla Bean, Chocolate Milk, Salted Caramel & Mad Cat Espresso — plus four new rotating varieties every month. The Uptown shop's entrance is on Willis Way at 75 King St. S.",
    "🥐 Seven Shores has been community-owned since 2007 — the whole cafe belongs to everyone who sips from it.",
    "🏨 The Huether Hotel's Lion Brewery started in 1842 — one of the oldest breweries in Canada. The hotel was renamed Huether in 1987, and the Adlys family has owned it since 1953.",
    "☕ Café 1842 takes its name from 1842 — the year brewer Wilhelm Rebscher started Waterloo's first brewery on the King & Princess corner. Inside: real lattes, Iced Capps ($3.85 — add espresso, EXTREME) and $6.25 build-your-own smoothies.",
    "☕ The Huether's café was a family fight Sonia Adlys won: 'Some of us wanted it, some of us didn't, but eventually we won out.' Café 1842 serves pastries, soups, salads and pizza — and the hotel kitchen claims the best Eggs Benedict in town.",
    "📮 The old Post Office at 35 King St N opened in 1913 with its clock tower; the Old Firehall Dessert Café sits beside it today.",
    "🎬 The Princess Twin Cinemas at 46 King St N have been Uptown's picture house for decades — double features and popcorn on King St N.",
    "🍺 King St N's real neighbour row: Pur & Simple, Lost Vessel, Ajisen Ramen, Champa, Coffee Culture, Carry-On Comics, White Rabbit PH, Hop House, Grillies, The Order, Gold Crown Brewery, Roost (formerly Failte Irish Pub), 1858 Caesar Bar, Old Goat Books, Ethel's Lounge and Midnight Run Café.",
    "🏛️ Waterloo Public Square opened in May 2009 on the site of the old Waterloo Square Mall — and won a National Urban Design Award in 2010.",
    "⛲ The square's fountain has a water wall and cascading pools that light up at night — in winter the water is shut off and the rink takes over, open 9 a.m. to 10 p.m.",
    "🍃 The square's shade structures are giant leaf-shaped wood-slat canopies on steel posts, inspired by the city's history.",
    "🚊 Two ION stops serve the square: Waterloo Public Square Station (6118) and Willis Way Station (6006).",
    "🕊️ The Waterloo Cenotaph at Peace Grove honours the 14 men of Waterloo who died in the First World War — re-dedicated near City Hall on May 26, 1993.",
    "☕ Tim Hortons at 109 King St N brews its coffee fresh every 20 minutes and bakes Timbits all day long — drive-thru, mobile order, delivery and free Wi-Fi, 5 AM to 11 PM daily.",
    "💚 The Starbucks at 95 King St S sits at the corner of King & Willis Way — the directory calls it 'King St. & Willis Way', right near The Waterloo Bell, with outdoor seating, free Wi-Fi and mobile order & pay.",
    "🎬 The Princess Twin at 46 King St N is Uptown's independent picture house — a real neighbourhood cinema worth the walk down King Street, double features and all.",
    "🧭 The BIA directory kiosk on King St N points the way to the real street's neighbours — Pur & Simple, Champa, Katsuya, Failte Irish Pub, Old Goat Books, the Huether, and all the way to Public Square and the ION.",
    "📚 Waterloo Public Library at 35 Albert St: cards are FREE for Waterloo Region residents, you can borrow up to 150 items — books to ice skates — and it's permanently fine-free. Mon–Thu 9:30–9, Fri & Sat 9:30–5:30, Sun 1–4.",
    "📚 Inside the main library: free public computers, a bookable study room, study carrels, the Ellis W. Little Local History Room, a book sale that funds programs, a VHS-to-digital converter, a photo scanner, and a light therapy lamp for grey winter days.",
    "🍺 Ethel's Lounge at 114 King St N has been legendary since 1994 — its neon sign with the tipped martini glass was rescued from Ethel's, a Detroit R&B & soul club. Wings are brined, smoked and grilled, never fried, and Sunday trivia starts at 7 pm.",
    "🏫 MacGregor Public School (32 Central St, grades 6–8, French immersion) began on Abraham Erb's farm at King & Central: Erb built a log schoolhouse there in 1820 and Jonathan Good was the first teacher. The log school still stands in Waterloo Park as a historic landmark.",
    "🛖 The 1820 Log Schoolhouse in Waterloo Park is the oldest standing schoolhouse in Ontario — hand-hewn squared logs with V-notched corners, chinked with lime mortar, not a nail in sight. It stood at King & Central until 1842, when the stone Central School replaced it.",
    "🕯️ Between school and the park, the log schoolhouse was the home of Levi Carroll — born enslaved in Maryland, self-emancipated in 1843 via the Underground Railroad. Isaac E. Bowman campaigned to save it and the town moved it to the park in 1894. Today it stands as a tribute to education and Black resilience.",
    "🍸 Roost at 85 King St N — 'a place to Rest' — is Uptown's cocktail-forward pub and social hub: Old Fashioned $12, Espresso Martini $14, Negroni $13, Aperol Spritz $11, Whiskey Sour $13. Open 7 pm–2 am Monday, Tuesday, Thursday, Friday & Saturday.",
    "🏠 85 King St N was built as a private residence in 1871 and is a now-rare example of a banked building — built into the hillside behind it. It has been Fáilte Irish Pub (from 1998), Becky's Apartment, Dive Bar, and since 2025, Roost.",
    "🎷 The Jazz Room has played live jazz inside the Huether Hotel (59 King St N) since 2011, presented by the volunteer-run Grand River Jazz Society — Friday & Saturday nights 8–10:30 pm, Soul/R&B on select Thursdays, and Sunday matinees, September through June.",
    "🥁 The Jazz Room's free Jazz Jams run the first and third Saturday of each month, 2–4 pm: all ages and abilities welcome, Real Book Vol. 1 charts provided, grand piano and drum kit on stage — no charge to play or to listen.",
    "🌙 Midnight Run Café at 84 King St N is Uptown's cozy late-night café and live music venue — flat whites, smoked salmon & cream cheese bagels, a silent book club, a poetry open mic and chill events most weekend nights. Open 8:30 am daily until 7 (Mon & Sun) or 8 pm.",
    "🍨 Old Firehall Dessert Café at 35 King St N opened in December 2025 beside the 1913 post office — handcrafted gelato, scoops from $6.50, gourmet ice cream cookie sandwiches $10.99, and Kawartha's milkshakes $7.99. Open till 11 pm (1 am Fri & Sat).",
    "🍺 Abe Erb at 15 King St S brews its own beer — Abe Light, 1857 Kölsch, Transatlantic NEIPA, Buggywhip IPA, Men in Night stout and Malt Maverick amber — and the name honours Abraham Erb (1772–1830), Waterloo's founding settler.",
    "🎯 Abe Erb runs trivia every Thursday at 8 pm and happy hour weekdays 3–5 pm plus after 9 pm in Waterloo — $2 off drafts, cocktails and apps. Games room: pool, darts, foosball, cornhole, crokinole and more.",
    "🍗 Morty's Pub at 272 King St N has served Waterloo's best wings since 1981 — twelve house sauces, and the famous Monday & Thursday wing specials from noon.",
    "🛋️ When Morty's moved to 272 King St N on July 27, 2000, movers weren't in the budget — so family, friends, staff and customers carried the tables and chairs ~300 steps up the street. The community moved the pub.",
    "📚 The Carnegie at 40 Albert St served as Waterloo's public library for 61 years — 1905 to 1966 — before becoming a police detachment and, since 1990, the head office of Habitat for Humanity Canada.",
    "⛄ Every Winterloo the Snow King reigns over Carnegie Green — right beside the 1905 Carnegie Library, where the gazebo echoes a band's sound check down Albert Street.",
  ];

  function ifMarkers(list, y = 265) {
    /* Stagger close neighbours without moving a marker off its object's x. */
    const rows = [];
    return list.map((h, index) => {
      let row = 0;
      while (rows[row] && rows[row].some((x) => Math.abs(x - h.x) < 38)) row++;
      (rows[row] ||= []).push(h.x);
      return `<g transform="translate(${h.x} ${y + row * 38})" color="transparent" data-hotspot="${index}">
        <title>${String(h.label).replace(/&/g, "&amp;").replace(/</g, "&lt;")}</title>
        <circle r="20" fill="transparent"/>
        <circle cy="2" r="16" fill="#142622" opacity=".25"/>
        <circle r="15.5" fill="#faf8f2" fill-opacity=".94" stroke="#ffffff" stroke-width="1.5"/>
        <circle r="16" fill="none" stroke="currentColor" stroke-width="4"/>
        <text y="6" text-anchor="middle" font-size="17" fill="#1e302c">${h.emoji}</text></g>`;
    }).join("");
  }

  function ifDoor(exitLabel = "Step outside") {
    return { x: 84, emoji: "🚪", label: exitLabel, fn: exitInterior };
  }

  /* Cast members keep their own outfits. Only their positions are local to a scene. */
  const castLooks = {
    Pip: {skin:3,hairStyle:4,hairColor:0,top:"hoodie",topColor:2,bottom:"shorts",bottomColor:8,shoes:"hightops",shoeColor:3,extra:"roundGlasses"},
    Rue: {skin:1,hairStyle:6,hairColor:8,top:"jacket",topColor:5,bottom:"joggers",bottomColor:8,shoes:"sneakers",shoeColor:2,extra:"none"},
    Sky: {skin:4,hairStyle:8,hairColor:5,top:"dress",topColor:6,bottom:"none",shoes:"boots",shoeColor:7,extra:"tiara"}
  };
  const reactions = [
    ["Stand","🙂","stand"], ["Hello","👋","wave",4,0], ["Laugh","😆","cheer",2,1],
    ["Love","💗","heart",2,0], ["Dance","💃","dance",1,4], ["Surprise","😮","highfive",0,1]
  ];
  let activeActor = "You", castDrag = null, castRoom, playerReaction = 0;
  const positions = new Map();
  const castNames = () => Object.keys(castLooks).filter(name => GameAPI.state.cast[name]?.on);
  const castScale = () => !inside || inside.id === "kingNorth" ? SCALE : ROOM_SCALE;
  const heroX = () => inside ? inside.px : player.x;
  const castWidth = () => inside ? INTERIORS[inside.id].width || 780 : W;
  const castLimit = x => Math.max(65, Math.min(castWidth()-65,x));
  function actorLook(name) {
    if (name === "You") return GameAPI.state;
    return { ...DEFAULT_STATE, ...castLooks[name], ...GameAPI.state.cast[name]?.look };
  }
  function actorArt(name) {
    const hero = name === "You";
    const n = hero ? playerReaction : GameAPI.state.cast[name].reaction;
    const [,icon,pose,eyes,mouth] = reactions[n] || reactions[0];
    const look = actorLook(name);
    const art = figure(n ? {...look,eyes,mouth} : look, n ? pose : (hero ? look.pose : "stand"));
    return `<g class="acting-${pose}">${art}</g>` + (n ? `<g class="emotion" pointer-events="none">
      <circle cx="210" cy="-16" r="49" fill="white" stroke="#ba84da" stroke-width="6"/>
      <text x="210" y="9" text-anchor="middle" font-size="70">${icon}</text></g>` : "");
  }
  function nextToHero(name) {
    const gap = 336 * castScale();
    const taken = [heroX(), ...Array.from(positions, ([who,p])=>who===name?heroX():p.x)];
    for (const i of [1,-1,2,-2,3,-3,4,-4]) {
      const x = castLimit(heroX()+i*gap);
      if (taken.every(other=>Math.abs(x-other)>gap*.8)) return x;
    }
    return castLimit(heroX()+gap);
  }
  function placeCompanion(name) {
    const pos = positions.get(name);
    const k = castScale() * .94;
    const dir = pos.x > heroX() ? -1 : 1;
    const transform = `translate(${pos.x} ${pos.y}) scale(${dir*k} ${k}) translate(-210 -590)`;
    if (pos.node.getAttribute("transform") !== transform) pos.node.setAttribute("transform",transform);
  }
  function drawCast() {
    const anchor = $(inside ? "#if-player" : "#player-g");
    if (!anchor) return;
    if (castRoom !== inside) { positions.clear(); castRoom = inside; castDrag = null; hideCast(); }
    document.querySelectorAll("[data-companion]").forEach(el=>el.remove());
    for (const name of castNames()) {
      const pos = positions.get(name) || {x:nextToHero(name), y:560};
      anchor.insertAdjacentHTML("beforebegin",`<g data-companion="${name}">
        <ellipse cx="210" cy="590" rx="116" ry="16" fill="#371d43" opacity=".26"/>
        <rect x="82" y="50" width="256" height="540" fill="transparent"/>
        ${actorArt(name)}</g>`);
      pos.node = anchor.previousElementSibling;
      positions.set(name,pos);
      placeCompanion(name);
    }
  }
  function followCast(dt) {
    if (speaker) followSpeech();
    for (const [name,pos] of positions) {
      if (name === castDrag?.name) continue;
      const display = busRide || railRide ? "none" : "";
      if (pos.node.style.display !== display) pos.node.style.display = display;
      const distance = Math.abs(pos.x-heroX());
      if (distance > castScale()*1450) {
        pos.x=nextToHero(name); pos.y=560;
      } else if (distance > castScale()*1100) {
        pos.x += (nextToHero(name)-pos.x) * Math.min(1, dt*7);
      }
      placeCompanion(name);
    }
  }
  function redrawActors() {
    const hero = $(inside ? "#if-bob" : "#player-bob");
    if (hero) hero.innerHTML = (inside ? "" : umbrellaSvg(GameAPI.state.rain)) + actorArt("You");
    drawCast(); lightFigures(); drawItems();
  }
  function grabCompanion(e,node) {
    const svg = e.currentTarget, name = node.dataset.companion;
    castDrag = {name, svg, start:scenePoint(e,svg), pos:{...positions.get(name)}, id:e.pointerId};
    svg.setPointerCapture(e.pointerId);
    e.preventDefault();
  }
  function moveCompanion(e) {
    const d=castDrag;
    if (!d || d.id!==e.pointerId) return;
    const pt=scenePoint(e,d.svg);
    if (!pt || !d.start) return;
    const dx=pt.x-d.start.x, dy=pt.y-d.start.y;
    if (!d.moved && Math.hypot(dx,dy)<8) return;
    d.moved=true;
    hideCast();
    const pos=positions.get(d.name);
    pos.x=castLimit(d.pos.x+dx);
    pos.y=Math.max(castScale()===SCALE ? 500 : 430, Math.min(602,d.pos.y+dy));
    placeCompanion(d.name);
  }
  function dropCompanion(e) {
    const d=castDrag;
    if (!d || d.id!==e.pointerId) return;
    castDrag=null;
    if (e.type==="pointercancel") {
      Object.assign(positions.get(d.name), {x:d.pos.x,y:d.pos.y});
      placeCompanion(d.name);
    } else if (!d.moved) { activeActor=d.name; showCast(); }
  }
  function hideCast() {
    $("#cast-tray").hidden=true;
    $("#open-cast").setAttribute("aria-expanded","false");
  }
  function showCast() {
    closeKit();
    if (busRide || railRide || !$("#modal").hidden) return;
    cancelWalk();
    const tray=$("#cast-tray"), friends=GameAPI.state.cast;
    tray.hidden=false;
    $("#open-cast").setAttribute("aria-expanded","true");
    const hero=activeActor==="You";
    const selected=hero ? playerReaction : friends[activeActor].reaction || 0;
    const target=hero ? $(inside ? "#if-player" : "#player-g") : positions.get(activeActor)?.node;
    const box=target?.getBoundingClientRect();
    tray.classList.toggle("align-right", !!box && box.left < tray.offsetWidth+16 && box.right < innerWidth-tray.offsetWidth);
    tray.innerHTML=`<div class="cast-row">${["You",...Object.keys(castLooks)].map(name=>{
      const look=actorLook(name);
      return `<button data-actor="${name}" aria-pressed="${name===activeActor}">
        <svg viewBox="66 21 288 266" aria-hidden="true">${avatarHead(look,HAIR_STYLES[look.hairStyle].id)}</svg>
        ${name}${name!=="You" && !friends[name]?.on?"<b>+</b>":""}</button>`;
    }).join("")}</div>
    <div class="cast-row">${reactions.map(([label,icon],i)=>`<button data-reaction="${i}" aria-pressed="${i===selected}" title="${label}" aria-label="${label}">${icon}</button>`).join("")}</div>
    <div class="cast-row">${hero ? '<button id="cast-gather">Gather friends</button>' :
      '<button id="cast-swap">Swap looks</button><button id="cast-dismiss">Send home</button>'}
      <button id="tray-close" aria-label="Close cast">✕</button></div>
    <small>Tap + to invite. Drag friends or give them a toy.</small>`;
  }
  function castAction(e) {
    const btn=e.target.closest("button");
    if (!btn) return;
    if (btn.id==="tray-close") { hideCast(); return; }
    const st=GameAPI.state, actor=st.cast[activeActor];
    if (btn.dataset.actor) {
      activeActor=btn.dataset.actor;
      if (activeActor!=="You") st.cast[activeActor]={...st.cast[activeActor],on:true};
    } else if (btn.dataset.reaction) {
      const n=Number(btn.dataset.reaction);
      if (activeActor==="You") playerReaction=n;
      else actor.reaction=n;
    } else if (btn.id==="cast-swap") {
      const look=actorLook(activeActor);
      previousClothes.delete("You"); previousClothes.delete(activeActor);
      actor.look=Object.fromEntries(LOOK_FIELDS.map(key=>[key,st[key]]));
      LOOK_FIELDS.forEach(key=>st[key]=look[key]);
      GameAPI.refreshEditor();
    } else if (btn.id==="cast-gather") {
      positions.clear();
      if (!castNames().length) for (const name of Object.keys(castLooks)) st.cast[name]={...st.cast[name],on:true};
    } else if (btn.id==="cast-dismiss") {
      actor.on=false;
      positions.delete(activeActor);
      for (const item of Object.values(st.playItems)) if (item.place==="cast-"+activeActor) item.place="bag";
      activeActor="You";
    }
    GameAPI.save(); redrawActors(); showCast(); sfx.hit();
  }


  /* The picture map is a set of shortcuts to existing walk-in doors. */
  const mapDoors = [
    ["home","Home","home"], ["wpl","Library","library"], ["princesstwin","Cinema","princessTwin"], ["seven","Café","seven"],
    ["boutique","Boutique","shop"], ["icecream","Ice cream","fourall"], ["books","Bookshop","books"], ["mill","Mill","mill"],
    /* round 359: four more doors on the picture map — the landmarks uptown asks about most */
    ["mortys","Wing pub","mortys"], ["hotel","Hotel","hotel"], ["oldfirehall","Desserts","oldfirehall"], ["macgregor","School","macgregor"]
  ];
  function townMap() {
    if (busRide || railRide || !$("#modal").hidden) return;
    hideCast(); closeKit();
    showModal(`<section class="town-page">
      <h2>Uptown Waterloo</h2>
      <div class="town-map">${PocketArt.landscape()}${PocketArt.uprightLandscape()}
        ${mapDoors.map(([id,name,room])=>`<button data-door="${id}" aria-label="Visit ${name}" ${inside?.id===room?'aria-current="location"':""}>
          ${PocketArt.building(room)}<span>${name}</span></button>`).join("")}
      </div>
      <div class="map-bottom"><button id="map-street" class="pill">Back to street</button><button id="map-guide" class="pill on">All places</button></div>
    </section>`);
    function leaveRoom() {
      closeModal();
      if (!inside) return;
      kingNorthAt=null;
      if (seatedTableSeat() || (inside.id==="mortys" && GameAPI.state.pose==="sit")) {
        GameAPI.state.tableSeat=null; GameAPI.state.pose="stand"; GameAPI.save();
      }
      exitInterior();
    }
    $(".town-map").onclick = e=>{
      const btn=e.target.closest("[data-door]");
      if (!btn) return;
      const spot=SPOTS.find(s=>s.id===btn.dataset.door);
      const room=mapDoors.find(([id])=>id===btn.dataset.door)[2];
      leaveRoom();
      player.x=spot.x; dogX=spot.x-62;
      updatePlayer();
      enterInterior(room);
      if (SPOT_ID_SET.has(spot.id)) stampPassport(spot);
    };
    $("#map-street").onclick=leaveRoom;
    $("#map-guide").onclick=()=>{ leaveRoom(); $("#btn-guide").click(); };
  }

  // Outfit changes only affect clothing. A character keeps their face and hair.
  const playLooks = [
    ["Berry","dress",0,"shorts",8,"flats",9,"bow"],
    ["Skater","hoodie",3,"jeans",8,"hightops",2,"cap"],
    ["Sunny","tank",2,"shorts",4,"sandals",0,"shades"],
    ["Comfy","sweater",7,"joggers",6,"sneakers",9,"headphones"],
    ["Denim","jacket",5,"skirt",7,"boots",10,"beret"],
    ["Fairy","dress",6,"shorts",8,"flats",7,"fairyWings"],
    /* round 357: six more uptown originals — the wardrobe was borrowing the whole closet */
    ["Flannel Core","flannel",1,"jeans",2,"boots",4,"none"],
    ["Maple Pride","mapleSweat",0,"leggings",5,"sneakers",3,"tote"],
    ["Ski Lodge","uglySweater",6,"joggers",1,"boots",2,"beanie"],
    ["Trail Blazer","windbreaker",8,"shorts",3,"hightops",5,"backpack"],
    ["Gallery Day","dress",2,"none",0,"flats",6,"necklace"],
    ["Cozy Classic","sweater",4,"skirt",9,"boots",7,"scarf"]
  ].map(([name,top,topColor,bottom,bottomColor,shoes,shoeColor,extra])=>({
    name,look:{top,topColor,bottom,bottomColor,shoes,shoeColor,extra}
  }));
  const snackSlots = ["plate1","plate2","plate3","plate4"];
  const toppings = {cake:"Pancake",cream:"Cream",berries:"Berries",banana:"Banana",fudge:"Fudge",sprinkles:"Sprinkles",
    /* round 361: the kitchen shelf grows — maple from the mill and choc chips from the bakery case */
    maple:"Maple Drizzle",choc:"Choc Chips"};
  const lines = ["Hi!", "Let's play!", "I'm hungry!", "Yum!", "Surprise!", "Your turn!",
    /* round 357: the story tray gets a fuller vocabulary */
    "Follow me!", "Photo time!", "Best day ever!", "Race you!", "Look at this!", "High five!"];
  /* round 358: New Year's week joins the story tray's vocabulary */
  function storyLines() { return nyeCountdown() !== null ? [...lines, "Happy New Year!"] : lines; }
  let kitMode="dress", kitActor="You", kitDrag=null, cooking=["cake"], speaker=null;
  const previousClothes = new Map();
  function availableLooks() {
    const all=playLooks.slice();
    (GameAPI.state.outfits || []).forEach((slot,i)=>{
      if (!slot?.look) return;
      const look=Object.fromEntries(Object.keys(playLooks[0].look).map(key=>[key,slot.look[key]]));
      all.push({name:"Look "+(i+1),look});
    });
    /* round 360: New Year's week puts the party look on the rail */
    if (nyeCountdown() !== null) all.push({name:"Countdown",look:{top:"uglySweater",topColor:2,bottom:"jeans",bottomColor:1,shoes:"hightops",shoeColor:0,extra:"festBadge"}});
    return all;
  }
  function changeClothes(name, look) {
    if (!look) return;
    const old=actorLook(name);
    previousClothes.set(name,Object.fromEntries(Object.keys(look).map(key=>[key,old[key]])));
    const st=GameAPI.state;
    if (name==="You") { Object.assign(st,look); GameAPI.refreshEditor(); }
    else st.cast[name].look={...st.cast[name].look,...look};
    GameAPI.save(); redrawActors(); sfx.buy();
  }
  function serveStack(name,point) {
    const st=GameAPI.state;
    const slot=snackSlots.find(key=>!st.snacks[key]?.length);
    if (!slot) { toast("Four plates are out. Finish a stack to make another."); return; }
    st.snacks[slot]=cooking.slice();
    cooking=["cake"];
    if (point) moveItem(slot,inside.id,point.x,point.y);
    else moveItem(slot,name==="You"?"hand":"cast-"+name);
    sfx.hit();
  }
  function tasteStack(id) {
    const st=GameAPI.state, place=itemState(id).place;
    const layers=st.snacks[id];
    if (!layers?.length) return;
    const name=place==="hand"?"You":place.slice(5);
    layers.splice(-2);
    if (!layers.length) { delete st.snacks[id]; delete st.playItems[id]; }
    const reaction=layers.length?2:3;
    if (name==="You") playerReaction=reaction;
    else st.cast[name].reaction=reaction;
    GameAPI.save(); redrawActors(); sfx.hit();
    sayLine(name, layers.length ? "Yum!" : "Delicious!");
  }
  function sayLine(name,words) {
    const bubble=$("#play-bubble");
    bubble.textContent=words;
    bubble.hidden=!words;
    speaker=words?name:null;
    if (speaker) followSpeech();
  }
  function followSpeech() {
    const el=speaker==="You" ? $(inside?"#if-player":"#player-g") : positions.get(speaker)?.node;
    const bubble=$("#play-bubble");
    if (!el?.isConnected || busRide || railRide) { sayLine(null,""); return; }
    const m=el.getScreenCTM();
    if (!m) return;
    const point=new DOMPoint(210,35).matrixTransform(m);
    const half=bubble.offsetWidth/2+6;
    bubble.style.left=Math.max(half,Math.min(innerWidth-half,point.x))+"px";
    bubble.style.top=Math.max(60+bubble.offsetHeight,point.y-8)+"px";
  }
  function closeKit() {
    $("#play-tray").hidden=true;
    $("#open-kit").setAttribute("aria-expanded","false");
    cancelKitDrag();
  }
  const miniArt=(view,markup)=>`<svg aria-hidden="true" viewBox="${view}">${markup}</svg>`;
  function openKit() {
    if (busRide || railRide || !$("#modal").hidden) return;
    hideCast(); cancelWalk();
    const tray=$("#play-tray");
    tray.hidden=false;
    $("#open-kit").setAttribute("aria-expanded","true");
    if (kitActor!=="You" && !positions.has(kitActor)) kitActor="You";
    const look=actorLook(kitActor);
    const actor=miniArt("62 14 296 268",avatarHead(look,HAIR_STYLES[look.hairStyle].id));
    let tools, tip;
    if (kitMode==="dress") {
      tools=availableLooks().map(({name,look:outfit},i)=>
        `<button data-look="${i}" title="${name}">${miniArt("85 276 250 328",buildCharacter({...look,...outfit},"stand"))}<span>${name}</span></button>`
      ).join("")+`<button class="kit-back" id="revert-clothes" ${previousClothes.has(kitActor)?"":"disabled"}>↶<span>Undo</span></button>`;
      tip="Drag a look onto anyone or tap to dress "+(kitActor==="You"?"yourself":kitActor)+".";
    } else if (kitMode==="snack") {
      tools=Object.entries(toppings).map(([key,label])=>`<button data-layer="${key}">${miniArt("-32 -30 64 48",PocketArt.layer[key])}<span>${label}</span></button>`).join("")+
        /* round 363: the base toggle — pancakes or waffles, the cook's choice */
        `<button id="base-toggle" class="kit-back">${cooking[0]==="waffle"?"🧇":"🥞"}<span>${cooking[0]==="waffle"?"Waffle":"Pancake"} base</span></button>`+
        `<button id="unstack" class="kit-back" ${cooking.length===1?"disabled":""}>↶<span>Undo</span></button>`;
      tip="Tap to stack. Drag the plate to a friend or table. Tap a held plate to eat.";
    } else if (kitMode==="pose") {
      /* round 362: the pose page — six story poses for whoever the kit is pointed at */
      tools=reactions.map(([label,icon],i)=>`<button data-pose="${i}">${icon}<span>${label}</span></button>`).join("");
      tip="Strike a pose for the story — poses appear only on your screen.";
    } else if (kitMode==="hair") {
      /* round 364: the hair page — every cut and every dye in the salon, for whoever the kit is pointed at */
      const cur=actorLook(kitActor);
      tools=`<div class="hair-cuts">${HAIR_STYLES.map((h,i)=>`<button data-hair="${i}" ${cur.hairStyle===i?'aria-pressed="true"':''}>${h.n}</button>`).join("")}</div>
        <div class="hair-dyes">${HAIR_COLORS.map((h,i)=>`<button class="hair-swatch" data-haircol="${i}" title="${h.n}" aria-label="${h.n}" ${cur.hairColor===i?'aria-pressed="true"':''} style="background:${h.c}"></button>`).join("")}</div>
        <div class="skin-row"><span>Skin</span>${SKINS.map((s,i)=>`<button class="hair-swatch" data-skin="${i}" title="${s.n}" aria-label="${s.n}" ${cur.skin===i?'aria-pressed="true"':''} style="background:${s.c}"></button>`).join("")}</div>`;
      tip="Pick a cut, a colour and a skin tone for "+kitActor+" — the Undo on the Dress-up page brings the old look back.";
    } else {
      tools=`<form id="say-form"><input id="say-text" maxlength="42" autocomplete="off" placeholder="Write a line for ${kitActor}" aria-label="Story dialogue"><button>Say</button>
        <button type="button" id="clear-speech">Clear</button></form>
        <div class="line-options">${storyLines().map((text,i)=>`<button data-line="${i}">${text}</button>`).join("")}</div>`;
      tip="Dialogue appears only on your screen.";
    }
    tray.innerHTML=`<div class="kit-pages">
      ${[["dress","Dress up"],["snack","Pancakes"],["pose","Poses"],["hair","Hair"],["talk","Dialogue"]].map(([id,label])=>`<button data-kit="${id}" aria-pressed="${kitMode===id}">${label}</button>`).join("")}
      <button id="kit-close" aria-label="Close play tray">✕</button></div>
      <div class="kit-body">
      <button class="kit-person" id="kit-actor" title="Change character">${actor}<span>${kitActor} ↻</span></button>
      <div class="kit-choices ${kitMode}">${tools}</div>
      ${kitMode==="snack"?`<button id="serve-stack">${miniArt("-34 -69 68 74",PocketArt.stack(cooking))}<span>Serve</span></button>`:""}</div>
      <small>${tip}</small>`;
    if (kitMode==="talk") $("#say-form").onsubmit=e=>{
      e.preventDefault();
      const text=$("#say-text").value.trim();
      if (text) { sayLine(kitActor,text); closeKit(); }
    };
  }
  function kitClick(e) {
    const btn=e.target.closest("button");
    if (!btn || kitDrag) return;
    const data=btn.dataset;
    if (btn.id==="kit-close") { closeKit(); return; }
    if (btn.id==="kit-actor") {
      const names=["You",...castNames()];
      if (names.length===1) { closeKit(); showCast(); return; }
      kitActor=names[(names.indexOf(kitActor)+1)%names.length];
    } else if (data.kit) kitMode=data.kit;
    else if (data.look!=null) changeClothes(kitActor,availableLooks()[+data.look].look);
    else if (btn.id==="revert-clothes") {
      changeClothes(kitActor,previousClothes.get(kitActor)); previousClothes.delete(kitActor);
    } else if (data.layer) {
      if (cooking.length===6) { toast("Stack full! Serve it or undo a layer."); return; }
      cooking.push(data.layer); sfx.hit();
    } else if (btn.id==="unstack") cooking.pop();
    /* round 363: swap the base under whatever is already stacked — breakfast is brave today */
    else if (btn.id==="base-toggle") { cooking[0]=cooking[0]==="cake"?"waffle":"cake"; sfx.hit(); }
    else if (btn.id==="serve-stack") serveStack(kitActor);
    /* round 364: the hair page — cuts and dyes flow through changeClothes, so Undo covers them too */
    else if (data.hair!=null) { changeClothes(kitActor,{hairStyle:+data.hair}); }
    else if (data.haircol!=null) { changeClothes(kitActor,{hairColor:+data.haircol}); }
    /* round 365: skin tones join the salon page */
    else if (data.skin!=null) { changeClothes(kitActor,{skin:+data.skin}); }
    /* round 362: the pose page — same six poses the Cast tray uses, one tap away in the kit */
    else if (data.pose!=null) {
      const n=+data.pose;
      if (kitActor==="You") playerReaction=n;
      else if (GameAPI.state.cast[kitActor]) GameAPI.state.cast[kitActor].reaction=n;
      GameAPI.save(); redrawActors(); sfx.hit();
    }
    else if (data.line!=null) { sayLine(kitActor,storyLines()[+data.line]); closeKit(); return; }
    else if (btn.id==="clear-speech") { sayLine(null,""); return; }
    else return;
    const oldX=$(".kit-choices").scrollLeft;
    openKit();
    if (!data.kit) $(".kit-choices").scrollLeft=oldX;
  }
  function startKitDrag(e) {
    const btn=e.target.closest("[data-look],[data-layer],#serve-stack");
    if (!btn || carryingDrag || castDrag || drag || !e.isPrimary || e.button!==0) return;
    kitDrag={btn,id:e.pointerId,x:e.clientX,y:e.clientY,room:inside};
    btn.setPointerCapture(e.pointerId);
  }
  function kitDropName(e) {
    const pt=scenePoint(e,$(inside?"#inside-svg":"#world-svg"));
    if (!pt) return null;
    const target=recipient({px:pt.x,py:pt.y});
    return target==="hand" ? "You" : target?.slice(5);
  }
  function moveKitDrag(e) {
    const d=kitDrag;
    if (!d || d.id!==e.pointerId || (!d.ghost && Math.hypot(e.clientX-d.x,e.clientY-d.y)<7)) return;
    if (!d.ghost) {
      d.ghost=document.createElement("div");
      d.ghost.className="kit-ghost";
      d.ghost.append(d.btn.querySelector("svg").cloneNode(true));
      document.body.append(d.ghost);
    }
    d.ghost.style.transform=`translate(${e.clientX-40}px,${e.clientY-42}px)`;
    const name=kitDropName(e);
    $(".kit-target")?.classList.remove("kit-target");
    if (d.btn.dataset.layer) $("#serve-stack").classList.add("kit-target");
    else if (name) (name==="You" ? $(inside?"#if-bob":"#player-bob") : positions.get(name).node).classList.add("kit-target");
  }
  function cancelKitDrag() {
    kitDrag?.ghost?.remove(); kitDrag=null;
    $(".kit-target")?.classList.remove("kit-target");
  }
  function finishKitDrag(e) {
    const d=kitDrag;
    if (!d || d.id!==e.pointerId) return;
    cancelKitDrag();
    if (!d.ghost) return;
    // Replace the captured button before a release can also count as a tap.
    const name=kitDropName(e);
    if (d.room===inside && $("#modal").hidden && e.type==="pointerup") {
      if (d.btn.dataset.layer) {
        const plate=$("#serve-stack")?.getBoundingClientRect();
        if (plate && e.clientX>=plate.left && e.clientX<=plate.right && e.clientY>=plate.top && e.clientY<=plate.bottom) {
          if (cooking.length<6) { cooking.push(d.btn.dataset.layer); sfx.hit(); }
          else toast("Stack full! Serve it or undo a layer.");
        }
      } else if (name) {
        kitActor=name;
        if (d.btn.id==="serve-stack") serveStack(name);
        else changeClothes(name,availableLooks()[+d.btn.dataset.look].look);
      } else if (d.btn.id==="serve-stack" && inside && inside.id!=="kingNorth") {
        const pt=scenePoint(e,$("#inside-svg"));
        if (pt && pt.y>220 && pt.y<590) serveStack(null,{x:Math.max(30,Math.min(castWidth()-30,pt.x)),y:Math.min(555,pt.y+15)});
      }
    }
    openKit();
  }


  // One of each play item. A place is the bag, the player's hand, or a room.
  const playItems = {
    cake: {
      name:"Party cake", decor:true, size:1.8, x:473, y:519,
      art: out => `<g stroke="#713d64" stroke-width="2" stroke-linejoin="round">
        <ellipse cy="-5" rx="31" ry="5" fill="#a8ebee"/>
        <path d="M-24 -28H24V-9Q22 -2 0 -3Q-22 -2 -24 -9Z" fill="#fff2cf"/>
        <path d="M-24 -18Q0 -10 24 -18V-13Q0 -6 -24 -13Z" fill="#ff799b" stroke="none"/>
        <path d="M-24 -28Q-19 -40 24 -28V-20Q19 -14 16 -22Q3 -16 0 -22Q-11 -10 -15 -23Q-24 -18 -24 -24Z" fill="#ffa2cc"/>
        <ellipse cy="-29" rx="24" ry="6" fill="#ffdae8"/>
        ${[-12,0,12].map(x=>`<rect x="${x-2.5}" y="-44" width="5" height="16" rx="2" fill="#91e8de"/>
          ${out?"":`<path transform="translate(${x} -46)" d="M0 -11Q-8 -2 0 0Q8 -2 0 -11Z" fill="#fff779" stroke="#ff9152"/>`}`).join("")}</g>`
    },
    balloons: {
      name:"Balloons", decor:true, size:3.6, x:543, y:427,
      art: pink => `<g stroke="#603d72" stroke-width="1.15">
        <path d="M-16 -32Q-13 -13 0 -4L16 -32M0 -44V-4" fill="none"/>
        ${[-16,16,0].map((x,i)=>`<g transform="translate(${x} ${i===2?-50:-38})">
          <path d="M0 13C-18 2 -12 -13 0 -13C12 -13 18 2 0 13Z" fill="${(pink?["#ad8eec","#79dcfa","#8cefca"]:["#ff95bc","#ffd36b","#ff7398"])[i]}"/>
          <path d="M-7 -4Q-5 -9 -1 -9" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>`).join("")}
        <rect x="-5" y="-6" rx="2" width="10" height="6" fill="#f7b475"/></g>`
    },
    chest: {
      name:"Toy chest", decor:true, size:3.2, x:312, y:551,
      art: open => `<g stroke="#674365" stroke-width="1.4">
        ${open?`<rect x="-28" y="-43" width="56" height="24" rx="4" fill="#5b9fff"/>
          <path d="M-20 -23L-22 -38L-14 -37L-10 -47L-3 -39L6 -41L4 -31Z" fill="#ffe37e"/>
          <g transform="translate(12 -18) scale(.62)">${playItems.bear.art(false)}</g>`:""}
        <rect x="-27" y="-25" rx="4" width="54" height="24" fill="#84e7e0"/>
        <path d="M-19 -6V-20H18V-6Z" fill="#b2fcf7" stroke="none"/>
        ${open?"":'<rect x="-29" y="-31" width="58" height="10" rx="3" fill="#f985af"/>'}
        <rect x="-5" y="-24" width="10" height="9" rx="2" fill="#ffdf77"/></g>`
    },
    picnic: {
      name:"Picnic rug", decor:true, size:5.2, x:390, y:575, behind:true,
      art: sunny => `<g transform="translate(0 -14) scale(1 .38)" fill="${sunny?"#9ae7dc":"#ff95af"}" stroke-linecap="round">
        <rect x="-32" y="-29" width="64" height="58" rx="9" stroke="#724772" stroke-width="1.5"/>
        <path d="M-24 -27V27M-12 -27V27M0 -27V27M12 -27V27M24 -27V27" stroke="#fff7" stroke-width="6"/>
        <path d="M-29 -20H29M-29 -7H29M-29 7H29M-29 20H29" stroke="#fff7" stroke-width="7"/>
        <rect x="-29" y="-25" width="58" height="50" rx="6" stroke="#fff" stroke-dasharray="2 2" stroke-width="1" fill="none"/></g>`
    },

    bear: {
      name:"Pocket bear", action:"Cuddle", again:"Wake up",
      art: sleepy => `<g fill="#d79667" stroke="#6c3e48" stroke-width="2.5">
        <circle cx="-14" cy="-48" r="8"/><circle cx="14" cy="-48" r="8"/>
        <ellipse cy="-16" rx="16" ry="14"/><ellipse cy="-36" rx="21" ry="17"/>
        <circle cx="-13" cy="-7" r="7"/><circle cx="13" cy="-7" r="7"/>
        <ellipse cy="-31" rx="9" ry="6" fill="#ffe9c3" stroke="none"/>
        <path d="M-3 -34H3L0 -31Z" fill="#59334a"/>
        ${sleepy ? '<path d="M-14 -39q4 5 8 0M6 -39q4 5 8 0" fill="none"/>' : '<circle cx="-10" cy="-39" r="1.7"/><circle cx="10" cy="-39" r="1.7"/>'}
        <path d="M0 -17C-9 -28 -13 -13 0 -9C13 -13 9 -28 0 -17" fill="#ff6789" stroke="none"/></g>`
    },
    sundae: {
      name:"Sundae", action:"Taste", again:"Add scoops",
      art: eaten => `<g stroke="#713b58" stroke-width="2.5">
        ${eaten?"":'<circle cy="-42" r="13" fill="#ff9bcd"/><circle cy="-55" r="5" fill="#eb3767"/>'}
        <circle cx="-10" cy="-29" r="12" fill="#9cf4d2"/><circle cx="10" cy="-29" r="12" fill="#ffda92"/>
        <path d="M-23 -26H23Q21 -9 4 -9V-5L12 -2H-12L-4 -5V-9Q-21 -9 -23 -26Z" fill="#aae6ff"/>
        <path d="M-15 -21L-10 -15" stroke="white" stroke-linecap="round"/></g>`
    },
    lantern: {
      name:"Star lamp", action:"Light up", again:"Switch off",
      art: lit => `${lit?'<circle cy="-32" r="34" fill="#fff484" opacity=".38"/>':""}
        <path d="M-13 -3H13L6 -19H-6Z" fill="#976abf" stroke="#624271" stroke-width="3"/>
        <path fill="${lit?"#fffa7c":"#ebc4fc"}" stroke="#865696" stroke-width="2.5" stroke-linejoin="round" d="M0 -59L8 -42L27 -39L14 -26L17 -7L0 -16L-17 -7L-14 -26L-27 -39L-8 -42Z"/>
        <path d="M-9 -35v3m18 -3v3m-13 4q4 4 8 0" stroke="#642952" stroke-linecap="round" stroke-width="3" fill="none"/>`
    },
    camera: {
      name:"Camera", action:"Flash", again:"Reset",
      art: flash => `<rect x="-23" y="-35" rx="7" width="46" height="33" fill="#ff779b" stroke="#653454" stroke-width="3"/>
        <path fill="#653454" d="M-16 -35V-41H-5V-35Z"/>
        <circle cy="-18" r="11" fill="#604785" stroke="#fff" stroke-width="3"/><circle cx="-3" cy="-21" r="3" fill="#8ecaff"/>
        ${flash?'<path d="M16 -50L20 -39L31 -35L20 -31L16 -20L12 -31L1 -35L12 -39Z" fill="#fffba1" stroke="#ef9e2c" stroke-width="2"/>':""}`
    },

    cocoa: {
      name: "Hot cocoa", action: "Sip", again: "Refill",
      art: used => `<path d="M13 -27 Q34 -33 23 -14 L14 -10" fill="none" stroke="#b2d6d4" stroke-width="5"/>
        <path fill="#277476" d="M-19 -30H18L15 -5Q14 2 -13 -3Z"/><path fill="#80c5c0" d="M-17 -27L-13 -7L-8 -5L-10 -25Z"/>
        <ellipse cy="-29" rx="18" ry="6" fill="${used ? "#c2e0da" : "#653727"}" stroke="#ecf5ef" stroke-width="2"/>
        ${used ? "" : '<path d="M-6 -38 Q-11 -43 -5 -49 M4 -38 Q10 -44 5 -52" fill="none" stroke="white" stroke-opacity=".8" stroke-width="2.5"/>'}`
    },
    book: {
      name: "Storybook", action: "Open", again: "Close",
      art: open => open ? '<path fill="#81382a" d="M-29 -32H29V-2H-29Z"/><path fill="#fff1ca" d="M0 -28Q-10 -35 -26 -33V-5Q-10 -7 0 -2Q12 -7 26 -5V-33Q12 -35 0 -28"/><path stroke="#b28b62" fill="none" d="M0 -28V-3M-22 -26L-4 -23M-22 -20L-4 -17M-22 -14L-4 -11M5 -16L22 -19M5 -10L22 -13"/><circle cx="13" cy="-25" r="4" fill="#d68042"/>' :
        '<path fill="#732825" d="M-16 -43H15V-1H-16Z"/><path fill="#bd5141" d="M-11 -43H15V-5H-11Z"/><path fill="#ffdf8b" d="M1 -36L4 -29L11 -27L5 -21L6 -14L1 -18L-6 -14L-5 -21L-10 -27L-3 -29Z"/><path stroke="#fff1ca" stroke-width="3" d="M-13 -4H15"/>'
    },
    flowers: {
      name: "Tulips", action: "Bloom", again: "Close",
      art: bloom => `<path d="M0 -12L-10 -47M0 -12V-56M0 -12L11 -43" stroke="#36674b" stroke-width="3" fill="none"/>
        <path fill="#638b44" d="M0 -13Q-22 -25 -17 -37Q-5 -28 0 -13Q4 -35 19 -33Q16 -20 0 -13"/>
        ${[-10,0,11].map((x,i)=>`<path transform="translate(${x} ${[-43,-53,-40][i]}) scale(${bloom ? 1.2 : .65} 1)" fill="${["#f0b333","#e85a49","#ed847c"][i]}" d="M-7 -12L-3 -7L0 -13L3 -7L7 -12Q9 10 0 6Q-9 10 -7 -12"/>`).join("")}
        <path fill="#a54f32" d="M-12 -20H12L9 -1H-9Z"/><path fill="#dc8355" d="M-14 -23H14V-16H-14Z"/>`
    },
    ball: {
      name: "Basketball", action: "Bounce",
      art: () => '<circle cy="-24" r="23" fill="#ce6025"/><path d="M-18 -37Q3 -52 18 -33Q2 -38 -18 -24" fill="#e88840"/><path d="M-21 -33Q0 -25 21 -15M9 -45L-9 -3M-6 -46Q-2 -29 -21 -12M21 -37Q2 -22 6 -3" stroke="#492615" fill="none" stroke-width="1.8"/>'
    }
  };
  for (const id of snackSlots) {
    playItems[id]={name:"Pancakes", action:"Take a bite", art:()=>PocketArt.stack(GameAPI.state.snacks[id] || [])};
  }
  let carryingDrag = null;
  const itemState = id => GameAPI.state.playItems?.[id] || { place: "bag" };
  function itemMarkup(id) {
    const item = playItems[id], state = itemState(id);
    const shape = item.decor ? "" : '<rect x="-32" y="-60" width="64" height="66" fill="transparent"/>';
    return `<g data-item="${id}"><title>${item.name}</title>${shape}
      <g class="toy-art">${inHand(state.place) ? "" : '<ellipse rx="22" ry="4" fill="#1c130e" opacity=".24"/>'}${item.art(state.used)}</g></g>`;
  }
  const inHand = place => place==="hand" || place.startsWith("cast-");
  function handTransform(place) {
    if (!illustrated()) return "translate(304 372) scale(1.65)";
    const n = place==="hand" ? playerReaction : GameAPI.state.cast[place.slice(5)]?.reaction;
    const pose = POSES.find(p=>p.id===(n ? reactions[n][2] : place==="hand" ? GameAPI.state.pose : "stand"));
    const [a,b]=(pose?.right || [16,10]).map(v=>v*Math.PI/180);
    const x=261+60*Math.sin(a)+63*Math.sin(b), y=321+60*Math.cos(a)+63*Math.cos(b);
    const angle=(pose?.tilt || 0)*Math.PI/180;
    return `translate(${210+(x-210)*Math.cos(angle)-(y-420)*Math.sin(angle)} ${445+(x-210)*Math.sin(angle)+(y-420)*Math.cos(angle)}) scale(2.35)`;
  }
  function drawItems() {
    document.querySelectorAll("#world-svg [data-item],#inside-svg [data-item]").forEach(el => el.remove());
    const hand = $(inside ? "#if-player" : "#player-facing");
    if (!hand) return;
    // The small play pieces stay reachable on top of the larger scenery.
    for (const id of Object.keys(playItems).sort((a,b)=>(playItems[b].size || 1)-(playItems[a].size || 1))) {
      const item = itemState(id);
      if (inHand(item.place)) {
        const owner = item.place === "hand" ? hand : positions.get(item.place.slice(5))?.node;
        if (!owner) continue;
        owner.insertAdjacentHTML("beforeend", itemMarkup(id));
        owner.lastElementChild.setAttribute("transform", handTransform(item.place));
      } else if (inside && item.place === inside.id && Number.isFinite(item.x) && Number.isFinite(item.y)) {
        const layer = playItems[id].behind ? $("#inside-svg [data-companion]") || $("#if-player") : $("#if-marks");
        layer.insertAdjacentHTML("beforebegin", itemMarkup(id));
        layer.previousElementSibling.setAttribute("transform", `translate(${item.x} ${item.y}) scale(${playItems[id].size || 1})`);
      }
    }
  }
  function moveItem(id, place, x, y, used = !!itemState(id).used) {
    const state = GameAPI.state;
    const items = { ...state.playItems };
    if (inHand(place)) {
      for (const key of Object.keys(items)) {
        if (items[key].place === place) items[key] = { ...items[key], place: "bag" };
      }
    }
    items[id] = { used, place, x, y };
    state.playItems = items;
    GameAPI.save(); drawItems();
  }
  function useItem(id) {
    const item = itemState(id);
    if (!playItems[id].decor && !inHand(item.place)) { moveItem(id, "hand"); return; }
    if (snackSlots.includes(id)) { tasteStack(id); return; }
    if (id === "ball") {
      const art = $('[data-item="ball"] .toy-art');
      art?.animate?.([{transform:"translateY(0)"},{transform:"translateY(124px)",offset:.44},{transform:"translateY(0)"}], {duration:540,easing:"ease-in-out"});
    } else {
      item.used = !item.used;
      if (item.used && ["cocoa","sundae","bear"].includes(id)) {
        const expression = id==="bear" ? 3 : 2;
        if (item.place==="hand") playerReaction=expression;
        else GameAPI.state.cast[item.place.slice(5)].reaction=expression;
        redrawActors();
      } else drawItems();
      GameAPI.save();
    }
    sfx.hit();
  }
  function openBag(decor = false) {
    const held = Object.keys(playItems).find(id => itemState(id).place === "hand");
    const canDecorate = inside && inside.id !== "kingNorth";
    const visible = Object.entries(playItems).filter(([id,item])=>
      !!item.decor===decor && (!snackSlots.includes(id) || GameAPI.state.snacks[id]?.length));
    const rows = visible.map(([id, item]) => {
      const place = itemState(id).place;
      const label = decor ? (place === inside.id ? "Pack up" : "Place") : place === "hand" ? "Put away" : place === "bag" ? "Hold" : inHand(place) ? "From "+place.slice(5) : "Bring here";
      return `<button data-pack="${id}"><svg viewBox="-36 -68 72 74" aria-hidden="true">${item.art(itemState(id).used)}</svg>
        <b>${item.name}</b><small>${label}</small></button>`;
    });
    const action = held && (itemState(held).used ? playItems[held].again : playItems[held].action);
    showModal(`<div class="result"><h2>My bag</h2>
      ${canDecorate ? `<div class="bag-tabs"><button class="pill ${decor?"":"on"}" id="toys-page">Toys</button>
        <button class="pill ${decor?"on":""}" id="decor-page">Decorate</button></div>` : ""}
      <p class="mini-sub">${decor ? "Drag decorations into place. Tap to change them or drag back to the Bag." :
        "Tap to hold or use a toy. Drag it to a friend, a table or the floor."}</p>
      <div class="bag-grid">${rows.join("")}</div>
      ${held && !decor ? `<button class="big-btn" id="use-held">${action} · ${playItems[held].name}</button>` : ""}</div>`);
    if (canDecorate) {
      $("#toys-page").onclick = () => openBag(false);
      $("#decor-page").onclick = () => openBag(true);
    }
    for (const button of document.querySelectorAll("[data-pack]")) button.onclick = () => {
      const id = button.dataset.pack;
      const prop = playItems[id];
      if (prop.decor) {
        const x = $("#inside-svg").viewBox.baseVal.x;
        moveItem(id, itemState(id).place === inside.id ? "bag" : inside.id, Math.max(0,x)+prop.x, prop.y);
      } else moveItem(id, held === id ? "bag" : "hand");
      closeModal();
    };
    if (held && !decor) $("#use-held").onclick = () => { closeModal(); useItem(held); };
  }
  function grabItem(e, node) {
    const svg = e.currentTarget;
    carryingDrag = { id: node.dataset.item, room: inside, svg, node, x: e.clientX, y: e.clientY, pointer: e.pointerId };
    svg.setPointerCapture(e.pointerId);
    e.preventDefault();
  }
  function slideItem(e) {
    const d = carryingDrag;
    if (!d || d.pointer !== e.pointerId || d.room !== inside) return;
    if (!d.moved && Math.hypot(e.clientX-d.x, e.clientY-d.y) < 7) return;
    const pt = scenePoint(e, d.svg);
    if (!pt) return;
    if (!d.moved) { d.svg.appendChild(d.node); d.moved = true; }
    const size=playItems[d.id].size;
    const margin=size ? size*30 : 26;
    if (size && !d.offset) {
      const start=scenePoint({clientX:d.x,clientY:d.y}, d.svg);
      d.offset={x:itemState(d.id).x-start.x, y:itemState(d.id).y-start.y};
    }
    d.px = Math.max(margin, Math.min(castWidth()-margin, pt.x+(d.offset?.x || 0)));
    d.py = Math.max(size ? (d.id==="picnic" ? 445 : 220+size*45) : 165, Math.min(590, pt.y+(d.offset?.y ?? 20)));
    d.node.setAttribute("transform", `translate(${d.px} ${d.py}) scale(${size || castScale() * 2.35})`);
  }
  function recipient(d) {
    const k=castScale();
    let target=null, distance=154*k;
    for (const [place,x,y] of [["hand",heroX(),inside?.feetY ?? FEET], ...Array.from(positions,([name,p])=>["cast-"+name,p.x,p.y])]) {
      if (Math.abs(d.px-x)<distance && d.py>y-545*k && d.py<y-55*k) {
        target=place; distance=Math.abs(d.px-x);
      }
    }
    return target;
  }
  function dropItem(e) {
    const d = carryingDrag;
    if (!d || d.pointer !== e.pointerId) return;
    carryingDrag = null;
    if (e.type !== "pointerup" || d.room !== inside || !$("#modal").hidden) { drawItems(); return; }
    if (!d.moved) { useItem(d.id); return; }
    const bag = $("#open-bag").getBoundingClientRect();
    if (e.clientX>=bag.left && e.clientX<=bag.right && e.clientY>=bag.top && e.clientY<=bag.bottom) {
      moveItem(d.id,"bag"); sfx.hit(); return;
    }
    if (playItems[d.id].decor) { moveItem(d.id,inside.id,d.px,d.py); return; }
    const owner = recipient(d);
    if (owner) {
      const feet = owner==="hand" ? inside?.feetY ?? FEET : positions.get(owner.slice(5)).y;
      moveItem(d.id,owner);
      if (snackSlots.includes(d.id) && d.py<feet-290*castScale()) tasteStack(d.id);
      else sfx.hit();
    }
    else if (inside && inside.id!=="kingNorth") moveItem(d.id,inside.id,d.px,Math.max(222,Math.min(555,d.py)));
    else drawItems();
  }

  function updateInsidePlayer() {
    /* Both guests at a shared table sit on the same floor plane. */
    const seat = GameAPI.state.pose === "sit" && seatedTableSeat();
    const depth = seat ? TABLE_SPOTS[seat.room].depth : 0;
    const k = inside.id === "kingNorth" ? SCALE : ROOM_SCALE * roomK(depth);
    const s = k * inside.dir;
    const tx = inside.px - k * inside.dir * 210;
    const ty = (seat ? roomY(0, depth) : inside.feetY ?? IFEET) - k * 590;
    const g = document.querySelector("#if-player");
    if (g) g.setAttribute("transform", `translate(${tx} ${ty}) scale(${s} ${k})`);
  }

  /* the last label must not follow you through a door */
  function clearPrompt() { cancelWalk(); promptFor = null; $("#prompt").hidden = true; }

  let wideView = 0;
  function frameInside(dt, walking) {
    const speed = inside.id === "kingNorth" ? walkSpeed(dt) : 280;
    let moving = walking || !!(drag && drag.moved);
    /* prompt 15: seated at Morty's booth, you stay seated — the wings come to you */
    const mortySeated = inside.id === "mortys" && GameAPI.state.pose === "sit";
    /* prompt 17: sharing a two-top, you stay at your chair — pinned to it every frame */
    const seat17 = GameAPI.state.tableSeat;
    const tableSeated = GameAPI.state.pose === "sit" && seat17 && TABLE_SPOTS[seat17.room] && seat17.room === inside.id;
    if (tableSeated) inside.px = TABLE_SPOTS[seat17.room].playerX;
    if (walking || keys.left || keys.right || tableSeated || mortySeated) inside.feetY=IFEET;
    if (!mortySeated && !tableSeated && keys.left) { inside.px -= speed * dt; inside.dir = -1; moving = true; }
    if (!mortySeated && !tableSeated && keys.right) { inside.px += speed * dt; inside.dir = 1; moving = true; }
    const roomW = (INTERIORS[inside.id] && INTERIORS[inside.id].width) || 780;
    inside.px = Math.max(46, Math.min(roomW - 46, inside.px));
    if (roomW > 780) { /* wide room: scroll the viewBox so the player stays centred */
      if (fitDirty || !wideView) { /* fill the window, whatever its shape */
        const el = $("#inside-svg");
        wideView = Math.max(780, Math.min(2100, Math.round(640 * (el.clientWidth || 780) / (el.clientHeight || 640))));
        fitDirty = false;
      }
      const vw = Math.min(wideView, roomW), camX = Math.max(0, Math.min(roomW - vw, inside.px - vw / 2));
      $("#inside-svg").setAttribute("viewBox", `${camX.toFixed(1)} 0 ${vw} 640`);
      if (inside.id === "kingNorth") {
        syncArt($("#inside-svg .art-strip"), KING_N_X0 + camX, KING_N_X0 + camX + vw);
        $("#inside-svg .kn-sky").setAttribute("transform", `translate(${camX.toFixed(1)} 0)`);
      }
    } else if (fitDirty || !wideView) { /* on a wide, low screen, trim ceiling and floor so the room still reaches both edges */
      const el = $("#inside-svg"), tall = el.clientWidth ? Math.max(490, Math.min(640, ROOM_W * el.clientHeight / el.clientWidth)) : 640;
      const top = (640 - tall) * 0.72;
      el.setAttribute("viewBox", tall < 640 ? `${ROOM_X} ${top.toFixed(1)} ${ROOM_W} ${tall.toFixed(1)}` : "0 0 780 640");
      /* where the toolbar floats over the room, hang the markers just below it */
      const under = $(".world-topbar").getBoundingClientRect().bottom - el.getBoundingClientRect().top, y = top + (under + 14) * tall / (el.clientHeight || tall);
      $("#if-marks").setAttribute("transform", `translate(0 ${under > 0 ? Math.max(0, y - 126).toFixed(1) : 0})`);
      wideView = 1; fitDirty = false;
    }
    const bob = document.querySelector("#if-bob");
    if (bob) bob.classList.toggle("walk", moving);
    updateInsidePlayer();
    let best = null, bd = 52;
    /* prompt 17: while seated at a shared table, your table is always in reach */
    const vspot = seatedTablePrompt();
    if (vspot && Math.abs(inside.px - vspot.x) < 52) best = vspot;
    else for (const h of inside.hotspots) { const d = Math.abs(inside.px - h.x); if (d < bd) { bd = d; best = h; } }
    const pr = $("#prompt");
    const label = trip ? (trip.choice ? trip.choice.emoji + " " + trip.choice.label : null) : best ? `${best.emoji} ${best.label} — press E` : null;
    if (label !== promptFor) {
      promptFor = label;
      const marks = $("#if-marks").children;
      for (let i = 0; i < marks.length; i++) marks[i].setAttribute("color", inside.hotspots[i] === best ? "#145b4d" : "transparent");
      if (label) { pr.textContent = label; pr.hidden = false; } else { pr.hidden = true; }
    }
  }

  /* prompt 7: where a shop room on King Street North returns to when you step out */
  let kingNorthAt = null;

  /* ================= the realistic rooms =================
     Each room is a picture in art/rooms/, baked from a 3D model by scripts/street/rooms.py. It is wider than
     the 780 the hotspots use, so a wide screen shows the whole room. Windows and glass doors are see-through:
     the street's own sky, weather and season are drawn behind them. Anything that changes is drawn on top. */
  const ROOM_X = -303, ROOM_W = 1386;
  /* the 3D camera: 157 px per metre on the player's line, 8.5 m away, eyes at 1.45 m */
  const roomK = (depth) => 8.5 / (8.5 + depth), roomY = (z, depth) => 332.35 + (1.45 - z) * 157 * roomK(depth);

  function roomPic(name) { return `<image class="room-pic" href="art/rooms/${name}.webp${ART_QUERY}" x="${ROOM_X}" width="${ROOM_W}" height="640"/>`; }

  /* the point across King Street from x, worked out from the zebra crossings on either side of it (null off King) */
  function acrossKing(x) {
    if ((x > 8100 && x < 8720) || (x > 11740 && x < 13600)) return null; /* these front on Regina Street */
    if (x >= 13600 && x < 14315) return 11725 - (14315 - x) * 0.27; /* 95 King St S faces Words Worth's block */
    const c = SPOTS.filter((s) => s.game === "cross" && s.label.startsWith("Cross King")).sort((a, b) => a.x - b.x);
    for (let i = 1; i < c.length; i++) {
      const a = c[i - 1], b = c[i];
      if (x >= a.x && x <= b.x && a.to > b.to) return a.to + (x - a.x) / (b.x - a.x) * (b.to - a.to);
    }
    return null;
  }

  /* what you see through the glass */
  function roomView(ground = true) {
    const st = GameAPI.state, m = st.skyMode || "day", sky = st.night ? "night" : st.rain ? "grey" : m !== "day" ? m : st.winter ? "winter" : "day";
    let bits = "";
    if (st.rain) for (let i = 0; i < 90; i++) { const x = ROOM_X + (i * 197) % ROOM_W, y = 90 + (i * 89) % 330; bits += `<line class="drop" x1="${x}" y1="${y}" x2="${x - 3}" y2="${y + 18}" stroke="#dbe7f0" stroke-width="1.2" opacity=".6" style="animation-duration:.7s;animation-delay:-${(i * 0.13 % 0.7).toFixed(2)}s"/>`; }
    if (st.winter) for (let i = 0; i < 90; i++) bits += `<circle class="flake" cx="${ROOM_X + (i * 173) % ROOM_W}" cy="${(i * 97) % 460}" r="${1.2 + i % 3 * 0.6}" fill="#fff" opacity=".9" style="animation-duration:${7 + i % 6}s;animation-delay:-${(i * 1.37 % 10).toFixed(1)}s"/>`;
    const glass = ground ? `<linearGradient id="room-glass" x2=".8" y2="1">
      <stop stop-color="#d9edff" stop-opacity=".18"/><stop offset=".55" stop-color="#f5faff" stop-opacity=".04"/>
      <stop offset="1" stop-color="#96abc5" stop-opacity=".18"/></linearGradient>
      <rect x="${ROOM_X}" width="${ROOM_W}" height="640" fill="url(#room-glass)"/>` : "";
    return `<clipPath id="room-clip"><rect x="${ROOM_X}" width="${ROOM_W}" height="640"/></clipPath><g class="room-view" visibility="hidden" clip-path="url(#room-clip)"><rect x="${ROOM_X}" width="${ROOM_W}" height="640" fill="url(#sky-${sky})"/>${sprite("skyline", ROOM_X, 118, SKYLINE_W, 319)}${ground ? roomStreet() : ""}${bits}${glass}</g>`;
  }

  /* the far sidewalk: what really stands across King Street, about 25 m away, lined up with the door at x 84. Elsewhere, trees and a lawn */
  function roomStreet() {
    const k = 0.8, top = 392 - 560 * k, mood = streetMood(), at = acrossKing(player.x), road = { day: "#494f58", night: "#27201c", winter: "#737a84", winternight: "#2c2a30" }[mood];
    if (at == null) {
      const band = (y, h, fill) => `<rect x="${ROOM_X}" y="${y}" width="${ROOM_W}" height="${h}" fill="${fill}"/>`, lawn = { day: ["#8ba368", "#5f7d3e"], night: ["#1d2530", "#232b22"], winter: ["#dfe8ef", "#f3f7fa"], winternight: ["#4a5470", "#69738c"] }[mood];
      const grass = `<linearGradient id="far-lawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lawn[0]}"/><stop offset="1" stop-color="${lawn[1]}"/></linearGradient>`;
      const trees = GameAPI.state.winter ? "" : sprite("proj-trees", -128, 77, 520, 358) + sprite("proj-trees", 420, 124, 450, 310);
      if (player.x > ROAD_END) return grass + band(386, 254, "url(#far-lawn)") + trees; /* in the park */
      return grass + band(386, 40, "url(#far-lawn)") + trees + band(424, 17, { day: "#b9b3a8", night: "#57493c", winter: "#d5dce3", winternight: "#6b6e80" }[mood]) + band(441, 3, "rgba(0,0,0,.35)") + band(443, 197, road);
    }
    let out = `<rect x="${ROOM_X}" y="440" width="${ROOM_W}" height="200" fill="${road}"/>`;
    for (let i = Math.floor((at - 490) / 1040); i * 1040 < at + 1250; i++) out += `<image href="${streetTile(mood, (i + TILE_N) % TILE_N)}" x="${(84 + (i * 1040 - at) * k).toFixed(1)}" y="${top}" width="${1040 * k + 0.6}" height="${640 * k}"/>`;
    return out;
  }

  /* people at work: [x, depth, height of the counter in front of them (0 = none), depth of its front edge, look: a number for a townsperson, or a full look] */
  const ROOM_STAFF = {
    commstudies: [[411, 2.3, 0.98, 2.12, SYLVIA]], dawb: [[520, 1.9, 0, 0, STUDENT]],
    seven: [[652, 2.3, 1.05, 2.05, 21]], hotel: [[345, 2.35, 1.08, 2.15, 34]], watami: [[430, 2.5, 1.22, 2.2, 27]], daldongnae: [[598, 2.6, 0.92, 2.45, 23]], timhortons: [[596, 2.3, 1.05, 2.05, 25]],
    starbucks: [[598, 2.3, 1.05, 2.05, 28]], princessTwin: [[170, 2.1, 1.1, 1.7, 29], [667, 2.3, 1.08, 2.1, 32]], library: [[238, 2.35, 1.02, 2.15, 33]], ethels: [[532, 2.3, 1.08, 2.1, 31]], roost: [[352, 2.3, 1.1, 2.1, 24], [414, 2.35, 1.1, 2.1, 30]],
    secondcup: [[212, 2.3, 1.05, 2.05, 35]], madras: [[212, 2.45, 0.98, 2.15, 57]], crown: [[228, 2.3, 1.1, 2.1, 36]], rosies: [[238, 2.35, 1.0, 2.05, 37]], plutus: [[238, 2.3, 1.0, 2.05, 22]], loloan: [[232, 2.3, 1.1, 2.1, 38]], leeandme: [[538, 2.25, 1.0, 2.0, 39]],
    midnightrun: [[290, 2.3, 1.05, 2.05, 40]], oldfirehall: [[392, 2.3, 1.05, 2.05, 41]], abeerb: [[222, 2.3, 1.1, 2.1, 42]], mortys: [[535, 2.45, 1.08, 2.3, 43]], wordsworth: [[566, 2.35, 1.0, 2.1, 44]], carryon: [[752, 2.3, 1.0, 2.05, 24]], poppy: [[560, 2.3, 1.05, 2.05, 45]],
    caesar1858: [[300, 2.3, 1.1, 2.1, 46]], rebel: [[752, 2.3, 1.0, 2.05, 47]], shop: [[738, 2.3, 1.02, 2.05, 48]], fourall: [[566, 2.3, 1.05, 2.05, 49]], longhaul: [[246, 1.9, 0, 0, 50]], macgregor: [[330, 2.2, 0, 0, 51]], books: [[395, 1.9, 0, 0, 52]], cityhall: [[390, 2.45, 0.98, 1.95, 53]],
  };
  function roomStaff(id) {
    return (ROOM_STAFF[id] || []).map(([x, depth, counter, front, look], i) => {
      const top = counter ? roomY(counter, front) : 640;
      return `<clipPath id="staff-${id}-${i}"><rect x="${x - 90}" y="0" width="180" height="${top.toFixed(1)}"/></clipPath><g clip-path="url(#staff-${id}-${i})">${standing(typeof look === "object" ? look : { ...npcState(look), eyes: 0, mouth: 0 }, x, roomY(0, depth), "stand", ROOM_SCALE * roomK(depth))}</g>`;
    }).join("");
  }

  /* sharp lettering on the back wall: x in metres from the middle, z up from the floor. [x, z, size, words, colour, anchor, widest] */
  function wallText(rows) {
    return `<g font-family="Montserrat, 'Trebuchet MS', Arial, sans-serif" font-weight="600">${rows.map(([x, z, size, words, fill, anchor = "middle", widest = 999]) => {
      const long = words.replace("&amp;", "&").length * size * 0.56 > widest ? ` textLength="${widest}" lengthAdjust="spacingAndGlyphs"` : "";
      return `<text x="${(390 + x * 157 * roomK(2.9)).toFixed(1)}" y="${(roomY(z, 2.9) + size * 0.36).toFixed(1)}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${long}>${words}</text>`;
    }).join("")}</g>`;
  }

  /* the little things in a room that change */
  const ROOM_LIVE = {
    /* the nameplate stands on the front desk, so it goes over the person behind it */
    commstudies: () => wallText(["Media &amp; communication history", "Media &amp; cultural theory", "Visual communication", "Global communication", "Cultural &amp; creative industries", "Digital media studies"].map((t, i) => [2.067, 2.06 - i * 0.19, 7.8, t, "#3b3344", "middle", 128])) + `<g transform="translate(413 388)" text-anchor="middle" font-family="Montserrat, 'Trebuchet MS', Arial, sans-serif"><rect x="-49" y="-11" width="98" height="21" rx="1.5" fill="#4a3020"/><rect x="-46.5" y="-9" width="93" height="17" fill="#f3ead2"/><text y="-.6" font-size="9.4" font-weight="bold" fill="#2a1a4a" textLength="80" lengthAdjust="spacingAndGlyphs">SYLVIA HOANG</text><text y="5.8" font-size="4.8" font-weight="bold" fill="#5a4a3a" textLength="56" lengthAdjust="spacingAndGlyphs">PROGRAM ASSISTANT</text></g>`,
    /* the Faculty of Arts timeline, and who is where in the building */
    dawb: () => wallText([[-1.25, 2.49, 7.6, "CELEBRATING 100 YEARS", "#f2c65c"],
      ...[["1924", "Waterloo College"], ["1960", "Waterloo Lutheran University"], ["1970", "This building opens"], ["1973", "Wilfrid Laurier University"], ["1996", "Named for Dr. Alvin Woods"], ["2007", "Renovated top to bottom"]].flatMap(([y, t], i) => [[-1.74, 2.2 - i * 0.24, 9.4, y, "#f2c65c", "start"], [-1.5, 2.2 - i * 0.24, 6.6, t, "#f6f1fd", "start", 104]]),
      ...[["Faculty of Arts", "5-106"], ["Communication Studies", "3-134"], ["Quiet study rooms", "3 to 5"], ["Graduate Admissions", "1-102"], ["Hawk Shop", "1"]].flatMap(([t, n], i) => [[2.49, 2.08 - i * 0.2, 7.4, t, "#3b3344", "start", 82], [3.41, 2.08 - i * 0.2, 7.4, n, "#472a78", "end"]])]),
    /* the grill at your table */
    daldongnae: () => `<g id="bbq-meat" transform="translate(94 105) scale(.75)">${bbqGrillArt()}</g>`,
    /* Morty's: the booth scene — friends on the far bench, your wings on the table */
    mortys: () => mortysBoothArt(),
    /* the Uptown Collection on its shelves */
    shop: () => [["uptownCap", "🧢", 660, 270], ["tote", "👜", 716, 270], ["scarf", "🧣", 688, 324]].map(([id, emoji, x, y]) => GameAPI.state.unlocked.includes(id)
      ? `<text x="${x}" y="${y - 6}" text-anchor="middle" font-size="26">${emoji}</text>` : `<text x="${x}" y="${y - 6}" text-anchor="middle" font-size="22" opacity=".45">🔒</text>`).join(""),
    /* tonight's real listings, on the lit board and under the poster cases */
    princessTwin: () => {
      let films = [];
      try { films = (princessData.today && princessData.today.twin && princessData.today.twin.films) || []; } catch (e) { films = []; }
      const fit = (t, n) => (t.length > n ? t.slice(0, n - 1) + "…" : t), line = (t, y, size, per, fill, weight) => `<text x="284" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" textLength="${Math.min(88, t.length * per).toFixed(0)}" lengthAdjust="spacingAndGlyphs">${t}</text>`;
      return `<g font-family="Oswald, 'Arial Narrow', Arial, sans-serif" text-anchor="middle">${films.slice(0, 3).map((f, i) => line(fit(f.title || "", 24).toUpperCase(), 230 + i * 33, 10, 5.2, "#ffe2a0", "bold") + line((f.times || []).slice(0, 3).join(" · "), 241 + i * 33, 8, 4, "#fff8e6", "normal")).join("")}
        ${films[1] ? `<text x="530" y="334" font-size="6.5" font-weight="bold" fill="#2a1a14">${fit(films[1].title || "", 12).toUpperCase()}</text>` : ""}</g>`;
    },
  };

  /* Only filter the static shell. Daylight spills in where the render has
     holes for glazing. At night let the brightest bulbs glow instead. */
  function roomLight(shell) {
    const st = GameAPI.state;
    const tint = st.rain ? "#c4d9ee" : st.skyMode === "golden" ? "#ffbc71" : st.skyMode === "dawn" ? "#ffc6b6" : st.winter ? "#d5eaff" : "#fff4cd";
    const sources = st.night
      ? `<feColorMatrix in="SourceGraphic" values="0 0 0 0 1  0 0 0 0 .71  0 0 0 0 .38  2 4 1 0 -6.08"/>`
      : `<feFlood flood-color="${tint}" flood-opacity="${st.rain ? .17 : .34}"/>
         <feComposite in2="SourceAlpha" operator="out"/>`;
    return `<defs><filter id="room-light" filterUnits="userSpaceOnUse" x="${ROOM_X}" y="0" width="${ROOM_W}" height="640" color-interpolation-filters="sRGB">
      ${sources}
      <feGaussianBlur stdDeviation="${st.night ? 12 : 34}" result="spill"/>
      <!-- Local contrast brings out the grain of wood and fabric in the baked room. -->
      <feGaussianBlur in="SourceGraphic" stdDeviation="1.6" result="soft"/>
      <feComposite in="SourceGraphic" in2="soft" operator="arithmetic" k2="1.38" k3="-.38"/>
      <feColorMatrix type="saturate" values=".89"/>
      <feComponentTransfer>
        <feFuncR type="table" tableValues="${st.night ? '.02 .16 .34 .63 1' : '.02 .17 .45 .8 1'}"/>
        <feFuncG type="table" tableValues="${st.night ? '.025 .14 .30 .53 .99' : '.026 .18 .45 .78 .99'}"/>
        <feFuncB type="table" tableValues="${st.night ? '.055 .16 .31 .49 .94' : '.046 .21 .46 .76 .96'}"/>
      </feComponentTransfer>
      <feMerge><feMergeNode/><feMergeNode in="spill"/></feMerge>
    </filter></defs><g filter="url(#room-light)">${shell}</g>`;
  }

  /* one ordinary room: view, picture, people, moving parts */
  function bakedRoom(id) {
    return roomView() + roomLight(roomPic(id)) + roomFill(roomStaff(id) + (ROOM_LIVE[id] ? ROOM_LIVE[id]() : ""));
  }

  /* ----- 85 Albert St: bare white walls and four floors are separate pictures, so the paint, the floor
     and every piece of furniture stay the player's choice ----- */
  const HOME_WALL = [-148.5, 145.1, 928.5, 502.1]; /* the back wall on screen */
  function homePaint(wl) {
    const [x0, y0, x1, y1] = HOME_WALL;
    let pat = "";
    if (wl.pat === "dots") for (let y = y0 + 22; y < y1; y += 44) for (let x = x0 + 22; x < x1; x += 44) pat += `<circle cx="${x}" cy="${y}" r="4.6" fill="${wl.a}" opacity=".75"/>`;
    else if (wl.pat === "stripes") for (let x = x0 + 8; x < x1; x += 38) pat += `<rect x="${x}" y="${y0}" width="17" height="${y1 - y0}" fill="${wl.a}" opacity=".6"/>`;
    /* the front door, the window and the back door stay clear */
    const glassy = [[84, 0.95, 0, 2.47], [505, 1.0, 0.95, 2.35], [392, 0.8, 0, 2.47]].map(([x, w, z0, z1]) => { const h = w / 2 * 157 * roomK(2.9); return `M${x - h} ${roomY(z1, 2.9).toFixed(1)}H${x + h}V${roomY(z0, 2.9).toFixed(1)}H${x - h}Z`; }).join("");
    return `<clipPath id="home-walls"><path clip-rule="evenodd" d="M${x0} ${y0}H${x1}V${y1}H${x0}Z${glassy}M${x0} ${y0}L-1656 -379V977L${x0} ${y1}ZM${x1} ${y0}L2436 -379V977L${x1} ${y1}Z"/></clipPath>
      <g class="home-paint" clip-path="url(#home-walls)"><rect x="${ROOM_X}" width="${ROOM_W}" height="640" fill="${wl.c}"/>${pat}</g>`;
  }
  function homeFloorMainSvg() {
    const st = GameAPI.state, r = st.room || { wall: 0, floor: 0, items: [] }, has = (id) => (r.items || []).includes(id);
    const layer = (id) => roomPic("home-" + id);
    const shell = `<g class="home-shell">${layer("f" + (FLOORS[r.floor] ? r.floor : 0))}${homePaint(WALLS[r.wall] || WALLS[0])}</g>` + (has("rug") ? layer("rug") : "") + layer("base") +
      ["art", "records", "fishtank"].filter(has).map(layer).join("") + (st.done.familyPortrait ? layer("portrait") : "") +
      ["lamp", "sofa"].filter(has).map(layer).join("") + layer(st.done.tree ? "treelit" : "tree") + ["plant", "tv"].filter(has).map(layer).join("");
    return roomView() + roomLight(shell) + roomFill(
      (st.pet ? `<ellipse cx="664" cy="589" rx="54" ry="14" fill="url(#figShadow)"/><ellipse cx="664" cy="588" rx="40" ry="10" fill="#774231"/><ellipse cx="664" cy="585" rx="33" ry="7.5" fill="#d8bd90"/><g transform="translate(664 586) scale(.62)">${lit(dogSvg("ifdog"), [-60, -120, 130, 130])}</g>` : "") + (st.mystery && st.mystery.guess ? mysteryPageSvg() : ""));
  }

  /* prompt 11: the ending of the missing-page mystery hangs framed on the back wall */
  function mysteryPageSvg() {
    const g = GameAPI.state.mystery.guess;
    const art = g === "kite"
      ? `<text x="620" y="330" text-anchor="middle" font-size="24">🪁</text><path d="M620 340 q8 12 0 20" stroke="#e0576e" stroke-width="2" fill="none"/>`
      : g === "wind"
      ? `<text x="620" y="322" text-anchor="middle" font-size="20">🌬️</text><path d="M592 334 q14 -6 28 0 q14 6 28 0 M592 346 q14 -6 28 0 q14 6 28 0 M592 358 q14 -6 28 0" stroke="#4cc9f0" stroke-width="2.5" fill="none"/>`
      : `<text x="620" y="326" text-anchor="middle" font-size="22">📖</text><ellipse cx="601" cy="344" rx="10" ry="6" fill="#7fc8e8" opacity=".5"/><ellipse cx="637" cy="352" rx="12" ry="7" fill="#7fc8e8" opacity=".45"/>`;
    const cap = g === "kite" ? "the picnic page" : g === "wind" ? "wind's errand" : "relic, water-stained";
    return `<g class="mystery-page">
      <rect x="572" y="275" width="96" height="110" rx="4" fill="#7a5c48" stroke="#5d4433" stroke-width="3.5"/>
      <rect x="580" y="283" width="80" height="94" rx="2" fill="#fffdf5" stroke="#d9c4a4" stroke-width="1.5"/>
      ${art}
      <text x="620" y="372" text-anchor="middle" font-family="Georgia, serif" font-size="7.5" fill="#7a5c48">${cap}</text>
    </g>`;
  }
  function homeInteriorSvg() {
    const st = GameAPI.state, f = st.houseFloor || "main";
    if (f === "two" || f === "three") return bakedRoom(st.houseRoom || (f === "two" ? "up2" : "up3"));
    return f === "base" ? bakedRoom("basement") : homeFloorMainSvg();
  }

  /* the yard behind the house has a picture for each mood, and the garden grows in two steps */
  function backyardSvg() {
    const st = GameAPI.state;
    return roomView(false) + roomPic("backyard-" + streetMood()) + (st.done.garden ? roomPic("backyard-" + (st.done.harvest ? "harvest" : "garden")).replace('class="room-pic"', `class="room-pic${st.night ? " dusk" : ""}"`) : "");
  }

  /* the ION: Uptown slides past the windows */
  function ionInteriorSvg() {
    const mood = streetMood(), tiles = [18, 19, 20, 21], w = 468;
    const town = (dx) => tiles.map((t, i) => `<image href="${streetTile(mood, t)}" x="${dx + i * w}" y="142" width="${w + 0.6}" height="288"/>`).join("");
    return roomView(false) + `<g clip-path="url(#room-clip)"><g class="ion-town">${town(ROOM_X)}${town(ROOM_X + tiles.length * w)}</g></g>` + roomLight(roomPic("ion"));
  }

  function roomFill(art) {
    return art && GameAPI.state.night ? `<g style="filter:brightness(.78) sepia(.14)">${art}</g>` : art;
  }

  /* Diffuse contact on the floor and a fading reflection of the actual shoes on hard surfaces. */
  function roomFooting(id) {
    const st = GameAPI.state, carpet = id === "home" && st.houseFloor === "main" && st.room && (st.room.floor === 2 || st.room.items?.includes("rug"));
    const reflection = carpet || id === "commstudies" || seatedTableSeat() ? "" : `
      <linearGradient id="if-shine" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <mask id="if-floor" maskUnits="userSpaceOnUse" x="60" y="590" width="300" height="125">
        <rect x="60" y="590" width="300" height="125" fill="url(#if-shine)"/>
      </mask>
      <g mask="url(#if-floor)"><use href="#if-bob" transform="translate(0 1180) scale(1 -1)" style="filter:blur(5px)"/></g>`;
    return reflection + `<g fill="url(#figShadow)">
      <ellipse cx="210" cy="589" rx="116" ry="23"/>
      <ellipse cx="181" cy="588" rx="42" ry="10"/>
      <ellipse cx="239" cy="588" rx="42" ry="10"/>
    </g>`;
  }

  function drawRoom() {
    const plan = $("#historic-plan");
    plan.hidden = !Object.hasOwn(carnegiePlan, inside.id);
    if (!plan.hidden) {
      plan.textContent = "Floor plan · " + carnegiePlan[inside.id];
      plan.onclick = openCarnegiePlan;
    }
    const { id, hotspots } = inside, outdoors = id === "kingNorth";
    const playerArt = `<g id="if-bob">${actorArt("You")}</g>`;
    const foreground = outdoors || id === "backyard" ? FIG_SHADOW + playerArt : roomFooting(id) + roomFill(playerArt);
    const shade = outdoors ? "" : `
      <radialGradient id="room-edge" cy=".52" r=".7">
        <stop offset=".34" stop-color="#151b25" stop-opacity="0"/><stop offset=".78" stop-color="#151b25" stop-opacity=".10"/>
        <stop offset="1" stop-color="#151b25" stop-opacity=".32"/>
      </radialGradient>
      <rect x="${ROOM_X}" width="${ROOM_W}" height="640" fill="url(#room-edge)" pointer-events="none"/>`;
    $("#inside-svg").innerHTML = INTERIORS[id].svg() + `<g id="if-player">${foreground}</g>` + shade +
      `<g id="if-marks">${ifMarkers(hotspots, outdoors ? 300 : 126)}</g>`;
    drawCast();
    /* show the outdoors only once the room in front of it has loaded */
    const view = $("#inside-svg .room-view"), pics = document.querySelectorAll("#inside-svg .room-pic"), show = () => view && view.setAttribute("visibility", "visible");
    if (view && pics.length) { let left = pics.length; pics.forEach((p) => { const ok = () => { if (--left <= 0) show(); }; p.addEventListener("load", ok); p.addEventListener("error", ok); }); }
    lightFigures();
    drawItems();
  }
  /* A change outdoors also reaches the windows and the light in a room. */
  function refreshStreetScene() {
    if (inside) rerenderInside();
  }

  function enterInterior(id, atX) {
    if (busRide || !INTERIORS[id]) return;
    closeKit(); sayLine(null,"");
    if (inside && inside.id !== id) $("#toast").classList.remove("show");
    closeModal();
    inside = { id, px: atX != null ? atX : 150, dir: 1, hotspots: INTERIORS[id].hotspots() };
    $("#inside-svg").setAttribute("viewBox", "0 0 780 640");
    wideView = 0;
    drawRoom();
    $("#inside").hidden = false;
    updateInsidePlayer();
    clearPrompt();
    beep(440, 0.06, "triangle"); beep(560, 0.08, "triangle", 0.04, 0.07);
  }

  function exitInterior() {
    closeKit(); sayLine(null,"");
    $("#historic-plan").hidden = true;
    $("#inside").hidden = true;
    $("#inside-svg").innerHTML = "";
    $("#inside-svg").setAttribute("viewBox", "0 0 780 640");
    inside = null;
    redrawActors();
    clearPrompt();
    wideView = 0; fitDirty = true;
    /* prompt 7: leaving a King St N shop's room returns you to that shop on King Street North */
    if (kingNorthAt != null) { const x = kingNorthAt; kingNorthAt = null; enterInterior("kingNorth", x); return; }
    beep(560, 0.06, "triangle"); beep(440, 0.08, "triangle", 0.04, 0.07);
  }

  /* re-render the current interior in place (state changed under our feet) */
  function rerenderInside() {
    if (!inside) return;
    inside.hotspots = INTERIORS[inside.id].hotspots();
    $("#inside-svg").setAttribute("viewBox", "0 0 780 640");
    wideView = 0;
    drawRoom();
    updateInsidePlayer();
    clearPrompt();
  }

  /* ----- inside: 85 Albert St ----- */
  /* ----- inside: the backyard at 85 Albert St ----- */
  /* round 88: pats given to the fence cat this session */
  let homeCatN = 0;

  function backyardHotspots() {
    const st = GameAPI.state;
    return [
      { x: 100, emoji: "🚪", label: "Back inside 85 Albert St", fn: () => enterInterior("home") },
      { x: 330, emoji: st.winter ? "🧊" : "🏊", label: st.winter ? "Check on the winter pool" : "Splash in the kidney pool", fn: () => {
        /* round 246: the backyard knows what week it is — cocoa before the countdown.
           round 257: but the first dip always pays first — the NYE line waits its turn */
        const nyed = nyeCountdown();
        if (nyed !== null && st.done.poolDip) {
          toast(nyed === 0
            ? "🎆 New Year's Eve from the backyard at number 85: cocoa over the frosted kidney pool, Waterloo Park silver at the fence, and the whole crew zipping coats — Public Square rink at 6, Crown Bar & Social from 9."
            : `🎆 ${nyed} day${nyed === 1 ? "" : "s"} to go — from the backyard, the frosted kidney pool holds a sky already strung with stars. The hot-chocolate mugs are claimed: rink at 6, Crown Bar & Social at 9, home through the slush hour.`);
          heartBurst(inside.px, IFEET - 120);
          beep(392, 0.07, "sine"); beep(523, 0.09, "sine", 0.05, 0.08);
          return;
        }
        if (st.winter) {
          toast("🧊 Winterloo: the kidney pool at 85 Albert naps under an ice quilt. The diving board waits patiently; so does next July.");
          beep(330, 0.08, "sine");
          return;
        }
        if (!st.done.poolDip) {
          st.done.poolDip = true; GameAPI.save();
          addCoins(1);
          toast("🏊 FIRST DIP of the season in the kidney pool at 85 Albert: floating ring deployed, cannonball vetoed by the neighbours' cat, and a shiny coin at the bottom of the ladder. Waterloo Park sparkles just past the fence. +1 🪙");
          heartBurst(inside.px, IFEET - 120);
          beep(392, 0.07, "sine"); beep(523, 0.09, "sine", 0.05, 0.08);
          return;
        }
        const l = ["🏊 The kidney pool at 85 Albert: floating ring deployed, cannonball vetoed by the neighbours' cat. Waterloo Park sparkles just past the fence.", "🏊 You float on your back and count string-light bulbs. The fence politely blocks at seven.", "🏊 Splash warfare in the backyard: the neighbours' cat remains veto-pressing from the windowsill."];
        toast(l[gardenI % l.length]); gardenI++;
        heartBurst(inside.px, IFEET - 120);
        beep(392, 0.07, "sine"); beep(523, 0.09, "sine", 0.05, 0.08);
      } },
      { x: 540, emoji: "🌳", label: "Through the park gate", fn: () => {
        /* round 251: the park gate reads the week and the weather too */
        const nyed = nyeCountdown();
        if (nyed !== null) {
          toast(nyed === 0
            ? "🎆 New Year's Eve through the back gate: Waterloo Park shimmers on toward the Square — the rink countdown starts at 6, and every path home smells like cocoa. See you on the ice side."
            : `🌳 ${nyed} day${nyed === 1 ? "" : "s"} to the countdown — through the back gate, the park trails are already strung with holiday light. One lawn, one creek path, and uptown is throwing its party coat on.`);
          return;
        }
        if (st.winter) {
          toast("🌳 Winter through the back gate: the Silver Lake boardwalk creaks under its snow, the ducks are conference-call quiet, and somewhere past the treeline the whole uptown rink is lacing up.");
          return;
        }
        toast("🌳 The back gate at 85 Albert opens straight onto Waterloo Park — Silver Lake with its ducks (or its skaters come winter), the Manulife Clocktower, the Clay & Glass Gallery and Perimeter Institute at the park's edge, trails along the creek, and the whole green heartbeat of Uptown one lawn away.");
      } },
      { x: 175, emoji: "🐈", label: st.done.homeCat ? "Say hi to the resident cat" : "The neighbour's cat is on the fence", fn: () => {
        /* round 88: the neighbour's cat vetoes the pool from the fence — three pats and it moves in */
        homeCatN++;
        let line;
        if (st.done.homeCat) {
          const l = ["🐈 The resident cat naps in a sunbeam, supervising the garden from a professional distance.", "🐈 The resident cat files its weekly report: naps are going well, sunbeams are where expected.", "🐈 The resident cat headbutts your knee — staff privileges, confirmed again."];
          line = l[gardenI % l.length]; gardenI++;
        } else if (homeCatN === 1) {
          line = "🐈 The neighbour's cat sits on the fence at 85 Albert, tail curled, vetoing the pool from a height. It allows exactly one pat.";
        } else if (homeCatN === 2) {
          line = "🐈 Two pats in. The purr engages like a small engine. The veto is beginning to look decorative.";
        } else {
          st.done.homeCat = true; GameAPI.save(); addCoins(2); rerenderInside(); /* round 88: the label flips to resident cat on the spot */
          line = "🐈 Third pat — the cat leaps down, stretches, and moves in. Official adoption: the fence cat of 85 Albert is now the resident cat. +2 🪙 — it pays its rent in purrs.";
        }
        toast(line);
        heartBurst(inside.px, IFEET - 100);
        beep(660, 0.05, "sine"); beep(880, 0.07, "sine", 0.04, 0.06);
      } },
      { x: 250, emoji: "🥕", label: st.done.garden ? (st.done.harvest ? "Admire the garden" : "Harvest the garden") : "Visit the garden patch", fn: () => {
        if (!st.done.garden) { toast("🥕 The patch is neat and ready — plant some seeds at home first (Tend the garden patch)!"); return; }
        if (!st.done.harvest) {
          st.done.harvest = true; GameAPI.save();
          addCoins(3);
          toast("🥕 HARVEST DAY at number 85! Carrots the size of your arm, beans climbing the trellis, sunflowers taller than the fence. +3 🪙 — the neighbour paid top dollar.");
          heartBurst(inside.px, IFEET - 120);
          rerenderInside();
          return;
        }
        const l = ["🥕 The sunflowers turn to follow you across the yard. Polite.", "🥕 Fresh carrot sticks for lunch, straight from the patch. Crunchy.", "🥕 A bee files its weekly report: crops are looking professional."];
        toast(l[gardenI % l.length]); gardenI++;
      } },
      { x: 390, emoji: "🌞", label: "Claim the poolside towel", fn: () => {
          /* round 116: one rectangle of shade between the pool and the swing */
          /* round 247: in NYE week the towel becomes a cocoa station (the fence cat approves) */
          if (nyeCountdown() !== null) {
            const nyed2 = nyeCountdown();
            toast(nyed2 === 0
              ? "🌞 New Year's Eve poolside at number 85: the towel is down, the cocoa is out, and the whole backyard is dressed for the rink countdown — the fence cat has pre-approved the overtime."
              : `🌞 ${nyed2} day${nyed2 === 1 ? "" : "s"} to the countdown — the poolside towel at 85 Albert doubles as a cocoa station this week. Somebody has already claimed the spot with the best view of Waterloo Park.`);
            heartBurst(inside.px, IFEET - 110);
            beep(494, 0.07, "triangle");
            return;
          }
          const l = [
            "🌞 The poolside towel at 85 Albert: one rectangle of shade, sunscreen in the air, and Waterloo Park one fence away. The floating ring keeps you company.",
            "🌞 You claim the poolside towel and immediately fall asleep. The kidney pool hums. The cat vetoes the dream.",
            "🌞 Poolside etiquette at number 85: towel down, shoes off, worries left at the door. The kidney pool approves.",
          ];
          toast(l[gardenI % l.length]); gardenI++;
          heartBurst(inside.px, IFEET - 110);
          beep(494, 0.07, "triangle");
        } },
      { x: 450, emoji: "🎠", label: "Swing high", fn: () => {
        /* round 253: the swing reads the week and the weather too */
        const nyed = nyeCountdown();
        if (nyed !== null) {
          toast(nyed === 0
            ? "🎠 New Year's Eve on the swing at number 85: one last big pump before dinner — over the fence, past the treeline, toward whatever the sky does at midnight."
            : `🎠 ${nyed} day${nyed === 1 ? "" : "s"} of countdown left — you pump the swing at 85 Albert St higher with every day that passes. New Year's Eve is the wind-up.`);
        } else if (st.winter) {
          toast("🎠 The winter swing at 85 Albert creaks in a snow-dusted hush — one careful pump, snow shaking off the branch, Waterloo Park white to the treeline.");
        } else {
          toast("🎠 You pump the swing at 85 Albert St — higher than the clothesline, higher than the fence. Albert Street gets very small from up here.");
        }
        heartBurst(inside.px, IFEET - 130);
        beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08); beep(784, 0.1, "triangle", 0.04, 0.16);
      } },
      { x: 560, emoji: "🐦", label: "Watch the birdbath", fn: () => {
        /* round 254: even the birdbath reads the week */
        if (nyeCountdown() !== null) {
          toast("🐦 The birdbath visitor is doing a very important year-end review. The sparrows have submitted their applications for next year — all of them filed early, like good New Year's-evers.");
        } else if (st.winter) {
          toast("🐦 Winter birdbath watch at number 85: steam rises off the open water, and one brave sparrow holds down the warm spot. The review board admires the commitment.");
        } else {
          toast("🐦 The birdbath visitor is doing a very important bird review. Two sparrows apply for positions.");
        }
        beep(880, 0.05, "sine"); beep(988, 0.06, "sine", 0.04, 0.07);
      } },
      { x: 650, emoji: "🧺", label: "Check the laundry", fn: () => {
        /* round 255: laundry day reads the week too */
        if (nyeCountdown() !== null) {
          toast("🧺 Laundry day on Albert Street — and in New Year's week it's the big reset: fresh sheets for the New Year, and the neighbour's polka-dot one has claimed the top of the line for luck.");
        } else if (st.winter) {
          toast("🧺 Winter laundry on Albert Street: the line is stiff with frost, the sheets crackle like small flags, and everything dries smelling like clean snow.");
        } else {
          toast("🧺 Laundry day on Albert Street: sheets in the breeze, the neighbour's polka-dot one definitely won the wash-day contest.");
        }
      } },
      ...(st.pet ? [{ x: 730, emoji: "🐶", label: "Tuck the pup in", fn: () => {
        /* round 258: even the pup knows what week it is */
        toast(nyeCountdown() !== null
          ? "🐶 The pup curls up in its new doghouse — one ear out, one ear in, dreaming of sticky buns. New Year's Eve is a lot to process, even for a pup."
          : "🐶 The pup curls up in its new doghouse — one ear out, one ear in, dreaming of sticky buns.");
        heartBurst(inside.px, IFEET - 100);
        beep(392, 0.1, "sine"); beep(330, 0.12, "sine", 0.04, 0.12);
      } }] : []),
    ];
  }

  /* round 87: the rec-room time capsule at 85 Albert — seal a note to the future, read it back anytime */
  function openTimeCapsule() {
    const st = GameAPI.state;
    if (!st.timeCapsule || typeof st.timeCapsule !== "object") st.timeCapsule = { text: "", sealed: "" };
    const tc = st.timeCapsule;
    if (tc.sealed) {
      showModal(`<div class="result"><div class="big-emoji">🫙✨</div>
        <h2>The rec-room time capsule</h2>
        <p class="mini-sub">Sealed on <b>${pcEsc(tc.sealed)}</b> — the jar fogs gently, keeping its promise.</p>
        <p class="mini-sub" style="font-style:italic">“${pcEsc(tc.text)}”</p>
        <div style="height:8px"></div>
        <button class="big-btn" id="tc-new">📝 Seal a new note</button>
        <div style="height:8px"></div>
        <button class="big-btn" id="rok">Back to the rec room</button></div>`);
      $("#tc-new").addEventListener("click", openTimeCapsuleWrite);
      $("#rok").addEventListener("click", closeModal);
      return;
    }
    openTimeCapsuleWrite();
  }
  function openTimeCapsuleWrite() {
    showModal(`<div class="result"><div class="big-emoji">🫙📝</div>
      <h2>Seal a note in the time capsule</h2>
      <p class="mini-sub">A note to future-you, up from behind the billiards table in the rec room at 85 Albert. Up to 140 characters — the future is short on space.${nyeCountdown() !== null ? " New Year's week, huh — future-you is already glad you sealed it." : ""}</p>
      <textarea id="tc-text" maxlength="140" rows="3" style="width:100%;box-sizing:border-box;font:inherit" placeholder="Dear future us…"></textarea>
      <div style="height:8px"></div>
      <button class="big-btn" id="tc-seal">🫙 Seal it</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Maybe later</button></div>`);
    $("#tc-seal").addEventListener("click", () => {
      const st = GameAPI.state;
      const txt = (($("#tc-text") || { value: "" }).value || "").trim().slice(0, 140);
      if (!txt) { toast("🫙 The capsule waits for words — write something first."); return; }
      const d = new Date();
      st.timeCapsule = { text: txt, sealed: d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" }) };
      GameAPI.save();
      sfx.buy();
      showModal(`<div class="result"><div class="big-emoji">🫙✅</div>
        <h2>Sealed!</h2>
        <p class="mini-sub">The lid goes on, the note goes in, and the capsule takes its place behind the billiards table. Whoever opens it next — hello from ${st.timeCapsule.sealed}.</p>
        <button class="big-btn" id="rok">Back to the rec room</button></div>`);
      $("#rok").addEventListener("click", closeModal);
    });
    $("#rok").addEventListener("click", closeModal);
  }

  /* round 346: New Year's week — the rec-room resolution board at 85 Albert */
  function openResolution() {
    const st = GameAPI.state;
    if (!st.nyResolution || typeof st.nyResolution !== "object") st.nyResolution = { text: "", made: "" };
    const r = st.nyResolution;
    if (r.text) {
      showModal(`<div class="result"><div class="big-emoji">🎯✨</div>
        <h2>The New Year's resolution board</h2>
        <p class="mini-sub">Pinned on <b>${pcEsc(r.made)}</b> — the board keeps its promises, gently.</p>
        <p class="mini-sub" style="font-style:italic">“${pcEsc(r.text)}”</p>
        <div style="height:8px"></div>
        <button class="big-btn" id="res-new">📝 Pin a new one</button>
        <div style="height:8px"></div>
        <button class="big-btn" id="rok">Back to the rec room</button></div>`);
      $("#res-new").addEventListener("click", openResolutionWrite);
      $("#rok").addEventListener("click", closeModal);
      return;
    }
    openResolutionWrite();
  }
  function openResolutionWrite() {
    showModal(`<div class="result"><div class="big-emoji">🎯📝</div>
      <h2>Pin your New Year's resolution</h2>
      <p class="mini-sub">The corkboard by the billiards table in the rec room at 85 Albert. Up to 120 characters — resolutions that fit are resolutions that keep.</p>
      <textarea id="res-text" maxlength="120" rows="3" style="width:100%;box-sizing:border-box;font:inherit" placeholder="This year I will…"></textarea>
      <div style="height:8px"></div>
      <button class="big-btn" id="res-pin">📌 Pin it</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Maybe later</button></div>`);
    $("#res-pin").addEventListener("click", () => {
      const st = GameAPI.state;
      const txt = (($("#res-text") || { value: "" }).value || "").trim().slice(0, 120);
      if (!txt) { toast("🎯 The board waits for a resolution — write something first."); return; }
      const d = new Date();
      st.nyResolution = { text: txt, made: d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" }) };
      GameAPI.save();
      sfx.buy();
      showModal(`<div class="result"><div class="big-emoji">🎯✅</div>
        <h2>Pinned!</h2>
        <p class="mini-sub">The thumbtack goes in, the board takes its place beside the time capsule, and the whole rec room pretends not to be rooting for you.</p>
        <button class="big-btn" id="rok">Back to the rec room</button></div>`);
      $("#rok").addEventListener("click", closeModal);
    });
    $("#rok").addEventListener("click", closeModal);
  }

  function homeHotspots() {
    const st = GameAPI.state;
    /* round 66: floor + room navigation for 85 Albert St */
    const goFloor = (fl) => { st.houseFloor = fl; st.houseRoom = null; GameAPI.save(); rerenderInside(); };
    const goRoom = (rm) => { st.houseRoom = rm; GameAPI.save(); rerenderInside(); };
    const hallBack = (where) => { st.houseRoom = null; GameAPI.save(); rerenderInside(); toast(where); };
    const f = st.houseFloor || "main";
    if (f === "two") {
      /* round 45: the room door goes back to the hallway — it used to exit the whole house and leave houseRoom set */
      if (st.houseRoom) return [{ x: 84, emoji: "🚪", label: "Step back to the hallway", fn: () => hallBack("🚪 Back out to the girls' floor hallway.") }, ...roomSpots(st.houseRoom, hallBack)];
      return [
        ifDoor("Step back outside into Albert St"),
        { x: 158, emoji: "🎨", label: "Emy's room", fn: () => goRoom("emy") },
        { x: 298, emoji: "🎵", label: "Vilda's room", fn: () => goRoom("vilda") },
        { x: 438, emoji: "📚", label: "Athena's room", fn: () => goRoom("athena") },
        { x: 230, emoji: "🧸", label: "Raid the toy basket", fn: () => {
          /* round 261: the landing reads the week too */
          toast(nyeCountdown() !== null
            ? "🧸 The toy basket on the girls' floor landing: one bouncy ball, two blocks, and a stuffed dragon who has seen things — and one paper crown, saved for New Year's Eve."
            : "🧸 The toy basket on the girls' floor landing: one bouncy ball, two blocks, and a stuffed dragon who has seen things.");
          heartBurst(inside.px, IFEET - 120);
          beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
        } },
        { x: 380, emoji: "♟️", label: "Chess challenge", fn: () => {
          /* round 261: the dragon has an opening move for every week */
          toast(nyeCountdown() !== null
            ? "♟️ Chess challenge on the landing! The stakes are raised for New Year's week: the loser does the dishes after midnight. The dragon has studied this position for years."
            : "♟️ Chess challenge on the landing! Three moves in, someone declares a 'tactical retreat.' The dragon takes the winning square.");
          heartBurst(inside.px, IFEET - 120);
          beep(440, 0.06, "triangle"); beep(587, 0.08, "triangle", 0.05, 0.07);
        } },
        { x: 505, emoji: "❄️", label: "Watch Albert St from the window", fn: () => {
          /* round 242: the girls'-floor window — weather-aware, like the mill's vane */
          const st2 = GameAPI.state;
          const nyed = nyeCountdown();
          if (nyed !== null) {
            toast(nyed === 0
              ? "❄️ New Year's Eve from the upstairs window: the city's putting on its party coat. Downstairs, the rec room is already arguing about the playlist."
              : `❄️ ${nyed} day${nyed === 1 ? "" : "s"} until New Year's Eve — from the upstairs window, Albert St is already twinkling. Someone tapes a paper snowflake to the glass; it stays all week.`);
          } else if (st2.winter) {
            toast("❄️ Snow on Albert St — the girls'-floor window frames the whole quiet thing. Someone has already started a snow angel where the pool will be in July.");
          } else if (st2.night) {
            toast("❄️ Albert St at night from upstairs: porch light on, the park dark and patient, and the whole house keeping its own small weather.");
          } else if (st2.rain) {
            toast("❄️ Rain drumming on the window — the kind of afternoon that ends in a blanket fort downstairs and a board game that ends in one small betrayal.");
          } else {
            toast("❄️ From the window: Albert St doing its slow, kind parade. The gazebo is visible if you lean. The park is visible if you lean harder.");
          }
          heartBurst(inside.px, IFEET - 120);
          beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
        } },
        { x: 572, emoji: "🛁", label: "Family washroom — shower & oval tub", fn: () => goRoom("bath2") },
        { x: 664, emoji: "🧺", label: "Laundry closet", fn: () => goRoom("laundry") },
        { x: 706, emoji: "⬇️", label: "Down to the main floor", fn: () => goFloor("main") },
        { x: 744, emoji: "⬆️", label: "Up to Alex & Stella's floor", fn: () => goFloor("three") }, /* round 141: inside px clamps at 734, so the old 756 was unreachable */
      ];
    }
    if (f === "three") {
      if (st.houseRoom) return [{ x: 84, emoji: "🚪", label: "Step back to the landing", fn: () => hallBack("🚪 Back out to the landing.") }, ...roomSpots(st.houseRoom, hallBack)];
      return [
        ifDoor("Step back outside into Albert St"),
        { x: 158, emoji: "🛏️", label: "Our bedroom", fn: () => goRoom("bedroom") },
        { x: 298, emoji: "🖥️", label: "Alex's office", fn: () => goRoom("alex") },
        { x: 438, emoji: "💻", label: "Stella's office", fn: () => goRoom("stella") },
        { x: 220, emoji: "📖", label: "Sink into the reading nook", fn: () => {
          /* round 262: the nook reads the week too */
          toast(nyeCountdown() !== null
            ? "📖 The landing reading nook at 85 Albert: one armchair, one lamp, one 'just one more chapter' — and in New Year's week, a bookmark already placed at December 31st."
            : "📖 The landing reading nook at 85 Albert: one armchair, one lamp, one 'just one more chapter.' The runner rug keeps it official.");
          heartBurst(inside.px, IFEET - 120);
          beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
        } },
        { x: 505, emoji: "🌇", label: "Watch Albert St from the top-floor window", fn: () => {
          /* round 243: Alex & Stella's floor window — weather-aware, like the girls' one below */
          const st2 = GameAPI.state;
          const nyed = nyeCountdown();
          if (nyed !== null) {
            toast(nyed === 0
              ? "🎆 The countdown from the top-floor window: mugs up — the Public Square lights are blocks away and already glittering. The whole house hums like a held breath."
              : `🎆 ${nyed} day${nyed === 1 ? "" : "s"} to go — from the top-floor window the rooftops catch the last light, and the offices down the hall stay warm a little later than usual.`);
          } else if (st2.winter) {
            toast("❄️ The top-floor window: Albert St half-buried, the park's treeline blue-white, and the kettle already on its third round of the day.");
          } else if (st2.night) {
            toast("🌌 Night from the top floor: rooftops, the park keeping its dark secrets, and two offices glowing a little longer than the street below.");
          } else if (st2.rain) {
            toast("🌧️ Rain on the top-floor glass — the office down the hall sounds like pages turning, and the sketchbook fills with umbrellas.");
          } else {
            toast("🌇 The top-floor window holds the best seat on Albert St: rooftops, the park's treeline, and enough quiet for two offices and one very good nap.");
          }
          heartBurst(inside.px, IFEET - 120);
          beep(494, 0.06, "sine"); beep(587, 0.08, "sine", 0.04, 0.08);
        } },
        { x: 572, emoji: "🚿", label: "Our bathroom", fn: () => goRoom("bath3") },
        { x: 730, emoji: "⬇️", label: "Down to the girls' floor", fn: () => goFloor("two") },
      ];
    }
    if (f === "base") {
      return [
        ifDoor("Back up to the main floor"),
        { x: 115, emoji: "🛋️", label: "Movie night on the couch", fn: () => {
          /* round 244: the rec room knows what week it is */
          if (nyeCountdown() !== null) {
            toast("📺 Movie night with a countdown on deck: the TV runs the pre-show, the blanket fort is at maximum deployment, and the pup supervises snack distribution.");
          } else {
            toast("🛋️ Movie night in the rec room: blanket fort deployed, popcorn critical condition. The TV picks everything and everyone votes no.");
          }
          heartBurst(inside.px, IFEET - 120);
        } },
        { x: 162, emoji: "🎤", label: "Call a karaoke night", fn: () => {
          /* round 98: the rec room's second talent night */
          /* round 263: in NYE week the one-button machine picks its New Year's song */
          if (nyeCountdown() !== null) {
            toast("🎤 Karaoke night in New Year's week: the one-button machine skips straight to the good song, and the couch-audience votes to keep it on repeat until midnight.");
            heartBurst(inside.px, IFEET - 120);
            beep(523, 0.07, "triangle"); beep(659, 0.09, "triangle", 0.05, 0.08); beep(784, 0.11, "triangle", 0.06, 0.17);
            return;
          }
          const l = ["🎤 Karaoke night in the rec room: the couch becomes the audience, the hairbrush becomes the microphone, and the duet choice is negotiated for an hour.", "🎤 You belt one note. The pup howls in harmony. It is, everyone agrees, a duet.", "🎤 The karaoke machine only has one button and it always plays the same song. It is always the right song."];
          toast(l[gardenI % l.length]); gardenI++;
          heartBurst(inside.px, IFEET - 120);
          beep(523, 0.07, "triangle"); beep(659, 0.09, "triangle", 0.05, 0.08); beep(784, 0.11, "triangle", 0.06, 0.17);
        } },
        { x: 210, emoji: "🖼️", label: "Admire the postcard wall", fn: openPostcardWall }, /* round 69: every sent postcard, framed */
        { x: 300, emoji: "🎱", label: "Practice your billiards", fn: () => {
          /* round 259: the rec-room tables read the week too */
          toast(nyeCountdown() !== null
            ? "🎱 You sink the eight-ball on the rec-room table. In New Year's week it's the countdown bracket — winner keeps the beanbag-chair trophy until January 2nd."
            : "🎱 You sink the eight-ball on the rec-room table. Someone declares it the Uptown Championship. The trophy is a beanbag chair.");
          beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
        } },
        { x: 375, emoji: "🫙", label: "The rec-room time capsule", fn: openTimeCapsule }, /* round 87 */
        ...((nyeCountdown() !== null || resolutionSeason()) ? [{ x: 412, emoji: "🎯", label: "Pin your New Year's resolution", fn: openResolution }] : []), /* round 346, extended round 347 */
        { x: 525, emoji: "🕹️", label: "One more game at the arcade", fn: () => {
          /* round 259: the cabinet celebrates the countdown too */
          toast(nyeCountdown() !== null
            ? "🕹️ HIGH SCORE at the arcade cabinet — and in New Year's week the cabinet spells it out: H-A-P-P-Y N-E-W Y-E-A-R. The whole family pretends to be surprised."
            : "🕹️ HIGH SCORE at the arcade cabinet: you. The whole family pretends to be surprised. Nobody beats you twice.");
          beep(700, 0.06, "square"); beep(880, 0.08, "square", 0.05, 0.07);
        } },
        { x: 450, emoji: "🥤", label: "Raid the mini fridge", fn: () => {
            const st = GameAPI.state;
            /* round 263: the coin always pays first — the NYE audit waits its turn */
            if (!st.done.recFridge) {
              st.done.recFridge = true; GameAPI.save();
              addCoins(1);
              toast("🥤 The rec-room mini fridge: sodas, juice boxes — and a shiny coin taped inside the door. +1 🪙");
            } else if (nyeCountdown() !== null) {
              toast("🥤 Fridge audit in New Year's week: three sodas, one juice box, and the party sparkling cider saved for the 31st — labelled, in marker, DO NOT OPEN BEFORE MIDNIGHT.");
            } else {
              const l = ["🥤 Fridge audit: three sodas, one juice box, and a mystery popsicle from summer.", "🥤 You choose a soda. The fridge door closes with a satisfying thunk.", "🥤 The fridge hums a bass line. It has opinions."];
              toast(l[gardenI % l.length]); gardenI++;
            }
          } },
        { x: 592, emoji: "🧩", label: "Work on the puzzle table", fn: () => {
          /* round 98: a thousand pieces of Public Square, and one missing corner piece */
          const st = GameAPI.state;
          if (!st.done.recPuzzle) {
            st.done.recPuzzle = true; GameAPI.save();
            addCoins(1);
            toast("🧩 The rec-room puzzle table: a thousand pieces of the Public Square fountain, and — of course — one corner piece missing. The neighbour swears it used it for a collage. +1 🪙 for patience.");
          } else {
            const l = ["🧩 Puzzle progress: the fountain is 93% fountain. The geese are 100% geese.", "🧩 You place piece 4,217. It fits. The rec room exhales.", "🧩 Someone started a second puzzle under the first one: a cat. It is going faster. Of course it is."];
            toast(l[gardenI % l.length]); gardenI++;
          }
          beep(440, 0.07, "sine"); beep(554, 0.09, "sine", 0.05, 0.08);
        } },
        { x: 660, emoji: "🎲", label: "Call a game night", fn: () => {
            /* round 262: game night knows what week it is */
            toast(nyeCountdown() !== null
              ? "🎲 Game night called — and in New Year's week the crates come out early: the New Year's bracket is serious business, and Monopoly ends in friendship plus one small betrayal."
              : "🎲 Game night called! The board-game crates come out: Monopoly ends in friendship — and one small betrayal.");
            heartBurst(inside.px, IFEET - 120);
            beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
          } },
        { x: 730, emoji: "⬆️", label: "Up to the main floor", fn: () => goFloor("main") },
      ];
    }
    const spots = [
      ifDoor("Step outside into Albert St"),
      { x: 240, emoji: "🪞", label: "Check the mirror", fn: () => {
        const st = GameAPI.state;
        if (!st.done.mirror) {
          st.done.mirror = true; GameAPI.save();
          addCoins(1);
          toast("🪞 The hall mirror at number 85 gives a thumbs-up reflection: 'Uptown classic.' +1 🪙 — the neighbour pays compliments in coin.");
        } else if (nyeCountdown() !== null) {
          /* round 268: the hall mirror checks the countdown-fit, coin already paid */
          toast("🪞 The hall mirror at number 85 in New Year's week checks the full countdown fit — outfit approved, paper crown approved. 'Uptown classic,' it says, but louder.");
        } else {
          const l = ["🪞 Today's mirror verdict: main character energy.", "🪞 The mirror agrees — this look goes off.", "🪞 You wink. The wink winks back. 10/10."];
          toast(l[gardenI % l.length]); gardenI++;
        }
      } },
      { x: 160, emoji: "🍳", label: "Check what's simmering on the stove", fn: () => {
          /* round 97: the open-concept main floor — kitchen side */
          if (nyeCountdown() !== null) {
            toast("🍳 New Year's Eve in the kitchen at number 85 — the pot is simmering for tomorrow, and someone has already claimed the good hot-chocolate mugs for the morning after.");
          } else {
            const l = ["🍳 Something's simmering — tomato sauce, the Uptown way. The kitchen smells like Saturday.", "🍳 The stove clicks gently. Whatever's in the pot is better in ten minutes.", "🍳 You taste the spoon. 'Perfect,' says the spoon. The spoon is usually right."];
            toast(l[gardenI % l.length]); gardenI++;
          }
          heartBurst(inside.px, IFEET - 120);
          beep(392, 0.07, "sine"); beep(494, 0.09, "sine", 0.05, 0.08);
        } },
      { x: 425, emoji: "🍽️", label: "Set the table for dinner", fn: () => {
          /* round 97: the dining middle of the open concept */
          /* round 265: in NYE week it's the big table */
          if (nyeCountdown() !== null) {
            toast("🍽️ You set the table for dinner at number 85 — in New Year's week it's the big table: good napkins, the fancy glasses, and a seat kept warm for whoever grabs the good chair first.");
            beep(440, 0.07, "triangle");
            return;
          }
          const l = ["🍽️ You set the table for dinner at number 85: plates, forks, and the good napkins — someone's birthday is coming.", "🍽️ The dining table is the open-concept middle ground: kitchen talk on one side, living-room laughs on the other.", "🍽️ You wipe the table. Someone left a ketchup map of the street. You fold it nicely."];
          toast(l[gardenI % l.length]); gardenI++;
          beep(440, 0.07, "triangle");
        } },
      { x: 517, emoji: "🛋️", label: "Sink into the living-room couch", fn: () => {
          /* round 97: the living side of the open concept */
          /* round 265: NYE week claims the perfect middle cushion */
          if (nyeCountdown() !== null) {
            toast("🛋️ The living-room couch in New Year's week: blankets deployed, the perfect middle cushion claimed, and the countdown plan on the coffee table — rink at 6 or stay-home cozy. Both are winning options.");
            heartBurst(inside.px, IFEET - 120);
            beep(330, 0.09, "sine");
            return;
          }
          const l = ["🛋️ The living-room couch at 85 Albert: one cushion permanently cold, one permanently warm, and the perfect one in the middle.", "🛋️ You sink in. The couch agrees with your decision to stay.", "🛋️ Blanket-fort inventory: two blankets, one couch cushion, and the pup supervising."];
          toast(l[gardenI % l.length]); gardenI++;
          heartBurst(inside.px, IFEET - 120);
          beep(330, 0.09, "sine");
        } },
      { x: 310, emoji: "🧊", label: "Open the fridge", fn: () => {
        const st = GameAPI.state;
        if (!st.done.fridgeSnack) {
          st.done.fridgeSnack = true; GameAPI.save();
          addCoins(1);
          toast("🧊 You open the fridge: lemonade, leftovers — and a shiny coin taped inside by the neighbour's prankster kid. +1 🪙");
        } else if (nyeCountdown() !== null) {
          /* round 265: NYE fridge — the coin already paid, now it's party prep */
          toast("🧊 The kitchen fridge in New Year's week: lemonade, garden veg, tomorrow's sticky bun — and the party tray on shelves two, fully labelled. The neighbour's prankster kid has declared a truce until January 1st.");
        } else {
          toast("🧊 The fridge is stocked: lemonade, garden veg, and tomorrow's sticky bun.");
        }
      } },
      ...(st.mystery && st.mystery.guess ? [{ x: 620, emoji: "🖼️", label: "Look at the framed scrapbook page", fn: () => {
        const e = MYSTERY.endings[st.mystery.guess];
        showModal(`<div class="result"><div class="big-emoji">🖼️📖</div>
          <h2>${e.title}</h2>
          <p>${e.text}</p>
          <p class="payout">Framed on the main-floor wall at 85 Albert St — ${e.page}.</p>
          <button class="big-btn" id="rok">Beautiful</button></div>`);
        $("#rok").addEventListener("click", closeModal);
      } }] : []),
      ...(nyeCountdown() !== null ? [{ x: 680, emoji: "❄️", label: "Watch New Year's Eve from the front window", fn: () => {
        /* round 206: the real calendar gets a window seat — Dec 27–31 only */
        const days = nyeCountdown();
        if (days === 0) {
          toast("🎆 New Year's Eve! Through the front window at 85 Albert: the Public Square rink is lacing up — King Kadeem on the ice from 6, then Crown Bar takes over at 9. The porch light is on early for everyone heading uptown.");
        } else {
          const l = [
            `❄️ ${days} day${days === 1 ? "" : "s"} until New Year's Eve — through the front window you can watch the city get ready: the rink shovelled, the hot-chocolate mugs out. December 31, 6–9 pm at the Public Square, King Kadeem on the ice, Crown Bar from 9.`,
            "❄️ The front window frames Albert St getting into New Year's mood — a kid practices a wave, the neighbours agree on one thing: see you at the rink.",
            "❄️ From the window, the countdown is almost visible. Someone upstairs has already started the playlist. December 31: rink at 6, Crown at 9, and home by the slush hour.",
          ];
          toast(l[gardenI % l.length]); gardenI++;
        }
        beep(523, 0.07, "sine"); beep(659, 0.09, "sine", 0.05, 0.09);
      } }] : []),
      ...(winterlooCountdown() !== null ? [{ x: 680, emoji: "🎪", label: "Watch uptown prep for Winterloo from the front window", fn: () => {
        /* round 352: the Winterloo bridge — Jan 1–23, 2027, the window counts down too */
        const wloo = winterlooCountdown();
        if (wloo === 0) {
          toast("🎪 Today is Winterloo 2027! Through the front window at 85 Albert: uptown-wide festival — ice-carving demonstrations, snowy activities and family entertainment, and the Snow King reigning at the Carnegie Green gazebo.");
        } else {
          const l = [
            `🎪 ${wloo} day${wloo === 1 ? "" : "s"} until Winterloo 2027 — through the front window you can watch uptown getting festival-ready. Saturday, January 23, uptown-wide: ice carving, the directory map, and the Snow King's reign at the gazebo.`,
            "🎪 From the window, Albert St drifts past toward the Square — someone has taped a Winterloo date to the glass. January 23. It stays there all month.",
            "🎪 From the front window the whole uptown winter reads like one long warm-up: skate nights on Wednesdays, the market on Willis Way, and Winterloo on the 23rd.",
          ];
          toast(l[gardenI % l.length]); gardenI++;
        }
        beep(523, 0.07, "sine"); beep(659, 0.09, "sine", 0.05, 0.09);
      } }] : []),
      { x: 380, emoji: "🌻", label: "Step into the backyard", fn: () => enterInterior("backyard") },
      { x: 470, emoji: "🛋️", label: "Decorate our room", fn: openDecorate },
      { x: 565, emoji: "🎄", label: st.done.tree ? "Admire the tree" : "Light the Christmas tree", fn: () => {
        const st2 = GameAPI.state;
        if (!st2.done.tree) {
          st2.done.tree = true; GameAPI.save();
          addCoins(2);
          toast("🎄 The tree at number 85 is LIT — gold stars, coloured bulbs, and one bauble from every year of the street. +2 🪙 from the neighbour's cocoa fund.");
          heartBurst(inside.px, IFEET - 130);
          rerenderInside();
          checkHolidayTrophy();
          return;
        }
        /* round 266: in NYE week the tree counts down with the house */
        if (nyeCountdown() !== null) {
          toast("🎄 Admiring the tree in New Year's week — every bauble from every year of the street, and someone has hung one fresh ornament for the year that's about to wrap. The glowstick stays. It has tenure.");
        } else {
          const l = ["🎄 The tree sparks politely. Someone stuck a glowstick in the star once. It stays.", "🎄 Under the tree: three gifts, one bike with training wheels, and a sock for the pup. Priorities.", "🎄 The tree hums faintly festive. It's fine. Probably fine."];
          toast(l[gardenI % l.length]); gardenI++;
        }
      } },
      ...(st.pet ? [{ x: 660, emoji: "🎾", label: "Teach the pup a trick", fn: openTricks }] : []),
      { x: 640, emoji: "🎱", label: "Down to the rec room (basement)", fn: () => goFloor("base") },
      { x: 730, emoji: "⬆️", label: "Up to the girls' floor", fn: () => goFloor("two") },
    ];
    return spots;
  }

  /* round 66: little moments inside each upper-floor room */
  function roomSpots(id, _back) {
    const spot = (x, emoji, label, text) => ({ x, emoji, label, fn: () => { toast(text); heartBurst(inside.px, IFEET - 120); beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.07); } });
    if (id === "emy") return [
      spot(250, "🎨", "Admire the easel", "🎨 Emy's easel: Carnegie Green mid-sunrise. 'It's not finished,' Emy says. It has been 'not finished' for four days. It's a masterpiece."),
      spot(500, "🛏️", "Fluff the quilt", "🛏️ Emy's quilt is stitched in paint-splattered patterns. One favourite brush got used on it once. It worked."),
      spot(380, "🎨", "Mix a new colour", "🎨 Emy squeezes out a new colour on the palette: 'Uptown Waterloo in October.' The maple leaves approved the mixture on first sniff."),
      spot(640, "🖼️", "Hang the week's work", "🖼️ The week's paintings go on the line by the window — seven canvases and one that is only, so far, a very confident smear. It hangs."),
      spot(130, "🎨", "Line up the paint tubes", "🎨 Emy's paint tubes stand in rainbow order by the easel — cadmium yellow first, 'because it's the colour of Uptown at 4 pm.' The lineup takes one minute and is worth it."), /* round 101 */
      ...(nyeCountdown() !== null ? [spot(570, "🎆", "Sketch the countdown", "🎆 Emy starts sketching the fireworks she plans to paint on New Year's Eve — one burst in 'Uptown Waterloo Gold,' one in 'Carnegie Green.' The easel stands by, ready for December 31st.")] : []), /* round 271 */
    ];
    if (id === "vilda") return [
      spot(320, "🎸", "Strum the guitar", "🎸 Vilda strums three chords and declares the next song 'basically finished.' The guitar agrees."),
      spot(520, "🎹", "Play the keyboard", "🎹 The keyboard plays a wobbly scale that somehow turns into the theme song of your day. 10/10."),
      spot(150, "📝", "Scribble a song title", "📝 Vilda scribbles a song title on the notepad by the door: 'The Water Tower Shuffle.' It gets demoed twice before dinner. Both takes go on the family mixtape."),
      spot(660, "🥁", "Tap out the drum machine", "🥁 The drum machine counts in with four polite clicks, then Vilda finds the pocket. The neighbours tap along through the floor. It counts as a duet."),
      spot(420, "🎧", "Play back yesterday's demo", "🎧 Vilda plays yesterday's demo back on the laptop speaker. The bridge is better than she remembered. She records one more take and names the file 'final_FINAL_v3'."), /* round 101 */
      ...(nyeCountdown() !== null ? [spot(590, "🎸", "Tune up for the countdown", "🎸 Vilda tunes up for the New Year's Eve living-room set — one song that ends exactly at midnight. She has tested it twice. It is basically finished.")] : []), /* round 271 */
    ];
    if (id === "athena") return [
      spot(130, "📚", "Pick a shelf book", "📚 Athena pulls a dragon-and-dog story off the shelf. 'This one's a classic,' she says, already three chapters deep."),
      spot(330, "⚽", "Nudge the soccer ball", "⚽ The soccer ball rolls into a goal made of two school shoes. The rebound keeper (a sock) makes the save."),
      spot(520, "🐉", "Start the next dragon adventure", "🐉 Page one of the next dragon adventure: the dragon has lost its roar and is borrowing the cat's purr. The cat is not amused. The book is glowing."),
      spot(660, "🧦", "Retire the sock keeper", "🧦 The rebound keeper (a sock) has made 400 saves in service. It is retired to the shelf of honour with full Uptown honours. The new keeper is a mitten. It has potential."),
      spot(230, "👟", "Lace up the soccer cleats", "👟 Athena laces up the soccer cleats by the door, toes in, ready to run. The grass stains on them are championship-grade."), /* round 101 */
      ...(nyeCountdown() !== null ? [spot(425, "🐉", "Read ahead to January 1st", "🐉 Athena reads ahead in the dragon adventure — the chapter where the dragon learns to roar again. It is timed for New Year's Day. Coincidence. Completely a coincidence.")] : []), /* round 271 */
    ];
    if (id === "bath2") return [
      spot(420, "🛁", "Test the oval tub", "🛁 The oval tub at 85 Albert: deep, warm, and officially designated 'the good bath.' Bubbles are family property."),
      spot(130, "🚿", "Try the rain shower", "🚿 The shower runs like gentle rain on Waterloo Park. Somebody left the duck on the shelf. The duck stays."),
      spot(250, "🪞", "Draw in the steam-mirror", "🪞 Someone has drawn a little sailboat in the steam on the mirror. The hull reads 'S.S. Albert St.' It sets off on its second voyage the moment the steam clears."),
      spot(600, "🫧", "Blow a bubble cluster", "🫧 The oval tub produces a bubble cluster the size of the pup. It lasts exactly as long as the 'ooh' does. The duck supervises the cleanup."), /* round 99 */
      ...(nyeCountdown() !== null ? [spot(335, "🦆", "Bubble the year out", "🦆 In New Year's week the oval tub runs one last family soak of the year — the duck is promoted to official countdown supervisor, and the bubbles are let go one by one, like wishes.")] : []), /* round 273 */
    ];
    if (id === "laundry") return [
      spot(150, "🧺", "Check the laundry", "🧺 Laundry day at 85 Albert: the dryer hums a warm little tune and every towel comes out smelling like Uptown sunshine."),
      spot(410, "👕", "Fold a stack", "👕 You fold a mountain of towels into cubes so neat the family stares. Socks remain unmanaged. As intended."),
      spot(262, "🪟", "Look out the laundry window", "🪟 From the laundry window at 85 Albert: Albert Street rooftops, a sparrow on the wire, and the whole slow afternoon of Uptown."),
      spot(620, "🧦", "Man the drying rack", "🧦 The drying rack does its quiet work in the window light. One sock has escaped to become a legend."),
      spot(336, "🧦", "Match a sock to its pair", "🧦 The sock drawer at 85 Albert: one orphan sock is finally matched to its pair after three weeks of solitary service. They go back to duty together."), /* round 104 */
      ...(nyeCountdown() !== null ? [spot(515, "🧺", "Fold the New Year's outfits", "🧺 The laundry room folds the New Year's outfits into neat stacks — and one lucky sock is assigned to the countdown, pending performance review.")] : []), /* round 273 */
    ];
    if (id === "bedroom") return [
      spot(240, "🛏️", "Make the bed", "🛏️ The bed at 85 Albert gets the hospital-corner treatment. Sleep: officially scheduled."),
      spot(385, "🌆", "Look out over King Street", "🌆 From our bedroom window: King Street rooftops, the water tower, and the whole slow sparkle of Uptown Waterloo."),
      spot(540, "⏰", "Wind the clock radio", "⏰ The clock radio gets wound and starts humming a morning playlist from another decade. Alex and Stella agree, unanimously, on 'not yet.' The radio respects the veto."),
      spot(660, "🛌", "Deploy the extra blanket", "🛌 The extra blanket lives in the bottom drawer, folded like a flag. Deployment authorized. This is what blanket emergencies are for — and there is always one."),
      spot(310, "📖", "Add a line to the dream journal", "📖 The dream journal on the nightstand gets one more line: 'Uptown, but the fountain is chocolate.' Alex votes yes. The fountain is duly unimpressed."), /* round 104 */
      ...(nyeCountdown() !== null ? [spot(462, "🌆", "Plan the countdown from the window", "🌆 From our bedroom window in New Year's week: King Street already twinkling, the water tower standing guard. Alex and Stella agree on one thing — the countdown plan goes on the fridge tomorrow.")] : []), /* round 272 */
      ...(winterlooCountdown() !== null ? [spot(462, "🎪", "Watch the uptown Winterloo prep", "🎪 From the bedroom window, uptown is getting festival-ready for Winterloo 2027 — Saturday, January 23, uptown-wide. Alex and Stella agree on one thing: ice-carving demonstration, the rink, and hot chocolate — in that order.")] : []), /* round 353 */
    ];
    if (id === "alex") return [
      spot(210, "🖥️", "Check Alex's desk", "🖥️ Alex's office: one monitor, one cold-coffee rescue mission, and a to-do list that respects the coffee more."),
      spot(420, "✅", "Cross something off the to-do list", "✅ Alex crosses something off the to-do list with excessive satisfaction. The pen does a little victory lap. Two items remain, both 'urgent-ish.'"),
      spot(600, "🪴", "Water the desk plant", "🪴 The desk plant at 85 Albert has grown one whole new leaf since last week's watering. Alex names it 'Progress' and refuses to explain further."),
      spot(700, "📎", "Staple one document, triumphantly", "📎 Alex staples one document with the seriousness of a courtroom stapling. The staple is perfect. The document is impressed. The to-do list forgives one item."), /* round 99 */
      ...(nyeCountdown() !== null ? [spot(315, "✅", "Refile the to-do list", "✅ Alex re-files the to-do list for the New Year — December 31 goes in the 'celebrate' column, and it is by far the largest item on it.")] : []), /* round 272 */
    ];
    if (id === "stella") return [
      spot(210, "💻", "Peek at Stella's desk", "💻 Stella's office: laptop open to 'Uptown ideas #47,' a blooming plant, and a very supportive book stack."),
      spot(420, "✏️", "Sketch Uptown ideas #48", "✏️ Stella sketches Uptown ideas #48: a gondola across the Public Square fountain in winter. 'It's for next year,' she says. The fountain pretends not to hear."),
      spot(600, "📚", "Pull a book from the support stack", "📚 The support stack leans in sympathetically as a book comes off it. Stella reads two pages under the desk lamp and underlines one sentence twice. The sentence underlines back."),
      spot(700, "🖼️", "Pin idea #48 to the board", "🖼️ Idea #48 — the winter gondola — goes on the board with one pushpin and two pieces of tape. The board now holds 48 ideas and zero doubt."), /* round 99 */
      ...(nyeCountdown() !== null ? [spot(315, "✏️", "Sketch Uptown ideas #49", "✏️ Stella sketches Uptown ideas #49: countdown confetti made of maple leaves. 'It's for next year,' she says. Idea #48 pretends not to have heard.")] : []), /* round 272 */
    ];
    if (id === "bath3") return [
      spot(390, "🚿", "Our bathroom tour", "🚿 Our bathroom at 85 Albert: glass shower, big mirror, towels folded like little Uptown flags."),
      spot(150, "💧", "Test the shower pressure", "💧 The shower at 85 Albert runs like Waterloo Park rain on a July afternoon. The squeegee lives here now; it has opinions about mirrors."),
      spot(715, "🧺", "Stack the good towels", "🧺 The good towels live on the stool — folded into squares sharp enough to cut Uptown cake. Nobody uses the scratchy ones. Nobody."),
      spot(560, "🪥", "Line up the toothbrushes", "🪥 The toothbrushes stand in a neat row by the sink — each one a different colour, none of them touching. Order at 85 Albert, one small cup at a time."),
      spot(475, "🎤", "Sing in the shower", "🎤 The shower at 85 Albert doubles as the best acoustics in Waterloo. One song, fully drenched, zero regrets. The squeegee listens respectfully."), /* round 104 */
      ...(nyeCountdown() !== null ? [spot(270, "🛁", "Fold the New Year's towels", "🛁 The good towels in our bathroom get folded into party hats for New Year's week. Nobody complains. This is the 85 Albert standard.")] : []), /* round 272 */
    ];
    return [];
  }

  function sevenHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto Regina Street"),
      { x: 155, emoji: "🪟", label: "Take the window seat", fn: () => {
          toast("🪟 The window seat at Seven Shores: best people-watching on King Street, warm cider optional.");
          heartBurst(inside.px, IFEET - 120);
          beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
        } },
      { x: 230, emoji: "📌", label: "Read the community board", fn: () => {
        /* round 276: in NYE week the Seven Shores board pins the countdown beside the bun news */
        if (nyeCountdown() !== null) {
          toast("📌 The Seven Shores board in New Year's week: sticky buns in-house every day, same as ever — plus the week's big pin: countdown at the Public Square rink at 6, uptown's moving to Crown Bar & Social at 9.");
          beep(500, 0.06);
          return;
        }
        toast(UPTOWN_FACTS[factI % UPTOWN_FACTS.length]); factI++; beep(500, 0.06);
      } },
      { x: 275, emoji: "🫖", label: "Share this two-top", fn: () => shareTable("seven") },
      { x: 350, emoji: "📖", label: "Story time with the regulars", fn: () => {
          /* round 325: New Year's week picks the chapter */
          if (nyeCountdown() !== null) {
            toast("📖 New Year's week story time at Seven Shores: the regulars read the chapter where the new year begins — a circle of kids, one pup, and everyone agrees the next chapter starts at midnight.");
            heartBurst(inside.px, IFEET - 120);
            beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.07);
            return;
          }
          toast("📖 Story time at Seven Shores: the regulars read a chapter to a circle of kids (and one pup). Everyone claps. Everyone comes back tomorrow.");
          heartBurst(inside.px, IFEET - 120);
          beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
        } },
      { x: 520, emoji: "🎵", label: "Request a song on the jukebox", fn: () => {
          const l = [
            /* round 325: in NYE week the jukebox takes one more request */
            ...(nyeCountdown() !== null ? ["🎵 New Year's week jukebox request: the whole cafe picks the same song — one that ends exactly at midnight. The jukebox, for once, agrees with everyone."] : []),
            "🎵 Jukebox request: a swingy standard from the Huether's tea-radio era. The whole room sways.",
            "🎵 Someone requests the sticky bun song. It's just humming, but it catches on.",
            "🎵 The jukebox clicks to side B — the Laurel Trail walkers' anthem.",
            "🎵 A busker's tune! The whole cafe claps along on the chorus.",
          ];
          toast(l[factI % l.length]); factI++;
          heartBurst(inside.px, IFEET - 120);
          beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
        } },
      { x: 460, emoji: "☕", label: "Free refill · Uptown hospitality", fn: () => {
          const st = GameAPI.state;
          if (!st.done.refill) {
            st.done.refill = true; GameAPI.save();
            addCoins(1);
            toast("☕ Free refill from the Seven Shores tap — 'Uptown hospitality,' the staff insist. +1 🪙 for the tip jar.");
          } else {
            toast("☕ The refill tap drips happily. Top up and roam.");
            sfx.hit();
          }
        } },
      { x: 585, emoji: "🥮", label: "Sticky buns to go · 2 🪙", fn: () => {
          if (st.coins < 2) { toast("Not enough coins for buns — the counter games earn more!"); sfx.miss(); return; }
          spend(2); st.buns++; GameAPI.save(); updateHUD(); sfx.buy();
          toast("Sticky buns to go! 🥮 Gift one to any Uptown local!");
        } },
      { x: 625, emoji: "🍫", label: "Sip hot chocolate", fn: () => {
          if (!st.done.hotChoc) {
            st.done.hotChoc = true; GameAPI.save();
            addCoins(2);
            toast("🍫 Hot chocolate at Seven Shores with a mountain of marshmallows. The regulars toast you. +2 🪙 — 'for the marshmallow budget.'");
          } else if (nyeCountdown() !== null) {
            /* round 326: New Year's week — the marshmallows make one more heart */
            toast("🍫 New Year's week hot chocolate at Seven Shores: the marshmallows arrange themselves into a heart, and the regulars toast you — because in Uptown, every cup is a countdown in a mug.");
          } else {
            const l = ["🍫 Second hot chocolate? At Seven Shores that's called 'doing inventory.'", "🍫 The marshmallows arrange themselves into a heart. Nobody knows how.", "🍫 Cocoa weather outside — the window seat is fully booked by mugs."];
            toast(l[factI % l.length]); factI++;
          }
        } },
      { x: 690, emoji: "☕", label: "Order at the counter", fn: openSeven },
    ];
  }

  function shopHotspots() {
    return [
      ifDoor("Step back onto Willis Way"),
      { x: 205, emoji: "🪞", label: "Strike a pose", fn: () => {
          const st = GameAPI.state;
          const p = POSES[Math.floor(Math.random() * POSES.length)];
          st.pose = p.id; GameAPI.save();
          const bob = document.querySelector("#if-bob");
          if (bob) { bob.innerHTML = figure(st, p.id); lightFigures(); }
          toast(`${p.icon} Strike a pose — ${p.n}! Looking sharp in Willis Way Wears!`);
          heartBurst(inside.px, IFEET - 130);
          beep(600, 0.06); beep(720, 0.08, "sine", 0.04, 0.07);
        } },
      { x: 295, emoji: "🧢", label: "Try on the Uptown cap", fn: () => {
          /* round 106: the cap wall between the mirror and the racks */
          const l = [
            "🧢 The Uptown cap goes on, brim crooked, and suddenly you own King Street. The mirror agrees. Completely.",
            "🧢 Cap wall: maple red, ION blue, and one with a crokinole board on it. The crokinole one wins, obviously.",
            "🧢 You try on the cap 'just once.' The cashier clears everything else away. It's yours now.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(587, 0.06, "triangle");
        } },
      { x: 385, emoji: "👕", label: "Browse the racks", fn: () => { toast("So many Uptown originals on these racks — the Collection shelf glows to the right!"); beep(520, 0.06); } },
      { x: 512, emoji: "🧵", label: "Admire the mannequin's look", fn: () => {
          toast("🧵 The blue mannequin wears this season's Uptown look: denim, sunshine yellow, and trail-walking shoes. Iconic.");
          beep(659, 0.07, "triangle");
        } },
      { x: 606, emoji: "🧣", label: "Ask about today's new arrivals", fn: () => {
        /* round 210: the new-arrivals rail between the mannequin and the counter */
        /* round 304: New Year's week — the rail gets one more colour */
        if (nyeCountdown() !== null) {
          toast("🧣 New Year's week at Willis Way Wears: the new-arrivals rail holds one more colour — the red that answers 'uptown' at midnight, and the fitting mirror stays free all week.");
          beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
          return;
        }
        const l = [
          "🧣 'Just steamed,' says the boutique — the new-arrivals rail near the counter holds uptown's best colour this week, and the fitting mirror is right behind you.",
          "🧣 You check the new-arrivals rail: a scarf the colour of the Public Square at nine, and a jacket that answers 'uptown' before you do.",
          "🧣 The new arrivals smell like cedar and possibility. The boutique nods: 'Take your time — the mirror's free today.'",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
      } },
      { x: 700, emoji: "🛍️", label: "Shop the Collection", fn: openShop },
    ];
  }

  function hotelHotspots() {
    return [
      ifDoor("Step back onto King Street"),
      { x: 90, emoji: "🏛️", label: "Visit the brewery cavern", fn: () => {
          const st = GameAPI.state;
          if (!st.done.cavern) {
            st.done.cavern = true; GameAPI.save();
            addCoins(2); sfx.buy();
            showModal(`<div class="result"><div class="big-emoji">🏛️🍺</div>
              <h2>The Brewery Cavern</h2>
              <p>Beyond the semicircular arched entrance hides a rare storage cavern with a vaulted stone ceiling — part of Waterloo's first brewery, operated by brewer Wilhelm Rebscher from 1842 and later renamed the <b>Lion Brewery</b> by the Huether family. The Adlys family, who restored the hotel in 1953, uncovered the cavern in 1961 when the city paved the lot behind.</p>
              <p class="payout">+2 🪙 — the clerk pours a toast to 1842.</p>
              <button class="big-btn" id="rok">Cheers!</button></div>`);
            $("#rok").addEventListener("click", closeModal);
          } else {
            toast("🏛️ The cavern keeps its cool — vaulted stone, arched entrance, and the quiet of 1842.");
            sfx.hit();
          }
        } },
      { x: 183, emoji: "☎️", label: "Call home from the red phone box", fn: () => {
        /* round 305: New Year's week — the red phone box gets one more call */
        if (nyeCountdown() !== null) {
          toast("☎️ Ring-ring... “Hello? It's me — down in Uptown Waterloo, and the whole street is getting ready for New Year's Eve. Save me a spot at the countdown!”");
          beep(440, 0.1, "square", 0.03); beep(440, 0.1, "square", 0.03, 0.18);
          return;
        }
        toast("☎️ Ring-ring... “Hello? It's me — down in Uptown Waterloo, having the best day!”");
        beep(440, 0.1, "square", 0.03); beep(440, 0.1, "square", 0.03, 0.18);
        } },
      { x: 140, emoji: "📜", label: "Read the years plaque", fn: () => {
        /* round 305: New Year's week — the plaque has seen decades turn */
        if (nyeCountdown() !== null) {
          toast("📜 New Year's week at the Huether: the plaque counts 1842 to now — brewery, Lion Brewery, Ewald House, Hotel Kent, heritage-designated since 1988 — and it has watched more years turn than most uptown landmarks.");
          return;
        }
        toast("📜 The plaque: Rebscher's 1842 brewery on Snider land, the Huethers' Lion Brewery, Ewald House, Hotel Kent — and the Huether name back in 1987, heritage-designated in 1988.");
          beep(523, 0.06, "triangle");
        } },
      { x: 247, emoji: "☕", label: "Read the Café 1842 board", fn: openCafe1842 },
      { x: 290, emoji: "🔑", label: "Ask about Room 1906", fn: () => {
          const st = GameAPI.state;
          if (!st.done.roomKey) {
            st.done.roomKey = true; GameAPI.save();
            addCoins(4);
            showModal(`<div class="result"><div class="big-emoji">🔑</div>
              <h2>The key to Room 1906!</h2>
              <p>The concierge produces a heavy brass key from the rack: “Room 1906 — the corner room over King Street, with the best view in Uptown. On the house for a good guest.”</p>
              <p class="payout">+4 🪙 — the concierge insists you tip the bellhop.</p>
              <button class="big-btn" id="rok">With thanks!</button></div>`);
            $("#rok").addEventListener("click", closeModal);
          } else {
            toast("🔑 Room 1906's brass key hangs proud on the rack. Uptown royalty.");
            sfx.hit();
          }
        } },
      { x: 335, emoji: "📻", label: "Up to the record-listening lounge", fn: () => {
          /* round 96: the lounge the elevator toast already promised — headphones on, the world off */
          const st = GameAPI.state;
          if (!st.done.huetherLounge) {
            st.done.huetherLounge = true; GameAPI.save();
            addCoins(1);
            toast("📻 Up the back stairs to the record-listening lounge: headphones on, the world off. The house record is something with a trumpet on the cover, and the trumpet is having a moment. +1 🪙 — the lounge's tip jar is a milk crate.");
            heartBurst(inside.px, IFEET - 140);
            beep(392, 0.08, "triangle"); beep(494, 0.1, "triangle", 0.05, 0.09);
          } else {
            /* round 298: New Year's week — one more record before midnight */
            if (nyeCountdown() !== null) {
              toast("📻 New Year's week in the listening lounge: one more 45 before midnight — the trumpet on side B gets the last spin, headphones on, the world politely off until the countdown.");
            } else {
              const l = ["📻 The lounge keeps a 45 on the turntable, side B. It keeps spinning out of respect.", "📻 The listening-lounge rule: one record, two songs, no skipping. Uptown patience, set to vinyl.", "📻 From the lounge chair: the ceiling's high, the trumpet's warm, and King Street is just a rumour through the floor."];
              toast(l[gardenI % l.length]); gardenI++;
            }
            beep(330, 0.08, "sine");
          }
        } },
      { x: 380, emoji: "🛎️", label: "Ring the reception bell", fn: () => {
          if (GameAPI.state.night) {
            toast("🛎️ Ding-dong… The night clerk looks up from the crossword: “Quiet night at the Huether. Just the radio jazz and the elevator's hum. Take the long way to Room 1906.”");
          } else {
            toast("🛎️ Ding-dong! The night clerk looks up: “Welcome to the Huether! You're right where the locals are.”");
          }
          heartBurst(inside.px, IFEET - 150);
          beep(880, 0.09, "triangle"); beep(1174, 0.12, "triangle", 0.04, 0.1);
        } },
      { x: 470, emoji: "🌇", label: "Up to the rooftop patio", fn: () => {
          /* round 90: the Huether's rooftop patio over King Street — repo-established */
          const st = GameAPI.state;
          if (!st.done.roofPatio) {
            st.done.roofPatio = true; GameAPI.save();
            addCoins(2); sfx.buy();
            showModal(`<div class="result"><div class="big-emoji">🌇🔔</div>
              <h2>The rooftop patio</h2>
              <p>The Huether's patio floats over King Street: below, the street hums toward the square, the fountain glints, and the ION hums past. Above, the old Huether bell chimes the hour — night owls and early risers both look up. This is the best seat in Uptown, and it has been since 1855.</p>
              <p class="payout">+2 🪙 — the bartender insists the view deserves a tip.</p>
              <button class="big-btn" id="rok">Stay for sunset.</button></div>`);
            $("#rok").addEventListener("click", closeModal);
          } else {
            const l = ["🌇 From the patio: King Street heading south, the square's lights blinking on. Somebody below is walking a dog that definitely knows the way home.", "🌇 The rooftop in golden hour: the bell, the breeze, and the whole of Uptown laid out like a postcard that sent itself.", "🌇 Night on the patio: the ION's ding-dong carries up here, and the stars file in politely behind the streetlights."];
            toast(l[gardenI % l.length]); gardenI++;
            heartBurst(inside.px, IFEET - 140);
            beep(523, 0.07, "triangle"); beep(659, 0.09, "triangle", 0.05, 0.08);
          }
        } },
      { x: 564, emoji: "🛗", label: "Take the elevator up", fn: () => {
          toast("🛗 Ding! Upstairs: the pub, a record-listening lounge, and the best King Street view in Uptown.");
          beep(660, 0.1); beep(520, 0.14, "sine", 0.04, 0.12);
        } },
      roomLink(630, "🎷", "Enter the Jazz Room off the lobby", "jazzroom"),
      { x: 700, emoji: "🍺", label: "Step into the Huether Pub", fn: openPub },
    ];
  }

  function millHotspots() {
    return [
      ifDoor("Step back into Waterloo Park"),
      { x: 170, emoji: "🎡", label: "Admire the water wheel", fn: () => {
          toast("🎡 The replica's 12-foot water wheel turns slow and steady. The original mill's wheel was 18 feet — powered by Beaver Creek, now Laurel Creek, which still flows under Waterloo Public Square.");
          beep(196, 0.12, "sine"); beep(147, 0.16, "sine", 0.04, 0.14);
        } },
      { x: 245, emoji: "📜", label: "Read the mill's timeline", fn: () => {
        /* round 222: the framed timeline between the water wheel and the vane */
        /* round 304: New Year's week — the timeline gains one frame */
        if (nyeCountdown() !== null) {
          toast("📜 New Year's week by the mill: Erb settles in 1806, the mill rises in 1816, the replica by the creek in 1997 — and the timeline is ready for its next entry whenever you are.");
          beep(196, 0.12, "sine");
          return;
        }
        const l = [
          "📜 The mill's timeline, framed by the wheel: Erb settles in 1806, the mill is built in 1816 and draws farmers from miles around — and in 1997 the replica rises by the creek.",
          "📜 1806, 1816, 1997 — three dates, one creek. The original turned wheat; the replica turns water and story.",
          "📜 You trace the timeline with a finger: the 1816 mill pulled farmers from miles around. The 1997 replica pulls everyone else.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(392, 0.07, "sine"); beep(494, 0.09, "sine", 0.05, 0.09);
      } },
      { x: 320, emoji: "🐓", label: "Watch the weather vane", fn: () => {
          /* round 92: the mill's weather vane — 'on a windy day it spins like it's showing off' */
          const st = GameAPI.state;
          if (!st.done.vaneWatch) { st.done.vaneWatch = true; GameAPI.save(); addCoins(1); }
          let line;
          if (st.winter) line = "🐓 The weather vane points hard north — Winterloo proper. The creek breeze says so, and the vane agrees.";
          else if (st.rain) line = "🐓 The weather vane spins like it's showing off — rainy day on King Street, and the vane is having the time of its life.";
          else if (st.night) line = "🐓 Night falls on the mill: the vane settles, the water wheel keeps turning, and the stars file in politely.";
          else line = "🐓 A fine Uptown day — the vane points with the confidence of something that has never been anywhere.";
          toast(line);
          heartBurst(inside.px, IFEET - 130);
          beep(587, 0.07, "triangle"); beep(440, 0.09, "sine", 0.05, 0.08);
        } },
      /* round 203: the creek under the floor — between the vane and the window */
      { x: 360, emoji: "💧", label: "Listen to the creek", fn: () => {
          toast("💧 Under the floor, the creek keeps its low running commentary — the same water the 1816 mill turned, the same water the 1997 replica turns, going nowhere but on.");
          beep(262, 0.08, "sine"); beep(196, 0.1, "sine", 0.06, 0.09);
        } },
      { x: 400, emoji: "🪟", label: "Look out the mill window", fn: () => {
          /* round 107: the mill window over the creek */
          const st = GameAPI.state;
          const line = st.winter
            ? "🪟 From the mill window: the creek runs half-frozen, and the far bank of Waterloo Park is holding its breath. Snow on every branch."
            : st.rain
              ? "🪟 Rain rings the creek from the mill window — every ripple a tiny crown. The water wheel doesn't mind; it's used to being rinsed."
              : "🪟 From the mill window: the creek hurries under the square, carrying every leaf like it's late for something. The water wheel keeps its own slow time.";
          toast(line);
          beep(392, 0.08, "sine");
        } },
      { x: 470, emoji: "⚙️", label: "Watch the millstones turn", fn: () => {
          toast("⚙️ The great stones turn — wheat in, flour out! Farmers called it “the best mill site west of the Grand River”, and while their grain was ground they traded news by the basement fireplace.");
          heartBurst(inside.px, IFEET - 130);
          beep(330, 0.08, "triangle"); beep(392, 0.1, "triangle", 0.04, 0.09);
        } },
      { x: 580, emoji: "🌾", label: "Grind a sack of flour", fn: () => {
          const st = GameAPI.state;
          if (!st.done.flourGrind) {
            st.done.flourGrind = true; GameAPI.save();
            addCoins(2);
            toast("🌾 You turn the crank and the stones grind slow and steady — a sack of flour for the Uptown bakers! The Snider family milled here for four generations, 1829 to the late 1920s. +2 🪙 (the miller insists)");
            heartBurst(inside.px, IFEET - 130);
            beep(196, 0.1, "sine"); beep(262, 0.12, "sine", 0.04, 0.12);
          } else {
            toast("🌾 The stones turn — wheat in, flour out, just like the Snider days.");
            sfx.hit();
          }
        } },
      /* round 198: the flour's itinerary — between the grind crank and the barrels */
      { x: 525, emoji: "🥐", label: "Ask where the flour goes", fn: () => {
          toast("🥐 The flour's itinerary: Seven Shores' sticky buns at dawn, the Uptown bakers' morning loaves, and one ant with marathon focus on the park path.");
          beep(392, 0.06, "triangle"); beep(494, 0.08, "triangle", 0.05, 0.07);
        } },
      { x: 700, emoji: "🛢️", label: "Peek in the flour barrels", fn: () => {
          toast("🛢️ Barrels of fresh flour for the Uptown bakers — Seven Shores always buys local! Four generations of Snider flour, if you please.");
          beep(520, 0.07);
        } },
    ];
  }

  /* ----- riding the ION light rail ----- */
  let railRide = false;

  function ionHotspots() {
    if (railRide) return [];
    return [ifDoor("Step off the ION")];
  }

  function openIonRide() {
    showModal(`<div class="result"><div class="big-emoji">🚊💙</div>
      <h2>Ride the ION</h2>
      <p class="mini-sub"><b>Waterloo Public Square station</b> opened in <b>2019</b>, in the rail corridor at King St at the north end of the Square. Uptown runs one-way: north on King (this platform, northbound only), south on Caroline — the southbound stop is <b>Willis Way station</b>, about <b>200 metres</b> away. The station's feature wall is <b>dark &amp; light blue glass tiles</b>, GRT buses <b>5, 7 &amp; 16</b> connect, and it's a short walk to the Shops at Waterloo Town Square, Perimeter Institute, the Balsillie School and the Public Library.</p>
      <p class="tiny">Holiday service (Dec 21 – Jan 3): on Christmas Day, ION route 301 runs every 30 minutes instead of every 10 — the last trains leave Conestoga at 7:10 p.m. and Fairway at 7:00 p.m. Plan the evening around that, and the ding-dong will still be friendly.</p>
      ${mysteryClueLeft("ion") ? '<button class="big-btn" id="my-ion">🔍 Ask about the missing scrapbook page</button><div style="height:8px"></div>' : ""}
      <button class="big-btn" id="ion-board">Board the ION 🎫</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="ion-badge">${GameAPI.state.done.ionBadge ? "🎫 Admire the conductor badge" : "🎫 Ask the conductor for a badge"}</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="ion-announce">📢 Hear the platform announcement</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Not today</button></div>`);
    /* prompt 11: a rider remembers tucking a loose page into the scrapbook */
    const myIon = $("#my-ion");
    if (myIon) myIon.addEventListener("click", () => { giveClue("ion"); openIonRide(); });
    $("#ion-board").addEventListener("click", rideIon);
    $("#ion-badge").addEventListener("click", () => {
      const st = GameAPI.state;
      if (!st.done.ionBadge) {
        st.done.ionBadge = true; GameAPI.save();
        addCoins(3);
        showModal(`<div class="result"><div class="big-emoji">🎫⭐</div>
          <h2>Conductor badge earned!</h2>
          <p>The conductor grins from the cab: "Every rider who says please and thank you gets one. Ding-dong — next stop, proud!"</p>
          <p class="payout">+3 🪙 — the fare was free, the badge is priceless.</p>
          <button class="big-btn" id="rok">All aboard! 🚊</button></div>`);
        $("#rok").addEventListener("click", closeModal);
      } else {
        toast("🎫 The conductor nods from the cab: 'Still riding smooth, champ.'");
        closeModal();
      }
    });
    $("#ion-announce").addEventListener("click", () => {
      const st = GameAPI.state;
      const first = !st.done.ionAnnounce;
      if (first) { st.done.ionAnnounce = true; GameAPI.save(); addCoins(1); }
      closeModal();
      toast("📢 'Ding-dong. The ION to Waterloo Region is now boarding at Platform 1. Mind the gap, and enjoy the ride.'");
      setTimeout(() => toast("🚊 'Next: Waterloo Public Square, Uptown Waterloo — home of the jazz festival and the best sticky buns in the region.'"), 3300);
    });
    $("#rok").addEventListener("click", closeModal);
  }

  function rideIon() {
    if (railRide) return;
    railRide = true;
    closeModal();
    enterInterior("ion");
    toast("🚊 Ding-dong! Doors closing… next stop: everywhere!");
    beep(660, 0.12); beep(520, 0.16, "sine", 0.04, 0.16);
    setTimeout(() => { if (railRide) toast("🌆 Rolling along the corridor — look at Uptown glide by!"); }, 2600);
    setTimeout(() => {
      if (!railRide) return;
      railRide = false;
      exitInterior();
      addCoins(5);
      toast("🚊 Back at Public Square Station in record time! +5 🪙 — the ION never keeps you waiting.");
      sfx.buy();
    }, 7200);
  }

  /* ----- splash pad ----- */
  const SPLASH_LINES = [
    "💦 SPLASH! The micro-mists dance in the sun — best cooling spot in Waterloo Park!",
    "💦 You hop between the jets — the ground fountain goes WHOOSH!",
    "💦 Splash city! The ducks in Silver Lake are NOT amused.",
    "💦 A rogue fountain soaks you head to toe. Worth it! ❄️",
  ];
  let splashI = 0;

  function openSplash() {
    const st = GameAPI.state;
    if (st.winter) {
      showModal(`<div class="result"><div class="big-emoji">❄️💦</div>
        <h2>Splash Pad — closed for Winterloo</h2>
        <p class="mini-sub">The jets are drained and the pad is tucked in for the winter. It reopens when the season turns — toggle ❄️ Winterloo off to play!</p>
        <button class="big-btn" id="rok">Fair enough</button></div>`);
      $("#rok").addEventListener("click", closeModal);
      return;
    }
    showModal(`<div class="result"><div class="big-emoji">💦🌞</div>
      <h2>Splash Pad — Waterloo Park</h2>
      <p class="mini-sub">A zero-depth splash pad by Silver Lake: ground fountains, jets and micro-mists — the coolest spot in Uptown on a hot day.</p>
      <button class="big-btn" id="splash-go">💦 Splash around!</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Watch from the bench</button></div>`);
    $("#splash-go").addEventListener("click", () => {
      heartBurst(player.x, FEET - 120);
      beep(700, 0.05, "sine"); beep(880, 0.06, "sine", 0.04, 0.06); beep(620, 0.07, "sine", 0.04, 0.13);
      toast(SPLASH_LINES[splashI % SPLASH_LINES.length]);
      splashI++;
      if (!st.done.splash) {
        st.done.splash = true; GameAPI.save();
        addCoins(4);
        toast("First splash of the season! +4 🪙 — someone left a towel here for you.");
      }
      closeModal();
    });
    $("#rok").addEventListener("click", closeModal);
  }

  /* ----- Four All Ice Cream — Uptown Scoop Shop (real flavours) ----- */
  const FLAVOURS = [
    ["🍦", "Vanilla Bean", "The one everyone comes back for — real vanilla bean, creamy and classic."],
    ["🍫", "Chocolate Milk", "Rich, cocoa-deep, tastes like the best sip of chocolate milk. A Four All legend."],
    ["🍪", "Cookies & Cream", "Cold cream with crushed chocolate cookies folded through — crunchy to the last spoonful."],
    ["🎂", "Birthday Cake", "Sweet cake batter with rainbow sprinkles — tastes like a party in a cup."],
    ["🍮", "Salted Caramel Swirl", "Buttery caramel ribbons plus a pinch of sea salt. Adults keep pretending it's theirs."],
    ["🌿", "Mint Fudge Ripple", "Cool mint with dark fudge ripple — the classic that divides the table (and wins)."],
    ["🍪", "Chocolate Chip Cookie Dough", "Safe-to-eat dough plus chocolate chips — the most fun scoop on the board."],
    ["🍯", "Hokey Pokey", "Vanilla loaded with honeycomb toffee crunch. Pure childhood, straight from the Four All board."],
  ];
  const FOURALL_BOARD = [
    "Vanilla Bean", "Chocolate Milk", "Cookies & Cream", "Birthday Cake", "Salted Caramel Swirl",
    "Mint Fudge Ripple", "Chocolate Chip Cookie Dough", "Hokey Pokey", "Espresso Chip",
    "Maple Crème Brûlée", "Strawberries & Cream", "Chocolate Brownie Chunk", "Gingerbread Cookie",
    "Saturday Morning Cartoons", "Chocolate Orange", "White Chocolate Candy Cane", "Pumpkin Pie",
    "Spice Girl (Brown Sugar & Cinnamon)", "Whisky & Espresso", "Lemon Coconut Square", "Apple Caramel Crisp",
  ];

  function openIceCream() {
    const draw = (served) => {
      if (served) {
        showModal(`<div class="result"><div class="big-emoji">${served[0]}🍦</div>
          <h2>${served[1]} — yum!</h2>
          <p class="mini-sub">${served[2]}</p>
          <p class="payout">+3 🪙 — worth every drip on a hot Uptown day.</p>
          <button class="big-btn" id="ice-again">Order another</button>
          <div style="height:8px"></div>
          <button class="big-btn" id="rok">Thanks — see you at the scoop shop!</button></div>`);
        $("#ice-again").addEventListener("click", () => draw(null));
        $("#rok").addEventListener("click", closeModal);
        return;
      }
      showModal(`<div class="result"><div class="big-emoji">🍦🍨</div>
        <h2>Four All Ice Cream — Uptown Scoop Shop</h2>
        <p class="mini-sub">The real Four All flavours, scooped fresh: pints, mini cups and cones — plus “Fill Your Box” if you can't choose just one.${nyeCountdown() !== null ? " New Year's week, and open year-round as ever — the Fill Your Box debate (four or more, up to eight) is officially at peak intensity." : ""}</p>
        <p>What sounds good?</p>
        ${FLAVOURS.map((f, i) => `<button class="big-btn ice-order" data-i="${i}">${f[0]} ${f[1]}</button>`).join("")}
        <div style="height:8px"></div>
        <button class="big-btn" id="ice-board">📜 The full flavour board — all 21 pints</button>
        <div style="height:8px"></div>
        <button class="big-btn" id="in-fourall">🚪 Step inside the scoop shop</button>
        <div style="height:8px"></div>
        <button class="big-btn" id="ice-about">🐄 The Four All story — founder, Guernsey milk &amp; the 4+4 board</button>
        <div style="height:8px"></div>
        <button class="big-btn" id="rok">Just browsing</button>
        <p class="tiny">75 King St. S, Unit 56 — entrance on Willis Way · (519) 888-8387 · fourall.ca · open year-round.</p>
        ${hoursNote("icecream")}</div>`);
      document.querySelectorAll(".ice-order").forEach((btn) =>
        btn.addEventListener("click", () => {
          addCoins(3);
          markDone("icecream");
          sfx.buy();
          draw(FLAVOURS[+btn.dataset.i]);
        }));
      $("#ice-board").addEventListener("click", () => {
        showModal(`<div class="result"><div class="big-emoji">📜🍧</div>
          <h2>Four All — the full flavour board</h2>
          <p class="mini-sub">Pints $12 · mini cups for little hands · cones &amp; sundaes — with vegan &amp; gluten-free options too. Uptown Scoop Shop hours: closed Mondays · Tue–Thu 2–9pm · Fri &amp; Sat 12–10pm · Sun 12–9pm. Can't pick? “Fill Your Box”: choose 4 or more flavours and box them up to 8.</p>
          <div style="max-height:340px;overflow-y:auto;text-align:left">
            ${FOURALL_BOARD.map((f) => `<p style="margin:3px 0"><b>🍨 ${f}</b></p>`).join("")}
          </div>
          <p class="mini-sub" style="margin-top:6px">4️⃣ The board works in fours: four standard flavours — Vanilla Bean, Chocolate Milk, Salted Caramel &amp; Mad Cat Espresso (beans from a Cambridge roaster) — plus four new rotating varieties every month.</p>
          <p class="mini-sub">🌞 Summer 2026 seasonal four: Lemon Lavender Blueberry (GF) · Goose Tracks (GF — matcha with white chocolate almond bark) · Roasted Strawberry Rhubarb Sorbet (V, GF) · Zobo Hibiscus Sherbet (V, GF — hibiscus, ginger, clove, star anise &amp; lemon).</p>
          <div style="height:10px"></div>
          <button class="big-btn" id="ice-back">↩️ Back to the counter</button>
          <div style="height:8px"></div>
          <button class="big-btn" id="rok">Thanks — see you at the scoop shop!</button></div>`);
        $("#ice-back").addEventListener("click", () => draw(null));
        $("#rok").addEventListener("click", closeModal);
      });
      $("#in-fourall").addEventListener("click", () => enterInterior("fourall"));
      $("#ice-about").addEventListener("click", openIceCreamAbout);
      $("#rok").addEventListener("click", closeModal);
    };
    draw(null);
  }

  function openIceCreamAbout() {
    showModal(`<div class="result"><div class="big-emoji">🐄🍦</div>
      <h2>The Four All Story</h2>
      <p class="mini-sub">75 King St. S, Unit 56, Waterloo — entrance on Willis Way · (519) 888-8387 · fourall.ca</p>
      <p>🎓 <b>The founder</b> — <b>Ajoa Mintah</b> graduated from UW's chemical engineering program, worked six years in the automotive sector and nine as a consultant — then took a course on food process engineering and came up with the idea to make ice cream. Four All was born: locally sourced, all-natural, and well-tolerated by folks with milk sensitivities.</p>
      <p>🐄 <b>The Guernsey milk</b> — the ice cream is made with milk from <b>Guernsey cows</b>, whose milk protein is typically better tolerated. Plus <b>gluten-free waffle cones</b>, <b>dairy-free whipped cream</b> and vegan options — nobody gets left out of the scoop line.</p>
      <p>4️⃣ <b>The board works in fours</b> — four standard flavours: Vanilla Bean, Chocolate Milk, Salted Caramel &amp; <b>Mad Cat Espresso</b> (beans from a Cambridge roaster) — plus <b>four new rotating varieties every month</b>. Summer 2026's seasonal four: Lemon Lavender Blueberry (GF), Goose Tracks (GF — matcha with white chocolate almond bark), Roasted Strawberry Rhubarb Sorbet (V, GF) and Zobo Hibiscus Sherbet (V, GF — hibiscus, ginger, clove, star anise &amp; lemon).</p>
      <p>🏭 <b>Two scoop shops</b> — Uptown Waterloo at 75 King St. S (this one) and the <b>DTK Factory &amp; Scoop Shop at 97 King St. W, Kitchener</b> · (519) 745-0091. Free local pickup (ready within 24 hours) and delivery within 72 hours to Kitchener, Waterloo, Cambridge, Guelph, Elmira &amp; St. Jacobs.</p>
      <p class="tiny">4.6★ from 1,100+ Google reviews · open year-round · Uptown hours: closed Mondays · Tue–Thu 2–9pm · Fri &amp; Sat 12–10pm · Sun 12–9pm.</p>
      <button class="big-btn" id="rok">Guernsey milk, four in fours — worth the scoop.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  /* round 78: the mural practice wall — six brush colours, twelve strokes at a time */
  const MURAL_COLORS = ["#ef476f", "#ffd166", "#06d6a0", "#4cc9f0", "#f78c6b", "#b388eb"];
  let muralColorI = 0;
  function muralRepaint() {
    const cv = $("#mural-canvas");
    if (cv) {
      const strokes = GameAPI.state.muralStrokes || [];
      cv.innerHTML = `<rect x="0" y="118" width="320" height="22" fill="#d8cbb0"/>` +
        strokes.map((s) => `<circle cx="${s.x}" cy="${s.y}" r="7" fill="${s.c}" opacity=".85"/><circle cx="${s.x - 2}" cy="${s.y - 2}" r="2.4" fill="#fff" opacity=".55"/>`).join("");
    }
    const pal = $("#mural-palette");
    if (pal) pal.querySelectorAll("[data-mc]").forEach((b) => {
      const on = +b.dataset.mc === muralColorI;
      b.classList.toggle("on", on);
      b.style.border = on ? "2px solid #2a1a14" : "2px solid transparent";
    });
  }

  function openMural() {
    showModal(`<div class="result"><div class="big-emoji">🎨🍁</div>
      <h2>The Laurel Community Mural</h2>
      <p class="mini-sub">A hand-painted wall of colour at the east end of the trail — a big red poppy, a golden sun, green hills and a winding blue creek, all flowing into one giant maple leaf.</p>
      <p class="mini-sub">${GameAPI.state.winter
        ? "Local artists paint a new panel every season — right now it's the Winterloo edition: icy blues, frosty hills and a snow-dusted maple leaf." + (nyeCountdown() !== null ? " New Year's week: the artists have added one gold streak across the whole wall — for the countdown." : "")
        : GameAPI.state.rain
          ? "Local artists paint a new panel every season — the rain has the colours running together into a tie-dye, and the artists love it."
          : "Local artists paint a new panel every season. Right now it's screaming “hello” in every colour imaginable."}</p>
      ${mysteryClueLeft("mural") ? '<button class="big-btn" id="my-mural">🔍 Ask about the missing scrapbook page</button><div style="height:8px"></div>' : ""}
      <div style="margin:10px 0;text-align:left">
        <p class="tiny" style="margin:4px 0">🖌️ The practice wall beside the mural is yours — tap it to leave a brushstroke (twelve at a time), and pick your colour:</p>
        <svg id="mural-canvas" viewBox="0 0 320 140" style="width:100%;max-width:340px;display:block;border-radius:8px;border:2px solid #d8cbb0;background:#efe7d6;cursor:crosshair"></svg>
        <div class="toggle-row" id="mural-palette" style="margin-top:6px"></div>
        <button class="big-btn small" id="mural-wipe" style="margin-top:6px">🧽 Wipe your strokes</button>
      </div>
      <div style="height:8px"></div>
      <button class="big-btn" id="mural-admire">✨ Admire it for a while</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="mural-bitsy">🐈 Sneak up on the orange cat</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="mural-fetch">🎾 Play fetch with Bitsy</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="mural-photo">📸 Photograph Bitsy</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="mural-guestbook">✍️ Sign the guestbook</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="mural-gallery">🖼️ Browse the gallery wall</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="mural-paint">🖌️ Grab a brush and help paint</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Walk on</button></div>`);
    /* prompt 11: a kid painting the new panel swears the wind pinned a page to the easel */
    const myMural = $("#my-mural");
    if (myMural) myMural.addEventListener("click", () => { giveClue("mural"); openMural(); });
    /* round 78: the practice wall — your brushstrokes stay on it between visits */
    const cv = $("#mural-canvas");
    if (cv) {
      cv.addEventListener("click", (e) => {
        const st2 = GameAPI.state;
        if (!st2.muralStrokes) st2.muralStrokes = [];
        const r = cv.getBoundingClientRect();
        const w = r.width || 320, h = r.height || 140;
        const x = Math.max(6, Math.min(314, Math.round(((e.clientX - r.left) * 320) / w)));
        const y = Math.max(6, Math.min(134, Math.round(((e.clientY - r.top) * 140) / h)));
        st2.muralStrokes.push({ x, y, c: MURAL_COLORS[muralColorI] });
        if (st2.muralStrokes.length > 12) st2.muralStrokes.shift();
        GameAPI.save();
        muralRepaint();
        sfx.hit();
      });
      const pal = $("#mural-palette");
      pal.innerHTML = MURAL_COLORS.map((c, i) => `<button class="pill ${i === muralColorI ? "on" : ""}" data-mc="${i}" style="background:${c};color:#fff;border:2px solid ${i === muralColorI ? "#2a1a14" : "transparent"}" aria-label="brush colour"></button>`).join("");
      pal.querySelectorAll("[data-mc]").forEach((b) =>
        b.addEventListener("click", () => { muralColorI = +b.dataset.mc; muralRepaint(); }));
      $("#mural-wipe").addEventListener("click", () => {
        GameAPI.state.muralStrokes = []; GameAPI.save();
        muralRepaint();
        toast("🧽 You wipe the practice wall clean. Every muralist erases — the real wall keeps its colours forever.");
      });
      muralRepaint();
    }
    $("#mural-admire").addEventListener("click", () => {
      heartBurst(player.x, FEET - 140);
      beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
      toast("🎨 The mural seems to glow a little brighter when someone stops to look. Beautiful.");
      closeModal();
    });
    $("#mural-bitsy").addEventListener("click", () => {
      const st = GameAPI.state;
      heartBurst(player.x, FEET - 90);
      beep(196, 0.14, "sawtooth", 0.02); beep(196, 0.14, "sawtooth", 0.02, 0.18); beep(233, 0.2, "sawtooth", 0.02, 0.36);
      if (!st.done.bitsyMural) {
        st.done.bitsyMural = true; GameAPI.save();
        addCoins(5);
        toast("🐈 MEOW — it's Bitsy! The neighbour's great escape has been holding court at the mural ever since. She blinks slowly… +5 🪙 for services as official mural cat.");
        closeModal();
      } else {
        toast("🐈 Bitsy purrs like a tiny motor and saves you a sunspot. Best cat in Uptown.");
      }
    });
    $("#mural-fetch").addEventListener("click", () => {
      const st = GameAPI.state;
      st.fetchPlays = (st.fetchPlays || 0) + 1; GameAPI.save();
      heartBurst(player.x + 60, FEET - 70);
      beep(700, 0.05); beep(880, 0.07, "sine", 0.04, 0.07); beep(1046, 0.09, "sine", 0.04, 0.15);
      closeModal();
      const lines = [
        "🎾 You toss the ball — Bitsy is a blur of orange! She bounds back with it, tail straight up.",
        "🎾 Fetch round two! Bitsy fakes left, spins, and steals the ball right back from you.",
        "🎾 Mid-air pounce! Bitsy presents the ball proudly, as if to say: 'again?'",
        "🎾 Bitsy drops the ball at your feet and gives the mural one last look of approval.",
      ];
      if (st.fetchPlays === 1) {
        addCoins(3);
        toast("🎾 First game of fetch! Bitsy was so pleased she left her favourite ball behind as a thank-you — +3 🪙!");
      } else {
        toast(lines[(st.fetchPlays - 1) % lines.length]);
      }
    });
    $("#mural-photo").addEventListener("click", () => {
      const st = GameAPI.state;
      closeModal();
      if (!st.done.bitsyPhoto) {
        st.done.bitsyPhoto = true; GameAPI.save();
        addCoins(5);
        heartBurst(player.x, FEET - 90);
        toast("📸 Click! The perfect shot: Bitsy mid-blink, mural colours glowing behind her. The photo goes up at Seven Shores' community board — +5 🪙 from the very impressed staff.");
      } else {
        toast("📸 Bitsy strikes her best 'pretend I'm asleep' pose for the camera. Iconic.");
        heartBurst(player.x, FEET - 90);
      }
    });
    $("#mural-guestbook").addEventListener("click", () => {
      const st = GameAPI.state;
      closeModal();
      if (!st.done.guestbook) {
        st.done.guestbook = true; GameAPI.save();
        addCoins(2);
        toast("✍️ You sign the mural guestbook under Bitsy's paw print. 'Visited with the best doggo in Uptown' — the artists frame the page. +2 🪙.");
      } else {
        toast("✍️ Your guestbook page is already framed by the mural. Take a bow.");
        heartBurst(player.x, FEET - 90);
      }
    });
    $("#mural-gallery").addEventListener("click", () => {
      const st = GameAPI.state;
      if (!st.done.muralGallery) {
        st.done.muralGallery = true; GameAPI.save();
        addCoins(2);
        sfx.buy();
        toast("🖼️ The gallery wall beside the mural: rotating mini-masterpieces by Uptown kids. You find your own scribble from three years ago and feel very seen. +2 🪙 from the artists.");
      } else {
        const lines = [
          "🖼️ New on the gallery wall: a sunset painted entirely in crayon stubs. Masterful.",
          "🖼️ A tiny portrait of Bitsy hangs where the sunflower used to be. She preens.",
          "🖼️ The kids are arguing (creatively) about whether the creek should be purple. It should.",
        ];
        toast(lines[gardenI % lines.length]); gardenI++;
      }
      closeModal();
    });
    $("#mural-paint").addEventListener("click", () => {
      playTiming({ emoji: "🖌️", title: "Help Paint the Mural", verb: "Stroke",
        howto: "An artist hands you a brush: one steady stroke at a time. Land each in the green zone and your mark joins the mural forever!",
        rounds: 3, per: 1, bonus: 2, speed: 1.8, flag: "paint", resultEmoji: "🎨" });
    });
    $("#rok").addEventListener("click", closeModal);
  }

  /* ================= round 72: Waterloo City Hall — 100 Regina St S ================= */
  let chI = 0;
  function openCityHall() {
    const st = GameAPI.state;
    showModal(`<div class="result"><div class="big-emoji">🏛️🍁</div>
      <h2>Waterloo City Hall — 100 Regina St S</h2>
      <p class="mini-sub">The <b>City Centre</b> at <b>100 Regina Street South</b>: the <b>council chambers are on the 3rd floor</b> and council meets <b>most Mondays</b> — every meeting is open to everyone, with gallery seating and free parking. Service counters run <b>Mon–Fri 8:30–4:30</b> (☎ 519-886-1550), the secure drop box waits on the William Street side, and the gender-neutral public washrooms stay open <b>8 a.m.–10 p.m.</b> seven days a week.</p>
      <p class="tiny">🏛️ The building: City Hall went up in <b>1987</b> and gained its <b>green roof in 2005</b> — the first Victorian town hall, designed in 1873 by village architect David W. Gingrich for $10,000, served Waterloo for 95 years on the site where <b>Marsland Centre</b> now stands. Free 2-hour parking in the City Centre Lot; the ION's Waterloo Public Square station is 300 m away.</p>
      <button class="big-btn" id="in-ch">🚪 Step into the atrium</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="ch-agenda">🗳️ Peek at tonight's agenda</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="ch-ceno">🕊️ Hear the Cenotaph's story</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="ch-projects">🏗️ See the Neighbourhood Projects board</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="ch-note">✉️ Drop a note in the suggestion box</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just admiring the doors</button></div>`);
    $("#in-ch").addEventListener("click", () => enterInterior("cityAtrium"));
    $("#ch-projects").addEventListener("click", openProjects); /* prompt 10 */
    $("#ch-note").addEventListener("click", openCivicNote); /* round 79 */
    $("#ch-agenda").addEventListener("click", () => {
      const items = [
        "🗳️ Item 1: extend the fountain's night lights through the summer concert season.",
        "🗳️ Item 2: keep the Public Square rink open 'til 10 p.m. — weather permitting.",
        "🗳️ Item 3: approve two more benches under the leaf shades on Willis Way.",
      ];
      toast(items[chI % items.length]); chI++; beep(520, 0.06);
    });
    $("#ch-ceno").addEventListener("click", () => {
      if (!st.done.cenotaphStory) {
        st.done.cenotaphStory = true; GameAPI.save();
        addCoins(2); sfx.buy();
        showModal(`<div class="result"><div class="big-emoji">🕊️🌹</div>
          <h2>The Cenotaph at Peace Grove</h2>
          <p>The Waterloo Cenotaph honours the 14 men of Waterloo who died in the First World War. Moved from Memorial Park, it was re-dedicated at Peace Grove near City Hall on May 26, 1993 — and every November 11 the whole city gathers there.</p>
          <p class="payout">+2 🪙 — a poppy pin, pressed flat between the pages of history.</p>
          <button class="big-btn" id="rok">Thank you.</button></div>`);
        $("#rok").addEventListener("click", closeModal);
      } else {
        toast("🕊️ Poppies rest at the cenotaph's base. Someone always straightens them a little more before Remembrance Day.");
        closeModal();
      }
    });
    $("#rok").addEventListener("click", closeModal);
  }

  /* ---------------- round 79: the civic suggestion box — council meets Mondays, and it reads ---------------- */
  const CIVIC_REACTIONS = [
    "📋 The clerk stamps your note: 'Received with thanks — tabled at Monday's council.'",
    "📋 Your note goes up beside the fountain-lights item. Council reads it with the good pens.",
    "📋 The suggestion box hums approvingly. Somewhere in the gallery, a motion is seconded.",
    "📋 Your note is pinned beside the agenda: 'Community voice — noted, cherished, actioned eventually.'",
  ];
  let civicI = 0;
  function openCivicNote() {
    const st = GameAPI.state;
    if (!st.civicNotes) st.civicNotes = [];
    const recent = st.civicNotes.slice(-3).reverse()
      .map((n) => `<p class="tiny" style="margin:4px 0;text-align:left">✉️ "${pcEsc(n.text)}" <span class="mini-sub">— tabled ${pcEsc(n.day)}</span></p>`).join("");
    showModal(`<div class="result"><div class="big-emoji">✉️🏛️</div>
      <h2>The Civic Suggestion Box</h2>
      <p class="mini-sub">Council meets most Mondays and every meeting is open to everyone — opinions about benches included. One note at a time, one hundred characters or fewer.</p>
      <textarea id="cvmsg" rows="3" maxlength="100" placeholder="Uptown, in one hundred characters or fewer..." style="width:100%;box-sizing:border-box;border-radius:8px;padding:8px;font:inherit;text-align:left"></textarea>
      <div style="height:8px"></div>
      <button class="big-btn" id="cvgo">📮 Drop it in</button>
      ${recent ? `<div style="height:10px"></div><p class="mini-sub" style="margin:0 0 2px">Recently tabled:</p>${recent}` : ""}
      <div style="height:10px"></div>
      <button class="big-btn" id="cvback">← Back to City Hall</button></div>`);
    $("#cvgo").addEventListener("click", () => {
      const msg = ($("#cvmsg").value || "").trim();
      if (!msg) { toast("✉️ The box waits for words — write your note first!"); return; }
      st.civicNotes.push({ text: msg.slice(0, 100), day: new Date().toLocaleDateString() });
      if (st.civicNotes.length > 5) st.civicNotes.shift();
      GameAPI.save(); sfx.hit();
      const line = CIVIC_REACTIONS[civicI % CIVIC_REACTIONS.length]; civicI++;
      closeModal();
      toast(`${line} Your note: "${st.civicNotes[st.civicNotes.length - 1].text}"`);
    });
    $("#cvback").addEventListener("click", openCityHall);
  }

  function cityhallHotspots() {
    const st = GameAPI.state;
    const spot = (x, emoji, label, fn) => ({ x, emoji, label, fn });
    return [
      roomLink(84, "🛗", "Return to the City Hall atrium", "cityAtrium", 421),
      spot(145, "📋", "Read the service-counter plaque", () => {
        toast("📋 The plaque: service counters open Monday to Friday, 8:30 to 4:30 — customer service ☎ 519-886-1550 — and the secure drop box on the William Street side never sleeps.");
        beep(500, 0.06);
      }),
      spot(190, "🎙️", "Speak from the podium", () => {
        /* round 306: New Year's week — the podium gets one more item */
        if (nyeCountdown() !== null) {
          toast("🎙️ New Year's week at the podium: 'Item one — the leaf shades on Public Square are officially leaf-tastic, and item two: the countdown at 6 on December 31 is motion, seconded, and carried unanimously.' The chamber echoes politely.");
          heartBurst(inside.px, IFEET - 120); beep(392, 0.07, "triangle"); beep(494, 0.09, "sine", 0.04, 0.08);
          return;
        }
        toast("🎙️ You try the mayor's podium. 'Item one: the leaf shades on Public Square are officially leaf-tastic.' The chamber echoes politely.");
        heartBurst(inside.px, IFEET - 120); beep(392, 0.07, "triangle"); beep(494, 0.09, "sine", 0.04, 0.08);
      }),
      spot(262, "🍁", "Salute the flags", () => {
        toast("🍁 Canada and Ontario stand together over the council chamber. Someone straightened these flags this morning — you can tell.");
        heartBurst(inside.px, IFEET - 120); beep(523, 0.06, "triangle");
      }),
      spot(390, "🔔", "Ring the council bell", () => {
        if (!st.done.cityHallBell) {
          st.done.cityHallBell = true; GameAPI.save();
          addCoins(3); sfx.buy();
          showModal(`<div class="result"><div class="big-emoji">🔔</div>
            <h2>Bell rung!</h2>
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

/* =========================================================
   Prompt 17: share a table — the face-to-face two-tops in the
   cafes (Seven Shores, Second Cup, Tim Hortons, Poppy's,
   Midnight Run, the Roost). Wave a towns-person over and they
   sit across from you; the seat is remembered when you come back.
   Modelled on Morty's booth scene (prompt 15).
   ========================================================= */

/* the two-tops, as baked into rooms.py — chair positions in game units
   (gx = (roomX + hw) / (2*hw) * 780), table depth in room metres */
const TABLE_SPOTS = {
  seven: { playerX: 229, mateX: 322, depth: 1.6, place: "Seven Shores" },
  secondcup: { playerX: 236, mateX: 328, depth: 0.85, place: "Second Cup" },
  timhortons: { playerX: 353, mateX: 443, depth: 0.75, place: "Tim Hortons" },
  poppy: { playerX: 316, mateX: 412, depth: 0.85, place: "Poppy's" },
  midnightrun: { playerX: 173, mateX: 270, depth: 0.85, place: "Midnight Run" },
  roost: { playerX: 163, mateX: 263, depth: 1.9, place: "the Roost" },
  oldfirehall: { playerX: 602, mateX: 698, depth: 2.1, place: "Old Firehall" },
  abeerb: { playerX: 529, mateX: 617, depth: 2.3, place: "Abe Erb" },
  jazzroom: { playerX: 568, mateX: 660, depth: 2.35, place: "The Jazz Room" },
  ethels: { playerX: 535, mateX: 629, depth: 1.7, place: "Ethel's Lounge" },
  caesar1858: { playerX: 581, mateX: 670, depth: 1.5, place: "1858 Caesar Bar" },
  watami: { playerX: 563, mateX: 660, depth: 1.05, place: "Watami Sushi" },
  daldongnae: { playerX: 555, mateX: 650, depth: 1.15, place: "Daldongnae" },
  fourall: { playerX: 530, mateX: 623, depth: 0.8, place: "Four All Ice Cream" },
  starbucks: { playerX: 518, mateX: 606, depth: 0.8, place: "Starbucks" },
  madras: { playerX: 131, mateX: 292, depth: 0.7, place: "Madras Social" },
  rosies: { playerX: 585, mateX: 680, depth: 0.75, place: "Rosie's Burgers" },
  plutus: { playerX: 395, mateX: 488, depth: 0.7, place: "Plutus Greek" },
  loloan: { playerX: 452, mateX: 543, depth: 0.8, place: "Loloan Lobby Bar" },
  wordsworth: { playerX: 538, mateX: 632, depth: 0.85, place: "Words Worth Books" },
  crown: { playerX: 589, mateX: 678, depth: 0.9, place: "Crown Bar & Social" },
  library: { playerX: 155, mateX: 259, depth: 1.5, place: "Waterloo Public Library" },
  carnegie: { playerX: 98, mateX: 187, depth: 1.05, place: "Carnegie Library" },
  carryon: { playerX: 404, mateX: 503, depth: 0.95, place: "Carry-On Comics & Books" },
  books: { playerX: 648, mateX: 748, depth: 1.2, place: "Chapter & Verse Books" },
  rebel: { playerX: 350, mateX: 448, depth: 1.15, place: "Rebel Rebel Vinyl & Vintage" },
};

/* the two-top passport — every shared table in Uptown, at a glance (⋯ More → Two-Tops) */
function openTablePassport() {
  const st = GameAPI.state;
  const rooms = Object.keys(TABLE_SPOTS);
  const done = rooms.filter((r) => st.done["tableVisit_" + r]).length;
  const rows = rooms.map((r) => {
    const seen = st.done["tableVisit_" + r];
    return `<p style="margin:3px 0">${seen ? "✅" : "⬜"} <b>${TABLE_SPOTS[r].place}</b></p>`;
  }).join("");
  showModal(`<div class="result"><div class="big-emoji">🫖🛂</div>
    <h2>The Two-Top Passport</h2>
    <p class="mini-sub">Share the face-to-face two-tops — the best seats in Uptown for meeting people. ${done}/${rooms.length} shared${st.done.tableRegular ? " — and the whole street saves you a chair." : "."}</p>
    <div style="max-height:340px;overflow-y:auto;text-align:left">${rows}</div>
    <div style="height:10px"></div>
    <button class="big-btn" id="rok">Close the passport</button></div>`);
  $("#rok").addEventListener("click", closeModal);
}

/* round 60: a tiny postcard for every taken photo — ten hand-drawn scenes in a 120x80 frame */
function postcardSvg(id) {
  const S = { /* sky, ground */
    carnegie: ["#ffd9a0", "#9ccf7f"], gazebo: ["#bfe6ff", "#8fd07c"], dawb: ["#cfd8ff", "#a8b8d8"],
    fountain: ["#ffe9b0", "#9ccf7f"], market: ["#d9f2d0", "#8fd07c"], ion: ["#cfe8ff", "#b8c4cc"],
    huether: ["#ffe0c0", "#a8b8d8"], logschool: ["#e8f4d9", "#9ccf7f"], boardwalk: ["#cfe8ff", "#4a90c2"],
    mural: ["#f4ede0", "#c9bfa8"], science: ["#d8e8f4", "#a8b8d8"], /* round 153 */
  }[id] || ["#cfe8ff", "#9ccf7f"];
  let scene = "";
  if (id === "carnegie") scene = `<rect x="22" y="26" width="76" height="42" fill="#d8b98a"/><rect x="22" y="22" width="76" height="6" fill="#b89a6a"/><path d="M52 68 v-16 q8 -10 16 0 v16 Z" fill="#7a5c3e"/><rect x="30" y="36" width="10" height="12" fill="#7ab8d8"/><rect x="80" y="36" width="10" height="12" fill="#7ab8d8"/>`;
  else if (id === "gazebo") scene = `<path d="M60 16 L36 42 H84 Z" fill="#d64545"/><rect x="42" y="42" width="5" height="22" fill="#f3e3c3"/><rect x="73" y="42" width="5" height="22" fill="#f3e3c3"/><rect x="36" y="62" width="48" height="6" fill="#d9c49a"/>`;
  else if (id === "dawb") scene = `<rect x="26" y="22" width="68" height="46" fill="#5b3a8a"/><rect x="26" y="34" width="68" height="6" fill="#ffd166"/><rect x="34" y="46" width="10" height="12" fill="#ffd166" opacity=".85"/><rect x="55" y="46" width="10" height="12" fill="#ffd166" opacity=".85"/><rect x="76" y="46" width="10" height="12" fill="#ffd166" opacity=".85"/>`;
  else if (id === "fountain") scene = `<ellipse cx="60" cy="62" rx="34" ry="9" fill="#5a9ad0"/><path d="M60 58 q-3 -22 0 -34 q3 12 0 34" stroke="#bfe6ff" stroke-width="4" fill="none"/><path d="M48 58 q-6 -14 -2 -24" stroke="#bfe6ff" stroke-width="3" fill="none"/><path d="M72 58 q6 -14 2 -24" stroke="#bfe6ff" stroke-width="3" fill="none"/><circle cx="44" cy="30" r="2.5" fill="#ffd166"/><circle cx="78" cy="28" r="2.5" fill="#ffd166"/><circle cx="60" cy="18" r="3" fill="#ffd166"/>`;
  else if (id === "market") scene = `<rect x="24" y="38" width="46" height="28" fill="#f3e3c3"/><path d="M20 38 h54 l-6 -12 h-42 Z" fill="#c9302a"/><rect x="26" y="30" width="8" height="8" fill="#fff"/><rect x="42" y="30" width="8" height="8" fill="#fff"/><rect x="58" y="30" width="8" height="8" fill="#fff"/><circle cx="88" cy="60" r="5" fill="#c9302a"/><circle cx="98" cy="60" r="5" fill="#c9302a"/><circle cx="93" cy="52" r="5" fill="#c9302a"/>`;
  else if (id === "ion") scene = `<rect x="0" y="58" width="120" height="4" fill="#7a8a94"/><rect x="20" y="30" width="80" height="26" rx="10" fill="#4cc9f0"/><rect x="28" y="36" width="14" height="10" rx="3" fill="#fff"/><rect x="52" y="36" width="14" height="10" rx="3" fill="#fff"/><rect x="76" y="36" width="14" height="10" rx="3" fill="#fff"/><path d="M14 56 h92" stroke="#2b3a67" stroke-width="2"/>`;
  else if (id === "huether") scene = `<rect x="30" y="24" width="60" height="44" fill="#a0522d"/><rect x="30" y="24" width="60" height="5" fill="#7a3e22"/><circle cx="60" cy="18" r="6" fill="#ffd166"/><path d="M54 24 q6 -8 12 0" stroke="#ffd166" stroke-width="2" fill="none"/><rect x="38" y="36" width="10" height="12" fill="#ffe9b0"/><rect x="72" y="36" width="10" height="12" fill="#ffe9b0"/>`;
  else if (id === "logschool") scene = `<rect x="32" y="40" width="56" height="28" fill="#8a6244"/><rect x="32" y="44" width="56" height="4" fill="#6b4a30"/><rect x="32" y="52" width="56" height="4" fill="#6b4a30"/><rect x="32" y="60" width="56" height="4" fill="#6b4a30"/><path d="M28 40 L60 22 L92 40 Z" fill="#5a4632"/><rect x="74" y="26" width="6" height="10" fill="#6b4a30"/><circle cx="80" cy="20" r="3" fill="#e8e0d0"/><circle cx="84" cy="15" r="2.5" fill="#e8e0d0"/>`;
  else if (id === "boardwalk") scene = `<rect x="0" y="44" width="120" height="36" fill="#4a90c2"/><path d="M8 80 L40 44" stroke="#b98a5a" stroke-width="10"/><path d="M18 80 L48 46" stroke="#a87a4e" stroke-width="3"/><circle cx="88" cy="56" r="6" fill="#fff"/><circle cx="94" cy="50" r="4" fill="#fff"/><path d="M97 49 l5 2 -5 2 Z" fill="#e0a02a"/>`;
  else if (id === "mural") scene = `<rect x="18" y="20" width="84" height="48" fill="#e8e0d0"/><circle cx="38" cy="38" r="9" fill="#ef476f"/><path d="M58 48 L68 28 L78 48 Z" fill="#06d6a0"/><rect x="84" y="30" width="14" height="14" fill="#ffd166"/><path d="M24 58 q10 -8 20 0 q10 8 20 0 q10 -8 20 0" stroke="#4cc9f0" stroke-width="3" fill="none"/>`;
  else if (id === "science") scene = `<rect x="28" y="26" width="64" height="42" fill="#9fb8cc"/><path d="M28 26 L60 12 L92 26 Z" fill="#c8dcea"/><rect x="36" y="34" width="10" height="12" fill="#e8f4fa"/><rect x="55" y="34" width="10" height="12" fill="#e8f4fa"/><rect x="74" y="34" width="10" height="12" fill="#e8f4fa"/>`; /* round 153: the atrium glass */
  /* round 63: Winterloo postcards — a snow quilt on every roof and flakes in the air */
  const snow = GameAPI.state.winter ? `<g class="pc-snow"><rect width="120" height="5" fill="#fff" opacity=".92"/><circle cx="14" cy="16" r="2" fill="#fff"/><circle cx="38" cy="10" r="1.6" fill="#fff"/><circle cx="62" cy="14" r="2.2" fill="#fff"/><circle cx="86" cy="9" r="1.6" fill="#fff"/><circle cx="106" cy="18" r="2" fill="#fff"/><circle cx="26" cy="30" r="1.5" fill="#fff"/><circle cx="94" cy="32" r="1.8" fill="#fff"/><circle cx="52" cy="24" r="1.4" fill="#fff"/><rect y="74" width="120" height="6" fill="#fff" opacity=".85"/></g>` : "";
  return `<svg class="pc-card${GameAPI.state.winter ? " pc-winter" : ""}" viewBox="0 0 120 80" width="104" style="border-radius:6px;flex:none"><rect width="120" height="80" fill="${S[0]}"/><rect y="62" width="120" height="18" fill="${S[1]}"/>${scene}${snow}<rect x="1.5" y="1.5" width="117" height="77" fill="none" stroke="#fff" stroke-width="3" rx="5"/></svg>`;
}

/* round 68: safe text for anything the player typed */
function pcEsc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/* round 68: write on the back of a taken postcard and send it to someone who should see Uptown too */
function openPostcardSend(f) {
  const st = GameAPI.state;
  if (!st.sentPostcards) st.sentPostcards = {};
  const before = st.sentPostcards[f.id] || "";
  showModal(`<div class="result"><div class="big-emoji">✉️</div>
    <h2>Send a postcard</h2>
    <p class="mini-sub">${postcardSvg(f.id)}</p>
    <p style="margin:4px 0"><b>${f.title}</b> — Uptown Waterloo</p>
    <textarea id="pcmsg" rows="3" maxlength="120" placeholder="${nyeCountdown() !== null ? "Happy New Year from uptown..." : "Wish you were here..."}" style="width:100%;box-sizing:border-box;border-radius:8px;padding:8px;font:inherit;text-align:left">${pcEsc(before)}</textarea>
    <div style="height:8px"></div>
    <button class="big-btn" id="pcgo">📮 Seal &amp; send</button>
    <div style="height:8px"></div>
    <button class="big-btn" id="pcback">← Back to the album</button></div>`);
  $("#pcgo").addEventListener("click", () => {
    const msg = ($("#pcmsg").value || "").trim() || "Wish you were here!";
    st.sentPostcards[f.id] = msg.slice(0, 120);
    GameAPI.save(); sfx.hit();
    closeModal();
    checkPostmaster(); /* round 70: the last postcard may open the trophy instead */
    if (!st.done.postmaster) toast(`✉️ Postcard sent — "${st.sentPostcards[f.id]}" — to someone who should see Uptown too.`);
  });
  $("#pcback").addEventListener("click", openPhotoAlbum);
}

/* round 70: a postcard from every photo op in town — the mail pouch opens */
function checkPostmaster() {
  const st = GameAPI.state;
  if (st.done.postmaster) return;
  const sent = st.sentPostcards || {};
  if (!PHOTO_SPOTS.every((f) => sent[f.id])) return;
  markDone("postmaster");
  addCoins(8);
  confetti(); sfx.trophy();
  showModal(`<div class="trophy"><div class="cup">📮</div>
    <h2>THE POSTMASTER!</h2>
    <p>Every photo op in Uptown Waterloo has a postcard on its way — ten little windows onto the town, all addressed with love. The rec-room wall at 85 Albert St hangs every one of them, and the mail pouch tips +8 🪙.</p>
    <button class="big-btn" id="rok">To the post office!</button></div>`);
  $("#rok").addEventListener("click", closeModal);
}

/* round 69: the rec-room postcard wall — every sent postcard, framed and hung at 85 Albert St */
function openPostcardWall() {
  const st = GameAPI.state;
  const sent = st.sentPostcards || {};
  const ids = PHOTO_SPOTS.filter((f) => sent[f.id]).map((f) => f.id);
  const rows = ids.length
    ? ids.map((id) => {
        const f = PHOTO_SPOTS.find((q) => q.id === id);
        return `<p style="margin:8px 0;display:flex;gap:10px;align-items:center">${postcardSvg(id)}<span style="text-align:left"><b>${f.title}</b><br><span class="mini-sub">✉️ "${pcEsc(sent[id])}"</span></span></p>`;
      }).join("")
    : `<p class="mini-sub">The wall is waiting for its first postcard. Take a photo somewhere on the loop, then write on the back and send it — it hangs right here.</p>`;
  showModal(`<div class="result"><div class="big-emoji">🖼️✉️</div>
    <h2>The Postcard Wall</h2>
    <p class="mini-sub">Framed and hung in the rec room: ${ids.length} postcard${ids.length === 1 ? "" : "s"} from Uptown Waterloo, sent with love.</p>
    <div style="max-height:300px;overflow-y:auto;text-align:left">${rows}</div>
    <div style="height:10px"></div>
    <button class="big-btn" id="rok">Back to game night</button></div>`);
  $("#rok").addEventListener("click", closeModal);
}

/* round 46: the photo album — every photo op on the walk, at a glance (⋯ More → Album).
   Undiscovered spots stay a secret: the album says 'somewhere on the loop', never where. */
function openPhotoAlbum() {
  const st = GameAPI.state;
  const shots = PHOTO_SPOTS.filter((f) => st.done["shot" + f.id]).length;
  const sent = st.sentPostcards || {};
  const sentN = PHOTO_SPOTS.filter((f) => sent[f.id]).length; /* round 70: the sent tally in the header */
  const rows = PHOTO_SPOTS.map((f) => {
    const seen = st.done["shot" + f.id];
    /* round 60: a taken photo gets its postcard; the secret ones stay words.
       round 68: a taken postcard can also be written on and sent. */
    const shotDay = (st.shotDates || {})[f.id]; /* round 168: the album prints the day each photo was taken */
    return seen
      ? `<p style="margin:6px 0;display:flex;gap:10px;align-items:center">${postcardSvg(f.id)}<span>✅ <b>${f.title}</b> — ${f.again}${shotDay ? `<br><span class="mini-sub">📅 Taken ${shotDay}</span>` : ""}${sent[f.id] ? `<br><span class="mini-sub">✉️ sent: "${pcEsc(sent[f.id])}"</span>` : ""}</span><button class="big-btn" style="flex:none;padding:6px 10px" id="pcsend-${f.id}">${sent[f.id] ? "✉️ Again" : "✉️ Send"}</button></p>`
      : `<p style="margin:3px 0">⬜ A photo op somewhere on the loop — keep walking</p>`;
  }).join("");
  showModal(`<div class="result"><div class="big-emoji">📸📖</div>
    <h2>The Uptown Photo Album</h2>
    <p class="mini-sub">Every photo op on the walk, from the Carnegie's 1905 front to the Laurel mural. ${shots}/${PHOTO_SPOTS.length} in the album${shots ? ` — 🖼️ ${shots} postcard${shots === 1 ? "" : "s"} pinned` : ""}${sentN ? ` — ✉️ ${sentN}/${PHOTO_SPOTS.length} sent` : ""}${st.done.photoWalk ? " — and the whole street has posed with you." : "."}</p>
    <div style="max-height:340px;overflow-y:auto;text-align:left">${rows}</div>
    ${caseFileRows()}
    <div style="height:10px"></div>
    <button class="big-btn" id="rok">Close the album</button></div>`);
  $("#rok").addEventListener("click", closeModal);
  PHOTO_SPOTS.forEach((f) => {
    const b = $("#pcsend-" + f.id);
    if (b) b.addEventListener("click", () => openPostcardSend(f));
  });
}

/* round 64: the Street Detective case file rides along under the photos —
   every secret found, in the detective's own words; the ones left stay secret.
   round 73: an unfound secret whispers its district — a hint, never the exact spot. */
function districtOf(x) {
  const d = DISTRICTS.find((dd) => x >= dd[1] && x < dd[2]);
  return d ? d[0] : "Uptown";
}
function caseFileRows() {
  const st = GameAPI.state;
  const found = FINDS.filter((f) => st.done["find" + f.id]).length;
  const rows = FINDS.map((f) => {
    const seen = st.done["find" + f.id];
    return `<p style="margin:3px 0">${seen ? "🔎✅" : "⬜"} ${seen ? "<b>" + f.title + "</b> — " + f.again : `A clue still out there — somewhere around <b>${districtOf(f.x)}</b> — keep looking`}</p>`;
  }).join("");
  return `<h2 style="margin-top:14px">🕵️ The Case File</h2>
    <p class="mini-sub">Every street secret, uncovered. ${found}/${FINDS.length} in the file${found === FINDS.length ? " — the case is closed, detective." : "."}</p>
    <div style="max-height:220px;overflow-y:auto;text-align:left">${rows}</div>`;
}

/* the townspeople who can be waved over — NPCS indices */
const TABLE_MATES = [
  [1, "the King St foodie"],
  [2, "the Square regular"],
  [6, "the paperboy"],
  [8, "the morning jogger"],
  [7, "the Albert St bandmate"],
  [9, "Dr. Sperling"],
  [10, "the Laurier student"],
  [0, "the Albert St neighbour"],
  /* round 66: the last three locals pull up chairs too */
  [3, "the ION regular"],
  [4, "the Silver Lake local"],
  [5, "the mill local"],
];

function tableSeat() {
  const s = GameAPI.state.tableSeat;
  return s && TABLE_SPOTS[s.room] ? s : null;
}
function seatedTableSeat() {
  const s = tableSeat();
  return s && inside && s.room === inside.id ? s : null;
}
function tableMateName(seed) {
  const m = TABLE_MATES.find((t) => t[0] === seed);
  return m ? m[1] : "a friend";
}

/* what each towns-person talks about — grounded in what they already say on the street.
   {p} is replaced with the cafe's name. */
const TABLE_CHATS = {
  1: [
    "Uptown rule number one: you never sit alone at a two-top. Look at us — proving it.",
    "I've ranked every cafe on King Street. This table? Top three. The window seat? Top two. Don't argue with data.",
    "The house policy at {p} is simple: stay as long as you like, and tip in crumbs and compliments.",
    "I once split a box of sticky buns with a stranger and gained a friend. Breakfast is a social act, friend.",
  ],
  2: [
    "Jazz Festival, Busker Carnival, a skating rink in the winter — the Square runs on regulars. You can add me to the list.",
    "My theory: every bench on the Square has exactly one best conversation that happens on it. This table is giving it a run for its money.",
    "I've watched three buskers turn into headliners from this exact corner. I was here first, and I have the photo to prove it.",
    "Winter on the Square: skates, cocoa, and the whole town waving at each other. That's the whole recipe.",
  ],
  6: [
    "Extra, extra! Local player shares a two-top, reports 'genuinely excellent company.' Sources verified.",
    "I deliver the Uptown Times every Saturday morning. Fun fact: everyone on my route waves back. The pigeons too. Especially the pigeons.",
    "The paper taught me this: the best stories happen at small tables, never at the counter.",
    "Today's front page needs a coffee break. Luckily, that's what two-tops are for.",
  ],
  8: [
    "I run the Silver Lake loop before breakfast. This is the only sit-down I allow myself. Don't tell my Strava.",
    "Rest-day legs, two-top reasons. Every runner needs a finish line — mine is a chair across from a friend.",
    "The boardwalk at dawn: herons, geese with strong opinions, and nobody in a hurry. Perfect morning.",
    "A cool-down scoop at Four All is a discipline. Sitting still with good company? That's mastery level.",
  ],
  /* the neighbour and the band member — Morty's booth crew, and wave-overs at the two-tops */
  0: [
    "My porch at 85 is still the best on the street — but this table has a better view of the conversation.",
    "The Carnegie Green gazebo echoes so beautifully — the whole street hums along when they rehearse.",
    "A picnic at the gazebo is just an outdoor living room with better snacks. You're invited.",
  ],
  7: [
    "We rehearse down on Albert Street because the gazebo echoes — Number 85's porch is our unofficial sound check.",
    "Busker Carnival on the Square is the best night of the year. We've got three originals ready. Two and a half.",
    "A pub gig beats a house gig any day — the wings at Morty's are basically a rider clause.",
  ],
  9: [
    "I study how young people learn science — citizen science, nature-based, place-based. A two-top is a field site like any other.",
    "My favourite field site is your backyard — every backyard is a laboratory. The kettle at my office is always on; the tea today is on me.",
    "Two hypotheses, one table: does the split taste better in half? The data says yes. Peer review welcome.",
  ],
  /* round 66: the ION regular, the Silver Lake local, the mill local */
  3: [
    "The ION's golden rule: the doors ding, and everyone in Uptown knows it means 'coming through.' I've never once seen it rude.",
    "Jump aboard and anywhere in Waterloo Region is a ride away — but honestly? The best trip on the line is the one that ends back at a two-top.",
    "I ride at rush hour so you can ride at lunch. We each carry our share of the light rail.",
    "Fun fact: I know exactly which platform doors open first at every stop. It's not a superpower, it's routine. Uptown routines are the best kind.",
  ],
  4: [
    "Waterloo Park is the jewel of the city — and I've never once seen it glitter like it does at golden hour over Silver Lake.",
    "The boardwalk loop is step-free, the playground is accessible, and the splash pad runs all summer. A park that saves a seat for literally everyone — that's Uptown.",
    "My boardwalk report, every single morning: herons first, geese with strong opinions second, and one duck who waves. Probably.",
    "Two laps of the lake and a bench to finish on. That's the whole fitness plan, and it has never once failed me.",
  ],
  5: [
    "Erb settled here in 1806 and built the mill in 1816 — Waterloo's first industry. I come stand by the wheel and feel the timeline.",
    "The mill you see is the 1997 replica on Caroline Street, but the story is the original: farmers came from miles around for that flour.",
    "People ask why I watch a water wheel. Friend, it has turned since 1816. It has more patience than any of us — and better flour.",
    "Every town needs a founding story. Ours literally grinds.",
  ],
  10: [
    "I basically live in the DAWB — five floors, quiet study rooms from three to five. A two-top is just study break with better snacks.",
    "The Hawk Shop hoodies come in purple and gold. I've been negotiating with myself about which one for a week. The two-top breaks the tie.",
    "Fun fact: this building used to have a one-way escalator. The 2007 renovation took it out — now we all wait for the elevator together. Waiting turns out to be a social act.",
    "Comm Studies is 3-134, elevator to the third floor. But first, a table at {p}. Academic priorities.",
  ],
};
let tableChatN = 0; /* chats this sitting — every third one earns a tip */
let tableWatchN = 0; /* street-watching turns this sitting */
let tablePhotoN = 0; /* photos taken this session */
let tableSongN = 0; /* song requests this session */
let tableGreetN = 0; /* greetings handed out this session */
let tableTipN = 0; /* coins left in the jar this sitting */
let tableRxN = 0; /* reactions handed out this session */

/* what your mate says about the shared order */
const TABLE_REACTIONS = [
  "the split thing? Bold. I respect it.",
  "you get the bigger half — I checked the arithmetic twice.",
  "this is how Uptown does dessert, friend.",
  "save me the corner piece. Please. That's not a request, it's a tradition.",
];

/* what the jar (and your mate) say when you tip */
const TABLE_TIPS = [
  "— the jar glows with good decisions.",
  "— your mate pretends not to see, and is completely delighted.",
  "— the tip jar is how Uptown says thank you.",
  "— small change, big manners.",
];

/* where the jar means something specific — drawn from what each room already is */
const TABLE_TIP_ROOMS = {
  seven: ["— at a community-owned cafe, the coin stays right here in Uptown."],
  jazzroom: ["— the Jazz Room is a registered charity; this jar keeps the season running."],
  loloan: ["— the jar says Ingat too — take care, and stay another hour."],
  watami: ["— precision is the whole philosophy here: the right coin, at the right moment."],
  fourall: ["— the 21-flavour board has no notes on this. The jar concurs."],
  madras: ["— the tava hisses its approval from the kitchen."],
  abeerb: ["— the Malt Maverick is on tap, and the jar raises a glass."],
  ethels: ["— trivia at 7, pulled pork from 5 — the jar keeps Randy's night humming."],
};

/* trivia night at the Roost — questions and answers straight from Uptown's own history panels */
const ROOST_TRIVIA = [
  { q: "The Roost building — banked into the hillside behind it — dates from which year?", a: ["1871", "1925", "1998"], c: 0, why: "EST. 1871 — a private residence, a now-rare example in Waterloo." },
  { q: "Before it was a pub, the 1871 house was what?", a: ["a private residence", "a bank vault", "a train station"], c: 0, why: "A private residence banked into the hillside — that's what makes it a 'banked' building." },
  { q: "The 1998 Fáilte Irish Pub era: what does 'fáilte' mean?", a: ["feast", "welcome", "homecoming"], c: 1, why: "'Fáilte' means welcome — with its Celtic bands and good pours." },
  { q: "Morty's carried its tables ~300 steps up King Street in which year?", a: ["1981", "1995", "2000"], c: 2, why: "July 27, 2000 — movers weren't in the budget, so the community moved the pub." },
  { q: "How many house sauces does Morty's toss its wings in?", a: ["six", "twenty", "twelve"], c: 2, why: "Mild through Cajun Wet — all twelve, and the kitchen lets you split unevenly." },
  { q: "Since 1990, the 1905 Carnegie at 40 Albert St has been the head office of…", a: ["the Uptown Chamber", "Habitat for Humanity Canada", "the library board"], c: 1, why: "Habitat for Humanity Canada — the library moved on in 1966, and the gazebo kept echoing." },
];
/* trivia runs at three tables — each host has its own night, its own questions, its own voice */
const TRIVIA_EXTRA = {
  ethels: [
    { q: "Ethel's neon sign was rescued from which kind of club?", a: ["an Eastside Detroit R&B & soul club", "a Winnipeg hockey arena", "a Memphis blues hall"], c: 0, why: "The Eastside Detroit R&B & soul club was run by Ethel herself with an iron fist; it closed in the late '80s, and Glenn liberated the sign — and the name — shortly after." },
    { q: "Who hosts Sunday Night Trivia at Ethel's?", a: ["Randy", "Glenn", "Turk"], c: 0, why: "Sunday Night Trivia, 7–9 pm, hosted by Randy — with a pulled pork special from 5 pm." },
    { q: "Turk & The Hobbits play live at Ethel's…", a: ["every third Wednesday", "every Sunday", "every Friday"], c: 0, why: "Live music every Wednesday, 7:30–10:30 pm, on wing night." },
  ],
  caesar1858: [
    { q: "Trivia Wednesday at Caesar 1858 is played for…", a: ["gift cards", "free glassware", "the secret menu"], c: 0, why: "Trivia Wednesday, 7 pm — gift cards on the line, and a secret menu only trivia nights get." },
    { q: "The 1858 Flight costs…", a: ["$18.58", "$15.99", "$12"], c: 0, why: "New every month — two Caesars side by side, rims already arguing." },
    { q: "Wing Wednesday at Caesar 1858 arrives with…", a: ["free glassware", "a bonus question", "dessert"], c: 0, why: "A pound of naked or dusted wings with fries — and yes, free glassware." },
  ],
};
const TRIVIA_HOSTS = {
  roost: {
    end: "The whole bar is still comparing scorecards. Trivia runs at 8 — teams of 2–6, bar tabs on the line.",
    right: "the whole bar cheers (the bartender raises an Old Fashioned)",
    wrong: "The bartender shrugs, kindly.",
  },
  ethels: {
    end: "The lounge is still comparing scorecards. Trivia runs Sunday 7–9, hosted by Randy — pulled pork special from 5.",
    right: "the lounge cheers — the trivia board approves",
    wrong: "Randy shrugs, kindly.",
  },
  caesar1858: {
    end: "The room is still comparing scorecards. Trivia runs Wednesday at 7 — gift cards on the line, secret menu included.",
    right: "the room cheers — a gift card changes hands",
    wrong: "The room shrugs, kindly.",
  },
};
let triviaHostId = "roost";
function triviaSet(host) { return host === "roost" ? ROOST_TRIVIA : (TRIVIA_EXTRA[host] || ROOST_TRIVIA); }
let roostQuizN = 0; /* questions asked this round */
let roostAnswering = false; /* a question is mid-answer — the next one is landing */
let roostTimer = null; /* the pending next question — cancellable by leaving */

function roostTrivia() {
  const qs = triviaSet(triviaHostId);
  if (roostQuizN >= qs.length) {
    showModal(`<div class="result"><div class="big-emoji">🎲🍸</div>
      <h2>That's the round!</h2>
      <p class="mini-sub">${TRIVIA_HOSTS[triviaHostId].end}</p>
      <button class="big-btn" id="rt-again">🎲 Run it back</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rt-back">← Back to the two-top</button></div>`);
    $("#rt-again").addEventListener("click", () => { roostQuizN = 0; roostTrivia(); });
    $("#rt-back").addEventListener("click", () => tableHub(triviaHostId));
    return;
  }
  const t = qs[roostQuizN];
  showModal(`<div class="result"><div class="big-emoji">🎲❓</div>
    <h2>Trivia night — question ${roostQuizN + 1} of ${qs.length}</h2>
    <p class="mini-sub">${t.q}</p>
    ${t.a.map((ans, i) => `<div style="height:8px"></div><button class="big-btn" id="rt-a${i}">${ans}</button>`).join("")}
    <div style="height:10px"></div>
    <button class="big-btn" id="rt-back">← Back to the two-top</button></div>`);
  t.a.forEach((_, i) => { $("#rt-a" + i).addEventListener("click", () => roostAnswer(i)); });
  $("#rt-back").addEventListener("click", roostLeave);
}

function roostLeave() {
  if (roostTimer) { clearTimeout(roostTimer); roostTimer = null; }
  roostAnswering = false;
  tableHub(triviaHostId);
}

function roostAnswer(i) {
  if (roostAnswering) return;
  roostAnswering = true;
  const t = triviaSet(triviaHostId)[roostQuizN];
  roostQuizN++;
  if (i === t.c) {
    addCoins(2);
    toast(`🎲 Correct! ${t.why} +2 🪙 — ${TRIVIA_HOSTS[triviaHostId].right}.`);
    heartBurst(inside.px, IFEET - 120);
    sfx.buy();
  } else {
    toast(`🎲 Not quite — ${t.why} ${TRIVIA_HOSTS[triviaHostId].wrong} On to the next one.`);
    sfx.miss();
  }
  roostTimer = setTimeout(() => { roostTimer = null; roostAnswering = false; roostTrivia(); }, 1400); /* the next question lands while the toast is still up */
}

function tableTip(id) {
  const st = GameAPI.state;
  if (st.coins < 1) { toast("🪙 No coins to tip — the jar waits patiently. The counter games earn more!"); sfx.miss(); return; }
  spend(1);
  const s = tableSeat();
  const name = s ? tableMateName(s.mate) : "the cafe";
  tableTipN++;
  const tipPool = (TABLE_TIP_ROOMS[id] || []).concat(TABLE_TIPS);
  const line = tipPool[(tableTipN - 1) % tipPool.length];
  const third = tableTipN % 3 === 0 ? ` ${name} insists the next one's on them — and slides half a cookie across the table.` : "";
  toast(`🪙 You leave a coin in the jar ${line}${third}`);
  heartBurst(inside.px, IFEET - 120);
  sfx.coin ? sfx.coin() : sfx.hit();
}

/* how each towns-person's day has been going, as they slide into the chair */
const TABLE_GREETINGS = {
  1: ["Rough one — I burnt my tongue on the Cake Slice of the Day and it still wasn't worth it.",
    "Good! I've eaten breakfast at four cafés today. Technically that's research.",
    "Slow morning. The pastry case did most of the talking.",
    "I came for the recommendation and stayed for the second cup. Same as always."],
  2: ["Perfect day — skated here, saw three friends, lost one to a sound check.",
    "The Square's buzzing. Somebody's tuning a tuba and the pigeons are unionizing.",
    "Same bench, same view, same good afternoon. What more does a regular want?",
    "I was halfway through my coffee when you waved. Halfway is nothing."],
  6: ["Wind stole half my headlines this morning. Had to chase the Uptown Times across King.",
    "Great route! Everyone waved back. Even the pigeon with the strong opinions.",
    "Deadline's passed, paper's delivered, and now — this. The good part of the day.",
    "Front page tomorrow: local player shares a two-top. You're the source."],
  8: ["Great lap — the herons were out early. Regret: I walked past Four All instead of stopping in.",
    "Rest day! Legs feel like noodles in the best way.",
    "The boardwalk was empty at dawn. Just me, the geese, and one very opinionated heron.",
    "I run first, I sit second, I scoop third. That's the order of operations."],
  7: ["Just came from sound check — the gazebo echo is still in my headphones. Perfect place to sit.",
    "Three originals ready, two and a half. The half is the one that needs a bridge.",
    "Busker Carnival season makes me want to play on every corner. This table is the cool-down.",
    "Sorry if I'm humming — it's not nerves, it's the setlist."],
  9: ["The kettle's just boiled back at the office — at a two-top, I offer the whole pot of conversation.",
    "New thought: every backyard is a laboratory. And every two-top, it turns out, is a field site.",
    "My office is third floor, Science Building — but this table has the better view.",
    "I brought two hypotheses to this table and forgot which was which. The kettle can sort it out."],
  10: ["Just left a quiet study room on the third floor — my brain needed a two-top more than another chapter.",
    "The Hawk Shop hoodie debate is still open. Sit with me and cast the deciding vote.",
    "We all waited for the elevator together — DAWB solidarity. Now this: a table, and no floors to climb.",
    "Comm Studies said 3-134. My break said otherwise. The break won."],
  0: ["Just off the porch at 85 — best porch on the street, but I needed a change of view.",
    "Albert Street is one of the loveliest streets in Uptown — I say it every day and it's still true.",
    "Carnegie Green's gazebo is calling for a picnic. I'm answering from a two-top instead. Close enough.",
    "You're my favourite reason to leave the porch. Don't tell the pigeons."],
};

/* the song that lands on the table — Uptown's jukeboxes, playlists and corners */
const TABLE_SONGS = [
  "The jukebox clicks over to side B — a swingy standard from the Huether's tea-radio era. The whole cafe sways.",
  "Someone requests the sticky bun song. It's just humming, but it catches on.",
  "A Laurel Trail walkers' anthem — the window-seat regulars tap the table in time.",
  "The playlist drifts into busker-carnival territory; your mate starts the chorus without knowing the words.",
  "Jazz Room keys wander into the speakers — for one song, the cafe is a stage.",
  "A used 45 from Rebel's crate spins — loved, and somehow perfect for two coffees.",
  "The jukebox takes a request and gives back something older and kinder. Nobody asks for it again.",
  "Mid-sip the song shifts to waltz time. Two chairs keep time with one foot each.",
];

/* the request that fits the room — only where the room has a sound of its own */
const TABLE_SONG_ROOMS = {
  crown: [
    "The request goes in on a Friday — THE WEEKLY with DJ T-Smoove & Isaac, and the dance floor votes last.",
    "Saturday Social: DJ Whiteout on the decks. The two-top gets the warm-up track, and it's a good one.",
  ],
  jazzroom: [
    "Doors at 6:30, two one-hour sets — the Grand River Jazz Society's season runs September to June. This request is the intermission.",
    "Soul and R&B on select Thursdays, Sunday matinees — the request card goes in, and the Jazz Room keeps its promise.",
  ],
  ethels: [
    "Live music every Wednesday, 7:30 to 10:30, on wing night — Turk & The Hobbits play every third Wednesday. This one's for them.",
    "The neon came from Ethel's, the Eastside Detroit R&B & soul club — so the request leans soul. Obviously.",
  ],
  rebel: [
    "The request goes into the SOUL & FOLK crate — the crew flips until something face-out says yes.",
    "A jazz 45 leaves the crate face-out and walks itself to the listening station. Heads down, no talking.",
  ],
  roost: [
    "The request lands somewhere between the 1871 hillside and the Fáilte era's Celtic bands — and the Roost hums along.",
  ],
};

function tableSong(id) {
  const st = GameAPI.state;
  const pool = (TABLE_SONG_ROOMS[id] || []).concat(TABLE_SONGS);
  const line = pool[tableSongN % pool.length];
  tableSongN++;
  toast(`🎵 Request granted at ${TABLE_SPOTS[id].place}: ${line}`);
  heartBurst(inside.px, IFEET - 120);
  beep(392, 0.06, "triangle"); beep(494, 0.07, "triangle", 0.04, 0.06); beep(587, 0.08, "triangle", 0.03, 0.12);
  const flag = "tableSong_" + id;
  if (!st.done[flag]) { st.done[flag] = true; GameAPI.save(); setTimeout(() => addCoins(1), 1200); }
}

/* the caption card for a table photo */
const TABLE_PHOTO_CAPTIONS = [
  "Two chairs, one small table, and the best conversation on King Street.",
  "{m}, mid-laugh, coffee going cold — the two-top's greatest hit.",
  "The window, the street, and nobody in any hurry. Uptown in one frame.",
  "Crumbs on a shared plate: evidence of a good afternoon.",
  "Eye contact across a two-top — the oldest meeting technology there is.",
  "Somebody was about to say 'should we take a photo?' — so we did.",
];

/* the caption that fits the room — drawn from what each room already is */
const TABLE_PHOTO_ROOMS = {
  seven: ["Sticky buns for two, King Street for a screen — the community table at 10 Regina St N does this every day."],
  watami: ["The tofu cheesecake photobombs — and the two-top, bar seats aside, is the best seat on King Street."],
  daldongnae: ["The grill still sizzles at the edge of the frame: steamed egg, corn cheese and five seasonal sides, all in one photo."],
  fourall: ["Two scoops, one spoon going back and forth — 'Fill Your Box' could never hold this much joy."],
  loloan: ["Rattan pendants over two chairs — the Map Room upstairs has no idea what it's missing."],
  crown: ["The dance floor is still warm behind us — this photo is the cool-down."],
  carnegie: ["Stained glass throws red and gold across the table — Charles Moogk would have approved of the photo."],
  library: ["BLOOM ceramic flowers keeping us company — the pay phone rings for nobody; the photo is for everybody."],
  ethels: ["Wing night on a Wednesday, and the neon that saved Ethel's sign is glowing over our shoulders."],
  jazzroom: ["Two chairs between the sets — the Grand River Jazz Society would call this the intermission."],
  rebel: ["Side B spins, heads down — the crate says no talking; the camera says just this once."],
};

/* a quick white flash over the room — pure SVG, no CSS needed */
function tablePhotoFlash() {
  const svgEl = document.querySelector("#inside-svg");
  if (!svgEl || !svgEl.appendChild) return;
  try {
    const ns = "http://www.w3.org/2000/svg";
    const r = document.createElementNS(ns, "rect");
    r.setAttribute("x", "-500"); r.setAttribute("y", "-200");
    r.setAttribute("width", "2400"); r.setAttribute("height", "1200");
    r.setAttribute("fill", "#fff"); r.setAttribute("opacity", "0");
    r.setAttribute("pointer-events", "none");
    const a = document.createElementNS(ns, "animate");
    a.setAttribute("attributeName", "opacity");
    a.setAttribute("values", "0;.85;0");
    a.setAttribute("dur", "0.4s");
    r.appendChild(a);
    svgEl.appendChild(r);
    setTimeout(() => { if (r.remove) r.remove(); }, 500);
  } catch (e) { /* jsdom / old browsers: the shutter sound still fires */ }
}

function tablePhoto(id) {
  const s = tableSeat();
  if (!s) return;
  const spot = TABLE_SPOTS[id];
  const capPool = (TABLE_PHOTO_ROOMS[id] || []).concat(TABLE_PHOTO_CAPTIONS);
  const cap = capPool[tablePhotoN % capPool.length].replace("{m}", tableMateName(s.mate));
  tablePhotoN++;
  tablePhotoFlash();
  beep(880, 0.05, "square"); beep(660, 0.06, "square", 0.03, 0.07);
  heartBurst(inside.px, IFEET - 120);
  showModal(`<div class="result"><div class="big-emoji">📸🫖</div>
    <h2>Click — the two-top at ${spot.place}</h2>
    <p class="mini-sub">${cap}</p>
    <p class="tiny">Printed, pinned and permanently embarrassing. That's what photos are for.</p>
    <button class="big-btn" id="tp-again">📸 One more angle</button>
    <div style="height:8px"></div>
    <button class="big-btn" id="tp-back">← Back to the table</button></div>`);
  $("#tp-again").addEventListener("click", () => tablePhoto(id));
  $("#tp-back").addEventListener("click", () => tableHub(id));
  const st = GameAPI.state;
  if (!st.done.tablePhoto) { st.done.tablePhoto = true; GameAPI.save(); setTimeout(() => addCoins(2), 1200); }
}

/* what to order for the table — only what these cafes are already known for in-game */
const TABLE_TREATS = {
  seven: [
    ["🥮", "A box of sticky buns, to split", "baked in-house every day — and sold out in twenty minutes, per the Uptown Times"],
    ["🍫", "Two hot chocolates, mountain of marshmallows", "the regulars toast you when the cocoa lands"],
    ["📖", "A pot of coffee and the community board", "every pin on that board is a reason to stay another hour"],
  ],
  secondcup: [
    ["🍰", "The Cake Slice of the Day — $9.45", "split down the middle; neither half feels shortchanged"],
    ["🍌", "Banana loaf, toasted, with butter", "the pastry case has it, and the case is never wrong"],
    ["🍪", "Cookies from the case", "scones, muffins, croissants — the verdict is tabled, literally"],
  ],
  timhortons: [
    ["🍩", "10 assorted Timbits", "Chocolate Glazed, Honey Dip, Birthday Cake — baked fresh all throughout the day"],
    ["🥤", "Two Original Iced Capps, swirled to order", "$3.99 each — thick, cold, and dangerously shareable"],
    ["🍩", "A box of Dream Donuts & Boston Cream", "the weekend classics, straight from the dozen"],
  ],
  poppy: [
    ["🥯", "The Mama's move: any bagel, any schmear", "kettle-boiled, deck-baked, oven-to-table"],
    ["🫐", "Cinnamon brown sugar cream cheese on a blueberry bagel", "the house pride — it demands the blueberry bagel"],
    ["🧅", "Today's feature bagel, split two ways", "chalked fresh daily — dill, pretzel, caramelized onion; the board does the arguing"],
  ],
  midnightrun: [
    ["🍪", "The last chocolate chip cookie", "worth the walk down King Street — and you get the last one. It's a good day."],
    ["🍋", "Lemon poppy seed cake, two forks", "the pastry case yields to no one"],
    ["🥯", "Smoked salmon & cream cheese on a sesame bagel", "the customer favourite, torn down the middle"],
  ],
  roost: [
    ["🍸", "A round of Old Fashioneds — $12 each", "poured without the pretense; the night block says thanks"],
    ["🎲", "A jump-in on trivia night", "teams of 2–6, bar tabs on the line, 8 pm"],
    ["🎶", "Thursday live music, doors at 7", "the whole uptown night block turns up for it"],
  ],
  oldfirehall: [
    ["🍨", "Gelato cups, two spoons", "from $6.50 — the case decides, and nobody argues"],
    ["🍪", "A cookie sandwich, split", "$10.99 of architecture — ice cream between two baked plates"],
    ["🥤", "The Unicorn — Tall, Dark & Handsome", "the signature shake, $7.99, two straws"],
  ],
  abeerb: [
    ["🍺", "A flight of the six house beers", "Abe Light through Malt Maverick — one of each, side by side"],
    ["🎯", "A game in the games room", "pool, darts, foosball, cornhole, crokinole — the two-top is the penalty box"],
    ["🍻", "Happy hour, weekdays 3–5 and after 9", "$2 off drafts, cocktails and apps — the whole room leans in"],
  ],
  jazzroom: [
    ["☕", "Two coffees before the set", "food and bar service all afternoon from the Huether — the two-top saves the seats"],
    ["🎷", "Friday night, doors 6:30", "shows 8–10:30 — two one-hour sets with a half-hour intermission; no reserved seating, so arrive early"],
    ["🎄", "Tom Nagy's Christmas Spectacular", "Fri Dec 18 — sold out, year after year. The two-top just keeps hoping."],
  ],
  ethels: [
    ["🍗", "A pound of never-fried wings", "brined, smoked, finished on the grill — and Wednesday is wing night, so the two-top gets the whole pound"],
    ["🌮", "Pulled pork nachos, split down the middle", "smoked in-house, piled on cheese nachos with green onions — 'shockingly delicious', and they mean it"],
    ["🧠", "Sunday trivia, 7–9 pm", "hosted by Randy, pulled pork from 5 — this two-top has argued about the capital of Ontario before"],
  ],
  caesar1858: [
    ["🍹", "The 1858 Flight — $18.58", "new every month — two Caesars side by side, rims already arguing"],
    ["🍗", "Wing Wednesday, split two ways", "a pound of naked or dusted wings with fries — and yes, free glassware"],
    ["🧠", "Trivia Wednesday, 7 pm", "gift cards on the line, and a secret menu only trivia nights get"],
  ],
  watami: [
    ["🍮", "Tofu cheesecake, two spoons", "Watami's famous light-for-dessert — silky, mild, dangerously good. $8 well spent"],
    ["🍲", "A pot of miso, split", "real dashi — warm, salty, 'Uptown warmth', the chef says"],
    ["🍣", "The chef's slice, split two ways", "salmon cut so thin it turns to light — precision is the whole philosophy here"],
  ],
  daldongnae: [
    ["🥓", "Pork belly across the grill", "thick-cut classic — sizzle, dip in sesame oil, wrap it up"],
    ["🥩", "The signature LA galbi", "sweet-marinated short rib — grilled fast and gone fast"],
    ["🌽", "Corn cheese, shared", "sweet corn and melted cheese bubbling around the grill — people write poems about this"],
  ],
  fourall: [
    ["🍦", "Fill Your Box, split two ways", "if you can't choose just one — that's what the box is for, and what the two-top is for"],
    ["🍨", "A sundae, two spoons", "cones, sundaes and mini cups lined up like tiny soldiers in the case"],
    ["📜", "The 21-flavour board debate", "Salted Caramel Swirl vs Saturday Morning Cartoons — one vote each, the two-top settles it"],
  ],
  starbucks: [
    ["☕", "Two Flat Whites, one name misspelled", "two ristretto shots, silky steamed milk — 'the usual', as is tradition"],
    ["🥐", "The bakery case, split", "croissant, muffin or cookie — oven-warmed if you ask nicely"],
    ["🍺", "A Nitro Cold Brew, poured together", "cascading, creamy, zero dairy — watch the foam settle into the famous wave"],
  ],
  madras: [
    ["🍛", "Masala Dosa, torn and shared", "crisp and golden, with coconut chutney, tomato chutney and vegetable sambar — the tava hisses its approval"],
    ["🍚", "Biryani on the banana leaf, split", "Ambur Chicken $19 or Wedding Mutton $21 — layered, loaded, celebration rice"],
    ["🍮", "Filter Kaapi Tiramisu, two spoons", "$8.50 — the tiffin board's sweet closer"],
  ],
  rosies: [
    ["🍔", "The Rosie, split in half", "handcrafted, smashed thin, laced onto the heat — $13, or a $9 single if you're pacing"],
    ["🍟", "Half & half — fries and rings", "$7.00, 'which is the correct answer' — plus the poutine with good cheese curds and gravy"],
    ["🥤", "Handspun shake, strawberry", "$7.00 — the classic; the chocolate chip cookie ($3, with its sneaky bit of salt) is calling too"],
  ],
  plutus: [
    ["🥙", "Souvlaki plate, split two ways", "grilled marinated chicken over rice and lemon potatoes — with ladolemono and scratch-made tzatziki"],
    ["🫓", "Hand-folded spanakopita, shared", "folded this morning, with premium cow & goat feta — the pita is four simple ingredients, no shortcuts"],
    ["🧃", "Two in-house juices", "reviewers say unlike anything they've tried before, in a good way"],
  ],
  loloan: [
    ["🍸", "Butterfly Pea Martini, two glasses", "it turns blue to violet with the lychee sidecar — and 'Ingat' means take care"],
    ["🍜", "Pho Thoi Trang, split", "bourbon, pho spices, nam plaa, Thai basil and bird's eye chili — a postcard from the Metropole, Hanoi"],
    ["🦪", "Oyster Sunday, a dozen", "nam jims and a bottle of prosecco — 'Sundays are better with oysters and bubbly'"],
  ],
  wordsworth: [
    ["🕵️", "A mystery, read aloud over two cups", "sorted by the only question that matters: 'would I stay up reading this?'"],
    ["📚", "A special order, held for pickup", "hard-to-find and out-of-print, from a catalogue of 5,000,000+ titles"],
    ["⭐", "Two staff picks, swapped at the table", "queer fiction from Alex, manga from Sena, poetry from Jess — and Tom's sci-fi is calling"],
  ],
  crown: [
    ["🍹", "Two Old Fashioneds", "bar rail $5.29 — one of the two the Crown is known for, and the root beer float is always an option"],
    ["🍸", "Two Moscow Mules", "the Crown's other claim to fame, clinking across the two-top"],
    ["🍺", "A round for the social hour", "8–10 p.m. is food, drinks, games and music in a relaxed room — the beat is already loaded"],
  ],
  library: [
    ["📖", "Two books, one card", "a FREE library card lends up to 150 items — books to ice skates — and fines are gone for good"],
    ["💿", "A CD and a vinyl, side by side", "the AV wall lends CDs, DVDs and vinyl — even Daisy books for blind and low-vision patrons"],
    ["🔖", "A three-week stack, renewed together", "loans run 3 weeks and renewals are easy — at any desk or online"],
  ],
  carnegie: [
    ["🕯️", "Banker's-lamp light, two chairs", "oak desks and a silence like snowfall — you borrow nothing and read everything"],
    ["🗂️", "A card pulled from the catalogue", "every book in Waterloo on index cards — small brass handles, no screens, no fines"],
    ["📖", "A story-hour classic, reread aloud", "the first story hour was back in 1922 — little chairs, big picture books"],
  ],
  carryon: [
    ["🦸", "A long-box pull, split page by page", "back issues from 46 years of Carry-On — Andy will order any comic for you"],
    ["📚", "A graphic novel, read cover to cover", "from the wall of graphic novels — the second reader is always a friend"],
    ["🐕", "A belly rub from Bella, the shop dog", "Bella is on duty — every pull is better with an audience"],
  ],
  books: [
    ["📖", "A picture book read aloud, two heads", "a heron on Herbertville Creek — ten out of ten, read to nobody in particular"],
    ["⭐", "The staff pick, split down the middle", "a worn adventure novel with a pressed maple leaf on page 42 — 'it chose you'"],
    ["🐈", "A chapter shared with the shop cat", "the cat sits directly on your book — that's the cover fee"],
  ],
  rebel: [
    ["🎧", "Side A and side B, shared headphones", "heads down, no talking, just the groove — the listening station is spinning"],
    ["💿", "A crate gem, flipped between you", "jazz 45s, punk classics, soul & folk — the crew knows every crate by heart"],
    ["📻", "A Guaraldi record for the Halloween crowd", "new arrivals also include used records the bins don't list — ask and they'll pull it"],
  ],
};

/* what the window offers, while the street goes by */
const TABLE_WATCH = [
  "The ION slides noiseless down the corridor — anywhere in Waterloo Region is one ride away.",
  "A Laurier student weaves through with iced coffee in hand, winning an argument on the phone.",
  "The paperboy flies past on his route — he waves. He always waves.",
  "A jogger takes the lap, headphones on, counting down to the cool-down scoop.",
  "Pigeons hold a summit on the awning. The agenda is crumbs.",
  "Someone's busking, and the corner has that specific Uptown hush — everyone pretending not to listen.",
];

/* what each room's window notices — only where there are facts to stand on */
const TABLE_WATCH_ROOMS = {
  loloan: [
    "Through the window over the kitchen pass: the banana-leaf Ikan Bakar is resting, and the Oyster Sunday board glows — 'Sundays are better with oysters and bubbly.'",
    "The rattan pendants hum over the tufted booths — somebody in the Map Room upstairs is setting a table for a private party.",
  ],
  wordsworth: [
    "In the children's nook the cushions get rearranged for story time — Sarah's 'one more story' pile is taller than ever.",
    "Someone in the Mystery section is already on page two. 'Would I stay up reading this?' They are.",
  ],
  crown: [
    "At ten the lights drop — the dance floor is still warm from the last set and DJ Whiteout is packing the decks.",
    "Upstairs the Empire Lounge stays quiet: more seating, big TVs, and a corner for people who came to talk.",
  ],
  library: [
    "The BLOOM ceramic flowers catch the light over the sofa — and the pay phone in the entryway rings for nobody. It always did.",
    "On the children's rug, somebody reads aloud to a stack of picture books. The stack is listening.",
  ],
  carnegie: [
    "The stained glass throws red and gold across the reading-room floor — exactly where Charles Moogk designed it.",
    "By the honour roll someone traces IN MEMORIAM 1914–1918 with a finger, quietly.",
  ],
  carryon: [
    "Bella the shop dog has relocated to the warmest rug square — the pulls can wait.",
    "The Free Comic Book Day poster curls at one corner: 1st Saturday in May. Mark it.",
  ],
  books: [
    "The shop cat has chosen the window armchair again — mystery yes, poetry no, its opinion stands.",
    "Someone at the staff-picks table is reading the worn adventure novel with the pressed maple leaf. It chose them too.",
  ],
  rebel: [
    "The listening station spins side B — heads down, no talking, just the groove.",
    "A jazz 45 is face-out in the SOUL & FOLK crate. The crew's idea of a recommendation.",
  ],
  abeerb: [
    "The crokinole board is set — a disc rides mid-slide toward the centre hole.",
    "The Malt Maverick is on tap and the beer hall hums — Abe Erb's room was never meant to be quiet.",
  ],
  rosies: [
    "The handspun machine whirls — strawberry for one table, and the chocolate chip cookie with its sneaky bit of salt is calling.",
    "'Half & half — fries and rings' is the correct answer, and the booth crew agrees.",
  ],
  madras: [
    "The tava still hisses — the Masala Dosa came out crisp and golden, coconut chutney on the side.",
    "Filter Kaapi Tiramisu is going two spoons at the next table. The tiffin board's sweet closer.",
  ],
  seven: [
    "The community board by the door has a new pin — and the sticky buns, baked in-house every day, are already down to the last tray.",
    "Somebody on King Street is having a good day, and the whole booth turned to watch. That's the Seven Shores special.",
  ],
  secondcup: [
    "The board says Espresso $3.45, Brewed $3.25 — Fairly Traded, 99% Rainforest Alliance. The Cake Slice of the Day is $9.45 and worth every cent.",
    "The pastry case rotates: scones, muffins, croissants, banana loaf. The case is never wrong.",
  ],
  timhortons: [
    "Timbits baked fresh all throughout the day — Chocolate Glazed, Honey Dip, Birthday Cake — and the box is already half gone.",
    "An Original Iced Cap, swirled to order, $3.99. The swirl is the whole personality of this place, and we love it.",
  ],
  poppy: [
    "Kettle-boiled, deck-baked — the bagels come oven-to-table, and the cinnamon brown sugar cream cheese is the house pride.",
    "Today's feature bagel is chalked fresh daily. The board does the arguing; the two-top settles it.",
  ],
  midnightrun: [
    "The last chocolate chip cookie is still there — worth the walk down King Street, and tonight it's ours.",
    "The customer favourite: smoked salmon & cream cheese on a sesame bagel, torn down the middle. The case yields to no one.",
  ],
  roost: [
    "Trivia night at 8 — teams of 2–6, bar tabs on the line. The 1871 hillside has heard better plans lose.",
    "Thursday live music, doors at 7 — the whole uptown night block turns up for it.",
  ],
  oldfirehall: [
    "The gelato case decides, and nobody argues — cups from $6.50, and the cookie sandwich is $10.99 of architecture.",
    "The Unicorn — Tall, Dark & Handsome — arrives with two straws, $7.99, and complete seriousness.",
  ],
  jazzroom: [
    "Doors at 6:30, two one-hour sets with a half-hour intermission — the Grand River Jazz Society is in town.",
    "Season 16 Jazz Passes are available, and Soul/R&B waits on select Thursdays. Sunday matinees, too.",
  ],
  ethels: [
    "Sunday trivia, 7–9, hosted by Randy — pulled pork special from 5. Reservations recommended, jokes mandatory.",
    "Wednesday is wing night with live music, 7:30 to 10:30 — Turk & The Hobbits play every third Wednesday.",
  ],
  caesar1858: [
    "The 1858 Flight is $18.58 and new every month — two Caesars side by side, rims already arguing.",
    "Trivia Wednesday, 7 pm — gift cards on the line, and a secret menu only trivia nights get.",
  ],
  watami: [
    "The chef is rolling hand rolls right at the bar — precision is the whole philosophy here, and the tofu cheesecake is $8 well spent.",
    "The bar seats are the best seats on King Street. The two-top contests it fiercely, but the bar holds the title.",
  ],
  daldongnae: [
    "The grill is built into the table and it's singing — pork belly, sesame oil dip, wrap it up. House rule: a minimum of two servings.",
    "Corn cheese is bubbling around the grill. People write poems about this.",
  ],
  fourall: [
    "The 21-flavour board is up: Salted Caramel Swirl vs Saturday Morning Cartoons. One vote each — the two-top settles it.",
    "Cones, sundaes and mini cups lined up like tiny soldiers in the case. Fill Your Box is calling.",
  ],
  starbucks: [
    "A Nitro Cold Brew is pouring — the famous wave settling into the foam. Zero dairy, all theatre.",
    "Two Flat Whites, one name misspelled — 'the usual', as is tradition. The bakery case is oven-warmed if you ask nicely.",
  ],
  plutus: [
    "The spanakopita was folded this morning — premium cow & goat feta, and a pita with four simple ingredients, no shortcuts.",
    "The in-house juices are unlike anything reviewers have tried before — in a good way. Ladolemono on the side.",
  ],
};

function tableTreat(id, i) {
  const t = (TABLE_TREATS[id] || [])[i];
  if (!t) return;
  const st = GameAPI.state;
  const s = tableSeat();
  const rx = s ? TABLE_REACTIONS[tableRxN % TABLE_REACTIONS.length] : "";
  tableRxN++;
  toast(`${t[0]} ${t[1]} — ${t[2]}. Split down the middle, because that's what two-tops are for.${s ? ` ${tableMateName(s.mate)}: “${rx}”` : ""}`);
  heartBurst(inside.px, IFEET - 120);
  sfx.buy();
  const flag = "tableTreat_" + id;
  if (!st.done[flag]) { st.done[flag] = true; GameAPI.save(); setTimeout(() => addCoins(1), 1200); }
  tableHub(id); /* back to the table — the treat is on its way */
}

function tableWatch(id) {
  const st = GameAPI.state;
  /* the window reports the weather too */
  const pool = (TABLE_WATCH_ROOMS[id] || []).concat(TABLE_WATCH);
  if (st.winter) pool.push("Snow comes down soft over the rooftops — the whole street looks like a postcard signed 'Uptown'.");
  if (st.rain) pool.push("Rain streaks the window — the best excuse ever invented for staying another hour.");
  if (st.night) pool.push("The lamps come on down King Street one by one — this corner of the two-top is the best seat in the house.");
  /* round 341: New Year's week — the window reports the countdown too */
  if (nyeCountdown() !== null) pool.push("New Year's week from the two-top: uptown is twinkling, the Square is getting its last tidy, and every table in town suddenly wants this one.");
  /* round 348: the Winterloo bridge — Jan 1–23, 2027, uptown is getting ready */
  const wloo = winterlooCountdown();
  if (wloo !== null) pool.push(wloo === 0
    ? "Today is Winterloo 2027 from the two-top: ice-carving demonstrations, snowy activities and family entertainment uptown-wide — and this table has the best view of the crowd."
    : `Winterloo 2027 is in ${wloo} day${wloo === 1 ? "" : "s"} from the two-top — Saturday, January 23, uptown-wide. The Snow King's reign at the Carnegie Green gazebo is being planned, and every venue is already in the directory map.`);
  const line = pool[tableWatchN % pool.length];
  tableWatchN++;
  toast(`👀 From the two-top: ${line}`);
  beep(392, 0.06, "sine"); beep(494, 0.07, "sine", 0.04, 0.06);
  tableHub(id);
}

function tableTreatModal(id) {
  const spot = TABLE_SPOTS[id];
  showModal(`<div class="result"><div class="big-emoji">🍰🫖</div>
    <h2>Order something for the table — ${spot.place}</h2>
    <p class="mini-sub">One order, split down the middle. That's the whole etiquette of the two-top.</p>
    ${(TABLE_TREATS[id] || []).map(([e, n, d], i) => `<div style="height:8px"></div><button class="big-btn" id="ttreat-${i}">${e} ${n}<br><span class="tiny">${d}</span></button>`).join("")}
    <div style="height:10px"></div>
    <button class="big-btn" id="tth-back">← Back to the table</button></div>`);
  (TABLE_TREATS[id] || []).forEach((_, i) => { $("#ttreat-" + i).addEventListener("click", () => tableTreat(id, i)); });
  $("#tth-back").addEventListener("click", () => tableHub(id));
}

function tableChat(id) {
  const s = tableSeat();
  if (!s) return;
  const spot = TABLE_SPOTS[id];
  const lines = TABLE_CHATS[s.mate] || [];
  const line = lines.length ? lines[tableChatN % lines.length].replace("{p}", spot.place) : "the company is good enough that no words are needed.";
  tableChatN++;
  /* round 345: New Year's week — every table chat drifts toward midnight */
  toast(`💬 ${tableMateName(s.mate)}: “${line}”${nyeCountdown() !== null ? " …and in New Year's week the chat drifts toward midnight, the way all uptown conversations do this week." : ""}`);
  heartBurst(inside.px, IFEET - 120);
  beep(523, 0.06, "triangle"); beep(659, 0.07, "triangle", 0.04, 0.07);
  if (tableChatN % 3 === 0) setTimeout(() => addCoins(1), 1200); /* the chat line gets its moment first */
}

/* while seated at your two-top, the table hub is always within reach —
   consulted by frameInside's prompt loop and interact() */
function seatedTablePrompt() {
  if (GameAPI.state.pose !== "sit") return null;
  const s = seatedTableSeat();
  if (!s) return null;
  const spot = TABLE_SPOTS[s.room];
  return { x: spot.playerX, emoji: "🫖", label: `Your table with ${tableMateName(s.mate)}`, fn: () => tableHub(s.room) };
}

function shareTable(id) {
  if (seatedTableSeat()) { tableHub(id); return; }
  tableInviteModal(id);
}

function tableInviteModal(id) {
  const spot = TABLE_SPOTS[id];
  showModal(`<div class="result"><div class="big-emoji">🫖☕</div>
    <h2>Share the two-top at ${spot.place}</h2>
    <p class="mini-sub">The face-to-face two-top — the best seat in Uptown for meeting people. Who looks like they'd make good company?${nyeCountdown() !== null ? " New Year's week: pull up a chair for someone new — the whole town is in a sharing mood." : ""}</p>
    ${TABLE_MATES.map(([seed, name]) => `<div style="height:8px"></div><button class="big-btn" id="tmate-${seed}">👋 Wave over ${name}</button>`).join("")}
    <div style="height:10px"></div>
    <button class="big-btn" id="tmate-back">← Not now</button></div>`);
  TABLE_MATES.forEach(([seed]) => {
    $("#tmate-" + seed).addEventListener("click", () => tableTakeSeat(id, seed));
  });
  $("#tmate-back").addEventListener("click", closeModal);
}

function tableTakeSeat(id, seed) {
  const st = GameAPI.state, spot = TABLE_SPOTS[id];
  st.tableSeat = { room: id, mate: seed };
  st.pose = "sit";
  inside.px = spot.playerX;
  tableChatN = 0; tableWatchN = 0; tableTipN = 0; tableSongN = 0; tablePhotoN = 0; tableGreetN = 0; /* each sitting gets its own playlist, album and first hello */
  st.done["tableVisit_" + id] = true;
  /* the completionist hook: every two-top in Uptown has had you at its table */
  const regular = !st.done.tableRegular && Object.keys(TABLE_SPOTS).every((r) => st.done["tableVisit_" + r]);
  if (regular) st.done.tableRegular = true;
  GameAPI.save();
  rerenderInside();
  const name = tableMateName(seed);
  const greet = (TABLE_GREETINGS[seed] || ["Oh hi — good seat, right?"])[tableGreetN % 4];
  tableGreetN++;
  if (!st.done.tableFirst) {
    st.done.tableFirst = true; GameAPI.save();
    addCoins(2);
    toast(`🫖 You wave ${name} over — they slide into the two-top at ${spot.place}: "${greet}" First shared table: +2 🪙`);
  } else {
    toast(`🫖 ${name} slides into the two-top at ${spot.place}. "${greet}"`);
  }
  heartBurst(inside.px, IFEET - 120);
  sfx.hit();
  if (regular) setTimeout(() => { addCoins(5); toast("🪙 UPTOWN REGULAR — every two-top in Uptown has had you at its table, from the coffee shops to Loloan's candlelight. The whole street saves you a chair. +5 🪙"); }, 1600);
  tableHub(id);
}

function tableHub(id) {
  const s = tableSeat();
  if (!s || s.room !== id) { tableInviteModal(id); return; }
  const spot = TABLE_SPOTS[id], name = tableMateName(s.mate), sitting = GameAPI.state.pose === "sit";
  showModal(`<div class="result"><div class="big-emoji">🫖💬</div>
    <h2>The two-top at ${spot.place}</h2>
    <p class="mini-sub">Face to face across a small round table — the whole point of the two-top. ${name} is ${sitting ? "sitting across from you, halfway through a coffee and completely up for talking." : "still sitting across from you, patient as ever."}</p>
    ${sitting
      ? `<button class="big-btn" id="tth-stand">🧍 Stand up &amp; stretch — keep the seat</button><div style="height:8px"></div>`
      : `<button class="big-btn" id="tth-sit">🪑 Sit back down with ${name}</button><div style="height:8px"></div>`}
    <button class="big-btn" id="tth-chat">💬 Chat with ${name}</button>
    <div style="height:8px"></div>
    <button class="big-btn" id="tth-treat">🍰 Order something to share</button>
    <div style="height:8px"></div>
    <button class="big-btn" id="tth-watch">👀 Watch the street go by</button>
    <div style="height:8px"></div>
    <button class="big-btn" id="tth-photo">📸 Take a table photo</button>
    <div style="height:8px"></div>
    <button class="big-btn" id="tth-song">🎵 Request a song</button>
    <div style="height:8px"></div>
    <button class="big-btn" id="tth-tip">🪙 Leave a tip in the jar</button>
    <div style="height:8px"></div>
    ${id === "roost" || id === "ethels" || id === "caesar1858" ? `<button class="big-btn" id="tth-trivia">🎲 Join trivia night</button><div style="height:8px"></div>` : ""}
    <button class="big-btn" id="tth-wave">👋 Wave ${name} off — free the two-top</button>
    <div style="height:8px"></div>
    <button class="big-btn" id="tth-back">← Back to the room</button></div>`);
  const sit = $("#tth-sit");
  if (sit) sit.addEventListener("click", () => {
    GameAPI.state.pose = "sit"; inside.px = spot.playerX; GameAPI.save();
    rerenderInside(); closeModal();
    toast(`🪑 You settle back into the chair across from ${name}.`);
  });
  const stand = $("#tth-stand");
  if (stand) stand.addEventListener("click", () => {
    GameAPI.state.pose = "stand"; GameAPI.save();
    rerenderInside(); closeModal();
    toast("🧍 You stand up and stretch — the two-top keeps your place.");
  });
  $("#tth-chat").addEventListener("click", () => tableChat(id)); /* the hub stays open — the chat lands as a toast */
  $("#tth-treat").addEventListener("click", () => tableTreatModal(id));
  $("#tth-watch").addEventListener("click", () => tableWatch(id));
  $("#tth-photo").addEventListener("click", () => tablePhoto(id));
  $("#tth-song").addEventListener("click", () => tableSong(id));
  $("#tth-tip").addEventListener("click", () => tableTip(id));
  const trv = $("#tth-trivia"); if (trv) trv.addEventListener("click", () => {
    triviaHostId = id; roostQuizN = 0; roostAnswering = false;
    if (roostTimer) { clearTimeout(roostTimer); roostTimer = null; }
    roostTrivia();
  });
  $("#tth-wave").addEventListener("click", () => {
    GameAPI.state.tableSeat = null; GameAPI.state.pose = "stand"; GameAPI.save();
    tableChatN = 0; tableTipN = 0;
    rerenderInside(); closeModal();
    toast(`👋 ${name} waves back and slides off the bench. "Same time, maybe?" The two-top is yours again.`);
    sfx.hit();
  });
  $("#tth-back").addEventListener("click", closeModal);
}

/* the towns-person across the table, drawn over the baked room */
function tableSeatArt(id) {
  const s = tableSeat();
  if (!s || s.room !== id) return "";
  const spot = TABLE_SPOTS[id];
  return `<g id="table-mate-${id}">` +
    standing({ ...npcState(s.mate), eyes: 0, mouth: 1 }, spot.mateX, roomY(0, spot.depth), "sit", ROOM_SCALE * roomK(spot.depth)) +
    `</g>`;
}

/* the two-top rooms have no other live layers, so hang ours on safely */
Object.assign(ROOM_LIVE, {
  seven: () => tableSeatArt("seven"),
  secondcup: () => tableSeatArt("secondcup"),
  timhortons: () => tableSeatArt("timhortons"),
  poppy: () => tableSeatArt("poppy"),
  midnightrun: () => tableSeatArt("midnightrun"),
  roost: () => tableSeatArt("roost"),
  oldfirehall: () => tableSeatArt("oldfirehall"),
  abeerb: () => tableSeatArt("abeerb"),
  jazzroom: () => tableSeatArt("jazzroom"),
  ethels: () => tableSeatArt("ethels"),
  caesar1858: () => tableSeatArt("caesar1858"),
  watami: () => tableSeatArt("watami"),
  /* Daldongnae keeps its live grill — the two-top mate joins it */
  daldongnae: () => `<g id="bbq-meat" transform="translate(94 105) scale(.75)">${bbqGrillArt()}</g>` + tableSeatArt("daldongnae"),
  fourall: () => tableSeatArt("fourall"),
  starbucks: () => tableSeatArt("starbucks"),
  madras: () => tableSeatArt("madras"),
  rosies: () => tableSeatArt("rosies"),
  plutus: () => tableSeatArt("plutus"),
  loloan: () => tableSeatArt("loloan"),
  wordsworth: () => tableSeatArt("wordsworth"),
  crown: () => tableSeatArt("crown"),
  library: () => tableSeatArt("library"),
  carnegie: () => tableSeatArt("carnegie"),
  carryon: () => tableSeatArt("carryon"),
  books: () => tableSeatArt("books"),
  rebel: () => tableSeatArt("rebel"),
});  function starbucksHotspots() {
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
          toast(`${item[0]} ${item[1]} hits the grill — SSSSS! ${inside && inside.id === "daldongnae" ? "Head to the grill and flip it." : "Step inside and grill it at the table."}`);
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
        /* round 279: in NYE week the whole table toasts */
        toast(nyeCountdown() !== null
          ? "🍳 The egg around the grill rim is puffed and jiggly — included with every BBQ, just like at the real place. In New Year's week the whole table raises its tongs: to the year that's wrapping, and the one that's arriving."
          : "🍳 The egg around the grill rim is puffed and jiggly — included with every BBQ, just like at the real place.");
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
        /* round 279: the poem writes itself on the 31st */
        toast(nyeCountdown() !== null
          ? "🌽 Sweet corn + melted cheese, bubbling around the grill. People write poems about this — and in New Year's week, the poems run longer."
          : "🌽 Sweet corn + melted cheese, bubbling around the grill. People write poems about this.");
          beep(494, 0.06, "triangle"); beep(587, 0.07, "triangle", 0.04, 0.07);
        } },
      { x: 560, emoji: "🥗", label: "The banchan spread — five sides", fn: () => {
          if (!st.done.banchan) {
            st.done.banchan = true; GameAPI.save();
            addCoins(1);
            toast("🥗 Five banchan: kimchi, seasoned spinach, crunchy radish, silverfish & bean sprouts — all free, all refillable. +1 🪙");
          } else if (nyeCountdown() !== null) {
            /* round 315: New Year's week — the banchan refills for the toast */
            toast("🥗 New Year's week at Daldongnae: the banchan dishes refill themselves — that's the rule, and nobody argues with the rule, especially not at a table raising its tongs for the New Year.");
            sfx.hit();
          } else {
            toast("🥗 The banchan dishes refill themselves — that's the rule, and nobody argues with the rule.");
            sfx.hit();
          }
        } },
      { x: 602, emoji: "🫖", label: "Share this two-top", fn: () => shareTable("daldongnae") },
      { x: 650, emoji: "🍲", label: "Doenjang-jjigae soybean stew", fn: () => {
        /* round 315: New Year's week — the stone pot bubbles for the countdown */
        toast(nyeCountdown() !== null
          ? "🍲 The soybean stew bubbles in its stone pot — deep, savoury, the warm landing after the grill. In New Year's week the pot bubbles a little louder, like it's keeping time."
          : "🍲 The soybean stew bubbles in its stone pot — deep, savoury, the warm landing after the grill.");
        beep(392, 0.07, "triangle"); beep(494, 0.08, "triangle", 0.04, 0.08);
        } },
      { x: 685, emoji: "📸", label: "Photograph the grill", fn: () => {
          /* round 120: the obligatory grill photo — every Korean BBQ table takes one */
          const l = [
            "📸 You photograph the grill mid-sizzle — the smoke, the corn cheese bubbling, the tongs mid-flip. The whole table leans in to look at the photo. It deserves it.",
            "📸 Grill photo, take two: this time the meat is golden and nobody is blinking. The ssam wraps approve of the documentation.",
            "📸 The grill photo goes to the group chat with zero commentary. That's how everyone knows dinner was perfect.",
          ];
          toast(l[gardenI % l.length]); gardenI++;
          heartBurst(inside.px, IFEET - 120);
          beep(659, 0.06, "triangle");
        } },
      { x: 720, emoji: "🍖", label: "Order more meat", fn: () => openDaldongnae() },
    ];
  }

  function fourallHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto Willis Way"),
      { x: 250, emoji: "🍦", label: "Read the flavour wall", fn: () => {
          toast(`🍦 The flavour wall: ${FOURALL_BOARD[factI % FOURALL_BOARD.length]} — ${FOURALL_BOARD.length} pints on the board today. Decisions were made here.`);
          factI++;
          beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
        } },
      { x: 340, emoji: "🗳️", label: "Vote for tomorrow's flavour", fn: () => {
          /* round 107: the flavour vote — the board between the flavour wall and the case */
          /* round 316: New Year's week — the ballot is unanimous for once */
          if (nyeCountdown() !== null) {
            toast("🗳️ New Year's week at Four All: the flavour vote is unanimous for once — 'something with sprinkles,' historic, delicious, and the tally chart leans toward you hopefully anyway.");
            beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
            return;
          }
          const l = [
            "🗳️ You vote for Salted Caramel Swirl. The tally chart leans toward you hopefully. The board promises: 'popular votes become Fridays.'",
            "🗳️ The flavour vote is close — two pints, two crowds, one tally stick. You cast a tiebreaking ballot for both. Diplomacy scoops.",
            "🗳️ Tomorrow's flavour is voted by the board. Today it's 'something with sprinkles' — unanimous, historic, delicious.",
          ];
          toast(l[factI % l.length]); factI++;
          beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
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
      /* round 199: the coffee question between the case and the two-top — facts from the shop's own story */
      { x: 500, emoji: "☕", label: "Ask about the coffee", fn: () => {
          toast("☕ Mad Cat Espresso from a Cambridge roaster rotates through the board monthly — and in the case, gluten-free waffle cones wait alongside dairy-free whipped cream.");
          beep(440, 0.06, "triangle"); beep(587, 0.08, "triangle", 0.05, 0.07);
        } },
      { x: 577, emoji: "🫖", label: "Share this two-top", fn: () => shareTable("fourall") },
      { x: 640, emoji: "🌈", label: "Build a topping combo", fn: () => {
        /* round 316: New Year's week — the toppings bar gets festive */
        if (nyeCountdown() !== null) {
          toast("🌈 New Year's week at the toppings bar: sprinkles, chocolate chips, Oreo crumble, butterscotch — and one scoop of 'gold' that is absolutely just butterscotch, but it counts as a resolution.");
          heartBurst(inside.px, IFEET - 120);
          beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
          return;
        }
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
    return sprite("bus", -470, 456, 760, 200);
  }

  /* round 145: a service bulletin that reads the real calendar — GRT's actual winter holiday schedule */
  function grtBulletinHTML(now) {
    const n = now || new Date();
    const m = n.getMonth() + 1, d = n.getDate();
    const inWindow = (m === 12 && d >= 21) || (m === 1 && d <= 3);
    const driver = `<p class="tiny">Winter holiday service runs Dec 21 – Jan 3: on Christmas Day route 7 (with 51, 201 &amp; 302) runs every 30 minutes until 6 p.m.; New Year's Eve gets extended service. Ask the driver — he reads the schedule like sheet music.</p>`;
    if (!inWindow) return driver;
    const xmas = `<b>Christmas Day (Dec 25):</b> ION route 301 runs every 30 minutes instead of 10 — last trains depart Conestoga at <b>7:10 p.m.</b> and Fairway at <b>7:00 p.m.</b>; routes 7, 51, 201 &amp; 302 run every 30 minutes until 6 p.m., and many routes don't run at all.`;
    const nye = `<b>New Year's Eve:</b> extended service on 7, 8, 12, 51, 53, 61, 201, 202, 204, 205, 206 and the 302 ION bus.`;
    if (m === 12 && d === 25) {
      return `<p class="mini-sub">🎄 <b>Christmas Day — modified service, right now</b></p><p class="tiny">${xmas}</p><p class="tiny">The modified tables run across the region through Jan 3. The driver pours the coffee twice.</p>`;
    }
    if (m === 12 && d === 31) {
      return `<p class="mini-sub">🎆 <b>New Year's Eve — extended service, right now</b></p><p class="tiny">${nye}</p><p class="tiny">And at 6 p.m. the Public Square rink lights up for the countdown — DJ King Kadeem, hot chocolate for the first 100 visitors, and the uptown countdown moves to Crown Bar &amp; Social at 9 p.m.</p>`;
    }
    /* round 162: New Year's Day — the holiday tables run through Jan 3 */
    if (m === 1 && d <= 3) {
      return `<p class="mini-sub">🎆 <b>Happy New Year — holiday service wraps up January 3</b></p><p class="tiny">New Year's Eve had extended service (7, 8, 12, 51, 53, 61, 201, 202, 204, 205, 206 and the 302 ION bus), and the modified tables across the region run through January 3.</p><p class="tiny">The driver pours the coffee twice. So does the hot-chocolate station at the rink — Winterloo is coming.</p>`;
    }
    return `<p class="mini-sub">🚌 <b>GRT winter holiday service — Dec 21 – Jan 3</b></p><p class="tiny">Modified tables across the region. ${xmas}</p><p class="tiny">${nye}</p><p class="tiny">Ask the driver — he reads the schedule like sheet music.</p>`;
  }

  function openBus() {
    showModal(`<div class="result"><div class="big-emoji">🚌</div>
      <h2>GRT Route 7 — Uptown Waterloo</h2>
      <p>The bus rumbles up to the curb on King Street. The driver gives a nod: "Heading to Waterloo Public Square — hop aboard!"</p>
      ${grtBulletinHTML()}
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
    const endX = 14990; // Waterloo Public Square
    const dur = 10500;
    const t0 = performance.now();
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.setAttribute("id", "grt-bus");
    g.innerHTML = busSvg();
    svg.appendChild(g);
    busRide = { g };
    $("#player-g").style.display = "none"; /* you are on board */
    beep(330, 0.14, "square", 0.05);
    beep(262, 0.2, "square", 0.05, 0.16);
    /* round 284: in NYE week the driver turns up the holiday playlist */
    toast(nyeCountdown() !== null
      ? "Wheee — Route 7 to Public Square! 🚌 The driver turns up the holiday playlist — extended service kicks in on the 31st, and the whole uptown crowd knows it."
      : winterlooCountdown() !== null
        ? "Wheee — Route 7 to Public Square! 🚌 The driver points at the Winterloo banner — Saturday, January 23, uptown-wide, and the whole bus is already in the festival mood."
        : "Wheee — Route 7 to Public Square! 🚌");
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
        $("#player-g").style.display = "";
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
      howto: "Stop the milk stream in the green zone. Perfect pours make perfect latte art!" + (nyeCountdown() !== null ? " This week the barista is pouring snowflakes — nobody has managed one yet." : ""),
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
    buskerSetlist(); /* round 86: the setlist comes out before the jam */
  }

  /* round 86: the busker's setlist — three requests and a free jam, all original Uptown tunes */
  const BUSKER_SONGS = [
    { t: "King Street Shuffle", notes: [392, 440, 494, 587, 494], s: "a brass-party hornpipe for the whole of King Street — the busker's own arrangement, played with a wink" },
    { t: "Silver Lake Serenade", notes: [330, 392, 440, 392, 330], s: "slow and glassy, like the boardwalk at dawn — the geese file a formal complaint about the tempo" },
    { t: "ION Home", notes: [440, 494, 523, 587, 523, 494], s: "the track-hum turned tune — two stops, one echo, and a chorus the whole rail knows" },
  ];
  function buskerSetlist() {
    const st = GameAPI.state;
    const rows = BUSKER_SONGS.map((sg, i) => `<button class="big-btn" id="bksong-${i}">🎺 Request: ${sg.t}</button>`).join("");
    showModal(`<div class="result"><div class="big-emoji">🎷🎶</div>
      <h2>The busker fans out a worn setlist</h2>
      <p class="mini-sub">Three tunes on the case, one request each — or skip the manners and just jam.${nyeCountdown() !== null ? " In New Year's week there's a countdown set in the hat, too — the Square gathers at 6." : ""}</p>
      ${rows}
      <div style="height:8px"></div>
      <button class="big-btn" id="bkjam">🎲 Just jam</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Save it for jazz night</button></div>`);
    BUSKER_SONGS.forEach((sg, i) => {
      $("#bksong-" + i).addEventListener("click", () => {
        closeModal();
        sg.notes.forEach((f, j) => beep(f, 0.09, "triangle", 0.05, j * 0.11));
        if (!st.done["song_" + i]) {
          st.done["song_" + i] = true; GameAPI.save();
          addCoins(1);
          toast(`🎺 '${sg.t}' — ${sg.s}. +1 🪙 — the tip jar thanks you in song.`);
        } else {
          toast(`🎺 '${sg.t}' again — ${sg.s}. The square slows down to listen anyway.`);
        }
      });
    });
    $("#bkjam").addEventListener("click", () => { closeModal(); buskerJam(); });
    $("#rok").addEventListener("click", closeModal);
  }
  function buskerJam() {
    playTiming({
      emoji: "🎷", title: "Jam at Public Square", verb: "Play",
      howto: "Hit the note when the slider is over the green zone — keep the busker's tune going!",
      rounds: 5, per: 2, bonus: 4, speed: 2.1, flag: "busker", resultEmoji: "🎶",
    });
  }
  function openSkate() {
    /* round 269: in NYE week the rink how-to reads like a party announcement */
    const nyed = nyeCountdown();
    const wloo = winterlooCountdown(); /* round 351: the Winterloo bridge — Jan 1–23, 2027 */
    playTiming({
      emoji: "⛸️", title: "Winterloo Skates", verb: "Spin",
      howto: nyed !== null
        ? "New Year's week on the Public Square rink — time your jumps in the green zone and you'll land them right on the beat when the countdown starts at 6!"
        : wloo !== null
          ? wloo === 0
            ? "Today is Winterloo 2027 on the Public Square rink — the whole uptown festival is on the ice with you. Land those spins!"
            : `Winterloo 2027 is in ${wloo} day${wloo === 1 ? "" : "s"} — the Public Square rink is your warm-up for Saturday, January 23, uptown-wide. Land those spins!`
          : "Time your jumps on the Public Square rink — land them in the green zone!",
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
      <p class="mini-sub">The animals are hungry — and there's a little puppy here who wants a home!${nyeCountdown() !== null ? " New Year's week: the puppy has already decided the countdown is its favourite event of the year." : ""}</p>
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
      <p class="mini-sub">Match all 6 pairs of transit-town tokens. The stationmaster tips based on how few moves you use!${nyeCountdown() !== null ? " New Year's week: one of the pairs is a paper hat, and it matches with everything." : ""}</p>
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
    /* round 192: the NYE hat is a limited-time shelf — on duty for the Dec 27–31 window only */
    const draw = () => {
      showModal(`<h2>🛍️ Willis Way Wears</h2>
        <p class="mini-sub">Spend your hard-earned coins on Uptown originals. The full <b>Uptown Collection</b> earns you a trophy! A hat-tip to Uptown's real fashion row: Kindred Spirit at 34 King St N, Lost Vessel's vintage & vinyl at 13, Luster & Oak's consignment rails at 2 King St S, and Unique Boutique on Young St E since 2000.</p>
        <div class="shop-grid">${UPTOWN_SHOP.filter((it) => (it.id !== "nyeHat" || nyeCountdown() !== null) && (it.id !== "wlooBeanie" && it.id !== "wlooMuffs" || winterlooCountdown() !== null)).map((it) => {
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
          checkFullCollar(); /* round 50 */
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
    if (!$("#modal").hidden) {
      if (e.key === "Escape") closeModal();
      return;
    }
    if (e.key==="Escape" && !$("#play-tray").hidden) { closeKit(); return; }
    if (e.target.closest?.("input,textarea,select,[contenteditable=true]")) return;
    if (e.key === "Escape") { hideCast(); closeKit(); sayLine(null,""); cancelWalk(); return; }
    if (["ArrowLeft", "a", "A"].includes(e.key)) { keys.left = true; e.preventDefault(); }
    if (["ArrowRight", "d", "D"].includes(e.key)) { keys.right = true; e.preventDefault(); }
    if (["e", "E", "Enter", " "].includes(e.key)) {
      if (!e.repeat && (e.key.toLowerCase() === "e" || !e.target.closest?.("button"))) { interact(); e.preventDefault(); }
    }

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
          <p>Tap a door to go inside or a district to travel. Drag your avatar or use ← → and <b>E</b>.<br><br>Invite friends with <b>Cast</b>. Use <b>Play</b> to dress up, make pancakes and tell stories. Pick a building on the <b>Map</b> to step inside.</p>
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
        window.addEventListener("pointermove", slideItem);
        window.addEventListener("pointermove", moveCompanion);
        window.addEventListener("pointerup", dropCompanion);
        window.addEventListener("pointercancel", dropCompanion);
        window.addEventListener("pointerup", dropItem);
        window.addEventListener("pointercancel", dropItem);
        window.addEventListener("pointerup", finishPress);
        window.addEventListener("pointercancel", cancelWalk);
        window.addEventListener("pointerup", dragEnd);
        window.addEventListener("pointercancel", dragEnd);
        $("#world-svg").addEventListener("pointermove", (e) => {
          if (drag || e.pointerType === "touch") return;
          $("#world-svg").style.cursor = hitAvatar(e, inside ? "inside" : "world") ? "grab" : "";
        });
      }
      $("#open-bag").onclick = () => { hideCast(); closeKit(); openBag(); };
      $("#town-map").onclick = townMap;
      $("#open-kit").onclick = () => {
        if (!$("#play-tray").hidden) { closeKit(); return; }
        kitActor=activeActor; openKit();
      };
      const tray=$("#play-tray");
      tray.onclick=kitClick;
      tray.onpointerdown=startKitDrag;
      tray.onpointermove=moveKitDrag;
      tray.onpointerup=tray.onpointercancel=finishKitDrag;
      $("#open-cast").onclick = () => $("#cast-tray").hidden ? showCast() : hideCast();
      $("#cast-tray").onclick = castAction;
      mmMarker = $("#mm-marker");
      const use = () => { if ($("#modal").hidden && !trip) interact(); };
      $("#t-use").onclick = () => { if ($("#modal").hidden) interact(); };
      $("#prompt").onclick = use;
      document.querySelectorAll(".mm-zone").forEach((btn, i) => {
        btn.onclick = () => { if ($("#modal").hidden) openGuide(i); };
      });
      /* round 67: the Uptown Guide — every door in town, grouped by district, with you-are-here */
      function openGuide(zone) {
        const districts = [...document.querySelectorAll(".mm-zone")];
        const ends = districts.map(el => Number(el.style.flexGrow));
        for (let i = 1; i < ends.length; i++) ends[i] += ends[i-1];
        const names = districts.map(el => el.textContent.trim());
        const stops = SPOTS.filter(s => s.game !== "cross" && s.game !== "kingnorth").sort((a,b) => a.x - b.x);
        const canTravel = !inside && !busRide && !railRide;
        const here = ends.findIndex(end => player.x < end);
        showModal(`<div class="travel-guide">
          <h2>Explore Uptown</h2>
          <p>${canTravel ? "Choose a stop to travel there. Tap the door or press E when you arrive." : "Return to the street to travel."}</p>
          <input id="stop-search" type="search" placeholder="Find a place or address" aria-label="Find a place or address">
          <div class="stop-filters"><button data-zone="-1">All</button>${names.map((n,i) => `<button data-zone="${i}">${n}</button>`).join("")}</div>
          <div class="stop-list"></div>
        </div>`);
        const input = $("#stop-search"), list = $(".stop-list");
        function renderStops() {
          const q = input.value.trim().toLowerCase();
          $(".stop-filters").querySelectorAll("button").forEach(el => el.setAttribute("aria-pressed", Number(el.dataset.zone) === zone));
          list.replaceChildren();
          stops.forEach(s => {
            const i = ends.findIndex(end => s.x < end);
            if ((zone !== -1 && i !== zone) || !(s.label+" "+names[i]).toLowerCase().includes(q)) return;
            const btn = document.createElement("button");
            btn.disabled = !canTravel;
            const title = document.createElement("b"), detail = document.createElement("small");
            title.textContent = s.icon+"  "+s.label.split(" — ")[0];
            detail.textContent = [names[i], ...s.label.split(" — ").slice(1)].join(" · ");
            btn.append(title, detail);
            btn.onclick = () => {
              if (inside || busRide || railRide) return;
              closeModal(); crossStreet(s.x);
            };
            list.appendChild(btn);
          });
          if (!list.childElementCount) list.textContent = "No matches. Try another name or address.";
          list.scrollTop = 0;
        }
        zone = Number.isInteger(zone) ? zone : -1;
        $(".stop-filters").onclick = e => {
          if (!e.target.matches("button")) return;
          zone = Number(e.target.dataset.zone); renderStops();
        };
        input.oninput = () => { zone = -1; renderStops(); };
        renderStops();
        $(".stop-filters").querySelector('[data-zone="'+(zone < 0 ? here : zone)+'"]')?.scrollIntoView({block:"nearest",inline:"nearest"});
      }
      /* round 74: the Uptown Storybook — town history, one chapter per unlocked place (round 84 grew it
         from eight to nine; round 95 added a tenth chapter unlocked by solving the Missing Page) */
      const STORY_CHAPTERS = [
        { need: "mill", where: "the Grist Mill", icon: "🌾", t: "Erb's Mill — 1806 & 1816", text: "Abraham Erb settled here in 1806 and built the mill in 1816 — Waterloo's first industry. Farmers came from miles around for the flour. The mill on Caroline Street is the 1997 replica; the story is the original." },
        { need: "logschool", where: "the Log Schoolhouse", icon: "🛖", t: "The Log Schoolhouse — 1820", text: "Older than every building on King Street combined, the 1820 log schoolhouse holds still for the camera like it has all the time in the world. It does." },
        { need: "roost", where: "the Roost", icon: "🍸", t: "The House on the Hill — 1871", text: "Banked into the hillside behind it, the 1871 house started as a private residence — a now-rare example in Waterloo. It wore a Fáilte Irish Pub hat in 1998, and today the Roost keeps its trivia nights humming." },
        { need: "carnegie", where: "the Carnegie", icon: "🏛️", t: "The Carnegie — 1905", text: "Built in 1905 at 40 Albert St, with Moogk stained glass inside. The library moved on in 1966; since 1990 the building has been Habitat for Humanity Canada's head office. The gazebo's echo reaches even here." },
        { need: "hotel", where: "the Huether Hotel", icon: "🏨", t: "The Huether — 59 King St N", text: "The old Huether bell still chimes the hour over King Street — night owls and early risers both look up. Inside, the Jazz Room keeps the season running." },
        { need: "mortys", where: "Morty's Pub", icon: "🍗", t: "The Pub That Moved — 2000", text: "On July 27, 2000, movers weren't in the budget — so the whole community moved Morty's tables some 300 steps up King Street. Twelve house sauces, Mild through Cajun Wet, came along." },
        { need: "triad", where: "the Triad plinth", icon: "🕯️", t: "Triad — 1981", text: "Dual, Interface & Reunited by Ann Roberts, 1981. The plinth on King Street stands empty, and at night the candles glow soft and gold. The whole street keeps a light on for Triad." },
        { need: "fish", where: "the Silver Lake dock", icon: "🌳", t: "The Jewel — Waterloo Park", text: "Waterloo Park is called the jewel of the city: Silver Lake with its boardwalk, an accessible playground, a splash pad in summer — and ducks in an orderly queue. The geese have strong opinions." },
        { need: "princesstwin", where: "the Princess Twin", icon: "🎬", t: "The Twin — 2005", text: "Screening since January 2005, the Princess Twin was converted from the Alan Rigby House of Furniture — stadium seating, first-run indies and blockbusters alike. Fresh from the renovation announced complete on October 2, 2026: rocker seats with side aisles, 26-foot screens and 7.1 sound. Around the block, the Original Princess has kept 177 seats above a historic brewery since 1985." },
        { need: "mystery", where: "the Missing Page", icon: "📖", t: "The Loose Page — the whole story", text: "Six clues, one loose page, and a whole town that tucks stories somewhere safe before passing them on. Solve it with the librarian and your ending hangs at home." },
      ];
      function openStorybook() {
        const st = GameAPI.state;
        const pass = st.passport || [];
        /* round 95: the tenth chapter unlocks by solving the Missing Page, not by a passport stamp */
        const chapterUnlocked = (c) => c.need === "mystery" ? !!(st.mystery && st.mystery.guess) : pass.includes(c.need);
        const chapterText = (c) => {
          if (c.need !== "mystery" || !st.mystery || !st.mystery.guess) return c.text;
          const e = MYSTERY.endings[st.mystery.guess];
          return e ? `Six clues, one loose page, and a whole town that tucks stories somewhere safe. Your ending: ${e.title} — ${e.page} hangs at home. The scrapbook, for one page, is whole again.` : c.text;
        };
        const open = STORY_CHAPTERS.filter(chapterUnlocked).length;
        /* round 75: the whole story read — the town hands over its historian trophy */
        if (open === STORY_CHAPTERS.length && !st.done.historian) {
          st.done.historian = true; GameAPI.save();
          addCoins(8); confetti(); sfx.trophy();
          showModal(`<div class="trophy"><div class="cup">📕</div>
            <h2>THE TOWN HISTORIAN!</h2>
            <p>Ten chapters, ten stories, one whole town — Erb's mill to the Twin's marquee to the loose page that came home. You didn't just walk Uptown Waterloo, you <i>read</i> it. The archive thanks you, and the donation jar tips +8 🪙.</p>
            <button class="big-btn" id="rok">Shelve the storybook!</button></div>`);
          $("#rok").addEventListener("click", closeModal);
          return;
        }
        const rows = STORY_CHAPTERS.map((c) => chapterUnlocked(c)
          ? `<div class="trophy-row earned">${c.icon} <b>${c.t}</b><span>${chapterText(c)}</span></div>`
          : `<div class="trophy-row">🔒 <b>???</b><span>${c.need === "mystery" ? "Solve the Missing Page with the librarian to read this chapter." : "Visit " + c.where + " to read this chapter."}</span></div>`).join("");
        showModal(`<h2>📕 The Uptown Storybook</h2>
          <p class="mini-sub">Chapters read: ${open}/${STORY_CHAPTERS.length} — every chapter unlocks by visiting the place it tells about. The town remembers, and so does the passport.${st.done.historian ? " 📕 and the Town Historian shelf spot is yours." : ""}</p>
          ${rows}
          <div style="height:8px"></div>
          <button class="big-btn" id="rok">Back to the street</button>`);
        $("#rok").addEventListener("click", closeModal);
      }
      /* round 81: today's Uptown challenge — one trivia question a day, picked by the date,
         all answers straight from the repo's own facts about town */
      const CHALLENGES = [
        { q: "Warm-up for the street: where is the Princess Twin?", opts: ["78 King St N", "46 King St N", "6 Princess St W"], a: 1, fact: "46 King St N — screening since January 2005, converted from the Alan Rigby House of Furniture." },
        { q: "The Original Princess sits above a historic brewery behind the Huether Hotel. How many seats has it got?", opts: ["120", "300", "177"], a: 2, fact: "177 seats at 6 Princess St W, trading since 1985." },
        { q: "The Twin's renovation, announced complete on October 2, 2026, brought what to the seats?", opts: ["Rocker-style seats with side aisles", "Recliners and footstools", "Nothing — the seats stayed as they were"], a: 0, fact: "Plus 26-foot screens and 7.1 sound — and a real 4.7★ from Uptown reviews." },
        { q: "At Daldongnae the grill is built into the table. What comes with every BBQ?", opts: ["Just the meat and two sauces", "Steamed egg, corn cheese, lettuce, five sides and soybean stew", "Ramen and dumplings"], a: 1, fact: "51 King St N — the whole table is the feast." },
        { q: "Watami Sushi on King St N is known for doing what at the bar?", opts: ["Rolling hand rolls right at the bar", "Flambéing every plate", "Carving the fish under spotlights"], a: 0, fact: "14 King St N — the hand rolls come to you warm, rolled in front of you." },
        { q: "Four All Ice Cream works in fours. What are the four standard flavours?", opts: ["Mint, Chip, Fudge & Rainbow", "Hokey Pokey, Birthday Cake, Vanilla & Chocolate", "Vanilla Bean, Chocolate Milk, Salted Caramel & Mad Cat Espresso"], a: 2, fact: "21 flavours on the board — pints stirred in the Waterloo Region, four new rotating varieties every month." },
        { q: "Where does Rebel Rebel Vinyl & Vintage trade?", opts: ["78 King St N", "46 King St N", "40 Albert St"], a: 0, fact: "78 King St N — records to flip through, vintage to dig in." },
        { q: "The Carnegie on Albert St was built in 1905. What is its job these days?", opts: ["The public library", "Habitat for Humanity Canada's head office", "A cinema"], a: 1, fact: "40 Albert St with Moogk stained glass inside; the library moved on in 1966." },
        { q: "Where is the Seven Shores Community Cafe?", opts: ["51 King St N", "85 Albert St", "10 Regina St N"], a: 2, fact: "10 Regina St N — where the regulars toast you." },
        { q: "Morty's Pub moved up King Street in July 2000. Why?", opts: ["The movers weren't in the budget — the community moved the tables", "The landlord raised the rent", "To be closer to the park"], a: 0, fact: "Some 300 steps up King — and twelve house sauces, Mild through Cajun Wet, came along." },
        { q: "Dr. Sperling keeps an office in the science building at which university?", opts: ["University of Waterloo", "Wilfrid Laurier University", "Conestoga College"], a: 1, fact: "Wilfrid Laurier University — the science building, office included." },
        { q: "The old Huether bell over King Street does what?", opts: ["Calls the fire brigade", "Rings only at movie time", "Chimes the hour"], a: 2, fact: "Night owls and early risers both look up." },
      ];
      function openDailyChallenge() {
        const st = GameAPI.state;
        if (!st.dailyChallenge || typeof st.dailyChallenge !== "object") st.dailyChallenge = { date: "", done: false };
        const d = new Date();
        const today = d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
        const idx = Math.floor(Date.now() / 86400000) % CHALLENGES.length;
        const c = CHALLENGES[idx];
        if (st.dailyChallenge.date !== today) { st.dailyChallenge = { date: today, done: false }; GameAPI.save(); }
        const done = st.dailyChallenge.done;
        const dayName = d.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
        const opts = c.opts.map((o, i) => `<button class="big-btn ch-opt" data-ok="${i === c.a ? 1 : 0}">${o}</button>`).join("");
        showModal(`<div class="result"><div class="big-emoji">📋</div>
          <h2>Today's Uptown Challenge</h2>
          <p class="mini-sub">${dayName} — one question, one answer, +3 🪙. A new one lands at midnight.</p>
          <p class="mini-sub"><b>${c.q}</b></p>
          ${opts}
          ${done ? `<p class="tiny">✅ Solved today — ${c.fact} Come back tomorrow for the next one.</p>` : ""}
          <div style="height:8px"></div>
          <button class="big-btn" id="rok">Back to the street</button></div>`);
        $("#rok").addEventListener("click", closeModal);
        document.querySelectorAll("#modal-body .ch-opt").forEach((b) => b.addEventListener("click", () => {
          if (st.dailyChallenge.done) { toast("📋 Solved already today — the next one lands at midnight."); return; }
          if (b.dataset.ok !== "1") { toast("❌ Not quite — Uptown double-checks its facts. Have another go."); beep(196, 0.08, "square"); return; }
          st.dailyChallenge.done = true; GameAPI.save();
          addCoins(3); sfx.buy(); confetti();
          showModal(`<div class="result"><div class="big-emoji">🎉📋</div>
            <h2>Correct!</h2>
            <p class="mini-sub">${c.fact}</p>
            <p class="payout">+3 🪙 — the daily challenge, solved on the first tap.</p>
            <button class="big-btn" id="rok">See you tomorrow!</button></div>`);
        $("#rok").addEventListener("click", closeModal);
        }));
      }
      if (!window.__uptownWired) {
        window.__uptownWired = true;
        $("#modal-x").onclick = closeModal;
        $("#btn-objectives").addEventListener("click", () => {
          const o = $("#objectives"); o.hidden = !o.hidden;
        });
        $("#btn-trophies").addEventListener("click", openTrophies);
        $("#btn-challenge").addEventListener("click", openDailyChallenge);
        $("#btn-shop-world").addEventListener("click", openShop);
        $("#btn-tablepassport").addEventListener("click", openTablePassport);
        $("#btn-photoalbum").addEventListener("click", openPhotoAlbum);
        $("#btn-guide").addEventListener("click", openGuide);
        $("#btn-storybook").addEventListener("click", openStorybook);
        $("#btn-clock").addEventListener("click", () => {
          const st = GameAPI.state;
          st.clockOn = !st.clockOn; GameAPI.save();
          updateClockLabel();
          if (!st.clockOn) { toast("🕘 Clock paused."); return; }
          /* round 158: the first run of the clock syncs Uptown to your real time — once */
          if (!st.clockSynced) {
            const n = new Date();
            st.clockMin = n.getHours() * 60 + n.getMinutes();
            st.clockSynced = true;
            st.night = clockPhase(st.clockMin) === "night"; /* round 158: the real sky decides */
            GameAPI.save();
            updateClockLabel(); updateNightUI(); updateSkyUI();
            const h12 = n.getHours() % 12 === 0 ? 12 : n.getHours() % 12;
            toast(`🕘 Uptown time now matches your real time — it's ${h12}:${String(n.getMinutes()).padStart(2, "0")} ${n.getHours() < 12 ? "am" : "pm"} where you are, and the sky over King Street agrees.`);
            return;
          }
          toast("🕘 The clock is running — one Uptown day lasts twelve minutes.");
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
      cancelWalk(); dragEnd(); hideCast(); closeKit(); sayLine(null,""); previousClothes.clear(); playerReaction=0;
      modeOn = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null; keys.left = keys.right = false;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    },
    refresh() { if (built) { buildScene(); if (inside) rerenderInside(); } updateHUD(); },
    figure, lightFigures, /* multiplayer.js draws visitors with the same light */
    _debug: { openMemory, openFarmHub, openCafe, openShop, openSkate, player, toast, talk: talkToNpc, inside: () => (inside ? { id: inside.id, px: inside.px, dir: inside.dir } : null), setInsideX: (x) => { if (inside) inside.px = x; }, enter: enterInterior, rooms: () => Object.keys(INTERIORS), hotspots: () => inside.hotspots.map((h) => [h.x, h.emoji, h.label]), hoursOpenAt: (i, d) => hoursOpenAt(UPTOWN_HOURS[i], d), hoursNote: (g) => hoursNote(g), grtBulletin: (d) => grtBulletinHTML(d), nye: () => nyeCountdown(), winterloo: () => winterlooCountdown(), skateNight: () => skateNightTonight() }, /* rounds 142–147: real-hours board, door notes, GRT bulletin and the real calendar, testable */
  };
})();