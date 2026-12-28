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
      { x: 630, emoji: "🎷", label: "Up to the Jazz Room", fn: () => {
          /* round 91: the Jazz Room keeps the season running — a shortcut up from the lobby */
          toast("🎷 Up the back stairs — the Jazz Room door is open, and the season keeps running.");
          enterInterior("jazzroom");
        } },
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
      <button class="big-btn" id="in-ch">🚪 Step into the council chamber</button>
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
    $("#in-ch").addEventListener("click", () => enterInterior("cityhall"));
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
      ifDoor("Step back onto Regina Street"),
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
            <h2>Bel