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
    if (!drag.moved) leaveSofa("You");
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
  function dragEnd(e) {
    if (e && drag?.moved && drag.room===inside && !sofaDrop(e,"You")) bedDrop(e,"You");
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
    if (!modeOn || palGrab || kitDrag || drag || castDrag || carryingDrag || !$("#modal").hidden || !e.isPrimary || e.button !== 0 || busRide || railRide) return;
    if (!$("#more-menu").hidden || $("#world-mode").classList.contains("photo-mode")) return;
    cancelWalk();
    const fixture=e.target.closest("[data-club]");
    if (fixture) {
      const key=fixture.dataset.club;
      if (key.startsWith("fruit")) startFruit(e,key);
      else clubAction(key);
      return;
    }
    if (e.target.closest("#pal-present")) { closeKit(); hideCast(); discoverPal(); return; }
    if (e.target.closest("#pocket-pal")) { closeKit(); hideCast(); grabPal(e); return; }
    const item = e.target.closest("[data-item]");
    if (item) { grabItem(e, item); return; }
    if (e.target.closest("[data-wish]")) { showShelf(); return; }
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
    followCast(dt); framePal(dt);
    if (inside) {
      if (inClub()) clubFrame(dt,walking);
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
      if (isLounging("You")) { leaveSofa("You"); return; }
      if (inside.id==="loft") { showShelf("decor"); return; }
      if (inClub()) { clubAction(({juice:"blend",prize:"claw",dream:"bed"})[inside.id]); return; }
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
    "🦸 E