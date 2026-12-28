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
      <p class="tiny"><b>THE SHELF:</b> a short selection of grooming goods Frank uses behind the chairs and trusts enough to put on the shelf — <b>Captain Fawcett</b> pomades &amp; tonics (in store only: “Not available online”), In Store Oil Can Grooming's “A Road Less Travelled” coming soon, and the <b>Mercantile</b> — hand-curated 