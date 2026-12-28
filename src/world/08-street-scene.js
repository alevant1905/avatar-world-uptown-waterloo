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
      <rect x="${x + w - 48}" y="${y0 - 54}" width="18" height="42" fil