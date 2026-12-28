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

