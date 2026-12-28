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

