/* =========================================================
   Uptown Waterloo — world mode
   A side-scrolling stroll through an original, hand-drawn
   tribute to Uptown Waterloo, Ontario. All art is original.
   ========================================================= */

(function () {
  const W = 5300, VIEW = 1386, FEET = 560, SCALE = 0.75; /* round 76: iPhone-sideways widescreen viewport (2.17:1). Round 87: VIEWW adapts the horizontal field of view to the real screen ratio so phones never letterbox. */
  const $ = (s) => document.querySelector(s);

  let built = false, rafId = null, lastT = 0, modeOn = false;
  const player = { x: 540, dir: 1 };
  const keys = { left: false, right: false };
  let dogX = 470, dogDir = 1, mmMarker = null;

  const SPOTS = [
    { id: "home",     x: 540,  icon: "🏠", label: "Home — 85 Albert St", game: "home" },
    { id: "wpl",      x: 624,  icon: "📚", label: "Waterloo Public Library — 35 Albert St", game: "library" },
    { id: "bike",     x: 690,  icon: "🚲", label: "Willis Wheels — Bike Rental", game: "bike" },
    { id: "bus",      x: 1050, icon: "🚌", label: "GRT Route 7 — Ride the Bus", game: "bus" },
    /* round 113: King St N now reads in REAL street order — walk east and you
       walk south: 272 Morty's & MacGregor (north end) first, then 114 Ethel's,
       109 Tim Hortons, 90 Caesar, 84/85, the Huether (59), 51 Daldongnae,
       46 Princess Twin, 35/32, Seven Shores (10 Regina), down to Watami 14 &
       Ajisen 15 at the King St S / Public Square seam. */
    { id: "cafe",     x: 1855, icon: "☕", label: "Latte Art at King St. Café", game: "cafe" },
    { id: "boutique", x: 1565, icon: "🛍️", label: "Willis Way Wears — Boutique", game: "shop" },
    { id: "ethels", x: 1160, icon: "🍺", label: "Ethel's Lounge — 114 King St N", game: "ethels" },
    { id: "macgregor", x: 1122, icon: "🏫", label: "MacGregor Public School — 32 Central St", game: "macgregor" },
    { id: "logschool", x: 4440, icon: "🛖", label: "1820 Log Schoolhouse — Waterloo Park", game: "logschool" },
    { id: "roost", x: 1405, icon: "🍸", label: "Roost — 85 King St N", game: "roost" },
    { id: "rebel", x: 1420, icon: "💿", label: "Rebel Rebel Vinyl & Vintage — 78 King St N", game: "rebel" },
    { id: "secondcup", x: 1104, icon: "☕", label: "Second Cup Café — 255 King St N", game: "secondcup" },
    { id: "madras", x: 1978, icon: "🍛", label: "Madras Social — 8 Erb St W (just off King)", game: "madras" },
    { id: "crown", x: 1481, icon: "👑", label: "Crown Bar & Social — 56 King St N", game: "crown" },
    { id: "rosies", x: 1927, icon: "🍔", label: "Rosie's Burgers — 15 King St S, Unit 5", game: "rosies" },
    { id: "plutus", x: 1140, icon: "🥙", label: "Plutus Greek — 247 King St N, Unit 1A", game: "plutus" },
    { id: "longhaul", x: 1872, icon: "💈", label: "The Long Haul Barber Co. — 26 Regina St N", game: "longhaul" },
    { id: "loloan", x: 930, icon: "🍸", label: "Loloan Lobby Bar — 14 Princess St W, Suite 509", game: "loloan" },
    { id: "leeandme", x: 2148, icon: "🛍️", label: "Lee & Me Boutique — 75 King St S (entrance via Willis Way)", game: "leeandme" },
    { id: "midnightrun", x: 1370, icon: "🌙", label: "Midnight Run Café — 84 King St N", game: "midnightrun" },
    { id: "carryon", x: 1770, icon: "🦸", label: "Carry-On Comics & Books — 32 King St N", game: "carryon" },
    { id: "poppy", x: 1740, icon: "🥯", label: "Poppy's Bagel & Bakery — 35 King St N", game: "poppy" },
    { id: "caesar1858", x: 1315, icon: "🍹", label: "1858 Caesar Bar — 90 King St N", game: "caesar1858" },
    { id: "bell", x: 2430, icon: "🔔", label: "The Waterloo Bell — Bell for Kepler · Public Square", game: "bell" },
    { id: "triad", x: 2620, icon: "🕯️", label: "Triad: Dual, Interface & Reunited — Ann Roberts, 1981 · MISSING", game: "triad" },
    { id: "laureltrail", x: 4545, icon: "🥾", label: "Laurel Trail Trailhead — 8 km along Laurel Creek", game: "laureltrail" },
    { id: "oldfirehall", x: 1710, icon: "🍨", label: "Old Firehall Dessert Café — 35 King St N", game: "oldfirehall" },
    { id: "abeerb", x: 1895, icon: "🍺", label: "Abe Erb — 15 King St S", game: "abeerb" },
    { id: "mortys", x: 1085, icon: "🍗", label: "Morty's Pub — 272 King St N", game: "mortys" },
    { id: "carnegie", x: 765, icon: "🏛️", label: "Carnegie Library — 40 Albert St (1905)", game: "carnegie" },
    { id: "laurier", x: 250, icon: "🎓", label: "Wilfrid Laurier University — Science Building, 75 University Ave W", game: "laurier" },
    { id: "seven",    x: 1800, icon: "🥐", label: "Seven Shores — 10 Regina St N", game: "seven" },
    { id: "watami",   x: 1830, icon: "🍣", label: "Watami Sushi — 14 King St N", game: "watami" },
    { id: "daldongnae", x: 1635, icon: "🥓", label: "Daldongnae Korean BBQ — 51 King St N", game: "daldongnae" },
    { id: "hotel",    x: 1460, icon: "🏨", label: "Huether Hotel — 59 King St N", game: "hotel" },
    { id: "jazzroom", x: 1505, icon: "🎷", label: "The Jazz Room — inside the Huether, 59 King St N", game: "jazzroom" },
    { id: "mill",     x: 3980, icon: "🌾", label: "Abraham Erb Grist Mill — est. 1816 · replica 1997", game: "mill" },
    { id: "ionride",  x: 2700, icon: "🚊", label: "ION — Ride the Light Rail", game: "ionride" },
    { id: "splash",   x: 3465, icon: "💦", label: "Splash Pad — Waterloo Park", game: "splash" },
    { id: "fish",     x: 3560, icon: "🎣", label: "Silver Lake Dock — Cast a Line", game: "fish" },
    { id: "icecream", x: 2092, icon: "🍦", label: "Four All Ice Cream — 75 King St S · Town Square", game: "icecream" },
    { id: "mural",    x: 4950, icon: "🎨", label: "Laurel Community Mural", game: "mural" },
    { id: "busker",   x: 2355, icon: "🎷", label: "Jam with the Busker — Public Square", game: "busker" },
    { id: "ion",      x: 2555, icon: "🚊", label: "Memory Match at ION Station", game: "memory" },
    { id: "market",   x: 3105, icon: "🍅", label: "Farmers' Market Scavenger Hunt", game: "market" },
    { id: "farm",     x: 4260, icon: "🐄", label: "Eby Farmstead — Feed & Adopt", game: "farmHub" },
    { id: "dogpark", x: 3880,  icon: "🐾", label: "Paws & Reflect Dog Park", game: "dogpark" },
    { id: "books",    x: 2280,  icon: "📚", label: "Chapter & Verse Books — Public Square", game: "books" },
    { id: "cityhall", x: 2130,  icon: "🏛️", label: "Waterloo City Hall — 100 Regina St", game: "cityhall" },
    { id: "timhortons", x: 1245, icon: "🍩", label: "Tim Hortons — 109 King St N", game: "timhortons" },
    { id: "starbucks", x: 2225, icon: "🥤", label: "Starbucks — 95 King St S", game: "starbucks" },
    { id: "wordsworth", x: 2170, icon: "📚", label: "Words Worth Books — 96 King St S", game: "wordsworth" },
    { id: "princesstwin", x: 1680, icon: "🎬", label: "Princess Twin Cinemas — 46 King St N", game: "princessTwin" },
    { id: "kiosk",     x: 956,  icon: "🧭", label: "King St N Directory — walking guide", game: "kioskGuide" },
    { id: "cgarden",  x: 3350,  icon: "🌱", label: "Uptown Community Garden", game: "communityGarden" },
    { id: "kci",      x: 2900,  icon: "🏫", label: "KCI — Kitchener-Waterloo Collegiate & Vocational, 787 King St W", game: "kci" },
  ];

  const RINK_SPOT = { id: "rink", x: 2020, icon: "⛸️", label: "Winterloo Skates — Public Square", game: "skate" };
  const WINTER_SPOTS = [
    { id: "snowcone", x: 1355, icon: "🍧", label: "Snow Cone Hut — King Street", game: "snowcone" },
    { id: "sled", x: 3240, icon: "🛷", label: "Winterloo Sledding Hill", game: "sled" },
  ];
  const HOLIDAY_SPOT = { id: "holidayMarket", x: 1120, icon: "🎁", label: "Holiday Market — Willis Way", game: "holidayMarket" };

  /* ---------------- quest system ---------------- */
  function questSpots() {
    const st = GameAPI.state, out = [];
    if (st.qIdx === 0 && st.qStep === 1) out.push({ x: 2760, icon: "🐈", label: "Bitsy is hiding here!", qid: "cat", mid: "qm-cat" });
    if (st.qIdx === 1) {
      if (!st.qPages.includes("ion")) out.push({ x: 2470, icon: "🎵", label: "A music page!", qid: "page-ion", mid: "qm-ion" });
      if (!st.qPages.includes("mill")) out.push({ x: 4080, icon: "🎵", label: "A music page!", qid: "page-mill", mid: "qm-mill" });
      if (!st.qPages.includes("home")) out.push({ x: 480, icon: "🎵", label: "A music page!", qid: "page-home", mid: "qm-home" });
    }
    if (st.qIdx === 2 && st.winter && st.qSnow < 3) out.push({ x: 790, icon: "⛄", label: "Build the Snow King", qid: "snow", mid: "qm-snow" });
    return out;
  }

  function questMarkers() {
    const m = (id, x, e, cy = 474) => `<g id="${id}" class="qmarker" style="display:none"><circle cx="${x}" cy="${cy}" r="25" fill="rgba(255,255,255,.82)" stroke="#ffd166" stroke-width="3"/><text x="${x}" y="${cy + 10}" text-anchor="middle" font-size="26">${e}</text></g>`;
    return m("qm-cat", 2760, "🐈") + m("qm-ion", 2470, "🎵") + m("qm-mill", 4080, "🎵") +
      m("qm-home", 480, "🎵") + m("qm-snow", 790, "⛄", 392);
  }

  function questBannerText() {
    const st = GameAPI.state;
    if (st.qIdx === 0 && st.qStep === 1) return "🧶 Quest 1 · Bitsy Got Loose — find Bitsy 🐈 near the Farmers' Market";
    if (st.qIdx === 0 && st.qStep === 2) return "🧶 Quest 1 · Bitsy Got Loose — bring Bitsy home to 85 Albert St 🏠";
    if (st.qIdx === 1) return `🎵 Quest 2 · The Lost Sheet Music — pages found: ${st.qPages.length}/3 (ION station · Grist Mill · Albert St)`;
    if (st.qIdx === 2) return st.winter
      ? `⛄ Quest 3 · The Snow King — snow packed: ${st.qSnow}/3 at the Carnegie Green gazebo`
      : "⛄ Quest 3 · The Snow King — wait for Winterloo ❄ (toggle the season!)";
    if (st.dogQ === 1) return "🐶 A Good Doggo's Day — show the pup the busker at Public Square 🎷";
    if (st.dogQ === 2) return "🐶 A Good Doggo's Day — visit Seven Shores for a pup-sized treat 🥐";
    return null;
  }

  function updateQuestUI() {
    const st = GameAPI.state;
    const active = new Set(questSpots().map((q) => q.mid));
    for (const id of ["qm-cat", "qm-ion", "qm-mill", "qm-home", "qm-snow"]) {
      const el = document.getElementById(id);
      if (el) el.style.display = active.has(id) ? "" : "none";
    }
    const banner = $("#quest-banner");
    if (banner) {
      const txt = questBannerText();
      if (txt) { banner.textContent = txt; banner.hidden = false; } else { banner.hidden = true; }
    }
  }

  function npcDialog(i) {
    const d = npcDialogBase(i);
    const st = GameAPI.state;
    const f = (st.friends && st.friends[i]) || 0;
    if (st.buns > 0 && f < 3) d.gift = { label: "Gift a sticky bun 🥮", fn: () => giftBun(i) };
    return d;
  }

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
        <p>${NPCS[i].emoji} is thrilled — three sticky buns deep! "The way to the heart is through baked goods," they laugh.</p>
        <p class="payout">+5 🪙 — a new Uptown friendship!</p>
        <button class="big-btn" id="rok">Cheers to community!</button></div>`);
      $("#rok").addEventListener("click", closeModal);
      confetti();
    } else {
      toast(`${NPCS[i].emoji} beams with joy! (${f}/3 toward besties)`);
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
        "🚊 Fun fact: the ION runs on electricity — quiet, smooth, zero exhaust. The whole corridor just glides.",
        "🚊 The platform doors ding the friendliest ding in Waterloo Region. You could set your watch to it.",
        "🚊 Want the coziest way to see Uptown? Ride the ION and watch King Street slide by the window.",
        "🚊 Winter hack: the warmest ION stop is the one right next to the hot chocolate at Seven Shores. Science.",
      ];
      return { ...base, action: { label: "🚊 Ask for transit tips", fn: () => { toast(l[gardenI % l.length]); gardenI++; closeModal(); } } };
    }
    if (i === 4) { // the Silver Lake local
      const l = [
        "🦆 Silver Lake tip: the ducks have a favourite bench. Sit anywhere else and they will absolutely judge you.",
        "🛶 The boardwalk at sunset is the best 200 metres in Waterloo Park. Golden light, gentle ripples, zero rush.",
        "🌊 Legend says if you skip one stone THREE times, the lake grants a very small, very reasonable wish.",
        "🦆 Winter tip: the ducks huddle near the warm outflow pipe and pretend they invented the idea.",
      ];
      return { ...base, action: { label: "🦆 Ask for lake secrets", fn: () => { toast(l[gardenI % l.length]); gardenI++; closeModal(); } } };
    }
    if (i === 5) { // the Grist Mill historian
      const l = [
        "🌾 The millstone grinds the way it did in 1816 — slow, patient, and it makes the best flour in the region. Probably.",
        "🏛️ Abraham Erb founded Waterloo and built this mill first. Everything else — the streets, the shops, the sticky buns — followed.",
        "⚙️ On a windy day the weather vane spins like it's showing off. Bring a coat; the creek breeze is real.",
        "📜 The mill is older than Canada itself — it watched Confederation happen and never once creaked about it.",
      ];
      return { ...base, action: { label: "🌾 Ask for mill history", fn: () => { toast(l[gardenI % l.length]); gardenI++; closeModal(); } } };
    }
    if (i === 9) { // Dr. Sperling — Science Building lawn, Albert St
      const l = [
        "🧪 Citizen science 101: you, your backyard and a question — that's a real study. My 2025 paper was literally kids skating on backyard ice.",
        "🔬 Place-based learning: the best classroom in Uptown is outside — Silver Lake, the Grist Mill, even this lawn under the laurels.",
        "🌍 I've classroomed in Ontario, England and Tanzania — same kids, same curiosity, three continents.",
        "🫖 The kettle's on in my Science Building office, third floor. Bring a question, leave with a hypothesis.",
      ];
      return { ...base, action: { label: "🧪 Ask about her science", fn: () => { toast(l[gardenI % l.length]); gardenI++; closeModal(); } } };
    }
    if (i === 6) { // the paperboy on King Street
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
    }
  }

  /* round 117: Dr. Erin Sperling — drawn from her photo: long dark hair with a
     soft part, warm open smile, rosy cheeks, charcoal coat, lavender floral
     scarf and small stud earrings. */
  const SPERLING = { skin: 1, hairStyle: 2, hairColor: 0, eyes: 0, brows: 0, mouth: 1, blush: true,
    top: "jacket", topColor: 8, bottom: "jeans", bottomColor: 8, shoes: "boots", shoeColor: 10,
    extra: "floralScarf", bg: 0 };

  /* round 118: Stella — teaches art at KCI, drawn to order: long, a-bit-wavy
     brown hair, blue eyes, long dress. */
  const STELLA = { skin: 1, hairStyle: 11, hairColor: 1, eyes: 0, brows: 0, mouth: 0, blush: true,
    top: "dress", topColor: 6, bottom: "none", bottomColor: 8, shoes: "flats", shoeColor: 9,
    extra: "none", eyeColor: "#4a90d9", bg: 0 };

  const NPCS = [
    { x: 465,  emoji: "👋", text: "Hi neighbour! Albert Street is one of the loveliest streets in Uptown — beautiful old homes, and Carnegie Green with its gazebo is perfect for a picnic. Number 85 definitely has the best porch on the street!" },
    { x: 1800, emoji: "🥐", text: "That's Seven Shores — a community-owned cafe at 10 Regina St N! They bake sticky buns in-house every day and source as local as they can. Grab a booth, people-watch King Street, and say hi to the staff!" },
    { x: 2200, emoji: "🎪", text: "This is Waterloo Public Square! Every summer it hosts the Uptown Waterloo Jazz Festival and the Busker Carnival, and in winter it becomes a skating rink." },
    { x: 2780, emoji: "🚊", text: "The ION light rail connects Uptown Waterloo to the rest of the region. Jump aboard and anywhere in Waterloo Region is a ride away!" },
    { x: 3800, emoji: "🦆", text: "Silver Lake! Waterloo Park is called the jewel of the city — there's a boardwalk, an accessible playground, and even a splash pad in summer." },
    { x: 4050, emoji: "🌾", text: "That's the Abraham Erb Grist Mill — Waterloo's first industry! Erb settled here in 1806, and his 1816 mill drew farmers from miles around. This Caroline Street beauty is the 1997 replica." },
    { x: 1200, emoji: "📰", text: "Paper round done! I deliver the Uptown Times up and down King Street every Saturday morning. Headline today: the Public Square jazz nights are back, and Seven Shores' sticky buns sold out in twenty minutes. Shocking!" },
    { x: 800,  emoji: "🎧", text: "Headphones on, practice loop! My band plays the Busker Carnival on the Square — we rehearse down on Albert Street because the gazebo echoes so beautifully. Number 85's porch is our unofficial sound check." },
    { x: 3680, emoji: "🏃", text: "Morning lap of Silver Lake and done! The boardwalk loop is the best 2K in Waterloo — herons at dawn, geese with strong opinions, and a Four All scoop for the cool-down. Never skip the cool-down scoop." },
    { x: 380, emoji: "🧪", name: "Dr. Sperling", state: SPERLING, text: "Hi! I'm Dr. Erin Sperling — Faculty of Education at Laurier. I study how young people learn science: citizen science, nature-based and place-based learning, sustainability. My favourite field site? Your backyard — every backyard is a laboratory! My office is on the third floor of the Science Building; the kettle is always on. 🫖" },
  ];

  /* round 69: daily routines — every local patrols their patch of Uptown.
     They freeze when you're near, so a hello is never missed. */
  const NPC_ROUTINES = [
    { min: 430, max: 500, speed: 22 },   // 👋 the Albert St neighbour strolls the block (round 116: east of the new Laurier campus)
    { min: 1760, max: 1840, speed: 18 }, // 🥐 the King St foodie wanders past Seven Shores (round 113)
    { min: 2160, max: 2240, speed: 20 }, // 🎪 square walker
    { min: 2740, max: 2820, speed: 17 }, // 🚊 ION platform pacing
    { min: 3760, max: 3840, speed: 19 }, // 🦆 lake loop walker
    { min: 4010, max: 4090, speed: 16 }, // 🌾 mill historic-society regular
    { min: 1160, max: 1240, speed: 30 }, // 📰 the paper route — fastest wheels in Uptown
    { min: 770,  max: 860,  speed: 15 }, // 🎧 the band's practice loop down Albert St
    { min: 3640, max: 3730, speed: 34 }, // 🏃 the Silver Lake morning jogger
    { min: 345, max: 415, speed: 14 },   // 🧪 Dr. Sperling strolls the Science Building lawn (round 117)
  ];
  const npcWalk = NPCS.map((n, i) => ({ x: n.x, dir: i % 2 ? -1 : 1, ...NPC_ROUTINES[i] }));
  function npcRoutine(dt) {
    const els = document.querySelectorAll("#world-svg .npc");
    if (!els.length) return;
    const s = SCALE * 0.92;
    els.forEach((el) => {
      const i = +el.getAttribute("data-i");
      if (!NPC_ROUTINES[i]) return;
      const w = npcWalk[i];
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
    { key: "finds", icon: "🕵️", n: "Street Detective", d: "Uncover all eight street secrets." },
    { key: "uptownLocal", icon: "🏡", n: "Uptown Local", d: "Collect the special moments hiding around town." },
    { key: "dogtricks", icon: "🐶", n: "Good Doggo", d: "Teach the pup its first four tricks." },
    { key: "fashionDog", icon: "🎀", n: "Fashion Dogo", d: "A trick-starred pup in a red bandana — maximum dapper." },
    { key: "friend", icon: "🥮", n: "Uptown Besties", d: "Gift any local three sticky buns." },
    { key: "quests", icon: "🎖️", n: "Quest Champion", d: "Complete all three Uptown quests." },
    { key: "collection", icon: "👒", n: "Uptown Collection", d: "Own the full Willis Way Wears collection." },
    { key: "holidayHero", icon: "🎄", n: "Holiday Hero", d: "Wrap gifts at the Winter Market and light the tree at number 85." },
    { key: "momentMaster", icon: "📸", n: "Moment Collector", d: "Discover 20 of Uptown's hidden street moments." },
    { key: "passport", icon: "🛂", n: "Uptown Passport", d: "Collect a stamp at every spot in Uptown Waterloo." },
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
      <p class="mini-sub">The <b>Science Building — 75 University Ave W</b>, watching over the west end of Albert St. Laurier began in 1911 as the Evangelical Lutheran Seminary of Canada → <b>Waterloo College</b> (1924) → Waterloo Lutheran University (1960) → <b>Wilfrid Laurier University</b> (1973). The Science Building opened in <b>January 1995</b> and heads the Faculty of Science.</p>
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
        <p class="mini-sub">The atrium is a big open space — rows of tables between trees and pillars wrapped in Laurier banners, room for around 200 people, and it tends to be loud in the best way.</p>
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
  ];
  function playRiff(r, type = "triangle") {
    r.forEach((f, i) => { if (f) beep(f, 0.11, type, 0.05, i * 0.13); });
  }

  function openRebel() {
    showModal(`<div class="result"><div class="big-emoji">💿👗</div>
      <h2>Rebel Rebel Vinyl &amp; Vintage</h2>
      <p class="mini-sub"><b>78 King St N, Uptown Waterloo</b> — the record store and vintage shop: crates of <b>vinyl</b>, CDs and DVDs, plus <b>vintage fashion</b> on the racks. A <b>Record Store Day Canada</b> pledge store, rated <b>4.9★</b> by the people who dig. Hours: <b>Mon–Tue 12–6 · Wed–Sat 12–7 · Sun 12–5</b>.</p>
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
        <p class="mini-sub">Wide bins, a cool vibe, and a selection that runs from jazz 45s to Portland punk classics. The staff are the kind who pull a record down mid-bin just because you asked. New arrivals land every week — and the Halloween shelf is sacred: <b>Vince Guaraldi's "It's the Great Pumpkin, Charlie Brown"</b>, every year.</p>
        <p class="tiny">Vinyl + vintage + CDs &amp; DVDs under one roof at 78 King St N — a Record Store Day Canada pledge store, and one of the highest-rated record shops in the region. 🐦‍</p>
        <button class="big-btn" id="rok">Back</button></div>`);
      $("#rok").addEventListener("click", () => { closeModal(); openRebel(); });
    });
    $("#rok").addEventListener("click", closeModal);
  }

  function rebelSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const wall = night ? "#191527" : "#241f33";
    return `
    <rect width="780" height="470" fill="${wall}"/>
    <rect y="470" width="780" height="170" fill="${night ? "#33241a" : "#4a3624"}"/>
    <path d="M0 520 h780 M0 570 h780 M120 470 v170 M260 470 v170 M400 470 v170 M540 470 v170 M680 470 v170" stroke="rgba(0,0,0,.22)" stroke-width="2.5"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.18)"/>
    <text x="390" y="46" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="24" fill="#ffd166">💿 REBEL REBEL</text>
    <text x="390" y="66" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#ff6fa5">VINYL · VINTAGE · 78 KING ST N · UPTOWN WATERLOO</text>
    <!-- posters -->
    ${[[120, 120, "#ef476f", "🎷"], [250, 108, "#4cc9f0", "🎸"], [520, 112, "#06d6a0", "📻"], [650, 124, "#9a68e0", "👗"]].map(([px, py, c, e]) => `<g><rect x="${px - 26}" y="${py - 26}" width="52" height="52" rx="4" fill="${c}" opacity=".85" stroke="#fff" stroke-width="2"/><text x="${px}" y="${py + 8}" text-anchor="middle" font-size="20">${e}</text></g>`).join("")}
    <!-- the listening station: counter, turntable, speakers -->
    <g>
      <rect x="40" y="380" width="190" height="14" rx="5" fill="#7a5c3e"/>
      <rect x="48" y="394" width="174" height="116" rx="6" fill="#5d452c" stroke="#4a3624" stroke-width="3"/>
      <rect x="70" y="352" width="86" height="28" rx="6" fill="#2b2d42"/>
      <circle cx="113" cy="366" r="12" fill="#101018" stroke="#ffd166" stroke-width="2"/>
      <circle cx="113" cy="366" r="3" fill="#ff6fa5"/>
      <path d="M150 356 l14 8" stroke="#d8d8e2" stroke-width="3" stroke-linecap="round"/>
      <rect x="170" y="340" width="44" height="40" rx="5" fill="#2b2d42" stroke="#46586a" stroke-width="2"/>
      <circle cx="192" cy="360" r="10" fill="#101018" stroke="#8a8a99" stroke-width="2"/>
      <text x="135" y="440" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#ffd166">LISTENING STATION</text>
      <text x="135" y="452" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">heads down · no talking · just the groove</text>
    </g>
    <!-- the crates -->
    ${[[260, "JAZZ"], [360, "ROCK & PUNK"], [460, "SOUL & FOLK"]].map(([cx, tag]) => `
    <g>
      <rect x="${cx - 42}" y="392" width="84" height="118" rx="6" fill="#7a5c3e" stroke="#5d4433" stroke-width="3"/>
      <rect x="${cx - 36}" y="402" width="72" height="64" rx="3" fill="#3a2c1e"/>
      ${Array.from({ length: 8 }, (_, i) => `<rect x="${cx - 33 + i * 9}" y="408" width="6" height="52" fill="${["#ef476f", "#4cc9f0", "#ffd166", "#06d6a0", "#9a68e0", "#f78c6b", "#5d7fe0", "#63c9b4"][i]}"/>`).join("")}
      <rect x="${cx - 36}" y="474" width="72" height="16" rx="3" fill="#2b2d42"/>
      <text x="${cx}" y="486" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#ffd166">${tag}</text>
    </g>`).join("")}
    <!-- vintage rack -->
    <g>
      <path d="M560 380 h150" stroke="#8a8a99" stroke-width="4" stroke-linecap="round"/>
      <path d="M566 380 v130 M704 380 v130" stroke="#5a6273" stroke-width="5"/>
      ${[[585, "#ef476f"], [620, "#4361ee"], [655, "#06d6a0"], [690, "#9a68e0"]].map(([hx, c]) => `<g><path d="M${hx} 380 q0 -8 6 -8" stroke="#8a8a99" stroke-width="2.5" fill="none"/><path d="M${hx - 12} 396 L${hx} 384 L${hx + 12} 396 L${hx + 8} 470 L${hx - 8} 470 Z" fill="${c}" opacity=".9"/></g>`).join("")}
      <text x="635" y="500" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#ff6fa5">VINTAGE RACK</text>
    </g>
    <!-- new arrivals board -->
    <g>
      <rect x="560" y="150" width="150" height="90" rx="6" fill="#101018" stroke="#ffd166" stroke-width="2.5"/>
      <text x="635" y="170" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#ffd166">NEW ARRIVALS</text>
      <text x="635" y="186" text-anchor="middle" font-family="Arial" font-size="7" fill="#f2ead6">Guaraldi · punk classics · jazz 45s</text>
      <text x="635" y="198" text-anchor="middle" font-family="Arial" font-size="7" fill="#f2ead6">used bins · CDs · DVDs</text>
      <text x="635" y="212" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#ff6fa5">RSD Canada pledge store ★4.9</text>
      <text x="635" y="228" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#9fc3cd">open Tue now — 12–6</text>
    </g>
    <text x="84" y="300" font-size="14">🚪</text>`;
  }

  function rebelHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St N"),
      { x: 150, emoji: "🎧", label: "Drop the needle at the listening station", fn: () => {
          toast("🎧 The turntable spins and the room fills with wax — heads down, no talking, just the groove.");
          playRiff([392, 494, 587, 494, 659, 587, 494, 392]);
          heartBurst(inside.px, IFEET - 130);
        } },
      { x: 320, emoji: "📦", label: "Dig in the crates", fn: () => {
          const r = REBEL_RECORDS[Math.floor(Math.random() * REBEL_RECORDS.length)];
          if (!st.done.rebelDig) { st.done.rebelDig = true; GameAPI.save(); addCoins(2); }
          toast(`📦 You pull a gem from the crate: <b>${r.a} — ${r.t}</b> (${r.g}). The staff nod: good ear.`);
          playRiff(r.r);
        } },
      { x: 480, emoji: "🆕", label: "Read the new-arrivals board", fn: () => {
          if (!st.done.rebelArr) { st.done.rebelArr = true; GameAPI.save(); addCoins(1); }
          toast("🆕 New arrivals this week: Guaraldi for the Halloween crowd, Portland punk classics, jazz 45s, used records the bins don't list — plus CDs and DVDs. +1 🪙");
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

  function secondcupSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const wall = night ? "#2a211b" : "#f5ead6";
    const floor = night ? "#3a2a1e" : "#8a5a3c";
    const ink = night ? "#f2e8d5" : "#3a2a20";
    const rows = [
      ["Vanilla Bean Latte — Madagascar vanilla", "$6.55"],
      ["Caramel Corretto", "$6.55"],
      ["Cappuccino · Caffe Latte · Flat White", "$5.75"],
      ["London Fog · Matcha Tea Latte", "$5.95"],
      ["Flash Cold Brew — brewed over ice", "$5.35"],
      ["FroCho® · Frappés", "$6.95"],
      ["Brewed Coffee — Fairly Traded", "$3.25"],
    ];
    return `
    <rect width="780" height="470" fill="${wall}"/>
    <rect y="470" width="780" height="170" fill="${floor}"/>
    <path d="M0 520 h780 M0 570 h780 M120 470 v170 M260 470 v170 M400 470 v170 M540 470 v170 M680 470 v170" stroke="rgba(0,0,0,.18)" stroke-width="2.5"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.16)"/>
    <text x="390" y="40" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="22" fill="${ink}">☕ SECOND CUP CAFÉ</text>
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
      <p class="tiny"><b>THE SHELF:</b> a short selection of grooming goods Frank uses behind the chairs and trusts enough to put on the shelf — <b>Captain Fawcett</b> pomades &amp; tonics (in store only: “Not available online”), In Store Oil Can Grooming's “A Road Less Travelled” coming soon, and the <b>Mercantile</b> — hand-curated pre-loved garments and accessories, from jackets to knives: “Items in it for the long haul. Stocked in store only. No carts, no online shop. If you see something you like, please come in.”</p>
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
      <button class="big-btn" id="wpl-card">${st.done.wplCard ? `🎒 Your borrowing bag (${bagN})` : "🪪 Get your FREE library card"}</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="wpl-sale">🏷️ Book sale table — 1 🪙 a book</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="wpl-in">🚪 Step inside the library</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="wpl-hours">🕘 Hours, phone &amp; fine print</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just window-shopping</button></div>`);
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
    <rect x="46" y="150" width="76" height="410" rx="5" fill="${woodDk}"/>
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
      <text x="310" y="394" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#ffd166">48 SIGNATURE CAESARS</text>
      <text x="310" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">THE SIGNATURE WALL</text>
      <text x="310" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">Korean Beef · Feeling Dill · Scorpion · Lucky Irish · Smashville…</text>
    </g>
    <!-- The Big One -->
    <g>
      <path d="M378 470 h60 l-6 -70 h-48 Z" fill="#fdf6ec" stroke="#c9a227" stroke-width="3"/>
      <path d="M438 410 q18 4 16 22 q-2 16 -20 18" fill="none" stroke="#c9a227" stroke-width="4"/>
      <path d="M384 400 q-8 -14 4 -18 M396 396 q-6 -16 6 -18 M410 396 q6 -16 -4 -20 M422 400 q10 -12 0 -18" stroke="#d52b1e" stroke-width="3" fill="none"/>
      <circle cx="392" cy="386" r="4" fill="#f08a7a"/><circle cx="408" cy="382" r="4" fill="#f6c453"/><circle cx="420" cy="388" r="4" fill="#b8834a"/>
      <path d="M408 368 l0 -14 M402 358 l12 6 M414 358 l-12 6" stroke="#ffd166" stroke-width="1.6"/>
      <text x="408" y="344" text-anchor="middle" font-size="9">✨</text>
      <rect x="376" y="480" width="64" height="18" rx="3" fill="#2b1d1a" stroke="#ffd166" stroke-width="1.4"/>
      <text x="408" y="492" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.6" fill="#ffd166">$120 · 45 MIN</text>
      <text x="408" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">THE BIG ONE</text>
      <text x="408" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">souvenir mug · sparkler lit · Thunderstruck blasting</text>
    </g>
    <!-- kitchen pass: dill fries & wings -->
    <g>
      <rect x="462" y="430" width="72" height="50" rx="4" fill="${wood}" stroke="${woodDk}" stroke-width="3"/>
      <g><rect x="470" y="404" width="26" height="26" rx="3" fill="#d52b1e"/><path d="M474 404 v-12 M480 404 v-16 M486 404 v-13 M492 404 v-15" stroke="#f6c453" stroke-width="3"/><path d="M474 396 l26 0" stroke="#06d6a0" stroke-width="2" stroke-dasharray="3 2"/></g>
      <circle cx="512" cy="416" r="9" fill="#fdf6ec" stroke="#c9a227" stroke-width="1.6"/><circle cx="512" cy="416" r="4" fill="#f6c453"/>
      <rect x="466" y="368" width="64" height="22" rx="3" fill="#2b1d1a" stroke="#e8a13c" stroke-width="1.4"/>
      <text x="498" y="377" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#ffd166">WING WEDNESDAY</text>
      <text x="498" y="386" text-anchor="middle" font-family="Arial" font-size="5" fill="#f2ead6">1 lb wings · dill fries · free glassware</text>
      <text x="498" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">THE KITCHEN PASS</text>
      <text x="498" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">famous dill fries · mozzarella ravioli · cheese balls</text>
    </g>
    <!-- happy hour board -->
    <g>
      <rect x="546" y="140" width="66" height="150" rx="4" fill="#2b3a2e" stroke="${woodDk}" stroke-width="3"/>
      <text x="579" y="160" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7.5" fill="#ffd166">HAPPY HOUR</text>
      <text x="579" y="172" text-anchor="middle" font-family="Arial" font-size="5.6" fill="#f2ead6">EVERY DAY · TWICE</text>
      <text x="579" y="186" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#fff">4:30–6:30 PM</text>
      <text x="579" y="196" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#fff">&amp; 8 PM–CLOSE</text>
      <text x="579" y="212" text-anchor="middle" font-family="Arial" font-size="5.6" fill="#ffd166">$5 CAESARS · $5 SHOTS</text>
      <text x="579" y="222" text-anchor="middle" font-family="Arial" font-size="5.6" fill="#ffd166">$6 PINTS · $8 MARGS</text>
      <text x="579" y="232" text-anchor="middle" font-family="Arial" font-size="5.6" fill="#ffd166">½ OFF APPS</text>
      <text x="579" y="248" text-anchor="middle" font-family="Arial" font-size="5.2" fill="#c8e6c9">double Caesar $5 — insane</text>
      <text x="579" y="262" text-anchor="middle" font-size="9">🍹</text>
      <text x="579" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">HAPPY HOUR BOARD</text>
      <text x="579" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">every single day, twice a day — it's called happy hour for a reason</text>
    </g>
    <!-- events board -->
    <g>
      <rect x="636" y="320" width="66" height="120" rx="4" fill="#1a1a2e" stroke="#4cc9f0" stroke-width="2"/>
      <text x="669" y="338" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.4" fill="#4cc9f0">🧠 TRIVIA WED 7PM</text>
      <text x="669" y="348" text-anchor="middle" font-family="Arial" font-size="5" fill="#f2ead6">secret menu · gift cards</text>
      <text x="669" y="362" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.4" fill="#4cc9f0">🏒 LEAFS NIGHTS</text>
      <text x="669" y="372" text-anchor="middle" font-family="Arial" font-size="5" fill="#f2ead6">jersey = free VIP shot</text>
      <text x="669" y="386" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.4" fill="#4cc9f0">🎧 DJ &amp; LIVE MUSIC</text>
      <text x="669" y="396" text-anchor="middle" font-family="Arial" font-size="5" fill="#f2ead6">9PM–12AM weekends</text>
      <text x="669" y="410" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#ff9ecf">🎄 UPSTAIRS IN DECEMBER</text>
      <text x="669" y="420" text-anchor="middle" font-family="Arial" font-size="5" fill="#f2ead6">holiday lounge · reserve early</text>
      <text x="669" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">THE EVENTS BOARD</text>
      <text x="669" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">trivia, Leafs nights, DJ sets — and the December upstairs lounge</text>
    </g>
    <!-- retail shelf: elixirs & rimmers -->
    <g>
      <rect x="706" y="330" width="60" height="8" fill="${wood}" stroke="${woodDk}" stroke-width="1.6"/>
      <rect x="706" y="386" width="60" height="8" fill="${wood}" stroke="${woodDk}" stroke-width="1.6"/>
      ${["#d52b1e", "#06d6a0", "#ffd166"].map((c, i) => `<g><rect x="${712 + i * 17}" y="352" width="12" height="34" rx="3" fill="${c}" opacity=".9" stroke="rgba(0,0,0,.25)"/><rect x="${715 + i * 17}" y="346" width="6" height="8" rx="2" fill="#2b2d42"/></g>`).join("")}
      ${["#7a1f2b", "#2f3e46", "#588157"].map((c, i) => `<rect x="${712 + i * 17}" y="404" width="13" height="10" rx="2" fill="${c}" stroke="rgba(255,255,255,.3)"/>`).join("")}
      <rect x="710" y="424" width="52" height="16" rx="3" fill="#ffd166"/>
      <text x="736" y="435" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#5d4433">ELIXIRS · RIMMERS</text>
      <text x="736" y="316" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="${lbl}">TAKE 1858 HOME</text>
      <text x="736" y="548" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${lbl}">THE RETAIL SHELF</text>
      <text x="736" y="562" text-anchor="middle" font-family="Arial" font-size="6.2" fill="${sub}">elixirs, rimmer trays, hoodies — build Caesars at home</text>
    </g>`;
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
      } else {
        toast("🔔 BRRRONG! The asymmetric Bell hums — head, body and legs all finding their balance again. The square answers.");
      }
      beep(196, 0.25, "sine"); beep(294, 0.2, "sine", 0.05, 0.3); beep(392, 0.18, "sine", 0.1, 0.25);
      heartBurst(2430, 430);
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
      heartBurst(2620, 470);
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
      heartBurst(4545, 470);
    });
    $("#rok").addEventListener("click", closeModal);
  }

  /* ---------------- Morty's Pub — 272 King St N (round 99) ---------------- */
  function openMortys() {
    showModal(`<div class="result"><div class="big-emoji">🍗🍺</div>
      <h2>Morty's Pub — 272 King St N</h2>
      <p class="mini-sub">Serving Waterloo's best wings and community <b>since 1981</b> — Morty Taylor opened the doors on the corner of King Street & University Avenue with 76 seats, and it became the comfortable local hangout it always is. On July 27, 2000 the pub moved to 272 King St N — movers weren't in the budget, so the day before, family, friends, staff and loyal customers grabbed tables and chairs and <b>walked them ~300 steps up the street</b>. Three decades on: still independent, still family-owned, still tens of millions of wings deep. 4.2★ from 2,400+ neighbours, sports on the TVs and a patio out back. Step inside and you'll find the real room: a winding, cramped layout, vintage beer signs and sports jerseys on the walls, posters beside the televisions, and secluded booths where the regulars have been eating wings since the tables walked up the street in 2000.</p>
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
      <button class="big-btn" id="morty-eat">😋 Dig in</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="morty-back">← Change the order</button></div>`);
    $("#morty-eat").addEventListener("click", mortyEat);
    $("#morty-back").addEventListener("click", mortyOrderSauces);
  }
  function mortyEat() {
    const stt = GameAPI.state;
    const { size, sauce } = mortyOrder;
    const first = !stt.done.mortyFeast;
    if (first) { stt.done.mortyFeast = true; GameAPI.save(); addCoins(5); sfx.trophy(); }
    heartBurst(inside.px, IFEET - 120);
    showModal(`<div class="result"><div class="big-emoji">🍗😋</div>
      <h2>Six to a pound</h2>
      <p>You tackle the ${size.n.toLowerCase()} order — ${size.pcs} big wings drenched in ${sauce}, napkins at the ready, sauce on the knuckles. ${sauce === "Suicide" ? "Your face files a formal complaint; the wings do not care." : "The booth absorbs the evidence without comment."}</p>
      ${first ? `<p class="payout">+5 🪙 — your first feast at Morty's is on the house.</p>` : ""}
      <button class="big-btn" id="morty-done">🛋️ Back to the booth</button></div>`);
    $("#morty-done").addEventListener("click", () => { toast("🍗 You pat your stomach. The TVs are still buzzing. Perfect."); closeModal(); });
  }

  function mortysSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const wall = night ? "#4a2323" : "#6e3434";
    const wains = night ? "#331818" : "#4f2424";
    const wood = night ? "#3d2c1e" : "#6b4f33";
    const woodDk = night ? "#2e2116" : "#4f3a26";
    return `
    <rect width="780" height="470" fill="${wall}"/>
    <rect y="380" width="780" height="90" fill="${wains}"/>
    <rect y="470" width="780" height="170" fill="${night ? "#2c211a" : "#4a3a2c"}"/>
    <path d="M0 520 h780 M0 570 h780 M130 470 v170 M270 470 v170 M410 470 v170 M550 470 v170 M690 470 v170" stroke="rgba(0,0,0,.22)" stroke-width="2.5"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.18)"/>
    <text x="390" y="46" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="23" fill="#ffd166">🍗 MORTY'S PUB</text>
    <text x="390" y="70" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#e8c9a0">272 KING ST N · WATERLOO · SERVING WATERLOO'S BEST WINGS SINCE 1981</text>
    <!-- door back onto King St N -->
    <rect x="46" y="150" width="76" height="410" rx="5" fill="${woodDk}"/>
    <rect x="53" y="158" width="62" height="236" rx="3" fill="#cfe8f7"/>
    <path d="M84 158 V394" stroke="${woodDk}" stroke-width="3"/>
    ${ifWeatherBits(55, 162, 58, 228)}
    <rect x="53" y="400" width="62" height="154" rx="3" fill="${wood}"/>
    <rect x="60" y="330" width="7" height="42" rx="3.5" fill="#ffd166"/>
    <text x="84" y="138" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="${woodDk}">KING ST N</text>
    <!-- wing kitchen pass: fryer + sauce toss -->
    <g>
      <rect x="130" y="380" width="140" height="120" rx="6" fill="${wood}" stroke="${woodDk}" stroke-width="3"/>
      <rect x="140" y="392" width="56" height="36" rx="4" fill="#2b2d31"/>
      <path d="M146 400 q8 -8 16 0 q8 8 16 0 q8 -8 16 0" stroke="#ffd166" stroke-width="2" fill="none" opacity=".85"/>
      <rect x="146" y="430" width="44" height="8" rx="3" fill="#8b9099"/>
      <g transform="translate(232 408)"><ellipse rx="22" ry="9" fill="#8b9099" stroke="#5a6273" stroke-width="2"/><path d="M-14 -2 q14 -10 28 0" fill="#e5533d" opacity=".85"/><circle cx="-8" cy="-4" r="4" fill="#c98d5a"/><circle cx="2" cy="-6" r="4" fill="#b3763f"/><circle cx="10" cy="-3" r="4" fill="#c98d5a"/><text x="0" y="22" text-anchor="middle" font-family="Arial" font-size="5.6" fill="#ffd9a0">WING TOSS</text></g>
      <text x="200" y="456" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="#ffd166">FAMOUS WINGS · FROM $15.99</text>
      <text x="200" y="470" text-anchor="middle" font-family="Arial" font-size="6" fill="#e8c9a0">breaded or unbreaded · six to a pound</text>
      <text x="200" y="486" text-anchor="middle" font-family="Arial" font-size="6" fill="#9fd6b0">🔥 wing special Mon &amp; Thu, from noon</text>
    </g>
    <!-- the 12-sauce wall — the real twelve, three rows of four -->
    <g>
      <rect x="284" y="282" width="144" height="150" rx="6" fill="${woodDk}" stroke="${wood}" stroke-width="2.5"/>
      <text x="356" y="296" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#ffd166">THE 12 SAUCES</text>
      ${[[305, 304, "#e5533d", "MILD"], [332, 304, "#c1442e", "MEDIUM"], [359, 304, "#8f2836", "HOT"], [386, 304, "#6e1220", "SUICIDE"], [305, 336, "#7a4a34", "BBQ"], [332, 336, "#d9a23b", "HONEY GARLIC"], [359, 336, "#e0b84e", "HONEY MUSTARD"], [386, 336, "#e5793d", "SWEET THAI CHILI"], [305, 368, "#a5552e", "CHIPOTLE"], [332, 368, "#e8a33d", "BUTTER HOT"], [359, 368, "#8b8f94", "SALT &amp; PEPPER"], [386, 368, "#96562e", "CAJUN WET"]].map(([sx, sy, c, label]) => `<g><rect x="${sx}" y="${sy}" width="20" height="20" rx="3" fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width="1.5"/><rect x="${sx + 6}" y="${sy - 5}" width="8" height="6" rx="2" fill="#2b2d31"/><text x="${sx + 10}" y="${sy + 25}" text-anchor="middle" font-family="Arial" font-size="4" fill="#e8c9a0">${label}</text></g>`).join("")}
      <text x="356" y="408" text-anchor="middle" font-family="Arial" font-size="6" fill="#9fd6b0">split any pound across flavours — no judgement</text>
      <text x="356" y="422" text-anchor="middle" font-family="Arial" font-size="6" fill="#e8c9a0">dippings: ranch · blue cheese · dill</text>
    </g>
    <!-- round 134: the real decor — vintage beer signs, sports jerseys, posters by the TVs -->
    <g>
      <rect x="140" y="104" width="60" height="42" rx="4" fill="#1d2433" stroke="#c9a227" stroke-width="2"/>
      <text x="170" y="122" text-anchor="middle" font-size="12">🍺</text>
      <text x="170" y="138" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#ffd166">DRAFT</text>
      <rect x="212" y="104" width="60" height="42" rx="4" fill="#1d2433" stroke="#c9a227" stroke-width="2"/>
      <text x="242" y="122" text-anchor="middle" font-size="12">🍻</text>
      <text x="242" y="138" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.4" fill="#ffd166">COLD &amp; LOCAL</text>
      <g><rect x="150" y="164" width="42" height="50" rx="3" fill="#2b3a4a" stroke="${wood}" stroke-width="2"/><path d="M158 172 h26 l8 10 v6 h-6 v22 h-30 v-22 h-6 v-6 Z" fill="#e5533d" opacity=".9"/><text x="171" y="200" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#fff">7</text></g>
      <g><rect x="204" y="164" width="42" height="50" rx="3" fill="#3a2b4a" stroke="${wood}" stroke-width="2"/><path d="M212 172 h26 l8 10 v6 h-6 v22 h-30 v-22 h-6 v-6 Z" fill="#4361ee" opacity=".9"/><text x="225" y="200" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#fff">99</text></g>
      <rect x="292" y="104" width="128" height="52" rx="4" fill="#f2ead6" stroke="${woodDk}" stroke-width="3"/>
      <text x="356" y="124" text-anchor="middle" font-size="14">🍗</text>
      <text x="356" y="140" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="#6e3434">WINGS SINCE 1981</text>
      <text x="356" y="150" text-anchor="middle" font-family="Arial" font-size="5.4" fill="#8a5a44">six to a pound · twelve sauces</text>
    </g>
    <!-- bar + sports TVs -->
    <g>
      <rect x="440" y="390" width="130" height="110" rx="6" fill="${wood}" stroke="${woodDk}" stroke-width="3"/>
      <rect x="448" y="180" width="52" height="34" rx="3" fill="#14161c" stroke="#2b2d31" stroke-width="3"/>
      <rect x="452" y="184" width="44" height="26" rx="2" fill="#2e6df6" opacity="${night ? ".9" : ".7"}"/>
      <text x="474" y="200" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#fff">⚽ GAME</text>
      <rect x="510" y="180" width="52" height="34" rx="3" fill="#14161c" stroke="#2b2d31" stroke-width="3"/>
      <rect x="514" y="184" width="44" height="26" rx="2" fill="#22a04a" opacity="${night ? ".9" : ".7"}"/>
      <text x="536" y="200" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#fff">🏒 GAME</text>
      ${[[460, "#ffd166"], [480, "#e5533d"], [500, "#4361ee"], [520, "#06d6a0"], [540, "#9a68e0"]].map(([tx, c]) => `<g><rect x="${tx - 2}" y="330" width="5" height="22" rx="2.5" fill="#c9a227"/><circle cx="${tx}" cy="328" r="4" fill="${c}"/></g>`).join("")}
      <text x="505" y="368" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="#ffd166">SPORTS ON THE TVs</text>
      <text x="505" y="424" text-anchor="middle" font-family="Arial" font-size="6" fill="#e8c9a0">taps &amp; cans to go with food · 19+</text>
      <text x="505" y="438" text-anchor="middle" font-family="Arial" font-size="6" fill="#e8c9a0">beer singles from $3.99</text>
    </g>
    <!-- family tables: chilli, panzerotti, specials board -->
    <g>
      <rect x="590" y="430" width="70" height="44" rx="8" fill="#5d4433"/>
      <rect x="586" y="466" width="78" height="16" rx="8" fill="#6e523d"/>
      <rect x="598" y="482" width="9" height="20" fill="${woodDk}"/><rect x="643" y="482" width="9" height="20" fill="${woodDk}"/>
      <g transform="translate(625 424)"><ellipse rx="16" ry="6" fill="#f2ead6" stroke="#d9c4a4" stroke-width="2"/><path d="M-8 -2 q8 -6 16 0" fill="#b3271e" opacity=".8"/><text x="0" y="16" text-anchor="middle" font-family="Arial" font-size="5" fill="#e8c9a0">Mom's chilli</text></g>
      <text x="625" y="520" text-anchor="middle" font-family="Arial" font-size="6" fill="#e8c9a0">panzerotti $12.99 · spinach dip $16.99</text>
    </g>
    <!-- round 134: the booth — where you sit, order and eat the famous wings -->
    <g>
      <rect x="292" y="436" width="128" height="34" rx="8" fill="#7a2f2f" stroke="${woodDk}" stroke-width="3"/>
      <path d="M300 444 h112 M300 456 h112" stroke="rgba(0,0,0,.18)" stroke-width="2"/>
      <rect x="292" y="470" width="128" height="24" rx="7" fill="#8f3a3a" stroke="${woodDk}" stroke-width="2.5"/>
      <rect x="296" y="494" width="120" height="12" rx="4" fill="${woodDk}"/>
      <rect x="304" y="506" width="104" height="14" rx="4" fill="#5d4433" stroke="${woodDk}" stroke-width="2"/>
      <rect x="348" y="520" width="16" height="26" fill="${woodDk}"/>
      <ellipse cx="356" cy="548" rx="26" ry="6" fill="rgba(0,0,0,.18)"/>
      <text x="356" y="562" text-anchor="middle" font-family="Arial" font-size="6" fill="#e8c9a0">the booth · order, sit &amp; eat</text>
      ${st.done.mortyFeast ? `<g><ellipse cx="356" cy="506" rx="22" ry="7" fill="#f2ead6" stroke="#d9c4a4" stroke-width="2"/><path d="M344 502 q6 -6 12 0 q6 -6 12 0" fill="#e5533d" opacity=".9"/><circle cx="350" cy="504" r="4" fill="#b3763f"/><circle cx="362" cy="504" r="4" fill="#c98d5a"/><text x="356" y="492" text-anchor="middle" font-family="Arial" font-size="5.4" fill="#ffd166">six to a pound · your sauce</text></g>` : `<text x="356" y="492" text-anchor="middle" font-family="Arial" font-size="5.4" fill="#e8c9a0" opacity=".85">empty basket — your order awaits</text>`}
    </g>
    <!-- eat-in specials chalkboard -->
    <g>
      <rect x="648" y="150" width="104" height="170" rx="6" fill="#2b3a2e" stroke="${wood}" stroke-width="5"/>
      <text x="700" y="174" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#f2ead6">EAT-IN SPECIALS</text>
      <path d="M658 182 h84" stroke="#f2ead6" stroke-width="1.4" opacity=".6"/>
      <text x="700" y="200" text-anchor="middle" font-family="Arial" font-size="6.6" fill="#ffd166">MON &amp; THU — WINGS 🔥</text>
      <text x="700" y="214" text-anchor="middle" font-family="Arial" font-size="6.6" fill="#f2ead6">TUE — NACHOS</text>
      <text x="700" y="228" text-anchor="middle" font-family="Arial" font-size="6.6" fill="#f2ead6">WED — FOOT-LONG DOG</text>
      <text x="700" y="242" text-anchor="middle" font-family="Arial" font-size="6.6" fill="#f2ead6">SUN — BURGERS</text>
      <path d="M658 252 h84" stroke="#f2ead6" stroke-width="1" opacity=".4"/>
      <text x="700" y="266" text-anchor="middle" font-family="Arial" font-size="6" fill="#9fd6b0">specials start at noon</text>
      <text x="700" y="282" text-anchor="middle" font-family="Arial" font-size="6" fill="#9fd6b0">Good Friday: fish &amp; chips 🐟</text>
      <text x="700" y="302" text-anchor="middle" font-size="11">🍗</text>
    </g>
    <!-- patio window -->
    <g>
      <rect x="652" y="350" width="92" height="120" rx="6" fill="#f2ead6" stroke="#d9cbb0" stroke-width="3"/>
      <rect x="660" y="358" width="76" height="104" rx="3" fill="${night ? "#26324a" : "#cfe8f7"}"/>
      <circle cx="686" cy="382" r="9" fill="${night ? "#f2ead6" : "#ffd166"}" opacity=".9"/>
      <path d="M660 434 q24 -12 76 -6 v34 h-76 Z" fill="#5f9e54"/>
      <rect x="678" y="422" width="26" height="14" rx="3" fill="#8a5a44"/>
      <path d="M698 358 v104 M660 404 h76" stroke="#f2ead6" stroke-width="3"/>
      ${ifWeatherBits(662, 362, 72, 90)}
      <text x="698" y="486" text-anchor="middle" font-family="Arial" font-size="6.2" fill="#e8c9a0">the patio · open late, 7 days</text>
    </g>`;
  }

  function mortysHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St N"),
      { x: 170, emoji: "🍗", label: "Watch the wings get tossed", fn: () => {
          if (!st.done.mortyWings) { st.done.mortyWings = true; GameAPI.save(); addCoins(1); }
          toast("🍗 The famous wings — big, juicy, seasoned perfectly, drenched in just the right sauce. Breaded or unbreaded, from $15.99, six to a pound. You get Honey Garlic. +1 🪙");
          beep(392, 0.07, "triangle"); beep(494, 0.09, "triangle", 0.05, 0.08);
        } },
      { x: 290, emoji: "🌶️", label: "Read the 12-sauce wall", fn: () => {
          if (!st.done.mortySauces) { st.done.mortySauces = true; GameAPI.save(); addCoins(1); }
          toast("🌶️ The real twelve: Mild, Medium, Hot, Suicide, BBQ, Honey Garlic, Honey Mustard, Sweet Thai Chili, Chipotle, Butter Hot, Salt & Pepper Dry, Cajun Wet — and the kitchen lets you split a pound unevenly. +1 🪙");
        } },
      { x: 356, emoji: "🛋️", label: "Slide into the booth", fn: () => {
          if (!st.done.mortyBooth) {
            st.done.mortyBooth = true; st.pose = "sit"; GameAPI.save();
            addCoins(2); sfx.buy();
            showModal(`<div class="result"><div class="big-emoji">🛋️🍗</div>
              <h2>The booth</h2>
              <p>You slide into the corner booth — the secluded, atmospheric one where regulars have been sitting since the tables walked 300 steps up King Street in 2000. Vintage beer signs and sports jerseys on the walls, a game on the TVs, and the fryer singing in the back. Morty's would call it home; you're calling it lunch.</p>
              <p class="payout">+2 🪙 — the booth was yours the moment you sat down.</p>
              <button class="big-btn" id="morty-order">🍗 Order the famous wings</button>
              <div style="height:8px"></div>
              <button class="big-btn" id="morty-stand">🧍 Stand up &amp; soak it in</button></div>`);
            $("#morty-order").addEventListener("click", mortyOrderSizes);
            $("#morty-stand").addEventListener("click", () => { GameAPI.state.pose = "stand"; GameAPI.save(); toast("🧍 You stand up and stretch — the booth keeps your place."); closeModal(); });
          } else {
            st.pose = "sit"; GameAPI.save();
            showModal(`<div class="result"><div class="big-emoji">🛋️🍗</div>
              <h2>The booth — your corner</h2>
              <p>${st.done.mortyFeast ? "The plate is scraped clean and the napkins say thank you." : "The basket is still empty. The twelve sauces are watching."}</p>
              <button class="big-btn" id="morty-order">🍗 Order the famous wings</button>
              <div style="height:8px"></div>
              <button class="big-btn" id="morty-stand">🧍 Stand up</button></div>`);
            $("#morty-order").addEventListener("click", mortyOrderSizes);
            $("#morty-stand").addEventListener("click", () => { GameAPI.state.pose = "stand"; GameAPI.save(); toast("🧍 Up and stretching — King St N is calling."); closeModal(); });
          }
        } },
      { x: 445, emoji: "📺", label: "Grab a seat for the game", fn: () => {
          if (!st.done.mortyBar) { st.done.mortyBar = true; GameAPI.save(); addCoins(1); }
          toast("📺 Sports on the TVs, beer singles from $3.99, and a loud-casual room that's good for groups. This is what a neighbourhood pub is for. +1 🪙");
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

  function abeErbSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const wall = night ? "#1c3a2c" : "#2c5941";
    const wains = night ? "#15291f" : "#1f4230";
    const wood = night ? "#3d2c1e" : "#6b4f33";
    const woodDk = night ? "#2e2116" : "#4f3a26";
    return `
    <rect width="780" height="470" fill="${wall}"/>
    <rect y="380" width="780" height="90" fill="${wains}"/>
    <rect y="470" width="780" height="170" fill="${night ? "#241a12" : "#3e2f22"}"/>
    <path d="M0 520 h780 M0 570 h780 M130 470 v170 M270 470 v170 M410 470 v170 M550 470 v170 M690 470 v170" stroke="rgba(0,0,0,.25)" stroke-width="2.5"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.2)"/>
    <text x="390" y="46" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="23" fill="#ffd166">🍺 ABE ERB</text>
    <text x="390" y="70" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#cfe3d6">15 KING ST S · UPTOWN WATERLOO · CASUAL · CRAFTED · INTENTIONAL</text>
    <!-- door back onto King St S -->
    <rect x="46" y="150" width="76" height="410" rx="5" fill="${woodDk}"/>
    <rect x="53" y="158" width="62" height="236" rx="3" fill="#cfe8f7"/>
    <path d="M84 158 V394" stroke="${woodDk}" stroke-width="3"/>
    ${ifWeatherBits(55, 162, 58, 228)}
    <rect x="53" y="400" width="62" height="154" rx="3" fill="${wood}"/>
    <rect x="60" y="330" width="7" height="42" rx="3.5" fill="#ffd166"/>
    <text x="84" y="138" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="${woodDk}">KING ST S</text>
    <!-- tap wall & bar -->
    <g>
      <rect x="130" y="370" width="150" height="130" rx="6" fill="${wood}" stroke="${woodDk}" stroke-width="3"/>
      <rect x="138" y="300" width="134" height="56" rx="5" fill="${woodDk}" stroke="#8b9099" stroke-width="2"/>
      ${[[152, "ABE"], [174, "1857"], [196, "TRANS"], [218, "BUGGY"], [240, "M&N"], [260, "MALT"]].map(([tx, label]) => `<g><rect x="${tx - 3}" y="308" width="6" height="26" rx="3" fill="#c9a227"/><circle cx="${tx}" cy="306" r="5" fill="#8b9099"/><text x="${tx}" y="348" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.6" fill="#ffd166">${label}</text></g>`).join("")}
      <g transform="translate(205 420)"><rect x="-42" y="-8" width="84" height="16" rx="4" fill="#a9825e" stroke="#7a5c3e" stroke-width="1.6"/>${[[-30, "#ffd166"], [-10, "#f4a259"], [10, "#8a5a44"], [30, "#3a2418"]].map(([fx2, c]) => `<rect x="${fx2 - 7}" y="-5" width="14" height="10" rx="2" fill="${c}"/>`).join("")}<text x="0" y="18" text-anchor="middle" font-family="Arial" font-size="5.6" fill="#ffd9a0">FLIGHT SAMPLER · $13.95</text></g>
      <text x="205" y="478" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#ffd166">THE ABE TAPS · HOUSE BREWS</text>
    </g>
    <!-- sleek yet cosy lounge -->
    <g>
      <rect x="300" y="420" width="120" height="80" rx="12" fill="#7a1f2b"/>
      <rect x="296" y="470" width="128" height="26" rx="10" fill="#8f2836"/>
      <rect x="306" y="400" width="108" height="26" rx="8" fill="#8f2836"/>
      <ellipse cx="360" cy="530" rx="34" ry="10" fill="${wood}" stroke="${woodDk}" stroke-width="2"/>
      <rect x="356" y="530" width="8" height="26" fill="${woodDk}"/>
      <rect x="348" y="518" width="24" height="6" rx="3" fill="#ffd166" opacity=".8"/>
      <text x="360" y="392" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#ffd166">SLEEK YET COSY</text>
      <text x="360" y="404" text-anchor="middle" font-family="Arial" font-size="6" fill="#cfe3d6">made for relaxing, sipping & connecting</text>
    </g>
    <!-- games corner: pool, darts, foosball -->
    <g>
      <rect x="440" y="430" width="110" height="60" rx="6" fill="#1f6f54" stroke="${woodDk}" stroke-width="4"/>
      <rect x="448" y="438" width="94" height="44" rx="3" fill="#2e8b68"/>
      <circle cx="466" cy="452" r="4" fill="#fff"/><circle cx="486" cy="452" r="4" fill="#2b2d31"/><circle cx="506" cy="452" r="4" fill="#e5533d"/><circle cx="526" cy="452" r="4" fill="#4361ee"/><circle cx="476" cy="472" r="4" fill="#ffd166"/><circle cx="501" cy="472" r="4" fill="#1f6f54"/><circle cx="526" cy="472" r="4" fill="#fff"/>
      <rect x="440" y="490" width="110" height="8" rx="3" fill="${woodDk}"/>
      <g transform="translate(585 430)"><circle r="26" fill="#2b2d31" stroke="#f2ead6" stroke-width="3"/><path d="M0 -26 L0 26 M-26 0 L26 0 M-18 -18 L18 18 M18 -18 L-18 18" stroke="#f2ead6" stroke-width="1.4"/><circle r="6" fill="#e5533d"/><path d="M-2 -34 l2 -8 l2 8 Z" fill="#ffd166"/></g>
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
      <text x="252" y="220" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#f2ead6">NEGRONI — $13</text>
      <text x="252" y="236" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#f2ead6">APEROL SPRITZ — $11</text>
      <text x="252" y="252" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#f2ead6">WHISKEY SOUR — $13</text>
      <path d="M206 262 h92" stroke="${gold}" stroke-width="1" opacity=".4"/>
      <text x="252" y="278" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#9fc3cd">tonight's off-menu creations —</text>
      <text x="252" y="290" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#9fc3cd">ask your bartender</text>
      <text x="252" y="312" text-anchor="middle" font-size="12">🍸</text>
    </g>
    <!-- the bar: Jimmy & Terry behind the taps -->
    <g>
      <rect x="330" y="200" width="150" height="12" rx="4" fill="${wood}"/>
      ${[[340, "#7a1f2b"], [362, "#1f6f54"], [384, "#8a6d1f"], [406, "#274b65"], [428, "#6a4c93"], [450, "#b3271e"]].map(([bx, c]) => `<rect x="${bx}" y="168" width="12" height="32" rx="3" fill="${c}" stroke="rgba(255,255,255,.3)" stroke-width="1"/><rect x="${bx + 4}" y="158" width="4" height="10" fill="${c}"/>`).join("")}
      <rect x="330" y="380" width="150" height="120" rx="6" fill="${wood}" stroke="#4a3624" stroke-width="3"/>
      <rect x="338" y="392" width="134" height="30" rx="4" fill="rgba(255,255,255,.08)"/>
      <text x="398" y="412" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="${gold}">JIMMY & TERRY</text>
      <g><circle cx="368" cy="352" r="13" fill="#e8b88a"/><path d="M355 348 q13 -11 26 0 l-2 -8 q-11 -7 -22 0 Z" fill="#4a3320"/><rect x="356" y="365" width="24" height="16" rx="5" fill="#3d2b56"/></g>
      <g><circle cx="428" cy="352" r="13" fill="#d9a066"/><path d="M415 346 q13 -10 26 2 l-3 -9 q-10 -6 -20 1 Z" fill="#2b2118"/><rect x="416" y="365" width="24" height="16" rx="5" fill="#1f6f54"/></g>
      <g><path d="M388 372 l14 0 l-7 10 Z" fill="#cfe8f7" stroke="#fff" stroke-width="1"/><path d="M395 382 v8 M390 390 h10" stroke="#cfe8f7" stroke-width="2"/><circle cx="395" cy="370" r="2.4" fill="#e5533d"/></g>
    </g>
    <!-- the history panel: 1871 → Fáilte → Dive Bar → Roost -->
    <g>
      <rect x="500" y="150" width="110" height="180" rx="6" fill="#f2ead6" stroke="#5d452c" stroke-width="3.5"/>
      <text x="555" y="170" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#3d2b56">THE HOUSE ON THE HILL</text>
      <path d="M510 178 h90" stroke="#5d452c" stroke-width="1.2" opacity=".5"/>
      <text x="555" y="196" text-anchor="middle" font-family="Arial" font-size="7" fill="#4a3624">1871 — built as a residence,</text>
      <text x="555" y="207" text-anchor="middle" font-family="Arial" font-size="7" fill="#4a3624">banked into the hillside</text>
      <text x="555" y="224" text-anchor="middle" font-family="Arial" font-size="7" fill="#1f6f54">1998 — Fáilte Irish Pub</text>
      <text x="555" y="235" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#4a3624">"fáilte" means welcome</text>
      <text x="555" y="252" text-anchor="middle" font-family="Arial" font-size="7" fill="#7a1f2b">2017 — Becky's Apartment</text>
      <text x="555" y="269" text-anchor="middle" font-family="Arial" font-size="7" fill="#274b65">2019 — Dive Bar</text>
      <text x="555" y="286" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#8a6d1f">2025 — ROOST opens</text>
      <text x="555" y="306" text-anchor="middle" font-size="11">🏠</text>
      <text x="555" y="322" text-anchor="middle" font-family="Arial" font-size="6" fill="#4a3624">a now-rare example in Waterloo</text>
    </g>
    <!-- window: the banked hillside -->
    <g>
      <rect x="630" y="150" width="90" height="150" rx="6" fill="#f2ead6" stroke="#d9cbb0" stroke-width="3"/>
      <rect x="638" y="158" width="74" height="134" rx="3" fill="#cfe8f7"/>
      <path d="M638 240 q24 -44 74 -52 v104 h-74 Z" fill="#8fd07c"/>
      <path d="M638 268 q30 -10 74 -14 v38 h-74 Z" fill="#7fc8e8" opacity=".7"/>
      <circle cx="660" cy="184" r="9" fill="#ffd166" opacity=".9"/>
      <path d="M675 158 v134 M638 225 h74" stroke="#f2ead6" stroke-width="3"/>
      ${ifWeatherBits(640, 162, 70, 120)}
      <text x="675" y="316" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#cfe0e5">the hillside the house is banked into</text>
    </g>
    <!-- events & hours board -->
    <g>
      <rect x="622" y="340" width="130" height="120" rx="6" fill="#16232a" stroke="#3d5a63" stroke-width="3"/>
      <text x="687" y="360" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${gold}">WHAT'S ON</text>
      <text x="687" y="378" text-anchor="middle" font-family="Arial" font-size="6.6" fill="#f2ead6">TRIVIA NIGHT · 8 PM · teams of 2–6</text>
      <text x="687" y="392" text-anchor="middle" font-family="Arial" font-size="6.6" fill="#f2ead6">LIVE MUSIC THU · doors 7 pm</text>
      <text x="687" y="406" text-anchor="middle" font-family="Arial" font-size="6.6" fill="#f2ead6">DJ nights · movie night 3rd Thu</text>
      <path d="M632 414 h110" stroke="${gold}" stroke-width="1" opacity=".4"/>
      <text x="687" y="428" text-anchor="middle" font-family="Arial" font-size="6.6" fill="#9fc3cd">MON TUE THU FRI SAT · 7 PM–2 AM</text>
      <text x="687" y="442" text-anchor="middle" font-family="Arial" font-size="6.2" fill="#9fc3cd">closed Wed & Sun · @roostuptown</text>
    </g>`;
  }

  function roostHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St N"),
      { x: 155, emoji: "🪧", label: "Read the 1871 brass plaque", fn: () => {
          if (!st.done.roostPlaque) { st.done.roostPlaque = true; GameAPI.save(); addCoins(1); }
          toast("🪧 EST. 1871 — a private residence banked into the hillside behind it, a now-rare example in Waterloo. The house even faced the other way once, before it was turned to face King Street. +1 🪙");
        } },
      { x: 235, emoji: "🍸", label: "Read the signature cocktail board", fn: () => {
          if (!st.done.roostMenu) { st.done.roostMenu = true; GameAPI.save(); addCoins(1); }
          toast("🍸 Old Fashioned $12 · Espresso Martini $14 · Negroni $13 · Aperol Spritz $11 · Whiskey Sour $13 — and tonight's off-menu creations, if you ask the bartender nicely. +1 🪙");
          beep(587, 0.06, "triangle"); beep(740, 0.08, "triangle", 0.05, 0.09);
        } },
      { x: 385, emoji: "🍹", label: "Chat with Jimmy & Terry at the bar", fn: () => {
          if (!st.done.roostBar) { st.done.roostBar = true; GameAPI.save(); addCoins(1); }
          toast("🍹 Jimmy & Terry — the guys behind the Roost — pour without the pretense: 'casual but a little elevated.' A place to Rest, and the whole uptown night block says thanks. +1 🪙");
        } },
      { x: 535, emoji: "📜", label: "Read the history panel", fn: () => {
          if (!st.done.roostHistory) { st.done.roostHistory = true; GameAPI.save(); addCoins(1); }
          toast("📜 1871 residence → 1998 Fáilte Irish Pub ('fáilte' means welcome, with its Celtic bands and good pours) → Becky's Apartment → Dive Bar → 2025: Roost. Every era of uptown left a mark on this house. +1 🪙");
        } },
      { x: 655, emoji: "⛰️", label: "Look at the banked hillside", fn: () => {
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

  function logSchoolSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const logA = night ? "#7a5c34" : "#a9825e";
    const logB = night ? "#6b4f2c" : "#9a7550";
    const seam = night ? "#4a3620" : "#7a5c3e";
    const chink = night ? "#9a8a68" : "#e3d7bd";
    const floor = night ? "#4a3624" : "#8a6a48";
    const floorLn = night ? "#3a2a1c" : "#6e5233";
    const logs = Array.from({ length: 6 }, (_, i) => {
      const y = i * 78;
      return `<rect x="-16" y="${y}" width="812" height="70" rx="22" fill="${i % 2 ? logB : logA}" stroke="${seam}" stroke-width="2"/>
        <path d="M-16 ${y + 71} h812" stroke="${chink}" stroke-width="5" opacity=".5"/>
        <path d="M-16 ${y + 10} l18 25 l-18 25 Z" fill="${seam}" opacity=".85"/>
        <path d="M796 ${y + 10} l-18 25 l18 25 Z" fill="${seam}" opacity=".85"/>
        <path d="M80 ${y + 22} q110 9 220 0 M430 ${y + 46} q130 -10 260 0" stroke="${seam}" stroke-width="1.5" fill="none" opacity=".45"/>`;
    }).join("");
    return `
    <rect width="780" height="470" fill="${logA}"/>
    ${logs}
    <text x="390" y="44" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="21" fill="#f7edd8">🛖 1820 LOG SCHOOLHOUSE · WATERLOO PARK</text>
    <text x="390" y="66" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#e8dcc0">WATERLOO'S FIRST SCHOOL · ONTARIO'S OLDEST STANDING SCHOOLHOUSE · HERITAGE DESIGNATED 2012</text>
    <rect y="470" width="780" height="170" fill="${floor}"/>
    <path d="M0 514 h780 M0 558 h780 M0 602 h780 M95 470 v170 M250 470 v170 M400 470 v170 M550 470 v170 M700 470 v170" stroke="${floorLn}" stroke-width="2.5"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.16)"/>
    <!-- door back into Waterloo Park -->
    <rect x="46" y="150" width="76" height="410" rx="5" fill="#5d3823"/>
    <rect x="53" y="158" width="62" height="236" rx="3" fill="#cfe8f7"/>
    <path d="M84 158 V394" stroke="#5d3823" stroke-width="3"/>
    ${ifWeatherBits(55, 162, 58, 228)}
    <rect x="53" y="400" width="62" height="154" rx="3" fill="#6e4a2e"/>
    <rect x="60" y="330" width="7" height="42" rx="3.5" fill="#ffd166"/>
    <text x="84" y="138" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#5d3823">WATERLOO PARK</text>
    <!-- the cast-iron stove -->
    <g>
      <rect x="176" y="120" width="10" height="216" fill="#2b2d31"/>
      <rect x="146" y="330" width="70" height="10" rx="5" fill="#3a3d44"/>
      <rect x="146" y="336" width="70" height="140" rx="10" fill="#2b2d31"/>
      <rect x="156" y="356" width="50" height="52" rx="6" fill="#17181c"/>
      <rect x="163" y="366" width="36" height="32" rx="4" fill="#e5533d"/>
      <path d="M163 398 h36" stroke="#ffd166" stroke-width="3"/>
      <rect x="152" y="476" width="12" height="26" fill="#2b2d31"/><rect x="208" y="476" width="12" height="26" fill="#2b2d31"/>
    </g>
    <!-- the blackboard -->
    <g>
      <rect x="245" y="170" width="130" height="170" rx="8" fill="#7a5c48" stroke="#5d452c" stroke-width="3"/>
      <rect x="253" y="178" width="114" height="146" rx="4" fill="#2b3a2e"/>
      <text x="310" y="206" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="14" fill="#f2ead6">A B C</text>
      <text x="310" y="228" text-anchor="middle" font-family="Arial" font-size="9" fill="#ffd166">WATERLOO'S</text>
      <text x="310" y="240" text-anchor="middle" font-family="Arial" font-size="9" fill="#ffd166">FIRST SCHOOL</text>
      <path d="M265 252 h90" stroke="#f2ead6" stroke-width="1.4" opacity=".6"/>
      <text x="310" y="270" text-anchor="middle" font-family="Arial" font-size="8" fill="#f2ead6">est. 1820 · winter terms</text>
      <text x="310" y="284" text-anchor="middle" font-family="Arial" font-size="8" fill="#4cc9f0">first teacher: Jonathan Good</text>
      <text x="310" y="300" text-anchor="middle" font-size="11">🪵</text>
      <rect x="253" y="328" width="114" height="8" rx="3" fill="#5d452c"/>
      <rect x="262" y="330" width="26" height="4" rx="2" fill="#f2ead6"/><rect x="296" y="330" width="18" height="4" rx="2" fill="#ffd166"/>
    </g>
    <!-- window onto the park -->
    <g>
      <rect x="415" y="160" width="92" height="150" rx="6" fill="#f2ead6" stroke="#d9cbb0" stroke-width="3"/>
      <rect x="423" y="168" width="76" height="134" rx="3" fill="#cfe8f7"/>
      <circle cx="446" cy="196" r="10" fill="#ffd166" opacity=".9"/>
      <path d="M423 262 q20 -14 40 -4 q22 -12 36 2 v42 h-76 Z" fill="#8fd07c"/>
      <path d="M423 290 q30 -8 76 0 v12 h-76 Z" fill="#7fc8e8"/>
      <path d="M461 168 v134 M423 235 h76" stroke="#f2ead6" stroke-width="3"/>
      ${ifWeatherBits(425, 172, 72, 120)}
    </g>
    <!-- the Levi Carroll panel -->
    <g>
      <rect x="600" y="170" width="100" height="140" rx="6" fill="#5d452c" stroke="#4a3620" stroke-width="3"/>
      <rect x="608" y="178" width="84" height="96" rx="4" fill="#f2ead6"/>
      <circle cx="650" cy="212" r="16" fill="#8a5a44"/>
      <path d="M634 210 q16 -14 32 0 l-3 -10 q-13 -8 -26 0 Z" fill="#2b2118"/>
      <path d="M636 262 q14 -22 28 0 Z" fill="#4361ee"/>
      <text x="650" y="290" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="#f2ead6">LEVI CARROLL</text>
      <text x="650" y="302" text-anchor="middle" font-family="Arial" font-size="7" fill="#ffd166">FREEDOM SEEKER · 1843</text>
    </g>
    <!-- one-room desks -->
    <g>
      ${[490, 560].map((dx) => `<g>
        <rect x="${dx}" y="430" width="62" height="9" rx="3" fill="#a9825e" stroke="#7a5c3e" stroke-width="1.6"/>
        <rect x="${dx + 4}" y="439" width="8" height="66" fill="#7a5c48"/>
        <rect x="${dx + 50}" y="439" width="8" height="66" fill="#7a5c48"/>
        <rect x="${dx - 8}" y="470" width="30" height="7" rx="3" fill="#8a6a48"/>
        <rect x="${dx - 6}" y="477" width="6" height="28" fill="#6e5233"/>
        <rect x="${dx + 14}" y="477" width="6" height="28" fill="#6e5233"/>
        <rect x="${dx + 40}" y="418" width="13" height="12" rx="2" fill="#2b2d31"/>
        <path d="M${dx + 12} 424 h16 M${dx + 12} 428 h12" stroke="#f2ead6" stroke-width="1.6"/>
      </g>`).join("")}
    </g>
    <!-- the heritage plaque on its stand -->
    <g>
      <path d="M712 540 L726 434 M752 540 L738 434" stroke="#6e5233" stroke-width="6"/>
      <rect x="704" y="420" width="56" height="70" rx="6" fill="#8a6a48" stroke="#5d452c" stroke-width="3"/>
      <rect x="710" y="428" width="44" height="54" rx="4" fill="#1d3557"/>
      <text x="732" y="444" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#ffd166">ONTARIO</text>
      <text x="732" y="454" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#ffd166">HERITAGE</text>
      <text x="732" y="468" text-anchor="middle" font-family="Arial" font-size="5.5" fill="#f2ead6">LOG SCHOOL</text>
      <text x="732" y="476" text-anchor="middle" font-family="Arial" font-size="5.5" fill="#f2ead6">HOUSE · 1820</text>
    </g>`;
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
      { x: 310, emoji: "🖍️", label: "Read the blackboard", fn: () => {
          if (!st.done.logschoolBoard) { st.done.logschoolBoard = true; GameAPI.save(); addCoins(1); }
          toast("🖍️ 'A B C — est. 1820.' Schoolbooks were scarce, so lessons went on the board — sometimes in German, the settlers' own tongue. Jonathan Good, the first teacher, started right here. +1 🪙");
        } },
      { x: 460, emoji: "🪟", label: "Peek out the window", fn: () => {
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
        <p class="mini-sub">Raised beds shared by the whole street — tomatoes, beans, marigolds, and one very political zucchini. The watering can is your way in.</p>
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
        <p class="mini-sub">The best off-leash spot in Waterloo Park — fenced, shady, and permanently empty. It's waiting for a pup. Eby Farmstead has one who looks ready.</p>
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
    showModal(`<h2>🎁 Holiday Market — Willis Way</h2>
      <p class="mini-sub">${left.length ? "Wrap a gift for someone who brought Uptown a little sparkle this year. Everyone says thank you in coin." : "Every gift is wrapped and delivered — the whole street is glowing. Literal light strings, actually."}</p>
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
    { id: "mailbox", x: 652, icon: "💌", label: "Peek in the mailbox", coins: 2,
      title: "Mail for Number 85!",
      text: "Tucked behind the bills is a watercolour postcard from Lake Erie — 'Wish you were here, from the other shore.' Someone downstairs has excellent taste.",
      again: "The mailbox is empty again — but it still smells faintly of envelopes." },
    { id: "bench", x: 700, icon: "🪑", label: "Take five on the bench", coins: 1,
      title: "Porch-sitting duties",
      text: "You take five and watch Albert St. drift by. A kid on bikes pedals past, waves, and peddles off. This really is the best porch on the street — and now the best bench, too.",
      again: "The bench creaks a happy hello. Regulars nod as they pass." },
    { id: "newsrack", x: 1600, icon: "🗞️", label: "Read the Uptown Times", coins: 2,
      title: "Extra! Extra!",
      text: "HEADLINE: 'ION extends platform hours — riders cheer.' Below the fold: the Grist Mill's water wheel turns again after a very long nap. You feel richer for the news (and the coin someone folded into the rack).",
      again: "You re-read your favourite headline. It's still your favourite headline." },
    { id: "fountain", x: 2020, icon: "🪙", label: "Toss a coin in the fountain", coins: 2,
      title: "Wish granted!",
      text: "Your coin joins a glittering heap at the bottom of the Public Square fountain. Somewhere, a wish you didn't even know you had gets granted. +2 🪙 back for lucky you!",
      again: "You dip your fingers in the cool water. The fountain burbles approval." },
    { id: "ducks", x: 3590, icon: "🦆", label: "Befriend the ducks", coins: 2,
      title: "Quack protocol established",
      text: "You scatter a few crumbs along Silver Lake's edge. The ducks form an orderly queue — leadership! One especially dignified duck shakes your hand with its wing.",
      again: "The ducks waddle in a line to greet you. They remember you. Good." },
    { id: "squirrel", x: 3896, icon: "🐿️", label: "Say hi to the squirrel", coins: 2,
      title: "Snack Inspector promoted",
      text: "The park squirrel stands up very straight, holds one acorn like a microphone, and salutes you. You have been officially promoted to Snack Inspector of Waterloo Park. It hides a shiny coin in your pocket as a signed contract.",
      again: "The squirrel salutes again. The acorn microphone is ready." },
    { id: "picnic", x: 4105, icon: "📝", label: "Check under the picnic table", coins: 3,
      title: "A note left behind",
      text: "Taped under the table: a handwritten recipe for Seven Shores' famous sticky buns — and one line: 'Share with a friend.' Someone meant for you to find this.",
      again: "The note is still taped there, waiting to be shared." },
    { id: "balloon", x: 4790, icon: "🎈", label: "Chat with the balloon seller", coins: 3,
      title: "A balloon, for free!",
      text: "The balloon seller grins and ties a maple-leaf balloon to your wrist. 'On the house — someone who actually stops to talk to people on Laurel Trail deserves one.' It bobbs along nicely.",
      again: "Your balloon bobbs happily. Traffic would pay good money for this energy." },
  ];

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
          <p>All eight Uptown street secrets uncovered — from the mailbox on Albert to the ducks of Silver Lake. You notice <b>everything</b> in this town.</p>
          <p class="tiny">The whole neighbourhood feels a little brighter when you're around. 🍁</p>
          <button class="big-btn" id="rok">Case closed!</button></div>`);
        $("#rok").addEventListener("click", closeModal);
      }
    });
  }

  /* pigeons that scatter when you get close */
  const PIGEONS = [
    { x: 1412, el: "pig-king", key: "pig1", text: "🕊️ SPLOT! The King St. pigeons explode into a grey blur — one leaves a tiny feather like an apology." },
    { x: 2400, el: "pig-square", key: "pig2", text: "🕊️ The Public Square pigeons scatter off the flags — they were winning the statue-sharing contest and didn't want to lose to you." },
    { x: 3340, el: "pig-market", key: "pig3", text: "🕊️ A market pigeon flap-offs in slow motion, stealing one strawberry. Consider it a market tax." },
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

  /* round 78: realistic heritage storefront — modelled on the real King St N
     commercial blocks (per the city's heritage designation documents): two-storey
     brick, a wood cornice line dividing the storeys, pilasters with brackets
     rising above the roofline, corbelled + sawtooth brick frieze, segmental-arched
     windows with keystones and drip moulds, recessed off-centre entrance and
     glazed shopfronts with transoms. */
  function heritageStore(x, w, h, o) {
    const y0 = FEET - h;
    const SF = FEET - 152;                 /* the storey-divider cornice line */
    const wall = o.wall, trim = o.trim, base = o.base || trim;
    const dark = "rgba(0,0,0,.16)";
    /* corbelled + sawtooth frieze under the cornice */
    let corbels = "";
    for (let i = 0; i * 11 < w - 8; i++) corbels += `<rect x="${x + 4 + i * 11}" y="${y0 + 3}" width="5" height="7" fill="${dark}"/>`;
    let saw = `M${x} ${y0 + 13}`;
    for (let sx = x; sx < x + w - 10; sx += 10) saw += ` l5 -5 l5 5`;
    /* corner pilasters — their brackets rise above the roofline, like the real blocks */
    const pilasters = [x + 2, x + w - 8].map((px) => `
      <rect x="${px}" y="${y0 + 12}" width="6" height="${SF - y0 - 4}" fill="${trim}" opacity=".85"/>
      <path d="M${px} ${y0 + 12} V${SF + 8}" stroke="rgba(0,0,0,.12)" stroke-width="1"/>
      <rect x="${px - 1.5}" y="${y0 - 15}" width="9" height="8" rx="1.5" fill="${trim}"/>
      <path d="M${px - 1.5} ${y0 - 7} h9" stroke="rgba(0,0,0,.2)" stroke-width="1.5"/>`).join("");
    /* second-storey segmental-arched windows: drip mould, keystone, fanlight, sill */
    let wins = o.wins;
    if (!wins) {
      const n = w >= 140 ? 3 : 2;
      const gap = (w - n * 22) / (n + 1);
      wins = Array.from({ length: n }, (_, i) => x + gap * (i + 1) + 22 * i);
    }
    const wy = y0 + 34, wh = Math.min(88, SF - wy - 16);
    const upWin = (wx) => `
      <path d="M${wx - 2} ${wy} A13 9 0 0 1 ${wx + 24} ${wy}" fill="none" stroke="${trim}" stroke-width="3"/>
      <path d="M${wx} ${wy} A11 7 0 0 1 ${wx + 22} ${wy}" fill="#a8c6dc"/>
      <rect x="${wx + 8}" y="${wy - 10}" width="6" height="7" rx="1" fill="${trim}"/>
      <rect x="${wx}" y="${wy}" width="22" height="${wh}" fill="#a8c6dc" stroke="${trim}" stroke-width="2.5"/>
      <path d="M${wx + 11} ${wy} V${wy + wh} M${wx} ${wy + wh * 0.45} H${wx + 22}" stroke="${trim}" stroke-width="1.5"/>
      <path d="M${wx + 3} ${wy + wh - 5} L${wx + 17} ${wy + 6}" stroke="#fff" stroke-width="3" opacity=".25" stroke-linecap="round"/>
      <rect x="${wx - 3}" y="${wy + wh}" width="28" height="4" rx="1.5" fill="${trim}"/>`;
    /* the shopfront: glazed display windows + a recessed off-centre entrance */
    const doorW = w < 120 ? 32 : 42;
    let dx, zones;
    if (w < 120) {
      dx = Math.round(x + w * 0.58);
      zones = [[x + 8, Math.round(x + w * 0.52) - 2]];
    } else {
      dx = Math.round(x + w * 0.55 - doorW / 2);
      zones = [[x + 8, dx - 8], [dx + doorW + 8, x + w - 8]];
    }
    const shopfront = zones.map(([zx0, zx1]) => {
      const zw = zx1 - zx0;
      if (zw < 14) return "";
      const panes = zw > 34 ? 3 : 2;
      let munt = "";
      for (let i = 1; i < panes; i++) munt += `<path d="M${zx0 + (zw / panes) * i} 461 V544" stroke="${trim}" stroke-width="1.6"/>`;
      return `
      <rect x="${zx0}" y="461" width="${zw}" height="83" fill="#b7d4e8" stroke="${trim}" stroke-width="3"/>
      ${munt}
      <path d="M${zx0} 486 H${zx1}" stroke="${trim}" stroke-width="1.4"/>
      <path d="M${zx0 + 4} 538 L${zx0 + zw * 0.4} 468" stroke="#fff" stroke-width="3.5" opacity=".2" stroke-linecap="round"/>`;
    }).join("");
    /* goods lined up along the bottom of the display windows */
    const items = o.display || [];
    let disp = "";
    zones.forEach(([zx0, zx1], zi) => {
      const zw = zx1 - zx0;
      if (zw < 14) return;
      const mine = items.slice(zi === 0 ? 0 : 2, zi === 0 ? 2 : 4);
      /* step shrinks so every item always fits the pane */
      const step = Math.min(17, Math.max(10, (zw - 10) / Math.max(1, mine.length)));
      const fsize = zw >= 34 ? 13 : 10.5;
      mine.forEach((e, i) => {
        const ix = zx0 + 6 + i * step;
        if (ix + fsize > zx1) return;
        disp += `<text x="${ix}" y="537" font-size="${fsize}">${e}</text>`;
      });
      disp += `<rect x="${zx0 + 3}" y="539" width="${zw - 6}" height="3" rx="1.5" fill="rgba(60,40,30,.35)"/>`;
    });
    const door = `
      <rect x="${dx - 5}" y="461" width="5" height="83" fill="rgba(0,0,0,.25)"/>
      <rect x="${dx + doorW}" y="461" width="5" height="83" fill="rgba(0,0,0,.25)"/>
      <rect x="${dx}" y="461" width="${doorW}" height="83" rx="2" fill="${o.door}"/>
      <rect x="${dx + 4}" y="466" width="${doorW - 8}" height="34" rx="2" fill="#cfe8f7"/>
      <path d="M${dx + doorW / 2} 466 V500" stroke="${o.door}" stroke-width="1.5"/>
      <path d="M${dx + doorW - 10} 496 h6" stroke="#fff" stroke-width="2.5" opacity=".8" stroke-linecap="round"/>
      <rect x="${dx + 4}" y="524" width="${doorW - 8}" height="14" rx="2" fill="rgba(0,0,0,.22)"/>
      <rect x="${dx - 4}" y="544" width="${doorW + 8}" height="5" rx="2" fill="rgba(0,0,0,.18)"/>`;
    /* the fascia sign band + transom */
    const fs = Math.min(15, Math.max(8, (w - 26) / (Math.max(6, o.sign.length) * 0.58)));
    const fascia = `
      <rect x="${x + 4}" y="416" width="${w - 8}" height="30" rx="3" fill="${o.signBg}" stroke="${trim}" stroke-width="1.5"/>
      <text x="${x + w / 2}" y="${o.sub ? 429 : 435.5}" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="${fs.toFixed(1)}" fill="${o.signFg}">${o.sign}</text>
      ${o.sub ? `<text x="${x + w / 2}" y="441.5" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5.5" fill="${o.signFg}" opacity=".85">${o.sub}</text>` : ""}
      <rect x="${x + 8}" y="448" width="${w - 16}" height="11" fill="#b7d4e8" stroke="${trim}" stroke-width="2"/>
      ${Array.from({ length: Math.floor((w - 16) / 12) }, (_, i) => `<path d="M${x + 14 + i * 12} 448 V459" stroke="${trim}" stroke-width="1.2"/>`).join("")}`;
    /* striped awnings over the display windows only (never over the door) */
    const awning = o.awning ? zones.map(([zx0, zx1]) => {
      const zw = zx1 - zx0;
      if (zw < 14) return "";
      return `<g>${Array.from({ length: Math.ceil(zw / 13) }, (_, i) =>
        `<path d="M${zx0 + i * 13} 459 h13 l-3 19 l-7 0 Z" fill="${i % 2 ? "#ffffff" : o.awning}"/>`).join("")}</g>`;
    }).join("") : "";
    /* a little address plate by the entrance — sized to the address, placed
       on whichever display window has room (round 89: Seven Shores' longer
       "10 REGINA ST N" plate moves to the street-side window) */
    const plate = o.addr ? (() => {
      const pw = Math.min(44, Math.max(30, o.addr.length * 3.1));
      const last = zones[zones.length - 1];
      const first = zones[0];
      const zone = (last[1] - last[0]) >= pw ? last : first;
      const zw = zone[1] - zone[0];
      if (zw < pw) return "";
      const px = zone === last ? zone[1] - pw - 1 : zone[0] + 1;
      return `<rect x="${px}" y="466" width="${pw}" height="11" rx="2" fill="#fffdf5" stroke="rgba(0,0,0,.2)"/>
        <text x="${px + pw / 2}" y="474" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.6" fill="#5a4636">${o.addr}</text>`;
    })() : "";
    return `
    <g>
      <rect x="${x - 4}" y="${y0 - 8}" width="${w + 8}" height="10" rx="2" fill="${trim}"/>
      <rect x="${x - 5}" y="${y0 - 11}" width="${w + 10}" height="4" rx="2" fill="rgba(255,255,255,.5)"/>
      ${corbels}
      <path d="${saw}" stroke="${dark}" stroke-width="1.6" fill="none"/>
      <rect x="${x - 5}" y="${y0 + 14}" width="${w + 10}" height="7" rx="2" fill="${trim}"/>
      <rect x="${x - 5}" y="${y0 + 21}" width="${w + 10}" height="3" fill="rgba(0,0,0,.14)"/>
      <rect x="${x}" y="${y0 + 23}" width="${w}" height="${SF - y0 - 23}" fill="${wall}"/>
      ${pilasters}
      ${wins.map(upWin).join("")}
      <rect x="${x - 6}" y="${SF}" width="${w + 12}" height="7" rx="2" fill="${trim}"/>
      <rect x="${x - 6}" y="${SF + 7}" width="${w + 12}" height="3" fill="rgba(0,0,0,.18)"/>
      ${fascia}
      ${shopfront}
      ${disp}
      ${door}
      ${plate}
      ${awning}
      <rect x="${x + 4}" y="544" width="${w - 8}" height="16" fill="${base}"/>
      <path d="M${x + 4} 552 H${x + w - 4}" stroke="rgba(0,0,0,.12)" stroke-width="1.5"/>
      ${o.extra || ""}
    </g>`;
  }

  /* round 71: the real King Street — Huether Hotel, 59 King St N.
     A four-storey Second Empire landmark in buff brick: mansard slate
     roof with dormers, corbelled brickwork, arched stone entrance and
     keystones. Rebscher's Lion Brewery dates to 1842 — one of Canada's
     oldest breweries; the hotel has stood here since 1855. */
  function huetherHotel() {
    const x0 = 20, x1 = 194, w = x1 - x0, cx = 107;
    const brick = "#d9b878", stone = "#eadfc4", slate = "#5a6b7c", glass = "#8fb4d4";
    let brickLines = "";
    for (let yy = 258; yy < 402; yy += 9) brickLines += `<path d="M${x0} ${yy} H${x1}" stroke="rgba(120,84,40,.13)" stroke-width="1"/>`;
    const archWin = (wx, wy, ww, wh) => `
      <path d="M${wx} ${wy + wh} V${wy + ww / 2} A${ww / 2} ${ww / 2} 0 0 1 ${wx + ww} ${wy + ww / 2} V${wy + wh} Z" fill="${glass}" stroke="${stone}" stroke-width="3"/>
      <path d="M${wx + ww / 2} ${wy + 3} V${wy + wh}" stroke="${stone}" stroke-width="1.5"/>
      <rect x="${wx + ww / 2 - 3}" y="${wy - 5}" width="6" height="7" fill="${stone}"/>`;
    const dormer = (dx) => `
      <path d="M${dx - 10} 234 V213 L${dx} 205 L${dx + 10} 213 V234 Z" fill="${stone}" stroke="rgba(0,0,0,.15)" stroke-width="1"/>
      <path d="M${dx - 5} 231 V217 A5 5 0 0 1 ${dx + 5} 217 V231 Z" fill="${glass}" stroke="#46586a" stroke-width="1.4"/>`;
    return `
    <g>
      <!-- mansard slate roof, ridge and dormers -->
      <path d="M${x0 + 2} 240 L${x0 + 16} 208 H${x1 - 16} L${x1 - 2} 240 Z" fill="${slate}"/>
      <path d="M${x0 + 6} 232 H${x1 - 6} M${x0 + 10} 224 H${x1 - 10} M${x0 + 13} 216 H${x1 - 13}" stroke="#46586a" stroke-width="1.4"/>
      <rect x="${x0 + 14}" y="202" width="${w - 28}" height="7" rx="3" fill="#46586a"/>
      ${dormer(58)}${dormer(107)}${dormer(156)}
      <!-- cornice + corbelled brickwork -->
      <rect x="${x0 - 4}" y="238" width="${w + 8}" height="9" rx="2" fill="${stone}"/>
      ${Array.from({ length: 12 }, (_, i) => `<rect x="${x0 + 4 + i * 14}" y="247" width="6" height="5" fill="rgba(120,84,40,.35)"/>`).join("")}
      <!-- buff brick, four storeys -->
      <rect x="${x0}" y="252" width="${w}" height="152" fill="${brick}"/>
      ${brickLines}
      ${archWin(40, 264, 16, 22)}${archWin(80, 264, 16, 22)}${archWin(120, 264, 16, 22)}${archWin(160, 264, 16, 22)}
      <rect x="${x0 - 2}" y="298" width="${w + 4}" height="4" fill="${stone}"/>
      ${archWin(46, 310, 18, 30)}${archWin(98, 310, 18, 30)}${archWin(150, 310, 18, 30)}
      <rect x="${x0 - 2}" y="350" width="${w + 4}" height="4" fill="${stone}"/>
      ${archWin(46, 360, 18, 32)}${archWin(98, 360, 18, 32)}${archWin(150, 360, 18, 32)}
      <rect x="${x0 - 2}" y="402" width="${w + 4}" height="4" fill="${stone}"/>
      <!-- corner quoins -->
      ${Array.from({ length: 6 }, (_, i) => `<rect x="${x0 - 3}" y="${256 + i * 25}" width="7" height="11" fill="${stone}"/><rect x="${x1 - 4}" y="${268 + i * 25}" width="7" height="11" fill="${stone}"/>`).join("")}
      <!-- the hotel sign -->
      <rect x="${x0 + 6}" y="412" width="${w - 12}" height="28" rx="4" fill="#31404a" stroke="#c9a227" stroke-width="2"/>
      <text x="${cx}" y="432" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="16" fill="#ffd166">Huether Hotel</text>
      <!-- stone ground floor: Cafe 1842, Lion Brewery, arched entrance -->
      <rect x="${x0}" y="444" width="${w}" height="${FEET - 444}" fill="${stone}"/>
      <text x="${cx}" y="460" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#7a6a4e">59 KING ST N · EST. 1855 · LION BREWERY EST. 1842</text>
      <text x="${cx}" y="470" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#8a7a5e">AT THE CORNER OF KING &amp; PRINCESS ST</text>
      <path d="M${cx - 17} ${FEET} V494 A17 17 0 0 1 ${cx + 17} 494 V${FEET} Z" fill="#3c2f28"/>
      <path d="M${cx - 17} ${FEET} V494 A17 17 0 0 1 ${cx + 17} 494 V${FEET}" fill="none" stroke="#c9b896" stroke-width="5"/>
      <rect x="${cx - 4}" y="472" width="8" height="8" fill="#c9b896"/>
      <path d="M${cx - 11} 502 V${FEET} M${cx} 496 V${FEET} M${cx + 11} 502 V${FEET}" stroke="#5a4636" stroke-width="1.6"/>
      <rect x="${x0 + 8}" y="498" width="52" height="46" rx="3" fill="#cfe8f7" stroke="#b9a67e" stroke-width="3"/>
      <text x="${x0 + 34}" y="493" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#5a4636">CAFÉ 1842</text>
      <!-- round 96: the Jazz Room blade sign by the Café 1842 doors -->
      <g>
        <rect x="${x0 - 10}" y="468" width="3" height="30" fill="#46586a"/>
        <rect x="${x0 - 27}" y="468" width="19" height="42" rx="3" fill="#31404a" stroke="#c9a227" stroke-width="1.6"/>
        <text x="${x0 - 17.5}" y="482" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="#ffd166">♪</text>
        <text x="${x0 - 17.5}" y="492" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#f2ead6">JAZZ</text>
        <text x="${x0 - 17.5}" y="500" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#f2ead6">ROOM</text>
      </g>
      <rect x="${x1 - 60}" y="498" width="52" height="46" rx="3" fill="#cfe8f7" stroke="#b9a67e" stroke-width="3"/>
      <text x="${x1 - 34}" y="493" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#5a4636">LION BREWERY</text>
    </g>`;
  }

  /* round 71: the heritage back row — real King St N neighbours drawn
     behind the storefronts so the block reads like the real uptown.
     round 113: the bands now run in TRUE street order, west→east =
     south→north reversed: 272 Morty's & MacGregor at the north-end
     gateway, then Ethel's 114, Tim Hortons 109, Caesar 90, Midnight Run
     84, Roost 85, Gold Crown 71, The Order 56, Grillies 50, Hop House
     49, Princess Twin 46, White Rabbit 47, Kindred 34, Old Firehall 35,
     Carry-On 32, Coffee Culture 31, Champa 21, Lost Vessel 13, Ajisen
     15 and Pur & Simple 2 down at the King St S seam. The 1913 Old Post
     Office tower stands by the 35 King St N block. */
  function kingBackRow() {
    const band = (x, w, y, t, bg, fg) => `
      <rect x="${x}" y="${y}" width="${w}" height="17" rx="3" fill="${bg}" stroke="rgba(255,255,255,.35)" stroke-width="1"/>
      <text x="${x + w / 2}" y="${y + 12}" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="${fg}">${t}</text>`;
    const bldg = (x, w, h, c, trim, signs) => {
      const top = FEET - h;
      /* round 78: faint brick courses so the heritage block reads as masonry */
      let brickLines = "";
      for (let yy = top + 16; yy < FEET - 60; yy += 8) brickLines += `<path d="M${x} ${yy} H${x + w}" stroke="rgba(0,0,0,.07)" stroke-width="1"/>`;
      let win = "";
      const rows = Math.max(2, Math.floor((h - 130) / 52));
      for (let r = 0; r < rows; r++) {
        const wy = top + 58 + r * 52;
        for (let i = 0; i < Math.floor(w / 42); i++) {
          win += `<rect x="${x + 16 + i * 42}" y="${wy}" width="18" height="30" rx="8" fill="#9db8cf" stroke="${trim}" stroke-width="2"/>
            <rect x="${x + 13 + i * 42}" y="${wy + 30}" width="24" height="3.5" rx="1.5" fill="${trim}"/>`;
        }
      }
      /* dentil cornice under the parapet cap */
      let dentils = "";
      for (let dx = x + 3; dx < x + w - 5; dx += 10) dentils += `<rect x="${dx}" y="${top + 3}" width="4.5" height="4.5" fill="rgba(0,0,0,.2)"/>`;
      return `
      <rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${c}"/>
      ${brickLines}
      <rect x="${x - 4}" y="${top - 8}" width="${w + 8}" height="10" rx="2" fill="${trim}"/>
      <rect x="${x - 5}" y="${top - 11}" width="${w + 10}" height="4" rx="2" fill="rgba(255,255,255,.45)"/>
      ${dentils}
      <rect x="${x - 4}" y="${top + 8}" width="${w + 8}" height="4" fill="rgba(0,0,0,.18)"/>
      ${win}${signs}`;
    };
    const tower = `
      <rect x="462" y="104" width="54" height="52" fill="#96705f"/>
      <rect x="458" y="98" width="62" height="8" rx="2" fill="#e8dcc2"/>
      <path d="M458 98 L489 74 L520 98 Z" fill="#5a6b7c"/>
      <rect x="487" y="64" width="4" height="12" fill="#46586a"/>
      <circle cx="489" cy="122" r="12" fill="#f6f2e6" stroke="#46586a" stroke-width="2.5"/>
      <path d="M489 122 V114 M489 122 L495 125" stroke="#33424e" stroke-width="2" stroke-linecap="round"/>
      <text x="489" y="148" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#f2ead6">OLD POST OFFICE · 1913</text>`;
    return `
    <g>
      ${bldg(-6, 150, 420, "#8f5e4a", "#e0d3bd", band(4, 134, FEET - 420 + 13, "MORTY'S PUB · 272 KING ST N", "#7a1f1f", "#ffd166") + band(4, 134, FEET - 420 + 34, "MACGREGOR · 32 CENTRAL ST", "#2e4a3c", "#fff"))}
      ${bldg(146, 144, 412, "#7d6858", "#e6dcc6", band(154, 128, FEET - 412 + 13, "ETHEL'S LOUNGE · 114 KING ST N", "#3a1f4d", "#ff9ecf") + band(154, 128, FEET - 412 + 34, "TIM HORTONS · 109 KING ST N", "#DA291C", "#fff"))}
      ${bldg(292, 136, 424, "#a0705a", "#efe3cd", band(300, 120, FEET - 424 + 13, "1858 CAESAR · 90 KING ST N", "#7a1f2b", "#ffd166") + band(300, 120, FEET - 424 + 34, "MIDNIGHT RUN · 84 KING ST N", "#1b1b2f", "#9ad1ff"))}
      ${bldg(430, 118, 410, "#96705f", "#e8dcc2", band(438, 102, FEET - 410 + 13, "ROOST · 85 KING ST N", "#7a1f4e", "#ffd9e8") + band(438, 102, FEET - 410 + 34, "GOLD CROWN BREWERY · 71", "#8a6d1f", "#fff") + band(438, 102, FEET - 410 + 55, "CROWN BAR &amp; SOCIAL · 56 KING ST N", "#1f1a33", "#ffd166"))}
      <g transform="translate(278 0)">${tower}</g>
      ${bldg(550, 150, 414, "#6e5a50", "#d9cbb2", band(558, 134, FEET - 414 + 13, "GRILLIES · 50 KING ST N", "#33415c", "#fff") + band(558, 134, FEET - 414 + 34, "HOP HOUSE · 49 KING ST N", "#7b4a12", "#ffd166"))}
      ${bldg(702, 130, 420, "#8a6a52", "#e4d8c0", band(710, 114, FEET - 420 + 13, "PRINCESS TWIN CINEMAS · 46", "#7a1f2b", "#ffd166") + band(710, 114, FEET - 420 + 34, "WHITE RABBIT PH · 47", "#14532d", "#fff") + band(710, 114, FEET - 420 + 55, "KINDRED SPIRIT · 34 KING ST N", "#800f2f", "#ffd166"))}
      ${bldg(834, 132, 412, "#75604e", "#ddd0b8", band(842, 116, FEET - 412 + 13, "OLD FIREHALL · 35 KING ST N", "#b3567a", "#fff") + band(842, 116, FEET - 412 + 34, "CARRY-ON COMICS · 32 KING ST N", "#1d3557", "#fff") + band(842, 116, FEET - 412 + 55, "COFFEE CULTURE · 31 KING ST N", "#4a2c1a", "#ffd166") + band(842, 116, FEET - 412 + 76, "CHAMPA KITCHEN · 21 KING ST N", "#6a4c93", "#fff") + band(842, 116, FEET - 412 + 97, "LOST VESSEL · 13 KING ST N", "#274b65", "#ffd166") + band(842, 116, FEET - 412 + 118, "AJISEN RAMEN · 15 KING ST N", "#b3271e", "#fff") + band(842, 116, FEET - 412 + 139, "PUR & SIMPLE · 2 KING ST N", "#1f6f54", "#fff"))}
    </g>`;
  }

  /* round 71: a BIA-style King St N directory kiosk on the sidewalk */
  function dirKiosk(x) {
    const rows = ["59 HUETHER HOTEL", "35 OLD POST OFFICE", "PRINCESS TWIN · 46", "KATSUYA 23 · CHAMPA 21", "WATAMI 14 · DALDONGNAE 51", "ROOST 85 · CAESAR BAR 90", "OLD GOAT BOOKS · 8 WILLIAM ST E", "↑ PUBLIC SQUARE · ION →"];
    const list = rows.map((r, i) => `<text x="${x + 23}" y="${492 + i * 9}" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#33424e">${r}</text>`).join("");
    return `
    <g>
      <rect x="${x - 3}" y="468" width="52" height="92" rx="4" fill="#37474f"/>
      <rect x="${x}" y="472" width="46" height="84" rx="2" fill="#f4f1e8"/>
      <rect x="${x - 3}" y="462" width="52" height="8" rx="3" fill="#2f3e46"/>
      <text x="${x + 23}" y="482" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#1f6f54">KING ST N DIRECTORY</text>
      ${list}
    </g>`;
  }

  /* round 72: Waterloo Public Square — the real surroundings.
     The square sits at 75 King Street South, the corner of King &
     Willis Way (opened May 2009 on the former Waterloo Square Mall
     site, National Urban Design Award 2010). Around the plaza: City
     Hall at 100 Regina St S, the Cenotaph at Peace Grove, Seagram
     Lofts, the Clay & Glass Gallery (25 Caroline St N), the Uptown
     Parkade and the Waterloo Bell public-art piece. */
  function squareBackRow() {
    const flagCA = (fx) => `
      <rect x="${fx - 1.5}" y="238" width="3" height="64" fill="#7d8a99"/>
      <rect x="${fx + 1.5}" y="240" width="34" height="20" fill="#fff"/>
      <rect x="${fx + 1.5}" y="240" width="9" height="20" fill="#d52b1e"/>
      <rect x="${fx + 26.5}" y="240" width="9" height="20" fill="#d52b1e"/>
      <text x="${fx + 18.5}" y="255" text-anchor="middle" font-size="9">🍁</text>`;
    const flagON = (fx) => `
      <rect x="${fx - 1.5}" y="238" width="3" height="64" fill="#7d8a99"/>
      <rect x="${fx + 1.5}" y="240" width="34" height="20" fill="#fff"/>
      <rect x="${fx + 1.5}" y="240" width="34" height="8" fill="#d52b1e"/>
      <circle cx="${fx + 18.5}" cy="254" r="4" fill="#d52b1e" opacity=".8"/>`;
    return `
    <g transform="translate(190 0)">
      <!-- Waterloo City Hall — 100 Regina St S ("City Centre") — round 115: moved to its true spot on the King St S row -->
      <rect x="950" y="300" width="170" height="260" fill="#cdd3da"/>
      <rect x="946" y="292" width="178" height="10" rx="3" fill="#aab2bd"/>
      <rect x="950" y="306" width="170" height="26" fill="#37474f"/>
      <text x="1035" y="317" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9.5" fill="#ffd166">WATERLOO CITY HALL</text>
      <text x="1035" y="328" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#cfd8e3">100 REGINA ST S · CITY CENTRE</text>
      ${[0, 1, 2].map((r) => `<rect x="962" y="${344 + r * 34}" width="146" height="20" rx="3" fill="#9db8cf" stroke="#e8edf2" stroke-width="2"/>${[1, 2, 3, 4, 5, 6, 7].map((c) => `<path d="M${(962 + c * 18.25).toFixed(1)} ${344 + r * 34} V${364 + r * 34}" stroke="#e8edf2" stroke-width="1.2"/>`).join("")}`).join("")}
      <rect x="950" y="444" width="170" height="5" fill="#aab2bd"/>
      <rect x="962" y="480" width="30" height="80" rx="3" fill="#8fa3b8"/>
      <rect x="956" y="472" width="42" height="8" rx="2" fill="#546e7a"/>
      <path d="M977 480 V560" stroke="#e8edf2" stroke-width="1.4"/>
      <circle cx="986" cy="522" r="2" fill="#ffd166"/>
      <rect x="958" y="556" width="38" height="4" rx="2" fill="#aab2bd"/>
      ${flagCA(968)}${flagON(1102)}
      </g>
      <g transform="translate(38 0)">
      <!-- Cenotaph at Peace Grove, near City Hall -->
      <rect x="1098" y="536" width="52" height="24" rx="3" fill="#b9b2c6"/>
      <path d="M1108 536 L1112 486 L1136 486 L1140 536 Z" fill="#9aa2b5"/>
      <rect x="1110" y="478" width="28" height="9" rx="2" fill="#b9b2c6"/>
      <text x="1124" y="514" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#414a5c">CENOTAPH</text>
      <circle cx="1116" cy="526" r="3" fill="#d52b1e"/><circle cx="1124" cy="529" r="3" fill="#d52b1e"/><circle cx="1132" cy="526" r="3" fill="#d52b1e"/>
      </g>
      <g transform="translate(-190 0)">
      <!-- Seagram Lofts -->
      <rect x="1150" y="160" width="160" height="400" fill="#9c6b4f"/>
      <rect x="1146" y="152" width="168" height="10" rx="3" fill="#7d5238"/>
      <!-- round 98: Abe Erb rooftop sign — 15 King St S, the pub named for Waterloo's founder -->
      <rect x="1226" y="140" width="6" height="16" fill="#7d5238"/>
      <rect x="1156" y="112" width="148" height="32" rx="7" fill="#1f4d3a" stroke="#ffd166" stroke-width="2.5"/>
      <text x="1230" y="126" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#ffd166">🍺 ABE ERB</text>
      <text x="1230" y="138" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.2" fill="#e8f5ee">15 KING ST S · CASUAL · CRAFTED · INTENTIONAL</text>
      <rect x="1150" y="168" width="160" height="20" fill="#5d3a28"/>
      <text x="1230" y="182" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#ffd9a0">SEAGRAM LOFTS</text>
      ${[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => `<rect x="${1162 + c * 36}" y="${198 + r * 62}" width="26" height="42" rx="2" fill="#41586e" stroke="#e0d3bd" stroke-width="2"/><path d="M${1175 + c * 36} ${198 + r * 62} V${240 + r * 62}" stroke="#e0d3bd" stroke-width="1.4"/>`).join("")).join("")}
      </g>
      <!-- Clay & Glass Gallery — 25 Caroline St N -->
      <rect x="1320" y="360" width="140" height="200" fill="#8a6a48"/>
      <rect x="1316" y="352" width="148" height="12" rx="3" fill="#6b4f33"/>
      <rect x="1328" y="372" width="124" height="150" rx="4" fill="#bcd9ea" stroke="#6b4f33" stroke-width="4"/>
      ${[1, 2, 3].map((i) => `<path d="M${1328 + i * 31} 372 V522 M1328 ${372 + i * 37.5} H1452" stroke="#6b4f33" stroke-width="2"/>`).join("")}
      <rect x="1330" y="378" width="120" height="15" rx="3" fill="#fffdf5"/>
      <text x="1390" y="389" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#5d4433">CLAY & GLASS GALLERY · 25 CAROLINE ST N</text>
      <!-- Uptown Parkade -->
      <rect x="1700" y="210" width="156" height="350" fill="#b9b2c6"/>
      <rect x="1696" y="202" width="164" height="10" rx="3" fill="#8e8899"/>
      <rect x="1700" y="216" width="156" height="18" fill="#414a5c"/>
      <text x="1778" y="229" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#ffd166">UPTOWN PARKADE</text>
      ${[0, 1, 2, 3].map((r) => {
        const oy = 244 + r * 62;
        return `<rect x="1710" y="${oy}" width="136" height="46" rx="3" fill="#6e6880"/>
          <rect x="${r % 2 ? 1722 : 1790}" y="${oy + 16}" width="34" height="15" rx="5" fill="${["#e5533d", "#4361ee", "#06d6a0", "#ffd166"][r]}"/>
          <circle cx="${r % 2 ? 1730 : 1798}" cy="${oy + 33}" r="4" fill="#2b2d42"/><circle cx="${r % 2 ? 1748 : 1816}" cy="${oy + 33}" r="4" fill="#2b2d42"/>`;
      }).join("")}
      <!-- round 108: "Triad: Dual, Interface and Reunited" — Ann Roberts, 1981, lost-wax bronze;
           the City of Waterloo's FIRST public art commission. Stolen October 29, 2026 from in front
           of the Uptown Parkade, 60 King St S — valued near $175,000, still missing. The plinth
           stands empty: a MISSING poster taped to it, candles kept by the community. -->
      <g>
        <ellipse cx="1720" cy="557" rx="44" ry="5" fill="#3d2417" opacity=".45"/>
        <rect x="1698" y="549" width="44" height="8" rx="2" fill="#7a5c48" stroke="#5d4433" stroke-width="1.2"/>
        <rect x="1704" y="514" width="32" height="35" rx="2" fill="#b9b2c6" stroke="#7d8a99" stroke-width="1.5"/>
        <rect x="1700" y="508" width="40" height="7" rx="2" fill="#cdd3da" stroke="#7d8a99" stroke-width="1"/>
        <text x="1720" y="544" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#414a5c">TRIAD · 1981</text>
        <g transform="rotate(-2 1741 529)">
          <rect x="1726" y="516" width="30" height="26" rx="2" fill="#fffdf5" stroke="#c9c2b8" stroke-width="1"/>
          <text x="1741" y="525" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#d52b1e">MISSING</text>
          <text x="1741" y="532" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.2" fill="#414a5c">TRIAD · ANN ROBERTS</text>
          <text x="1741" y="538" text-anchor="middle" font-family="Arial" font-size="3.8" fill="#414a5c">STOLEN OCT 29 2026</text>
        </g>
        <rect x="1684" y="545" width="5" height="12" rx="1.5" fill="#f2ead6"/>
        <path d="M1686.5 539 q3 4 0 7 q-3 -3 0 -7" fill="#ffb703"/>
        <rect x="1692" y="548" width="4" height="9" rx="1.5" fill="#e8a13c"/>
        <path d="M1694 543 q2.4 3.2 0 5.6 q-2.4 -2.4 0 -5.6" fill="#fb8500"/>
        <text x="1720" y="564" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.6" fill="#f2ead6">🕯️ TRIAD STOLEN · WRPS 519-570-9777 EXT. 6399</text>
      </g>
      <!-- round 107: The Waterloo Bell — Bell for Kepler (Royden Rabinowitch, 2009).
           10 feet of corten steel, 6,750 lbs, asymmetric: head, body and legs slightly
           out of balance "like humans or communities in motion"; barrel-stave seams and
           hoop bands — domestic, agricultural, industrial Waterloo artefacts. -->
      <g>
        <rect x="1496" y="550" width="68" height="10" rx="2" fill="#7a5c48" stroke="#5d4433" stroke-width="1.5"/>
        <path d="M1508 504 h46 v44 h-46 Z" fill="#9c5a33" stroke="#6e3f22" stroke-width="2"/>
        <path d="M1512 460 h38 v44 h-38 Z" fill="#a5623a" stroke="#6e3f22" stroke-width="2"/>
        <path d="M1516 430 h30 v30 h-30 Z" fill="#b06a3e" stroke="#6e3f22" stroke-width="2"/>
        <path d="M1510 500 h50 v6 h-50 Z" fill="#6e4a2a"/><path d="M1508 456 h46 v6 h-46 Z" fill="#6e4a2a"/>
        <path d="M1518 504 v44 M1530 504 v44 M1542 504 v44 M1522 460 v44 M1534 460 v44 M1526 430 v30 M1536 430 v30" stroke="#6e3f22" stroke-width="1.2" opacity=".75"/>
        <path d="M1520 432 Q1531 418 1542 432" fill="none" stroke="#6e4a2a" stroke-width="2.5"/>
        <ellipse cx="1531" cy="548" rx="23" ry="4.5" fill="#3d2417"/>
        <text x="1530" y="558" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.6" fill="#f2ead6">🔔 BELL FOR KEPLER · RABINOWITCH · 2009</text>
      </g>
    </g>`;
  }

  function catNap(x, s = 1) {
    return `<g transform="translate(${x} ${FEET}) scale(${s})">
      <ellipse cx="0" cy="-10" rx="20" ry="11" fill="#e8a13c"/>
      <circle cx="15" cy="-15" r="8" fill="#e8a13c"/>
      <path d="M10 -21 l2 -6 4 5 Z M17 -22 l4 -5 2 6 Z" fill="#e8a13c"/>
      <path d="M-18 -6 q-11 -2 -9 -13" stroke="#e8a13c" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M12 -15 q2 1.5 4 0 M18 -14 q1.5 1 3 0" stroke="#8a5a34" stroke-width="1.5" fill="none"/>
      <path d="M22 -11 l5 1 M22 -9 l5 2" stroke="#fff" stroke-width="1" opacity=".8"/>
      <text x="30" y="-24" font-size="9" fill="#9a8368">z z</text>
    </g>`;
  }

  function tree(x, y, s = 1) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-8" y="-10" width="16" height="70" rx="7" fill="#8d5b4c"/>
      <circle cx="0" cy="-40" r="42" fill="#5fae54"/><circle cx="-30" cy="-16" r="28" fill="#6dbb60"/><circle cx="30" cy="-16" r="28" fill="#6dbb60"/>
    </g>`;
  }

  function stall(x, c1, c2, goods) {
    const y = FEET - 150;
    let stripes = "";
    for (let i = 0; i < 8; i++) {
      stripes += `<path d="M${x - 14 + i * 24} ${y} l24 0 l-8 26 l-16 0 Z" fill="${i % 2 ? c1 : c2}"/>`;
    }
    let produce = "";
    goods.forEach((g, i) => {
      produce += `<text x="${x + 16 + i * 40}" y="${FEET - 46}" font-size="26" text-anchor="middle">${g}</text>
        <rect x="${x + 4 + i * 40}" y="${FEET - 40}" width="30" height="18" rx="4" fill="#c89b6c"/>`;
    });
    return `<g>
      <rect x="${x - 6}" y="${y + 26}" width="8" height="${150 - 26}" fill="#a9825e"/>
      <rect x="${x + 166}" y="${y + 26}" width="8" height="${150 - 26}" fill="#a9825e"/>
      ${stripes}
      <rect x="${x}" y="${FEET - 60}" width="168" height="22" rx="6" fill="#b98a5a"/>
      ${produce}
    </g>`;
  }

  function lamp(x) {
    return `<g><rect x="${x - 3}" y="${FEET - 170}" width="6" height="170" rx="3" fill="#4a4a58"/>
      <circle cx="${x}" cy="${FEET - 178}" r="12" fill="#ffe9a0" stroke="#4a4a58" stroke-width="4"/></g>`;
  }

  function sign(x, label) {
    return `<g><rect x="${x - 4}" y="${FEET - 118}" width="8" height="118" fill="#7a5c48"/>
      <rect x="${x - 92}" y="${FEET - 158}" width="184" height="42" rx="10" fill="#f6ecd9" stroke="#7a5c48" stroke-width="4"/>
      <text x="${x}" y="${FEET - 131}" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="15" fill="#5a4636">${label}</text></g>`;
  }

  function patio(x) {
    return `<g transform="translate(${x} ${FEET})">
      <rect x="-3" y="-84" width="6" height="84" fill="#7a5c48"/>
      <path d="M-40 -84 Q0 -112 40 -84 Z" fill="#e5533d"/>
      <path d="M-40 -84 Q-20 -98 0 -98 Q20 -98 40 -84" stroke="#fff" stroke-width="4" fill="none" opacity=".6"/>
      <ellipse cx="0" cy="-46" rx="24" ry="7" fill="#fff" stroke="#d9c4a4" stroke-width="3"/>
      <rect x="-2.5" y="-46" width="5" height="46" fill="#7a5c48"/>
    </g>`;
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

  /* round 90: 85 Albert St — a proper THREE-storey family house with a warm
     basement rec-room window, so the outside finally matches the floors inside:
     main floor (open-concept kitchen/dining/living), the girls' floor (Emy,
     Vilda & Athena), our floor (Alex & Stella's bedroom + offices) and the
     rec room below. Neighbours 81 & 83 keep their classic two-storey look. */
  function tallHouse85(x, w) {
    const y0 = FEET - 300;                 /* three 100px storeys */
    const cx = x + w / 2;
    const color = "#cfe0f0", roof = "#5a5e7a", doorC = "#2a9d8f";
    let siding = "";
    for (let sy = y0 + 14; sy < FEET - 4; sy += 14) siding += `<path d="M${x + 3} ${sy} h${w - 6}" stroke="rgba(0,0,0,.055)" stroke-width="2"/>`;
    let shingles = "";
    for (let r = 1; r <= 3; r++) {
      const yy = y0 - 64 + r * 16;
      const half = (r * 16 / 64) * (w / 2 + 12);
      shingles += `<path d="M${cx - half + 4} ${yy} h${half * 2 - 8}" stroke="rgba(0,0,0,.14)" stroke-width="2.5"/>`;
    }
    /* upper-storey window (36 x 46) with an optional flower box */
    const upWin = (wx, wy, flowers) => `
      <rect x="${wx}" y="${wy}" width="36" height="46" rx="3" fill="#cfe8f7" stroke="#fff" stroke-width="3.5"/>
      <path d="M${wx + 18} ${wy} v46 M${wx} ${wy + 23} h36" stroke="#fff" stroke-width="2.2"/>
      <path d="M${wx + 5} ${wy + 38} L${wx + 26} ${wy + 8}" stroke="#fff" stroke-width="3.5" opacity=".25" stroke-linecap="round"/>
      <rect x="${wx - 4}" y="${wy + 46}" width="44" height="5" rx="2" fill="#fff" stroke="rgba(0,0,0,.12)" stroke-width="1.2"/>
      ${flowers ? `
      <rect x="${wx - 1}" y="${wy + 51}" width="38" height="9" rx="3" fill="#8a5a44"/>
      <circle cx="${wx + 6}" cy="${wy + 50}" r="4" fill="#ef476f"/><circle cx="${wx + 16}" cy="${wy + 48}" r="4" fill="#ffd166"/><circle cx="${wx + 26}" cy="${wy + 50}" r="4" fill="#9a68e0"/>
      <circle cx="${wx + 2}" cy="${wy + 53}" r="2.8" fill="#5a9e4b"/><circle cx="${wx + 11}" cy="${wy + 55}" r="2.6" fill="#4c8a3f"/><circle cx="${wx + 21}" cy="${wy + 55}" r="2.6" fill="#5a9e4b"/><circle cx="${wx + 30}" cy="${wy + 53}" r="2.8" fill="#4c8a3f"/>` : ""}`;
    /* main-floor window (40 x 54) flanking the front door */
    const gWin = (wx) => `
      <rect x="${wx}" y="472" width="40" height="54" rx="3" fill="#cfe8f7" stroke="#fff" stroke-width="4"/>
      <path d="M${wx + 20} 472 v54 M${wx} 499 h40" stroke="#fff" stroke-width="2.5"/>
      <path d="M${wx + 6} 518 L${wx + 30} 480" stroke="#fff" stroke-width="4" opacity=".25" stroke-linecap="round"/>
      <rect x="${wx - 4}" y="526" width="48" height="6" rx="2" fill="#fff" stroke="rgba(0,0,0,.12)" stroke-width="1.5"/>`;
    return `<g>
      <rect x="${x}" y="${y0}" width="${w}" height="300" fill="${color}"/>
      ${siding}
      <rect x="${x}" y="${y0}" width="${w}" height="7" fill="rgba(0,0,0,.08)"/>
      <path d="M${x - 12} ${y0} L${cx} ${y0 - 64} L${x + w + 12} ${y0} Z" fill="${roof}"/>
      ${shingles}
      <path d="M${x - 12} ${y0} L${cx} ${y0 - 64} L${x + w + 12} ${y0}" stroke="rgba(0,0,0,.15)" stroke-width="3" fill="none"/>
      <rect x="${x + w - 48}" y="${y0 - 54}" width="18" height="42" fill="${roof}"/>
      <path d="M${x + w - 48} ${y0 - 44} h18 M${x + w - 48} ${y0 - 32} h18 M${x + w - 48} ${y0 - 20} h18" stroke="rgba(0,0,0,.18)" stroke-width="2"/>
      <rect x="${x + w - 51}" y="${y0 - 58}" width="24" height="7" rx="2" fill="rgba(0,0,0,.28)"/>
      <circle class="smoke-p" cx="${x + w - 39}" cy="${y0 - 66}" r="5" fill="rgba(255,255,255,.85)"/>
      <circle class="smoke-p s2" cx="${x + w - 43}" cy="${y0 - 78}" r="6.5" fill="rgba(255,255,255,.85)"/>
      <circle class="smoke-p s3" cx="${x + w - 36}" cy="${y0 - 92}" r="5" fill="rgba(255,255,255,.85)"/>
      <!-- floor divider bands: main / girls' floor / our floor -->
      <rect x="${x}" y="358" width="${w}" height="4" fill="rgba(0,0,0,.07)"/>
      <rect x="${x}" y="458" width="${w}" height="4" fill="rgba(0,0,0,.07)"/>
      <text x="${cx}" y="${y0 + 26}" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="15" fill="#5a4636">85</text>
      <!-- third floor — Alex & Stella's offices and our bedroom -->
      ${upWin(x + 23, 300, false)}${upWin(x + 82, 300, false)}${upWin(x + 141, 300, false)}
      <!-- second floor — Emy, Vilda & Athena's rooms, flower boxes out front -->
      ${upWin(x + 23, 386, true)}${upWin(x + 82, 386, true)}${upWin(x + 141, 386, true)}
      <!-- main floor — open-concept kitchen, dining & living -->
      ${gWin(x + 22)}${gWin(x + w - 62)}
      <!-- basement rec-room window, warm and glowing -->
      <path d="M${x + 26} 552 V542 A12 8 0 0 1 ${x + 50} 542 V552 Z" fill="#ffe9a0" stroke="#fff" stroke-width="3" opacity=".92"/>
      <path d="M${x + 38} 536 V552" stroke="#fff" stroke-width="2"/>
      <!-- front door + porch, exactly where it has always been -->
      <rect x="${cx - 20}" y="${FEET - 74}" width="40" height="74" rx="4" fill="${doorC}"/>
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
      </g>
    </g>`;
  }

  /* ----- realistic street furniture ----- */
  function seams(x0, x1) {
    let s = "";
    for (let sx = x0 + 46; sx < x1; sx += 58) {
      s += `<path d="M${sx} 542 L${sx - 3} 586" stroke="rgba(0,0,0,.09)" stroke-width="3"/>`;
    }
    return s;
  }

  function mailbox(x, num) {
    return `<g transform="translate(${x} ${FEET})">
      <rect x="-2.5" y="-34" width="5" height="34" fill="#4a4a58"/>
      <path d="M-13 -34 q0 -12 13 -12 q13 0 13 12 Z" fill="#4361ee"/>
      <rect x="-13" y="-36" width="26" height="4" rx="2" fill="#2b3a67"/>
      <rect x="11" y="-42" width="4" height="10" rx="2" fill="#e5533d"/>
      <text x="0" y="-40" text-anchor="middle" font-size="8" font-weight="bold" fill="#2b3a67">${num}</text>
    </g>`;
  }

  function rack(x) {
    return `<g transform="translate(${x} ${FEET})" stroke="#6b7280" stroke-width="4" fill="none" stroke-linecap="round">
      <path d="M-20 0 v-18 q0 -8 8 -8 h24 q8 0 8 8 v18"/>
      <path d="M-6 0 v-14 M8 0 v-14" stroke-width="3"/>
    </g>`;
  }

  function bin(x) {
    return `<g transform="translate(${x} ${FEET})">
      <ellipse cx="0" cy="1" rx="13" ry="3.5" fill="rgba(0,0,0,.12)"/>
      <path d="M-10 -28 h20 l-2.5 28 h-15 Z" fill="#5a6e5a"/>
      <rect x="-12" y="-32" width="24" height="6" rx="3" fill="#465446"/>
      <path d="M-4 -24 v20 M4 -24 v20" stroke="rgba(255,255,255,.25)" stroke-width="2.5"/>
    </g>`;
  }

  /* road wear-and-tear: manholes, hydrants, crosswalks */
  function streetSign(x, name) {
    return `<g transform="translate(${x} 584)">
      <rect x="-2" y="-58" width="4" height="58" fill="#5a6273"/>
      <rect x="-30" y="-72" width="60" height="16" rx="3" fill="#2d6a4f" stroke="#fff" stroke-width="1.5"/>
      <text x="0" y="-61" text-anchor="middle" font-size="9" font-weight="bold" fill="#fff" font-family="Arial, sans-serif">${name}</text>
    </g>`;
  }

  function roadDetails() {
    let d = "";
    for (const mx of [210, 1180, 2620, 4120]) {
      d += `<ellipse class="manhole" cx="${mx}" cy="616" rx="14" ry="5" fill="#7a7a85"/><ellipse cx="${mx}" cy="616" rx="9" ry="3" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="1.5"/>`;
    }
    for (const hx of [620, 2050, 3560]) {
      d += `<g class="hydrant" transform="translate(${hx} 586)">
        <rect x="-5" y="-18" width="10" height="18" rx="3" fill="#d64545"/>
        <rect x="-8" y="-22" width="16" height="5" rx="2" fill="#b53535"/>
        <circle cx="0" cy="-24" r="3.5" fill="#b53535"/>
        <rect x="-9" y="-12" width="4" height="6" rx="2" fill="#b53535"/>
        <rect x="5" y="-12" width="4" height="6" rx="2" fill="#b53535"/>
      </g>`;
    }
    let stripes = "";
    for (let sx = 0; sx < 5; sx++) {
      stripes += `<rect x="${540 + sx * 24}" y="596" width="12" height="40" rx="2" fill="#fff" opacity=".75"/>`;
    }
    for (const cx of [90, 350, 1050, 1550, 2250, 2950, 3650, 4550]) {
      d += `<path class="crack" d="M${cx} 544 l6 14 l-4 12" stroke="rgba(0,0,0,.08)" stroke-width="2" fill="none"/>`;
    }
    d += `<circle class="steam-p" cx="1178" cy="606" r="5" fill="rgba(255,255,255,.55)"/><circle class="steam-p s2" cx="1184" cy="596" r="4" fill="rgba(255,255,255,.55)"/>`;
    d += `<g class="crosswalk">${stripes}</g>`;
    return d;
  }

  /* round 62: market skateboard + farm carrot crate */
  function roundProps() {
    return `<g transform="translate(2830 ${FEET})"><g class="prop-sway">
        <ellipse cx="0" cy="1" rx="20" ry="4" fill="rgba(0,0,0,.12)"/>
        <rect x="-22" y="-8" width="44" height="6" rx="3" fill="#7a4de8" stroke="#5b36b8" stroke-width="1.5"/>
        <circle cx="-14" cy="0" r="3.5" fill="#2b2d42"/><circle cx="14" cy="0" r="3.5" fill="#2b2d42"/>
        <path d="M-22 -8 q-4 -3 -6 0" stroke="#5b36b8" stroke-width="2" fill="none"/>
      </g></g>
      <g transform="translate(4330 ${FEET})">
        <ellipse cx="0" cy="1" rx="22" ry="4" fill="rgba(0,0,0,.12)"/>
        <rect x="-24" y="-20" width="48" height="20" rx="3" fill="#8a5a44" stroke="#6b4230" stroke-width="2"/>
        <path d="M-24 -12 h48 M-8 -20 v20 M8 -20 v20" stroke="#6b4230" stroke-width="1.5"/>
        <path d="M-14 -20 l4 -14 l4 14 Z" fill="#ef7d2e"/><path d="M-12 -34 q2 -6 6 -2" stroke="#2f6b4f" stroke-width="2" fill="none"/>
        <path d="M2 -20 l4 -12 l4 12 Z" fill="#ef7d2e"/><path d="M4 -32 q3 -5 6 -1" stroke="#2f6b4f" stroke-width="2" fill="none"/>
        <circle cx="18" cy="-24" r="5" fill="#d64545"/><rect x="16" y="-32" width="4" height="6" rx="2" fill="#2f6b4f"/>
      </g>`;
  }

  /* round 63: cinematic realism pass — grain, haze, textures, vignette */
  function cinematicPass() {
    let joints = "";
    for (const [a, b] of [[40, 860], [920, 1840], [1880, 2730], [2770, 3430]]) {
      for (let jx = a; jx <= b; jx += 130) {
        joints += `<path class="joint" d="M${jx} 566 v24" stroke="rgba(0,0,0,.06)" stroke-width="2"/>`;
      }
    }
    let curbs = "";
    for (const [a, b] of [[0, 898], [902, 1858], [1862, 2748], [2752, 3448]]) {
      curbs += `<path d="M${a} 592.5 H${b}" stroke="#fff" stroke-width="1.5" opacity=".28"/>`;
      curbs += `<path d="M${a} 596 H${b}" stroke="rgba(0,0,0,.16)" stroke-width="2"/>`;
    }
    return `<defs>
      <linearGradient id="hzaze" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".16"/>
      </linearGradient>
      <radialGradient id="cvig" cx=".5" cy=".42" r=".78">
        <stop offset=".7" stop-color="#1b2440" stop-opacity="0"/><stop offset="1" stop-color="#1b2440" stop-opacity=".13"/>
      </radialGradient>
      <pattern id="asph" width="46" height="26" patternUnits="userSpaceOnUse">
        <circle cx="6" cy="8" r="1.1" fill="rgba(0,0,0,.10)"/><circle cx="28" cy="18" r="1.3" fill="rgba(255,255,255,.07)"/><circle cx="38" cy="6" r="1" fill="rgba(0,0,0,.08)"/>
      </pattern>
      <filter id="filmGrain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch" result="n"/>
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .5 .5 .5 0 0"/>
      </filter>
    </defs>
    <rect x="0" y="430" width="${W}" height="110" fill="url(#hzaze)" pointer-events="none"/>
    ${joints}${curbs}
    <rect x="0" y="598" width="3450" height="38" fill="url(#asph)" opacity=".55" pointer-events="none"/>
    <rect width="${W}" height="640" fill="url(#cvig)" pointer-events="none"/>
    <g class="cshadow cs1"><ellipse cx="500" cy="604" rx="170" ry="13" fill="#1b2440" opacity=".06"/><ellipse cx="640" cy="590" rx="110" ry="9" fill="#1b2440" opacity=".045"/></g>
    <g class="cshadow cs2"><ellipse cx="2600" cy="610" rx="200" ry="14" fill="#1b2440" opacity=".055"/><ellipse cx="2760" cy="594" rx="120" ry="9" fill="#1b2440" opacity=".04"/></g>
    <rect width="${W}" height="640" filter="url(#filmGrain)" opacity=".045" pointer-events="none"/>`;
  }

  /* round 67: wildflower bloom pass — park + trail detailing */
  function bloomPass() {
    const cols = ["#ef476f", "#ffd166", "#9a68e0", "#e5533d", "#fff"];
    let flowers = "";
    const clusters = [[3520, 596], [3760, 600], [3950, 594], [4120, 602], [4220, 596], [4380, 600]];
    clusters.forEach(([fx, fy], ci) => {
      for (let i = 0; i < 5; i++) {
        const dx = fx + i * 14 - 28, hh = 16 + ((i * 5 + ci * 3) % 10), c = cols[(i + ci) % cols.length];
        flowers += `<path d="M${dx} ${fy} q1 -${hh / 2} 0 -${hh}" stroke="#5f9e54" stroke-width="2" fill="none"/><circle cx="${dx}" cy="${fy - hh - 3}" r="4" fill="${c}"/><circle cx="${dx}" cy="${fy - hh - 3}" r="1.6" fill="#ffd23e"/>`;
      }
    });
    let pebbles = "";
    for (let px = 4520; px < 5240; px += 90) {
      pebbles += `<ellipse cx="${px + (px % 40)}" cy="${560 + (px % 14)}" rx="5" ry="2.5" fill="rgba(0,0,0,.07)"/><ellipse cx="${px + 30}" cy="${570 + (px % 8)}" rx="3.5" ry="2" fill="rgba(0,0,0,.05)"/>`;
    }
    let mush = "";
    for (const [mx, my] of [[3664, 552], [4186, 552], [3884, 556], [4364, 552]]) {
      mush += `<rect x="${mx - 2}" y="${my - 8}" width="4" height="8" rx="2" fill="#f2ead8"/><path d="M${mx - 7} ${my - 8} q7 -9 14 0 Z" fill="#d64545"/><circle cx="${mx - 3}" cy="${my - 11}" r="1.2" fill="#fff"/><circle cx="${mx + 3}" cy="${my - 10}" r="1" fill="#fff"/>`;
    }
    return `<g class="bloom-flowers">${flowers}</g>
    <g transform="translate(3900 ${FEET})"><rect x="-34" y="-16" width="68" height="12" rx="6" fill="#8a5a44"/><ellipse cx="-34" cy="-10" rx="4" ry="6" fill="#6b4230"/><ellipse cx="34" cy="-10" rx="4" ry="6" fill="#6b4230"/><rect x="-28" y="-4" width="8" height="6" rx="3" fill="#6b4230"/><rect x="20" y="-4" width="8" height="6" rx="3" fill="#6b4230"/></g>
    ${mush}${pebbles}
    <g transform="translate(3600 470)"><g class="butterfly bf1"><ellipse class="bfw" cx="-5" cy="0" rx="6" ry="9" fill="#ffd166" opacity=".9"/><ellipse class="bfw" cx="5" cy="0" rx="6" ry="9" fill="#ef476f" opacity=".9"/><rect x="-1.5" y="-6" width="3" height="12" rx="1.5" fill="#5d4433"/></g></g>
    <g transform="translate(4210 452)"><g class="butterfly bf2"><ellipse class="bfw" cx="-5" cy="0" rx="5.5" ry="8" fill="#4cc9f0" opacity=".9"/><ellipse class="bfw" cx="5" cy="0" rx="5.5" ry="8" fill="#9a68e0" opacity=".9"/><rect x="-1.5" y="-5" width="3" height="10" rx="1.5" fill="#5d4433"/></g></g>`;
  }

  function aframe(x, icon) {
    return `<g transform="translate(${x} ${FEET})">
      <ellipse cx="0" cy="1" rx="16" ry="3.5" fill="rgba(0,0,0,.12)"/>
      <path d="M-15 0 L-7 -42 L7 -42 L15 0 Z" fill="#8a5a44"/>
      <rect x="-10" y="-38" width="20" height="26" rx="2" fill="#2b2d42"/>
      <text x="0" y="-20" text-anchor="middle" font-size="14">${icon}</text>
    </g>`;
  }

  function trafficLight(x) {
    return `<g transform="translate(${x} ${FEET})">
      <ellipse cx="0" cy="1" rx="10" ry="3" fill="rgba(0,0,0,.12)"/>
      <rect x="-3" y="-196" width="6" height="196" fill="#4a4a58"/>
      <rect x="-15" y="-198" width="30" height="72" rx="9" fill="#2b2d42" stroke="#1a1c2e" stroke-width="2"/>
      <circle class="tl-r" cx="0" cy="-182" r="8" fill="#e5533d"/>
      <circle class="tl-y" cx="0" cy="-162" r="8" fill="#ffd166"/>
      <circle class="tl-g" cx="0" cy="-142" r="8" fill="#06d6a0"/>
      <rect x="-19" y="-124" width="38" height="7" rx="3" fill="#4a4a58"/>
    </g>`;
  }

  /* round 85: the REAL Carnegie Library — 40 Albert St. Two storeys of red
     pressed brick from Milton with Credit Valley sandstone, Classical
     Revival by architect Charles Moogk. Andrew Carnegie's $10,000 grant,
     asked for by Mayor David Bean; cornerstone laid Nov 12, 1903 bearing
     "Carnegie" and "1903"; opened to the public Nov 1, 1905. Front steps
     lift the entrance well above street level; stained glass east of the
     door; bronze honour roll; deep eaves on rafters with a dentil cornice;
     metal roof and a north chimney. It stands behind Carnegie Green, just
     like the real building overlooks the Albert & Dorset delta. */
  function carnegieLibrary(x) {
    const w = 224;
    const brick = "#b0503a", sand = "#e9dfc6", sandDark = "#cfc3a4", roofC = "#6e7686";
    let seams = "";
    for (let yy = 345; yy < 538; yy += 8) seams += `<path d="M${x} ${yy} H${x + w}" stroke="rgba(70,25,15,.13)" stroke-width="1"/>`;
    const win = (wx, wy, ww, wh) => `
      <rect x="${wx - 3}" y="${wy - 6}" width="${ww + 6}" height="6" fill="${sand}"/>
      <rect x="${wx - 2}" y="${wy - 3}" width="${ww + 4}" height="3" fill="rgba(0,0,0,.12)"/>
      <rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="#9db8cf" stroke="${sand}" stroke-width="2.5"/>
      <path d="M${wx + ww / 2} ${wy} V${wy + wh}" stroke="${sand}" stroke-width="1.4" opacity=".8"/>
      <rect x="${wx - 4}" y="${wy + wh}" width="${ww + 8}" height="5" fill="${sand}"/>`;
    return `<g>
      <ellipse cx="${x + w / 2}" cy="${FEET + 2}" rx="${w / 2 + 10}" ry="8" fill="rgba(0,0,0,.10)"/>
      <!-- north chimney -->
      <rect x="${x + 184}" y="272" width="18" height="46" fill="${brick}" stroke="rgba(70,25,15,.3)" stroke-width="1.5"/>
      <rect x="${x + 181}" y="268" width="24" height="6" rx="2" fill="${sandDark}"/>
      <!-- metal roof, deep eaves on rafters, dentil cornice -->
      <path d="M${x - 6} 324 L${x + 12} 302 H${x + w - 12} L${x + w + 6} 324 Z" fill="${roofC}"/>
      <path d="M${x + 2} 318 H${x + w - 2} M${x + 8} 311 H${x + w - 8} M${x + 13} 305 H${x + w - 13}" stroke="#59616e" stroke-width="1.6"/>
      <path d="M${x + 12} 302 H${x + w - 12}" stroke="#8b93a1" stroke-width="2"/>
      <rect x="${x - 10}" y="316" width="${w + 20}" height="8" fill="${sand}"/>
      ${Array.from({ length: 22 }, (_, i) => `<rect x="${x - 8 + i * 11}" y="324" width="5" height="5" fill="#8a6a48"/>`).join("")}
      ${Array.from({ length: 32 }, (_, i) => `<rect x="${x - 5 + i * 7}" y="329" width="3.5" height="4" fill="${sand}"/>`).join("")}
      <rect x="${x - 4}" y="333" width="${w + 8}" height="8" fill="${sandDark}"/>
      <!-- ornamental pediment over the front entrance -->
      <path d="M${x + 66} 316 L${x + 112} 286 L${x + 158} 316 Z" fill="${sand}"/>
      <path d="M${x + 78} 312 L${x + 112} 292 L${x + 146} 312 Z" fill="${brick}"/>
      <circle cx="${x + 112}" cy="305" r="4" fill="${sand}" opacity=".9"/>
      <!-- walls: red pressed brick -->
      <rect x="${x}" y="341" width="${w}" height="199" fill="${brick}"/>
      ${seams}
      <!-- above-ground sandstone foundation -->
      <rect x="${x - 3}" y="540" width="${w + 6}" height="20" fill="${sandDark}"/>
      ${Array.from({ length: 14 }, (_, i) => `<path d="M${x + 4 + i * 16} 540 V560" stroke="rgba(90,70,40,.25)" stroke-width="1.4"/>`).join("")}
      <!-- storey divider -->
      <rect x="${x - 2}" y="432" width="${w + 4}" height="6" fill="${sand}"/>
      <!-- central-bay pilasters with capitals -->
      <rect x="${x + 70}" y="341" width="8" height="199" fill="${sand}" opacity=".92"/>
      <rect x="${x + 146}" y="341" width="8" height="199" fill="${sand}" opacity=".92"/>
      <rect x="${x + 68}" y="341" width="12" height="7" fill="${sandDark}"/>
      <rect x="${x + 144}" y="341" width="12" height="7" fill="${sandDark}"/>
      <!-- second-storey windows: symmetric tripartite -->
      ${win(x + 28, 360, 24, 50)}${win(x + 100, 360, 24, 50)}${win(x + 172, 360, 24, 50)}
      <!-- first floor: west window, stained glass east of the door, east window -->
      ${win(x + 16, 452, 26, 72)}
      <g><!-- the stained-glass window -->
        <path d="M${x + 158} 520 V470 A11 11 0 0 1 ${x + 180} 470 V520 Z" fill="#31456e" stroke="${sand}" stroke-width="2.5"/>
        <path d="M${x + 169} 462 V520 M${x + 158} 486 H${x + 180} M${x + 158} 504 H${x + 180}" stroke="${sand}" stroke-width="1.4"/>
        <path d="M${x + 160} 472 A9 9 0 0 1 ${x + 168} 464 L${x + 168} 484 H${x + 160} Z" fill="#d52b1e" opacity=".85"/>
        <path d="M${x + 170} 464 A9 9 0 0 1 ${x + 178} 472 V484 H${x + 170} Z" fill="#ffd166" opacity=".85"/>
        <rect x="${x + 160}" y="488" width="8" height="14" fill="#4361ee" opacity=".8"/>
        <rect x="${x + 171}" y="488" width="8" height="14" fill="#06d6a0" opacity=".75"/>
        <rect x="${x + 160}" y="506" width="8" height="12" fill="#ffd166" opacity=".8"/>
        <rect x="${x + 171}" y="506" width="8" height="12" fill="#d52b1e" opacity=".8"/>
      </g>
      ${win(x + 182, 452, 24, 72)}
      <!-- entrance: frieze, sandstone surround, double doors -->
      <rect x="${x + 84}" y="446" width="56" height="14" rx="2" fill="${sand}"/>
      <text x="${x + 112}" y="456" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="6.5" fill="#5d4433">CARNEGIE LIBRARY</text>
      <rect x="${x + 90}" y="462" width="44" height="70" fill="${sand}"/>
      <rect x="${x + 94}" y="466" width="36" height="66" fill="#3c2f28"/>
      <path d="M${x + 112} 466 V532" stroke="${sand}" stroke-width="2"/>
      <rect x="${x + 97}" y="469" width="12" height="18" rx="2" fill="#9db8cf" opacity=".85"/>
      <rect x="${x + 115}" y="469" width="12" height="18" rx="2" fill="#9db8cf" opacity=".85"/>
      <circle cx="${x + 108}" cy="502" r="1.8" fill="#ffd166"/><circle cx="${x + 116}" cy="502" r="1.8" fill="#ffd166"/>
      <!-- front steps: the entrance sits well above street level -->
      ${[0, 1, 2, 3].map((i) => `<rect x="${x + 88 - i * 6}" y="${532 + i * 7}" width="${48 + i * 12}" height="7" fill="${i % 2 ? sandDark : sand}"/>`).join("")}
      <!-- bronze honour roll on the south façade -->
      <rect x="${x + 48}" y="476" width="20" height="34" rx="2" fill="#7a5c3a" stroke="#5d4433" stroke-width="1.5"/>
      <text x="${x + 58}" y="488" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.2" fill="#f2e2c4">HONOUR</text>
      <text x="${x + 58}" y="496" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.2" fill="#f2e2c4">ROLL</text>
      <text x="${x + 58}" y="505" text-anchor="middle" font-family="Arial" font-size="3.2" fill="#e8dcc8">IN MEMORIAM</text>
      <!-- address plate -->
      <rect x="${x + 150}" y="538" width="46" height="14" rx="2" fill="${sand}" stroke="${sandDark}" stroke-width="1"/>
      <text x="${x + 173}" y="547.5" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#5d4433">40 ALBERT ST</text>
      <!-- cornerstone at the south-east corner: "Carnegie" + "1903" -->
      <rect x="${x + 204}" y="528" width="18" height="24" fill="${sand}" stroke="${sandDark}" stroke-width="1.5"/>
      <text x="${x + 213}" y="538" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="3.8" fill="#5d4433">CARNEGIE</text>
      <text x="${x + 213}" y="546" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="4.4" fill="#5d4433">1903</text>
    </g>`;
  }

  function gazebo(x) {
    return `<g transform="translate(${x} ${FEET})">
      <ellipse cx="0" cy="2" rx="56" ry="9" fill="#c9c2b8"/>
      <rect x="-44" y="-92" width="8" height="92" fill="#fff"/>
      <rect x="36" y="-92" width="8" height="92" fill="#fff"/>
      <rect x="-6" y="-92" width="12" height="92" fill="#fff" opacity=".55"/>
      <path d="M-52 -92 L0 -132 L52 -92 Z" fill="#8a5a44"/>
      <rect x="-54" y="-96" width="108" height="9" rx="4" fill="#a9825e"/>
      <circle cx="0" cy="-134" r="6" fill="#ffd166"/>
      <rect x="-22" y="-34" width="44" height="8" rx="4" fill="#a9825e"/>
    </g>`;
  }

  function bench(x) {
    return `<g transform="translate(${x} ${FEET})">
      <rect x="-26" y="-30" width="52" height="8" rx="4" fill="#a9825e"/>
      <rect x="-26" y="-48" width="52" height="8" rx="4" fill="#a9825e"/>
      <rect x="-24" y="-22" width="7" height="22" fill="#7a5c48"/>
      <rect x="17" y="-22" width="7" height="22" fill="#7a5c48"/>
      <rect x="-24" y="-48" width="6" height="26" fill="#7a5c48"/>
      <rect x="18" y="-48" width="6" height="26" fill="#7a5c48"/>
    </g>`;
  }

  function pigeon(x, id) {
    return `<g transform="translate(${x} ${FEET - 2})"><g id="${id}" class="pigeon">
      <ellipse cx="0" cy="-8" rx="9" ry="6" fill="#8b8fa3"/>
      <path d="M-8 -8 q-6 -2 -8 2" stroke="#6f7387" stroke-width="2" fill="none"/>
      <circle cx="8" cy="-14" r="4.5" fill="#6f7387"/>
      <circle cx="9.5" cy="-15" r="1" fill="#fff"/>
      <path d="M12 -14 l5 1.5 l-5 1.5 Z" fill="#e8a13c"/>
      <path d="M-2 -3 l0 4 M3 -3 l0 4" stroke="#e8a13c" stroke-width="1.5"/>
    </g></g>`;
  }

  function newsrack(x) {
    return `<g transform="translate(${x} ${FEET})">
      <rect x="-3" y="-58" width="6" height="58" fill="#4a4a58"/>
      <rect x="-24" y="-96" width="48" height="42" rx="5" fill="#2b3a67"/>
      <rect x="-19" y="-91" width="17" height="24" rx="2" fill="#f5f2ec" transform="rotate(-3 -10 -79)"/>
      <rect x="2" y="-91" width="17" height="24" rx="2" fill="#fff" transform="rotate(2 10 -79)"/>
      <path d="M-16 -86 h11 M-16 -82 h11 M-16 -78 h9" stroke="#9a94a8" stroke-width="1.5"/>
      <path d="M5 -86 h11 M5 -82 h11 M5 -78 h8" stroke="#9a94a8" stroke-width="1.5"/>
      <text x="0" y="-60" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#ffd166">UPTOWN TIMES</text>
      <ellipse cx="0" cy="2" rx="12" ry="3" fill="rgba(0,0,0,.12)"/>
    </g>`;
  }

  function balloonStand(x) {
    return `<g transform="translate(${x} ${FEET})">
      <path d="M-14 -52 q-8 -34 -18 -44 M0 -52 q0 -36 4 -50 M14 -52 q10 -30 18 -40" stroke="#c9b896" stroke-width="2" fill="none"/>
      <ellipse cx="-34" cy="-108" rx="14" ry="17" fill="#ef476f"/><ellipse cx="4" cy="-114" rx="14" ry="17" fill="#ffd166"/><ellipse cx="34" cy="-104" rx="14" ry="17" fill="#4cc9f0"/>
      <path d="M-34 -91 l0 6 M4 -97 l0 8 M34 -87 l0 8" stroke="#fff" stroke-width="1.5"/>
      <path d="M-38 -114 q4 -6 10 -4 M0 -120 q4 -6 10 -4 M30 -110 q4 -6 10 -4" stroke="rgba(255,255,255,.55)" stroke-width="2.5" fill="none"/>
      <rect x="-16" y="-52" width="32" height="34" rx="8" fill="#588157"/>
      <circle cx="0" cy="-62" r="11" fill="#f6c39f"/>
      <path d="M-11 -66 Q0 -76 11 -66 Q0 -70 -11 -66 Z" fill="#4a4a58"/>
      <path d="M-16 -44 q-10 6 -12 14 M16 -44 q10 6 12 14" stroke="#f6c39f" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="-10" y="-18" width="8" height="18" fill="#4361ee"/><rect x="2" y="-18" width="8" height="18" fill="#4361ee"/>
      <ellipse cx="0" cy="2" rx="16" ry="3.5" fill="rgba(0,0,0,.12)"/>
    </g>`;
  }

  function butterfly(x, y, c, delay) {
    return `<g transform="translate(${x} ${y})"><g class="bfly" style="animation-delay:${delay}s">
      <path d="M0 0 q-9 -8 -7 -16 q8 -2 9 10 q1 -12 9 -10 q2 8 -7 16 Z" fill="${c}" opacity=".9"/>
      <rect x="-1" y="-2" width="2" height="9" rx="1" fill="#4a4a58"/>
    </g></g>`;
  }

  function crosswalk(x) {
    let s = `<g class="crosswalk">`;
    for (let i = 0; i < 6; i++) s += `<rect x="${x + i * 13}" y="595" width="7" height="40" rx="2" fill="#fff" opacity=".85"/>`;
    return s + `</g>`;
  }

  function manhole(x) {
    return `<g><ellipse cx="${x}" cy="614" rx="15" ry="5.5" fill="#5f6377"/><ellipse cx="${x}" cy="613" rx="10" ry="3.5" fill="none" stroke="#8b8fa3" stroke-width="1.5"/></g>`;
  }

  function car(x, c) {
    return `<g transform="translate(${x} 0)">
      <ellipse cx="49" cy="630" rx="52" ry="4.5" fill="rgba(0,0,0,.14)"/>
      <rect x="0" y="598" width="98" height="24" rx="10" fill="${c}"/>
      <path d="M20 598 q8 -17 29 -17 q21 0 29 17 Z" fill="${c}"/>
      <rect x="26" y="586" width="19" height="12" rx="3" fill="#cfe8f7"/>
      <rect x="50" y="586" width="19" height="12" rx="3" fill="#cfe8f7"/>
      <path d="M48 586 v12" stroke="rgba(0,0,0,.22)" stroke-width="2"/>
      <path d="M30 606 h38" stroke="rgba(0,0,0,.16)" stroke-width="2"/>
      <rect x="90" y="603" width="7" height="6" rx="2.5" fill="#ffe9a0"/>
      <rect x="1" y="603" width="6" height="6" rx="2.5" fill="#e5533d"/>
      <rect x="40" y="614" width="18" height="6" rx="2" fill="#fff" stroke="rgba(0,0,0,.25)" stroke-width="1"/>
      <circle cx="24" cy="622" r="9" fill="#33303e"/><circle cx="24" cy="622" r="4" fill="#8a8a99"/>
      <circle cx="74" cy="622" r="9" fill="#33303e"/><circle cx="74" cy="622" r="4" fill="#8a8a99"/>
    </g>`;
  }

  /* high wispy clouds on their own parallax layer (drift slower than the world) */
  function parallaxFar() {
    let wisps = "";
    for (const px of [150, 900, 1650, 2400, 3150, 3900, 4650, 5400, 6150, 6800]) {
      const py = 46 + (px % 55);
      wisps += `<g fill="#fff" opacity=".5"><ellipse cx="${px}" cy="${py}" rx="38" ry="9"/><ellipse cx="${px + 26}" cy="${py - 8}" rx="22" ry="7"/><ellipse cx="${px - 22}" cy="${py - 5}" rx="16" ry="5.5"/></g>`;
    }
    return `<g id="par-far">${wisps}</g>`;
  }

  /* distant tower silhouettes on a mid-parallax layer (between clouds and skyline) */
  function parallaxMid() {
    let t = "";
    for (const [x, w, h] of [[60, 46, 120], [240, 38, 88], [430, 52, 148], [660, 40, 96], [880, 48, 132], [1120, 38, 84], [1330, 54, 156], [1580, 42, 100], [1800, 48, 124]]) {
      const y = 486 - h;
      t += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#aab9d6"/>`;
      t += `<rect x="${x + w * 0.32}" y="${y - 14}" width="${w * 0.36}" height="14" rx="2" fill="#aab9d6"/>`;
    }
    t += `<circle class="avlight" cx="456" cy="${486 - 148 - 18}" r="2.6" fill="#ff4d4d"/><circle class="avlight a2" cx="1357" cy="${486 - 156 - 18}" r="2.6" fill="#ff4d4d"/>`;
    return `<g id="par-mid" opacity=".34">${t}</g>`;
  }

  /* spring petals drifting through town (hidden during Winterloo) */
  function seasonalPetals() {
    let p = "";
    const spots = [[380, 200], [760, 170], [1350, 210], [1980, 180], [2600, 205], [3240, 175], [3860, 200], [4380, 185]];
    spots.forEach(([px, py], i) => {
      p += `<ellipse class="petal" cx="${px}" cy="${py}" rx="4.5" ry="2.6" fill="#ffb7c9" style="animation-delay:${-(i * 0.9)}s"/>`;
    });
    return `<g id="petal-fall">${p}</g>`;
  }

  function hills() {
    return `<g opacity=".32"><path d="M0 486 Q500 408 1100 472 Q1700 530 2300 462 Q2900 402 3500 470 Q4100 528 4700 460 Q5000 428 5300 468 V640 H0 Z" fill="#7fae92"/><path d="M0 512 Q700 452 1500 502 Q2400 552 3300 496 Q4300 448 5300 500 V640 H0 Z" fill="#9cc4a8"/></g>`;
  }
  function atmosphere() {
    return `<defs>
      <linearGradient id="atmoTop" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffdf9e" stop-opacity=".16"/>
        <stop offset=".4" stop-color="#ffdf9e" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="atmoBot" x1="0" y1="0" x2="0" y2="1">
        <stop offset=".82" stop-color="#1b2440" stop-opacity="0"/>
        <stop offset="1" stop-color="#1b2440" stop-opacity=".13"/>
      </linearGradient>
    </defs>
    <rect width="${W}" height="640" fill="url(#atmoTop)" pointer-events="none"/>
    <rect width="${W}" height="640" fill="url(#atmoBot)" pointer-events="none"/>
    <g class="sunrays" fill="#fff" opacity=".05">
      <polygon points="300,0 420,0 180,640 20,640"/>
      <polygon points="560,0 640,0 420,640 300,640"/>
    </g>`;
  }

  function skyline() {
    let t = `<g opacity=".5">`;
    for (const [x, w, h] of [[1950, 84, 200], [2090, 70, 160], [2560, 64, 150], [2980, 76, 170], [3620, 60, 130]]) {
      const y = 540 - h;
      t += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#93a7cc" rx="4"/>`;
      for (let wy = y + 16; wy < 516; wy += 30) {
        for (let wx = x + 10; wx < x + w - 12; wx += 22) {
          t += `<rect x="${wx}" y="${wy}" width="10" height="14" fill="#c3d2ec"/>`;
        }
      }
    }
    for (let x = 30; x < 880; x += 95) {
      t += `<circle cx="${x}" cy="452" r="48" fill="#a8cf9f"/>`;
    }
    return t + `</g>`;
  }

  /* ---------------- world assembly ---------------- */
  /* ---------------- winter holiday decor ---------------- */
  function wreath(cx, cy, r = 10) {
    return `<g transform="translate(${cx} ${cy})"><circle r="${r}" fill="none" stroke="#2f6b4f" stroke-width="${(r * 0.6).toFixed(1)}"/><circle cx="${(-r * 0.6).toFixed(1)}" cy="${(-r * 0.6).toFixed(1)}" r="2.2" fill="#e5533d"/><circle cx="${(r * 0.7).toFixed(1)}" cy="${(-r * 0.4).toFixed(1)}" r="2.2" fill="#ffd166"/><circle cx="0" cy="${(r * 0.8).toFixed(1)}" r="2.2" fill="#e5533d"/><path d="M-5 ${r + 1} L0 ${r - 2} L5 ${r + 1} L3 ${r + 6} L-3 ${r + 6} Z" fill="#e5533d"/></g>`;
  }
  function holidayAlbert() {
    const cols = ["#ffd166", "#ef476f", "#06d6a0", "#4cc9f0"];
    let bulbs = "";
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      const lx = (1 - t) * (1 - t) * 125 + 2 * (1 - t) * t * 332 + t * t * 540;
      const ly = (1 - t) * (1 - t) * 302 + 2 * (1 - t) * t * 360 + t * t * 302;
      bulbs += `<circle class="hbulb" cx="${lx.toFixed(1)}" cy="${(ly + 5).toFixed(1)}" r="3.5" fill="${cols[i % 4]}"/>`;
    }
    return `${wreath(125, FEET - 50)}${wreath(325, FEET - 50)}${wreath(540, FEET - 50)}
      <path d="M125 302 Q332 360 540 302" stroke="#2f6b4f" stroke-width="2.5" fill="none"/>${bulbs}`;
  }
  function holidayKing() {
    const cols = ["#ffd166", "#ef476f", "#06d6a0", "#4cc9f0"];
    let s = "";
    [160, 480, 700, 930].forEach((dx) => { s += wreath(dx, FEET - 48, 9); });
    [[305, 94, 300], [484, 170, 330], [625, 85, 310], [680, 100, 310], [820, 100, 340], [895, 100, 300]].forEach(([sx, sw, sh], k) => {
      const yy = FEET - sh + 76;
      s += `<path d="M${sx + 10} ${yy} Q${sx + sw / 2} ${yy + 16} ${sx + sw - 10} ${yy}" stroke="#2f6b4f" stroke-width="2" fill="none"/>`;
      for (let i = 1; i <= 5; i++) {
        const t = i / 6;
        const lx = (1 - t) * (1 - t) * (sx + 10) + 2 * (1 - t) * t * (sx + sw / 2) + t * t * (sx + sw - 10);
        const ly = (1 - t) * (1 - t) * yy + 2 * (1 - t) * t * (yy + 16) + t * t * yy;
        s += `<circle class="hbulb" cx="${lx.toFixed(1)}" cy="${(ly + 4).toFixed(1)}" r="3" fill="${cols[(i + k) % 4]}"/>`;
      }
    });
    s += `<g transform="translate(900 ${FEET})"> <!-- holiday market stall -->
      <rect x="-48" y="-64" width="96" height="64" rx="6" fill="#8a5a44" stroke="#6b4230" stroke-width="3"/>
      <path d="M-56 -64 L0 -100 L56 -64 Z" fill="#d64545"/>
      ${Array.from({ length: 5 }, (_, i) => `<path d="M${-44 + i * 18} -64 l18 0 l-3 9 l-12 0 Z" fill="${i % 2 ? "#fff" : "#2f6b4f"}"/>`).join("")}
      <rect x="-40" y="-50" width="80" height="24" rx="5" fill="#fffdf5" stroke="rgba(0,0,0,.15)" stroke-width="2"/>
      <text x="0" y="-33" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9.5" fill="#b04a80">HOLIDAY MARKET</text>
      <text x="0" y="-6" text-anchor="middle" font-size="16">🎁</text>
      <circle cx="-30" cy="-10" r="7" fill="#4361ee"/><circle cx="30" cy="-10" r="7" fill="#06d6a0"/>
      <path d="M-37 -10 h14 M-30 -17 v14 M23 -10 h14 M30 -17 v14" stroke="#ffd166" stroke-width="2.5"/>
    </g>`;
    return s;
  }

  function buildWorld() {
    const st = GameAPI.state;
    let sky = `
    <defs>
      <linearGradient id="wsky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#aee0ff"/><stop offset=".7" stop-color="#eaf7ff"/><stop offset="1" stop-color="#fff6e8"/>
      </linearGradient>
      <radialGradient id="sunglow"><stop offset="0" stop-color="#ffd166" stop-opacity=".55"/><stop offset="1" stop-color="#ffd166" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="${W}" height="640" fill="url(#wsky)"/>
    <circle cx="3450" cy="90" r="96" fill="url(#sunglow)"/>
    <circle class="sun-pulse" cx="3450" cy="90" r="46" fill="#ffd166"/>`;
    sky += `<g class="clouds">`;
    for (const cx of [200, 700, 1250, 1900, 2500, 3100, 3700, 4200]) {
      sky += `<g fill="#fff" opacity=".9"><ellipse cx="${cx}" cy="${70 + (cx % 50)}" rx="46" ry="16"/><ellipse cx="${cx + 34}" cy="${58 + (cx % 50)}" rx="28" ry="12"/><ellipse cx="${cx - 30}" cy="${64 + (cx % 50)}" rx="22" ry="10"/></g>`;
    }
    sky += `</g>`;
    sky += `<g stroke="#5a6b7a" stroke-width="2.5" fill="none" opacity=".65" stroke-linecap="round">
      <path d="M1150 132 q8 -9 16 0 q8 -9 16 0"/>
      <path d="M1215 156 q6 -7 12 0 q6 -7 12 0"/>
      <path d="M2960 108 q8 -9 16 0 q8 -9 16 0"/>
      <path d="M3900 150 q6 -7 12 0 q6 -7 12 0"/>
    </g>`;
    sky += `<g class="birds" stroke="#5a6b7a" stroke-width="2.5" fill="none" opacity=".7" stroke-linecap="round">
      <path d="M820 96 q8 -9 16 0 q8 -9 16 0"/>
      <path d="M880 116 q6 -7 12 0 q6 -7 12 0"/>
      <path d="M770 128 q6 -7 12 0 q6 -7 12 0"/>
    </g>`;

    /* --- district 0: Albert Street — home sweet home --- */
    let albert = `
    <rect x="0" y="540" width="900" height="52" fill="#d5d0c8"/>
    <rect x="0" y="586" width="900" height="6" fill="#b5afa6"/>
    <rect x="0" y="592" width="900" height="48" fill="#9a94a8"/>
    <path d="M0 616 L900 616" stroke="#fff" stroke-width="5" stroke-dasharray="24 18"/>
    <rect x="655" y="540" width="245" height="52" fill="#8fd07c"/>
    ${carnegieLibrary(656)}
    <!-- round 116: Wilfrid Laurier University takes the west end of Albert St —
         the Science Building (75 University Ave W) + the Science Research Centre
         anchor the campus green where the old 81/83 houses stood -->
    <rect x="16" y="540" width="396" height="52" fill="#8fd07c"/>
    <g transform="translate(64 ${FEET})"> <!-- campus monument sign — Laurier gold on black -->
      <ellipse cx="0" cy="1" rx="30" ry="4" fill="rgba(0,0,0,.12)"/>
      <rect x="-34" y="-58" width="68" height="58" rx="6" fill="#1c1c1c" stroke="#ffd200" stroke-width="3"/>
      <text x="0" y="-42" text-anchor="middle" font-size="13">🎓</text>
      <text x="0" y="-30" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#ffd200">WILFRID</text>
      <text x="0" y="-22" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#ffd200">LAURIER</text>
      <text x="0" y="-12" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#fff">UNIVERSITY</text>
      <rect x="-30" y="-8" width="60" height="7" rx="2" fill="#ffd200"/>
      <text x="0" y="-2.6" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="3.8" fill="#1c1c1c">75 UNIVERSITY AVE W</text>
    </g>
    <g> <!-- Science Building — construction began 1993, opened January 1995; heads the Faculty of Science -->
      <rect x="140" y="196" width="186" height="364" fill="#9c6b4f"/>
      <rect x="134" y="186" width="198" height="12" rx="3" fill="#7d5238"/>
      <rect x="140" y="204" width="186" height="26" fill="#2b2b2b"/>
      <text x="233" y="215" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#ffd200">🎓 SCIENCE BUILDING</text>
      <text x="233" y="226" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5.5" fill="#e8e0c9">FACULTY OF SCIENCE · 75 UNIVERSITY AVE W</text>
      ${[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => `<rect x="${152 + c * 34}" y="${244 + r * 56}" width="26" height="40" rx="2" fill="#41586e" stroke="#e0d3bd" stroke-width="2"/><path d="M${165 + c * 34} ${244 + r * 56} V${284 + r * 56}" stroke="#e0d3bd" stroke-width="1.2"/>`).join("")).join("")}
      <rect x="196" y="478" width="74" height="10" rx="3" fill="#ffd200"/>
      <text x="233" y="486" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#1c1c1c">WELCOME</text>
      <rect x="204" y="490" width="58" height="70" rx="4" fill="#2b2b2b"/>
      <rect x="210" y="496" width="46" height="50" rx="3" fill="#cfe8f7"/>
      <path d="M233 496 V546" stroke="#2b2b2b" stroke-width="2"/>
      <text x="118" y="${FEET - 6}" font-size="12">🚶</text><text x="420" y="${FEET - 4}" font-size="11">🎒</text>
    </g>
    <g> <!-- Science Research Centre — the four-storey research building next door (2004) -->
      <rect x="340" y="272" width="64" height="16" rx="4" fill="#1c1c1c"/>
      <text x="372" y="283" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#ffd200">SRC · 2004</text>
      <rect x="336" y="292" width="72" height="268" fill="#8a94a6"/>
      ${[0, 1, 2, 3].map((r) => `<rect x="344" y="${312 + r * 58}" width="56" height="40" rx="2" fill="#41586e" stroke="#dfe6ee" stroke-width="2"/>`).join("")}
    </g>
    <g><rect x="105" y="268" width="40" height="32" rx="4" fill="#8a6f5a"/><path d="M105 268 L125 252 L145 268 Z" fill="#6f5644"/><path d="M112 300 v12 M138 300 v12" stroke="#6f5644" stroke-width="4"/><path d="M105 278 h40 M105 288 h40" stroke="rgba(0,0,0,.15)" stroke-width="2"/></g>
    <path d="M325 296 v-36 M311 268 h28 M315 278 h20" stroke="#5a6273" stroke-width="3" fill="none"/>
    ${tallHouse85(440, 200)}
    ${tree(112, FEET - 60, .8)}${tree(425, FEET - 60, .75)}${tree(668, FEET - 60, .9)}
    ${lamp(300)}
    <path d="M430 428 Q549 474 668 430" stroke="#4a4a58" stroke-width="2" fill="none"/>
    ${Array.from({ length: 9 }, (_, i) => {
      const t = (i + 1) / 10;
      const lx = (1 - t) * (1 - t) * 430 + 2 * (1 - t) * t * 549 + t * t * 668;
      const ly = (1 - t) * (1 - t) * 428 + 2 * (1 - t) * t * 474 + t * t * 430;
      const cols = ["#ffd166", "#ef476f", "#06d6a0", "#4cc9f0"];
      return `<circle class="bulb" cx="${lx.toFixed(1)}" cy="${(ly + 6).toFixed(1)}" r="3.5" fill="${cols[i % 4]}"/>`;
    }).join("")}
    ${bench(700)}
    ${gazebo(790)}
    ${sign(852, "CARNEGIE GREEN")}
    <g><rect x="816" y="450" width="72" height="19" rx="4" fill="#2f6b4f" stroke="#fff" stroke-width="2"/><text x="852" y="463.5" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#fff">ALBERT ST</text></g>
    ${seams(0, 900)}
    ${crosswalk(826)}${manhole(200)}
    ${mailbox(652, "85")}
    ${rack(796)}${bin(445)}
    <g transform="translate(566 ${FEET})"> <!-- little library box -->
      <rect x="-14" y="-42" width="28" height="42" rx="4" fill="#8a5a44" stroke="#6b4230" stroke-width="3"/>
      <rect x="-10" y="-36" width="20" height="15" rx="2" fill="#cfe8f7"/>
      <rect x="-8" y="-33" width="7" height="10" fill="#e5533d"/><rect x="1" y="-33" width="7" height="10" fill="#06d6a0"/>
      <rect x="-10" y="-16" width="20" height="11" rx="2" fill="#f2ead8"/>
      <text x="0" y="-8" text-anchor="middle" font-size="5.5" fill="#7a5c3e">FREE BOOKS</text>
    </g>
    <g transform="translate(604 ${FEET})"> <!-- Waterloo Public Library wayfinding pylon — 35 Albert St -->
      <ellipse cx="0" cy="1" rx="12" ry="3" fill="rgba(0,0,0,.12)"/>
      <rect x="-2.5" y="-96" width="5" height="96" fill="#4a4a58"/>
      <rect x="-13" y="-104" width="26" height="52" rx="4" fill="#1f6f54" stroke="#124a37" stroke-width="2"/>
      <text x="0" y="-90" text-anchor="middle" font-size="11">📚</text>
      <text x="0" y="-81" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.8" fill="#fff">WATERLOO</text>
      <text x="0" y="-75" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.8" fill="#fff">PUBLIC</text>
      <text x="0" y="-69" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.8" fill="#fff">LIBRARY</text>
      <rect x="-11" y="-64" width="22" height="9" rx="2" fill="#ffd166"/>
      <text x="0" y="-57.5" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4" fill="#4a3320">35 ALBERT ST</text>
    </g>
    <g transform="translate(668 ${FEET})"> <!-- Willis Wheels bike rental -->
      <rect x="-42" y="-74" width="84" height="18" rx="5" fill="#4361ee"/>
      <text x="0" y="-61" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9.5" fill="#fff">🚲 WILLIS WHEELS</text>
      <rect x="-38" y="-56" width="4" height="56" fill="#4a4a58"/><rect x="34" y="-56" width="4" height="56" fill="#4a4a58"/>
      <g stroke="#e5533d" stroke-width="3.5" fill="none">
        <circle cx="-15" cy="-14" r="12"/><circle cx="19" cy="-14" r="12"/>
        <path d="M-15 -14 L0 -40 L19 -14 M0 -40 L4 -14 M-20 -40 L10 -40"/>
      </g>
      <g stroke="#06d6a0" stroke-width="3.5" fill="none" transform="translate(-46 -2) scale(0.9)">
        <circle cx="-15" cy="-14" r="12"/><circle cx="19" cy="-14" r="12"/>
        <path d="M-15 -14 L0 -40 L19 -14 M0 -40 L4 -14 M-20 -40 L10 -40"/>
      </g>
    </g>
    ${car(110, "#4361ee")}
    <g transform="translate(492 ${FEET})"> <!-- fire hydrant -->
      <rect x="-6" y="-26" width="12" height="26" rx="4" fill="#e5533d"/>
      <rect x="-11" y="-20" width="22" height="6" rx="3" fill="#c73e2b"/>
      <circle cx="0" cy="-28" r="5" fill="#e5533d"/>
      <rect x="-9" y="-4" width="18" height="4" rx="2" fill="#c73e2b"/>
    </g>
    <g transform="translate(430 449)"> <!-- sparrow on the light line -->
      <ellipse cx="0" cy="0" rx="7" ry="5.5" fill="#5a6b7a"/><circle cx="5" cy="-4" r="4" fill="#5a6b7a"/>
      <path d="M8.5 -4 l4 1.5 l-4 1.5 Z" fill="#e8a13c"/><circle cx="6" cy="-4.5" r="1" fill="#fff"/>
    </g>
    <g transform="translate(420 ${FEET})">
      <rect x="-5" y="-20" width="10" height="20" rx="4" fill="#e5533d"/>
      <circle cx="0" cy="-22" r="4.5" fill="#e5533d"/>
    </g>
    <g fill="#ffd166"><circle cx="676" cy="536" r="4"/><circle cx="690" cy="540" r="4"/><circle cx="862" cy="538" r="4"/><circle cx="876" cy="534" r="4"/></g>${st.winter ? holidayAlbert() : ""}`;

    /* --- district 1: King Street --- */
    let king = `
    <rect x="0" y="540" width="960" height="52" fill="#d8d2e0"/>
    ${Array.from({ length: 25 }, (_, i) => `<path d="M${i * 40} 541 L${i * 40 - 12} 585" stroke="rgba(90,80,110,.10)" stroke-width="2.5"/>`).join("")}
    <path d="M0 563 L960 563" stroke="rgba(90,80,110,.07)" stroke-width="2"/>
    <rect x="0" y="586" width="960" height="6" fill="#b9b2c6"/>
    <rect x="0" y="592" width="960" height="48" fill="#9a94a8"/>
    <path d="M0 616 L960 616" stroke="#fff" stroke-width="5" stroke-dasharray="24 18"/>
    ${kingBackRow()}
    <!-- round 129: the Marsland building — 14 Princess St W: the seven-storey former bowling alley next to the MacGregor Albert heritage district, home of Loloan Lobby Bar (Suite 509) -->
    <g transform="translate(6 0)">
      <rect x="0" y="200" width="48" height="360" fill="#6d5844"/>
      <rect x="-2" y="192" width="52" height="10" rx="2" fill="#4a3a2c"/>
      ${[0, 1, 2, 3, 4, 5].map((f) => [5, 19, 33].map((wx, c) => `<rect x="${wx}" y="${212 + f * 44}" width="10" height="26" rx="1.5" fill="${(f + c) % 3 === 0 ? "#ffd97a" : "#2b2d42"}" opacity="${(f + c) % 3 === 0 ? "0.95" : "0.85"}"/>`).join("")).join("")}
      <rect x="0" y="490" width="48" height="70" fill="#3d2f24"/>
      <rect x="4" y="498" width="18" height="30" rx="2" fill="#cfe8f7" opacity=".85"/>
      <rect x="26" y="498" width="18" height="30" rx="2" fill="#cfe8f7" opacity=".85"/>
      <rect x="19" y="530" width="10" height="30" rx="2" fill="#1f1a14"/>
      <circle cx="27" cy="545" r="1.2" fill="#e8c872"/>
      <text x="24" y="486" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#e8dcc0">14 PRINCESS ST W</text>
      <!-- the Loloan blade on the tower face -->
      <rect x="10" y="340" width="28" height="112" rx="3" fill="#12352b" stroke="#e8c872" stroke-width="1.6"/>
      <text x="24" y="358" text-anchor="middle" font-size="10">🍸</text>
      <text x="24" y="372" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="6" fill="#e8c872">LOLOAN</text>
      <text x="24" y="382" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="4.8" fill="#f2ead6">LOBBY BAR</text>
      <path d="M14 390 h20" stroke="#e8c872" stroke-width="1" opacity=".7"/>
      <text x="24" y="400" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.4" fill="#f2ead6">14 PRINCESS ST W</text>
      <text x="24" y="409" text-anchor="middle" font-family="Arial" font-size="4.2" fill="#a8dadc">SUITE 509 · MARSLAND</text>
      <text x="24" y="418" text-anchor="middle" font-family="Arial" font-size="4.2" fill="#e8c872">SOUTHEAST ASIAN</text>
      <text x="24" y="427" text-anchor="middle" font-family="Arial" font-size="4.2" fill="#f2ead6">COCKTAILS · DINING</text>
      <text x="24" y="436" text-anchor="middle" font-family="Arial" font-size="4.2" fill="#a8dadc">BAR TILL 1 AM FRI &amp; SAT</text>
      <text x="24" y="447" text-anchor="middle" font-size="7">🌺</text>
    </g>
    <!-- round 113: every storefront now stands at its real spot along King St N —
         walk east and you walk south down the street. The Huether (59) anchors the
         middle of the block; Watami (14) sits down at the King St S seam. -->
    <g transform="translate(460 0)">${huetherHotel()}</g>
    <!-- round 121: Rebel Rebel Vinyl & Vintage — 78 King St N, the record store between 84/85 and the Huether (59) -->
    <g transform="translate(505 0)">
      <rect x="0" y="330" width="86" height="210" fill="#23233a"/>
      <rect x="-3" y="322" width="92" height="12" rx="3" fill="#101018"/>
      <rect x="0" y="334" width="86" height="30" fill="#101018"/>
      <text x="43" y="348" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#ffd166">💿 REBEL REBEL</text>
      <text x="43" y="358" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5.6" fill="#ff6fa5">VINYL · VINTAGE · 78 KING ST N</text>
      <rect x="6" y="372" width="32" height="52" rx="3" fill="#3a2c4e" stroke="#ffd166" stroke-width="1.6"/>
      ${[[10, "#ef476f"], [16, "#4cc9f0"], [22, "#ffd166"], [28, "#06d6a0"], [34, "#9a68e0"]].map(([rx, c]) => `<rect x="${rx}" y="378" width="4" height="40" fill="${c}"/>`).join("")}
      <rect x="48" y="372" width="32" height="52" rx="3" fill="#3a2c4e" stroke="#ffd166" stroke-width="1.6"/>
      ${[[52, "#f78c6b"], [58, "#5d7fe0"], [64, "#ef476f"], [70, "#ffd166"], [76, "#63c9b4"]].map(([rx, c]) => `<rect x="${rx}" y="378" width="4" height="40" fill="${c}"/>`).join("")}
      <rect x="30" y="436" width="26" height="104" rx="3" fill="#101018" stroke="#ffd166" stroke-width="1.6"/>
      <circle cx="50" cy="490" r="2.5" fill="#ffd166"/>
      <text x="43" y="470" text-anchor="middle" font-size="13">🎧</text>
      <text x="12" y="536" font-size="10">👗</text>
      <text x="70" y="536" font-size="10">📻</text>
    </g>
    <!-- round 123: Second Cup Café — 255 King St N, Unit 1: Uptown Waterloo's first Second Cup, opened April 2, 2026 -->
    <g transform="translate(168 0)">
      <rect x="0" y="330" width="80" height="230" fill="#2b2320"/>
      <rect x="-3" y="322" width="86" height="12" rx="3" fill="#171310"/>
      <rect x="0" y="334" width="80" height="34" fill="#171310"/>
      <text x="40" y="348" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9.5" fill="#f2e8d5">SECOND CUP</text>
      <text x="40" y="358" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#c9a227">255 KING ST N · UNIT 1</text>
      <rect x="4" y="376" width="30" height="56" rx="3" fill="#3a2f28" stroke="#c9a227" stroke-width="1.4"/>
      <text x="19" y="402" text-anchor="middle" font-size="14">☕</text>
      <text x="19" y="424" text-anchor="middle" font-size="9">🥐</text>
      <rect x="46" y="376" width="30" height="56" rx="3" fill="#3a2f28" stroke="#c9a227" stroke-width="1.4"/>
      <text x="61" y="402" text-anchor="middle" font-size="14">🍵</text>
      <text x="61" y="424" text-anchor="middle" font-size="9">🧁</text>
      <rect x="27" y="444" width="26" height="116" rx="3" fill="#171310" stroke="#c9a227" stroke-width="1.4"/>
      <circle cx="48" cy="502" r="2.4" fill="#c9a227"/>
      <text x="40" y="476" text-anchor="middle" font-size="11">☕</text>
      <text x="8" y="536" font-size="9">🪑</text>
      <text x="62" y="536" font-size="9">💛</text>
    </g>
    <!-- round 127: Plutus Greek blade sign — 247 King St N, Unit 1A: scratch-made Greek food in the same plaza as Second Cup, by Central St -->
    <g transform="translate(240 0)">
      <rect x="-10" y="350" width="18" height="3.5" fill="#46586a"/>
      <rect x="-16" y="344" width="34" height="88" rx="3" fill="#0d5eaf" stroke="#f1faee" stroke-width="1.6"/>
      <text x="1" y="361" text-anchor="middle" font-size="10">🫒</text>
      <text x="1" y="374" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="6.4" fill="#f1faee">PLUTUS</text>
      <text x="1" y="384" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.6" fill="#a8dadc">GREEK FOOD</text>
      <path d="M-11 392 h24" stroke="#f1faee" stroke-width="1" opacity=".7"/>
      <text x="1" y="401" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.8" fill="#f1faee">247 KING ST N</text>
      <text x="1" y="410" text-anchor="middle" font-family="Arial" font-size="4.5" fill="#a8dadc">UNIT 1A · PLAZA</text>
      <text x="1" y="419" text-anchor="middle" font-family="Arial" font-size="4.5" fill="#ffd166">MADE FROM SCRATCH</text>
      <text x="1" y="428" text-anchor="middle" font-family="Arial" font-size="4.5" fill="#f1faee">PITA · SOUVLAKI · GYRO</text>
    </g>
    <!-- round 125: Crown Bar & Social blade sign — 56 King St N, the room that was The Drink Uptown -->
    <g transform="translate(585 0)">
      <rect x="-10" y="366" width="18" height="3.5" fill="#46586a"/>
      <rect x="-16" y="360" width="34" height="88" rx="3" fill="#1f1a33" stroke="#ffd166" stroke-width="1.6"/>
      <text x="1" y="377" text-anchor="middle" font-size="10">👑</text>
      <text x="1" y="390" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="7" fill="#ffd166">CROWN</text>
      <text x="1" y="400" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.2" fill="#e8dcc0">BAR &amp; SOCIAL</text>
      <path d="M-11 414 h24" stroke="#ffd166" stroke-width="1" opacity=".7"/>
      <text x="1" y="423" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.8" fill="#f2ead6">56 KING ST N</text>
      <text x="1" y="432" text-anchor="middle" font-family="Arial" font-size="4.5" fill="#e8b4c8">WAS THE DRINK</text>
      <text x="1" y="441" text-anchor="middle" font-family="Arial" font-size="4.5" fill="#e8b4c8">FRIDAYS · 8PM–2AM</text>
    </g>
    <g transform="translate(107 0)">${timHortonsStore()}</g>
    ${heritageStore(895, 100, 300, { wall: "#22304f", trim: "#46618c", base: "#16233d", sign: "Watami Sushi", signBg: "#0d1830", signFg: "#ffd9a0", door: "#c0392b", awning: "#c0392b", wins: [900], extra: `<g><rect x="924" y="330" width="52" height="40" rx="4" fill="#fdf6ec" stroke="#c0392b" stroke-width="2.5"/><text x="950" y="350" text-anchor="middle" font-size="15">🍣</text><text x="950" y="366" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#c0392b">14 KING ST N</text></g>` })}
    ${heritageStore(820, 100, 340, { wall: "#e4eede", trim: "#fffdf5", base: "#c2d4bc", sign: "Seven Shores", signBg: "#588157", signFg: "#ffffff", sub: "COMMUNITY OWNED · EST. 2007", door: "#3f5d40", awning: "#588157", addr: "10 REGINA ST N", display: ["🥮", "🧁", "🥐", "🍪"] })}
    <!-- round 128: The Long Haul Barber Co. blade — 26 Regina St N, a short walk from Seven Shores; traditional cuts & classic shaves, est. 2026 -->
    <g transform="translate(972 0)">
      <rect x="-10" y="350" width="18" height="3.5" fill="#46586a"/>
      <rect x="-16" y="344" width="34" height="88" rx="3" fill="#17301f" stroke="#e8c872" stroke-width="1.6"/>
      <rect x="-13" y="352" width="6" height="72" rx="3" fill="#f2ead6" stroke="#b89b5e" stroke-width=".8"/>
      <path d="M-13 360 l6 -7 M-13 372 l6 -7 M-13 384 l6 -7 M-13 396 l6 -7 M-13 408 l6 -7 M-13 420 l6 -7" stroke="#c1272d" stroke-width="2.2"/>
      <text x="5" y="362" text-anchor="middle" font-size="9">🪒</text>
      <text x="5" y="375" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.4" fill="#f2ead6">THE LONG HAUL</text>
      <text x="5" y="385" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5" fill="#e8c872">BARBER CO.</text>
      <path d="M-3 392 h16" stroke="#e8c872" stroke-width="1" opacity=".7"/>
      <text x="5" y="401" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.6" fill="#f2ead6">26 REGINA ST N</text>
      <text x="5" y="410" text-anchor="middle" font-family="Arial" font-size="4.3" fill="#bcd9c4">JUST OFF KING · EST. 2026</text>
      <text x="5" y="419" text-anchor="middle" font-family="Arial" font-size="4.3" fill="#e8c872">FRANK RIMER · 20 YRS</text>
      <text x="5" y="428" text-anchor="middle" font-family="Arial" font-size="4.3" fill="#f2ead6">WALK-INS WELCOME</text>
    </g>
    <!-- round 105: Poppy's Bagel & Bakery blade sign — 35 King St N, by the Old
         Firehall / Old Post Office block (round 113: its real 35 King St N number) -->
    <g transform="translate(126 0)">
      <rect x="684" y="366" width="18" height="3.5" fill="#46586a"/>
      <rect x="690" y="360" width="34" height="80" rx="3" fill="#5d3a2a" stroke="#e8a13c" stroke-width="1.6"/>
      <text x="707" y="377" text-anchor="middle" font-size="11">🥯</text>
      <text x="707" y="389" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.6" fill="#ffd166">POPPY'S</text>
      <text x="707" y="398" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.6" fill="#ffd166">BAGEL</text>
      <text x="707" y="407" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.6" fill="#ffd166">&amp; BAKERY</text>
      <path d="M695 412 h24" stroke="#e8a13c" stroke-width="1" opacity=".7"/>
      <text x="707" y="421" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.8" fill="#f2ead6">35 KING ST N</text>
      <text x="707" y="430" text-anchor="middle" font-family="Arial" font-size="4.5" fill="#f2ead6">OVEN-TO-TABLE</text>
      <text x="707" y="437" text-anchor="middle" font-family="Arial" font-size="4.5" fill="#ffd166">LATE FRI &amp; SAT</text>
    </g>
    <!-- round 106: 1858 Caesar Bar blade sign — 90 King St N. round 113: the bar
         now stands mid-block at its real number, between Tim Hortons 109 and
         Midnight Run 84, exactly where the real 90 King St N sits. -->
    <g transform="translate(431 0)">
      <rect x="-10" y="366" width="18" height="3.5" fill="#46586a"/>
      <rect x="-16" y="360" width="34" height="84" rx="3" fill="#7a1f2b" stroke="#fff" stroke-width="1.6"/>
      <text x="1" y="377" text-anchor="middle" font-size="10">🍹</text>
      <text x="1" y="390" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="7" fill="#fff">1858</text>
      <text x="1" y="400" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.6" fill="#ffd166">CAESAR</text>
      <text x="1" y="409" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.6" fill="#ffd166">BAR</text>
      <path d="M-11 414 h24" stroke="#fff" stroke-width="1" opacity=".7"/>
      <text x="1" y="423" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.8" fill="#f2ead6">90 KING ST N</text>
      <text x="1" y="432" text-anchor="middle" font-family="Arial" font-size="4.5" fill="#ffd166">MORE THAN</text>
      <text x="1" y="440" text-anchor="middle" font-family="Arial" font-size="4.5" fill="#ffd166">CAESARS</text>
    </g>
    <g transform="translate(-25 0)">${heritageStore(705, 100, 310, { wall: "#8a3a3a", trim: "#4a2622", base: "#5d2a26", sign: "Daldongnae", signBg: "#2b1d1a", signFg: "#ffd166", door: "#4a332c", wins: [], addr: "51 KING ST N", extra: `<g><rect x="717" y="326" width="86" height="46" rx="5" fill="#2b1d1a" stroke="#e8a13c" stroke-width="2.5"/><ellipse cx="760" cy="344" rx="26" ry="9" fill="#4a332c"/><path d="M738 344 h44 M742 340 l36 8 M742 348 l36 -8" stroke="#e8a13c" stroke-width="1.4" opacity=".8"/><text x="760" y="366" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#ffd166">KOREAN BBQ · 51 KING ST N</text><circle class="bbq-puff" cx="750" cy="320" r="3" fill="rgba(255,255,255,.5)"/><circle class="bbq-puff s2" cx="768" cy="314" r="2.6" fill="rgba(255,255,255,.5)"/></g>` })}</g>
    ${heritageStore(625, 85, 310, { wall: "#e8d9f5", trim: "#fffdf5", base: "#cbb8dd", sign: "Willis Way Wears", signBg: "#7b2cbf", signFg: "#ffffff", door: "#5a189a", awning: "#7b2cbf", display: ["👕", "🧣", "👒", "🧤"], addr: "53 KING ST N" })}
    <g transform="translate(-540 0)"> <!-- Ethel's Lounge neon — rescued from Detroit's Ethel's, peeking over King Street at 114 -->
      <rect x="812" y="216" width="4" height="28" fill="#2b2d42"/>
      <rect x="852" y="216" width="4" height="28" fill="#2b2d42"/>
      <rect x="800" y="172" width="68" height="46" rx="7" fill="#1a1a2e" stroke="#3a3a45" stroke-width="2"/>
      <g transform="translate(812 194) rotate(-14)">
        <path d="M-6 -8 L6 -8 L0 0 Z" fill="none" stroke="#ff9ecf" stroke-width="1.6"/>
        <path d="M0 0 V6 M-4 6 H4" stroke="#ff9ecf" stroke-width="1.6"/>
      </g>
      <text x="843" y="194" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#ff6fa5">ETHEL'S</text>
      <text x="843" y="205" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5.5" fill="#4cc9f0">LOUNGE</text>
      <text x="843" y="213" text-anchor="middle" font-family="Arial" font-size="4" fill="#ffd166">SINCE 1994</text>
    </g>
    <g transform="translate(-692 0)"> <!-- MacGregor Public School gates — 32 Central St, at King & Central (north end of the corridor) -->
      <rect x="924" y="440" width="3" height="24" fill="#5a6273"/>
      <path d="M927 441 h14 v8 h-14 Z" fill="#e5533d"/><rect x="931" y="441" width="6" height="8" fill="#fff"/>
      <rect x="920" y="496" width="9" height="64" fill="#8f5e4a" stroke="#6b4230" stroke-width="1.5"/>
      <rect x="955" y="496" width="9" height="64" fill="#8f5e4a" stroke="#6b4230" stroke-width="1.5"/>
      <rect x="918" y="490" width="13" height="7" rx="2" fill="#e0d3bd"/>
      <rect x="953" y="490" width="13" height="7" rx="2" fill="#e0d3bd"/>
      <path d="M930 518 H954" stroke="#2b2d42" stroke-width="3"/>
      <g stroke="#2b2d42" stroke-width="2.2"><path d="M934 518 V560 M940 518 V560 M946 518 V560 M952 518 V560"/></g>
      <g fill="#2b2d42"><circle cx="934" cy="516" r="1.6"/><circle cx="940" cy="516" r="1.6"/><circle cx="946" cy="516" r="1.6"/><circle cx="952" cy="516" r="1.6"/></g>
      <rect x="914" y="462" width="52" height="30" rx="4" fill="#f6ecd9" stroke="#7a5c48" stroke-width="2.5"/>
      <text x="940" y="473" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="7" fill="#2e4a3c">MACGREGOR</text>
      <text x="940" y="481" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.5" fill="#2e4a3c">PUBLIC SCHOOL</text>
      <text x="940" y="489" text-anchor="middle" font-family="Arial" font-size="4.2" fill="#8a6a48">32 CENTRAL ST · KING &amp; CENTRAL</text>
    </g>
    <g class="roofcat" transform="translate(885 236)">
      <path class="cat-tail" d="M-14 -6 q-10 -4 -8 -16" stroke="#3a3a45" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="0" cy="-7" rx="12" ry="7" fill="#3a3a45"/>
      <circle cx="10" cy="-14" r="6" fill="#3a3a45"/>
      <path d="M6 -19 l2 -5 l3 4 Z M12 -19 l3 -4 l2 5 Z" fill="#3a3a45"/>
      <circle cx="12.5" cy="-14.5" r="1" fill="#ffd166"/>
    </g>
    ${seams(0, 960)}
    <g transform="translate(202 0)">${princessEntrance()}</g>
    <g transform="translate(111 0)">${princessMarquee()}</g>
    <g transform="translate(455 ${FEET})"> <!-- Snow Cone Hut (Winterloo) -->
      <rect x="-30" y="-64" width="60" height="64" rx="6" fill="#cfe8f7" stroke="#9cc3d8" stroke-width="4"/>
      <path d="M-36 -64 L0 -88 L36 -64 Z" fill="#e9f5fc" stroke="#9cc3d8" stroke-width="3"/>
      <text x="0" y="-42" text-anchor="middle" font-size="18">🍧</text>
      <text x="0" y="-14" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7.5" fill="#3e7a8f">SNOW CONES</text>
    </g>
    ${aframe(392, "☕")}${aframe(652, "🥐")}${aframe(950, "☕")}
    <g transform="translate(350 ${FEET})"> <!-- storefront planter -->
      <rect x="-18" y="-16" width="36" height="16" rx="3" fill="#8a5a44"/>
      <circle cx="-10" cy="-20" r="6" fill="#ef476f"/><circle cx="0" cy="-24" r="6" fill="#ffd166"/><circle cx="10" cy="-20" r="6" fill="#9a68e0"/>
    </g>
    <g transform="translate(830 ${FEET})"> <!-- storefront planter -->
      <rect x="-18" y="-16" width="36" height="16" rx="3" fill="#8a5a44"/>
      <circle cx="-10" cy="-20" r="6" fill="#4cc9f0"/><circle cx="0" cy="-24" r="6" fill="#06d6a0"/><circle cx="10" cy="-20" r="6" fill="#ef476f"/>
    </g>
    ${dirKiosk(56)}${newsrack(700)}${pigeon(512, "pig-king")}
    ${catNap(470, 0.8)}
    ${trafficLight(905)}
    ${crosswalk(880)}${manhole(620)}
    ${lamp(500)}${lamp(710)}
    <rect x="508" y="${FEET - 166}" width="18" height="48" rx="5" fill="#ef476f"/>
    <text x="517" y="${FEET - 136}" text-anchor="middle" font-size="13">🍁</text>
    <g transform="translate(150 ${FEET})">
      <rect x="-40" y="-96" width="80" height="9" rx="4" fill="#4a4a58"/>
      <rect x="-38" y="-87" width="6" height="87" fill="#4a4a58"/>
      <rect x="32" y="-87" width="6" height="87" fill="#4a4a58"/>
      <rect x="-30" y="-80" width="60" height="46" rx="4" fill="#cfe8f7" opacity=".75"/>
      <rect x="-22" y="-72" width="34" height="22" rx="3" fill="#fff"/>
      <text x="-5" y="-57" text-anchor="middle" font-size="10" font-weight="bold" fill="#4361ee">BUS</text>
    </g>
    <g transform="translate(640 ${FEET})" stroke="#4a4a58" fill="none" stroke-width="3.5">
      <circle cx="-15" cy="-14" r="13"/><circle cx="21" cy="-14" r="13"/>
      <path d="M-15 -14 L-2 -36 L21 -14 M-2 -36 L4 -14"/>
    </g>
    <g transform="translate(884 ${FEET})">
      <rect x="-6" y="-22" width="12" height="22" rx="4" fill="#e5533d"/>
      <rect x="-11" y="-15" width="22" height="5" rx="2" fill="#c73e2b"/>
      <circle cx="0" cy="-24" r="5" fill="#e5533d"/>
    </g>
    ${car(60, "#4361ee")}${car(760, "#e5533d")}
    <g fill="#fff" opacity=".85">${Array.from({ length: 5 }, (_, i) => `<rect x="${916 + i * 9}" y="596" width="5" height="42" rx="2"/>`).join("")}</g>
    ${sign(105, "KING ST N")}
    <g transform="translate(20 ${FEET})"><rect x="-4" y="-150" width="8" height="150" fill="#4a4a58"/><rect x="-8" y="-192" width="170" height="44" rx="8" fill="#2b3a67" stroke="#ffd166" stroke-width="3"/><text x="77" y="-174" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="12" fill="#ffd166">★ WELCOME TO ★</text><text x="77" y="-158" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="13" fill="#fff">UPTOWN WATERLOO</text></g>${st.winter ? holidayKing() : ""}`;

    /* --- district 2: Public Square + ION --- */
    let square = `
    <rect x="960" y="540" width="890" height="100" fill="#e9dcc6"/>
    ${Array.from({ length: 10 }, (_, i) => `<path d="M${990 + i * 88} 540 L${975 + i * 88} 640" stroke="rgba(0,0,0,.06)" stroke-width="4"/>`).join("")}
    <rect x="960" y="536" width="890" height="6" fill="#d4c3a4"/>
    ${squareBackRow()}
    <!-- round 124: Madras Social — 8 Erb St W, just off King St: the South Indian kitchen & bar that grand-opened September 20, 2026 -->
    <g transform="translate(1040 0)">
      <rect x="0" y="330" width="84" height="230" fill="#2a1e3c"/>
      <rect x="-3" y="322" width="90" height="12" rx="3" fill="#170f26"/>
      <rect x="0" y="334" width="84" height="34" fill="#170f26"/>
      <text x="42" y="348" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#ffd166">MADRAS SOCIAL</text>
      <text x="42" y="358" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.8" fill="#e8b4c8">8 ERB ST W · JUST OFF KING ST</text>
      <rect x="4" y="376" width="32" height="56" rx="3" fill="#3a2c50" stroke="#ffd166" stroke-width="1.4"/>
      <text x="20" y="402" text-anchor="middle" font-size="14">🍛</text>
      <text x="20" y="424" text-anchor="middle" font-size="9">🥥</text>
      <rect x="48" y="376" width="32" height="56" rx="3" fill="#3a2c50" stroke="#ffd166" stroke-width="1.4"/>
      <text x="64" y="402" text-anchor="middle" font-size="14">🫓</text>
      <text x="64" y="424" text-anchor="middle" font-size="9">🌶️</text>
      <rect x="29" y="444" width="26" height="116" rx="3" fill="#170f26" stroke="#ffd166" stroke-width="1.4"/>
      <circle cx="50" cy="502" r="2.4" fill="#ffd166"/>
      <text x="42" y="476" text-anchor="middle" font-size="11">🍛</text>
      <text x="8" y="536" font-size="9">🪔</text>
      <text x="64" y="536" font-size="9">🍹</text>
    </g>
    <!-- round 126: Rosie's Burgers blade sign — 15 King St S, Unit 5, the smash-burger shop that opened January 17, 2026 -->
    <g transform="translate(1005 0)">
      <rect x="-10" y="366" width="18" height="3.5" fill="#46586a"/>
      <rect x="-16" y="360" width="36" height="88" rx="3" fill="#c8402e" stroke="#ffd166" stroke-width="1.6"/>
      <text x="2" y="377" text-anchor="middle" font-size="10">🍔</text>
      <text x="2" y="390" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="7" fill="#fff">ROSIE'S</text>
      <text x="2" y="400" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.2" fill="#ffd166">BURGERS</text>
      <path d="M-11 414 h24" stroke="#ffd166" stroke-width="1" opacity=".7"/>
      <text x="2" y="423" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.8" fill="#fff">15 KING ST S</text>
      <text x="2" y="432" text-anchor="middle" font-family="Arial" font-size="4.5" fill="#ffd166">SMASH BURGERS</text>
      <text x="2" y="441" text-anchor="middle" font-family="Arial" font-size="4.5" fill="#ffd166">UNIT 5</text>
    </g>
    ${starbucksStore()}
    <!-- round 101 + round 115: Words Worth Books blade sign — 96 King St S, across from Starbucks (95), at the south end of the King St S row -->
    <g transform="translate(155 0)">
      <rect x="1096" y="372" width="16" height="3.5" fill="#46586a"/>
      <rect x="1100" y="368" width="32" height="70" rx="3" fill="#3e2f23" stroke="#c9a227" stroke-width="1.6"/>
      <text x="1116" y="384" text-anchor="middle" font-size="11">📚</text>
      <text x="1116" y="396" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.4" fill="#ffd166">WORDS</text>
      <text x="1116" y="404" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.4" fill="#ffd166">WORTH</text>
      <text x="1116" y="412" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.4" fill="#ffd166">BOOKS</text>
      <path d="M1104 417 h24" stroke="#c9a227" stroke-width="1" opacity=".7"/>
      <text x="1116" y="426" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.5" fill="#f2ead6">96 KING ST S</text>
      <text x="1116" y="434" text-anchor="middle" font-family="Arial" font-size="4.5" fill="#f2ead6">SINCE 1984</text>
    </g>
    <!-- the square's display fountain: water wall, cascading pools, night lights (75 King St S) -->
    <g transform="translate(1120 ${FEET})">
      <ellipse cx="0" cy="-6" rx="86" ry="18" fill="#bcd9ea" stroke="#9cc3d8" stroke-width="5"/>
      <rect x="-80" y="-26" width="160" height="20" rx="6" fill="#cfd8e3" stroke="#9cc3d8" stroke-width="3"/>
      <rect x="-26" y="-118" width="52" height="94" rx="4" fill="#cfd8e3" stroke="#9cc3d8" stroke-width="3"/>
      <rect x="-20" y="-112" width="40" height="84" fill="#8ec9ec" opacity=".85"/>
      <path d="M-14 -110 V-30 M-6 -110 V-30 M2 -110 V-30 M10 -110 V-30 M18 -110 V-30" stroke="#dbeffc" stroke-width="2" opacity=".9"/>
      <rect x="-64" y="-78" width="38" height="12" rx="4" fill="#cfd8e3"/>
      <path d="M-58 -66 q-4 14 2 26 M-32 -66 q4 14 -2 26" stroke="#8ec9ec" stroke-width="3" fill="none"/>
      <rect x="26" y="-78" width="38" height="12" rx="4" fill="#cfd8e3"/>
      <path d="M32 -66 q-4 14 2 26 M58 -66 q4 14 -2 26" stroke="#8ec9ec" stroke-width="3" fill="none"/>
      <path d="M-46 -30 q-10 -22 4 -34 M46 -30 q10 -22 -4 -34" stroke="#8ec9ec" stroke-width="3" fill="none"/>
      <circle cx="0" cy="-20" r="30" fill="#ffe9a0" opacity=".16"/>
      <circle cx="0" cy="-70" r="16" fill="#ffe9a0" opacity=".2"/>
    </g>
    <!-- round 114: Four All Ice Cream cart — its real home, 75 King St S · Shops at Waterloo Town Square (entrance on Willis Way) -->
    <g transform="translate(1192 ${FEET})">
      <rect x="-22" y="-44" width="44" height="34" rx="6" fill="#fff0f3" stroke="#e05780" stroke-width="3"/>
      <rect x="-26" y="-53" width="52" height="11" rx="4" fill="#2a9d8f"/>
      <text x="0" y="-45" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#fff">🍦 FOUR ALL</text>
      <text x="0" y="-32" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#e05780">75 KING ST S · TOWN SQ</text>
      <text x="0" y="-19" text-anchor="middle" font-size="9">🍨🍧</text>
      <rect x="-24" y="-12" width="48" height="4" rx="2" fill="#c89b6c"/>
      <circle cx="-14" cy="-4" r="4.5" fill="#c89b6c"/><circle cx="14" cy="-4" r="4.5" fill="#c89b6c"/>
    </g>
    <!-- bunting + banner -->
    <path d="M980 180 Q1400 240 1830 170" stroke="#c9b896" stroke-width="4" fill="none"/>
    ${Array.from({ length: 14 }, (_, i) => {
      const t = i / 13, bx = 980 + t * 850, by = 180 + Math.sin(Math.PI * t) * 46;
      const cols = ["#ef476f", "#ffd166", "#06d6a0", "#4cc9f0", "#9a68e0"];
      return `<path d="M${bx} ${by} l10 0 l-5 16 Z" fill="${cols[i % 5]}"/>`;
    }).join("")}
    <rect x="1180" y="270" width="240" height="46" rx="10" fill="#fff" stroke="#e0b7cf" stroke-width="5"/>
    <text x="1300" y="300" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="19" fill="#b04a80">WATERLOO PUBLIC SQUARE</text>
    <text x="1300" y="332" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#b04a80" stroke="#fff" stroke-width="3" paint-order="stroke">75 KING ST S · CORNER OF KING & WILLIS WAY · EST. 2009</text>
    <g> <!-- leaf-shaped shade structures: wood-slat leaves on steel posts (the real ones) -->
      <g transform="translate(1220 0)">
        <rect x="-3" y="398" width="6" height="162" fill="#7d8a99"/>
        <path d="M-62 380 Q0 338 62 380 Q0 420 -62 380 Z" fill="#c89b6c" stroke="#8a6a48" stroke-width="3"/>
        <path d="M-42 362 V398 M-21 352 V406 M0 346 V410 M21 352 V406 M42 362 V398" stroke="#8a6a48" stroke-width="2" opacity=".75"/>
      </g>
      <g transform="translate(1360 0)">
        <rect x="-3" y="398" width="6" height="162" fill="#7d8a99"/>
        <path d="M-62 380 Q0 338 62 380 Q0 420 -62 380 Z" fill="#c89b6c" stroke="#8a6a48" stroke-width="3"/>
        <path d="M-42 362 V398 M-21 352 V406 M0 346 V410 M21 352 V406 M42 362 V398" stroke="#8a6a48" stroke-width="2" opacity=".75"/>
      </g>
    </g>
    <!-- round 130: Lee & Me Boutique blade sign — 75 King St S, Shops at Waterloo Town Square (entrance via Willis Way) -->
    <g transform="translate(1238 0)">
      <rect x="-10" y="366" width="18" height="3.5" fill="#46586a"/>
      <rect x="-17" y="360" width="34" height="88" rx="3" fill="#fff0f3" stroke="#e05780" stroke-width="1.6"/>
      <text x="0" y="377" text-anchor="middle" font-size="10">🛍️</text>
      <text x="0" y="390" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="6.5" fill="#b04a80">LEE &amp; ME</text>
      <text x="0" y="400" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.2" fill="#e05780">BOUTIQUE</text>
      <path d="M-11 414 h22" stroke="#e05780" stroke-width="1" opacity=".7"/>
      <text x="0" y="423" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.4" fill="#b04a80">75 KING ST S</text>
      <text x="0" y="432" text-anchor="middle" font-family="Arial" font-size="4.2" fill="#e05780">VIA WILLIS WAY</text>
      <text x="0" y="441" text-anchor="middle" font-family="Arial" font-size="4.2" fill="#e05780">50+ BRANDS</text>
    </g>
    <!-- round 110: Public Square ambience — the interactive ground jets on the plaza
         pavement, event string lights over the east plaza, and flower planters. -->
    <g> <!-- ground jets east of the fountain — the Square's interactive pavement feature -->
      ${[1232, 1258, 1284, 1310].map((jx, i) => `
      <g transform="translate(${jx} 552)">
        <ellipse cx="0" cy="1" rx="8" ry="2.2" fill="#bcd9ea" opacity=".65"/>
        <rect x="-2.5" y="-4" width="5" height="5" rx="1.5" fill="#7d8a99"/>
        <path class="pjet ${["p1", "p2", "p3", "p4"][i]}" d="M0 -3 q-5.5 -17 0 -27 q5.5 10 0 27" fill="#8ec9ec" opacity=".8"/>
        <circle cx="-4" cy="-14" r="1.1" fill="#dbeffc" opacity=".85"/>
        <circle cx="4" cy="-19" r="1" fill="#dbeffc" opacity=".75"/>
      </g>`).join("")}
    </g>
    <g> <!-- event string lights over the east plaza -->
      <rect x="1588" y="300" width="5" height="260" fill="#4a4a58"/>
      <rect x="1676" y="300" width="5" height="260" fill="#4a4a58"/>
      <path d="M1590 306 Q1635 354 1678 306" stroke="#4a4a58" stroke-width="2" fill="none"/>
      ${Array.from({ length: 7 }, (_, i) => {
        const t = (i + 1) / 8;
        const lx = (1 - t) * (1 - t) * 1590 + 2 * (1 - t) * t * 1635 + t * t * 1678;
        const ly = (1 - t) * (1 - t) * 306 + 2 * (1 - t) * t * 354 + t * t * 306;
        const cols = ["#ffd166", "#ef476f", "#06d6a0", "#4cc9f0"];
        return `<circle class="slbulb" cx="${lx.toFixed(1)}" cy="${(ly + 6).toFixed(1)}" r="3.4" fill="${cols[i % 4]}"/>`;
      }).join("")}
    </g>
    <g> <!-- flower planters under the lights -->
      ${[1610, 1648].map((px) => `
      <g transform="translate(${px} ${FEET})">
        <rect x="-14" y="-16" width="28" height="16" rx="3" fill="#8a6a48" stroke="#6b4f33" stroke-width="1.5"/>
        <circle cx="-7" cy="-20" r="5" fill="#5fae54"/><circle cx="0" cy="-23" r="6" fill="#6bbf5e"/><circle cx="7" cy="-20" r="5" fill="#5fae54"/>
        <circle cx="-6" cy="-24" r="2.4" fill="#ef476f"/><circle cx="2" cy="-27" r="2.4" fill="#ffd166"/><circle cx="7" cy="-23" r="2.4" fill="#9a68e0"/>
      </g>`).join("")}
    </g>
    <!-- busker stage -->
    <g transform="translate(1455 ${FEET})">
      <rect x="-52" y="-26" width="104" height="26" rx="8" fill="#b98a5a"/>
      <rect x="-30" y="-96" width="60" height="70" rx="8" fill="#8a5a8f"/>
      <text x="0" y="-56" text-anchor="middle" font-size="30">🎷</text>
      <text x="-44" y="-104" font-size="18" opacity=".8">♪</text>
      <text x="36" y="-118" font-size="16" opacity=".7">♫</text>
      <rect x="34" y="-20" width="30" height="20" rx="4" fill="#c89b6c"/>
      <text x="49" y="-6" text-anchor="middle" font-size="9" fill="#7a5c3e">TIPS</text>
    </g>
    ${patio(975)}${patio(1240)}
    ${pigeon(1500, "pig-square")}
    ${bin(990)}${bin(1826)}
    <text x="1246" y="${FEET - 52}" font-size="13">☕</text>
    ${sign(970, "WILLIS WAY")}
    <text x="970" y="440" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#8a6a52">REGINA ST ↔ CAROLINE ST</text>
    <!-- round 89 + round 115: King St changes name here at the true N/S divide — north end toward the Huether, south end down the King St S row -->
    <text x="970" y="394" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#5a4636" stroke="#fff" stroke-width="2.5" paint-order="stroke">← KING ST N · KING ST S →</text>
    <g transform="translate(1380 ${FEET})"> <!-- Chapter & Verse books kiosk -->
      <rect x="-46" y="-62" width="92" height="62" rx="6" fill="#7a5c48" stroke="#5d4433" stroke-width="3"/>
      <rect x="-52" y="-90" width="104" height="26" rx="6" fill="#5a5e7a" stroke="#494d63" stroke-width="2"/>
      <text x="0" y="-72" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#fff">📚 CHAPTER &amp; VERSE</text>
      ${[0, 1, 2].map((r) => `<rect x="-38" y="${-50 + r * 16}" width="76" height="6" rx="2" fill="#5d4433"/>`).join("")}
      ${["#e5533d", "#4361ee", "#06d6a0", "#ffd166", "#9a68e0", "#ef476f"].map((c, i) => `<rect x="${-36 + i * 13}" y="-46" width="9" height="14" rx="1.5" fill="${c}"/>`).join("")}
      <text x="26" y="-14" font-size="12">🐈</text>
    </g>
    <g transform="translate(1345 ${FEET})">
      <rect x="-24" y="-26" width="48" height="26" rx="5" fill="#a9825e"/>
      <circle cx="-13" cy="-30" r="7" fill="#ef476f"/><circle cx="0" cy="-33" r="7" fill="#ffd166"/><circle cx="13" cy="-30" r="7" fill="#9a68e0"/>
      <circle cx="-7" cy="-27" r="5" fill="#4cc9f0"/><circle cx="7" cy="-27" r="5" fill="#06d6a0"/>
    </g>
    <!-- ION station + train -->
    <g transform="translate(1620 0)">
      <rect x="0" y="500" width="230" height="8" fill="#6b6478"/>
      <path d="M0 508 L230 508" stroke="#4a4a58" stroke-width="3"/>
      <g transform="translate(10 0)">
        <rect x="0" y="440" width="210" height="58" rx="18" fill="#f4f6fb" stroke="#c3cadb" stroke-width="3"/>
        <rect x="0" y="462" width="210" height="12" fill="#4361ee"/>
        <rect x="18" y="450" width="34" height="24" rx="5" fill="#bcd9ea"/>
        <rect x="62" y="450" width="34" height="24" rx="5" fill="#bcd9ea"/>
        <rect x="106" y="450" width="34" height="24" rx="5" fill="#bcd9ea"/>
        <rect x="150" y="450" width="34" height="24" rx="5" fill="#bcd9ea"/>
        <text x="105" y="492" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="13" fill="#4361ee">ION · PUBLIC SQUARE STN</text>
      </g>
      <rect x="143" y="392" width="14" height="48" fill="#4a4a58"/>
      <rect x="40" y="364" width="210" height="28" rx="6" fill="#2b3a67"/>
      <text x="145" y="382" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#fff">ION · WATERLOO PUBLIC SQUARE STN</text>
      <text x="145" y="408" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#2b3a67" stroke="#fff" stroke-width="2.5" paint-order="stroke">STOP 6118 · NEXT: WILLIS WAY STN (6006) →</text>
    </g>
    <g> <!-- interactive pavement features for kids (real square amenity) -->
      <ellipse cx="1580" cy="548" rx="7" ry="3.5" fill="#ef476f" opacity=".7"/>
      <ellipse cx="1594" cy="551" rx="7" ry="3.5" fill="#4cc9f0" opacity=".7"/>
      <ellipse cx="1608" cy="548" rx="7" ry="3.5" fill="#ffd166" opacity=".7"/>
    </g>
    ${lamp(1010)}${lamp(1560)}`;

    /* --- district 3: farmers market --- */
    let market = `
    <rect x="1850" y="540" width="700" height="100" fill="#e0d4c2"/>
    <rect x="1850" y="536" width="700" height="6" fill="#cbbc9f"/>
    <g transform="translate(2340 ${FEET})"> <!-- sledding hill -->
      <path d="M-62 0 Q0 -72 62 0 Z" fill="#cfe0a8"/>
      <path d="M-22 -48 Q0 -60 22 -48" stroke="#fff" stroke-width="7" fill="none" opacity=".85"/>
      <g transform="translate(-4 -32) rotate(-16)"><rect x="-14" y="-6" width="28" height="9" rx="4" fill="#e5533d"/><path d="M14 -2 q9 -4 11 3" stroke="#7a5c48" stroke-width="2.5" fill="none"/></g>
    </g>
    <rect x="1990" y="240" width="430" height="52" rx="12" fill="#fff" stroke="#d9822b" stroke-width="5"/>
    <text x="2205" y="274" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="22" fill="#c96a1b">🥕 UPTOWN FARMERS' MARKET 🍎</text>
    ${stall(1900, "#e5533d", "#ffffff", ["🍅", "🥬", "🍎", "🌽"])}
    ${stall(2100, "#588157", "#ffffff", ["🥖", "🧀", "🍯", "🥕"])}
    ${stall(2300, "#4361ee", "#ffffff", ["💐", "🌻", "🍇", "🎃"])}
    ${lamp(1880)}${lamp(2520)}
    ${pigeon(2440, "pig-market")}
    <g stroke="#8a7a5a" stroke-width="2.5" fill="none">
      <path d="M1978 412 Q2044 442 2110 412"/>
      <path d="M2178 412 Q2244 442 2310 412"/>
    </g>
    <g fill="#ffe9a0">${[[2000, 426], [2024, 434], [2048, 437], [2072, 433], [2094, 424], [2200, 426], [2224, 434], [2248, 437], [2272, 433], [2294, 424]].map(([bx, by]) => `<circle cx="${bx}" cy="${by}" r="4"/>`).join("")}</g>
    <rect x="2128" y="330" width="112" height="32" rx="7" fill="#fff" stroke="#c96a1b" stroke-width="3"/>
    <text x="2184" y="352" text-anchor="middle" font-size="13" font-weight="bold" fill="#c96a1b">🥖 BAKERY</text>
    <!-- round 118: KCI — Kitchener-Waterloo Collegiate & Vocational School, 787 King St W (local 2000 = world 2900) -->
    <g transform="translate(2000 ${FEET})">
      <rect x="-78" y="-196" width="156" height="196" fill="#a8563e"/>
      <rect x="-84" y="-206" width="168" height="12" rx="3" fill="#6b4230"/>
      <rect x="-78" y="-196" width="156" height="32" fill="#1c1c1c"/>
      <text x="0" y="-182" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="15" fill="#ffd200">🚩 KCI</text>
      <text x="0" y="-170" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#ffffff">KITCHENER-WATERLOO COLLEGIATE &amp; VOCATIONAL</text>
      <text x="0" y="-163" text-anchor="middle" font-family="Arial" font-size="5.5" fill="#ffd200">787 KING ST W · RAIDERS · VERITAS VINCAT</text>
      ${[[-62, -150], [-14, -150], [34, -150], [-62, -108], [-14, -108], [34, -108], [-62, -66], [34, -66]].map(([wx, wy]) => `<rect x="${wx}" y="${wy}" width="28" height="30" rx="2" fill="#41586e" stroke="#dfe6ee" stroke-width="2"/>`).join("")}
      <rect x="-14" y="-42" width="28" height="42" rx="3" fill="#2b2d42"/>
      <circle cx="8" cy="-22" r="2.5" fill="#ffd200"/>
      <path d="M70 -206 V-262" stroke="#5a6273" stroke-width="3"/>
      <rect x="70" y="-262" width="34" height="6" fill="#d64545"/>
      <rect x="70" y="-256" width="34" height="6" fill="#ffd166"/>
      <rect x="70" y="-250" width="34" height="6" fill="#1c1c1c"/>
      <text x="-92" y="-6" font-size="12">🎨</text>
      <text x="86" y="-6" font-size="11">🎒</text>
    </g>
    <g transform="translate(2450 ${FEET})"> <!-- Uptown community garden -->
      <rect x="-56" y="-26" width="52" height="26" rx="4" fill="#8a5a44" stroke="#6b4230" stroke-width="2.5"/>
      <rect x="4" y="-26" width="52" height="26" rx="4" fill="#8a5a44" stroke="#6b4230" stroke-width="2.5"/>
      ${[-48, -36, -24, 12, 24, 36].map((px, i) => `<path d="M${px} -26 q-3 -12 0 -18 q3 6 0 18" stroke="#5fae54" stroke-width="3.5" fill="none"/><circle cx="${px}" cy="-46" r="4" fill="${i % 2 ? "#e8a13c" : "#ef476f"}"/>`).join("")}
      <rect x="-3" y="-64" width="6" height="38" fill="#7a5c48"/>
      <rect x="-32" y="-88" width="64" height="24" rx="5" fill="#2f6b4f" stroke="#1f4a35" stroke-width="2"/>
      <text x="0" y="-78" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#fff">COMMUNITY</text>
      <text x="0" y="-69" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#fff">GARDEN</text>
      <g transform="translate(64 -6)"><path d="M0 0 h16 v-12 h-16 Z" fill="#4361ee"/><path d="M16 -10 q8 -2 8 4 q0 6 -8 4" fill="none" stroke="#4361ee" stroke-width="3"/></g>
    </g>`;

    /* --- district 4: Waterloo Park --- */
    let park = `
    <rect x="2550" y="540" width="1050" height="100" fill="#8fd07c"/>
    <rect x="2550" y="548" width="1050" height="30" fill="#e8d9b5"/>
    <!-- Silver Lake -->
    <path class="lake" d="M2580 540 Q2620 470 2760 478 Q2920 486 2960 540 Z" fill="#7fc8e8"/>
    <path d="M2620 512 Q2680 502 2740 512 M2780 522 Q2840 512 2900 522" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/>
    <g class="lake-life">
      <g class="duck"><ellipse cx="2660" cy="504" rx="10" ry="6" fill="#fff"/><circle cx="2667" cy="497" r="4.5" fill="#fff"/><path d="M2671 497 h5 l-4 3 Z" fill="#f4a259"/><circle cx="2668.5" cy="496" r="1" fill="#333"/><path d="M2648 510 q12 4 24 0" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/></g>
      <g class="duck d2"><ellipse cx="2872" cy="514" rx="9" ry="5.5" fill="#fff"/><circle cx="2878" cy="508" r="4" fill="#fff"/><path d="M2882 508 h4.5 l-3.5 2.6 Z" fill="#f4a259"/><circle cx="2879" cy="507" r=".9" fill="#333"/><path d="M2861 519 q11 4 22 0" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/></g>
      <g class="boat"><path d="M2800 502 q20 12 40 0 l-6 10 h-28 Z" fill="#e5533d"/><rect x="2818" y="480" width="3" height="22" fill="#7a5c48"/><path d="M2821 482 L2838 498 L2821 498 Z" fill="#fff"/></g>
      <g stroke="#5a9e4b" stroke-width="2.5" fill="none">
        <path d="M2592 536 q-2 -18 2 -30 M2598 536 q2 -14 -1 -26 M2604 536 q3 -16 0 -24"/>
        <path d="M2946 536 q-2 -18 2 -30 M2952 536 q2 -14 -1 -26"/>
      </g>
      <rect x="2592.5" y="500" width="4" height="10" rx="2" fill="#8a5a44"/><rect x="2944.5" y="500" width="4" height="10" rx="2" fill="#8a5a44"/>
      <g class="boat d2" transform="translate(40 0)"><path d="M2860 496 q14 9 28 0 l-4 7 h-20 Z" fill="#4361ee"/><rect x="2872" y="480" width="2.5" height="16" fill="#7a5c48"/><path d="M2874.5 481 L2887 493 L2874.5 493 Z" fill="#fff"/></g>
      <circle class="ripple" cx="2705" cy="500" r="9" fill="none" stroke="#fff" stroke-width="1.5" style="animation-delay:-.8s"/>
      <circle class="ripple" cx="2820" cy="508" r="8" fill="none" stroke="#fff" stroke-width="1.5" style="animation-delay:-2.4s"/>
      <g class="lake-glints" fill="#fff"><ellipse class="glint" cx="2650" cy="492" rx="7" ry="2"/><ellipse class="glint g2" cx="2750" cy="500" rx="6" ry="1.8"/><ellipse class="glint g3" cx="2880" cy="494" rx="7" ry="2"/></g>
      <g transform="translate(2680 536)"><rect x="-22" y="-18" width="44" height="5" rx="2" fill="#8a5a44"/><rect x="-22" y="-8" width="44" height="5" rx="2" fill="#8a5a44"/><rect x="-20" y="-18" width="4" height="18" fill="#5a6273"/><rect x="16" y="-18" width="4" height="18" fill="#5a6273"/><path d="M-22 -14 h44" stroke="rgba(255,255,255,.3)" stroke-width="1.5"/></g>
    </g>
    <g> <!-- boardwalk -->
      <rect x="2600" y="536" width="330" height="12" rx="4" fill="#c89b6c"/>
      ${Array.from({ length: 11 }, (_, i) => `<rect x="${2610 + i * 30}" y="524" width="6" height="14" fill="#a9825e"/>`).join("")}
    </g>
    <g> <!-- fishing dock -->
      <rect x="2636" y="527" width="88" height="11" rx="3" fill="#b98a5a"/>
      ${Array.from({ length: 4 }, (_, i) => `<rect x="${2644 + i * 22}" y="538" width="5" height="12" fill="#8a5a44"/>`).join("")}
      <path d="M2706 527 L2726 490" stroke="#7a5c48" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M2726 490 Q2733 505 2729 519" stroke="#cfd8e3" stroke-width="1.5" fill="none"/>
      <circle cx="2729" cy="522" r="3" fill="#e5533d"/>
      <rect x="2648" y="516" width="13" height="11" rx="2" fill="#5a6b7a"/>
      <path d="M2718 533 q9 -4 18 0" stroke="#fff" stroke-width="1.5" fill="none" opacity=".7"/>
    </g>
    <rect x="2700" y="300" width="200" height="40" rx="8" fill="#fff" stroke="#7fae72" stroke-width="4"/>
    <text x="2800" y="326" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="18" fill="#3e7a35">WATERLOO PARK</text>
    ${butterfly(2640, 448, "#ffd166", 0)}${butterfly(2870, 428, "#ef476f", -1.7)}${butterfly(3230, 460, "#4cc9f0", -3.4)}
    <!-- grist mill -->
    <g transform="translate(3080 ${FEET})">
      <rect x="-70" y="-190" width="140" height="190" fill="#f2ead8" stroke="#c9b896" stroke-width="4"/>
      <path d="M-84 -190 L0 -250 L84 -190 Z" fill="#8a5a44"/>
      <rect x="-18" y="-70" width="36" height="70" rx="6" fill="#7a5c48"/>
      <rect x="-50" y="-160" width="30" height="34" rx="5" fill="#cfe8f7" stroke="#fff" stroke-width="3"/>
      <rect x="20" y="-160" width="30" height="34" rx="5" fill="#cfe8f7" stroke="#fff" stroke-width="3"/>
      <rect x="-56" y="-216" width="112" height="26" rx="6" fill="#fff" stroke="#c9b896" stroke-width="3"/>
      <text x="0" y="-198" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#7a5c3e">GRIST MILL · 1816</text>
    </g>
    <!-- Eby farm barn -->
    <g transform="translate(3360 ${FEET})">
      <rect x="-90" y="-150" width="180" height="150" fill="#c0453a"/>
      <path d="M-100 -150 L0 -210 L100 -150 Z" fill="#9c352c"/>
      <rect x="-26" y="-84" width="52" height="84" rx="6" fill="#7a2e26"/>
      <path d="M-26 -84 L26 0 M26 -84 L-26 0" stroke="#f2ead8" stroke-width="5"/>
      <rect x="-30" y="-176" width="60" height="24" rx="6" fill="#fff" stroke="#9c352c" stroke-width="3"/>
      <text x="0" y="-159" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="13" fill="#9c352c">EBY FARM</text>
      <!-- animals -->
      <g transform="translate(-130 0)">
        <ellipse cx="0" cy="-24" rx="30" ry="20" fill="#f5f2ec"/>
        <circle cx="26" cy="-38" r="13" fill="#f5f2ec"/>
        <circle cx="22" cy="-42" r="2.5" fill="#333"/><rect x="-14" y="-10" width="7" height="12" fill="#f5f2ec"/><rect x="8" y="-10" width="7" height="12" fill="#f5f2ec"/>
        <ellipse cx="-6" cy="-26" rx="9" ry="7" fill="#33303e"/>
      </g>
      <g transform="translate(120 0)">
        <ellipse cx="0" cy="-12" rx="13" ry="11" fill="#e8a13c"/>
        <circle cx="10" cy="-20" r="7" fill="#e8a13c"/><path d="M16 -22 l7 3 l-7 3 Z" fill="#e5533d"/>
        <path d="M-4 -26 q4 -8 8 0" stroke="#e5533d" stroke-width="3" fill="none"/>
      </g>
    </g>
    ${tree(2620, FEET - 60, 1.1)}${tree(2980, FEET - 60, .9)}${tree(3240, FEET - 60, 1)}${tree(3466, FEET - 60, 1.15)}
    <!-- lake life -->
    <!-- splash pad -->
    <g transform="translate(2565 ${FEET})">
      <ellipse cx="0" cy="-2" rx="48" ry="13" fill="#a8d8ea" stroke="#7fc8e8" stroke-width="4"/>
      <ellipse cx="0" cy="-2" rx="30" ry="8" fill="#cfe9f5"/>
      <path d="M-26 -8 q-5 -24 1 -32 M0 -10 q-3 -30 0 -38 M26 -8 q5 -24 -1 -32" stroke="#7fc8e8" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="-27" cy="-44" r="3" fill="#a8d8ea"/><circle cx="1" cy="-52" r="3.5" fill="#a8d8ea"/><circle cx="27" cy="-44" r="3" fill="#a8d8ea"/>
      <text x="0" y="-58" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#3e7a8f">SPLASH PAD</text>
    </g>
    <g transform="translate(2690 506)"><ellipse cx="0" cy="0" rx="13" ry="8" fill="#fff"/><circle cx="11" cy="-8" r="6" fill="#fff"/><path d="M16 -9 l8 2 l-8 3 Z" fill="#e8a13c"/><circle cx="13" cy="-9" r="1.6" fill="#333"/></g>
    <g transform="translate(2840 520) scale(-1 1)"><ellipse cx="0" cy="0" rx="11" ry="7" fill="#fff"/><circle cx="9" cy="-7" r="5" fill="#fff"/><path d="M13 -8 l7 2 l-7 3 Z" fill="#e8a13c"/><circle cx="11" cy="-8" r="1.4" fill="#333"/></g>
    <g transform="translate(2900 500)"><path d="M-26 0 Q0 12 26 0 L20 -7 L-20 -7 Z" fill="#c0453a"/><rect x="-1.5" y="-30" width="3.5" height="23" fill="#7a5c48"/><path d="M2 -30 L24 -10 L2 -10 Z" fill="#fff"/></g>
    <g stroke="#5f9e54" stroke-width="3" stroke-linecap="round">
      <path d="M2596 540 q-4 -22 2 -34 M2604 540 q2 -18 -2 -30 M2612 540 q4 -20 0 -32"/>
    </g>
    ${catNap(3170, 0.9)}
    ${bench(2800)}
    <!-- picnic table -->
    <g transform="translate(3205 ${FEET})">
      <rect x="-34" y="-26" width="68" height="7" rx="3" fill="#a9825e"/>
      <rect x="-40" y="-12" width="22" height="6" rx="3" fill="#a9825e"/>
      <rect x="18" y="-12" width="22" height="6" rx="3" fill="#a9825e"/>
      <path d="M-28 -19 L-34 0 M28 -19 L34 0 M-20 -19 L-14 0 M20 -19 L14 0" stroke="#7a5c48" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M-36 -12 L-36 0 M36 -12 L36 0" stroke="#7a5c48" stroke-width="4" stroke-linecap="round"/>
    </g>
    <!-- squirrel -->
    <g transform="translate(2996 ${FEET})">
      <path d="M-8 -4 q-12 -2 -12 -16 q0 -8 7 -8" stroke="#b07f4f" stroke-width="5" fill="none" stroke-linecap="round"/>
      <ellipse cx="0" cy="-7" rx="8" ry="6.5" fill="#b07f4f"/>
      <circle cx="7" cy="-14" r="5" fill="#b07f4f"/>
      <circle cx="9" cy="-15" r="1.4" fill="#33303e"/>
      <ellipse cx="4" cy="-3" rx="3" ry="2" fill="#8a5a34"/>
    </g>
    <g fill="#ffd166"><circle cx="2680" cy="596" r="5"/><circle cx="3100" cy="600" r="5"/><circle cx="3480" cy="596" r="5"/></g>
    <g transform="translate(2960 ${FEET})"> <!-- Paws & Reflect dog park -->
      ${Array.from({ length: 8 }, (_, i) => `<rect x="${-64 + i * 17}" y="-34" width="8" height="34" rx="2" fill="#fff" stroke="#d9cbb0" stroke-width="1.5"/>`).join("")}
      <rect x="-68" y="-30" width="140" height="5" rx="2" fill="#f2ead8"/>
      <rect x="-2" y="-60" width="6" height="26" fill="#7a5c48"/>
      <rect x="-36" y="-88" width="72" height="28" rx="6" fill="#588157" stroke="#3f5c40" stroke-width="2"/>
      <text x="0" y="-76" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#fff">🐾 PAWS</text>
      <text x="0" y="-66" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#fff">& REFLECT</text>
      <ellipse cx="34" cy="-6" rx="9" ry="3.5" fill="#e5533d"/>
      <path d="M-40 -4 q3 -4 6 0 M-28 -8 q3 -4 6 0" stroke="#b07f4f" stroke-width="2.5" fill="none"/>
    </g>
    <g fill="#f4978e"><circle cx="2760" cy="602" r="5"/><circle cx="3180" cy="596" r="5"/></g>
    <!-- round 94: 1820 log schoolhouse — Waterloo's first school, heritage landmark -->
    <g transform="translate(3540 ${FEET})">
      <!-- interpretive marker with the blue & gold Ontario plaque -->
      <g transform="translate(-96 0)">
        <rect x="-3" y="-40" width="6" height="40" fill="#7a5c48"/>
        <rect x="-27" y="-68" width="54" height="32" rx="4" fill="#6e5233" stroke="#4a3620" stroke-width="2"/>
        <text x="0" y="-58" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="6.5" fill="#f2ead6">1820 LOG</text>
        <text x="0" y="-50" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="6.5" fill="#f2ead6">SCHOOLHOUSE</text>
        <rect x="-21" y="-45" width="42" height="8" rx="2" fill="#1d3557" stroke="#ffd166" stroke-width="1"/>
        <text x="0" y="-39" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.2" fill="#ffd166">ONTARIO HERITAGE</text>
      </g>
      <!-- hand-hewn squared logs: V-notched ends, lime chinking -->
      ${[0, 1, 2, 3].map((i) => {
        const y = -58 + i * 14.5;
        return `<g>
          <rect x="-66" y="${y}" width="132" height="13.5" rx="6" fill="${i % 2 ? "#9a7550" : "#a9825e"}" stroke="#7a5c3e" stroke-width="1"/>
          ${i < 3 ? `<path d="M-66 ${y + 14} h132" stroke="#e3d7bd" stroke-width="1.6" opacity=".75"/>` : ""}
          <path d="M-66 ${y} l8 6.75 l-8 6.75 Z" fill="#5d452c"/>
          <path d="M66 ${y} l-8 6.75 l8 6.75 Z" fill="#5d452c"/>
        </g>`;
      }).join("")}
      <!-- gable roof -->
      <path d="M-76 -56 L0 -98 L76 -56 Z" fill="#8a6a48" stroke="#5d452c" stroke-width="3"/>
      <path d="M-56 -67 L0 -98 L56 -67" fill="none" stroke="#6e5233" stroke-width="2" opacity=".7"/>
      <!-- EST. 1820 board, door & window -->
      <rect x="-60" y="-50" width="42" height="15" rx="3" fill="#f2ead6" stroke="#7a5c48" stroke-width="1.6"/>
      <text x="-39" y="-40" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="7" fill="#5d452c">EST. 1820</text>
      <rect x="-12" y="-40" width="26" height="40" rx="3" fill="#5d3823" stroke="#4a2e1c" stroke-width="1.6"/>
      <circle cx="9" cy="-20" r="1.8" fill="#ffd166"/>
      <rect x="24" y="-44" width="26" height="24" rx="3" fill="#cfe8f7" stroke="#f2ead6" stroke-width="2.5"/>
      <path d="M37 -44 v24 M24 -32 h26" stroke="#f2ead6" stroke-width="1.6"/>
      <!-- the Indigenous grindstones that stand in front of the real building -->
      <ellipse cx="-38" cy="-2" rx="12" ry="4.5" fill="#9aa0a8" stroke="#6e747c" stroke-width="1.8"/>
      <ellipse cx="-38" cy="-3" rx="4" ry="1.6" fill="#6e747c"/>
      <ellipse cx="28" cy="-1" rx="9" ry="3.6" fill="#8b9099" stroke="#6e747c" stroke-width="1.8"/>
    </g>`;

    /* --- district 5: Laurel Trail (east end) --- */
    let laurel = `
    <rect x="3600" y="540" width="800" height="100" fill="#8fd07c"/>
    <rect x="3600" y="548" width="800" height="30" fill="#e8d9b5"/>
    <!-- creek -->
    <path d="M3620 618 Q3780 600 3940 616 Q4100 632 4260 610 Q4340 600 4390 608" stroke="#7fc8e8" stroke-width="20" fill="none" stroke-linecap="round"/>
    <path d="M3660 614 q40 -6 80 0 M3900 620 q50 -6 90 0 M4180 612 q40 -6 80 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>
    <g stroke="#5f9e54" stroke-width="3" stroke-linecap="round">
      <path d="M3640 600 q-4 -20 2 -30 M3648 600 q2 -16 -2 -26"/>
      <path d="M4360 596 q-4 -20 2 -30 M4368 596 q2 -16 -2 -26"/>
    </g>
    ${sign(3700, "LAUREL TRAIL")}
    <!-- old Button Factory arts wall -->
    <g transform="translate(3790 ${FEET})">
      <rect x="-70" y="-150" width="140" height="150" fill="#b98a5a" stroke="#8a5a44" stroke-width="4"/>
      <path d="M-80 -150 L0 -188 L80 -150 Z" fill="#8a5a44"/>
      <rect x="-64" y="-172" width="128" height="22" rx="5" fill="#f2ead8" stroke="#8a5a44" stroke-width="2.5"/>
      <text x="0" y="-157" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="#7a5c3e">BUTTON FACTORY · ARTS WALL</text>
      ${[[-46, -120, "#ef476f"], [-16, -132, "#ffd166"], [14, -118, "#06d6a0"], [44, -130, "#4cc9f0"], [-40, -88, "#9a68e0"], [-8, -98, "#e5533d"], [24, -86, "#f0705a"], [48, -96, "#ffd23e"]].map(([bx, by, c]) => `<g><circle cx="${bx}" cy="${by}" r="10" fill="${c}" stroke="#fff" stroke-width="2.5"/><circle cx="${bx - 3}" cy="${by}" r="1.6" fill="#fff"/><circle cx="${bx + 3}" cy="${by}" r="1.6" fill="#fff"/></g>`).join("")}
      <rect x="-16" y="-52" width="32" height="52" rx="4" fill="#7a5c48"/>
    </g>
    ${tree(3660, FEET - 60, 1)}${tree(3880, FEET - 60, 1.15)}${tree(4180, FEET - 60, .9)}${tree(4360, FEET - 60, 1.1)}
    <!-- round 114: the Four All scoop shop moved home to 75 King St S (Town Square) -->
    <!-- mural wall -->
    <g transform="translate(4050 ${FEET})">
      <rect x="-84" y="-196" width="168" height="196" rx="6" fill="#e8dcc8" stroke="#c9b896" stroke-width="5"/>
      <circle cx="-40" cy="-140" r="26" fill="#ef476f" opacity=".85"/>
      <circle cx="6" cy="-108" r="18" fill="#ffd166" opacity=".9"/>
      <path d="M30 -170 l34 52 h-68 Z" fill="#06d6a0" opacity=".85"/>
      <path d="M-64 -60 q30 -26 64 0 q34 26 64 0" stroke="#4cc9f0" stroke-width="7" fill="none"/>
      <text x="0" y="-24" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="20" fill="#7a5c48">🍁 LAUREL</text>
      <text x="0" y="-8" text-anchor="middle" font-family="Arial" font-size="9" fill="#9a8368">UPTOWN WATERLOO · COMMUNITY MURAL</text>
    </g>
    <!-- Bitsy the cat, holding court under the mural -->
    ${balloonStand(3890)}
    ${catNap(4010)}
    ${bench(4260)}
    <g fill="#ffd166"><circle cx="3690" cy="598" r="5"/><circle cx="4120" cy="602" r="5"/><circle cx="4330" cy="596" r="5"/></g>
    <g fill="#f4978e"><circle cx="3790" cy="604" r="5"/><circle cx="4230" cy="598" r="5"/></g>`;

    const wrap = (s) => `<g transform="translate(900 0)">${s}</g>`;
    const traffic = `
    <g class="car">
      <rect x="940" y="588" width="86" height="22" rx="8" fill="#4361ee"/>
      <path d="M956 588 q10 -16 26 -16 h16 q14 0 22 16 Z" fill="#4361ee"/>
      <rect x="962" y="576" width="20" height="12" rx="3" fill="#cfe8f7"/>
      <rect x="988" y="576" width="18" height="12" rx="3" fill="#cfe8f7"/>
      <circle cx="962" cy="612" r="8" fill="#2b2d42"/><circle cx="962" cy="612" r="3.5" fill="#8a8a99"/>
      <circle cx="1006" cy="612" r="8" fill="#2b2d42"/><circle cx="1006" cy="612" r="3.5" fill="#8a8a99"/>
      <rect x="1022" y="592" width="5" height="6" rx="2" fill="#ffd166"/>
      <ellipse cx="1046" cy="601" rx="16" ry="5" fill="#ffd166" opacity=".22"/>
    </g>`;
    const signs = streetSign(895, "Albert St") + streetSign(1040, "Princess St W") + streetSign(1490, "Regina St N") + streetSign(1868, "King St N") + streetSign(2758, "Charles St") + streetSign(3458, "Park St");
    const bike = `<g transform="translate(705 584)" stroke="#4a4a58" stroke-width="3" fill="none" stroke-linecap="round">
      <circle cx="-15" cy="-10" r="10"/><circle cx="15" cy="-10" r="10"/>
      <path d="M-15 -10 L-5 -28 L9 -28 L15 -10 M-5 -28 L0 -12 L9 -28"/>
      <path d="M9 -28 l5 -5 M-5 -28 l-3 -6" stroke-width="2.5"/>
    </g>`;
    const planters = [1930, 2820, 3520].map((px) => `<g class="planter" transform="translate(${px} 584)">
      <rect x="-16" y="-14" width="32" height="14" rx="3" fill="#8a5a44"/>
      <circle cx="-8" cy="-18" r="5" fill="#ef476f"/><circle cx="0" cy="-20" r="5" fill="#ffd166"/><circle cx="8" cy="-18" r="5" fill="#9a68e0"/>
    </g>`).join("");
    const busStop = `<g class="busstop" transform="translate(950 584)">
      <rect x="-2" y="-64" width="4" height="64" fill="#5a6273"/>
      <circle cx="0" cy="-70" r="9" fill="#4361ee" stroke="#fff" stroke-width="2"/>
      <text x="0" y="-66" text-anchor="middle" font-size="10" font-weight="bold" fill="#fff" font-family="Arial, sans-serif">T</text>
      <rect x="-36" y="-46" width="72" height="4" rx="2" fill="#5a6273"/>
      <rect x="-36" y="-46" width="4" height="46" fill="#5a6273"/>
      <rect x="32" y="-46" width="4" height="46" fill="#5a6273"/>
      <rect x="-28" y="-20" width="56" height="4" rx="2" fill="#8a5a44"/>
      <rect x="-30" y="-42" width="60" height="20" rx="3" fill="#fffdf5" stroke="#d9c4a4"/>
      <text x="0" y="-29" text-anchor="middle" font-size="8" font-weight="bold" fill="#7b2cbf" font-family="Arial, sans-serif">UPTOWN FEST ✦</text>
    </g>`;
    const trailSign = `<g transform="translate(4550 584)">
      <rect x="-3" y="-64" width="6" height="64" fill="#7a5c48"/>
      <!-- round 111: trailhead header over the fork sign — the trail's own crest -->
      <rect x="-2.5" y="-104" width="5" height="42" fill="#7a5c48"/>
      <rect x="-44" y="-124" width="88" height="22" rx="4" fill="#2f6b4f" stroke="#1f4a35" stroke-width="2"/>
      <text x="0" y="-115" text-anchor="middle" font-size="7.5" font-weight="bold" fill="#fff" font-family="Arial, sans-serif">🥾 LAUREL TRAIL</text>
      <text x="0" y="-107" text-anchor="middle" font-size="5" fill="#cfe8d8" font-family="Arial, sans-serif">8 KM · LAUREL CREEK · YEAR-ROUND</text>
      <rect x="-3" y="-78" width="74" height="18" rx="4" fill="#5a9e4b"/>
      <path d="M71 -78 l10 9 l-10 9 Z" fill="#5a9e4b"/>
      <text x="32" y="-65" text-anchor="middle" font-size="9" font-weight="bold" fill="#fff" font-family="Arial, sans-serif">Laurel Trail</text>
      <rect x="-67" y="-56" width="64" height="16" rx="4" fill="#4a8a3f"/>
      <text x="-35" y="-44" text-anchor="middle" font-size="8" font-weight="bold" fill="#fff" font-family="Arial, sans-serif">Carnegie Green</text>
    </g>`;
    /* round 111: white-and-blue trail blazes painted along the path at the trailhead */
    const trailBlazes = `<g>
      ${[4505, 4522, 4578, 4596].map((bx) => `<rect x="${bx - 2}" y="556" width="4" height="12" rx="1" fill="#fff" opacity=".9"/><rect x="${bx - 2}" y="560" width="4" height="4" fill="#4361ee"/>`).join("")}
    </g>`;
    return sky + parallaxFar() + hills() + parallaxMid() + skyline() + albert + wrap(king) + wrap(square) + wrap(market) + wrap(park) + wrap(laurel) + atmosphere() + traffic + roadDetails() + signs + busStop + trailSign + trailBlazes + bike + planters + roundProps() + bloomPass() + seasonalPetals() + cinematicPass();
  }

  /* ---------------- night layer (Lumen-style lights) ---------------- */
  function buildNightLayer() {
    let stars = "";
    for (let i = 0; i < 46; i++) {
      const sx = (i * 379 + 130) % W, sy = 16 + (i * 173) % 250;
      stars += `<circle cx="${sx}" cy="${sy}" r="${i % 3 ? 1.7 : 2.6}" fill="#fff" opacity="${(0.45 + (i % 5) / 10).toFixed(2)}"/>`;
    }
    const lamps = [300, 1400, 1610, 1910, 2460, 2780, 3420]
      .map((x) => `<circle cx="${x}" cy="${FEET - 178}" r="54" fill="url(#lampglow)"/>`).join("");
    const beams = [[120, "#ff6fa5"], [340, "#4cc9f0"], [540, "#ffd166"], [760, "#9a68e0"], [980, "#06d6a0"], [1300, "#ef476f"], [2100, "#ffd166"], [2400, "#4cc9f0"], [3000, "#ef476f"], [3300, "#4cc9f0"], [3900, "#ffd166"], [4200, "#9a68e0"]]
      .map(([bx, c]) => `<polygon points="${bx - 18},${FEET} ${bx + 18},${FEET} ${bx + 40},170 ${bx + 8},170" fill="${c}" opacity=".16"/>`).join("");
    /* round 78: glows realigned to the heritage facades — upper arched windows + lit shopfronts (world coords = local + 900) */
    const shopWins = [[958, 314, 60, 106], [1050, 314, 60, 106],
      [1217, 296, 22, 88], [1257, 296, 22, 88], [1208, 461, 40, 83],
      [1364, 296, 22, 86], [1313, 461, 40, 83],
      [1471, 256, 22, 90], [1514, 256, 22, 90], [1557, 256, 22, 90], [1458, 461, 46, 83],
      [1613, 461, 42, 83],
      [1731, 286, 22, 90], [1774, 286, 22, 90], [1817, 286, 22, 90], [1718, 461, 46, 83],
      [1104, 356, 30, 86], [1156, 356, 30, 86], [1876, 422, 38, 106], [1950, 422, 38, 106],
      /* round 86: the Carnegie Library glows too — tripartite storeys + tall first-floor windows (Albert district, world = local) */
      [684, 360, 24, 50], [756, 360, 24, 50], [828, 360, 24, 50], [672, 452, 26, 72], [838, 452, 24, 72]]
      .map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#ffe9a0" opacity=".8"/>`).join("");
    /* round 86: Carnegie entrance lantern glow, lit door panes and the warm stained-glass window */
    const carnegieNight = `<circle cx="768" cy="498" r="46" fill="url(#lampglow)"/>
      <rect x="753" y="469" width="12" height="18" rx="2" fill="#ffe9a0" opacity=".85"/>
      <rect x="771" y="469" width="12" height="18" rx="2" fill="#ffe9a0" opacity=".85"/>
      <rect x="816" y="464" width="18" height="54" rx="6" fill="#ffd166" opacity=".5"/>`;
    /* round 90: 85 Albert is now three storeys — glow its third-floor offices,
       the girls' floor, the main floor and the warm basement rec-room window */
    const homeWins = [[62, 400, 40, 52], [148, 400, 40, 52], [262, 400, 40, 52], [348, 400, 40, 52],
      [463, 300, 36, 46], [522, 300, 36, 46], [581, 300, 36, 46],
      [463, 386, 36, 46], [522, 386, 36, 46], [581, 386, 36, 46],
      [462, 472, 40, 54], [578, 472, 40, 54], [466, 536, 24, 16]]
      .map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#ffe9a0" opacity=".85"/>`).join("");
    const porchGlow = `<circle cx="540" cy="${FEET - 100}" r="52" fill="url(#lampglow)"/>`;
    // Jazz Fest night at Public Square: string lights along the bunting, notes over the busker stage
    let jazz = "";
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const bx = 1880 + t * 850;
      const by = (1 - t) * (1 - t) * 180 + 2 * (1 - t) * t * 240 + t * t * 170;
      jazz += `<circle cx="${bx.toFixed(0)}" cy="${(by + 12).toFixed(0)}" r="11" fill="url(#lampglow)"/><circle cx="${bx.toFixed(0)}" cy="${(by + 12).toFixed(0)}" r="3.5" fill="#ffe9a0"/>`;
    }
    const notes = [[2320, 372, "♪", 0.9], [2372, 342, "♫", 0.75], [2300, 332, "♪", 0.65], [2404, 384, "♬", 0.8], [2350, 300, "♪", 0.55]]
      .map(([nx, ny, n, o]) => `<text x="${nx}" y="${ny}" text-anchor="middle" font-size="22" fill="#ffd166" opacity="${o}">${n}</text>`).join("");
    const jazzSign = `<rect x="2116" y="326" width="168" height="30" rx="8" fill="#2b2d42" stroke="#ffd166" stroke-width="3"/><text x="2200" y="347" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="16" fill="#ffd166">♪ JAZZ NIGHT ♪</text>`;
    const stageGlow = `<ellipse cx="2355" cy="${FEET - 6}" rx="90" ry="16" fill="#ffd166" opacity=".22"/>`;
    // Laurel Trail lantern glow + fireflies, and a night owl on the Grist Mill
    const laurelGlow = [4700, 4950, 5150].map((lx) => `<circle cx="${lx}" cy="${FEET - 120}" r="46" fill="url(#lampglow)" opacity=".8"/>`).join("");
    let fireflies = "";
    for (let i = 0; i < 8; i++) {
      const fx = 4550 + (i * 173) % 700, fy = 380 + (i * 61) % 140;
      fireflies += `<circle class="firefly" cx="${fx}" cy="${fy}" r="2.5" fill="#ffe9a0" style="animation-delay:${(-(i * 0.7)).toFixed(1)}s"/>`;
    }
    const owl = `<text x="4032" y="286" font-size="20">🦉</text>`;
    // neon OPEN signs on King St shops + a shooting star + Silver Lake shimmer
    const neon = `<g><rect x="1252" y="336" width="66" height="26" rx="6" fill="none" stroke="#ff6fa5" stroke-width="3"/><text x="1285" y="355" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="15" fill="#ff6fa5">OPEN</text><rect x="1246" y="330" width="78" height="38" rx="9" fill="#ff6fa5" opacity=".14"/></g>
      <g><rect x="1706" y="336" width="66" height="26" rx="6" fill="none" stroke="#4cc9f0" stroke-width="3"/><text x="1739" y="355" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="15" fill="#4cc9f0">OPEN</text><rect x="1700" y="330" width="78" height="38" rx="9" fill="#4cc9f0" opacity=".14"/></g>
      <g><ellipse cx="1734" cy="195" rx="54" ry="36" fill="#ff6fa5" opacity=".13"/><rect x="1700" y="172" width="68" height="46" rx="7" fill="none" stroke="#ff6fa5" stroke-width="2" opacity=".85"/><text x="1743" y="194" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#ff9ecf">ETHEL'S</text><text x="1743" y="205" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5.5" fill="#7adfff">LOUNGE</text></g>`;
    /* round 112: Princess Twin marquee — chase bulbs under the cinema sign (king district: world = local + 900) */
    const cinemaMarquee = `<g>
      <ellipse cx="1525" cy="172" rx="86" ry="30" fill="#ffd166" opacity=".12"/>
      <rect x="1462" y="200" width="126" height="8" rx="3" fill="#7a1f2b"/>
      ${Array.from({ length: 10 }, (_, i) => `<circle class="mbulb" cx="${(1468 + i * 12.6).toFixed(1)}" cy="212" r="2.6" fill="#ffd166"/>`).join("")}
    </g>`;
    const shootingStar = `<g id="shoot"><path d="M1560 54 L1408 118" stroke="#fff" stroke-width="2.5" opacity=".7" stroke-linecap="round"/><circle cx="1560" cy="54" r="3" fill="#fff"/></g>`;
    const lakeShimmer = [3520, 3600, 3680, 3760, 3830].map((sx, i) => `<circle class="shimmer" cx="${sx}" cy="${505 + (i % 3) * 9}" r="2.5" fill="#fff" style="animation-delay:${-(i * 0.5)}s"/>`).join("");
    return `
    <defs><radialGradient id="lampglow"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".85"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient>
    <linearGradient id="nightTint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1035" stop-opacity=".5"/><stop offset="1" stop-color="#0b1035" stop-opacity="0"/></linearGradient>
    <radialGradient id="moonglow"><stop offset="0" stop-color="#fdf6d8" stop-opacity=".35"/><stop offset="1" stop-color="#fdf6d8" stop-opacity="0"/></radialGradient></defs>
    <rect width="${W}" height="640" fill="#101a4d" opacity=".52"/>
    <rect width="${W}" height="380" fill="url(#nightTint)"/>
    ${stars}
    <g class="constellation" stroke="#fff" stroke-width="1" opacity=".22" fill="none">
      <path d="M520 70 L600 108 L688 92 L760 140"/><path d="M1980 60 L2060 96 L2150 84 L2210 128 L2300 118"/><path d="M4700 80 L4780 112 L4860 92 L4930 132"/>
    </g>
    <g fill="#fff" class="cstar"><circle cx="520" cy="70" r="2.2"/><circle cx="600" cy="108" r="2.6"/><circle cx="688" cy="92" r="2"/><circle cx="760" cy="140" r="2.4"/><circle cx="1980" cy="60" r="2.2"/><circle cx="2060" cy="96" r="2.6"/><circle cx="2150" cy="84" r="2"/><circle cx="2210" cy="128" r="2.4"/><circle cx="2300" cy="118" r="2"/><circle cx="4700" cy="80" r="2.2"/><circle cx="4780" cy="112" r="2.6"/><circle cx="4860" cy="92" r="2"/><circle cx="4930" cy="132" r="2.4"/></g>
    <circle cx="330" cy="92" r="58" fill="url(#moonglow)"/>
    <circle cx="330" cy="92" r="34" fill="#fdf6d8"/><circle cx="318" cy="82" r="6" fill="#e8dfb8"/><circle cx="344" cy="102" r="8" fill="#e8dfb8"/>
    ${beams}${shopWins}${homeWins}${carnegieNight}${cinemaMarquee}
    <g class="silhouettes"><circle cx="82" cy="418" r="9" fill="#1b2440" opacity=".8"/><rect x="70" y="428" width="24" height="24" rx="8" fill="#1b2440" opacity=".8"/><circle cx="482" cy="418" r="9" fill="#1b2440" opacity=".8"/><rect x="470" y="428" width="24" height="24" rx="8" fill="#1b2440" opacity=".8"/></g>
    ${porchGlow}${lamps}
    ${stageGlow}${jazz}${jazzSign}${notes}
    ${laurelGlow}${fireflies}${owl}
    ${neon}${shootingStar}${lakeShimmer}
    <g class="fw-burst" stroke-linecap="round">
      <g stroke="#ffd166" stroke-width="2"><path d="M2120 96 v-18 M2120 96 v18 M2120 96 h-18 M2120 96 h18 M2108 84 l-12 -12 M2132 84 l12 -12 M2108 108 l-12 12 M2132 108 l12 12"/></g>
      <g stroke="#ef476f" stroke-width="2"><path d="M2420 70 v-14 M2420 70 v14 M2420 70 h-14 M2420 70 h14 M2410 60 l-10 -10 M2430 60 l10 -10 M2410 80 l-10 10 M2430 80 l10 10"/></g>
      <g stroke="#4cc9f0" stroke-width="2"><path d="M2610 122 v-12 M2610 122 v12 M2610 122 h-12 M2610 122 h12 M2602 114 l-8 -8 M2618 114 l8 -8 M2602 130 l-8 8 M2618 130 l8 8"/></g>
    </g>`;
  }

  /* ---------------- winter layer (Winterloo) ---------------- */
  function buildWinterLayer() {
    let drift = "M0 550";
    for (let x = 0; x < W; x += 150) {
      drift += ` Q${x + 38} 538 ${x + 75} 550 Q${x + 112} 562 ${x + 150} 550`;
    }
    const roofs = [[922, 190, 344], [1170, 230, 300], [1430, 180, 340], [1640, 200, 310]]
      .map(([x, w, h]) => `<rect x="${x - 8}" y="${FEET - h - 22}" width="${w + 16}" height="9" rx="4" fill="#fff"/>`).join("");
    const houseSnow = [[40, 170], [240, 170], [440, 200]].map(([x, w]) => {
      const y0 = FEET - 200, cx = x + w / 2;
      return `<path d="M${x - 12} ${y0} L${cx} ${y0 - 64} L${x + w + 12} ${y0}" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/>`;
    }).join("");
    const gazeboSnow = `<path d="M738 468 L790 428 L842 468" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>`;
    /* round 86: Winterloo claims the Carnegie Library — roof ridge, pediment, chimney cap, window sills, front steps and corner drifts */
    const carnegieSnow = `<path d="M668 302 H868" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none"/>
      <path d="M722 316 L768 286 L814 316" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>
      <rect x="835" y="262" width="28" height="7" rx="3" fill="#fff"/>
      <rect x="678" y="405" width="36" height="6" rx="3" fill="#fff"/>
      <rect x="750" y="405" width="36" height="6" rx="3" fill="#fff"/>
      <rect x="822" y="405" width="36" height="6" rx="3" fill="#fff"/>
      ${[0, 1, 2, 3].map((i) => `<path d="M${744 - i * 6} ${533 + i * 7} h${48 + i * 12}" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`).join("")}
      <ellipse cx="654" cy="558" rx="22" ry="7" fill="#fff"/>
      <ellipse cx="882" cy="558" rx="22" ry="7" fill="#fff"/>`;
    const treeSpots = [[225, .75], [425, .75], [668, .9], [3520, 1.1], [3880, .9], [4140, 1], [4440, 1.15]];
    const treeSnow = treeSpots.map(([x, s]) => {
      const cy = FEET - 60 - 40 * s;
      return `<ellipse cx="${x}" cy="${cy - 26 * s}" rx="${30 * s}" ry="${11 * s}" fill="#fff"/>`;
    }).join("");
    const stallSnow = [[2786], [2986], [3186]].map(([x]) => `<rect x="${x}" y="404" width="192" height="10" rx="5" fill="#fff"/>`).join("");
    const lake = `<g transform="translate(900 0)">
      <path d="M2580 540 Q2620 470 2760 478 Q2920 486 2960 540 Z" fill="#e9f5fc"/>
      <path d="M2640 516 q40 -8 80 0 M2760 528 q50 -8 100 2 M2700 500 q30 -6 60 0" stroke="#c9e2f0" stroke-width="3" fill="none"/>
    </g>`;
    const snowman = `<g transform="translate(3660 538)">
      <circle cx="0" cy="-16" r="18" fill="#fff"/><circle cx="0" cy="-44" r="13" fill="#fff"/><circle cx="0" cy="-64" r="9" fill="#fff"/>
      <path d="M8 -66 l10 3 l-10 3 Z" fill="#e8a13c"/>
      <circle cx="-3" cy="-66" r="1.6" fill="#333"/><circle cx="3" cy="-66" r="1.6" fill="#333"/>
      <path d="M-12 -46 L-26 -56 M12 -46 L26 -54" stroke="#8d5b4c" stroke-width="3" stroke-linecap="round"/>
      <path d="M-11 -52 Q0 -46 11 -52 L11 -47 Q0 -41 -11 -47 Z" fill="#e5533d"/>
      <circle cx="0" cy="-40" r="2" fill="#333"/><circle cx="0" cy="-32" r="2" fill="#333"/>
    </g>`;
    const rink = `<g>
      <ellipse cx="2020" cy="562" rx="160" ry="34" fill="#dff0fa" stroke="#fff" stroke-width="8"/>
      <ellipse cx="2020" cy="562" rx="120" ry="24" fill="none" stroke="#c9e2f0" stroke-width="3"/>
      <g transform="translate(1950 556)">
        <path d="M-8 -48 Q0 -55 8 -48" stroke="#ffd166" stroke-width="4" fill="none"/>
        <circle cx="0" cy="-44" r="8" fill="#ffd9b8"/>
        <path d="M-9 -30 Q0 -38 9 -30 L7 -12 L-7 -12 Z" fill="#4361ee"/>
        <path d="M-4 -12 L-7 0 M4 -12 L8 0" stroke="#2b2d42" stroke-width="4" stroke-linecap="round"/>
        <path d="M-12 0 L4 0 M-2 0 L12 0" stroke="#8a8a99" stroke-width="2.5"/>
        <path d="M-9 -28 L-17 -34 M9 -28 L17 -22" stroke="#ffd9b8" stroke-width="4" stroke-linecap="round"/>
      </g>
      <g transform="translate(2090 560) scale(-1 1)">
        <path d="M-8 -48 Q0 -55 8 -48" stroke="#ef476f" stroke-width="4" fill="none"/>
        <circle cx="0" cy="-44" r="8" fill="#f2c39b"/>
        <path d="M-9 -30 Q0 -38 9 -30 L7 -12 L-7 -12 Z" fill="#e5533d"/>
        <path d="M-4 -12 L-8 0 M4 -12 L7 0" stroke="#2b2d42" stroke-width="4" stroke-linecap="round"/>
        <path d="M-12 0 L3 M-2 0 L12 0" stroke="#8a8a99" stroke-width="2.5"/>
        <path d="M-9 -28 L-18 -22 M9 -28 L16 -36" stroke="#f2c39b" stroke-width="4" stroke-linecap="round"/>
      </g>
      <text x="2020" y="512" text-anchor="middle" font-size="14" font-weight="bold" fill="#5b8db8">❄ PUBLIC SQUARE RINK ❄</text>
    </g>`;
    const qst = GameAPI.state;
    const kingStage = qst.qIdx > 2 || qst.qSnow >= 3 ? 3 : qst.qSnow;
    let snowKing = "";
    if (kingStage >= 1) snowKing += `<ellipse cx="790" cy="540" rx="26" ry="20" fill="#fff"/>`;
    if (kingStage >= 2) snowKing += `<circle cx="790" cy="506" r="14" fill="#fff"/>
      <path d="M768 512 L750 500 M812 512 L830 498" stroke="#8d5b4c" stroke-width="3" stroke-linecap="round"/>`;
    if (kingStage >= 3) snowKing += `<circle cx="785" cy="502" r="1.8" fill="#333"/><circle cx="795" cy="502" r="1.8" fill="#333"/>
      <path d="M790 508 l8 3 l-8 3 Z" fill="#e8a13c"/>
      <path d="M776 490 L781 478 L786 488 L790 474 L794 488 L799 478 L804 490 Q790 484 776 490 Z" fill="#ffd166"/>
      <path d="M778 516 Q790 524 802 516 L802 522 Q790 530 778 522 Z" fill="#e5533d"/>`;
    return `
    <rect width="${W}" height="640" fill="#dfeaf7" opacity=".28"/>
    <path d="${drift} L${W} 600 L0 600 Z" fill="#fff" opacity=".92"/>
    ${roofs}${houseSnow}${gazeboSnow}${carnegieSnow}${treeSnow}${stallSnow}
    ${lake}${snowman}${snowKing}${rink}`;
  }

  function snowfall() {
    let f = "";
    for (let i = 0; i < 70; i++) {
      const x = (i * 173 + 40) % W;
      const dur = 5 + (i % 7);
      const delay = -(((i * 137) % 100) / 10);
      f += `<circle class="flake" cx="${x}" cy="${(i * 97) % 600}" r="${1.6 + (i % 3)}" fill="#fff" opacity=".85" style="animation-duration:${dur}s;animation-delay:${delay}s"/>`;
    }
    return f;
  }

  /* ---------------- rainy-day weather ---------------- */
  function buildRainLayer() {
    let drops = "";
    for (let i = 0; i < 80; i++) {
      const x = (i * 197 + 30) % W;
      const y = (i * 89) % 540;
      const dur = (0.9 + (i % 5) * 0.12).toFixed(2);
      const delay = (-(((i * 53) % 10) / 10)).toFixed(1);
      drops += `<line class="drop" x1="${x}" y1="${y}" x2="${x - 6}" y2="${y + 22}" stroke="#a8c8e8" stroke-width="2.5" stroke-linecap="round" opacity=".55" style="animation-duration:${dur}s;animation-delay:${delay}s"/>`;
    }
    const puddleSpots = [[150, 574], [480, 578], [750, 572], [1000, 576], [1300, 572], [1750, 576], [2000, 570], [2400, 574], [2900, 572], [3200, 576], [3700, 574], [4200, 570]];
    const puddles = puddleSpots.map(([px, py], i) =>
      `<ellipse cx="${px}" cy="${py}" rx="36" ry="7" fill="#9fc5e8" opacity=".5"/>` +
      `<circle class="ripple" cx="${px + (i % 3) - 1}" cy="${py}" r="10" fill="none" stroke="#cfe3f5" stroke-width="2" style="animation-delay:${(i * 0.3).toFixed(1)}s"/>`).join("");
    const flash = `<rect class="flash" width="${W}" height="640" fill="#eaf2ff" opacity="0"/>`;
    return `<rect width="${W}" height="640" fill="#5a7aa8" opacity=".14"/>${drops}${puddles}${flash}`;
  }

  function umbrellaSvg(on) {
    return `<g id="player-umb" style="display:${on ? "" : "none"}">
      <rect x="208" y="-14" width="4" height="14" rx="2" fill="#7a5c48"/>
      <path d="M118 66 Q210 -18 302 66 Q279 52 256 66 Q233 52 210 66 Q187 52 164 66 Q141 52 118 66 Z" fill="#e5533d"/>
      <path d="M210 -14 L210 66 M164 66 Q187 52 210 66 M256 66 Q233 52 210 66" stroke="rgba(0,0,0,.15)" stroke-width="2.5" fill="none"/>
      <rect x="207" y="66" width="6" height="230" rx="3" fill="#7a5c48"/>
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
      skin: p(SKINS.length), hairStyle: 1 + p(HAIR_STYLES.length - 1), hairColor: p(HAIR_COLORS.length),
      eyes: p(4), brows: p(3), mouth: p(4), blush: seed % 2 === 0,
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
      npcs += `<g class="npc" data-i="${i}" transform="translate(${tx} ${ty}) scale(${s} ${s})"><g class="npc-in" style="animation-delay:${-(i * 0.7)}s">${buildCharacter(n.state || npcState(i + 3))}</g>
        <g transform="translate(210 ${-30})"><circle r="16" fill="#fff" stroke="#e0b7cf" stroke-width="3"/><text y="6" text-anchor="middle" font-size="16">${n.emoji}</text></g></g>`;
    });
    const st = GameAPI.state;
    svg.innerHTML = buildWorld() + npcs + questMarkers() +
      `<g id="winter-layer" class="${st.winter ? "" : "off"}">${buildWinterLayer()}</g>` +
      `<g id="night-layer" class="${st.night ? "" : "off"}">${buildNightLayer()}</g>` +
      `<g id="snowfall" class="${st.winter ? "" : "off"}">${snowfall()}</g>` +
      `<g id="sky-tint" class="${st.skyMode && st.skyMode !== "day" ? st.skyMode : ""}"><defs>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8c3c" stop-opacity=".30"/><stop offset=".55" stop-color="#ff7850" stop-opacity=".12"/><stop offset="1" stop-color="#8c3258" stop-opacity=".17"/></linearGradient>
        <linearGradient id="dawnGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8278dc" stop-opacity=".24"/><stop offset=".6" stop-color="#ffaac0" stop-opacity=".13"/><stop offset="1" stop-color="#ffdcB4" stop-opacity=".13"/></linearGradient>
      </defs><rect class="tint-gold" width="${W}" height="640" fill="url(#goldGrad)"/><rect class="tint-dawn" width="${W}" height="640" fill="url(#dawnGrad)"/></g>` +
      `<g id="rain-layer" class="${st.rain ? "" : "off"}">${buildRainLayer()}</g>` +
      `<g class="dogpark-props" transform="translate(3910 560)"><ellipse cx="0" cy="-4" rx="13" ry="3.5" fill="#4cc9f0"/><ellipse cx="0" cy="-5.5" rx="8" ry="2" fill="#fff" opacity=".7"/><g transform="translate(34 -2) rotate(-18)"><rect x="-7" y="-2" width="14" height="4" rx="2" fill="#f4ead0"/><circle cx="-8" cy="-2" r="3" fill="#f4ead0"/><circle cx="-8" cy="2" r="3" fill="#f4ead0"/><circle cx="8" cy="-2" r="3" fill="#f4ead0"/><circle cx="8" cy="2" r="3" fill="#f4ead0"/></g></g>` +
      (st.pet ? `<g id="dog-g" transform="translate(${dogX} ${FEET}) scale(${dogDir} 1)"><g class="dog-in">${dogSvg()}</g></g>` : "") +
      `<g id="player-g"><ellipse cx="210" cy="592" rx="92" ry="14" fill="rgba(0,0,0,.14)"/><g id="player-bob">${buildCharacter(st)}${umbrellaSvg(st.rain)}</g></g>`;
    svg.querySelector("#player-bob").classList.remove("char");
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
    const b = $("#btn-season");
    if (b) b.textContent = on ? "☀️ Summer" : "❄️ Winterloo";
  }

  function updateNightUI() {
    const on = GameAPI.state.night;
    const layer = document.querySelector("#night-layer");
    if (layer) layer.classList.toggle("off", !on);
    const rl = document.querySelector("#rain-layer");
    if (rl) rl.classList.toggle("lightning", on && GameAPI.state.rain);
    const mm = document.querySelector("#minimap");
    if (mm) mm.classList.toggle("dim", on);
    const b = $("#btn-night");
    if (b) b.textContent = on ? "☀️ Daytime" : "🌙 Nighttime";
  }

  /* round 68: golden hour + dawn sky moods */
  function updateSkyUI() {
    const m = GameAPI.state.skyMode || "day";
    const g = document.querySelector("#sky-tint");
    if (g) { g.classList.toggle("golden", m === "golden"); g.classList.toggle("dawn", m === "dawn"); }
    const b = $("#btn-sky");
    if (b) b.textContent = m === "golden" ? "🌄 Dawn Sky" : m === "dawn" ? "☀️ Midday Sky" : "🌇 Golden Hour";
  }

  function updateWeatherUI() {
    const on = GameAPI.state.rain;
    const layer = document.querySelector("#rain-layer");
    if (layer) layer.classList.toggle("off", !on);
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
    const s = SCALE * player.dir;
    const tx = player.x - SCALE * player.dir * 210;
    const ty = FEET - SCALE * 590;
    const g = document.querySelector("#player-g");
    if (g) g.setAttribute("transform", `translate(${tx} ${ty}) scale(${s} ${SCALE})`);
  }

  function nearest() {
    let best = null, bd = 1e9;
    const spots = GameAPI.state.winter ? SPOTS.concat([RINK_SPOT, HOLIDAY_SPOT, ...WINTER_SPOTS]) : SPOTS;
    for (const sp of spots) { const d = Math.abs(player.x - sp.x); if (d < 58 && d < bd) { bd = d; best = { kind: "spot", o: sp }; } }
    for (const q of questSpots()) { const d = Math.abs(player.x - q.x); if (d < 58 && d < bd) { bd = d; best = { kind: "quest", o: q }; } }
    NPCS.forEach((n, i) => { const d = Math.abs(player.x - n.x); if (d < 46 && d < bd) { bd = d; best = { kind: "npc", o: n, i }; } });
    for (const f of FINDS) { const d = Math.abs(player.x - f.x); if (d < 44 && d < bd) { bd = d; best = { kind: "find", o: f }; } }
    if (GameAPI.state.pet) {
      const d = Math.abs(player.x - dogX);
      if (d < 46 && d < bd) { bd = d; best = { kind: "dog" }; }
    }
    return best;
  }

  /* Bitsy sightings & the puppy outing side-quest */
  const BITSY_SPOTS = [
    { x: 1370, key: "bitsyKing", text: "🐈 Meow! A flash of orange on the King St. sidewalk — Bitsy was definitely just here!" },
    { x: 4070, key: "bitsyMill", text: "🐈 A tail tip disappears behind the Grist Mill… Bitsy's been chasing mill mice again!" },
    /* round 112: Bitsy ranges wider */
    { x: 2880, key: "bitsyIon", text: "🐈 An orange blur trots the ION platform edge — Bitsy was chasing the light rail again. The doors opened; she was not on it." },
    { x: 5050, key: "bitsyLaurel", text: "🐈 Bitsy is sunbathing on a Laurel Trail rock, tail flicking at nothing in particular. The trail's unofficial supervisor." },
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
    if (st.pet && !st.winter && !st.done.dogBall && Math.abs(player.x - 3465) < 70) {
      st.done.dogBall = true; GameAPI.save();
      toast("🎾 The pup spots a splash-pad tennis ball by the fountain and retrieves it like a champion. It presents it, dripping, for inspection.");
      heartBurst(dogX, FEET - 80);
      beep(700, 0.05, "sine"); beep(880, 0.07, "sine", 0.04, 0.07);
    }
    if (st.pet && !st.done.dogLake && Math.abs(player.x - 3700) < 80) {
      st.done.dogLake = true; GameAPI.save();
      toast("🐶 The pup sniffs up a driftwood stick by Silver Lake — officially the best stick in the Waterloo Region!");
      heartBurst(dogX, FEET - 80);
      beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
    }
    if (!st.dogQ || !st.pet) return;
    if (st.dogQ === 1 && Math.abs(player.x - 2355) < 90) {
      st.dogQ = 2; GameAPI.save(); updateQuestUI();
      toast("🎷 The busker plays a special jingle — the pup's tail goes WWOOOSH! Next stop: Seven Shores!");
      heartBurst(dogX, FEET - 80);
      beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
    } else if (st.dogQ === 2 && Math.abs(player.x - 1800) < 90) { /* round 113: Seven Shores moved to its Regina St slot */
      st.dogQ = 3; st.buns++; GameAPI.save(); updateQuestUI(); updateHUD();
      toast("🥐 The Seven Shores staff adores the pup — a sticky bun, on the house! Head home to show the neighbour!");
      heartBurst(dogX, FEET - 80);
    }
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
    const label = `✦ ${d[0]} · Uptown Waterloo ✦`;
    if (pc.textContent !== label) pc.textContent = label;
  }

  const DISTRICTS = [
    ["Albert St.", 0, 900],
    ["King Street", 900, 1860],
    ["Public Square", 1860, 2750],
    ["Farmers' Market", 2750, 3450],
    ["Waterloo Park", 3450, 4500],
    ["Laurel Trail", 4500, 5301],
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
    if (player.x <= 1860 || player.x >= 2750) return;
    const t = $("#toast");
    if (t && t.classList.contains("show")) return; // never stomp another toast
    st.done.jazzNight = true; GameAPI.save();
    toast("🎷 It's Jazz Fest night at Public Square — the busker's playing, the string lights are glowing, and someone saved you a front-row spot!");
    beep(523, 0.1, "sine"); beep(659, 0.1, "sine", 0.05, 0.1); beep(784, 0.14, "sine", 0.05, 0.2);
  }

  /* rainy-day puddle hopping */
  const PUDDLES = [
    { x: 150, key: "pud1", line: "💦 SPLASH! You hop the Albert St. puddle — boots first, giggle second." },
    { x: 1000, key: "pud2", line: "💦 SPLASH! The King St. puddle erupts in a crown of sparkles. Chef's kiss." },
    { x: 2000, key: "pud3", line: "💦 SPLASH! Three perfect hops across the Public Square puddles. Not a sock wet." },
    { x: 3200, key: "pud4", line: "💦 SPLASH! A hidden puddle by the picnic table — the sneaky one. +1 🪙 (a frog dares you)." },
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
    if (Math.abs(player.x - 3980) > 90) return;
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
    if (Math.abs(player.x - 790) > 60) return;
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
    if (Math.abs(player.x - 1400) > 40) return; /* round 113: plaque by the Huether at 59 King St N */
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
    if (Math.abs(player.x - 1050) > 45) return;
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
    { x: 350, key: "momDandelion", text: "💨 You blow a dandelion clock on Albert Street and the seeds ride the breeze toward Carnegie Green. Make a wish!" },
    { x: 760, key: "momKite", cond: (st) => !st.winter, text: "🪁 A kite dances over Carnegie Green and the gazebo crowd applauds every loop. A free summer show!" },
    { x: 850, key: "momBook", text: "📗 A library book tumbles out of a bag near the gazebo — 'The Story of Waterloo, Grade 3.' Someone's homework is due!" },
    { x: 880, key: "momZebra", text: "🚸 You cross King Street at the zebra stripes exactly like a local: eyes open, snack in pocket, no thoughts." },
    { x: 540, key: "momPorch", cond: (st) => st.night, text: "🏡 The porch light at number 85 is on just for you. Home is the coziest word in Uptown." },
    { x: 790, key: "momGazeboStars", cond: (st) => st.winter && st.night, text: "⭐ Snow hush, warm stars — the Carnegie Green gazebo sparkles like a Winterloo snow globe." },
    { x: 1600, key: "momBandana", cond: (st) => st.pet && st.unlocked.includes("dogBandana"), text: "📸 A visitor on King Street stops everything: 'Is that bandana PUP real?!' The pup poses. The pup knows." },
    { x: 1700, key: "momRainbow", cond: (st) => st.rain, text: "🌈 A rainbow arcs over the King Street shops while the rain keeps falling. Double weather!" },
    { x: 2020, key: "momRink", cond: (st) => st.winter, text: "⛸️ You lace up for a lap of the Winterloo rink — the blades sing on the cold square." },
    { x: 2355, key: "momEncore", cond: (st) => st.done.busker, text: "🎷 The busker spots a fan and plays a full encore just for you. The tip jar is officially jingling." },
    { x: 2555, key: "momPiano", coins: 2, text: "🎹 Someone left a street piano by the ION platform. You play a wobbly little tune — a commuter drops coins in your pocket. +2 🪙" },
    { x: 450, key: "momYellowDoor", text: "🚪 Someone on Albert repainted their front door sunshine yellow over the weekend. The whole street agreed it was the right call before a single word was said." },
    { x: 3620, key: "momMapleBench", text: "🍁 You take a breather under the big maple in Waterloo Park. A leaf detaches, spirals down, and lands precisely on your knee. It chose you. Destiny." },
    { x: 2760, key: "momMarketPyramid", text: "🍅 The market vendors are stacking tomato pyramids — each one more perfect than the last. A customer asks if they're for sale. 'For admiring,' says the vendor. 'But yes.'" },
    { x: 250, key: "momFrontYard", text: "🌼 The front garden at number 83 is in full bloom — tulips straight as soldiers. The neighbours water each other's plants when away. That's the Uptown way." },
    { x: 4550, key: "momTrailSign", text: "🌲 The trail fork signpost: Carnegie Green this way, Laurel Trail that way. Every path in Uptown smells like adventure and fresh-cut grass." },
    { x: 4870, key: "momMuralPre", text: "🎨 You stop to admire the Laurel mural up close — you can see every brushstroke. A kid painted a tiny you into the corner. You're in the art now!" },
    { x: 1820, key: "momBusStop", text: "🚌 The No. 20 bus hums up to the King St stop. The driver gives a friendly two-beep hello just for you." },
    { x: 2110, key: "momCafeBun", text: "🥐 Warm sticky-bun air drifts out of the King St café. You grab one and hold it like a little edible mug warmer." },
    { x: 1730, key: "momCrosswalkSnack", text: "🚸 You nail the King St crosswalk like a true local — eyes forward, snack in pocket, not a crumb dropped." },
    { x: 3690, key: "momDuckQueue", text: "🦆 The Silver Lake ducks have formed an orderly queue by the boardwalk. One waddles up and inspect your pockets for crumbs. Clean bill of health!" },
    { x: 3000, key: "momSparrow", text: "🐦 A sparrow lands on the market awning, tilts its head, and judgementally eyeballs your tomato choices." },
    { x: 4060, key: "momFrog", cond: (st) => st.night, text: "🐸 A frog by the mill creek serenades the water wheel all night. It's better than the busker. (Don't tell the busker.)" },
    { x: 4260, key: "momChicken", coins: 1, text: "🐔 A farm chicken marches across the road like she owns Eby Farmstead (she does). +1 🪙 dropped in the scuffle!" },
    { x: 5200, key: "momTrailEnd", text: "🌲 Mile marker: the east end of Laurel Trail! You made it all the way from the porch at 85 Albert St. What a stroll." },
    { x: 1467, key: "momBell", cond: (st) => st.night, text: "🕰️ The old Huether bell chimes the hour over King Street. Night owls and early risers both look up." }, /* round 113: follows the Huether to 59 King St N */
    { x: 2200, key: "momBubbles", cond: (st) => !st.winter, text: "🫧 A kid at Public Square blows a handful of bubbles and the whole square chases them. One pops on your nose. Perfect." },
    { x: 4150, key: "momMaple", cond: (st) => !st.winter, text: "🍁 A maple seed spins down and lands in your hair. The park trees are practicing their helicopter impressions." },
    { x: 4690, key: "momFactory", text: "🎨 The old Button Factory's arts wall: giant painted buttons where real ones used to be stamped. Uptown keeps making things — just prettier ones now." },
    { x: 600, key: "momLibrary", cond: (st) => !st.winter, text: "📚 The little library box on Albert St: leave a book, take a book. Tonight it's a dragon story with a dog on the cover. Perfect." },
    { x: 1565, key: "momWindow", cond: (st) => !st.winter, text: "🛍️ Window-shopping spree on King Street: scarves, sneakers, one hat you absolutely must try on. The mannequin judges. You buy the hat anyway." }, /* round 113: follows Willis Way Wears */
    { x: 3820, key: "momBirds", cond: (st) => !st.winter, text: "🐦 You share your snack crumbs with the park birds and they form a tiny, chirping queue. Customer service at its finest." },
    { x: 2900, key: "momFireflies", cond: (st) => st.night, text: "✨ Fireflies blink on along the trail edge — someone starts counting, loses track at nine, and starts over. Nobody wins." },
    { x: 1900, key: "momRainDance", cond: (st) => st.rain, text: "💃🌧️ In the rain at Public Square, an umbrella spins like a dance partner. Someone starts a two-step. The rain applauds in splashes." },
    { x: 1130, key: "momSnail", cond: (st) => st.rain, text: "🐌 A garden snail crosses the King Street sidewalk with the confidence of a parade marshal. You cheer it on all the way to the storm drain." },
    { x: 2620, key: "momCircus", cond: (st) => !st.winter, text: "🎪 A new poster flaps up by the ION platform: BUSKER CARNIVAL — one night only, all ages, infinite applause. Mark it on your calendar." },
    { x: 5050, key: "momStars", cond: (st) => st.night, text: "🔭 Someone set up a telescope on Laurel Trail. Through the eyepiece: the moon, a few honest stars, and one very impressed squirrel." },
    { x: 805, key: "momPicnic", cond: (st) => !st.winter, text: "🧺 A picnic blanket spreads out by the Carnegie Green gazebo — sandwiches, lemonade, and a very official referee dog." },
    { x: 3045, key: "momBee", cond: (st) => !st.winter, text: "🐝 A honeybee inspects the market flowers with total professionalism. The bee gives the sunflowers a B+." },
    { x: 1650, key: "momCarols", cond: (st) => st.winter, text: "🎶 Carollers wanders up King Street with a hand-cranked organ. Someone tosses in change, someone joins in badly, and the whole block sings anyway." },
    { x: 2460, key: "momIonDing", text: "🔔 The ION doors ding as the train glides in — a grandmother explains the light rail to a visitor with the pride of a city mayor. The visitor leaves convinced." },
    { x: 4400, key: "momDeer", cond: (st) => !st.winter, text: "🦌 A deer steps to the edge of Waterloo Park, considers the picnic crowds, and decides Uptown is officially the wilder place. It bows out like a gentleman." },
    { x: 2830, key: "momTomato", text: "🍅 You catch a perfect-red tomato tossed gently between the market stalls. The vendor salutes your catching skills and slips you a second one, for your troubles." },
    { x: 4330, key: "momCarrot", text: "🥕 A farm dog trots up with a carrot the size of your arm. 'Found it,' say its eyes. 'It's mine now.' The dog disagrees with nothing and walks off proud." },
    { x: 4780, key: "momEcho", text: "🗣️ You call out once on Laurel Trail and the valley calls back in three languages. The echo is clearly the more dramatic one." },
    /* round 112: three more hiding around town */
    { x: 1770, key: "momComicWind", cond: (st) => !st.winter, text: "🦸 A longbox comic blows out of Carry-On and lands at your feet, face-up: a hero's first issue. You read it standing under the lamppost." }, /* round 113: follows Carry-On 32 */
    { x: 2620, key: "momTriadNight", cond: (st) => st.night, text: "🕯️ At night the candles at the empty plinth glow soft and gold. The whole street keeps a light on for Triad." },
    { x: 1680, key: "momMarquee", cond: (st) => st.night, text: "🎬 The Princess Twin marquee chases its bulbs across King St N. Whatever's playing, the line around the block says it's worth it." }, /* round 113: follows the Princess Twin 46 */
  ];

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
      toast(m.text);
      const momCount = Object.keys(st.done).filter((k) => k.indexOf("mom") === 0).length;
      if (momCount >= 20 && !st.done.momentMaster) {
        st.done.momentMaster = true; GameAPI.save(); updateHUD();
        setTimeout(() => toast("📸 MOMENT COLLECTOR — 20 hidden moments discovered! You see Uptown like a local artist sees it."), 2000);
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
    const feet = mode === "world" ? FEET : IFEET;
    const lx = (e.clientX - m.left - m.ox) / m.scale;
    const ly = (e.clientY - m.top - m.oy) / m.scale;
    let ax = lx;
    if (mode === "world") ax = m.vb[0] + lx; /* translate through the camera */
    return Math.abs(ax - px) < 85 && ly > feet - 265 && ly < feet + 20;
  }
  function startDrag(e, mode) {
    drag = { mode, startClientX: e.clientX, startPX: mode === "world" ? player.x : inside.px, lastClientX: e.clientX, moved: false };
    try { if (e.target && e.target.setPointerCapture) e.target.setPointerCapture(e.pointerId); } catch (err) { /* jsdom / older browsers */ }
    if (e.preventDefault) e.preventDefault();
    const svg = $(mode === "world" ? "#world-svg" : "#inside-svg");
    if (svg) svg.style.cursor = "grabbing";
  }
  function dragMove(e) {
    if (!drag) return;
    const mode = drag.mode;
    const svg = $(mode === "world" ? "#world-svg" : "#inside-svg");
    const dx = (e.clientX - drag.startClientX) / svgMap(svg).scale;
    if (Math.abs(e.clientX - drag.lastClientX) > 1) { drag.moved = true; drag.lastClientX = e.clientX; }
    if (mode === "world") {
      const nx = Math.max(60, Math.min(W - 60, drag.startPX + dx));
      if (nx !== player.x) { if (dx > 0.5) player.dir = 1; else if (dx < -0.5) player.dir = -1; player.x = nx; }
    } else if (inside) {
      const nx = Math.max(46, Math.min(734, drag.startPX + dx));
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
  function onAvatarPointerDown(e) {
    if (!modeOn || drag || !$("#modal").hidden) return;
    const mode = inside ? "inside" : "world";
    if (hitAvatar(e, mode)) startDrag(e, mode);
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
    const nw = Math.max(980, Math.min(2100, Math.round(640 * (w / h))));
    if (nw !== VIEWW) { VIEWW = nw; fitDirty = true; }
  }
  if (typeof window.ResizeObserver === "function") {
    try { new ResizeObserver(() => { fitDirty = true; }).observe($("#world-svg")); } catch (e) { /* jsdom */ }
  }
  window.addEventListener("resize", () => { fitViewport(); fitDirty = true; });
  window.addEventListener("orientationchange", () => { fitViewport(); fitDirty = true; });

  let promptFor = null;
  function frame(t) {
    const dt = Math.min((t - lastT) / 1000, 0.05); lastT = t;
    if (inside) {
      frameInside(dt);
      rafId = requestAnimationFrame(frame);
      return;
    }
    const speed = 280;
    let moving = !!(drag && drag.moved);
    if (keys.left) { player.x -= speed * dt; player.dir = -1; moving = true; }
    if (keys.right) { player.x += speed * dt; player.dir = 1; moving = true; }
    player.x = Math.max(60, Math.min(W - 60, player.x));

    if (fitDirty) { fitViewport(); fitDirty = false; }
    const camX = Math.max(0, Math.min(W - VIEWW, player.x - VIEWW / 2));
    $("#world-svg").setAttribute("viewBox", `${camX.toFixed(1)} 0 ${VIEWW} 640`);
    const pf = $("#par-far");
    if (pf) pf.setAttribute("transform", `translate(${(camX * 0.5).toFixed(1)} 0)`);
    const pcEl = $("#photo-caption");
    if (pcEl && !pcEl.hidden) updatePhotoCaption();
    const pm = $("#par-mid");
    if (pm) pm.setAttribute("transform", `translate(${(camX * 0.75).toFixed(1)} 0)`);

    const bob = document.querySelector("#player-bob");
    if (bob) bob.classList.toggle("walk", moving);
    updatePlayer();
    npcRoutine(dt);

    // puppy follows behind
    const dogEl = document.querySelector("#dog-g");
    if (dogEl && GameAPI.state.pet) {
      const target = player.x - 80 * player.dir;
      const dx = target - dogX;
      dogX += dx * Math.min(1, dt * 2.4);
      if (Math.abs(dx) > 6) dogDir = dx > 0 ? 1 : -1;
      dogEl.setAttribute("transform", `translate(${dogX.toFixed(1)} ${FEET}) scale(${dogDir} 1)`);
    }
    if (mmMarker) mmMarker.style.left = ((player.x / W) * 100).toFixed(2) + "%";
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
    dogWatch();

    const near = nearest();
    const pr = $("#prompt");
    const label = near ? (near.kind === "spot" || near.kind === "quest" || near.kind === "find"
      ? `${near.o.icon} ${near.o.label} — press E`
      : near.kind === "npc"
        ? `${near.o.emoji} ${near.o.name ? "Talk to " + near.o.name : "Talk"} — press E`
        : "🐶 Pet the pup — press E") : null;
    if (label !== promptFor) {
      promptFor = label;
      if (label) { pr.textContent = label; pr.hidden = false; } else { pr.hidden = true; }
    }
    rafId = requestAnimationFrame(frame);
  }

  function interact() {
    if (railRide) return;
    if (inside) {
      let best = null, bd = 52;
      for (const h of inside.hotspots) { const d = Math.abs(inside.px - h.x); if (d < bd) { bd = d; best = h; } }
      if (best) { sfx.hit(); best.fn(); }
      return;
    }
    const near = nearest();
    if (!near || busRide) return;
    if (near.kind === "dog") { petDog(); return; }
    if (near.kind === "quest") { handleQuest(near.o.qid); return; }
    if (near.kind === "find") { doFind(near.o); return; }
    if (near.kind === "npc") {
      const d = npcDialog(near.i);
      showModal(`<div class="dlg"><div class="dlg-face">${d.emoji}</div><p>${d.text}</p>${d.action ? `<button class="big-btn" id="dlg-action">${d.action.label}</button>` : ""}${d.gift ? `<button class="big-btn" id="dlg-gift">${d.gift.label}</button>` : ""}</div>`);
      if (d.action) $("#dlg-action").addEventListener("click", d.action.fn);
      if (d.gift) $("#dlg-gift").addEventListener("click", d.gift.fn);
      return;
    }
    if (busRide) return;
    ({ cafe: openCafe, bus: openBus, seven: openSeven, watami: openWatami, daldongnae: openDaldongnae, busker: openBusker, memory: openMemory, market: openMarket, farmHub: openFarmHub, shop: openShop, home: openHome, skate: openSkate, hotel: openHotel, mill: openMill, ionride: openIonRide, splash: openSplash, icecream: openIceCream, mural: openMural, fish: openFishing, bike: openBike, snowcone: openSnowCone, sled: openSled, holidayMarket: openHolidayMarket, dogpark: openDogPark, books: openBookstore, laurier: openLaurier, kci: openKci, rebel: openRebel, secondcup: openSecondCup, madras: openMadras, crown: openCrown, rosies: openRosies, plutus: openPlutus, longhaul: openLongHaul, loloan: openLoloan, leeandme: openLeeAndMe, communityGarden: openCommunityGarden, cityhall: openCityHall, timhortons: openTimHortons, starbucks: openStarbucks, kioskGuide: openKioskGuide, princessTwin: () => enterInterior("princessTwin"), library: openLibrary, ethels: openEthels, macgregor: openMacGregor, logschool: openLogSchool, roost: openRoost, jazzroom: openJazzRoom, midnightrun: openMidnightRun, oldfirehall: openOldFirehall, abeerb: openAbeErb, mortys: openMortys, carnegie: openCarnegie, wordsworth: openWordsWorth, carryon: openCarryOn, poppy: openPoppy, caesar1858: openCaesar1858, bell: openBell, triad: openTriad, laureltrail: openLaurelTrail })[near.o.game]();
    if (near.o.id && SPOT_ID_SET.has(near.o.id)) stampPassport(near.o);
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
      $("#rok").addEventListener("click", () => { closeModal(); checkFashionDog(); });
    }
  }

  /* ---------------- home: 85 Albert St ---------------- */
  function openHome() {
    showModal(`<div class="result"><div class="big-emoji">🏠💛</div>
      <h2>Welcome home — 85 Albert St!</h2>
      <p class="mini-sub">The porch light is on, the flower pots are watered, and your look is saved. This is the best porch on Albert Street.</p>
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
        toast("🌷 The porch pots are happy and watered. Geraniums appreciate consistency.");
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
      showModal(`<div class="result"><div class="big-emoji">🎁✨</div>
        <h2>A gift, just for you!</h2>
        <p>A little box on the porch step with a note in looping handwriting: <i>"For the best porch on Albert Street — the neighbours."</i> Inside: <b>${2 + bonus} 🪙</b> and a warm hug in gift-box form.</p>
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
        toast("🎂 The party bunting is still up on the porch. Birthdays are a state of mind!");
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
      showModal(`<div class="result"><div class="big-emoji">🥣🥮</div>
        <h2>Sticky bun kitchen — 85 Albert St</h2>
        <p class="mini-sub">Warm kitchen, big bowl, and the sticky bun recipe the neighbour gave us. Three steps: mix, bake, glaze!</p>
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
        ? "You've cracked a hole in the winter ice — patient fishing, Uptown style! Press Reel when the bobber dips into the green zone. Three casts."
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
      howto: "Saddle up on Albert Street! Pedal in rhythm and cruise the whole uptown loop — past the gazebo, down King Street, and home again. Four pedals, smooth strokes, no wobbles.",
      rounds: 4, per: 1, bonus: 4, speed: 2.2, flag: "bikeRide", resultEmoji: "🚴",
    });
  }

  /* ---------------- Seven Shores barista shift ---------------- */
  function openShift() {
    playTiming({
      emoji: "💼", title: "Barista Shift — Seven Shores", verb: "Serve",
      howto: "The morning rush is ON: sticky buns, lattes and spring rolls flying off the counter. Serve each order right in the rhythm — four customers, community-owned pride!",
      rounds: 4, per: 2, bonus: 6, speed: 2.0, flag: "shift", resultEmoji: "☕💛",
    });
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

  function ifMarkers(list) {
    return list.map((h) =>
      `<g class="qmarker" transform="translate(${h.x} 265)"><circle r="17" fill="#fff" stroke="#e0b7cf" stroke-width="3"/><text y="6" text-anchor="middle" font-size="16">${h.emoji}</text></g>`).join("");
  }

  function ifDoor(exitLabel = "Step outside") {
    return { x: 84, emoji: "🚪", label: exitLabel, fn: exitInterior };
  }

  /* weather seen through interior windows */
  function ifWeatherBits(x, y, w, h) {
    const st = GameAPI.state;
    let bits = "";
    if (st.rain) for (let i = 0; i < 5; i++) {
      const dx = x + 10 + i * (w - 18) / 5, dy = y + 6 + (i % 3) * 16;
      bits += `<line x1="${dx}" y1="${dy}" x2="${dx - 6}" y2="${dy + 16}" stroke="#dbe9f5" stroke-width="2.5" opacity=".85"/>`;
    }
    if (st.winter) for (let i = 0; i < 6; i++)
      bits += `<circle cx="${x + 8 + i * (w - 14) / 6}" cy="${y + 8 + (i % 4) * (h / 4.5)}" r="2.6" fill="#fff" opacity=".95"/>`;
    return bits;
  }

  function updateInsidePlayer() {
    const s = SCALE * inside.dir;
    const tx = inside.px - SCALE * inside.dir * 210;
    const ty = IFEET - SCALE * 590;
    const g = document.querySelector("#if-player");
    if (g) g.setAttribute("transform", `translate(${tx} ${ty}) scale(${s} ${SCALE})`);
  }

  function frameInside(dt) {
    const speed = 280;
    let moving = !!(drag && drag.moved);
    if (keys.left) { inside.px -= speed * dt; inside.dir = -1; moving = true; }
    if (keys.right) { inside.px += speed * dt; inside.dir = 1; moving = true; }
    inside.px = Math.max(46, Math.min(734, inside.px));
    const bob = document.querySelector("#if-bob");
    if (bob) bob.classList.toggle("walk", moving);
    updateInsidePlayer();
    let best = null, bd = 52;
    for (const h of inside.hotspots) { const d = Math.abs(inside.px - h.x); if (d < bd) { bd = d; best = h; } }
    const pr = $("#prompt");
    const label = best ? `${best.emoji} ${best.label} — press E` : null;
    if (label !== promptFor) {
      promptFor = label;
      if (label) { pr.textContent = label; pr.hidden = false; } else { pr.hidden = true; }
    }
  }

  function enterInterior(id) {
    if (busRide || !INTERIORS[id]) return;
    closeModal();
    inside = { id, px: 150, dir: 1, hotspots: INTERIORS[id].hotspots() };
    $("#inside-svg").innerHTML = `${INTERIORS[id].svg()}${interiorLight()}${interiorDepth()}${ifMarkers(inside.hotspots)}<g id="if-player"><ellipse cx="210" cy="592" rx="92" ry="14" fill="rgba(0,0,0,.13)"/><g id="if-bob">${buildCharacter(GameAPI.state, GameAPI.state.pose || "stand")}</g></g>`;
    $("#inside").hidden = false;
    updateInsidePlayer();
    promptFor = null;
    beep(440, 0.06, "triangle"); beep(560, 0.08, "triangle", 0.04, 0.07);
  }

  function exitInterior() {
    $("#inside").hidden = true;
    $("#inside-svg").innerHTML = "";
    inside = null;
    promptFor = null;
    beep(560, 0.06, "triangle"); beep(440, 0.08, "triangle", 0.04, 0.07);
  }

  /* re-render the current interior in place (state changed under our feet) */
  function rerenderInside() {
    if (!inside) return;
    inside.hotspots = INTERIORS[inside.id].hotspots();
    $("#inside-svg").innerHTML = `${INTERIORS[inside.id].svg()}${interiorLight()}${interiorDepth()}${ifMarkers(inside.hotspots)}<g id="if-player"><ellipse cx="210" cy="592" rx="92" ry="14" fill="rgba(0,0,0,.13)"/><g id="if-bob">${buildCharacter(GameAPI.state, GameAPI.state.pose || "stand")}</g></g>`;
    updateInsidePlayer();
    promptFor = null;
  }

  /* warm overhead light + soft floor falloff for every interior */
  function interiorLight() {
    const night = GameAPI.state.night;
    return `<defs><radialGradient id="ifglow" cx="0.5" cy="0.12" r="1">
      <stop offset="0" stop-color="${night ? "#ffd9a0" : "#fff3d6"}" stop-opacity="${night ? ".2" : ".16"}"/>
      <stop offset="1" stop-color="#2a2140" stop-opacity="0"/>
    </radialGradient></defs>
    <rect width="780" height="640" fill="url(#ifglow)" pointer-events="none"/>`;
  }

  /* corner vignette + soft floor-contact shadows so rooms feel grounded */
  function interiorDepth() {
    let shadows = "";
    for (const sx of [120, 300, 480, 660]) {
      shadows += `<ellipse class="ifshadow" cx="${sx}" cy="558" rx="58" ry="6" fill="rgba(0,0,0,.08)"/>`;
    }
    return `<defs><radialGradient id="ifvig" cx="0.5" cy="0.45" r="0.85">
      <stop offset=".62" stop-color="#2a2140" stop-opacity="0"/>
      <stop offset="1" stop-color="#2a2140" stop-opacity=".14"/>
    </radialGradient></defs>
    <rect width="780" height="640" fill="url(#ifvig)" pointer-events="none"/>
    ${shadows}
    <g class="ceil-lamp">
      <rect x="388.5" y="0" width="3" height="34" fill="rgba(0,0,0,.35)"/>
      <path d="M370 46 L390 32 L410 46 Z" fill="#5a6273"/>
      <circle cx="390" cy="52" r="7" fill="#ffe9a0"/>
      <circle cx="390" cy="52" r="16" fill="#ffe9a0" opacity=".25"/>
    </g>
    <rect class="baseboard" x="0" y="544" width="780" height="12" fill="rgba(0,0,0,.07)"/>
    <g class="wall-clock"><circle cx="668" cy="128" r="17" fill="#fffdf5" stroke="#5a6273" stroke-width="3"/><path d="M668 128 L668 117 M668 128 L676 132" stroke="#2b2d42" stroke-width="2.5" stroke-linecap="round"/><circle cx="668" cy="128" r="1.8" fill="#2b2d42"/></g>
    <g class="wall-art"><rect x="84" y="118" width="44" height="34" rx="3" fill="#fffdf5" stroke="#8a5a44" stroke-width="3"/><path d="M88 146 L100 132 L108 140 L116 128 L124 146 Z" fill="#7fae92"/><circle cx="118" cy="126" r="4" fill="#ffd166"/></g>
    <g class="wall-art"><rect x="700" y="208" width="36" height="44" rx="3" fill="#fffdf5" stroke="#8a5a44" stroke-width="3"/><path d="M704 244 q10 -14 14 -6 q6 -12 14 6" stroke="#4cc9f0" stroke-width="2.5" fill="none"/></g>
    <ellipse class="rug" cx="390" cy="588" rx="170" ry="16" fill="rgba(224,87,110,.10)"/>
    <ellipse class="rug" cx="390" cy="588" rx="118" ry="11" fill="rgba(224,87,110,.08)"/>
    <g class="room-plant"><path d="M52 556 q-10 -22 4 -36 q2 18 8 24 q-2 -22 10 -30 q4 20 2 34 Z" fill="#5a9e4b"/><rect x="46" y="552" width="26" height="20" rx="4" fill="#c96a4b"/></g>`;
  }

  /* ----- inside: 85 Albert St ----- */
  /* round 66: multi-floor dispatcher — main / girls' floor / our floor / rec room */
  function homeInteriorSvg() {
    const st = GameAPI.state;
    const f = st.houseFloor || "main";
    if (f === "two") return st.houseRoom ? roomSvg(st.houseRoom) : up2Svg();
    if (f === "three") return st.houseRoom ? roomSvg(st.houseRoom) : up3Svg();
    if (f === "base") return baseSvg();
    return homeFloorMainSvg();
  }

  function homeFloorMainSvg() {
    const st = GameAPI.state;
    const r = st.room || { wall: 0, floor: 0, items: [] };
    const wl = WALLS[r.wall] || WALLS[0], fl = FLOORS[r.floor] || FLOORS[0];
    const night = st.night;
    let wallPat = "";
    if (wl.pat === "dots") { for (let y = 30; y < 440; y += 56) for (let x = 30; x < 760; x += 56) wallPat += `<circle cx="${x}" cy="${y}" r="6" fill="${wl.a}" opacity=".6"/>`; }
    else if (wl.pat === "stripes") { for (let x = 10; x < 780; x += 48) wallPat += `<rect x="${x}" y="0" width="20" height="470" fill="${wl.a}" opacity=".5"/>`; }
    let floorPat = "";
    if (fl.pat === "wood") { for (let x = 0; x < 780; x += 90) floorPat += `<path d="M${x} 470 v170" stroke="${fl.a}" stroke-width="4" opacity=".7"/>`; floorPat += `<path d="M0 530 h780 M0 590 h780" stroke="${fl.a}" stroke-width="2.5" opacity=".5"/>`; }
    else if (fl.pat === "tile") { for (let x = 0; x < 780; x += 70) floorPat += `<path d="M${x} 470 v170" stroke="${fl.a}" stroke-width="3"/>`; floorPat += `<path d="M0 545 h780" stroke="${fl.a}" stroke-width="3"/>`; }
    else if (fl.pat === "checker") { for (let yy = 0; yy < 3; yy++) for (let x = 0; x < 13; x++) if ((x + yy) % 2) floorPat += `<rect x="${x * 60}" y="${470 + yy * 57}" width="60" height="57" fill="${fl.a}" opacity=".45"/>`; }
    const has = (id) => (r.items || []).includes(id);
    let fu = "";
    if (has("rug")) fu += `<ellipse cx="480" cy="565" rx="170" ry="30" fill="#e8a13c" opacity=".85"/><ellipse cx="480" cy="565" rx="120" ry="20" fill="none" stroke="#c96a4b" stroke-width="5"/>`;
    if (has("sofa")) fu += `
      <rect x="392" y="416" width="196" height="60" rx="14" fill="#4cc9f0"/>
      <rect x="384" y="456" width="212" height="48" rx="14" fill="#3aa8d0"/>
      <rect x="376" y="440" width="24" height="64" rx="12" fill="#2f93b8"/>
      <rect x="580" y="440" width="24" height="64" rx="12" fill="#2f93b8"/>
      <path d="M490 456 v48" stroke="#2f93b8" stroke-width="4"/>
      <rect x="400" y="504" width="10" height="16" fill="#7a5c48"/><rect x="570" y="504" width="10" height="16" fill="#7a5c48"/>`;
    if (has("tv")) fu += `
      <rect x="610" y="330" width="120" height="80" rx="6" fill="#2b2d42"/>
      <rect x="618" y="338" width="104" height="64" rx="3" fill="${night ? "#31427a" : "#4cc9f0"}"/>
      <path d="M628 380 q14 -16 28 0 q14 -16 28 0" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>`;
    if (has("lamp")) fu += `
      <circle cx="356" cy="330" r="34" fill="#ffe9a0" opacity="${night ? ".55" : ".35"}"/>
      <path d="M336 310 L376 310 L368 344 L344 344 Z" fill="#ffd166"/>
      <rect x="353" y="344" width="6" height="150" fill="#4a4a58"/>
      <ellipse cx="356" cy="496" rx="22" ry="7" fill="#4a4a58"/>`;
    if (has("plant")) fu += `
      <path d="M736 480 h40 l-6 32 h-28 Z" fill="#c96a4b"/>
      <ellipse cx="756" cy="464" rx="12" ry="20" fill="#5fae54"/>
      <ellipse cx="742" cy="470" rx="10" ry="15" fill="#6dbb60" transform="rotate(-24 742 470)"/>
      <ellipse cx="770" cy="470" rx="10" ry="15" fill="#6dbb60" transform="rotate(24 770 470)"/>`;
    if (has("art")) fu += `
      <rect x="410" y="96" width="84" height="66" rx="4" fill="#7a5c48"/>
      <rect x="417" y="103" width="70" height="52" rx="2" fill="#fffdf5"/>
      <text x="452" y="140" text-anchor="middle" font-size="30">🍁</text>`;
    if (has("records")) fu += `
      <rect x="240" y="488" width="64" height="38" rx="5" fill="#8a5a44"/>
      <circle cx="262" cy="502" r="11" fill="#2b2d42"/><circle cx="262" cy="502" r="3.5" fill="#ef476f"/>
      <rect x="286" y="480" width="4" height="14" fill="#4a4a58"/><circle cx="288" cy="478" r="4" fill="#4361ee"/>`;
    if (has("fishtank")) fu += `
      <rect x="150" y="488" width="56" height="40" rx="5" fill="#7fc8e8" opacity=".85" stroke="#4a4a58" stroke-width="3"/>
      <path d="M160 508 q8 -8 16 0 q-8 8 -16 0 Z" fill="#ef476f"/><circle cx="192" cy="498" r="3" fill="#fff"/>
      <path d="M156 524 h44" stroke="#5fae54" stroke-width="4"/>`;
    if (st.pet) fu += `
      <ellipse cx="660" cy="552" rx="52" ry="14" fill="#c96a4b"/>
      <ellipse cx="660" cy="548" rx="42" ry="10" fill="#f2e2c4"/>
      <g transform="translate(660 548) scale(0.85)">${dogSvg("ifdog")}</g>`;
    return `
    <rect width="780" height="470" fill="${wl.c}"/>${wallPat}
    <rect y="470" width="780" height="170" fill="${fl.c}"/>${floorPat}
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.12)"/>
    <rect x="36" y="180" width="96" height="290" rx="10" fill="#8a5a44" stroke="#6b4230" stroke-width="6"/>
    <rect x="52" y="198" width="64" height="110" rx="6" fill="${night ? "#ffe9a0" : "#cfe8f7"}" stroke="#6b4230" stroke-width="4"/>
    <circle cx="118" cy="345" r="6" fill="#ffd23e"/>
    <text x="84" y="162" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="26" fill="#7a5c48">85</text>
    <rect x="170" y="80" width="180" height="160" rx="8" fill="#fff" stroke="#d9c4a4" stroke-width="7"/>
    <rect x="182" y="92" width="156" height="136" fill="${night ? "#2b3a67" : st.rain ? "#93a7bc" : "#cfe8f7"}"/>
    ${night
      ? `<circle cx="310" cy="116" r="11" fill="#fff8d6"/><circle cx="210" cy="110" r="2" fill="#fff"/><circle cx="245" cy="128" r="2" fill="#fff"/><circle cx="275" cy="106" r="2" fill="#fff"/>`
      : `<circle cx="310" cy="116" r="13" fill="#ffd166"/><ellipse cx="225" cy="122" rx="24" ry="9" fill="#fff" opacity=".9"/>`}
    <rect x="182" y="186" width="156" height="42" fill="${st.winter ? "#eef5fb" : night ? "#243055" : "#8fd07c"}"/>
    <rect x="198" y="160" width="46" height="32" fill="${night ? "#3a3550" : "#f2e2c4"}"/><path d="M195 160 L221 142 L247 160 Z" fill="${night ? "#2c2840" : "#8a5a44"}"/>
    <rect x="268" y="164" width="48" height="28" fill="${night ? "#3a3550" : "#dce8d9"}"/><path d="M265 164 L292 146 L319 164 Z" fill="${night ? "#2c2840" : "#6b6f8f"}"/>
    ${night ? `<rect x="206" y="168" width="13" height="11" fill="#ffe9a0"/><rect x="280" y="170" width="13" height="11" fill="#ffe9a0"/>` : ""}
    <path d="M270 92 v136 M182 160 h156" stroke="#fff" stroke-width="5"/>
    ${ifWeatherBits(188, 98, 144, 124)}
    <!-- cozy details: ceiling light, curtains, clock, shelf, coat rack, stairs, bowls -->
    <rect x="386" y="0" width="8" height="20" fill="#7a5c48"/><circle cx="390" cy="34" r="17" fill="#fff6d8" stroke="#d9c4a4" stroke-width="4"/><circle cx="390" cy="34" r="30" fill="#ffe9a0" opacity=".25"/>
    <rect x="160" y="66" width="200" height="7" rx="3" fill="#7a5c48"/>
    <path d="M170 73 q-12 66 -4 175 l30 0 q-10 -104 4 -175 Z" fill="#e8a13c"/><path d="M170 73 q-6 66 0 175" stroke="#c9821f" stroke-width="3" fill="none" opacity=".6"/>
    <path d="M350 73 q12 66 4 175 l-30 0 q10 -104 -4 -175 Z" fill="#e8a13c"/><path d="M350 73 q6 66 0 175" stroke="#c9821f" stroke-width="3" fill="none" opacity=".6"/>
    <circle cx="530" cy="130" r="24" fill="#fffdf5" stroke="#7a5c48" stroke-width="5"/><path d="M530 130 L530 114 M530 130 L541 136" stroke="#5d4433" stroke-width="3" stroke-linecap="round"/><circle cx="530" cy="130" r="2.5" fill="#5d4433"/>
    <rect x="140" y="150" width="44" height="34" rx="3" fill="#7a5c48"/><rect x="144" y="154" width="36" height="26" rx="2" fill="#fffdf5"/><text x="162" y="172" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="11" fill="#7a5c48">HOME</text>
    <rect x="148" y="300" width="8" height="170" fill="#7a5c48"/><path d="M152 310 l-16 -10 M152 310 l16 -10 M152 330 l-14 -8 M152 330 l14 -8" stroke="#7a5c48" stroke-width="5" stroke-linecap="round"/><path d="M136 300 q-4 22 6 30" stroke="#4cc9f0" stroke-width="7" fill="none"/><circle cx="168" cy="322" r="9" fill="#ef476f"/><path d="M159 320 q9 -8 18 0" stroke="#c73e52" stroke-width="3" fill="none"/>
    <rect x="600" y="430" width="150" height="40" rx="4" fill="#7a5c48"/><rect x="606" y="424" width="138" height="8" rx="3" fill="#5d4433"/>
    ${["#ef476f", "#ffd166", "#06d6a0", "#4cc9f0", "#9a68e0", "#e8a13c"].map((c, i) => `<rect x="${612 + i * 21}" y="436" width="16" height="30" rx="2" fill="${c}"/>`).join("")}
    <rect x="726" y="470" width="54" height="12" rx="3" fill="#c89b6c"/><rect x="740" y="452" width="40" height="12" rx="3" fill="#c89b6c"/><rect x="754" y="434" width="26" height="12" rx="3" fill="#c89b6c"/><path d="M726 470 L780 400" stroke="#7a5c48" stroke-width="6" stroke-linecap="round"/>
    <rect x="404" y="212" width="96" height="8" rx="3" fill="#8a5a44"/>
    <rect x="414" y="192" width="10" height="20" rx="2" fill="#4cc9f0"/><rect x="430" y="196" width="10" height="16" rx="2" fill="#ef476f"/><circle cx="456" cy="204" r="8" fill="#ffd166"/><rect x="472" y="198" width="14" height="14" rx="3" fill="#5fae54"/>
    <g><rect x="190" y="440" width="140" height="28" rx="4" fill="#d9d4c8"/><path d="M200 442 v24 M214 442 v24 M228 442 v24 M242 442 v24 M256 442 v24 M270 442 v24 M284 442 v24 M298 442 v24 M312 442 v24" stroke="rgba(0,0,0,.15)" stroke-width="3"/></g>
    <rect x="140" y="376" width="12" height="16" rx="2" fill="#fffdf5" stroke="#d9c4a4" stroke-width="2"/>
    <!-- round 64: dollhouse detail pass — molding, second window, gallery wall, magazine rack, doormat -->
    <rect y="0" width="780" height="9" fill="rgba(0,0,0,.10)"/><rect y="9" width="780" height="3" fill="rgba(255,255,255,.30)"/>
    <rect x="386" y="58" width="122" height="7" rx="3" fill="#7a5c48"/>
    <path d="M392 65 q-8 52 -2 99 l22 0 q-8 -50 0 -99 Z" fill="#e0576e"/><path d="M502 65 q8 52 2 99 l-22 0 q8 -50 0 -99 Z" fill="#e0576e"/>
    <rect x="398" y="70" width="98" height="94" rx="6" fill="#fff" stroke="#d9c4a4" stroke-width="5"/>
    <rect x="404" y="76" width="86" height="82" fill="${night ? "#2b3a67" : "#cfe8f7"}"/>
    ${night ? `<circle cx="470" cy="94" r="8" fill="#fff8d6"/>` : `<ellipse cx="430" cy="96" rx="16" ry="6" fill="#fff" opacity=".9"/>`}
    <rect x="404" y="134" width="86" height="24" fill="${st.winter ? "#eef5fb" : "#8fd07c"}"/>
    <path d="M447 76 v82" stroke="#fff" stroke-width="4"/>
    <rect x="560" y="92" width="40" height="32" rx="3" fill="#fffdf5" stroke="#8a5a44" stroke-width="3"/><circle cx="580" cy="104" r="6" fill="#ef476f"/><path d="M566 118 q8 -10 14 -4 q6 -8 14 4" stroke="#5a9e4b" stroke-width="2.5" fill="none"/>
    <rect x="612" y="84" width="34" height="44" rx="3" fill="#fffdf5" stroke="#8a5a44" stroke-width="3"/><path d="M618 120 l10 -14 l7 8 l8 -12 l9 18" fill="#4cc9f0" opacity=".7"/><circle cx="638" cy="94" r="4" fill="#ffd166"/>
    <rect x="712" y="96" width="44" height="30" rx="3" fill="#fffdf5" stroke="#8a5a44" stroke-width="3"/><text x="734" y="117" text-anchor="middle" font-size="14">🐶</text>
    <rect x="545" y="382" width="52" height="88" rx="4" fill="#7a5c48"/><rect x="551" y="390" width="40" height="24" rx="2" fill="#5d4433"/><rect x="551" y="420" width="40" height="24" rx="2" fill="#5d4433"/>
    ${["#ef476f", "#ffd166", "#4cc9f0"].map((c, i) => `<rect x="${553 + i * 13}" y="394" width="10" height="18" rx="1.5" fill="${c}"/>`).join("")}
    ${["#06d6a0", "#9a68e0", "#e8a13c"].map((c, i) => `<rect x="${553 + i * 13}" y="424" width="10" height="18" rx="1.5" fill="${c}"/>`).join("")}
    <ellipse cx="92" cy="556" rx="42" ry="9" fill="#b07f4f"/><ellipse cx="92" cy="554" rx="34" ry="7" fill="#c89b6c"/>
    <ellipse cx="152" cy="552" rx="11" ry="5" fill="#4361ee"/><ellipse cx="168" cy="554" rx="11" ry="5" fill="#4361ee"/>
    <rect x="366" y="516" width="12" height="16" rx="2" fill="#fffdf5" stroke="#d9c4a4" stroke-width="2"/><circle cx="372" cy="522" r="1.5" fill="#7a5c48"/><circle cx="372" cy="528" r="1.5" fill="#7a5c48"/>
    <!-- round 65: picture ledge above the radiator + wall vent -->
    <rect x="196" y="298" width="136" height="6" rx="3" fill="#7a5c48"/>
    <rect x="204" y="272" width="26" height="26" rx="2" fill="#fffdf5" stroke="#8a5a44" stroke-width="2.5"/><circle cx="217" cy="282" r="5" fill="#4cc9f0"/><path d="M208 294 l7 -8 l5 5 l6 -7 l6 10" fill="#7fae92"/>
    <rect x="240" y="278" width="20" height="20" rx="2" fill="#fffdf5" stroke="#8a5a44" stroke-width="2.5"/><text x="250" y="293" text-anchor="middle" font-size="11">🍁</text>
    <rect x="270" y="270" width="30" height="28" rx="2" fill="#fffdf5" stroke="#8a5a44" stroke-width="2.5"/><circle cx="285" cy="284" r="7" fill="none" stroke="#e0576e" stroke-width="2.5"/><path d="M278 290 q7 -8 14 0" stroke="#e0576e" stroke-width="2" fill="none"/>
    <path d="M310 304 q4 18 -2 30 M318 304 q8 14 4 26" stroke="#5fae54" stroke-width="3" fill="none"/><ellipse cx="310" cy="322" rx="4" ry="7" fill="#6dbb60" transform="rotate(-18 310 322)"/><ellipse cx="320" cy="318" rx="4" ry="7" fill="#5fae54" transform="rotate(14 320 318)"/><rect x="304" y="288" width="22" height="16" rx="3" fill="#c96a4b"/>
    <rect x="690" y="320" width="28" height="30" rx="3" fill="#d9d4c8" stroke="#b5afa6" stroke-width="2"/><path d="M694 327 h20 M694 333 h20 M694 339 h20 M694 345 h20" stroke="#a9a297" stroke-width="2.5"/>
    <!-- round 66: open-concept kitchen run + dining nook -->
    <rect x="186" y="336" width="158" height="22" fill="#cfe0ea"/><path d="M186 347 h158" stroke="#b8ccd8" stroke-width="2"/>
    <rect x="186" y="358" width="158" height="12" rx="3" fill="#e8e2d4" stroke="#cfc6b0" stroke-width="1.5"/>
    <rect x="190" y="370" width="150" height="60" fill="#8a5a44"/><path d="M228 370 v60 M266 370 v60 M304 370 v60" stroke="#6b4230" stroke-width="3"/><circle cx="222" cy="400" r="2.5" fill="#ffd23e"/><circle cx="260" cy="400" r="2.5" fill="#ffd23e"/><circle cx="298" cy="400" r="2.5" fill="#ffd23e"/>
    <rect x="200" y="360" width="38" height="8" rx="3" fill="#b8c4cc"/><path d="M219 358 v-10 q0 -5 5 -5 h7" stroke="#9aa2b5" stroke-width="3.5" fill="none"/>
    <rect x="278" y="359" width="50" height="10" rx="3" fill="#3a3f4b"/><circle cx="290" cy="364" r="3" fill="#e5533d"/><circle cx="304" cy="364" r="3" fill="#e5533d"/><circle cx="318" cy="364" r="3" fill="#e5533d"/>
    <rect x="336" y="318" width="40" height="152" rx="6" fill="#dfe6ee" stroke="#b8c4cc" stroke-width="3"/><path d="M336 368 h40" stroke="#b8c4cc" stroke-width="3"/><rect x="342" y="332" width="4" height="24" rx="2" fill="#9aa2b5"/><rect x="342" y="380" width="4" height="24" rx="2" fill="#9aa2b5"/><circle cx="360" cy="344" r="3.5" fill="#ef476f"/><rect x="356" y="392" width="9" height="7" rx="2" fill="#ffd166"/>
    <rect x="276" y="12" width="4" height="26" fill="#7a5c48"/><path d="M262 52 L294 52 L288 38 L268 38 Z" fill="#e0576e"/><circle cx="278" cy="58" r="6" fill="#ffe9a0"/><circle cx="278" cy="56" r="13" fill="#ffe9a0" opacity=".25"/>
    <ellipse cx="280" cy="498" rx="60" ry="13" fill="#c89b6c" stroke="#a9825e" stroke-width="3"/><rect x="276" y="498" width="8" height="46" fill="#a9825e"/><ellipse cx="280" cy="546" rx="16" ry="4" fill="#8a6a48"/>
    <ellipse cx="262" cy="492" rx="7" ry="3" fill="#fff"/><path d="M262 490 q-2 -8 2 -10 M266 490 q4 -6 1 -10" stroke="#5fae54" stroke-width="2" fill="none"/><circle cx="264" cy="479" r="3" fill="#ef476f"/><circle cx="268" cy="477" r="2.5" fill="#ffd166"/>
    <g><rect x="198" y="502" width="22" height="7" rx="3" fill="#c96a4b"/><rect x="196" y="464" width="6" height="45" rx="3" fill="#c96a4b"/><rect x="200" y="509" width="5" height="30" fill="#8a5a44"/><rect x="213" y="509" width="5" height="30" fill="#8a5a44"/></g>
    <g><rect x="340" y="502" width="22" height="7" rx="3" fill="#c96a4b"/><rect x="358" y="464" width="6" height="45" rx="3" fill="#c96a4b"/><rect x="342" y="509" width="5" height="30" fill="#8a5a44"/><rect x="355" y="509" width="5" height="30" fill="#8a5a44"/></g>
    ${st.done.familyPortrait ? `<rect x="608" y="238" width="64" height="76" rx="4" fill="#7a5c48" stroke="#e8a13c" stroke-width="3"/><rect x="614" y="244" width="52" height="64" rx="2" fill="#fffdf5"/><text x="640" y="272" text-anchor="middle" font-size="16">🧑‍🎨💛</text><text x="640" y="298" text-anchor="middle" font-size="14">🐶</text><text x="640" y="330" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#7a5c48">FAMILY</text>` : ""}
    <ellipse cx="545" cy="560" rx="14" ry="5" fill="#4361ee"/><ellipse cx="545" cy="557" rx="10" ry="3.5" fill="#7fc8e8"/><ellipse cx="573" cy="562" rx="12" ry="4.5" fill="#e8a13c"/><ellipse cx="573" cy="559" rx="8" ry="3" fill="#b07f4f"/>
    <rect x="138" y="290" width="10" height="14" rx="2" fill="#fffdf5" stroke="#d9c4a4" stroke-width="2"/>
    <g transform="translate(565 558)">
      <rect x="-7" y="-16" width="14" height="16" rx="2" fill="#7a5c48"/>
      <path d="M0 -158 L40 -92 L24 -92 L52 -40 L32 -40 L58 -14 L-58 -14 L-32 -40 L-52 -40 L-24 -92 L-40 -92 Z" fill="${st.winter ? "#2f6b4f" : "#3a7d5c"}" stroke="rgba(0,0,0,.12)" stroke-width="3"/>
      ${st.done.tree ? `<circle cx="0" cy="-162" r="8" fill="#ffd166" stroke="#e8a13c" stroke-width="2"/><circle cx="-16" cy="-66" r="5" fill="#ef476f"/><circle cx="18" cy="-52" r="5" fill="#4cc9f0"/><circle cx="-32" cy="-28" r="5" fill="#ffd166"/><circle cx="34" cy="-24" r="5" fill="#9a68e0"/><circle cx="2" cy="-100" r="5" fill="#ffd166"/><path d="M-46 -24 Q0 -34 46 -24" stroke="#ffd166" stroke-width="2.5" fill="none" opacity=".8"/><rect x="-46" y="-14" width="26" height="14" rx="3" fill="#e5533d"/><path d="M-33 -14 v14 M-46 -7 h26" stroke="#ffd166" stroke-width="2.5"/><rect x="20" y="-14" width="28" height="14" rx="3" fill="#4361ee"/><path d="M34 -14 v14 M20 -7 h28" stroke="#fff" stroke-width="2.5"/>` : `<text x="0" y="-70" text-anchor="middle" font-size="12" opacity=".7">🎄</text>`}
    </g>
    ${fu}`;
  }

  /* ----- inside: the backyard at 85 Albert St ----- */
  function backyardSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const garden = st.done.garden;
    const harvested = st.done.harvest;
    let patch = "";
    if (garden) {
      patch = harvested
        ? `<rect x="196" y="500" width="150" height="52" rx="8" fill="#8a5a44"/><path d="M204 508 h134 M204 524 h134 M204 540 h134" stroke="#6b4230" stroke-width="3"/>
           ${[216, 246, 276, 306, 330].map((px) => `<path d="M${px} 500 q-3 -14 0 -20 q3 6 0 20" stroke="#5fae54" stroke-width="4" fill="none"/><circle cx="${px}" cy="478" r="5" fill="#e8a13c"/>`).join("")}`
        : `<rect x="196" y="500" width="150" height="52" rx="8" fill="#8a5a44"/><path d="M204 508 h134 M204 524 h134 M204 540 h134" stroke="#6b4230" stroke-width="3"/>
           ${[216, 246, 276, 306, 330].map((px) => `<path d="M${px} 500 q-2 -10 0 -14 q2 4 0 14" stroke="#6dbb60" stroke-width="3.5" fill="none"/>`).join("")}`;
    }
    return `
    <rect width="780" height="470" fill="${night ? "#2b3a67" : st.rain ? "#93a7bc" : "#bfe3f7"}"/>
    ${night ? `<circle cx="680" cy="80" r="26" fill="#fff8d6"/><circle cx="120" cy="60" r="2" fill="#fff"/><circle cx="300" cy="40" r="2" fill="#fff"/><circle cx="500" cy="90" r="2" fill="#fff"/>`
      : `<circle cx="690" cy="76" r="34" fill="#ffd166"/><g fill="#fff" opacity=".9"><ellipse cx="180" cy="80" rx="44" ry="15"/><ellipse cx="420" cy="56" rx="34" ry="12"/></g>`}
    <!-- round 136: the real Waterloo Park beyond the fence — clocktower, Silver Lake, treeline, Perimeter & the Clay & Glass Gallery -->
    <g>
      <path d="M170 430 v-64 q30 -34 62 -6 q26 -40 60 -10 q30 -36 64 -4 q26 -30 58 -2 q34 -38 66 -6 q28 -30 60 0 q30 -34 62 -4 q26 -28 58 2 q30 -30 60 -2 v94 Z" fill="${night ? "#2e4a38" : st.winter ? "#a8c4b4" : "#6fae62"}"/>
      <ellipse cx="290" cy="398" rx="96" ry="16" fill="${night ? "#3a5a80" : st.winter ? "#dcecf5" : "#7fc8e8"}"/>
      <path d="M222 396 q30 -6 60 0 M290 402 q34 -6 66 0" stroke="#fff" stroke-width="2.5" fill="none" opacity=".65"/>
      ${st.winter
        ? `<g><circle cx="262" cy="392" r="3.4" fill="#e0576e"/><path d="M262 395 v6 M258 401 l4 -2 M266 401 l-4 -2" stroke="#5d4433" stroke-width="1.6" fill="none"/><circle cx="322" cy="396" r="3.4" fill="#4361ee"/><path d="M322 399 v6 M318 405 l4 -2 M326 405 l-4 -2" stroke="#5d4433" stroke-width="1.6" fill="none"/></g>`
        : `<circle cx="258" cy="390" r="4" fill="${night ? "#2b3a55" : "#5d4433"}"/><circle cx="262" cy="388" r="2.6" fill="${night ? "#2b3a55" : "#5d4433"}"/><circle cx="326" cy="392" r="4" fill="${night ? "#2b3a55" : "#5d4433"}"/><circle cx="330" cy="390" r="2.6" fill="${night ? "#2b3a55" : "#5d4433"}"/>`}
      <text x="290" y="378" text-anchor="middle" font-family="Arial" font-size="6.4" font-weight="bold" fill="#fffdf5" opacity=".92">SILVER LAKE</text>
      <g>
        <rect x="520" y="212" width="46" height="160" fill="${night ? "#7a4230" : "#a5552e"}" stroke="${night ? "#5d3226" : "#8a4525"}" stroke-width="3"/>
        <rect x="528" y="252" width="8" height="14" fill="${night ? "#ffe9a0" : "#cfe8f7"}"/><rect x="550" y="252" width="8" height="14" fill="${night ? "#ffe9a0" : "#cfe8f7"}"/>
        <rect x="528" y="300" width="8" height="14" fill="${night ? "#ffe9a0" : "#cfe8f7"}"/><rect x="550" y="300" width="8" height="14" fill="${night ? "#ffe9a0" : "#cfe8f7"}"/>
        <path d="M514 212 L543 168 L572 212 Z" fill="${night ? "#4a3626" : "#6b4230"}"/>
        <rect x="541" y="150" width="4" height="20" fill="#c9a227"/><circle cx="543" cy="146" r="4" fill="#ffd166"/>
        <circle cx="543" cy="234" r="15" fill="#fffdf5" stroke="#5d4433" stroke-width="3"/>
        <path d="M543 234 L543 224 M543 234 L550 238" stroke="#5d4433" stroke-width="2.5" stroke-linecap="round"/>
      </g>
      <g>
        <rect x="400" y="368" width="86" height="40" rx="3" fill="${night ? "#4a4258" : "#d9c8a8"}" stroke="${night ? "#3a3448" : "#b8a888"}" stroke-width="2.5"/>
        ${[0, 1, 2, 3].map((i) => `<rect x="${408 + i * 20}" y="374" width="12" height="10" fill="${night ? "#ffe9a0" : "#8fb8d8"}" opacity=".9"/>`).join("")}
        <text x="443" y="398" text-anchor="middle" font-family="Arial" font-size="6" font-weight="bold" fill="${night ? "#ffe9a0" : "#5d4433"}">PERIMETER INSTITUTE</text>
      </g>
      <g>
        <rect x="610" y="376" width="80" height="32" rx="3" fill="${night ? "#3f4a58" : "#b8ccd8"}" stroke="${night ? "#333d4a" : "#9db8d2"}" stroke-width="2.5"/>
        <rect x="618" y="382" width="64" height="12" fill="${night ? "#ffd166" : "#7fc8e8"}" opacity=".8"/>
        <text x="650" y="403" text-anchor="middle" font-family="Arial" font-size="5.6" font-weight="bold" fill="${night ? "#cfe3f5" : "#2b3a4a"}">CLAY &amp; GLASS GALLERY</text>
      </g>
      <g><rect x="208" y="380" width="10" height="50" fill="#6b4230"/><circle cx="213" cy="366" r="24" fill="${night ? "#33543f" : st.winter ? "#cfe0d4" : "#4f9e4f"}"/><circle cx="196" cy="378" r="16" fill="${night ? "#2e4a38" : st.winter ? "#bcd4c4" : "#5fae54"}"/></g>
      <g><rect x="722" y="386" width="9" height="44" fill="#6b4230"/><circle cx="726" cy="372" r="20" fill="${night ? "#33543f" : st.winter ? "#cfe0d4" : "#4f9e4f"}"/></g>
    </g>
    <rect y="430" width="780" height="210" fill="${night ? "#4e7a52" : st.winter ? "#e9f2f7" : "#8fd07c"}"/>
    <path d="M0 430 h780" stroke="rgba(0,0,0,.15)" stroke-width="6"/>
    <!-- house side wall + back door -->
    <rect x="0" y="120" width="170" height="310" fill="#cfe0f0" stroke="#9db8d2" stroke-width="4"/>
    <path d="M0 160 h170 M0 220 h170 M0 280 h170 M0 340 h170 M0 400 h170" stroke="#b8cfe4" stroke-width="3"/>
    <rect x="52" y="240" width="76" height="190" rx="6" fill="#5a5e7a" stroke="#494d63" stroke-width="5"/>
    <rect x="64" y="256" width="52" height="70" rx="4" fill="${night ? "#ffe9a0" : "#cfe8f7"}" stroke="#494d63" stroke-width="3"/>
    <circle cx="116" cy="350" r="5" fill="#ffd23e"/>
    <text x="90" y="224" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="20" fill="#5a5e7a">85</text>
    <rect x="40" y="430" width="100" height="10" rx="3" fill="#b5afa6"/>
    <!-- picket fence -->
    ${Array.from({ length: 26 }, (_, i) => `<g><rect x="${190 + i * 23}" y="368" width="14" height="72" rx="3" fill="#f2ead8" stroke="#d9cbb0" stroke-width="2"/><path d="M${190 + i * 23} 368 L${197 + i * 23} 356 L${204 + i * 23} 368 Z" fill="#f2ead8" stroke="#d9cbb0" stroke-width="2"/></g>`).join("")}
    <path d="M190 388 h598 M190 420 h598" stroke="#e8ddc4" stroke-width="6"/>
    <!-- string lights from house to fence -->
    <path d="M150 250 Q420 330 700 372" stroke="#4a4a58" stroke-width="2" fill="none"/>
    ${Array.from({ length: 8 }, (_, i) => {
      const t = (i + 1) / 9;
      const lx = (1 - t) * (1 - t) * 150 + 2 * (1 - t) * t * 420 + t * t * 700;
      const ly = (1 - t) * (1 - t) * 250 + 2 * (1 - t) * t * 330 + t * t * 372;
      const cols = night ? ["#ffd166", "#ffe9a0", "#ffd166", "#ffe9a0"] : ["#ffd166", "#ef476f", "#06d6a0", "#4cc9f0"];
      return `<circle class="bulb" cx="${lx.toFixed(1)}" cy="${(ly + 6).toFixed(1)}" r="4" fill="${cols[i % 4]}"${night ? ` opacity=".95"` : ""}/>`;
    }).join("")}
    <!-- garden patch -->
    ${patch}
    <rect x="190" y="486" width="162" height="10" rx="4" fill="#a9825e"/>
    <!-- swing set -->
    <g transform="translate(450 552)">
      <path d="M-52 0 L-30 -110 L30 -110 L52 0" stroke="#4361ee" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M-34 -110 h68" stroke="#4361ee" stroke-width="7" stroke-linecap="round"/>
      <path d="M-16 -110 v74 M16 -110 v74" stroke="#7a5c48" stroke-width="3.5"/>
      <rect x="-22" y="-38" width="44" height="9" rx="4" fill="#e5533d"/>
    </g>
    <!-- birdbath -->
    <g transform="translate(560 552)">
      <rect x="-5" y="-46" width="10" height="46" fill="#cfd8e3"/>
      <ellipse cx="0" cy="-50" rx="26" ry="8" fill="#bcd9ea" stroke="#9cc3d8" stroke-width="3"/>
      <ellipse cx="0" cy="-52" rx="18" ry="5" fill="#7fc8e8"/>
      <g transform="translate(10 -60)"><ellipse cx="0" cy="0" rx="7" ry="5.5" fill="#9a68e0"/><circle cx="5" cy="-4" r="4" fill="#9a68e0"/><path d="M8.5 -4 l4 1.5 l-4 1.5 Z" fill="#e8a13c"/><circle cx="6" cy="-4.5" r="1" fill="#fff"/></g>
    </g>
    <!-- clothes line -->
    <g transform="translate(650 552)">
      <rect x="-56" y="-120" width="6" height="120" fill="#7a5c48"/><rect x="50" y="-120" width="6" height="120" fill="#7a5c48"/>
      <path d="M-53 -116 Q0 -100 53 -116" stroke="#7a5c48" stroke-width="3" fill="none"/>
      <rect x="-38" y="-112" width="24" height="34" rx="3" fill="#4cc9f0"/><rect x="-6" y="-108" width="24" height="40" rx="3" fill="#ffd166"/><rect x="26" y="-112" width="22" height="30" rx="3" fill="#ef476f"/>
      <circle cx="-26" cy="-114" r="3" fill="#7a5c48"/><circle cx="6" cy="-110" r="3" fill="#7a5c48"/><circle cx="37" cy="-114" r="3" fill="#7a5c48"/>
    </g>
    <!-- round 66: kidney pool + waterloo park gate -->
    <g><path d="M230 592 q14 -28 96 -30 q96 -2 132 18 q26 14 4 32 q-28 22 -124 20 q-96 -2 -112 -22 q-8 -10 4 -18 Z" fill="#7fc8e8" stroke="#4f9fc4" stroke-width="4"/>
      <path d="M262 590 q40 -10 84 -4 M300 606 q50 -8 96 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>
      <circle cx="380" cy="592" r="13" fill="none" stroke="#e5533d" stroke-width="7"/><path d="M373 585 l6 5 M387 585 l-6 5" stroke="#fff" stroke-width="3"/>
      <path d="M236 578 v-20 q0 -6 6 -6 M252 578 v-20 q0 -6 6 -6" stroke="#cfd8e3" stroke-width="4" fill="none"/><path d="M242 560 h10 M242 568 h10" stroke="#cfd8e3" stroke-width="3"/></g>
    <g><rect x="496" y="576" width="72" height="10" rx="5" fill="#4361ee"/><path d="M502 586 v18 M560 586 v18" stroke="#4361ee" stroke-width="5"/><path d="M568 576 l14 -22 l8 4 l-14 22 Z" fill="#4361ee"/></g>
    <g><rect x="492" y="372" width="100" height="26" rx="5" fill="#5a9e4b"/><text x="542" y="389" text-anchor="middle" font-size="10" font-weight="bold" fill="#fff" font-family="Arial">WATERLOO PARK →</text></g>
    <!-- dog house -->
    ${st.pet ? `<g transform="translate(730 552)">
      <rect x="-32" y="-52" width="64" height="52" rx="6" fill="#c96a4b"/>
      <path d="M-40 -52 L0 -84 L40 -52 Z" fill="#8a5a44"/>
      <path d="M-14 0 v-30 q14 -12 28 0 v30 Z" fill="#5d4433"/>
      <text x="0" y="-58" text-anchor="middle" font-size="11">🐶</text>
    </g>` : ""}
    <!-- flower pots + welcome mat -->
    <g transform="translate(200 596)"><rect x="-14" y="-18" width="28" height="18" rx="3" fill="#c96a4b"/><circle cx="-7" cy="-22" r="6" fill="#ef476f"/><circle cx="7" cy="-24" r="6" fill="#ffd166"/></g>
    <rect x="188" y="446" width="74" height="14" rx="4" fill="#b98a5a"/><text x="225" y="456.5" text-anchor="middle" font-size="8" fill="#5d4433">welcome</text>
    ${st.rain ? `<g opacity=".8">${Array.from({ length: 14 }, (_, i) => `<line x1="${30 + i * 55}" y1="${(i * 67) % 200}" x2="${24 + i * 55}" y2="${((i * 67) % 200) + 18}" stroke="#dbe9f5" stroke-width="2.5"/>`).join("")}</g>` : ""}
    ${st.winter ? `<path d="M0 430 h780" stroke="#fff" stroke-width="10" opacity=".7"/>${Array.from({ length: 10 }, (_, i) => `<circle cx="${60 + i * 74}" cy="${440 + (i % 3) * 14}" r="4" fill="#fff" opacity=".8"/>`).join("")}` : ""}`;
  }

  function backyardHotspots() {
    const st = GameAPI.state;
    return [
      { x: 100, emoji: "🚪", label: "Back inside 85 Albert St", fn: () => enterInterior("home") },
      { x: 330, emoji: "🏊", label: "Splash in the kidney pool", fn: () => { toast("🏊 The kidney pool at 85 Albert: floating ring deployed, cannonball vetoed by the neighbours' cat. Waterloo Park sparkles just past the fence."); heartBurst(inside.px, IFEET - 120); beep(392, 0.07, "sine"); beep(523, 0.09, "sine", 0.05, 0.08); } },
      { x: 540, emoji: "🌳", label: "Through the park gate", fn: () => { toast("🌳 The back gate at 85 Albert opens straight onto Waterloo Park — Silver Lake with its ducks (or its skaters come winter), the Manulife Clocktower, the Clay & Glass Gallery and Perimeter Institute at the park's edge, trails along the creek, and the whole green heartbeat of Uptown one lawn away."); } },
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
      { x: 450, emoji: "🎠", label: "Swing high", fn: () => {
        toast("🎠 You pump the swing at 85 Albert St — higher than the clothesline, higher than the fence. Albert Street gets very small from up here.");
        heartBurst(inside.px, IFEET - 130);
        beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08); beep(784, 0.1, "triangle", 0.04, 0.16);
      } },
      { x: 560, emoji: "🐦", label: "Watch the birdbath", fn: () => {
        toast("🐦 The birdbath visitor is doing a very important bird review. Two sparrows apply for positions.");
        beep(880, 0.05, "sine"); beep(988, 0.06, "sine", 0.04, 0.07);
      } },
      { x: 650, emoji: "🧺", label: "Check the laundry", fn: () => {
        toast("🧺 Laundry day on Albert Street: sheets in the breeze, the neighbour's polka-dot one definitely won the wash-day contest.");
      } },
      ...(st.pet ? [{ x: 730, emoji: "🐶", label: "Tuck the pup in", fn: () => {
        toast("🐶 The pup curls up in its new doghouse — one ear out, one ear in, dreaming of sticky buns.");
        heartBurst(inside.px, IFEET - 100);
        beep(392, 0.1, "sine"); beep(330, 0.12, "sine", 0.04, 0.12);
      } }] : []),
    ];
  }

  function homeHotspots() {
    const st = GameAPI.state;
    /* round 66: floor + room navigation for 85 Albert St */
    const goFloor = (fl) => { st.houseFloor = fl; st.houseRoom = null; GameAPI.save(); rerenderInside(); };
    const goRoom = (rm) => { st.houseRoom = rm; GameAPI.save(); rerenderInside(); };
    const hallBack = (where) => { st.houseRoom = null; GameAPI.save(); rerenderInside(); toast(where); };
    const f = st.houseFloor || "main";
    if (f === "two") {
      if (st.houseRoom) return [ifDoor("Step back to the hallway"), ...roomSpots(st.houseRoom, hallBack)];
      return [
        ifDoor("Step back outside into Albert St"),
        { x: 158, emoji: "🎨", label: "Emy's room", fn: () => goRoom("emy") },
        { x: 298, emoji: "🎵", label: "Vilda's room", fn: () => goRoom("vilda") },
        { x: 438, emoji: "📚", label: "Athena's room", fn: () => goRoom("athena") },
        { x: 572, emoji: "🛁", label: "Family washroom — shower & oval tub", fn: () => goRoom("bath2") },
        { x: 664, emoji: "🧺", label: "Laundry closet", fn: () => goRoom("laundry") },
        { x: 712, emoji: "⬇️", label: "Down to the main floor", fn: () => goFloor("main") },
        { x: 756, emoji: "⬆️", label: "Up to Alex & Stella's floor", fn: () => goFloor("three") },
      ];
    }
    if (f === "three") {
      if (st.houseRoom) return [ifDoor("Step back to the landing"), ...roomSpots(st.houseRoom, hallBack)];
      return [
        ifDoor("Step back outside into Albert St"),
        { x: 158, emoji: "🛏️", label: "Our bedroom", fn: () => goRoom("bedroom") },
        { x: 298, emoji: "🖥️", label: "Alex's office", fn: () => goRoom("alex") },
        { x: 438, emoji: "💻", label: "Stella's office", fn: () => goRoom("stella") },
        { x: 572, emoji: "🚿", label: "Our bathroom", fn: () => goRoom("bath3") },
        { x: 730, emoji: "⬇️", label: "Down to the girls' floor", fn: () => goFloor("two") },
      ];
    }
    if (f === "base") {
      return [
        ifDoor("Back up to the main floor"),
        { x: 115, emoji: "🛋️", label: "Movie night on the couch", fn: () => { toast("🛋️ Movie night in the rec room: blanket fort deployed, popcorn critical condition. The TV picks everything and everyone votes no."); heartBurst(inside.px, IFEET - 120); } },
        { x: 300, emoji: "🎱", label: "Practice your billiards", fn: () => { toast("🎱 You sink the eight-ball on the rec-room table. Someone declares it the Uptown Championship. The trophy is a beanbag chair."); beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08); } },
        { x: 525, emoji: "🕹️", label: "One more game at the arcade", fn: () => { toast("🕹️ HIGH SCORE at the arcade cabinet: you. The whole family pretends to be surprised. Nobody beats you twice."); beep(700, 0.06, "square"); beep(880, 0.08, "square", 0.05, 0.07); } },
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
        } else {
          const l = ["🪞 Today's mirror verdict: main character energy.", "🪞 The mirror agrees — this look goes off.", "🪞 You wink. The wink winks back. 10/10."];
          toast(l[gardenI % l.length]); gardenI++;
        }
      } },
      { x: 310, emoji: "🧊", label: "Open the fridge", fn: () => {
        const st = GameAPI.state;
        if (!st.done.fridgeSnack) {
          st.done.fridgeSnack = true; GameAPI.save();
          addCoins(1);
          toast("🧊 You open the fridge: lemonade, leftovers — and a shiny coin taped inside by the neighbour's prankster kid. +1 🪙");
        } else {
          toast("🧊 The fridge is stocked: lemonade, garden veg, and tomorrow's sticky bun.");
        }
      } },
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
        const l = ["🎄 The tree sparks politely. Someone stuck a glowstick in the star once. It stays.", "🎄 Under the tree: three gifts, one bike with training wheels, and a sock for the pup. Priorities.", "🎄 The tree hums faintly festive. It's fine. Probably fine."];
        toast(l[gardenI % l.length]); gardenI++;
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
    ];
    if (id === "vilda") return [
      spot(320, "🎸", "Strum the guitar", "🎸 Vilda strums three chords and declares the next song 'basically finished.' The guitar agrees."),
      spot(520, "🎹", "Play the keyboard", "🎹 The keyboard plays a wobbly scale that somehow turns into the theme song of your day. 10/10."),
    ];
    if (id === "athena") return [
      spot(130, "📚", "Pick a shelf book", "📚 Athena pulls a dragon-and-dog story off the shelf. 'This one's a classic,' she says, already three chapters deep."),
      spot(330, "⚽", "Nudge the soccer ball", "⚽ The soccer ball rolls into a goal made of two school shoes. The rebound keeper (a sock) makes the save."),
    ];
    if (id === "bath2") return [
      spot(420, "🛁", "Test the oval tub", "🛁 The oval tub at 85 Albert: deep, warm, and officially designated 'the good bath.' Bubbles are family property."),
      spot(130, "🚿", "Try the rain shower", "🚿 The shower runs like gentle rain on Waterloo Park. Somebody left the duck on the shelf. The duck stays."),
    ];
    if (id === "laundry") return [
      spot(150, "🧺", "Check the laundry", "🧺 Laundry day at 85 Albert: the dryer hums a warm little tune and every towel comes out smelling like Uptown sunshine."),
      spot(410, "👕", "Fold a stack", "👕 You fold a mountain of towels into cubes so neat the family stares. Socks remain unmanaged. As intended."),
    ];
    if (id === "bedroom") return [
      spot(240, "🛏️", "Make the bed", "🛏️ The bed at 85 Albert gets the hospital-corner treatment. Sleep: officially scheduled."),
      spot(385, "🌆", "Look out over King Street", "🌆 From our bedroom window: King Street rooftops, the water tower, and the whole slow sparkle of Uptown Waterloo."),
    ];
    if (id === "alex") return [
      spot(210, "🖥️", "Check Alex's desk", "🖥️ Alex's office: one monitor, one cold-coffee rescue mission, and a to-do list that respects the coffee more."),
    ];
    if (id === "stella") return [
      spot(210, "💻", "Peek at Stella's desk", "💻 Stella's office: laptop open to 'Uptown ideas #47,' a blooming plant, and a very supportive book stack."),
    ];
    if (id === "bath3") return [
      spot(390, "🚿", "Our bathroom tour", "🚿 Our bathroom at 85 Albert: glass shower, big mirror, towels folded like little Uptown flags."),
    ];
    return [];
  }

  /* ================= round 66: the rest of 85 Albert St ================= */
  const upPlank = `<path d="M0 530 h780 M0 590 h780" stroke="rgba(0,0,0,.09)" stroke-width="2.5"/>`;
  function upShell(wall, floorC) {
    return `<rect width="780" height="470" fill="${wall}"/><rect y="470" width="780" height="170" fill="${floorC}"/>${upPlank}<rect y="464" width="780" height="8" fill="rgba(0,0,0,.12)"/><rect y="0" width="780" height="9" fill="rgba(0,0,0,.10)"/><rect y="9" width="780" height="3" fill="rgba(255,255,255,.30)"/>`;
  }
  function upDoor(dx, dw, name, col, emoji) {
    const pw = Math.min(dw - 8, 68);
    return `<g><rect x="${dx}" y="180" width="${dw}" height="290" rx="8" fill="${col}" stroke="rgba(0,0,0,.22)" stroke-width="4"/><rect x="${dx + 12}" y="198" width="${dw - 24}" height="96" rx="6" fill="rgba(255,255,255,.28)"/><circle cx="${dx + dw - 14}" cy="345" r="5" fill="#ffd23e"/><rect x="${dx + dw / 2 - pw / 2}" y="152" width="${pw}" height="20" rx="5" fill="#fffdf5" stroke="#d9c4a4" stroke-width="2"/><text x="${dx + dw / 2}" y="166" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9.5" fill="#5d4433">${name}</text><text x="${dx + dw / 2}" y="336" text-anchor="middle" font-size="24">${emoji}</text></g>`;
  }
  function upStairs() {
    return `<g><rect x="692" y="326" width="9" height="144" fill="#7a5c48"/><rect x="748" y="326" width="9" height="144" fill="#7a5c48"/><path d="M692 336 Q725 314 757 336" stroke="#7a5c48" stroke-width="7" fill="none"/><path d="M684 470 h96" stroke="#5d4433" stroke-width="7"/><path d="M700 380 h50 M700 420 h50" stroke="#8a6a48" stroke-width="5"/></g>`;
  }
  function upWin(wx, wy, ww, wh) {
    const st = GameAPI.state, night = st.night;
    return `<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" rx="8" fill="#fff" stroke="#d9c4a4" stroke-width="6"/><rect x="${wx + 8}" y="${wy + 8}" width="${ww - 16}" height="${wh - 16}" fill="${night ? "#2b3a67" : "#cfe8f7"}"/>${night ? `<circle cx="${wx + ww - 30}" cy="${wy + 26}" r="9" fill="#fff8d6"/>` : `<ellipse cx="${wx + 34}" cy="${wy + 28}" rx="18" ry="7" fill="#fff" opacity=".9"/>`}<path d="M${wx + ww / 2} ${wy + 8} v${wh - 16}" stroke="#fff" stroke-width="4"/><rect x="${wx + 8}" y="${wy + wh - 50}" width="${ww - 16}" height="42" fill="${st.winter ? "#eef5fb" : night ? "#243055" : "#8fd07c"}"/>`;
  }

  /* second floor — the girls' rooms + washroom + laundry */
  function up2Svg() {
    return `${upShell("#f9e3ea", "#d9a066")}
    <text x="390" y="44" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="22" fill="#b04a80">THE GIRLS' FLOOR</text>
    <text x="390" y="66" text-anchor="middle" font-family="Arial" font-size="12" fill="#c97aa8">EMY ✦ VILDA ✦ ATHENA — 85 ALBERT ST</text>
    ${upDoor(110, 96, "EMY", "#7fd0c8", "🎨")}
    ${upDoor(250, 96, "VILDA", "#b89ae0", "🎵")}
    ${upDoor(390, 96, "ATHENA", "#8ab8e8", "📚")}
    ${upDoor(530, 84, "WASHROOM", "#cfe0ea", "🛁")}
    ${upDoor(636, 60, "LAUNDRY", "#e8dcc8", "🧺")}
    ${upStairs()}
    <ellipse cx="390" cy="585" rx="180" ry="16" fill="rgba(176,74,128,.12)"/>
    <ellipse cx="390" cy="585" rx="130" ry="11" fill="none" stroke="rgba(176,74,128,.25)" stroke-width="3"/>
    <g><path d="M52 470 q-8 -30 6 -50 q4 24 10 30 q-4 -30 12 -40 q6 26 2 44 Z" fill="#5fae54"/><rect x="48" y="466" width="36" height="24" rx="5" fill="#b04a80"/></g>
    <rect x="388" y="0" width="4" height="26" fill="#7a5c48"/><circle cx="390" cy="40" r="13" fill="#fff6d8" stroke="#d9c4a4" stroke-width="3"/><circle cx="390" cy="40" r="24" fill="#ffe9a0" opacity=".25"/>`;
  }

  /* third floor — our bedroom, two offices, our bathroom */
  function up3Svg() {
    return `${upShell("#f3ede0", "#c89b6c")}
    <text x="390" y="44" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="22" fill="#7a5c48">ALEX &amp; STELLA'S FLOOR</text>
    <text x="390" y="66" text-anchor="middle" font-family="Arial" font-size="12" fill="#a9825e">OUR ROOM ✦ TWO OFFICES ✦ OUR BATHROOM</text>
    ${upDoor(110, 96, "OUR ROOM", "#e8b8c8", "🛏️")}
    ${upDoor(250, 96, "ALEX", "#9ab8d8", "🖥️")}
    ${upDoor(390, 96, "STELLA", "#e8a8c8", "💻")}
    ${upDoor(530, 84, "BATHROOM", "#cfe0ea", "🚿")}
    ${upStairs()}
    <ellipse cx="390" cy="585" rx="180" ry="16" fill="rgba(122,92,72,.14)"/>
    <g><rect x="46" y="430" width="60" height="40" rx="6" fill="#8a5a44"/><rect x="52" y="414" width="48" height="16" rx="4" fill="#a9825e"/><circle cx="62" cy="450" r="3" fill="#ffd23e"/><circle cx="90" cy="450" r="3" fill="#ffd23e"/></g>
    <rect x="388" y="0" width="4" height="26" fill="#7a5c48"/><circle cx="390" cy="40" r="13" fill="#fff6d8" stroke="#d9c4a4" stroke-width="3"/><circle cx="390" cy="40" r="24" fill="#ffe9a0" opacity=".25"/>`;
  }

  /* basement rec room */
  function baseSvg() {
    return `${upShell("#8a7a9a", "#b07f4f")}
    <rect x="0" y="30" width="780" height="14" fill="#5d4f6b"/><rect x="120" y="0" width="16" height="44" fill="#5d4f6b"/><rect x="380" y="0" width="16" height="44" fill="#5d4f6b"/><rect x="640" y="0" width="16" height="44" fill="#5d4f6b"/>
    <text x="390" y="84" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="22" fill="#fffdf5">REC ROOM ✦ BASEMENT</text>
    <text x="390" y="106" text-anchor="middle" font-family="Arial" font-size="12" fill="#d9cde8">85 ALBERT ST — SHH, MOVIE NIGHT IN PROGRESS</text>
    <g><rect x="180" y="400" width="240" height="26" rx="10" fill="#2f6b4f" stroke="#1e4a35" stroke-width="4"/><rect x="196" y="426" width="16" height="60" fill="#5d4433"/><rect x="388" y="426" width="16" height="60" fill="#5d4433"/><circle cx="204" cy="412" r="6" fill="#1e4a35"/><circle cx="400" cy="412" r="6" fill="#1e4a35"/><circle cx="300" cy="408" r="7" fill="#e5533d"/><circle cx="330" cy="414" r="7" fill="#ffd166"/><circle cx="262" cy="414" r="7" fill="#4361ee"/><path d="M180 404 h240" stroke="#fff" stroke-width="2" opacity=".35"/></g>
    <rect x="480" y="330" width="90" height="140" rx="8" fill="#4361ee" stroke="#2b3f9e" stroke-width="4"/><rect x="492" y="346" width="66" height="44" rx="4" fill="#1d2433"/><circle cx="508" cy="412" r="6" fill="#ef476f"/><circle cx="528" cy="412" r="6" fill="#ffd166"/><rect x="540" y="404" width="20" height="8" rx="3" fill="#9aa2b5"/><text x="525" y="332" text-anchor="middle" font-size="11" font-weight="bold" fill="#ffd166" font-family="Arial">ARCADE</text>
    <g><rect x="560" y="452" width="110" height="52" rx="18" fill="#e0576e"/><path d="M572 452 q42 -26 86 0" fill="#c94358"/></g>
    <rect x="40" y="300" width="110" height="70" rx="6" fill="#2b2d42"/><rect x="48" y="308" width="94" height="54" rx="3" fill="#31427a"/><path d="M58 344 q12 -14 24 0 q12 -14 24 0 q12 -14 24 0" stroke="#7fc8e8" stroke-width="3" fill="none" opacity=".8"/><rect x="86" y="370" width="18" height="12" fill="#1d2433"/>
    <g><rect x="40" y="420" width="150" height="50" rx="12" fill="#5a6273"/><rect x="34" y="404" width="22" height="66" rx="10" fill="#4a5263"/><rect x="174" y="404" width="22" height="66" rx="10" fill="#4a5263"/><rect x="70" y="428" width="40" height="30" rx="8" fill="#e8a13c"/><rect x="120" y="428" width="40" height="30" rx="8" fill="#06d6a0"/></g>
    <rect x="620" y="200" width="120" height="8" rx="3" fill="#5d4433"/><rect x="632" y="172" width="12" height="28" rx="2" fill="#e5533d"/><rect x="648" y="176" width="12" height="24" rx="2" fill="#4361ee"/><rect x="664" y="170" width="12" height="30" rx="2" fill="#06d6a0"/><rect x="680" y="178" width="12" height="22" rx="2" fill="#ffd166"/><rect x="696" y="174" width="12" height="26" rx="2" fill="#9a68e0"/>
    ${upStairs()}`;
  }

  /* round 66: room switchboard for the upper floors */
  function roomSvg(id) {
    if (id === "emy") return emyRoomSvg();
    if (id === "vilda") return vildaRoomSvg();
    if (id === "athena") return athenaRoomSvg();
    if (id === "bath2") return bath2Svg();
    if (id === "laundry") return laundrySvg();
    if (id === "bedroom") return bedroom3Svg();
    if (id === "alex") return office3Svg("ALEX", "#9ab8d8");
    if (id === "stella") return office3Svg("STELLA", "#e8a8c8");
    if (id === "bath3") return bath3Svg();
    return up2Svg();
  }

  function emyRoomSvg() {
    return `${upShell("#dff3f0", "#d9a066")}
    <text x="390" y="44" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="20" fill="#2f8a80">EMY'S ROOM ✦ THE ARTIST</text>
    ${upWin(56, 96, 130, 150)}
    <g><rect x="430" y="386" width="160" height="84" rx="8" fill="#8a5a44"/><rect x="436" y="364" width="148" height="56" rx="10" fill="#7fd0c8"/><rect x="436" y="398" width="148" height="44" rx="8" fill="#4fb8ae"/><rect x="560" y="322" width="14" height="148" rx="5" fill="#6b4230"/><rect x="444" y="368" width="50" height="28" rx="8" fill="#fffdf5" stroke="#e8dcc8" stroke-width="2"/><path d="M452 402 h120 M452 418 h120" stroke="#3aa89e" stroke-width="3" opacity=".6"/></g>
    <g><path d="M212 470 L242 330 L272 470" stroke="#8a5a44" stroke-width="8" fill="none"/><path d="M242 330 L242 470" stroke="#8a5a44" stroke-width="5"/><rect x="214" y="336" width="86" height="66" rx="4" fill="#fffdf5" stroke="#6b4230" stroke-width="4"/><path d="M224 386 q16 -26 30 -8 q12 -20 30 4" stroke="#e5533d" stroke-width="4" fill="none"/><circle cx="240" cy="352" r="8" fill="#ffd166"/><rect x="208" y="404" width="98" height="8" rx="3" fill="#6b4230"/><rect x="238" y="396" width="26" height="8" rx="3" fill="#4361ee"/></g>
    <g><rect x="330" y="436" width="54" height="34" rx="5" fill="#c89b6c"/><rect x="338" y="416" width="10" height="22" rx="3" fill="#ef476f"/><rect x="352" y="412" width="10" height="26" rx="3" fill="#4361ee"/><rect x="366" y="418" width="10" height="20" rx="3" fill="#06d6a0"/></g>
    <path d="M640 190 q40 -44 80 0" stroke="#e5533d" stroke-width="8" fill="none"/><path d="M648 190 q32 -34 64 0" stroke="#ffd166" stroke-width="8" fill="none"/><path d="M656 190 q24 -24 48 0" stroke="#4361ee" stroke-width="8" fill="none"/>
    <rect x="646" y="196" width="68" height="40" rx="4" fill="#fffdf5" stroke="#8a5a44" stroke-width="3"/><text x="680" y="222" text-anchor="middle" font-size="18">🎨</text>
    <ellipse cx="390" cy="586" rx="150" ry="15" fill="rgba(47,138,128,.14)"/>`;
  }

  function vildaRoomSvg() {
    return `${upShell("#efe0f7", "#d9a066")}
    <text x="390" y="44" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="20" fill="#7b4fc0">VILDA'S ROOM ✦ THE MUSICIAN</text>
    ${upWin(590, 96, 130, 150)}
    <g><rect x="80" y="386" width="160" height="84" rx="8" fill="#8a5a44"/><rect x="86" y="364" width="148" height="56" rx="10" fill="#b89ae0"/><rect x="86" y="398" width="148" height="44" rx="8" fill="#9a68e0"/><rect x="76" y="322" width="14" height="148" rx="5" fill="#6b4230"/><rect x="94" y="368" width="50" height="28" rx="8" fill="#fffdf5" stroke="#e8dcc8" stroke-width="2"/></g>
    <g transform="translate(320 470)"><ellipse cx="0" cy="-40" rx="26" ry="34" fill="#c96a4b"/><circle cx="0" cy="-40" r="9" fill="#5d4433"/><rect x="-4" y="-128" width="8" height="62" rx="3" fill="#8a5a44"/><rect x="-7" y="-138" width="14" height="14" rx="3" fill="#5d4433"/><path d="M-14 -66 q14 10 28 0" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/></g>
    <g><rect x="430" y="420" width="180" height="16" rx="5" fill="#2b2d42"/><rect x="436" y="424" width="168" height="8" rx="2" fill="#fffdf5"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${438 + i * 14}" y="424" width="2" height="8" fill="#2b2d42"/>`).join("")}${[4, 5, 9, 10].map((k) => `<rect x="${438 + k * 14 + 9}" y="424" width="8" height="5" fill="#2b2d42"/>`).join("")}<path d="M448 436 v34 M592 436 v34" stroke="#5d4433" stroke-width="7"/></g>
    <text x="660" y="300" font-size="22" fill="#7b4fc0">♪</text><text x="690" y="330" font-size="16" fill="#9a68e0">♫</text><text x="636" y="344" font-size="18" fill="#b89ae0">♪</text>
    <rect x="240" y="150" width="80" height="60" rx="4" fill="#fffdf5" stroke="#7b4fc0" stroke-width="3"/><text x="280" y="188" text-anchor="middle" font-size="24">🎵</text>
    <ellipse cx="390" cy="586" rx="150" ry="15" fill="rgba(123,79,192,.13)"/>`;
  }

  function athenaRoomSvg() {
    return `${upShell("#e0ecfa", "#d9a066")}
    <text x="390" y="44" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="20" fill="#3a6ea8">ATHENA'S ROOM ✦ THE BOOKWORM</text>
    ${upWin(320, 96, 130, 150)}
    <g><rect x="560" y="386" width="160" height="84" rx="8" fill="#8a5a44"/><rect x="566" y="364" width="148" height="56" rx="10" fill="#8ab8e8"/><rect x="566" y="398" width="148" height="44" rx="8" fill="#5f96cc"/><rect x="700" y="322" width="14" height="148" rx="5" fill="#6b4230"/><rect x="574" y="368" width="50" height="28" rx="8" fill="#fffdf5" stroke="#e8dcc8" stroke-width="2"/></g>
    <g><rect x="60" y="300" width="170" height="10" rx="4" fill="#6b4230"/>${["#e5533d", "#4361ee", "#06d6a0", "#ffd166", "#9a68e0"].map((c, i) => `<rect x="${70 + i * 30}" y="${268 + (i % 2) * 6}" width="20" height="${36 - (i % 2) * 6}" rx="2" fill="${c}"/>`).join("")}</g>
    <g><rect x="80" y="420" width="140" height="10" rx="4" fill="#c89b6c"/><rect x="88" y="430" width="8" height="40" fill="#8a6a48"/><rect x="204" y="430" width="8" height="40" fill="#8a6a48"/><circle cx="120" cy="404" r="14" fill="#4361ee"/><path d="M106 404 q14 -10 28 0 M120 390 v28" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/><rect x="160" y="398" width="36" height="12" rx="3" fill="#ffd166"/><rect x="164" y="386" width="28" height="12" rx="3" fill="#e5533d"/></g>
    <circle cx="330" cy="548" r="16" fill="#fffdf5" stroke="#2b2d42" stroke-width="2.5"/><path d="M330 534 l7 5 l-3 8 h-8 l-3 -8 Z" fill="#2b2d42"/><path d="M316 544 l8 -3 M344 544 l-8 -3 M322 560 l5 -7 M338 560 l-5 -7" stroke="#2b2d42" stroke-width="2"/>
    <path d="M540 150 l70 0 l-10 18 l10 18 l-70 0 Z" fill="#fffdf5" stroke="#3a6ea8" stroke-width="3"/><text x="575" y="180" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="11" fill="#3a6ea8">READ MORE</text>
    <ellipse cx="390" cy="586" rx="150" ry="15" fill="rgba(58,110,168,.13)"/>`;
  }

  function bath2Svg() {
    let tile = "";
    for (let x = 0; x < 780; x += 60) tile += `<path d="M${x} 0 v470" stroke="rgba(0,0,0,.05)" stroke-width="2"/>`;
    for (let y = 60; y < 470; y += 60) tile += `<path d="M0 ${y} h780" stroke="rgba(0,0,0,.05)" stroke-width="2"/>`;
    return `${upShell("#e8f4f8", "#dfe8ec")}${tile}
    <text x="390" y="44" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="20" fill="#3a7ca8">FAMILY WASHROOM ✦ 2ND FLOOR</text>
    <g><rect x="56" y="160" width="150" height="310" rx="6" fill="#cfe8f2" stroke="#9fc4d8" stroke-width="4"/><rect x="64" y="168" width="60" height="294" fill="rgba(255,255,255,.5)" stroke="#9fc4d8" stroke-width="2"/><path d="M124 168 v294" stroke="#9fc4d8" stroke-width="3"/><circle cx="100" cy="196" r="10" fill="#9aa2b5"/><path d="M100 206 v10" stroke="#9aa2b5" stroke-width="4"/>${Array.from({ length: 6 }, (_, i) => `<circle cx="${92 + (i % 3) * 8}" cy="${228 + Math.floor(i / 3) * 22}" r="2.5" fill="#7fc8e8" opacity=".8"/>`).join("")}<rect x="140" y="300" width="50" height="8" rx="3" fill="#9fc4d8"/><rect x="146" y="284" width="12" height="16" rx="3" fill="#06d6a0"/><rect x="162" y="284" width="12" height="16" rx="3" fill="#ef476f"/></g>
    <g><ellipse cx="420" cy="440" rx="120" ry="46" fill="#fff" stroke="#b8ccd8" stroke-width="5"/><ellipse cx="420" cy="432" rx="100" ry="34" fill="#7fc8e8"/><ellipse cx="420" cy="430" rx="86" ry="26" fill="#a8dcf0" opacity=".8"/><path d="M316 420 q-14 -4 -12 -18 q10 2 14 10" stroke="#9aa2b5" stroke-width="5" fill="none"/><ellipse cx="352" cy="486" rx="10" ry="6" fill="#b8ccd8"/><ellipse cx="488" cy="486" rx="10" ry="6" fill="#b8ccd8"/><path d="M480 402 q30 -14 44 6" stroke="#fff" stroke-width="5" fill="none"/></g>
    <g><rect x="620" y="360" width="110" height="16" rx="6" fill="#fff" stroke="#b8ccd8" stroke-width="3"/><rect x="640" y="376" width="70" height="70" rx="6" fill="#e8f4f8" stroke="#b8ccd8" stroke-width="3"/><ellipse cx="675" cy="360" rx="30" ry="9" fill="#dfeef5"/><circle cx="675" cy="352" r="4" fill="#9aa2b5"/><rect x="632" y="180" width="86" height="110" rx="8" fill="#cfe8f7" stroke="#9fc4d8" stroke-width="4"/><path d="M640 270 q20 -16 40 0 q16 -12 30 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/></g>
    <g><rect x="560" y="200" width="8" height="90" rx="3" fill="#9aa2b5"/><rect x="552" y="210" width="24" height="44" rx="4" fill="#e0576e"/><rect x="552" y="258" width="24" height="30" rx="4" fill="#ffd166"/></g>`;
  }

  function laundrySvg() {
    return `${upShell("#f2ede2", "#dfe8ec")}
    <text x="390" y="44" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="20" fill="#8a6a48">LAUNDRY ✦ 2ND FLOOR</text>
    <g><rect x="90" y="330" width="120" height="140" rx="10" fill="#fff" stroke="#b8c4cc" stroke-width="4"/><circle cx="150" cy="410" r="38" fill="#cfe8f7" stroke="#9aa2b5" stroke-width="5"/><path d="M126 410 q24 -18 48 0" stroke="#7fc8e8" stroke-width="4" fill="none"/><circle cx="112" cy="352" r="6" fill="#9aa2b5"/><circle cx="134" cy="352" r="6" fill="#9aa2b5"/><rect x="160" y="346" width="36" height="12" rx="4" fill="#06d6a0"/></g>
    <g><rect x="90" y="180" width="120" height="140" rx="10" fill="#fff" stroke="#b8c4cc" stroke-width="4"/><circle cx="150" cy="260" r="38" fill="#f2e2c4" stroke="#9aa2b5" stroke-width="5"/><path d="M130 250 q10 10 20 0 q10 10 20 0" stroke="#c96a4b" stroke-width="3" fill="none"/><circle cx="112" cy="202" r="6" fill="#9aa2b5"/><rect x="140" y="196" width="56" height="12" rx="4" fill="#e8a13c"/></g>
    <g><rect x="300" y="400" width="220" height="14" rx="5" fill="#c89b6c"/><rect x="312" y="414" width="10" height="56" fill="#8a6a48"/><rect x="498" y="414" width="10" height="56" fill="#8a6a48"/><rect x="320" y="376" width="56" height="14" rx="4" fill="#4cc9f0"/><rect x="324" y="364" width="48" height="12" rx="4" fill="#ef476f"/><rect x="328" y="354" width="40" height="10" rx="4" fill="#ffd166"/><rect x="420" y="370" width="70" height="20" rx="4" fill="#06d6a0" opacity=".85"/></g>
    <g><path d="M580 470 h80 l-8 -60 h-64 Z" fill="#c89b6c" stroke="#a9825e" stroke-width="3"/><path d="M584 424 h72 M588 440 h64 M592 456 h56" stroke="#a9825e" stroke-width="2.5"/><circle cx="600" cy="404" r="10" fill="#e0576e"/><circle cx="622" cy="400" r="10" fill="#4361ee"/><circle cx="644" cy="404" r="10" fill="#ffd166"/></g>
    <rect x="560" y="180" width="130" height="8" rx="3" fill="#8a6a48"/><rect x="572" y="146" width="18" height="34" rx="4" fill="#4361ee"/><rect x="596" y="152" width="16" height="28" rx="4" fill="#06d6a0"/><rect x="618" y="148" width="18" height="32" rx="4" fill="#e5533d"/><rect x="642" y="154" width="14" height="26" rx="4" fill="#ffd166"/><text x="625" y="212" text-anchor="middle" font-size="11" fill="#8a6a48" font-family="Arial">soap &amp; sparkle</text>`;
  }

  function bedroom3Svg() {
    const st = GameAPI.state, night = st.night;
    return `${upShell("#f6e8ee", "#c89b6c")}
    <text x="390" y="44" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="20" fill="#b04a80">OUR ROOM ✦ ALEX &amp; STELLA</text>
    <g><rect x="300" y="96" width="170" height="160" rx="8" fill="#fff" stroke="#d9c4a4" stroke-width="6"/><rect x="310" y="106" width="150" height="140" fill="${night ? "#2b3a67" : "#cfe8f7"}"/>${night ? `<circle cx="430" cy="130" r="10" fill="#fff8d6"/>` : `<ellipse cx="345" cy="132" rx="20" ry="8" fill="#fff" opacity=".9"/>`}<rect x="310" y="196" width="34" height="50" fill="${night ? "#3a3550" : "#d8d2e0"}"/><rect x="350" y="206" width="40" height="40" fill="${night ? "#2c2840" : "#e8edf5"}"/><rect x="396" y="190" width="30" height="56" fill="${night ? "#3a3550" : "#cfc8dc"}"/><rect x="432" y="202" width="28" height="44" fill="${night ? "#2c2840" : "#dcd4e8"}"/>${night ? `<rect x="356" y="212" width="8" height="7" fill="#ffe9a0"/><rect x="402" y="198" width="8" height="7" fill="#ffe9a0"/>` : ""}<path d="M385 106 v140" stroke="#fff" stroke-width="4"/></g>
    <g><rect x="120" y="380" width="240" height="96" rx="10" fill="#8a5a44"/><rect x="128" y="356" width="224" height="60" rx="12" fill="#e8b8c8"/><rect x="128" y="396" width="224" height="48" rx="10" fill="#d490aa"/><rect x="108" y="310" width="16" height="166" rx="5" fill="#6b4230"/><rect x="136" y="362" width="66" height="32" rx="9" fill="#fffdf5" stroke="#e8dcc8" stroke-width="2"/><rect x="212" y="362" width="66" height="32" rx="9" fill="#fffdf5" stroke="#e8dcc8" stroke-width="2"/><path d="M150 410 h196" stroke="#c07898" stroke-width="3" opacity=".6"/></g>
    <g><rect x="600" y="380" width="130" height="90" rx="8" fill="#8a5a44"/><rect x="608" y="400" width="114" height="22" rx="4" fill="#6b4230"/><circle cx="665" cy="411" r="4" fill="#ffd23e"/><rect x="608" y="432" width="114" height="22" rx="4" fill="#6b4230"/><circle cx="665" cy="443" r="4" fill="#ffd23e"/><rect x="620" y="330" width="90" height="44" rx="5" fill="#2b2d42"/><rect x="626" y="336" width="78" height="32" rx="3" fill="${night ? "#31427a" : "#4cc9f0"}"/></g>
    <rect x="420" y="300" width="54" height="42" rx="3" fill="#fffdf5" stroke="#8a5a44" stroke-width="3"/><text x="447" y="328" text-anchor="middle" font-size="16">💛</text>
    <rect x="486" y="290" width="44" height="56" rx="3" fill="#fffdf5" stroke="#8a5a44" stroke-width="3"/><text x="508" y="326" text-anchor="middle" font-size="18">🏠</text>
    <ellipse cx="390" cy="586" rx="170" ry="16" fill="rgba(176,74,128,.12)"/>
    <g><path d="M60 470 q-8 -28 6 -46 q4 22 10 28 q-4 -28 12 -36 q6 24 2 40 Z" fill="#5fae54"/><rect x="56" y="466" width="34" height="22" rx="5" fill="#c96a4b"/></g>`;
  }

  function office3Svg(who, accent) {
    const st = GameAPI.state;
    return `${upShell("#eef0e8", "#c89b6c")}
    <text x="390" y="44" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="20" fill="#5d6455">${who}'S OFFICE ✦ 3RD FLOOR</text>
    ${upWin(560, 96, 130, 140)}
    <g><rect x="100" y="400" width="240" height="14" rx="5" fill="#c89b6c"/><rect x="112" y="414" width="10" height="56" fill="#8a6a48"/><rect x="318" y="414" width="10" height="56" fill="#8a6a48"/><rect x="150" y="330" width="120" height="64" rx="6" fill="#2b2d42"/><rect x="158" y="338" width="104" height="48" rx="3" fill="${st.night ? "#31427a" : accent}"/><path d="M168 372 q14 -14 28 0 q14 -14 28 0 q12 -12 24 0" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/><rect x="200" y="394" width="20" height="8" fill="#1d2433"/><rect x="130" y="384" width="90" height="6" rx="3" fill="#5d6474"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${134 + i * 10}" y="386" width="7" height="3" rx="1" fill="#9aa2b5"/>`).join("")}<circle cx="290" cy="388" r="9" fill="#fffdf5"/><path d="M290 382 v6 l4 3" stroke="#5d6474" stroke-width="2" fill="none"/></g>
    <g><rect x="180" y="440" width="70" height="12" rx="6" fill="#5d6474"/><rect x="210" y="452" width="10" height="24" fill="#4a4a58"/><ellipse cx="215" cy="480" rx="26" ry="6" fill="#4a4a58"/><rect x="182" y="404" width="66" height="38" rx="10" fill="${accent}"/><rect x="186" y="370" width="58" height="40" rx="10" fill="${accent}" opacity=".85"/></g>
    <g><rect x="420" y="250" width="150" height="10" rx="4" fill="#6b4230"/>${["#e5533d", "#4361ee", "#06d6a0", "#ffd166"].map((c, i) => `<rect x="${432 + i * 32}" y="${218 + (i % 2) * 6}" width="22" height="${36 - (i % 2) * 6}" rx="2" fill="${c}"/>`).join("")}<circle cx="452" cy="240" r="0" /></g>
    <g><rect x="430" y="300" width="60" height="46" rx="4" fill="#fffdf5" stroke="#8a5a44" stroke-width="3"/><text x="460" y="330" text-anchor="middle" font-size="16">${who === "ALEX" ? "📈" : "🌸"}</text><rect x="502" y="292" width="48" height="58" rx="4" fill="#fffdf5" stroke="#8a5a44" stroke-width="3"/><text x="526" y="328" text-anchor="middle" font-size="18">${who === "ALEX" ? "☕" : "📚"}</text></g>
    <g><path d="M90 470 q-6 -24 6 -40 q4 20 8 26 q-2 -24 10 -32 q6 22 2 38 Z" fill="#5fae54"/><rect x="86" y="466" width="32" height="22" rx="5" fill="#b04a80" opacity=".85"/></g>
    <ellipse cx="390" cy="586" rx="150" ry="15" fill="rgba(93,100,85,.12)"/>`;
  }

  function bath3Svg() {
    let tile = "";
    for (let x = 0; x < 780; x += 60) tile += `<path d="M${x} 0 v470" stroke="rgba(0,0,0,.05)" stroke-width="2"/>`;
    for (let y = 60; y < 470; y += 60) tile += `<path d="M0 ${y} h780" stroke="rgba(0,0,0,.05)" stroke-width="2"/>`;
    return `${upShell("#eef4f0", "#dfe8ec")}${tile}
    <text x="390" y="44" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="20" fill="#4a7a5f">OUR BATHROOM ✦ 3RD FLOOR</text>
    <g><rect x="70" y="150" width="160" height="320" rx="6" fill="#d8ece4" stroke="#9fc8b4" stroke-width="4"/><rect x="78" y="158" width="64" height="304" fill="rgba(255,255,255,.5)" stroke="#9fc8b4" stroke-width="2"/><circle cx="116" cy="186" r="10" fill="#9aa2b5"/><path d="M116 196 v10" stroke="#9aa2b5" stroke-width="4"/>${Array.from({ length: 6 }, (_, i) => `<circle cx="${108 + (i % 3) * 8}" cy="${218 + Math.floor(i / 3) * 22}" r="2.5" fill="#7fc8e8" opacity=".8"/>`).join("")}</g>
    <g><rect x="330" y="360" width="120" height="16" rx="6" fill="#fff" stroke="#b8ccd8" stroke-width="3"/><rect x="350" y="376" width="80" height="70" rx="6" fill="#eef4f0" stroke="#b8ccd8" stroke-width="3"/><ellipse cx="390" cy="360" rx="32" ry="9" fill="#dfeef5"/><circle cx="390" cy="352" r="4" fill="#9aa2b5"/><rect x="340" y="180" width="100" height="120" rx="8" fill="#cfe8f7" stroke="#9fc8b4" stroke-width="4"/><path d="M350 280 q24 -18 48 0 q20 -14 34 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/></g>
    <g><rect x="560" y="220" width="8" height="100" rx="3" fill="#9aa2b5"/><rect x="552" y="230" width="24" height="48" rx="4" fill="#e0576e"/><rect x="552" y="282" width="24" height="34" rx="4" fill="#4cc9f0"/></g>
    <g><path d="M560 470 q-6 -24 6 -40 q4 20 8 26 q-2 -24 10 -32 q6 22 2 38 Z" fill="#5fae54"/><rect x="556" y="466" width="32" height="22" rx="5" fill="#c96a4b"/></g>`;
  }

  /* ----- inside: Seven Shores Community Cafe ----- */
  function sevenInteriorSvg() {
    const st = GameAPI.state;
    const night = st.night;
    let floorPat = "";
    for (let x = 0; x < 780; x += 90) floorPat += `<path d="M${x} 470 v170" stroke="#b07f4f" stroke-width="4" opacity=".6"/>`;
    floorPat += `<path d="M0 530 h780 M0 590 h780" stroke="#b07f4f" stroke-width="2.5" opacity=".45"/>`;
    return `
    <rect width="780" height="470" fill="#fdf3e3"/>
    <rect y="470" width="780" height="170" fill="#d9a066"/>${floorPat}
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.12)"/>
    <text x="390" y="46" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="27" fill="#8a5a44">☕ SEVEN SHORES</text>
    <text x="390" y="68" text-anchor="middle" font-family="Arial" font-size="12" fill="#b07f4f">COMMUNITY OWNED · EST. 2007 · 10 REGINA ST N</text>
    <rect x="36" y="180" width="96" height="290" rx="10" fill="#8a5a44" stroke="#6b4230" stroke-width="6"/>
    <rect x="52" y="198" width="64" height="110" rx="6" fill="${night ? "#2b3a67" : "#cfe8f7"}" stroke="#6b4230" stroke-width="4"/>
    <circle cx="118" cy="345" r="6" fill="#ffd23e"/>
    <rect x="58" y="212" width="52" height="20" rx="4" fill="#fff" stroke="#d9c4a4"/>
    <text x="84" y="226" text-anchor="middle" font-size="11" font-weight="bold" fill="#3e9e5f">OPEN</text>
    <rect x="170" y="90" width="170" height="180" rx="8" fill="#fff" stroke="#d9c4a4" stroke-width="7"/>
    <rect x="182" y="102" width="146" height="156" fill="${night ? "#2b3a67" : st.rain ? "#93a7bc" : "#cfe8f7"}"/>
    ${night
      ? `<circle cx="300" cy="126" r="10" fill="#fff8d6"/><circle cx="210" cy="118" r="2" fill="#fff"/><circle cx="250" cy="134" r="2" fill="#fff"/>`
      : `<circle cx="300" cy="126" r="12" fill="#ffd166"/><ellipse cx="215" cy="130" rx="20" ry="8" fill="#fff" opacity=".9"/>`}
    <rect x="182" y="212" width="146" height="46" fill="${st.winter ? "#eef5fb" : night ? "#243055" : "#9aa7b8"}"/>
    <rect x="196" y="224" width="34" height="34" fill="${night ? "#3a3550" : "#e8edf5"}"/>
    <rect x="240" y="230" width="40" height="28" fill="${night ? "#3a3550" : "#f2e2c4"}"/>
    <path d="M266 102 v156" stroke="#fff" stroke-width="5"/>
    ${ifWeatherBits(188, 108, 134, 140)}
    <rect x="380" y="96" width="150" height="140" rx="8" fill="#3a3f4b" stroke="#8a5a44" stroke-width="6"/>
    <text x="455" y="126" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="16" fill="#fff">MENU</text>
    <text x="455" y="152" text-anchor="middle" font-size="11" fill="#e8e2d0">🍳 Urban Farmer · $14</text>
    <text x="455" y="172" text-anchor="middle" font-size="11" fill="#e8e2d0">🥞 Pancakes $14 · 🥮 Sticky Buns</text>
    <text x="455" y="192" text-anchor="middle" font-size="11" fill="#e8e2d0">🍲 Soup $8/$12 · 🥢 Rolls $16</text>
    <rect x="170" y="300" width="120" height="92" rx="6" fill="#d9b98a" stroke="#b07f4f" stroke-width="5"/>
    <text x="230" y="320" text-anchor="middle" font-size="10" font-weight="bold" fill="#7a5c48">UPTOWN NEWS</text>
    <rect x="182" y="330" width="28" height="24" fill="#fff3d6" transform="rotate(-4 196 342)"/>
    <rect x="218" y="334" width="28" height="24" fill="#ffe4ec" transform="rotate(3 232 346)"/>
    <rect x="252" y="330" width="26" height="24" fill="#e0f5e9" transform="rotate(-2 265 342)"/>
    <rect x="545" y="366" width="222" height="104" rx="8" fill="#b07f4f"/>
    <path d="M565 370 v96 M585 370 v96 M605 370 v96 M625 370 v96 M645 370 v96 M665 370 v96 M685 370 v96 M705 370 v96 M725 370 v96 M745 370 v96" stroke="#8a5a44" stroke-width="3" opacity=".45"/>
    <rect x="505" y="354" width="269" height="16" rx="7" fill="#8a5a44"/>
    <rect x="545" y="288" width="115" height="64" rx="8" fill="#dff0fa" opacity=".92" stroke="#9fc4d8" stroke-width="3"/>
    <text x="556" y="330" font-size="20">🥮</text><text x="584" y="330" font-size="20">🧁</text><text x="612" y="330" font-size="20">🥐</text><text x="640" y="330" font-size="18">🍪</text>
    <g> <!-- hot chocolate + marshmallow jar on the counter -->
      <rect x="666" y="332" width="20" height="22" rx="4" fill="#fff" stroke="#d9c4a4" stroke-width="2.5"/>
      <path d="M686 338 q8 2 0 10" stroke="#d9c4a4" stroke-width="2.5" fill="none"/>
      <circle class="steam-p" cx="674" cy="326" r="2.6" fill="rgba(255,255,255,.7)"/>
      <circle class="steam-p s2" cx="680" cy="320" r="2.2" fill="rgba(255,255,255,.7)"/>
      <rect x="688" y="334" width="12" height="20" rx="4" fill="#dff0fa" stroke="#9fc4d8" stroke-width="2"/>
      <circle cx="692" cy="348" r="2.4" fill="#fff"/><circle cx="697" cy="345" r="2.4" fill="#fff"/>
    </g>
    <rect x="706" y="296" width="52" height="56" rx="6" fill="#9aa2b5"/>
    <rect x="714" y="306" width="36" height="18" rx="3" fill="#5d6474"/>
    <rect x="722" y="330" width="20" height="12" rx="2" fill="#fff"/>
    <ellipse cx="250" cy="500" rx="52" ry="12" fill="#fff" stroke="#d9c4a4" stroke-width="4"/>
    <rect x="246" y="500" width="8" height="52" fill="#b07f4f"/>
    <ellipse cx="250" cy="556" rx="26" ry="7" fill="#8a5a44"/>
    <text x="240" y="494" font-size="15">☕</text>
    <rect x="178" y="462" width="36" height="9" rx="4" fill="#c96a4b"/><rect x="180" y="471" width="7" height="62" fill="#8a5a44"/><rect x="205" y="471" width="7" height="62" fill="#8a5a44"/><rect x="176" y="424" width="9" height="42" fill="#c96a4b"/>
    <g> <!-- the communal wooden table — six seats at the far end -->
      <rect x="356" y="490" width="108" height="13" rx="6" fill="#b07f4f"/>
      <path d="M362 496 h96" stroke="#8a5a44" stroke-width="2" opacity=".5"/>
      <rect x="366" y="503" width="7" height="52" fill="#8a5a44"/><rect x="447" y="503" width="7" height="52" fill="#8a5a44"/>
      ${[372, 405, 438].map((cx) => `<rect x="${cx}" y="466" width="20" height="8" rx="3" fill="#c96a4b"/><rect x="${cx + 2}" y="474" width="5" height="16" fill="#8a5a44"/><rect x="${cx + 13}" y="474" width="5" height="16" fill="#8a5a44"/>`).join("")}
      ${[372, 405, 438].map((cx) => `<rect x="${cx}" y="548" width="20" height="8" rx="3" fill="#c96a4b"/><rect x="${cx + 2}" y="556" width="5" height="14" fill="#8a5a44"/><rect x="${cx + 13}" y="556" width="5" height="14" fill="#8a5a44"/>`).join("")}
      <text x="380" y="486" font-size="12">🥮</text><text x="412" y="484" font-size="12">☕</text><text x="440" y="486" font-size="12">📖</text>
    </g>
    <path d="M508 486 h34 l-5 26 h-24 Z" fill="#c96a4b"/>
    <ellipse cx="525" cy="474" rx="10" ry="16" fill="#5fae54"/>
    <ellipse cx="513" cy="478" rx="8" ry="12" fill="#6dbb60" transform="rotate(-24 513 478)"/>
    <ellipse cx="537" cy="478" rx="8" ry="12" fill="#6dbb60" transform="rotate(24 537 478)"/>
    <!-- cozy details: pendants, wainscot, barista, jars, hanging plants, specials -->
    ${[200, 400, 600].map((px) => `<rect x="${px - 2}" y="0" width="4" height="44" fill="#5d4433"/><path d="M${px - 18} 60 L${px + 18} 60 L${px + 12} 44 L${px - 12} 44 Z" fill="#e5533d"/><circle cx="${px}" cy="66" r="7" fill="#ffe9a0"/><circle cx="${px}" cy="64" r="16" fill="#ffe9a0" opacity=".22"/>`).join("")}
    <rect x="0" y="402" width="540" height="68" fill="#f0dfc2"/><rect x="0" y="398" width="540" height="6" rx="3" fill="#d9c49a"/>
    <g><circle cx="528" cy="312" r="12" fill="#f2c9a0"/><path d="M516 306 q12 -10 24 0 l-3 -8 q-9 -6 -18 0 Z" fill="#5d4433"/><rect x="514" y="326" width="28" height="36" rx="8" fill="#588157"/><rect x="520" y="332" width="16" height="24" rx="4" fill="#fffdf5"/><path d="M514 340 q-8 6 -6 16 M542 340 q8 6 6 16" stroke="#588157" stroke-width="6" fill="none" stroke-linecap="round"/></g>
    <rect x="700" y="330" width="18" height="24" rx="3" fill="#fff" opacity=".85"/><rect x="722" y="326" width="18" height="28" rx="3" fill="#ffd166" opacity=".8"/><rect x="700" y="326" width="18" height="5" rx="2" fill="#c96a4b"/><rect x="722" y="322" width="18" height="5" rx="2" fill="#c96a4b"/>
    <g><rect x="330" y="0" width="3" height="36" fill="#8a5a44"/><path d="M316 44 h32 l-5 18 h-22 Z" fill="#c96a4b"/><ellipse cx="322" cy="40" rx="7" ry="11" fill="#5fae54" transform="rotate(-28 322 40)"/><ellipse cx="332" cy="38" rx="7" ry="11" fill="#6dbb60" transform="rotate(20 332 38)"/><ellipse cx="340" cy="44" rx="6" ry="9" fill="#5fae54" transform="rotate(40 340 44)"/></g>
    <g><rect x="462" y="0" width="3" height="30" fill="#8a5a44"/><path d="M448 38 h32 l-5 18 h-22 Z" fill="#c96a4b"/><ellipse cx="454" cy="34" rx="7" ry="11" fill="#6dbb60" transform="rotate(-28 454 34)"/><ellipse cx="464" cy="32" rx="7" ry="11" fill="#5fae54" transform="rotate(20 464 32)"/><ellipse cx="472" cy="38" rx="6" ry="9" fill="#6dbb60" transform="rotate(40 472 38)"/></g>
    <text x="455" y="212" text-anchor="middle" font-size="11" fill="#ffd166">TODAY: 🥮 + ☕ = 💛</text>
    <circle class="steam-p" cx="244" cy="478" r="3.5" fill="rgba(255,255,255,.75)"/>
    <circle class="steam-p s2" cx="252" cy="468" r="3" fill="rgba(255,255,255,.75)"/>
    <!-- round 64: seven shores detail pass — polaroid wall, wifi poster, bread crate -->
    <g><rect x="556" y="88" width="40" height="34" rx="2" fill="#fff" stroke="#d9c4a4" stroke-width="2"/><text x="576" y="112" text-anchor="middle" font-size="14">🧑‍🍳</text></g>
    <g><rect x="604" y="96" width="36" height="42" rx="2" fill="#fff" stroke="#d9c4a4" stroke-width="2"/><text x="622" y="124" text-anchor="middle" font-size="15">☕</text></g>
    <text x="598" y="152" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#b07f4f">WALL OF REGULARS</text>
    <rect x="706" y="90" width="48" height="52" rx="4" fill="#fffdf5" stroke="#d9c4a4" stroke-width="2"/><text x="730" y="114" text-anchor="middle" font-size="14">📶</text><text x="730" y="132" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#3e9e5f">FREE WIFI</text>
    <rect x="640" y="474" width="48" height="50" rx="4" fill="#8a5a44" stroke="#6b4230" stroke-width="3"/><path d="M640 490 h48 M640 506 h48" stroke="#6b4230" stroke-width="2"/><ellipse cx="656" cy="470" rx="12" ry="7" fill="#e8a13c"/><ellipse cx="674" cy="468" rx="11" ry="6" fill="#c89b6c"/>
    <!-- round 70: the REAL Seven Shores layout — window nook, book swap, community room, kid nook, water station, jukebox -->
    <g> <!-- the window-seat nook -->
      <rect x="132" y="496" width="44" height="14" rx="5" fill="#c96a4b"/>
      <rect x="136" y="510" width="6" height="34" fill="#8a5a44"/><rect x="166" y="510" width="6" height="34" fill="#8a5a44"/>
      <rect x="136" y="488" width="16" height="10" rx="4" fill="#ffd166"/><rect x="156" y="488" width="16" height="10" rx="4" fill="#06d6a0"/>
      <text x="154" y="482" font-size="11">☕</text>
    </g>
    <g> <!-- book swap stand (a real Seven Shores fixture) -->
      <rect x="312" y="482" width="44" height="60" rx="5" fill="#7a5c48" stroke="#5d4433" stroke-width="3"/>
      <rect x="317" y="490" width="34" height="5" rx="2" fill="#5d4433"/><rect x="317" y="508" width="34" height="5" rx="2" fill="#5d4433"/><rect x="317" y="526" width="34" height="5" rx="2" fill="#5d4433"/>
      <rect x="319" y="497" width="7" height="11" rx="1.5" fill="#e5533d"/><rect x="328" y="497" width="7" height="11" rx="1.5" fill="#4361ee"/><rect x="337" y="497" width="7" height="11" rx="1.5" fill="#06d6a0"/>
      <rect x="319" y="515" width="7" height="11" rx="1.5" fill="#ffd166"/><rect x="328" y="515" width="7" height="11" rx="1.5" fill="#9a68e0"/><rect x="337" y="515" width="7" height="11" rx="1.5" fill="#ef476f"/>
      <text x="334" y="476" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#8a5a44">BOOK SWAP</text>
    </g>
    <g> <!-- community room door -->
      <rect x="348" y="244" width="64" height="220" rx="6" fill="#8a5a44" stroke="#6b4230" stroke-width="5"/>
      <rect x="356" y="256" width="48" height="64" rx="4" fill="#cfe8f7" stroke="#6b4230" stroke-width="3"/>
      <circle cx="404" cy="340" r="4" fill="#ffd23e"/>
      <text x="380" y="360" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7.5" fill="#fffdf5">COMMUNITY</text>
      <text x="380" y="372" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7.5" fill="#fffdf5">ROOM</text>
      <text x="380" y="388" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#ffe9c9">meetings · quiet work</text>
    </g>
    <g> <!-- kid nook: toy shelf on the back wall -->
      <rect x="424" y="286" width="82" height="9" rx="3" fill="#8a5a44"/>
      <rect x="424" y="326" width="82" height="9" rx="3" fill="#8a5a44"/>
      <text x="430" y="284" font-size="13">🧸</text><text x="452" y="284" font-size="13">🚗</text><text x="474" y="284" font-size="13">🧩</text>
      <text x="430" y="324" font-size="12">📚</text><text x="452" y="324" font-size="12">🪀</text><text x="474" y="324" font-size="12">🎨</text>
      <text x="465" y="266" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#b07f4f">KID NOOK ✦ toys &amp; picture books</text>
    </g>
    <ellipse cx="480" cy="524" rx="58" ry="16" fill="#f4e3c7" stroke="#d9c4a4" stroke-width="3"/>
    <rect x="452" y="504" width="12" height="12" rx="2" fill="#e5533d"/><rect x="466" y="510" width="10" height="10" rx="2" fill="#4361ee"/><rect x="478" y="502" width="11" height="11" rx="2" fill="#ffd166"/>
    <text x="496" y="518" font-size="12">🧸</text>
    <g> <!-- the big UV air purifier (a real Seven Shores fixture) -->
      <rect x="8" y="402" width="26" height="76" rx="7" fill="#f4f6fb" stroke="#c3cadb" stroke-width="3"/>
      <rect x="13" y="410" width="16" height="26" rx="3" fill="#9ad0ec"/>
      <circle cx="21" cy="452" r="5" fill="#06d6a0" opacity=".85"/>
      <text x="21" y="396" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#8a94a8">UV CLEAN</text>
    </g>
    <g> <!-- mason-jar water station — help yourself -->
      <rect x="430" y="400" width="60" height="10" rx="4" fill="#8a5a44"/>
      <rect x="434" y="410" width="6" height="68" fill="#6b4230"/><rect x="480" y="410" width="6" height="68" fill="#6b4230"/>
      <rect x="438" y="362" width="26" height="38" rx="5" fill="#dff0fa" opacity=".9" stroke="#9fc4d8" stroke-width="2.5"/>
      <rect x="441" y="372" width="20" height="25" rx="3" fill="#bfe0f0"/>
      <text x="451" y="356" text-anchor="middle" font-family="Arial" font-size="7" fill="#4a7a94">WATER</text>
      <rect x="468" y="376" width="10" height="24" rx="3" fill="#e8f4fb" stroke="#9fc4d8" stroke-width="2"/>
      <rect x="480" y="380" width="8" height="20" rx="3" fill="#e8f4fb" stroke="#9fc4d8" stroke-width="2"/>
    </g>
    <g> <!-- jukebox -->
      <rect x="497" y="400" width="44" height="78" rx="12" fill="#9a68e0" stroke="#6b4a9e" stroke-width="4"/>
      <path d="M503 416 q16 -12 32 0" stroke="#ffd166" stroke-width="4" fill="none"/>
      <circle cx="519" cy="438" r="10" fill="#2b1d3e"/><circle cx="519" cy="438" r="4" fill="#ffd166"/>
      <rect x="505" y="456" width="28" height="10" rx="3" fill="#ffd166"/>
      <text x="519" y="394" text-anchor="middle" font-size="11">🎵</text>
    </g>`;
  }

  function sevenHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King Street"),
      { x: 155, emoji: "🪟", label: "Take the window seat", fn: () => {
          toast("🪟 The window seat at Seven Shores: best people-watching on King Street, warm cider optional.");
          heartBurst(inside.px, IFEET - 120);
          beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
        } },
      { x: 230, emoji: "📌", label: "Read the community board", fn: () => { toast(UPTOWN_FACTS[factI % UPTOWN_FACTS.length]); factI++; beep(500, 0.06); } },
      { x: 350, emoji: "📖", label: "Story time with the regulars", fn: () => {
          toast("📖 Story time at Seven Shores: the regulars read a chapter to a circle of kids (and one pup). Everyone claps. Everyone comes back tomorrow.");
          heartBurst(inside.px, IFEET - 120);
          beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
        } },
      { x: 520, emoji: "🎵", label: "Request a song on the jukebox", fn: () => {
          const l = [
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
          } else {
            const l = ["🍫 Second hot chocolate? At Seven Shores that's called 'doing inventory.'", "🍫 The marshmallows arrange themselves into a heart. Nobody knows how.", "🍫 Cocoa weather outside — the window seat is fully booked by mugs."];
            toast(l[factI % l.length]); factI++;
          }
        } },
      { x: 690, emoji: "☕", label: "Order at the counter", fn: openSeven },
    ];
  }

  /* ----- inside: Willis Way Wears boutique ----- */
  function shopInteriorSvg() {
    const st = GameAPI.state;
    const coll = [["uptownCap", "🧢", 596], ["tote", "👜", 655], ["scarf", "🧣", 714]];
    let racks = "";
    const rackCols = ["#ef476f", "#ffd166", "#06d6a0", "#4cc9f0", "#9a68e0"];
    [[320, 0], [440, 3]].forEach(([rx, off]) => {
      racks += `<rect x="${rx}" y="330" width="130" height="6" rx="3" fill="#9aa2b5"/><rect x="${rx + 6}" y="336" width="6" height="184" fill="#9aa2b5"/><rect x="${rx + 118}" y="336" width="6" height="184" fill="#9aa2b5"/>`;
      for (let i = 0; i < 4; i++) {
        const hx = rx + 18 + i * 28, c = rackCols[(off + i) % rackCols.length];
        racks += `<path d="M${hx} 336 v8" stroke="#9aa2b5" stroke-width="3"/><rect x="${hx - 11}" y="344" width="22" height="${44 + (i % 2) * 12}" rx="5" fill="${c}" opacity=".92"/>`;
      }
    });
    return `
    <rect width="780" height="470" fill="#f7ecf5"/>
    <rect y="470" width="780" height="170" fill="#e8d9c3"/>
    <path d="M0 530 h780 M0 590 h780" stroke="#cbb694" stroke-width="3" opacity=".7"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.12)"/>
    <text x="390" y="46" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="26" fill="#9a68e0">🛍️ WILLIS WAY WEARS</text>
    <text x="390" y="68" text-anchor="middle" font-family="Arial" font-size="12" fill="#b98ad4">UPTOWN ORIGINALS · EST. WHENEVER YOU VISIT</text>
    <rect x="36" y="180" width="96" height="290" rx="10" fill="#e0b7cf" stroke="#c48fb0" stroke-width="6"/>
    <rect x="52" y="198" width="64" height="110" rx="6" fill="#cfe8f7" stroke="#c48fb0" stroke-width="4"/>
    <circle cx="118" cy="345" r="6" fill="#9a68e0"/>
    <ellipse cx="205" cy="310" rx="44" ry="96" fill="#dff0fa" stroke="#d4af37" stroke-width="8"/>
    <path d="M185 250 q-8 40 4 84" stroke="#fff" stroke-width="6" fill="none" opacity=".8"/>
    ${racks}
    <rect x="560" y="110" width="190" height="160" rx="8" fill="#fff" stroke="#d9c4a4" stroke-width="6"/>
    <text x="655" y="136" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="12" fill="#9a68e0">UPTOWN COLLECTION</text>
    ${coll.map(([id, emoji, cx]) => st.unlocked.includes(id)
      ? `<text x="${cx}" y="196" text-anchor="middle" font-size="30">${emoji}</text><text x="${cx}" y="224" text-anchor="middle" font-size="13" fill="#3e9e5f" font-weight="bold">✓ owned</text>`
      : `<text x="${cx}" y="196" text-anchor="middle" font-size="26" opacity=".45">🔒</text><text x="${cx}" y="224" text-anchor="middle" font-size="11" fill="#b98ad4">buy me!</text>`).join("")}
    <rect x="640" y="400" width="124" height="70" rx="8" fill="#e0b7cf"/>
    <rect x="640" y="392" width="124" height="12" rx="6" fill="#c48fb0"/>
    <rect x="672" y="352" width="58" height="40" rx="6" fill="#5d6474"/>
    <rect x="680" y="360" width="42" height="16" rx="2" fill="#9be8c0"/>
    <!-- chic details: pendants, mannequins, fitting room, folded table, bags, sale tag -->
    ${[250, 400, 550].map((px) => `<rect x="${px - 2}" y="0" width="4" height="38" fill="#9aa2b5"/><circle cx="${px}" cy="48" r="12" fill="#fff" stroke="#d4af37" stroke-width="3"/><circle cx="${px}" cy="48" r="22" fill="#fff6d8" opacity=".3"/>`).join("")}
    <g><circle cx="262" cy="330" r="10" fill="#e8c8a0"/><rect x="252" y="340" width="20" height="52" rx="8" fill="#ef476f"/><path d="M252 360 q-8 10 -4 22 M272 360 q8 10 4 22" stroke="#ef476f" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="256" y="392" width="12" height="58" fill="#9aa2b5"/><ellipse cx="262" cy="452" rx="18" ry="5" fill="#7d8494"/></g>
    <g><circle cx="512" cy="330" r="10" fill="#e8c8a0"/><rect x="502" y="340" width="20" height="52" rx="8" fill="#4cc9f0"/><path d="M502 360 q-8 10 -4 22 M522 360 q8 10 4 22" stroke="#4cc9f0" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="506" y="392" width="12" height="58" fill="#9aa2b5"/><ellipse cx="512" cy="452" rx="18" ry="5" fill="#7d8494"/></g>
    <rect x="576" y="296" width="66" height="174" rx="6" fill="#e0b7cf" stroke="#c48fb0" stroke-width="4"/>
    <path d="M584 306 q8 80 0 156 M596 306 q8 80 0 156 M608 306 q8 80 0 156 M620 306 q8 80 0 156" stroke="#c48fb0" stroke-width="5" fill="none"/>
    <rect x="576" y="288" width="66" height="16" rx="5" fill="#9a68e0"/><text x="609" y="300" text-anchor="middle" font-size="9" font-weight="bold" fill="#fff">FITTING</text>
    <rect x="300" y="440" width="90" height="10" rx="4" fill="#c89b6c"/><rect x="306" y="450" width="8" height="44" fill="#8a6a44"/><rect x="376" y="450" width="8" height="44" fill="#8a6a44"/>
    ${[[310, "#ffd166"], [334, "#06d6a0"], [358, "#ef476f"]].map(([fx, c]) => `<rect x="${fx}" y="430" width="22" height="10" rx="3" fill="${c}"/><rect x="${fx}" y="422" width="22" height="8" rx="3" fill="${c}" opacity=".8"/>`).join("")}
    <path d="M620 470 h26 l-4 26 h-18 Z" fill="#9a68e0"/><path d="M626 470 q7 -10 14 0" stroke="#7b4fc0" stroke-width="3" fill="none"/><path d="M646 476 h20 l-3 20 h-14 Z" fill="#ffd166"/><path d="M650 476 q6 -8 12 0" stroke="#d9a520" stroke-width="3" fill="none"/>
    <rect x="322" y="318" width="34" height="16" rx="4" fill="#fff" stroke="#ef476f" stroke-width="2" transform="rotate(-8 322 318)"/><text x="339" y="330" text-anchor="middle" font-size="9" font-weight="bold" fill="#ef476f" transform="rotate(-8 339 330)">SALE</text>
    <!-- round 65: hat-box shelf + sale banner -->
    <rect x="52" y="176" width="92" height="6" rx="3" fill="#c48fb0"/>
    <rect x="58" y="146" width="30" height="30" rx="4" fill="#9a68e0"/><ellipse cx="73" cy="146" rx="15" ry="5" fill="#7b4fc0"/><rect x="70" y="140" width="6" height="6" rx="2" fill="#ffd166"/>
    <rect x="96" y="156" width="26" height="20" rx="4" fill="#ffd166"/><ellipse cx="109" cy="156" rx="13" ry="4.5" fill="#d9a520"/>
    <rect x="96" y="96" width="96" height="34" rx="6" fill="#fff" stroke="#ef476f" stroke-width="3" transform="rotate(-3 144 113)"/><text x="144" y="119" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="13" fill="#ef476f" transform="rotate(-3 144 113)">NEW DROP ✦</text>`;
  }

  function shopHotspots() {
    return [
      ifDoor("Step back onto King Street"),
      { x: 205, emoji: "🪞", label: "Strike a pose", fn: () => {
          const st = GameAPI.state;
          const p = POSES[Math.floor(Math.random() * POSES.length)];
          st.pose = p.id; GameAPI.save();
          const bob = document.querySelector("#if-bob");
          if (bob) bob.innerHTML = buildCharacter(st, p.id);
          toast(`${p.icon} Strike a pose — ${p.n}! Looking sharp in Willis Way Wears!`);
          heartBurst(inside.px, IFEET - 130);
          beep(600, 0.06); beep(720, 0.08, "sine", 0.04, 0.07);
        } },
      { x: 385, emoji: "👕", label: "Browse the racks", fn: () => { toast("So many Uptown originals on these racks — the Collection shelf glows to the right!"); beep(520, 0.06); } },
      { x: 512, emoji: "🧵", label: "Admire the mannequin's look", fn: () => {
          toast("🧵 The blue mannequin wears this season's Uptown look: denim, sunshine yellow, and trail-walking shoes. Iconic.");
          beep(659, 0.07, "triangle");
        } },
      { x: 700, emoji: "🛍️", label: "Shop the Collection", fn: openShop },
    ];
  }

  /* ----- inside: The Huether Hotel lobby ----- */
  function hotelInteriorSvg() {
    let panels = "";
    for (let x = 20; x < 760; x += 74) panels += `<rect x="${x}" y="376" width="58" height="78" rx="5" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="3"/>`;
    let check = "";
    for (let yy = 0; yy < 3; yy++) for (let x = 0; x < 13; x++) if ((x + yy) % 2) check += `<rect x="${x * 60}" y="${470 + yy * 57}" width="60" height="57" fill="#c9c2b8" opacity=".5"/>`;
    return `
    <rect width="780" height="470" fill="#8c3b4a"/>
    <rect y="360" width="780" height="110" fill="#6b2d3a"/>${panels}
    <rect y="470" width="780" height="170" fill="#e8e2d8"/>${check}
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.15)"/>
    <g><rect x="386" y="0" width="5" height="46" fill="#5d4433"/>
      <path d="M330 66 Q388 96 446 66" stroke="#c9a227" stroke-width="5" fill="none"/>
      <circle cx="388" cy="76" r="14" fill="#ffe9a0"/><circle cx="340" cy="70" r="8" fill="#ffe9a0"/><circle cx="436" cy="70" r="8" fill="#ffe9a0"/>
      <circle cx="388" cy="76" r="26" fill="#ffe9a0" opacity=".3"/></g>
    <rect x="140" y="160" width="86" height="310" rx="12" fill="#c0392b" stroke="#8e2a20" stroke-width="6"/>
    <rect x="152" y="188" width="62" height="120" rx="6" fill="#f5d9d4" stroke="#8e2a20" stroke-width="4"/>
    <rect x="152" y="322" width="62" height="90" rx="6" fill="#a53125" stroke="#8e2a20" stroke-width="4"/>
    <rect x="150" y="168" width="66" height="16" rx="4" fill="#fff"/><text x="183" y="180" text-anchor="middle" font-size="10" font-weight="bold" fill="#c0392b">PHONE</text>
    <text x="380" y="196" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="16" fill="#e8c66a">RECEPTION</text>
    <rect x="300" y="390" width="164" height="80" rx="8" fill="#7a5c48"/>
    <rect x="294" y="380" width="176" height="14" rx="7" fill="#5d4433"/>
    <ellipse cx="380" cy="374" rx="11" ry="6" fill="#ffd23e"/><circle cx="380" cy="367" r="3.5" fill="#ffd23e"/>
    <rect x="318" y="410" width="40" height="26" rx="3" fill="#fffdf5" opacity=".9"/><rect x="404" y="410" width="40" height="26" rx="3" fill="#fffdf5" opacity=".9"/>
    <rect x="520" y="176" width="88" height="294" rx="6" fill="#5d4433"/>
    <rect x="527" y="184" width="36" height="280" rx="4" fill="#c9a227"/><rect x="565" y="184" width="36" height="280" rx="4" fill="#d4af37"/>
    <path d="M545 184 v280 M583 184 v280" stroke="#a5811c" stroke-width="3"/>
    <circle cx="564" cy="160" r="7" fill="#ffd23e"/>
    <path d="M648 470 v-260 q0 -26 26 -26 h56 q26 0 26 26 v260 Z" fill="#3a2530"/>
    <path d="M660 470 v-248 q0 -16 16 -16 h52 q16 0 16 16 v248 Z" fill="#ffb45e" opacity=".5"/>
    <text x="702" y="166" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="12" fill="#e8c66a">THE HUETHER PUB</text>
    <path d="M258 470 h36 l-5 30 h-26 Z" fill="#7a5c48" transform="translate(0 -30)"/>
    <ellipse cx="276" cy="404" rx="12" ry="22" fill="#5fae54"/><ellipse cx="262" cy="412" rx="9" ry="16" fill="#6dbb60" transform="rotate(-26 262 412)"/><ellipse cx="290" cy="412" rx="9" ry="16" fill="#6dbb60" transform="rotate(26 290 412)"/>
    <rect x="60" y="120" width="54" height="44" rx="3" fill="#5d4433"/><rect x="65" y="125" width="44" height="34" rx="2" fill="#e8dcc8"/><text x="87" y="148" text-anchor="middle" font-size="16">🍁</text>
    <!-- grand details: concierge, key rack, rug, sconces, luggage cart, pub interior -->
    <ellipse cx="150" cy="580" rx="110" ry="20" fill="#6b2d3a" opacity=".55"/><ellipse cx="150" cy="580" rx="80" ry="13" fill="none" stroke="#e8c66a" stroke-width="3" opacity=".5"/>
    <g><circle cx="412" cy="336" r="13" fill="#f2c9a0"/><path d="M399 330 q13 -11 26 0 l-3 -9 q-10 -7 -20 0 Z" fill="#33303e"/><rect x="398" y="351" width="28" height="32" rx="8" fill="#33303e"/><rect x="404" y="357" width="16" height="20" rx="4" fill="#fffdf5"/><circle cx="412" cy="352" r="3" fill="#e8c66a"/></g>
    <rect x="318" y="226" width="124" height="76" rx="5" fill="#5d4433"/><text x="380" y="242" text-anchor="middle" font-size="10" font-weight="bold" fill="#e8c66a">KEYS</text>
    ${Array.from({ length: 12 }, (_, i) => `<rect x="${326 + (i % 6) * 20}" y="${250 + Math.floor(i / 6) * 24}" width="14" height="18" rx="2" fill="#c9a227" opacity=".9"/><circle cx="${333 + (i % 6) * 20}" cy="${256 + Math.floor(i / 6) * 24}" r="2" fill="#5d4433"/>`).join("")}
    ${[250, 640].map((sx) => `<path d="M${sx - 10} 210 q10 -18 20 0 q-4 10 -10 10 q-6 0 -10 -10 Z" fill="#ffe9a0"/><circle cx="${sx}" cy="212" r="20" fill="#ffe9a0" opacity=".22"/>`).join("")}
    <g><rect x="462" y="430" width="64" height="10" rx="4" fill="#7a5c48"/><path d="M466 430 L466 380 q0 -8 8 -8 M522 430 L522 380 q0 -8 -8 -8" stroke="#c9a227" stroke-width="5" fill="none"/><circle cx="472" cy="446" r="7" fill="#33303e"/><circle cx="516" cy="446" r="7" fill="#33303e"/><rect x="470" y="404" width="48" height="26" rx="4" fill="#a5713b"/><path d="M470 414 h48" stroke="#7a5c48" stroke-width="3"/><rect x="486" y="392" width="16" height="12" rx="3" fill="#7a5c48"/></g>
    <rect x="664" y="380" width="84" height="12" rx="4" fill="#5d4433"/>
    ${[676, 700, 724].map((bx) => `<rect x="${bx}" y="352" width="10" height="28" rx="3" fill="#3e6b4f"/><rect x="${bx + 2}" y="344" width="6" height="10" rx="2" fill="#3e6b4f"/>`).join("")}
    <circle cx="686" cy="480" r="12" fill="#7a5c48"/><circle cx="726" cy="480" r="12" fill="#7a5c48"/>
    <!-- round 65: heritage poster + flower console -->
    <rect x="460" y="160" width="52" height="70" rx="4" fill="#5d4433"/><rect x="466" y="166" width="40" height="58" rx="2" fill="#e8dcc8"/><text x="486" y="192" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="11" fill="#8e2a20">EST.</text><text x="486" y="208" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="13" fill="#8e2a20">1855</text><path d="M472 216 h28" stroke="#c9a227" stroke-width="2"/>
    <!-- round 82: the REAL brewery cavern — vaulted stone ceiling, semicircular arched entrance, uncovered 1961 -->
    <g>
      <path d="M46 360 V244 A44 44 0 0 1 134 244 V360 Z" fill="#8d8577" stroke="#6e675c" stroke-width="4"/>
      <path d="M56 360 V248 A34 34 0 0 1 124 248 V360 Z" fill="#2e2a26"/>
      <path d="M60 262 q30 -18 60 0 M62 282 q28 -14 56 0 M64 302 q26 -12 52 0 M66 322 q24 -10 48 0" stroke="#57504a" stroke-width="2.5" fill="none" opacity=".85"/>
      <path d="M50 244 A40 40 0 0 1 130 244" stroke="#a39a8a" stroke-width="3" fill="none" opacity=".7"/>
      <rect x="44" y="192" width="92" height="17" rx="3" fill="#5d4433" stroke="#c9a227" stroke-width="1.5"/>
      <text x="90" y="204" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="#e8c66a">BREWERY CAVERN · 1842</text>
      <text x="90" y="382" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#e8dcc8" opacity=".9">vaulted stone ceiling · uncovered 1961</text>
    </g>
    <rect x="52" y="428" width="84" height="8" rx="3" fill="#5d4433"/><rect x="58" y="436" width="7" height="34" fill="#5d4433"/><rect x="127" y="436" width="7" height="34" fill="#5d4433"/>
    <path d="M76 428 h36 l-5 -18 h-26 Z" fill="#c0392b" opacity="0"/><ellipse cx="94" cy="414" rx="17" ry="10" fill="#e5533d"/><circle cx="84" cy="410" r="5" fill="#ffd166"/><circle cx="96" cy="406" r="5" fill="#ef476f"/><circle cx="105" cy="411" r="5" fill="#fff"/><path d="M700 100 q10 -12 22 0" stroke="#c9a227" stroke-width="0" fill="none"/>
    <!-- round 103: the Café 1842 standing board, by the lobby -->
    <g>
      <path d="M234 560 L239 498 L255 498 L260 560 Z" fill="#5d4433"/>
      <rect x="237" y="502" width="20" height="40" rx="2" fill="#3e2f23" stroke="#c9a227" stroke-width="1.3"/>
      <text x="247" y="517" text-anchor="middle" font-size="9">☕</text>
      <text x="247" y="528" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.5" fill="#e8c66a">CAFÉ</text>
      <text x="247" y="536" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="6" fill="#e8c66a">1842</text>
      <text x="247" y="574" text-anchor="middle" font-family="Arial" font-size="5.5" fill="#6b2d3a">espresso &amp; pastries</text>
    </g>
    <!-- round 133: the real name-change lineage + the 1880s golden age, on the lobby walls -->
    <g>
      <rect x="152" y="30" width="176" height="104" rx="6" fill="#5d4433" stroke="#c9a227" stroke-width="2.5"/>
      <text x="240" y="48" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="#e8c66a">THE HUETHER THROUGH THE YEARS</text>
      <text x="240" y="62" text-anchor="middle" font-family="Arial" font-size="6" fill="#e8dcc8">1842 · REBSCHER'S BREWERY ON SNIDER LAND</text>
      <text x="240" y="74" text-anchor="middle" font-family="Arial" font-size="6" fill="#e8dcc8">1855 · FIRST HOTEL · 1870 MAIN BUILDING</text>
      <text x="240" y="86" text-anchor="middle" font-family="Arial" font-size="6" fill="#e8dcc8">1911 EWALD HOUSE · 1934 HOTEL KENT</text>
      <text x="240" y="98" text-anchor="middle" font-family="Arial" font-size="6" fill="#e8dcc8">1987 HUETHER AGAIN · HERITAGE 1988</text>
      <text x="240" y="122" text-anchor="middle" font-size="10">🏛️</text>
    </g>
    <g>
      <rect x="622" y="30" width="148" height="104" rx="6" fill="#5d4433" stroke="#c9a227" stroke-width="2.5"/>
      <text x="696" y="48" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="#e8c66a">THE GOLDEN AGE · 1880s</text>
      <text x="696" y="62" text-anchor="middle" font-family="Arial" font-size="6" fill="#e8dcc8">40 WELL-LIT ROOMS</text>
      <text x="696" y="74" text-anchor="middle" font-family="Arial" font-size="6" fill="#e8dcc8">SEVEN PARLOURS · $1 A NIGHT</text>
      <text x="696" y="86" text-anchor="middle" font-family="Arial" font-size="6" fill="#e8dcc8">MANSARD ROOF · IRON CRESTING</text>
      <text x="696" y="98" text-anchor="middle" font-family="Arial" font-size="6" fill="#e8dcc8">BALCONIES OVER KING &amp; PRINCESS</text>
      <text x="696" y="122" text-anchor="middle" font-size="10">🛏️</text>
    </g>`;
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
          toast("☎️ Ring-ring... “Hello? It's me — down in Uptown Waterloo, having the best day!”");
          beep(440, 0.1, "square", 0.03); beep(440, 0.1, "square", 0.03, 0.18);
        } },
      { x: 140, emoji: "📜", label: "Read the years plaque", fn: () => {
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
      { x: 380, emoji: "🛎️", label: "Ring the reception bell", fn: () => {
          if (GameAPI.state.night) {
            toast("🛎️ Ding-dong… The night clerk looks up from the crossword: “Quiet night at the Huether. Just the radio jazz and the elevator's hum. Take the long way to Room 1906.”");
          } else {
            toast("🛎️ Ding-dong! The night clerk looks up: “Welcome to the Huether! You're right where the locals are.”");
          }
          heartBurst(inside.px, IFEET - 150);
          beep(880, 0.09, "triangle"); beep(1174, 0.12, "triangle", 0.04, 0.1);
        } },
      { x: 564, emoji: "🛗", label: "Take the elevator up", fn: () => {
          toast("🛗 Ding! Upstairs: the pub, a record-listening lounge, and the best King Street view in Uptown.");
          beep(660, 0.1); beep(520, 0.14, "sine", 0.04, 0.12);
        } },
      { x: 700, emoji: "🍺", label: "Step into the Huether Pub", fn: openPub },
    ];
  }

  /* ----- inside: the Abraham Erb Grist Mill ----- */
  function millInteriorSvg() {
    let stones = "";
    for (let y = 20; y < 460; y += 56) for (let x = (y / 56 % 2) * 44 - 44; x < 780; x += 88)
      stones += `<rect x="${x}" y="${y}" width="84" height="52" rx="6" fill="none" stroke="rgba(0,0,0,.1)" stroke-width="3"/>`;
    let planks = "";
    for (let x = 0; x < 780; x += 90) planks += `<path d="M${x} 470 v170" stroke="#8a6a44" stroke-width="4" opacity=".7"/>`;
    return `
    <rect width="780" height="470" fill="#d8cfc0"/>${stones}
    <rect y="470" width="780" height="170" fill="#b08a5e"/>${planks}
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.14)"/>
    <rect x="330" y="60" width="120" height="90" rx="8" fill="#fff" stroke="#8a6a44" stroke-width="7"/>
    <rect x="342" y="72" width="96" height="66" fill="#cfe8f7"/>
    <polygon points="342,138 438,138 470,300 380,300" fill="#fff6d8" opacity=".35"/>
    <g transform="translate(170 300)"><g class="wheel">
      <circle r="118" fill="none" stroke="#8a5a44" stroke-width="16"/>
      <circle r="118" fill="none" stroke="#6b4230" stroke-width="4" opacity=".5"/>
      ${Array.from({ length: 8 }, (_, i) => `<rect x="-5" y="-118" width="10" height="236" rx="5" fill="#8a5a44" transform="rotate(${i * 22.5})"/>`).join("")}
      ${Array.from({ length: 16 }, (_, i) => `<rect x="-9" y="-130" width="18" height="16" rx="3" fill="#6b4230" transform="rotate(${i * 22.5})"/>`).join("")}
      <circle r="20" fill="#5d4433"/><circle r="8" fill="#8a5a44"/>
    </g></g>
    <rect x="380" y="470" width="180" height="18" rx="6" fill="#8a6a44"/>
    <ellipse cx="470" cy="452" rx="72" ry="26" fill="#9aa2b5" stroke="#6f7787" stroke-width="5"/>
    <ellipse cx="470" cy="432" rx="58" ry="22" fill="#b8bfc9" stroke="#8a92a2" stroke-width="4"/>
    <circle cx="470" cy="430" r="7" fill="#5d6474"/>
    <rect x="528" y="414" width="46" height="9" rx="4" fill="#7a5c48" transform="rotate(-14 528 414)"/>
    <path d="M596 470 q-8 -66 22 -74 q34 -6 36 30 q2 44 -58 44 Z" fill="#d9c49a" stroke="#b09a6a" stroke-width="4"/>
    <text x="622" y="440" text-anchor="middle" font-size="14">🌾</text>
    <g><ellipse cx="700" cy="404" rx="34" ry="10" fill="#a5713b"/><rect x="666" y="404" width="68" height="66" fill="#b5824a"/><ellipse cx="700" cy="470" rx="34" ry="10" fill="#a5713b"/><path d="M672 410 v60 M700 414 v62 M728 410 v60" stroke="#8a5a2e" stroke-width="3"/></g>
    <g><ellipse cx="636" cy="440" rx="26" ry="8" fill="#a5713b"/><rect x="610" y="440" width="52" height="50" fill="#b5824a"/><ellipse cx="636" cy="490" rx="26" ry="8" fill="#a5713b"/><path d="M616 446 v44 M636 448 v46 M656 446 v44" stroke="#8a5a2e" stroke-width="3"/></g>
    <path d="M40 470 q30 -40 80 -34 M60 470 q24 -28 60 -24" stroke="#d9c49a" stroke-width="8" fill="none" opacity=".8"/>
    <!-- mill details: creek + splash, chute, ladder, lanterns, extra sacks, tools -->
    <path d="M40 500 q130 -26 260 0 q60 12 120 4" stroke="#7fc8e8" stroke-width="16" fill="none" stroke-linecap="round" opacity=".9"/>
    <path d="M70 496 q40 -8 80 0 M200 500 q50 -8 90 2" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>
    <circle cx="150" cy="424" r="4" fill="#a8d8ea"/><circle cx="168" cy="438" r="3" fill="#a8d8ea"/><circle cx="196" cy="428" r="3.5" fill="#a8d8ea"/><circle cx="182" cy="414" r="2.5" fill="#a8d8ea"/>
    <path d="M40 300 L120 260 M40 340 L120 300" stroke="#6b4230" stroke-width="10" stroke-linecap="round"/>
    <rect x="386" y="150" width="14" height="150" rx="4" fill="#8a6a44" transform="rotate(18 393 150)"/>
    <path d="M352 150 L392 150 L382 176 L362 176 Z" fill="#a5713b"/>
    <g><rect x="742" y="200" width="6" height="270" fill="#8a6a44"/><rect x="762" y="200" width="6" height="270" fill="#8a6a44"/>${[230, 268, 306, 344, 382, 420].map((ly) => `<rect x="742" y="${ly}" width="26" height="6" fill="#8a6a44"/>`).join("")}</g>
    ${[300, 560].map((lx) => `<rect x="${lx}" y="140" width="4" height="26" fill="#5d4433"/><rect x="${lx - 8}" y="166" width="20" height="24" rx="4" fill="#ffd166" stroke="#8a6a44" stroke-width="3"/><circle cx="${lx + 2}" cy="178" r="16" fill="#ffe9a0" opacity=".25"/>`).join("")}
    <path d="M250 470 q-6 -50 18 -56 q26 -4 26 28 q0 28 -44 28 Z" fill="#d9c49a" stroke="#b09a6a" stroke-width="4"/>
    <path d="M282 470 q-4 -36 14 -40 q18 -2 18 20 q0 20 -32 20 Z" fill="#cbb27f" stroke="#b09a6a" stroke-width="3"/>
    <path d="M300 240 l0 60 M292 246 l16 0 M294 254 l12 0" stroke="#7a5c48" stroke-width="4" stroke-linecap="round"/>
    <circle cx="430" cy="400" r="3" fill="#fff" opacity=".5"/><circle cx="452" cy="388" r="2.5" fill="#fff" opacity=".45"/><circle cx="500" cy="396" r="3" fill="#fff" opacity=".4"/>
    <!-- round 131: the real history, on the walls -->
    <g>
      <rect x="44" y="44" width="240" height="96" rx="6" fill="#5d4433" stroke="#8a6a44" stroke-width="3"/>
      <text x="164" y="62" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#ffd166">THE REPLICA RAISED 1997 · CAROLINE ST N</text>
      <text x="164" y="78" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#f2ead6">1840s hand-hewn elm, cherry &amp; maple</text>
      <text x="164" y="90" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#f2ead6">field stones · basswood tables · donated ≈ $50,000</text>
      <text x="164" y="102" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#f2ead6">weddings · events · photo shoots · heritage tours</text>
      <text x="164" y="126" text-anchor="middle" font-size="11">🌾</text>
    </g>
    <g>
      <rect x="480" y="44" width="260" height="92" rx="6" fill="#5d4433" stroke="#8a6a44" stroke-width="3"/>
      <text x="610" y="62" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#ffd166">THE ORIGINAL MILL · 1816</text>
      <text x="610" y="76" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#f2ead6">King St, north of the Public Square</text>
      <text x="610" y="88" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#f2ead6">where Abe Erb brews today</text>
      <text x="610" y="100" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#f2ead6">18-ft wheel on Beaver Creek — now Laurel Creek</text>
      <text x="610" y="118" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#ffd166">Snider family · four generations · 1829–late 1920s</text>
    </g>
    <text x="170" y="444" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#5d4433">12-FT WATER WHEEL · THE ORIGINAL TURNED 18 FT</text>`;
  }

  function millHotspots() {
    return [
      ifDoor("Step back into Waterloo Park"),
      { x: 170, emoji: "🎡", label: "Admire the water wheel", fn: () => {
          toast("🎡 The replica's 12-foot water wheel turns slow and steady. The original mill's wheel was 18 feet — powered by Beaver Creek, now Laurel Creek, which still flows under Waterloo Public Square.");
          beep(196, 0.12, "sine"); beep(147, 0.16, "sine", 0.04, 0.14);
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
      { x: 700, emoji: "🛢️", label: "Peek in the flour barrels", fn: () => {
          toast("🛢️ Barrels of fresh flour for the Uptown bakers — Seven Shores always buys local! Four generations of Snider flour, if you please.");
          beep(520, 0.07);
        } },
    ];
  }

  /* ----- riding the ION light rail ----- */
  let railRide = false;

  function ionSceneryTile(ox) {
    return `<g transform="translate(${ox} 0)">
      <rect x="0" y="100" width="780" height="180" fill="#cfe8f7"/>
      <circle cx="140" cy="130" r="16" fill="#ffd166"/>
      <ellipse cx="420" cy="128" rx="30" ry="10" fill="#fff" opacity=".9"/>
      <ellipse cx="650" cy="146" rx="24" ry="8" fill="#fff" opacity=".8"/>
      <rect x="40" y="180" width="70" height="100" fill="#e8b4a0"/><rect x="52" y="192" width="14" height="14" fill="#fff" opacity=".8"/><rect x="78" y="192" width="14" height="14" fill="#fff" opacity=".8"/><rect x="52" y="216" width="14" height="14" fill="#fff" opacity=".8"/><rect x="78" y="216" width="14" height="14" fill="#fff" opacity=".8"/>
      <rect x="130" y="160" width="56" height="120" fill="#b8c8dd"/><rect x="140" y="172" width="10" height="10" fill="#fff" opacity=".7"/><rect x="160" y="172" width="10" height="10" fill="#fff" opacity=".7"/><rect x="140" y="196" width="10" height="10" fill="#fff" opacity=".7"/><rect x="160" y="196" width="10" height="10" fill="#fff" opacity=".7"/>
      <rect x="250" y="200" width="90" height="80" fill="#d9c49a"/><path d="M244 200 L295 172 L346 200 Z" fill="#8a5a44"/>
      <circle cx="410" cy="230" r="34" fill="#5fae54"/><rect x="404" y="240" width="12" height="40" fill="#8d5b4c"/>
      <rect x="470" y="176" width="64" height="104" fill="#a5715b"/><rect x="482" y="190" width="12" height="12" fill="#fff" opacity=".8"/><rect x="506" y="190" width="12" height="12" fill="#fff" opacity=".8"/>
      <circle cx="600" cy="236" r="30" fill="#6dbb60"/><rect x="595" y="244" width="10" height="36" fill="#8d5b4c"/>
      <rect x="660" y="190" width="80" height="90" fill="#e4eede"/><rect x="674" y="204" width="14" height="14" fill="#fff" opacity=".8"/><rect x="704" y="204" width="14" height="14" fill="#fff" opacity=".8"/>
      <rect x="0" y="280" width="780" height="30" fill="#8fd07c"/>
    </g>`;
  }

  function ionInteriorSvg() {
    const night = GameAPI.state.night;
    const sky = night ? "#2b3a67" : null;
    return `
    <rect width="780" height="640" fill="#eef1f8"/>
    <rect y="96" width="780" height="10" fill="#4361ee"/>
    <defs><clipPath id="ionwin">
      <rect x="56" y="130" width="196" height="160" rx="12"/>
      <rect x="292" y="130" width="196" height="160" rx="12"/>
      <rect x="528" y="130" width="196" height="160" rx="12"/>
    </clipPath></defs>
    <g clip-path="url(#ionwin)"><g class="ion-scenery">
      ${sky ? `<rect x="0" y="100" width="1560" height="210" fill="#2b3a67"/><circle cx="500" cy="140" r="12" fill="#fff8d6"/>` : ""}
      ${ionSceneryTile(0)}${ionSceneryTile(780)}
    </g></g>
    <rect x="56" y="130" width="196" height="160" rx="12" fill="none" stroke="#c3cadb" stroke-width="7"/>
    <rect x="292" y="130" width="196" height="160" rx="12" fill="none" stroke="#c3cadb" stroke-width="7"/>
    <rect x="528" y="130" width="196" height="160" rx="12" fill="none" stroke="#c3cadb" stroke-width="7"/>
    <text x="390" y="66" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="22" fill="#4361ee">🚊 ION LIGHT RAIL</text>
    <text x="390" y="88" text-anchor="middle" font-family="Arial" font-size="12" fill="#7d8aa8">WATERLOO PUBLIC SQUARE STATION · NORTHBOUND · OPENED 2019</text>
    <rect x="18" y="330" width="10" height="230" rx="5" fill="#9aa2b5"/><circle cx="23" cy="322" r="10" fill="#b8bfc9"/>
    <rect x="752" y="330" width="10" height="230" rx="5" fill="#9aa2b5"/><circle cx="757" cy="322" r="10" fill="#b8bfc9"/>
    <rect x="0" y="440" width="780" height="26" rx="10" fill="#4361ee"/>
    ${Array.from({ length: 8 }, (_, i) => `<rect x="${20 + i * 96}" y="466" width="72" height="46" rx="10" fill="#3a51d4"/>`).join("")}
    <rect y="512" width="780" height="128" fill="#dfe3ee"/>
    <path d="M0 512 h780" stroke="#c3cadb" stroke-width="4"/>
    <!-- ION details: route map, next-stop board, doors, strap handles, ceiling lights -->
    <rect x="56" y="112" width="668" height="5" rx="2" fill="#c3cadb"/>
    ${Array.from({ length: 9 }, (_, i) => `<circle cx="${86 + i * 76}" cy="114" r="${i === 4 ? 6 : 4}" fill="${i === 4 ? "#4361ee" : "#9aa2b5"}"/>`).join("")}
    <rect x="290" y="20" width="200" height="26" rx="6" fill="#1d2433"/><text x="390" y="38" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="13" fill="#ffb45e">NEXT STOP: EVERYWHERE</text>
    ${[8, 732].map((dx) => `<rect x="${dx}" y="120" width="40" height="392" rx="6" fill="#dfe3ee" stroke="#c3cadb" stroke-width="3"/><rect x="${dx + 8}" y="150" width="24" height="90" rx="8" fill="#bcd9ea"/><rect x="${dx + 4}" y="300" width="32" height="6" rx="3" fill="#9aa2b5"/><circle cx="${dx + 20}" cy="136" r="5" fill="#06d6a0"/>`).join("")}
    ${[40, 270, 390, 510, 740].map((sx) => `<rect x="${sx - 1.5}" y="116" width="3" height="34" fill="#9aa2b5"/><circle cx="${sx}" cy="160" r="10" fill="none" stroke="#9aa2b5" stroke-width="4"/>`).join("")}
    ${[180, 600].map((lx) => `<rect x="${lx - 60}" y="100" width="120" height="7" rx="3" fill="#fff" opacity=".9"/><rect x="${lx - 60}" y="107" width="120" height="4" rx="2" fill="#eef1f8"/>`).join("")}`;
  }

  function ionHotspots() {
    if (railRide) return [];
    return [ifDoor("Step off the ION")];
  }

  function openIonRide() {
    showModal(`<div class="result"><div class="big-emoji">🚊💙</div>
      <h2>Ride the ION</h2>
      <p class="mini-sub"><b>Waterloo Public Square station</b> opened in <b>2019</b>, in the rail corridor at King St at the north end of the Square. Uptown runs one-way: north on King (this platform, northbound only), south on Caroline — the southbound stop is <b>Willis Way station</b>, about <b>200 metres</b> away. The station's feature wall is <b>dark &amp; light blue glass tiles</b>, GRT buses <b>5, 7 &amp; 16</b> connect, and it's a short walk to the Shops at Waterloo Town Square, Perimeter Institute, the Balsillie School and the Public Library.</p>
      <p class="tiny">Holiday service (Dec 21 – Jan 3): on Christmas Day, ION route 301 runs every 30 minutes instead of every 10 — the last trains leave Conestoga at 7:10 p.m. and Fairway at 7:00 p.m. Plan the evening around that, and the ding-dong will still be friendly.</p>
      <button class="big-btn" id="ion-board">Board the ION 🎫</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="ion-badge">${GameAPI.state.done.ionBadge ? "🎫 Admire the conductor badge" : "🎫 Ask the conductor for a badge"}</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="ion-announce">📢 Hear the platform announcement</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Not today</button></div>`);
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
        <p class="mini-sub">The real Four All flavours, scooped fresh: pints, mini cups and cones — plus “Fill Your Box” if you can't choose just one.</p>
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
        <p class="tiny">75 King St. S, Unit 56 — entrance on Willis Way · (519) 888-8387 · fourall.ca · open year-round.</p></div>`);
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

  function openMural() {
    showModal(`<div class="result"><div class="big-emoji">🎨🍁</div>
      <h2>The Laurel Community Mural</h2>
      <p class="mini-sub">A hand-painted wall of colour at the east end of the trail — a big red poppy, a golden sun, green hills and a winding blue creek, all flowing into one giant maple leaf.</p>
      <p class="mini-sub">${GameAPI.state.winter
        ? "Local artists paint a new panel every season — right now it's the Winterloo edition: icy blues, frosty hills and a snow-dusted maple leaf."
        : GameAPI.state.rain
          ? "Local artists paint a new panel every season — the rain has the colours running together into a tie-dye, and the artists love it."
          : "Local artists paint a new panel every season. Right now it's screaming “hello” in every colour imaginable."}</p>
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
        heartBurst(4910, FEET - 90);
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
      <button class="big-btn" id="in-ch">🚪 Step into the council chamber</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="ch-agenda">🗳️ Peek at tonight's agenda</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="ch-ceno">🕊️ Hear the Cenotaph's story</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just admiring the doors</button></div>`);
    $("#in-ch").addEventListener("click", () => enterInterior("cityhall"));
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

  function cityhallSvg() {
    const chair = (cx, mayor) => `
      <rect x="${cx - (mayor ? 17 : 13)}" y="${mayor ? 352 : 362}" width="${mayor ? 34 : 26}" height="${mayor ? 58 : 48}" rx="7" fill="${mayor ? "#7a4b2a" : "#3d5a80"}" stroke="rgba(0,0,0,.2)" stroke-width="2"/>`;
    const councillor = (cx) => `
      <circle cx="${cx}" cy="384" r="9" fill="#f2c39b"/>
      <path d="M${cx - 12} 412 q0 -18 12 -18 q12 0 12 18 Z" fill="#415a77"/>`;
    return `
    <rect width="780" height="560" fill="#8a6a48"/>
    ${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 66} 0 V430" stroke="rgba(74,54,38,.35)" stroke-width="3"/>`).join("")}
    <rect y="424" width="780" height="10" fill="#5d4433"/>
    <rect y="434" width="780" height="126" fill="#6b4f33"/>
    <rect y="520" width="780" height="120" fill="#9c5a5a"/>
    <path d="M0 528 H780" stroke="#7d4444" stroke-width="4"/>
    <!-- door, window and the service-counter plaque -->
    <rect x="58" y="416" width="52" height="104" rx="5" fill="#4a3626" stroke="#3a2a1c" stroke-width="3"/>
    <circle cx="100" cy="470" r="3.5" fill="#ffd166"/>
    <rect x="96" y="180" width="110" height="110" rx="6" fill="#cfe8f7" stroke="#5d4433" stroke-width="5"/>
    <path d="M151 180 V290 M96 235 H206" stroke="#5d4433" stroke-width="3"/>
    ${ifWeatherBits(100, 184, 102, 102)}
    <rect x="96" y="312" width="126" height="64" rx="6" fill="#f4f1e8" stroke="#5d4433" stroke-width="3"/>
    <text x="159" y="330" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#37474f">SERVICE COUNTERS</text>
    <text x="159" y="345" text-anchor="middle" font-family="Arial" font-size="8" fill="#5a6273">MON–FRI · 8:30–4:30</text>
    <text x="159" y="360" text-anchor="middle" font-family="Arial" font-size="7" fill="#8a6a52">drop box: William St side</text>
    <!-- chamber sign + clock -->
    <rect x="268" y="196" width="244" height="40" rx="9" fill="#37474f" stroke="#c9a227" stroke-width="2"/>
    <text x="390" y="214" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="13" fill="#ffd166">WATERLOO CITY HALL</text>
    <text x="390" y="229" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#cfd8e3">COUNCIL CHAMBER · 100 REGINA ST S</text>
    <circle cx="390" cy="126" r="26" fill="#f6f2e6" stroke="#5d4433" stroke-width="4"/>
    <path d="M390 126 V108 M390 126 L402 132" stroke="#33424e" stroke-width="3" stroke-linecap="round"/>
    <!-- flags: Canada and Ontario flanking the dais -->
    <rect x="238" y="252" width="4" height="164" fill="#7d8a99"/>
    <rect x="242" y="256" width="46" height="28" fill="#fff"/>
    <rect x="242" y="256" width="12" height="28" fill="#d52b1e"/>
    <rect x="276" y="256" width="12" height="28" fill="#d52b1e"/>
    <text x="265" y="276" text-anchor="middle" font-size="12">🍁</text>
    <rect x="538" y="252" width="4" height="164" fill="#7d8a99"/>
    <rect x="542" y="256" width="46" height="28" fill="#fff"/>
    <rect x="542" y="256" width="46" height="11" fill="#d52b1e"/>
    <circle cx="565" cy="275" r="5" fill="#d52b1e" opacity=".85"/>
    <!-- dais: platform, chairs, crest, councillors, curved table -->
    <rect x="150" y="486" width="480" height="36" rx="6" fill="#7a5c48"/>
    <rect x="150" y="486" width="480" height="6" fill="#8a6a52"/>
    ${chair(230)}${chair(286)}${chair(342)}${chair(390, true)}${chair(438)}${chair(494)}${chair(550)}
    <circle cx="390" cy="368" r="10" fill="#c9a227"/><text x="390" y="373" text-anchor="middle" font-size="10">🍁</text>
    ${councillor(286)}${councillor(438)}${councillor(550)}
    <path d="M182 452 Q390 414 598 452 L598 470 Q390 432 182 470 Z" fill="#6b4f33" stroke="#4a3626" stroke-width="3"/>
    <rect x="378" y="424" width="24" height="8" rx="3" fill="#8a5a44"/>
    <rect x="386" y="430" width="8" height="12" rx="2" fill="#6b4f33"/>
    <!-- podium with the city crest -->
    <rect x="152" y="420" width="42" height="66" rx="5" fill="#5d4433" stroke="#4a3626" stroke-width="3"/>
    <path d="M152 420 L194 420 L188 408 L158 408 Z" fill="#6b4f33"/>
    <circle cx="173" cy="446" r="9" fill="#c9a227"/>
    <path d="M186 408 q10 -14 22 -16" stroke="#414a5c" stroke-width="3" fill="none"/>
    <circle cx="210" cy="390" r="4" fill="#414a5c"/>
    <!-- public gallery -->
    <rect x="612" y="336" width="156" height="8" rx="3" fill="#4a3626"/>
    ${[620, 658, 696, 734, 762].map((px) => `<rect x="${px}" y="336" width="5" height="56" fill="#4a3626"/>`).join("")}
    <rect x="622" y="356" width="136" height="10" rx="3" fill="#7a5c48"/>
    <rect x="622" y="376" width="136" height="10" rx="3" fill="#7a5c48"/>
    <rect x="612" y="392" width="156" height="12" rx="4" fill="#5d4433"/>
    <rect x="620" y="404" width="10" height="116" fill="#4a3626"/>
    <rect x="752" y="404" width="10" height="116" fill="#4a3626"/>
    <!-- round 132: the real City Hall facts, on the walls -->
    <g>
      <rect x="44" y="48" width="204" height="112" rx="6" fill="#37474f" stroke="#c9a227" stroke-width="2.5"/>
      <text x="146" y="68" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8.5" fill="#ffd166">COUNCIL CHAMBERS · 3RD FLOOR</text>
      <text x="146" y="84" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#cfd8e3">COUNCIL MEETS MOST MONDAYS</text>
      <text x="146" y="96" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#cfd8e3">MEETINGS OPEN TO EVERYONE</text>
      <text x="146" y="108" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#cfd8e3">GALLERY SEATING · FREE PARKING</text>
      <text x="146" y="120" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#cfd8e3">SERVICE COUNTERS ☎ 519-886-1550</text>
      <text x="146" y="140" text-anchor="middle" font-size="10">🏛️</text>
    </g>
    <g>
      <rect x="532" y="48" width="204" height="112" rx="6" fill="#37474f" stroke="#c9a227" stroke-width="2.5"/>
      <text x="634" y="68" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8.5" fill="#ffd166">THE BUILDING</text>
      <text x="634" y="84" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#cfd8e3">CITY HALL BUILT 1987</text>
      <text x="634" y="96" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#cfd8e3">GREEN ROOF SINCE 2005</text>
      <text x="634" y="108" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#cfd8e3">FIRST TOWN HALL · 1873 VICTORIAN</text>
      <text x="634" y="120" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#cfd8e3">WHERE MARSLAND CENTRE STANDS NOW</text>
      <text x="634" y="140" text-anchor="middle" font-size="10">🍁</text>
    </g>`;
  }

  function cityhallHotspots() {
    const st = GameAPI.state;
    const spot = (x, emoji, label, fn) => ({ x, emoji, label, fn });
    return [
      ifDoor("Step back onto Public Square"),
      spot(145, "📋", "Read the service-counter plaque", () => {
        toast("📋 The plaque: service counters open Monday to Friday, 8:30 to 4:30 — customer service ☎ 519-886-1550 — and the secure drop box on the William Street side never sleeps.");
        beep(500, 0.06);
      }),
      spot(190, "🎙️", "Speak from the podium", () => {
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
    updated: "2026-12-24",
    today: {
      date: "Thu, Dec 24",
      twin: { films: [
        { title: "Dune: Part Three", rating: "PG", runtime: "2h 30m", synopsis: "Paul Atreides joins forces with the Fremen, caught in the storm of the prophecy and the conspiracy that shattered his family.", note: "Action · Adventure — the Dune saga on the big screen", times: ["12:00 PM", "3:15 PM", "6:30 PM"] },
        { title: "The Debut", rating: "R", runtime: "1h 45m", synopsis: "A shy New Jersey housewife is cast in a community-theatre musical — and becomes a zealous method actor under a domineering director.", note: "Dir. Jesse Eisenberg · Julianne Moore, Paul Giamatti, Halle Bailey · 6× Golden Globe nominee", times: ["2:00 PM", "4:30 PM", "7:00 PM"] },
      ] },
      original: { films: [
        { title: "The Muppet Christmas Carol", rating: "G", runtime: "1h 26m", note: "The holiday classic at the Original Cinema, 6 Princess St W", times: ["7:00 PM"] },
      ] },
    },
    week: [
      { date: "Fri, Dec 25", films: ["The Debut — 12:10 PM, 2:35 PM, 5:00 PM, 7:30 PM", "Dune: Part Three — 12:20 PM, 3:30 PM, 6:45 PM"] },
      { date: "Sat, Dec 26", films: ["Dune: Part Three — 11:45 AM, 3:00 PM, 6:15 PM, 9:30 PM", "The Debut — 11:50 AM, 2:20 PM, 4:50 PM, 7:20 PM, 9:50 PM"] },
      { date: "Sun, Dec 27", films: ["Dune: Part Three — 11:45 AM, 3:00 PM, 6:15 PM, 9:30 PM", "The Debut — 11:50 AM, 2:20 PM, 4:50 PM, 7:20 PM, 9:50 PM"] },
    ],
  };
  let princessData = PRINCESS_FALLBACK;

  function loadShowtimes() {
    if (typeof fetch !== "function") return;
    fetch("showtimes.json?t=" + Date.now())
      .then((r) => (r && r.ok ? r.json() : null))
      .then((d) => {
        if (!d || !d.today || !d.today.twin || !Array.isArray(d.today.twin.films)) return;
        princessData = d;
        if (built) buildScene();
      })
      .catch(() => { /* offline: the embedded listings stay on the marquee */ });
  }

  /* round 88: the Princess Twin's street entrance — a bulb-lined vestibule that
     projects from the heritage block right under the big marquee, with a live
     lightbox over the doors showing tonight's first feature. Walk up on King St
     and press E to step straight into the lobby. */
  function princessEntrance() {
    let lightbox = "SEE YOU AT THE BOX OFFICE";
    try {
      const films = (princessData.today && princessData.today.twin && princessData.today.twin.films) || [];
      if (films.length && films[0].title) lightbox = films[0].title.toUpperCase();
    } catch (e) { /* default line stands */ }
    let bulbs = "";
    for (let i = 0; i < 6; i++) bulbs += `<circle class="marquee-bulb" cx="${545 + i * 12}" cy="413" r="1.6" fill="#ffe9a0" style="animation-delay:${(-(i * 0.24)).toFixed(2)}s"/>`;
    return `
    <g> <!-- Princess Twin street entrance — 46 King St N -->
      <rect x="543" y="404" width="70" height="156" fill="#4a1622" stroke="#2b1d3a" stroke-width="2"/>
      <rect x="543" y="404" width="8" height="156" fill="#7a1f2b"/>
      <rect x="605" y="404" width="8" height="156" fill="#7a1f2b"/>
      <!-- live lightbox over the doors: tonight's first feature -->
      <rect x="553" y="350" width="50" height="34" rx="4" fill="#2b1d3a" stroke="#ffd166" stroke-width="2"/>
      <text x="578" y="361" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5.5" fill="#ffd166">TONIGHT ON SCREEN</text>
      <text x="578" y="375" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#fff" textLength="44" lengthAdjust="spacingAndGlyphs">${lightbox}</text>
      <!-- bulb-lined canopy -->
      <rect x="536" y="388" width="84" height="22" rx="4" fill="#7a1f2b" stroke="#ffd166" stroke-width="2"/>
      <text x="578" y="397.5" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="7.5" fill="#ffd166">PRINCESS TWIN</text>
      <text x="578" y="406" text-anchor="middle" font-family="Arial" font-size="5" fill="#ffe9a0">46 KING ST N</text>
      ${bulbs}
      <!-- glass double doors -->
      <rect x="556" y="420" width="44" height="140" fill="#2b1d3a" stroke="#ffd166" stroke-width="2"/>
      <rect x="560" y="426" width="16" height="96" rx="2" fill="#31456e" opacity=".9"/>
      <rect x="580" y="426" width="16" height="96" rx="2" fill="#31456e" opacity=".9"/>
      <path d="M568 426 V522 M588 426 V522" stroke="#ffd166" stroke-width="1" opacity=".5"/>
      <rect x="573" y="474" width="3" height="22" rx="1.5" fill="#ffd166"/>
      <rect x="580" y="474" width="3" height="22" rx="1.5" fill="#ffd166"/>
      <text x="578" y="464" text-anchor="middle" font-size="9">🎬</text>
      <rect x="560" y="530" width="36" height="26" fill="#3a2430"/>
      <!-- red carpet + stanchions on the sidewalk -->
      <rect x="560" y="556" width="36" height="4" fill="#b0233a"/>
      <rect x="546" y="540" width="4" height="20" rx="2" fill="#c9a227"/><circle cx="548" cy="538" r="3.2" fill="#ffd166"/>
      <rect x="606" y="540" width="4" height="20" rx="2" fill="#c9a227"/><circle cx="608" cy="538" r="3.2" fill="#ffd166"/>
    </g>`;
  }

  /* the glowing king-street marquee over the Princess Twin's roofline */
  function princessMarquee() {
    let line = "SEE YOU AT THE BOX OFFICE";
    try {
      const films = princessData.today.twin.films || [];
      if (films.length) line = films.map((f) => (f.title || "").toUpperCase() + " " + (f.times || []).map((t) => t.replace(":00", "")).join("·")).join("  ★  ");
    } catch (e) { /* fallback line stands */ }
    let bulbs = "";
    for (let i = 0; i < 12; i++) {
      const bx = 548 + i * 14.5;
      bulbs += `<circle class="marquee-bulb" cx="${bx.toFixed(1)}" cy="188" r="1.8" fill="#ffe9a0" style="animation-delay:${(-(i * 0.25)).toFixed(2)}s"/>`;
      bulbs += `<circle class="marquee-bulb" cx="${bx.toFixed(1)}" cy="218" r="1.8" fill="#ffe9a0" style="animation-delay:${(-(i * 0.25 + 0.12)).toFixed(2)}s"/>`;
    }
    return `
    <g> <!-- Princess Twin marquee — 46 King St N -->
      <rect x="560" y="218" width="6" height="16" fill="#2b1d3a"/>
      <rect x="684" y="218" width="6" height="16" fill="#2b1d3a"/>
      <rect x="540" y="186" width="172" height="34" rx="7" fill="#2b1d3a" stroke="#ffd166" stroke-width="2.5"/>
      ${bulbs}
      <text x="626" y="198" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#ffd166">★ NOW PLAYING · TONIGHT ★</text>
      <text x="626" y="211" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#fff" textLength="160" lengthAdjust="spacingAndGlyphs">${line}</text>
      <g transform="translate(703 320) rotate(-90)">
        <rect x="-9" y="-62" width="18" height="124" rx="5" fill="#7a1f2b" stroke="#ffd166" stroke-width="2"/>
        <text x="0" y="-30" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="11" fill="#ffd166">P</text>
        <text x="0" y="-17" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="11" fill="#ffd166">R</text>
        <text x="0" y="-4" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="11" fill="#ffd166">I</text>
        <text x="0" y="9" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="11" fill="#ffd166">N</text>
        <text x="0" y="22" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="11" fill="#ffd166">C</text>
        <text x="0" y="35" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="11" fill="#ffd166">E</text>
        <text x="0" y="52" text-anchor="middle" font-size="10">🎬</text>
      </g>
    </g>`;
  }

  function openKioskGuide() {
    const st = GameAPI.state;
    const first = !st.done.kioskGuide;
    if (first) { st.done.kioskGuide = true; GameAPI.save(); addCoins(2); sfx.buy(); }
    showModal(`<div class="result"><div class="big-emoji">🧭🗺️</div>
      <h2>King St N Directory — Walking Guide</h2>
      <p class="mini-sub">The BIA kiosk on the sidewalk: Uptown Waterloo's north main street, one stroll at a time. Walk it south and you'll end up at the Huether (59), the Public Square (75) and the ION.</p>
      <p class="tiny">NORTH END (King St N): Second Cup Café 255 (Uptown's first, opened April 2, 2026) · Morty's Pub 272 (famous wings since 1981) · Plutus Greek 247 (scratch-made Greek food, same plaza by Central St) · Ethel's Lounge 114 · Roost 85 · Midnight Run 84 · <b>Huether Hotel 59</b> (est. 1855) & Café 1842 · Gold Crown Brewery 71 · Crown Bar & Social 56 (was The Drink Uptown) · Snow Day Bingsu 57 · Grillies 50 (open 24/7) · Hop House 49 · White Rabbit PH 47 · <b>Princess Twin 46</b> & Princess Café · Poppy's Bagel 35 · Old Firehall 35 · Old Post Office 35 (1913) · Kindred Spirit 34 · Carry-On Comics & Books 32 (since 1980) · Katsuya 23 · Champa 21 · Ajisen Ramen 15 · Tim Hortons 109 · Old Goat Books 8 William St E</p>
      <p class="tiny">CENTRE: Watami 14 · Lost Vessel 13 · Daldongnae 51 · Caesar Bar 90 · Pur & Simple 2 (corner of King & Erb) · Madras Social 8 Erb St W (South Indian kitchen &amp; bar, just off King, opened Sept 20, 2026)</p>
      <p class="tiny">KING ST S: Luster & Oak 2 (vintage & consignment) · Abe Erb 15 (named for Waterloo's founder) · Famoso 15 · Rosie's Burgers 15 Unit 5 (smash burgers, opened Jan 17, 2026) · Crystal Palace 16 · Café 22 22 · Empress of India 34 · Harmony Jewelry 42 · McCabe's Irish Pub 44 · Beertown Public House 75 · Piper Arms 75 · Nougat Bakery 75 · Lee &amp; Me Boutique 75 (entrance via Willis Way) · Fuwa Fuwa 80 · The Bingsu 92 · Words Worth Books 96 (since 1984) · Duke of Wellington 100 · Pilot Coffee 114 · <b>Starbucks 95</b> (Unit C111) & Channer's 95 (C105) · Cinnaholic 130 · Hanoi Viet 130 · Bauer Bakery 187</p>
      <p class="tiny">AROUND TOWN: Waterloo Public Square 75 King St S · ION → · Uptown Purrk Cat Café 41 Princess St E · Loloan Lobby Bar 14 Princess St W (Southeast Asian lobby bar, the Marsland building) · Seven Shores 10 Regina St N · The Long Haul Barber Co. 26 Regina St N (traditional cuts &amp; classic shaves, est. 2026) · Carnegie Library 40 Albert St (1905)</p>
      ${first ? '<p class="payout">+2 🪙 — a real Uptown local now has the map in their head.</p>' : ''}
      <button class="big-btn" id="pt-twin">🎬 What's on at the Princess Twin?</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="kiosk-now">❄️ Uptown Now — winter 2026</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Stroll it later.</button></div>`);
    $("#pt-twin").addEventListener("click", openPrincessTwin);
    $("#kiosk-now").addEventListener("click", uptownNow);
    $("#rok").addEventListener("click", closeModal);
  }

  /* round 122: what's actually on in Uptown right now — verified winter 2026 info */
  function uptownNow() {
    showModal(`<div class="result"><div class="big-emoji">❄️🕰️</div>
      <h2>Uptown Now — Winter 2026</h2>
      <p class="mini-sub"><b>New Year's Eve Celebration</b> — Thursday <b>December 31, 6–9 p.m.</b> at the Waterloo Public Square ice rink (75 King St S): free &amp; family-friendly — outdoor skating under the stars, <b>DJ King Kadeem</b>, a hot-chocolate &amp; topping station (the first 100 visitors get a complimentary hot drink) and a Fun Zone with giant inflatable games.</p>
      <p class="tiny"><b>NYE 2026 at Crown Bar &amp; Social</b> — the uptown countdown also moves to 56 King St N: Thursday <b>December 31</b>, doors <b>9 p.m.</b>, 19+ — <b>DJ Whiteout &amp; DJ T-Smoove</b> keeping the dance floor packed all night, tiered tickets (crownsocial.ca).</p>
      <p class="tiny"><b>Skate Night Date Night</b> — Wednesday evenings in January &amp; February 2027: the free rink, DJ King Kadeem with a new playlist theme each week, the <b>Hissing Goose Coffee Roasters</b> food truck (first 50 get a complimentary hot drink), and skate rentals at <b>McPhail's Cycle and Sport, 95 King St N</b>. <b>Winterloo 2027</b> — Saturday <b>January 23, 2027</b> uptown-wide: ice-carving demonstrations, snowy activities and family entertainment — then browse the King St S shops.</p>
      <p class="tiny"><b>GRT winter holiday service, Dec 21 – Jan 3:</b> modified tables across the region. Christmas Day: ION route 301 runs every 30 minutes instead of 10 — last trains depart Conestoga at <b>7:10 p.m.</b> and Fairway at <b>7:00 p.m.</b>; routes 7, 51, 201 &amp; 302 run every 30 minutes until 6 p.m., and many routes don't run at all. New Year's Eve: extended service on 7, 8, 12, 51, 53, 61, 201, 202, 204, 205, 206 and the 302 ION bus.</p>
      <p class="tiny"><b>Uptown's 2026 newcomers (as they are now):</b> Second Cup on King St N — the chain's first Uptown Waterloo location, opened April 2026, run by local franchisees Anil &amp; Minal Pablani · Madras Social, a South Indian kitchen &amp; bar (grand opening September 20, 2026) · Crown Bar &amp; Social at 56 King St N (the room that was The Drink) · TRIO (the King Street Trio's next evolution) · Loloan Lobby Bar, 14 Princess St W · Stacked Burger &amp; Chicken and Jersey Mike's on King St N · Fire Wheels BBQ · Plutus Greek, 247 King St N · The Long Haul Barber Co., Regina St N (est. 2026) · Lee &amp; Me Boutique, 75 King St S (enter from Willis Way) · Denise Boutique in the Bauer Lofts · Rosie's Burgers on King St S (opened January 17, 2026).</p>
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
    } catch (e) { html = "<p>Check the marquee for tonight's feature.</p>"; }
    return html;
  }

  function openPrincessTwin() {
    const st = GameAPI.state;
    showModal(`<div class="result"><div class="big-emoji">🎬🍿</div>
      <h2>Princess Twin Cinemas — 46 King St N</h2>
      <p class="mini-sub">Uptown's independent picture house: the <b>Original Princess</b> (6 Princess St W, est. 1985 — 177 seats above a historic brewery, behind the Huether Hotel) and the <b>Princess Twin</b> around the block (46 King St N, screening since January 2005 — stadium seating in a converted furniture store). Tonight at the Twin:</p>
      ${princessListingsHTML()}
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

  /* the lobby interior — listings board, posters, popcorn, velvet ropes */
  function princessTwinSvg() {
    let boardLines = "";
    try {
      const films = (princessData.today && princessData.today.twin && princessData.today.twin.films) || [];
      films.slice(0, 2).forEach((f, i) => {
        const y = 216 + i * 58;
        boardLines += `<text x="252" y="${y}" font-family="Arial" font-weight="bold" font-size="10" fill="#ffd166">${f.title}</text>`;
        boardLines += `<text x="252" y="${y + 15}" font-family="Arial" font-size="8.5" fill="#fff">🕐 ${(f.times || []).join("  ·  ")}</text>`;
        if (f.rating) boardLines += `<text x="452" y="${y}" text-anchor="end" font-family="Arial" font-weight="bold" font-size="9" fill="#ef8fa3">${f.rating}</text>`;
      });
    } catch (e) { boardLines = ""; }
    let bulbs = "";
    for (let i = 0; i < 9; i++) bulbs += `<circle class="marquee-bulb" cx="${246 + i * 26}" cy="150" r="2.2" fill="#ffe9a0" style="animation-delay:${(-(i * 0.2)).toFixed(2)}s"/>`;
    let carpet = "";
    for (let i = 0; i < 8; i++) carpet += `<path d="M${60 + i * 95} 560 L${110 + i * 95} 470" stroke="rgba(255,209,102,.14)" stroke-width="3"/>`;
    /* round 88: the poster cases turn nightly with the REAL listings — titles,
       ratings and showtimes are generated from princessData (live from
       showtimes.json, offline fallback embedded), never hardcoded. */
    let posterHTML = "";
    try {
      const films = (princessData.today && princessData.today.twin && princessData.today.twin.films) || [];
      const emo = (t) => (/dune|desert|sand|arrakeen/i.test(t) ? "🏜️" : /muppet|christmas|carol/i.test(t) ? "🎭" : /debut|musical|stage|theatre/i.test(t) ? "🎭" : "🎬");
      const f0 = films[0], f1 = films[1];
      posterHTML = `
      <rect x="486" y="160" width="120" height="170" rx="6" fill="#1e1520" stroke="#7a5c48" stroke-width="4"/>
      <rect x="496" y="172" width="100" height="120" rx="4" fill="url(#posterGrad)"/>
      <defs><linearGradient id="posterGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98a3e"/><stop offset="1" stop-color="#5a3a1e"/></linearGradient></defs>
      ${f0
        ? `<text x="546" y="224" text-anchor="middle" font-size="28">${emo(f0.title || "")}</text>
      <text x="546" y="252" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#fff" textLength="92" lengthAdjust="spacingAndGlyphs">${(f0.title || "TONIGHT").toUpperCase()}</text>
      <text x="546" y="268" text-anchor="middle" font-family="Arial" font-size="6" fill="#ffe9a0" textLength="92" lengthAdjust="spacingAndGlyphs">${(f0.times || []).slice(0, 3).join(" · ")}</text>
      ${f0.rating ? `<text x="546" y="282" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#ffd166">RATED ${f0.rating}</text>` : ""}`
        : `<text x="546" y="240" text-anchor="middle" font-size="28">🎬</text>`}
      <text x="546" y="308" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#ffd166">TONIGHT</text>
      <text x="546" y="322" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#f2d9c8">THE TWIN · 46 KING ST N</text>
      <rect x="620" y="180" width="90" height="130" rx="6" fill="#1e3d2f" stroke="#7a5c48" stroke-width="4"/>
      ${f1
        ? `<text x="665" y="228" text-anchor="middle" font-size="22">${emo(f1.title || "")}</text>
      <text x="665" y="258" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#ffd166" textLength="82" lengthAdjust="spacingAndGlyphs">${(f1.title || "").toUpperCase()}</text>
      <text x="665" y="274" text-anchor="middle" font-family="Arial" font-size="5.5" fill="#f2d9c8" textLength="82" lengthAdjust="spacingAndGlyphs">${(f1.times || []).slice(0, 2).join(" · ")}</text>`
        : `<text x="665" y="238" text-anchor="middle" font-size="20">🎟️</text>
      <text x="665" y="264" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#ffd166">SEE THE BOARD</text>`}
      <text x="665" y="322" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#ffd166">${f1 ? "ALSO TONIGHT" : "LISTINGS BOARD →"}</text>`;
    } catch (e) {
      posterHTML = `<rect x="486" y="160" width="120" height="170" rx="6" fill="#1e1520" stroke="#7a5c48" stroke-width="4"/><text x="546" y="250" text-anchor="middle" font-size="28">🎬</text><text x="546" y="300" text-anchor="middle" font-family="Arial" font-size="8" fill="#ffd166">TONIGHT</text>`;
    }
    return `
    <rect width="780" height="470" fill="#4a2230"/>
    <rect width="780" height="24" fill="#2b1d3a"/>
    <rect y="470" width="780" height="170" fill="#5a1f2d"/>
    ${carpet}
    <path d="M0 464 H780" stroke="#ffd166" stroke-width="3" opacity=".5"/>
    <text x="390" y="64" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="26" fill="#ffd166">🎬 PRINCESS TWIN</text>
    <text x="390" y="88" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="11" fill="#f2d9c8">46 KING ST N · THE TWIN SINCE JAN 2005 · ORIGINAL PRINCESS EST. 1985</text>
    <!-- ceiling string lights -->
    <path d="M20 108 Q390 138 760 108" stroke="#7a5c48" stroke-width="2" fill="none"/>
    ${Array.from({ length: 13 }, (_, i) => `<circle cx="${40 + i * 58}" cy="${112 + Math.sin((i / 12) * Math.PI) * 24}" r="3" fill="#ffe9a0" opacity=".9"/>`).join("")}
    <!-- door -->
    <rect x="48" y="330" width="56" height="230" rx="6" fill="#7a1f2b" stroke="#ffd166" stroke-width="3"/>
    <rect x="56" y="348" width="40" height="90" rx="4" fill="#2b1d3a"/>
    <circle cx="94" cy="452" r="3.5" fill="#ffd166"/>
    <!-- box office -->
    <g>
      <rect x="122" y="300" width="100" height="260" rx="8" fill="#7a5c48" stroke="#5d4433" stroke-width="3"/>
      <rect x="132" y="330" width="80" height="70" rx="6" fill="#cfe8f7" stroke="#5d4433" stroke-width="3"/>
      <circle cx="172" cy="368" r="11" fill="#f2c39b"/>
      <path d="M158 396 q0 -16 14 -16 q14 0 14 16 Z" fill="#2b3a67"/>
      <rect x="136" y="270" width="72" height="22" rx="6" fill="#2b1d3a" stroke="#ffd166" stroke-width="2"/>
      <text x="172" y="285" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#ffd166">BOX OFFICE</text>
      <rect x="140" y="420" width="64" height="30" rx="5" fill="#5d4433"/>
      <text x="172" y="439" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#f2d9c8">CASH · CARD</text>
    </g>
    <!-- listings board -->
    <g>
      <rect x="240" y="144" width="224" height="190" rx="10" fill="#2b1d3a" stroke="#ffd166" stroke-width="3"/>
      ${bulbs}
      <text x="352" y="176" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="13" fill="#ffd166">TONIGHT · TWIN CINEMA</text>
      <path d="M252 188 H452" stroke="#ffd166" stroke-width="1.5" opacity=".6"/>
      ${boardLines}
      <text x="352" y="322" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#c9a227">live from princesscinemas.com</text>
    </g>
    <!-- round 88: Theatre 1 doors under the board — peep at tonight's feature -->
    <g>
      <rect x="318" y="336" width="84" height="16" rx="3" fill="#2b1d3a" stroke="#ffd166" stroke-width="1.5"/>
      <text x="360" y="347.5" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#ffd166">THEATRE 1</text>
      <rect x="322" y="356" width="76" height="114" fill="#3a1420" stroke="#ffd166" stroke-width="2"/>
      <rect x="327" y="362" width="30" height="102" rx="3" fill="#5a1f2d" stroke="#c9a227" stroke-width="1.5"/>
      <rect x="363" y="362" width="30" height="102" rx="3" fill="#5a1f2d" stroke="#c9a227" stroke-width="1.5"/>
      <circle cx="354" cy="416" r="2.6" fill="#ffd166"/><circle cx="366" cy="416" r="2.6" fill="#ffd166"/>
      <text x="360" y="392" text-anchor="middle" font-size="11">🤫</text>
      <rect x="336" y="470" width="48" height="5" fill="#b0233a"/>
    </g>
    <!-- poster case — turns nightly with the real listings (round 88) -->
    ${posterHTML}
    <!-- round 82: the Odeon Gallery plaque — monthly exhibits by local artists -->
    <rect x="490" y="338" width="82" height="14" rx="3" fill="#2b1d3a" stroke="#7a5c48" stroke-width="1.5"/>
    <text x="531" y="348" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#ffd166">ODEON GALLERY</text>
    <!-- popcorn counter -->
    <g>
      <rect x="540" y="470" width="200" height="90" fill="#7a1f2b" stroke="#5d1f28" stroke-width="3"/>
      <rect x="534" y="462" width="212" height="12" rx="5" fill="#ffd166" opacity=".9"/>
      <rect x="560" y="360" width="90" height="100" rx="6" fill="#3a3a45"/>
      <rect x="568" y="370" width="74" height="60" rx="4" fill="#fff8e8" opacity=".92"/>
      ${Array.from({ length: 12 }, (_, i) => `<circle cx="${578 + (i % 4) * 18}" cy="${384 + Math.floor(i / 4) * 16}" r="6" fill="#ffe9a0"/>`).join("")}
      <rect x="576" y="344" width="58" height="14" rx="4" fill="#7a1f2b"/>
      <text x="605" y="354" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#ffd166">POPCORN</text>
      <rect x="668" y="420" width="56" height="42" rx="6" fill="#c9a227"/>
      <text x="696" y="438" text-anchor="middle" font-size="14">🧈</text>
      <text x="696" y="456" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#5d4433">BUTTER</text>
      <text x="640" y="530" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="12" fill="#ffd166">the machine has seen things</text>
    </g>
    <!-- velvet ropes -->
    ${[300, 380, 460].map((rx) => `<g><rect x="${rx}" y="500" width="6" height="60" rx="3" fill="#c9a227"/><circle cx="${rx + 3}" cy="498" r="5" fill="#ffd166"/></g>`).join("")}
    <path d="M303 508 Q340 522 383 508 M383 508 Q420 522 463 508" stroke="#b0233a" stroke-width="5" fill="none"/>`;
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
        toast(`🎟️ The usher peers through the glass: "${tonight}. Row F, centre — the good seats."`);
        beep(523, 0.06, "triangle");
      }),
      spot(300, "📋", "Read tonight's listings board", () => {
        toast(`🎬 Tonight at the Twin: ${tonight}. The bulbs blink twice — showtime's in an hour.`);
        beep(440, 0.06, "triangle"); beep(554, 0.08, "sine", 0.04, 0.07);
      }),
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
          <p class="tiny">🕐 Tonight at the Twin: ${times}${films[1] ? " · also " + films[1].title : ""} · stadium seating since January 2005 · the Twin screens first-run indies and blockbusters alike.</p>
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

  /* exterior: Tim Hortons storefront — 109 King St N, King St N east block */
  function timHortonsStore() {
    return `
    <g> <!-- Tim Hortons — 109 King St North -->
      <rect x="198" y="290" width="94" height="270" fill="#f7f3e8" stroke="rgba(0,0,0,.12)" stroke-width="2"/>
      <rect x="198" y="544" width="94" height="16" fill="#e0d9c6"/>
      <path d="M198 552 h94" stroke="rgba(0,0,0,.1)" stroke-width="1.5"/>
      <rect x="194" y="282" width="102" height="12" rx="3" fill="#DA291C"/>
      <rect x="193" y="279" width="104" height="4" rx="2" fill="#fff"/>
      <!-- round 90: the real brand header — red band, white roundel with the
           steaming cup, and the wordmark beside it, like the King St sign -->
      <rect x="200" y="296" width="90" height="36" rx="5" fill="#DA291C"/>
      <rect x="202.5" y="298.5" width="85" height="31" rx="4" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.2"/>
      <circle cx="214" cy="314" r="9.5" fill="#fff"/>
      <path d="M209 310 h10 l-1.5 9 h-7 Z" fill="#DA291C"/>
      <path d="M219 312 q4.5 0.5 4.5 3.5 q0 3 -4.5 3.5" stroke="#DA291C" stroke-width="1.6" fill="none"/>
      <path d="M211.5 307.5 q1 -1.5 0 -3 M215.5 307.5 q1 -1.5 0 -3" stroke="#DA291C" stroke-width="1.2" fill="none"/>
      <rect x="207.5" y="319.5" width="13" height="1.8" rx="0.9" fill="#DA291C"/>
      <text x="256" y="318" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10.5" fill="#fff">TIM HORTONS</text>
      <rect x="204" y="336" width="82" height="12" rx="3" fill="#fff" stroke="#DA291C" stroke-width="1.5"/>
      <text x="245" y="345" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5.5" fill="#DA291C">109 KING ST N · DRIVE THRU</text>
      <rect x="204" y="356" width="30" height="86" rx="3" fill="#cfe8f7" stroke="#DA291C" stroke-width="2"/>
      <path d="M219 356 V442 M204 385 H234" stroke="#DA291C" stroke-width="1.4"/>
      <path d="M208 430 L226 366" stroke="#fff" stroke-width="3" opacity=".3" stroke-linecap="round"/>
      <rect x="256" y="356" width="30" height="86" rx="3" fill="#cfe8f7" stroke="#DA291C" stroke-width="2"/>
      <path d="M271 356 V442 M256 385 H286" stroke="#DA291C" stroke-width="1.4"/>
      <path d="M260 430 L278 366" stroke="#fff" stroke-width="3" opacity=".3" stroke-linecap="round"/>
      <rect x="201" y="442" width="36" height="4" rx="1.5" fill="#fff" stroke="rgba(0,0,0,.12)"/>
      <rect x="253" y="442" width="36" height="4" rx="1.5" fill="#fff" stroke="rgba(0,0,0,.12)"/>
      <text x="219" y="434" text-anchor="middle" font-size="13">🍩</text>
      <text x="271" y="434" text-anchor="middle" font-size="13">☕</text>
      <rect x="232" y="452" width="26" height="108" rx="3" fill="#DA291C"/>
      <rect x="237" y="460" width="16" height="52" rx="2" fill="#cfe8f7"/>
      <path d="M245 460 V512" stroke="#DA291C" stroke-width="1.2"/>
      <rect x="239" y="463" width="12" height="6" rx="1.5" fill="#fff"/>
      <text x="245" y="467.8" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4" fill="#DA291C">OPEN</text>
      <rect x="236" y="496" width="18" height="3" rx="1.5" fill="#fff" opacity=".85"/>
      <circle cx="253" cy="516" r="2" fill="#ffd166"/>
      <text x="219" y="466" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#DA291C">FREE WI-FI</text>
      <text x="271" y="466" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#DA291C">MOBILE ORDER</text>
      <text x="214" y="555" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.5" fill="#8a6a52">5 AM – 11 PM</text>
      <text x="276" y="555" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.5" fill="#8a6a52">EVERY DAY</text>
    </g>`;
  }

  /* exterior: Starbucks storefront — 95 King St S, corner of King & Willis Way */
  function starbucksStore() {
    return `
    <g> <!-- Starbucks — 95 King St S · Unit C111, King & Willis Way.
         Round 115: the real shop is a unit in the Town Square strip, not a free-standing
         building — drawn as its sidewalk order kiosk on the King St S row, across from
         Words Worth (96), where the 95/96 block truly sits. -->
      <rect x="1291" y="470" width="50" height="90" rx="6" fill="#f2efe4" stroke="rgba(0,0,0,.12)" stroke-width="2"/>
      <rect x="1287" y="456" width="58" height="15" rx="4" fill="#00704A"/>
      <rect x="1286" y="453" width="60" height="4" rx="2" fill="#fff"/>
      <circle cx="1299" cy="463.5" r="5" fill="#fff"/>
      <circle cx="1299" cy="463.5" r="3.2" fill="#00704A"/>
      <circle cx="1299" cy="463.5" r="1.6" fill="#fff"/>
      <text x="1321" y="467" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="7.5" fill="#fff">STARBUCKS</text>
      <rect x="1295" y="477" width="42" height="9" rx="2.5" fill="#fff" stroke="#00704A" stroke-width="1.2"/>
      <text x="1316" y="483.8" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.6" fill="#00704A">95 KING ST S · UNIT C111</text>
      <rect x="1297" y="491" width="38" height="40" rx="3" fill="#cfe8f7" stroke="#00704A" stroke-width="1.6"/>
      <path d="M1316 491 V531 M1297 511 H1335" stroke="#00704A" stroke-width="1.2"/>
      <path d="M1301 527 L1311 495" stroke="#fff" stroke-width="2" opacity=".3" stroke-linecap="round"/>
      <text x="1316" y="503" text-anchor="middle" font-size="9">🥐</text>
      <rect x="1303" y="535" width="26" height="10" rx="2" fill="#00704A"/>
      <text x="1316" y="542.5" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.5" fill="#fff">OPEN</text>
      <text x="1316" y="553" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.5" fill="#00704A">MOBILE ORDER · WI-FI</text>
      <rect x="1293" y="556" width="46" height="4" rx="2" fill="#ddd6c2"/>
      <text x="1316" y="450" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.5" fill="#00704A">KING &amp; WILLIS WAY</text>
    </g>`;
  }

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

  function timhortonsSvg() {
    const st = GameAPI.state;
    return `
    <rect width="780" height="440" fill="#fdf6ec"/>
    <rect width="780" height="26" fill="#DA291C"/>
    <rect y="440" width="780" height="120" fill="#e8e0d0"/>
    <path d="M0 470 H780 M0 505 H780 M0 540 H780" stroke="rgba(90,80,60,.14)" stroke-width="2"/>
    <path d="M120 440 L100 560 M300 440 L290 560 M480 440 L470 560 M660 440 L650 560" stroke="rgba(90,80,60,.10)" stroke-width="2"/>
    <!-- door -->
    <rect x="48" y="150" width="56" height="410" rx="6" fill="#DA291C"/>
    <rect x="56" y="170" width="40" height="180" rx="4" fill="#cfe8f7"/>
    <circle cx="94" cy="400" r="4" fill="#ffd166"/>
    <text x="76" y="130" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#DA291C">KING ST N</text>
    <!-- window with the street outside -->
    <rect x="116" y="150" width="134" height="170" rx="8" fill="#cfe8f7" stroke="#DA291C" stroke-width="5"/>
    <path d="M183 150 V320 M116 235 H250" stroke="#DA291C" stroke-width="3"/>
    ${ifWeatherBits(120, 154, 126, 162)}
    <text x="183" y="342" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#8a6a52">KING ST N · 5 AM – 11 PM</text>
    <!-- little table + chairs by the window -->
    <g>
      <ellipse cx="170" cy="470" rx="44" ry="10" fill="#fff" stroke="#d9c4a4" stroke-width="3"/>
      <rect x="167" y="474" width="6" height="56" fill="#7a5c48"/>
      <rect x="116" y="440" width="22" height="52" rx="5" fill="#DA291C"/>
      <rect x="202" y="440" width="22" height="52" rx="5" fill="#DA291C"/>
      <text x="170" y="466" text-anchor="middle" font-size="12">☕</text>
    </g>
    <!-- soup pot -->
    <g>
      <rect x="270" y="470" width="58" height="60" rx="6" fill="#8a6a48"/>
      <ellipse cx="299" cy="470" rx="32" ry="9" fill="#5d4433"/>
      <ellipse cx="299" cy="468" rx="24" ry="6" fill="#e8a13c"/>
      <path d="M292 452 q-3 -8 2 -14 M304 452 q3 -8 -2 -14" stroke="#c9c2b2" stroke-width="2.5" fill="none"/>
      <text x="299" y="506" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#fff">SOUP</text>
    </g>
    <!-- breakfast cart -->
    <g>
      <rect x="345" y="452" width="110" height="78" rx="8" fill="#DA291C"/>
      <rect x="341" y="444" width="118" height="12" rx="5" fill="#fff" stroke="#DA291C" stroke-width="2"/>
      <text x="400" y="486" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#fff">BREAKFAST WRAPS</text>
      <text x="400" y="502" text-anchor="middle" font-family="Arial" font-size="7" fill="#ffd8d3">FRESHLY CRACKED CANADIAN EGGS 'TIL 4PM</text>
      <text x="400" y="470" text-anchor="middle" font-size="14">🌯</text>
    </g>
    <!-- Iced Capp swirl machine -->
    <g>
      <rect x="468" y="330" width="64" height="110" rx="8" fill="#3a3a45"/>
      <rect x="476" y="340" width="48" height="44" rx="5" fill="#cfe8f7"/>
      <path d="M484 376 q8 -14 16 0 q8 -14 16 0" stroke="#8a5a44" stroke-width="4" fill="none"/>
      <rect x="488" y="392" width="24" height="30" rx="4" fill="#fff"/>
      <text x="500" y="432" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#DA291C">ICED CAPP</text>
    </g>
    <!-- wall badge -->
    <g>
      <ellipse cx="620" cy="96" rx="120" ry="34" fill="#DA291C"/>
      <text x="620" y="92" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="bold" font-size="20" fill="#fff">Tim Hortons</text>
      <text x="620" y="112" text-anchor="middle" font-family="Arial" font-size="8" fill="#ffd8d3">109 KING ST N · UPTOWN WATERLOO</text>
    </g>
    <!-- menu board -->
    <g>
      <rect x="440" y="140" width="310" height="150" rx="8" fill="#2b2118" stroke="#c9a227" stroke-width="3"/>
      <text x="595" y="164" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="14" fill="#ffd166">MENU</text>
      <text x="456" y="186" font-family="Arial" font-size="9.5" fill="#fff">Brewed Coffee · 100% Arabica, fresh every 20 min</text>
      <text x="738" y="186" text-anchor="end" font-family="Arial" font-weight="bold" font-size="9.5" fill="#ffd166">$1.83</text>
      <text x="456" y="206" font-family="Arial" font-size="9.5" fill="#fff">Original Iced Capp</text>
      <text x="738" y="206" text-anchor="end" font-family="Arial" font-weight="bold" font-size="9.5" fill="#ffd166">$3.99</text>
      <text x="456" y="226" font-family="Arial" font-size="9.5" fill="#fff">Farmer's Breakfast Wrap w/ Sausage</text>
      <text x="738" y="226" text-anchor="end" font-family="Arial" font-weight="bold" font-size="9.5" fill="#ffd166">from $4.29</text>
      <text x="456" y="246" font-family="Arial" font-size="9.5" fill="#fff">Dozen Donuts · 10 Assorted Timbits</text>
      <text x="738" y="246" text-anchor="end" font-family="Arial" font-weight="bold" font-size="9.5" fill="#ffd166">$14.49</text>
      <text x="456" y="266" font-family="Arial" font-size="9.5" fill="#fff">Chicken Noodle · Cream of Broccoli · Chili</text>
      <text x="738" y="266" text-anchor="end" font-family="Arial" font-weight="bold" font-size="9.5" fill="#ffd166">+ wedges</text>
      <text x="456" y="283" font-family="Arial" font-size="8" fill="#c9b896">Hash browns · Quenchers · hot chocolate · tea</text>
    </g>
    <!-- counter with donut case, register, timbits box -->
    <g>
      <rect x="530" y="430" width="250" height="130" fill="#DA291C"/>
      <rect x="524" y="422" width="256" height="12" rx="5" fill="#fdf6ec" stroke="#d9c4a4" stroke-width="2"/>
      <rect x="552" y="376" width="120" height="46" rx="6" fill="#fff" stroke="#d9c4a4" stroke-width="2.5"/>
      <circle cx="576" cy="399" r="9" fill="#e8a13c"/><circle cx="576" cy="399" r="3.5" fill="#fff"/>
      <circle cx="602" cy="399" r="9" fill="#7a4b2a"/><circle cx="602" cy="399" r="3.5" fill="#fff"/>
      <circle cx="628" cy="399" r="9" fill="#ef8fa3"/><circle cx="628" cy="399" r="3.5" fill="#fff"/>
      <circle cx="654" cy="399" r="9" fill="#fffdf5" stroke="#d9c4a4" stroke-width="2"/><circle cx="654" cy="399" r="3.5" fill="#fff"/>
      <rect x="696" y="384" width="56" height="38" rx="5" fill="#3a3a45"/>
      <rect x="702" y="390" width="44" height="16" rx="3" fill="#cfe8f7"/>
      <text x="724" y="374" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#5a4636">TIMBITS</text>
      <rect x="712" y="352" width="24" height="20" rx="3" fill="#ffd166" stroke="#c9a227" stroke-width="2"/>
      <!-- barista -->
      <circle cx="630" cy="452" r="13" fill="#f2c39b"/>
      <path d="M613 486 q0 -22 17 -22 q17 0 17 22 Z" fill="#DA291C"/>
      <path d="M618 444 q12 -10 24 0 l-2 -8 q-10 -7 -20 0 Z" fill="#DA291C"/>
      <text x="630" y="502" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#ffd8d3">“Welcome to Tim's!”</text>
    </g>`;
  }

  function timhortonsHotspots() {
    const st = GameAPI.state;
    const spot = (x, emoji, label, fn) => ({ x, emoji, label, fn });
    return [
      ifDoor("Step back onto King St"),
      spot(300, "🍲", "Smell the soup of the day", () => {
        toast("🍲 Cream of Broccoli today, with Canadian potato wedges on the side. The steam fogs the sneeze-guard a little.");
        beep(392, 0.06); beep(330, 0.08, "sine", 0.04, 0.07);
      }),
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

  function starbucksSvg() {
    return `
    <rect width="780" height="440" fill="#f4f1e6"/>
    <rect width="780" height="26" fill="#00704A"/>
    <rect y="440" width="780" height="120" fill="#c9a87c"/>
    <path d="M0 472 H780 M0 506 H780 M0 540 H780" stroke="rgba(90,60,30,.18)" stroke-width="2"/>
    <path d="M130 440 V560 M330 440 V560 M530 440 V560 M730 440 V560" stroke="rgba(90,60,30,.12)" stroke-width="2"/>
    <!-- door -->
    <rect x="48" y="150" width="56" height="410" rx="6" fill="#00704A"/>
    <rect x="56" y="170" width="40" height="180" rx="4" fill="#cfe8f7"/>
    <circle cx="94" cy="400" r="4" fill="#ffd166"/>
    <text x="76" y="130" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#00704A">KING &amp; WILLIS</text>
    <!-- window with booth bench below -->
    <rect x="116" y="150" width="134" height="170" rx="8" fill="#cfe8f7" stroke="#00704A" stroke-width="5"/>
    <path d="M183 150 V320 M116 235 H250" stroke="#00704A" stroke-width="3"/>
    ${ifWeatherBits(120, 154, 126, 162)}
    <g>
      <rect x="112" y="392" width="142" height="34" rx="6" fill="#7a4b2a"/>
      <rect x="112" y="360" width="142" height="12" rx="5" fill="#8a5a44"/>
      <rect x="118" y="426" width="10" height="40" fill="#5d3a28"/>
      <rect x="238" y="426" width="10" height="40" fill="#5d3a28"/>
      <text x="183" y="348" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#8a6a52">PEOPLE-WATCHING BOOTH</text>
    </g>
    <!-- siren logo on the wall -->
    <g>
      <circle cx="330" cy="110" r="34" fill="#00704A"/>
      <circle cx="330" cy="110" r="26" fill="#fff"/>
      <circle cx="330" cy="110" r="19" fill="#00704A"/>
      <circle cx="330" cy="110" r="12" fill="#fff"/>
      <circle cx="330" cy="110" r="6" fill="#00704A"/>
      <text x="330" y="164" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="13" fill="#00704A">STARBUCKS</text>
      <text x="330" y="180" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#8a6a52">95 KING ST S · KING &amp; WILLIS WAY</text>
    </g>
    <!-- rewards poster -->
    <g>
      <rect x="270" y="230" width="120" height="70" rx="6" fill="#fffdf5" stroke="#00704A" stroke-width="3"/>
      <text x="330" y="252" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" fill="#00704A">⭐ REDEEM REWARDS</text>
      <text x="330" y="268" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#5a6273">Stars for every sip.</text>
      <text x="330" y="282" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#5a6273">Freebrew on us someday.</text>
    </g>
    <!-- menu board -->
    <g>
      <rect x="400" y="100" width="350" height="150" rx="8" fill="#1e3d2f" stroke="#c9a227" stroke-width="3"/>
      <text x="575" y="124" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="14" fill="#ffd166">DRINKS &amp; BITES</text>
      <text x="416" y="148" font-family="Arial" font-size="9.5" fill="#fff">Caffè Latte · Flat White · Cappuccino</text>
      <text x="416" y="168" font-family="Arial" font-size="9.5" fill="#fff">Brewed Coffee · Caffè Americano</text>
      <text x="416" y="188" font-family="Arial" font-size="9.5" fill="#fff">Nitro Cold Brew · Cold Brew · Iced Coffee</text>
      <text x="416" y="208" font-family="Arial" font-size="9.5" fill="#fff">Oven-warmed food · croissants · muffins</text>
      <text x="416" y="230" font-family="Arial" font-size="8" fill="#c9dcc9">Redeem Rewards · Mobile Order &amp; Pay · Wi-Fi</text>
    </g>
    <!-- Nitro tap tower -->
    <g>
      <rect x="330" y="330" width="44" height="100" rx="6" fill="#3a3a45"/>
      <rect x="344" y="342" width="16" height="26" rx="4" fill="#00704A"/>
      <path d="M352 368 V382" stroke="#c9a227" stroke-width="3"/>
      <rect x="342" y="382" width="20" height="30" rx="3" fill="#4a332c"/>
      <rect x="342" y="382" width="20" height="8" rx="3" fill="#f5e9d5"/>
      <text x="352" y="424" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#ffd166">NITRO</text>
    </g>
    <!-- pastry case -->
    <g>
      <rect x="420" y="352" width="110" height="50" rx="6" fill="#fff" stroke="#d9c4a4" stroke-width="2.5"/>
      <text x="446" y="386" text-anchor="middle" font-size="16">🥐</text>
      <text x="476" y="386" text-anchor="middle" font-size="16">🧁</text>
      <text x="506" y="386" text-anchor="middle" font-size="16">🍪</text>
      <text x="475" y="344" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#00704A">BAKERY CASE</text>
    </g>
    <!-- mobile order shelf -->
    <g>
      <rect x="690" y="300" width="80" height="120" rx="6" fill="#00704A"/>
      ${[0, 1, 2].map((r) => `<rect x="698" y="${312 + r * 34}" width="64" height="24" rx="4" fill="#fffdf5"/><text x="730" y="${328 + r * 34}" text-anchor="middle" font-family="Arial" font-size="7" fill="#00704A">${["📱 ORDER AHEAD", "⏰ MOP ASAP", "🗓️ SCHEDULED"][r]}</text>`).join("")}
    </g>
    <!-- green counter with wood top, espresso machine -->
    <g>
      <rect x="560" y="430" width="220" height="130" fill="#00704A"/>
      <rect x="554" y="422" width="226" height="12" rx="5" fill="#8a5a44" stroke="#5d3a28" stroke-width="2"/>
      <rect x="600" y="340" width="90" height="82" rx="7" fill="#3a3a45"/>
      <rect x="610" y="350" width="70" height="24" rx="4" fill="#cfe8f7"/>
      <circle cx="622" cy="392" r="5" fill="#c9a227"/><circle cx="640" cy="392" r="5" fill="#c9a227"/>
      <path d="M622 397 V406 M640 397 V406" stroke="#8a8a95" stroke-width="3"/>
      <text x="645" y="334" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#00704A">ESPRESSO BAR</text>
      <!-- barista -->
      <circle cx="720" cy="452" r="13" fill="#f2c39b"/>
      <path d="M703 486 q0 -22 17 -22 q17 0 17 22 Z" fill="#1e3d2f"/>
      <path d="M708 444 q12 -10 24 0 l-2 -8 q-10 -7 -20 0 Z" fill="#00704A"/>
      <text x="720" y="502" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#c9dcc9">“Flat white, extra hot!”</text>
    </g>`;
  }

  function starbucksHotspots() {
    const st = GameAPI.state;
    const spot = (x, emoji, label, fn) => ({ x, emoji, label, fn });
    return [
      ifDoor("Step back onto Public Square"),
      spot(183, "🪑", "Take the window booth", () => {
        toast("🪑 The booth by the window: perfect for people-watching King & Willis Way — the Waterloo Bell rings softly across the square.");
        beep(392, 0.06); beep(494, 0.08, "sine", 0.04, 0.07);
      }),
      spot(352, "🍺", "Watch the Nitro Cold Brew pour", () => {
        toast("🍺 Nitro on tap — cascading, creamy, zero dairy needed. The foam settles into that famous cascading wave.");
        heartBurst(inside.px, IFEET - 120); beep(523, 0.06, "triangle"); beep(659, 0.08, "sine", 0.04, 0.07);
      }),
      spot(475, "🥐", "Pick something from the bakery case", () => {
        toast("🥐 Croissant, muffin or cookie — oven-warmed if you ask nicely. The barista slides the case tray toward you.");
        heartBurst(inside.px, IFEET - 120); beep(440, 0.06, "triangle");
      }),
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

  const INTERIORS = {
    home: { svg: homeInteriorSvg, hotspots: homeHotspots },
    seven: { svg: sevenInteriorSvg, hotspots: sevenHotspots },
    shop: { svg: shopInteriorSvg, hotspots: shopHotspots },
    hotel: { svg: hotelInteriorSvg, hotspots: hotelHotspots },
    mill: { svg: millInteriorSvg, hotspots: millHotspots },
    ion: { svg: ionInteriorSvg, hotspots: ionHotspots },
    backyard: { svg: backyardSvg, hotspots: backyardHotspots },
    books: { svg: bookstoreSvg, hotspots: bookstoreHotspots },
    watami: { svg: watamiInteriorSvg, hotspots: watamiHotspots },
    daldongnae: { svg: daldongnaeInteriorSvg, hotspots: daldongnaeHotspots },
    fourall: { svg: fourallInteriorSvg, hotspots: fourallHotspots },
    cityhall: { svg: cityhallSvg, hotspots: cityhallHotspots },
    timhortons: { svg: timhortonsSvg, hotspots: timhortonsHotspots },
    starbucks: { svg: starbucksSvg, hotspots: starbucksHotspots },
    princessTwin: { svg: princessTwinSvg, hotspots: princessTwinHotspots },
    library: { svg: librarySvg, hotspots: libraryHotspots },
    ethels: { svg: ethelsSvg, hotspots: ethelsHotspots },
    macgregor: { svg: macGregorSvg, hotspots: macGregorHotspots },
    logschool: { svg: logSchoolSvg, hotspots: logSchoolHotspots },
    roost: { svg: roostSvg, hotspots: roostHotspots },
    rebel: { svg: rebelSvg, hotspots: rebelHotspots },
    secondcup: { svg: secondcupSvg, hotspots: secondcupHotspots },
    madras: { svg: madrasSvg, hotspots: madrasHotspots },
    crown: { svg: crownSvg, hotspots: crownHotspots },
    rosies: { svg: rosiesSvg, hotspots: rosiesHotspots },
    plutus: { svg: plutusSvg, hotspots: plutusHotspots },
    longhaul: { svg: longHaulSvg, hotspots: longHaulHotspots },
    loloan: { svg: loloanSvg, hotspots: loloanHotspots },
    leeandme: { svg: leeAndMeSvg, hotspots: leeAndMeHotspots },
    jazzroom: { svg: jazzRoomSvg, hotspots: jazzRoomHotspots },
    midnightrun: { svg: midnightRunSvg, hotspots: midnightRunHotspots },
    oldfirehall: { svg: oldFirehallSvg, hotspots: oldFirehallHotspots },
    abeerb: { svg: abeErbSvg, hotspots: abeErbHotspots },
    mortys: { svg: mortysSvg, hotspots: mortysHotspots },
    carnegie: { svg: carnegieSvg, hotspots: carnegieHotspots },
    wordsworth: { svg: wordsWorthSvg, hotspots: wordsWorthHotspots },
    carryon: { svg: carryOnSvg, hotspots: carryOnHotspots },
    poppy: { svg: poppySvg, hotspots: poppyHotspots },
    caesar1858: { svg: caesarSvg, hotspots: caesarHotspots },
  };

  function openPub() {
    showModal(`<div class="result"><div class="big-emoji">🍺🎶</div>
      <h2>The Huether Pub</h2>
      <p class="mini-sub">Warm light, creaky floorboards and live music on weekends. It's a family-friendly establishment in this game — the root beer floats are legendary, though!</p>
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
      <p class="mini-sub">59 King St N · the corner of King & Princess · (519) 886-3350 — the Huether's in-house café: <b>coffee, lattes, fresh-baked pastries, and a relaxed atmosphere</b> — perfect for a quiet meeting or a casual catch-up. The Jazz Room sits adjacent to the lobby and the café: follow the sound of the grand piano.</p>
      <p>🫖 <b>The espresso bar</b> — drip coffee & decaf/caffeinated tea · latte · cappuccino · americano · hot chocolate · <b>mochaccino</b> (hot chocolate with espresso) · chai latte · <b>London Fog</b> · matcha latte (sweetened matcha with steamed milk).</p>
      <p>🧊 <b>Cold &amp; sweet</b> — iced latte <b>$4.65</b> · Iced Capp <b>$3.85</b> (add espresso — <b>EXTREME</b>) · Frappuccino <b>$5.75</b> (espresso, ice cream and flavor) · milkshake <b>$6.35</b> (chocolate or vanilla) · chocolate milk <b>$3.25</b> · soft drinks <b>$2.50</b> · Monster <b>$2.95</b> · juice <b>$2.95</b> · bottled water <b>$1.95</b>.</p>
      <p>🥤 <b>Smoothies</b> — Mango Sunrise <b>$6.85</b> · Matcha Madness <b>$7.25</b> · Strawberry Cyclone <b>$7.25</b> · Nutty Bean <b>$7.25</b> (almond milk, bananas, almond butter, espresso beans, chia seeds) · Chocolate PB Paradise <b>$7.25</b> · Banana Chai <b>$6.85</b> · build-your-own <b>$6.25</b>.</p>
      <p>🥐 <b>And the food</b> — fresh-baked pastries plus café eats: soups, salads and pizzas — while the hotel kitchen claims <b>the best Eggs Benedict in town</b> for breakfast. (The Lion Brewery Restaurant next door handles the pub fare.)</p>
      <p>🕰️ <b>Why "1842"?</b> — in 1842 brewer <b>Wilhelm Rebscher</b> bought this land from <b>Elias Snider</b> and ran Waterloo's first brewery here until 1856; Adam & Christopher Huether took over and renamed it the <b>Lion Brewery</b>. The café is named for the brewery's founding year — the same decade the vaulted cavern under our feet was dug.</p>
      <p>👵 <b>The family fight Sonia won</b> — "Some of us wanted it, some of us didn't, but eventually we won out," says Sonia Adlys of the café's creation. The café keeps the lighter menu — pastries, soups, salads, pizza — against the pub's heartier fare, and the espresso selection got a recent upgrade worth seeking out.</p>
      <p class="tiny">Hours: Sun–Wed 8am–11pm · Thu 8am–midnight · Fri–Sat 8am–1am · (519) 886-3350 · huetherhotel.com.</p>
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
      <button class="big-btn" id="in-mill">🚪 Step inside the mill</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Admire it from outside</button></div>`);
    $("#in-mill").addEventListener("click", () => enterInterior("mill"));
    $("#rok").addEventListener("click", closeModal);
  }

  /* ---------------- shared UI: modal, toast, coins, objectives ---------------- */
  let modalCleanup = null;
  function showModal(html) { $("#modal-body").innerHTML = html; $("#modal").hidden = false; }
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
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 1800);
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
      ["finds", "🕵️ Uncover all eight street secrets"],
    ];
    if (GameAPI.state.winter) objs.splice(7, 0, ["skate", "⛸️ Land a spin at the Winterloo rink"]);
    $("#objectives").innerHTML = objs.map(([id, label]) =>
      `<li class="${st.done[id] ? "done" : ""}">${st.done[id] ? "✅" : "⬜"} ${label}</li>`).join("");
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
      const step = () => {
        if (!active || !mark.isConnected) return;
        marker += dirn * cfg.speed * 0.016;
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

  /* ----- inside: Watami Sushi — 14 King St N ----- */
  function watamiInteriorSvg() {
    const st = GameAPI.state;
    let floorPat = "";
    for (let x = 0; x < 780; x += 90) floorPat += `<path d="M${x} 470 v170" stroke="#8a5a44" stroke-width="4" opacity=".4"/>`;
    floorPat += `<path d="M0 530 h780 M0 590 h780" stroke="#8a5a44" stroke-width="2.5" opacity=".3"/>`;
    return `
    <rect width="780" height="470" fill="#31456e"/>
    <path d="M60 0 v470 M180 0 v470 M300 0 v470 M420 0 v470 M540 0 v470 M660 0 v470" stroke="#2a3c60" stroke-width="3" opacity=".5"/>
    <rect y="470" width="780" height="170" fill="#b98a5e"/>${floorPat}
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.2)"/>
    <text x="390" y="46" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="27" fill="#fdf6ec">🍣 WATAMI SUSHI</text>
    <text x="390" y="70" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="11" fill="#ffd166">14 KING ST N · SUSHI · SAKE</text>
    <g> <!-- noren over the door -->
      <rect x="38" y="186" width="96" height="6" rx="3" fill="#8a5a44"/>
      <rect x="42" y="192" width="26" height="76" rx="3" fill="#1d2a47"/>
      <rect x="73" y="192" width="26" height="76" rx="3" fill="#1d2a47"/>
      <rect x="104" y="192" width="26" height="76" rx="3" fill="#1d2a47"/>
      <text x="86" y="240" text-anchor="middle" font-size="15" fill="#fdf6ec">🍣</text>
    </g>
    <g> <!-- red lantern -->
      <circle cx="190" cy="92" r="36" fill="#ffd166" opacity=".14"/>
      <path d="M190 36 v18" stroke="#8a5a44" stroke-width="3"/>
      <ellipse cx="190" cy="82" rx="20" ry="26" fill="#d64545" stroke="#a02c2c" stroke-width="2.5"/>
      <rect x="182" y="52" width="16" height="6" rx="2" fill="#ffd166"/>
      <rect x="182" y="106" width="16" height="6" rx="2" fill="#ffd166"/>
      <text x="190" y="88" text-anchor="middle" font-size="12" fill="#ffd166">寿</text>
    </g>
    <g> <!-- enso wall art -->
      <circle cx="190" cy="290" r="38" fill="none" stroke="#fdf6ec" stroke-width="4" opacity=".5" stroke-dasharray="180 44" stroke-linecap="round" transform="rotate(-40 190 290)"/>
      <text x="190" y="298" text-anchor="middle" font-size="20" fill="#fdf6ec" opacity=".85">すし</text>
    </g>
    <g> <!-- menu board -->
      <rect x="300" y="96" width="240" height="150" rx="8" fill="#1a2438" stroke="#8a5a44" stroke-width="5"/>
      <text x="420" y="122" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="13" fill="#ffd166">WATAMI ROLL MENU</text>
      <text x="316" y="146" font-family="Courier New" font-size="10.5" fill="#fdf6ec">California Roll ........ 10</text>
      <text x="316" y="164" font-family="Courier New" font-size="10.5" fill="#fdf6ec">Rice Paper·Jade·Futo ... 12</text>
      <text x="316" y="182" font-family="Courier New" font-size="10.5" fill="#fdf6ec">Mango Tango ............ 16</text>
      <text x="316" y="200" font-family="Courier New" font-size="10.5" fill="#fdf6ec">Ginger Wasabi .......... 18</text>
      <text x="316" y="218" font-family="Courier New" font-size="10.5" fill="#fdf6ec">Specialty rolls ........ 19</text>
      <text x="316" y="236" font-family="Courier New" font-size="9.5" fill="#e8a13c">Bento 14+ · Salmon Don 27 · Cheesecake 8</text>
    </g>
    <g> <!-- sake shelf -->
      <rect x="576" y="150" width="160" height="8" rx="3" fill="#8a5a44"/>
      <rect x="588" y="112" width="16" height="38" rx="3" fill="#2e5e4e"/>
      <rect x="612" y="104" width="16" height="46" rx="3" fill="#fdf6ec"/>
      <rect x="636" y="112" width="16" height="38" rx="3" fill="#a02c2c"/>
      <rect x="588" y="106" width="16" height="8" rx="2" fill="#ffd166"/>
      <rect x="612" y="98" width="16" height="8" rx="2" fill="#c0392b"/>
      <rect x="636" y="106" width="16" height="8" rx="2" fill="#ffd166"/>
      <text x="694" y="136" font-size="10" fill="#ffd166">sake</text>
    </g>
    <g> <!-- chef behind the bar -->
      <circle cx="460" cy="316" r="16" fill="#f0c8a0"/>
      <path d="M444 306 q16 -14 32 0 l-2 -10 q-14 -10 -28 0 Z" fill="#fdf6ec"/>
      <rect x="442" y="332" width="36" height="52" rx="8" fill="#fdf6ec"/>
      <path d="M452 340 v30 M468 340 v30" stroke="#d9c4a4" stroke-width="2"/>
      <circle cx="454" cy="314" r="2" fill="#2b2d42"/><circle cx="466" cy="314" r="2" fill="#2b2d42"/>
      <path d="M454 324 q6 5 12 0" stroke="#2b2d42" stroke-width="2" fill="none"/>
    </g>
    <g> <!-- rice tub + steam -->
      <ellipse cx="345" cy="374" rx="24" ry="8" fill="#8a5a44"/>
      <path d="M321 374 q24 14 48 0 l-4 -16 q-20 -8 -40 0 Z" fill="#a06a48"/>
      <ellipse cx="345" cy="358" rx="18" ry="6" fill="#fdf6ec"/>
      <path d="M336 348 q3 -8 -2 -14 M352 348 q3 -8 -2 -14" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/>
    </g>
    <g> <!-- display case on the counter -->
      <rect x="545" y="330" width="155" height="50" rx="6" fill="#cfe8f7" opacity=".55" stroke="#fdf6ec" stroke-width="3"/>
      <text x="575" y="364" text-anchor="middle" font-size="17">🍣</text>
      <text x="610" y="364" text-anchor="middle" font-size="17">🍤</text>
      <text x="645" y="364" text-anchor="middle" font-size="17">🍱</text>
      <text x="680" y="364" text-anchor="middle" font-size="17">🍙</text>
    </g>
    <g> <!-- sushi bar counter -->
      <rect x="290" y="380" width="450" height="16" rx="5" fill="#8a5a44"/>
      <rect x="290" y="380" width="450" height="5" rx="2.5" fill="#a06a48"/>
      <rect x="296" y="396" width="438" height="74" fill="#6e4630"/>
      <path d="M330 396 v74 M380 396 v74 M430 396 v74 M480 396 v74 M530 396 v74 M580 396 v74 M630 396 v74 M680 396 v74" stroke="#55371f" stroke-width="2.5" opacity=".7"/>
    </g>
    <g> <!-- bar stools -->
      ${[340, 430, 520, 610, 700].map((x) => `<g><ellipse cx="${x}" cy="548" rx="18" ry="5" fill="rgba(0,0,0,.15)"/><rect x="${x - 4}" y="512" width="8" height="34" fill="#6e4630"/><ellipse cx="${x}" cy="508" rx="20" ry="8" fill="#d64545" stroke="#a02c2c" stroke-width="2.5"/></g>`).join("")}
    </g>`;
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
          toast("🪑 The sushi bar at Watami: watch every roll get made right in front of you. Best seat on King Street.");
          heartBurst(inside.px, IFEET - 120);
          beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
        } },
      { x: 430, emoji: "👨‍🍳", label: "Watch the chef slice", fn: () => {
          toast("👨‍🍳 The chef slices a log of salmon so thin it turns to light. Precision is the whole philosophy here.");
          heartBurst(inside.px, IFEET - 120);
          beep(587, 0.07, "triangle"); beep(784, 0.08, "triangle", 0.04, 0.08);
        } },
      { x: 560, emoji: "🍣", label: "Order at the counter", fn: () => openWatami() },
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
      if (!GameAPI.state.done.intro) {
        GameAPI.state.done.intro = true; GameAPI.save();
        showModal(`<div class="trophy"><div class="cup">🍁</div>
          <h2>Welcome to Uptown Waterloo!</h2>
          <p>You're standing at the front door of <b>85 Albert St</b>! Stroll east down the street into Uptown: King Street shops, the Public Square fountain and ION train, the farmers' market, and Waterloo Park's Silver Lake, Grist Mill and Eby Farm.</p>
          <p>Play the mini-games to earn coins 🪙, then spend them at the Willis Way Wears boutique on the <b>Uptown Collection</b>. Stroll with ← → — or press your avatar and drag it anywhere, the easy way on a phone 📱. Press <b>E</b> near spots and locals to interact. Home is always here for you. 🏠</p>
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
        $("#btn-photo").addEventListener("click", () => {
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
          st.night = !st.night; GameAPI.save();
          updateNightUI();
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
          st2.skyMode = !st2.skyMode || st2.skyMode === "day" ? "golden" : st2.skyMode === "golden" ? "dawn" : "day";
          GameAPI.save();
          updateSkyUI();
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