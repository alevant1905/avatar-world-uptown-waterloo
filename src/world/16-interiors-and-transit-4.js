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
    enter(club=false) {
      modeOn = true;
      if (!built) { buildScene(); built = true; }
      updateHUD();
      updateClockLabel(); /* prompt 8: show the saved clock state */
      if (club) visitClub('loft');
      else if (!GameAPI.state.done.intro) {
        GameAPI.state.done.intro = true; GameAPI.save();
        showModal(`<div class="trophy"><div class="cup">🍁</div>
          <h2>Welcome to Uptown Waterloo!</h2>
          <p>Open the bouncing present outside your house to meet your first pal! Find 11 more with the <b>Map</b>.<br><br>Drag characters or tap to walk. Invite friends with <b>Cast</b> and make breakfast or dress up with <b>Play</b>.</p>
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
        window.addEventListener("pointermove",moveFruit);
        window.addEventListener("pointerup",releaseFruit);
        window.addEventListener("pointercancel",releaseFruit);
        $("#inside-svg").addEventListener("keydown",e=>{
          if (e.target.dataset.club && (e.key==="Enter" || e.key===" ")) {
            e.preventDefault(); e.stopPropagation(); clubAction(e.target.dataset.club);
          }
        });
        window.addEventListener("pointermove", dragPal);
        window.addEventListener("pointerup", releasePal);
        window.addEventListener("pointercancel", releasePal);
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
      $("#open-bag").onclick = () => {
        if (shelfOpen()) { closeKit(); return; }
        closeKit(); showShelf();
      };
      $("#town-map").onclick = townMap;
      $("#club-open").onclick=()=>visitClub("loft");
      $("#club-nav").onclick=e=>{
        if (e.target.closest("#club-date")) { startDate(); return; }
        if (e.target.closest("#date-close")) { stopDate(); return; }
        const id=e.target.closest("button")?.dataset.visitClub;
        if (id==="exit") exitInterior();
        else if (id && id!==inside?.id) visitClub(id);
      };
      $("#btn-pals").onclick = openPals;
      $("#open-kit").onclick = () => {
        if (shelfOpen()) closeKit();
        else if (!$("#play-tray").hidden) { closeKit(); return; }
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