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

