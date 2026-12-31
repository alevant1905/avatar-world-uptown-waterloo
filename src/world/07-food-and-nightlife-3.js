  function abeErbHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St S"),
      { x: 170, emoji: "🍺", label: "Order a flight at the taps", fn: () => {
          if (!st.done.abeTaps) { st.done.abeTaps = true; GameAPI.save(); addCoins(1); }
          toast("🍺 A flight of four, $13.95: Abe Light, 1857 Kölsch, Transatlantic NEIPA, Buggywhip IPA — or the Men in Night stout and Malt Maverick amber. House brews, casual and crafted. +1 🪙");
          beep(392, 0.07, "triangle"); beep(494, 0.09, "triangle", 0.05, 0.08);
        } },
      { x: 230, emoji: "🏛️", label: "Ask about the name behind the taps", fn: () => {
        /* round 230: the founder's name, between the taps and the lounge */
        const l = [
          "🏛️ The name says it: Abe Erb — Waterloo's founder, who settled here in 1806 and built the mill in 1816. The brews carry his name; the street carries his story.",
          "🏛️ 'Abe Erb?' — the founder of Waterloo. Settlement in 1806, mill in 1816, and a pint in his honour at 15 King St S.",
          "🏛️ You ask about the name. Waterloo's founder gets the taps — and 'casual and crafted' gets the rest of the page.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(392, 0.07, "sine"); beep(494, 0.09, "sine", 0.05, 0.09);
      } },
      { x: 290, emoji: "🛋️", label: "Sink into the lounge", fn: () => {
          if (!st.done.abeLounge) { st.done.abeLounge = true; GameAPI.save(); addCoins(1); }
          toast("🛋️ Sleek yet cosy — the booth by the window is made for relaxing, sipping and connecting. Trivia teams form here on Thursdays. +1 🪙");
        } },
      { x: 350, emoji: "🎯", label: "Throw a few darts", fn: () => {
          /* round 102: the dartboard between the lounge and the games corner — five darts, find the zone */
          playTiming({
            emoji: "🎯", title: "Darts at Abe Erb", verb: "Throw",
            howto: "Five darts — time your throw and land it in the scoring zone. Bullseye bragging rights included.",
            rounds: 5, per: 1, bonus: 2, speed: 2.2, flag: "abeDarts", resultEmoji: "🎯✨",
          });
        } },
      { x: 410, emoji: "🎱", label: "Challenge someone to pool", fn: () => {
          if (!st.done.abeGames) { st.done.abeGames = true; GameAPI.save(); addCoins(1); }
          toast("🎱 The games corner: pool, darts, foosball, cornhole, crokinole, mini golf and video games. You rack 'em up — the break is always satisfying. +1 🪙");
        } },
      { x: 470, emoji: "🛝", label: "Flick a frame of crokinole", fn: () => {
          /* round 89: the games corner's crokinole board — flick, score, defend the centre hole */
          playTiming({
            emoji: "🛝", title: "Crokinole at the Games Corner", verb: "Flick",
            howto: "Flick the disc down the board — land it in the green ring and keep it out of the centre hole!",
            rounds: 4, per: 1, bonus: 3, speed: 2.0, flag: "abeCrokinole", resultEmoji: "🛝✨",
          });
        } },
      { x: 530, emoji: "🍔", label: "Order The Big Abe", fn: () => {
          if (!st.done.abeFood) { st.done.abeFood = true; GameAPI.save(); addCoins(1); }
          toast("🍔 The Big Abe — double smash, American cheese, bacon-onion jam and Abe sauce. Big, messy, and worth every bite. $23.95 with house-cut fries. +1 🪙");
        } },
      { x: 573, emoji: "🫖", label: "Share this two-top", fn: () => shareTable("abeerb") },
      { x: 655, emoji: "🎯", label: "Read the what's-on board", fn: () => {
          if (!st.done.abeBoard) { st.done.abeBoard = true; GameAPI.save(); addCoins(1); }
          toast("🎯 Trivia every Thursday at 8 pm (come as a team or form one at the bar) — and happy hour weekdays 3–5 plus after 9 pm in Waterloo: $2 off drafts, cocktails and apps. +1 🪙");
        } },
      { x: 700, emoji: "🌆", label: "Watch King St S from the window", fn: () => {
          /* round 299: New Year's week from the Abe Erb window */
          if (nyeCountdown() !== null) {
            toast("🌆 New Year's week from the Abe Erb window: King St S heading toward the square, the fountain glinting, the ION humming past — and the whole street already warming up for the countdown.");
            beep(330, 0.08, "sine");
            return;
          }
          /* round 355: the Winterloo bridge — Jan 1–23, 2027, from the Abe Erb window */
          const wloo = winterlooCountdown();
          if (wloo !== null) {
            toast(wloo === 0
              ? "🌆 Today is Winterloo 2027 from the Abe Erb window: King St S heading toward the square, the festival uptown-wide, the ION humming past — a perfect afternoon for it."
              : `🌆 Winterloo 2027 is in ${wloo} day${wloo === 1 ? "" : "s"} from the Abe Erb window: King St S heading toward the square, the fountain glinting — and uptown is getting festival-ready for Saturday, January 23.`);
            beep(330, 0.08, "sine");
            return;
          }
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
      ${hoursNote("midnightrun")}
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

  function midnightRunHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St N"),
      { x: 190, emoji: "☕", label: "Order at the espresso bar", fn: () => {
          if (!st.done.mrBar) { st.done.mrBar = true; GameAPI.save(); addCoins(1); }
          toast("☕ A flat white — locals rate it the best in the region — or the Nakamura bean latté, matcha, chai, or iced chai with oat milk. Dairy-free milks for everyone. +1 🪙");
          beep(392, 0.07, "triangle"); beep(494, 0.09, "triangle", 0.05, 0.08);
        } },
      { x: 240, emoji: "🫖", label: "Share this two-top", fn: () => shareTable("midnightrun") },
      { x: 320, emoji: "🥯", label: "Hit the bagel counter", fn: () => {
          if (!st.done.mrBagels) { st.done.mrBagels = true; GameAPI.save(); addCoins(1); }
          toast("🥯 Smoked salmon & cream cheese on a sesame or whole-wheat bagel — the customer favourite — or a Montreal smoked meat sandwich. +1 🪙");
        } },
      { x: 380, emoji: "🪑", label: "Claim a quiet corner", fn: () => {
          /* round 121: the heavy chairs are on purpose — the quiet corner is the point */
          const l = [
            "🪑 The heavy chairs are on purpose: they make sitting down feel like deciding. You claim the quiet corner, laptop half-open, latte steaming. The café approves.",
            "🪑 Quiet corner, low light, vintage lamps — the Midnight Run's favourite seat is the one nobody rushes out of. Stay another hour.",
            "🪑 You sink into the deliberately heavy chair. The chair holds. The espresso refills itself out of respect. This is the study spot King Street kept secret.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(440, 0.07, "sine");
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
          /* round 296: New Year's week from the window */
          if (nyeCountdown() !== null) {
            toast("🌙 New Year's week from the Midnight Run window: King Street twinkling, the vintage lamps glowing, the quiet corner fully booked. Everyone in here is writing down one resolution and ordering a second pastry.");
            beep(330, 0.08, "sine");
            return;
          }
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
      ${hoursNote("oldfirehall")}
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

  function oldFirehallHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St N"),
      { x: 200, emoji: "🍨", label: "Pick a gelato from the case", fn: () => {
          if (!st.done.ofGelato) { st.done.ofGelato = true; GameAPI.save(); addCoins(1); }
          toast("🍨 Handcrafted gelato — cup $6.50, classic waffle cone $7.50, Belgian waffle cone $7.99. Same price whether it's gelato or ice cream. You pick salty caramel. +1 🪙");
          beep(523, 0.07, "triangle"); beep(659, 0.09, "triangle", 0.05, 0.08);
        } },
      { x: 270, emoji: "🕰️", label: "Look out at the 1913 clock tower", fn: () => {
          /* round 114: the post office clock tower beside 35 King St N */
          /* round 296: in New Year's week the tower has one message */
          if (nyeCountdown() !== null) {
            toast("🕰️ New Year's week beside the 1913 clock tower: Old Firehall's case is full, the cookie sandwiches are stacked, and the tower ticks on like it's seen every December sweet tooth this street has produced. Because it has.");
            beep(660, 0.06, "sine");
            return;
          }
          const l = [
            "🕰️ From the café window: the 1913 post office clock tower keeps perfect time over King St N. Uptown's sweet tooth has been winning here since December 2025 — the tower approves.",
            "🕰️ The clock tower has watched every hour of this street since 1913. Tonight it reads: ice cream o'clock.",
            "🕰️ Beside the old post office, the tower ticks like it's in no hurry — because it isn't. Neither is the line at the case.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(660, 0.06, "sine");
        } },
      { x: 340, emoji: "🍪", label: "Study the cookie-sandwich wall", fn: () => {
          if (!st.done.ofSandwich) { st.done.ofSandwich = true; GameAPI.save(); addCoins(1); }
          toast("🍪 It's My Birthday!!, The Tuxedo, S'Mores, Cookie Dough (the popular one), Vegan Lover, Red Velvet Dreams, Gluten Free Lovers — $10.99, or build your own. +1 🪙");
        } },
      { x: 460, emoji: "🥤", label: "Watch a signature milkshake", fn: () => {
          if (!st.done.ofShakes) { st.done.ofShakes = true; GameAPI.save(); addCoins(1); }
          toast("🥤 Tall, Dark & Handsome — Kawartha's death by chocolate with whipped cream and chocolate shavings — or The Unicorn, cotton candy with gourmet cotton candy on top. $7.99. +1 🪙");
        } },
      { x: 650, emoji: "🫖", label: "Share this two-top", fn: () => shareTable("oldfirehall") },
      { x: 525, emoji: "🧇", label: "Watch a waffle cone come off the iron", fn: () => {
        /* round 214: the waffle-cone iron between the shake station and the toppings bar */
        const l = [
          "🧇 The waffle cone iron hisses and folds — classic $7.50, Belgian $7.99, and the smell does half the selling. The iron has been folding cones since December 2025.",
          "🧇 You watch a Belgian waffle cone come off the iron, crisp at the edges, warm in the middle. The café lets you hold it under the gelato case light for exactly as long as you like.",
          "🧇 'Waffle cone or cup?' — same price either way, and the iron answers with a fold. Salted caramel, obviously. You're not the only one who knows.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(587, 0.06, "triangle"); beep(700, 0.08, "triangle", 0.04, 0.08);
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

  function jazzRoomHotspots() {
    const st = GameAPI.state;
    return [
      roomLink(84, "🚪", "Back to the Huether lobby", "hotel", 630),
      { x: 220, emoji: "🎹", label: "Sit at the grand piano", fn: () => {
          if (!st.done.jazzPiano) { st.done.jazzPiano = true; GameAPI.save(); addCoins(1); }
          toast("🎹 The full-size black grand piano — the stage's permanent fixture — is still warm. You play eight bars of a Real Book standard under the pressed-tin ceiling; the dark stained oak sends it back twice. +1 🪙");
          beep(262, 0.08, "triangle"); beep(330, 0.08, "triangle", 0.06, 0.08); beep(392, 0.1, "triangle", 0.12, 0.1); beep(440, 0.08, "triangle", 0.04, 0.2); beep(494, 0.1, "triangle", 0.05, 0.28); beep(523, 0.16, "triangle", 0.06, 0.36);
        } },
      { x: 320, emoji: "🥁", label: "Peer at the stage setup", fn: () => {
          if (!st.done.jazzStage) { st.done.jazzStage = true; GameAPI.save(); addCoins(1); }
          toast("🥁 The custom stage was engineered around one permanent fixture: a full-size black grand piano. Add the drum kit, combo amps and the mic ready for the quintet — an exceptional stage with superb acoustics and professional sound engineering behind every show. +1 🪙");
        } },
      { x: 410, emoji: "🍸", label: "Admire the stained-glass bar", fn: () => {
          /* round 117: the backlit stained-glass oak bar of the listening room */
          const l = [
            "🍸 The backlit stained-glass oak bar glows like a window into another decade — the Huether's food and bar service runs all afternoon during the Jams, courtesy of the hotel.",
            "🍸 At the bar, the glass throws colour across the terrazzo floor. Someone orders a root beer float 'for the road.' The bartender pretends not to be delighted.",
            "🍸 The stained-glass bar has lit every set since 2011 — quintets, jam sessions, sold-out Christmases. Tonight it lit you.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(494, 0.07, "triangle");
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
      { x: 606, emoji: "🫖", label: "Share this two-top", fn: () => shareTable("jazzroom") },
      { x: 560, emoji: "🪑", label: "Sink into the listening room", fn: () => {
          /* round 299: New Year's week — the oldest room in the Huether keeps a seat warm */
          if (nyeCountdown() !== null) {
            toast("🪑 New Year's week in the listening room: dark stained oak, pressed tin, the stained-glass bar glowing — one of the oldest rooms in the Huether keeps a seat warm for anyone watching the year out with a drink in hand.");
            beep(440, 0.06, "sine");
            return;
          }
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

