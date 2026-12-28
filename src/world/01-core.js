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

