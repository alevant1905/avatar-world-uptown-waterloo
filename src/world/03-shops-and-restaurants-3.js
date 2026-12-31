pre-loved garments and accessories, from jackets to knives: “Items in it for the long haul. Stocked in store only. No carts, no online shop. If you see something you like, please come in.”</p>
      <p class="tiny">💈 Parking front and rear of the building, free street parking nearby. Traditional cuts · classic shaves · honest goods · uptown waterloo · established 2026. @thelonghaulbarberco 🪒</p>
      <button class="big-btn" id="lok">Back</button></div>`);
    $("#lok").addEventListener("click", () => { closeModal(); openLongHaul(); });
  }

  function longHaulHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back toward Seven Shores"),
      { x: 190, emoji: "💈", label: "Take the chair", fn: () => {
          if (!st.done.longhaulCut) { st.done.longhaulCut = true; GameAPI.save(); addCoins(2); sfx.buy(); } 
          toast("💈 You take the chair. <b>Frank</b> — twenty years behind the chair, from Vogue editorials to Salon International — takes the time to understand what you want out of the cut, then the clippers hum and the cape snaps shut. Traditional cut, classic shop. +2 🪙");
        } },
      { x: 255, emoji: "🎬", label: "Ask Frank about the road years", fn: () => {
        /* round 216: the story between the chair and the product shelf */
        /* round 311: New Year's week — Frank's road story ends uptown */
        if (nyeCountdown() !== null) {
          toast("🎬 New Year's week at the Long Haul: twenty years, Vogue editorials, a decade in England — and Frank's road story ends where it matters most, at 26 Regina St N, chair ready for the New Year.");
          beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
          return;
        }
        const l = [
          "🎬 Frank's résumé hangs over the chair in story form: twenty years, Vogue editorials, recognition from GQ, a decade running a shop in England — and Salon International in the mix.",
          "🎬 'Working and teaching in shops across the globe,' Frank says, cape snapping shut. The England decade came first; 26 Regina St N came home.",
          "🎬 You ask about the editorial years. Frank smiles: 'Every head is a shoot day.' The clippers hum their approval.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
      } },
      { x: 320, emoji: "🧴", label: "Browse the shelf", fn: () => {
          toast("🧴 The shelf: <b>Captain Fawcett</b> pomades and tonics — in store only, “not available online” — plus the Mercantile's hand-curated pre-loved garments, from jackets to knives. “Items in it for the long haul. No carts, no online shop. If you see something you like, please come in.”");
        } },
      { x: 385, emoji: "🪞", label: "Study yourself in the mirror", fn: () => {
          /* round 108: the barber-chair mirror — the look before the cut */
          /* round 308: New Year's week — the mirror agrees on one last look */
          if (nyeCountdown() !== null) {
            toast("🪞 New Year's week in the Long Haul mirror: no judgement, only angles — and the mirror has one suggestion for the countdown: a fresh cut, because every year deserves a good chair.");
            beep(523, 0.06, "triangle");
            return;
          }
          const l = [
            "🪞 The mirror over the chair: you, pre-cut, full of potential. Frank nods once. 'We'll work with that.' It's the highest praise in the shop.",
            "🪞 Every chair has a mirror, because a good cut is a conversation — and the mirror listens in. You wave. The reflection waves back, sharper.",
            "🪞 The mirror rule at Long Haul: no judgement, only angles. You find your good side. It was always there.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(523, 0.06, "triangle");
        } },
      { x: 450, emoji: "☕", label: "Pour an espresso", fn: () => {
          if (!st.done.longhaulEspresso) { st.done.longhaulEspresso = true; GameAPI.save(); addCoins(1); sfx.buy(); } 
          toast("☕ An espresso — <b>complimentary with any service</b>, and soft drinks too. That's the house rule: come in, take a break from the day, recharge yourself, and let them take care of the rest. +1 🪙");
        } },
      { x: 560, emoji: "🪒", label: "Book the luxury face shave", fn: () => {
          toast("🪒 The <b>luxury face shave</b>: hot towel, neck shave, straight razor — “It was healing. My mind is blown… months of stress had melted away.” Reviewers also swear by the hot towel &amp; neck shave that comes with the cut. Worth every penny, they say.");
        } },
      { x: 625, emoji: "✂️", label: "Ask about the shave menu", fn: () => {
        /* round 237: the two edges, between the luxury shave and the house rules */
        const l = [
          "✂️ Two ways to put an edge on it: the classic shave and the luxury face shave — hot towel, neck shave, straight razor. Reviewers say months of stress just melt away.",
          "✂️ You ask about the shave menu: classic and luxury — the luxury one brings the hot towel, the neck shave and the straight razor, and a review that says 'my mind is blown.'",
          "✂️ 'Shave or trim?' — both, done properly: traditional cuts, classic shaves, and a luxury face shave reviewers call healing.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(587, 0.06, "triangle"); beep(700, 0.08, "triangle", 0.04, 0.08);
      } },
      { x: 690, emoji: "📜", label: "Read the house rules", fn: () => {
          toast("📜 The house rules, by the door: walk-ins welcome, appointments guaranteed, clean hair for your appointment (hygiene matters here), phones on silent so everyone gets the full experience, cash and card both accepted — and a 6-hour courtesy notice for cancellations. Tips: cash is king.");
        } },
      /* round 200: the booking etiquette by the door — six hours' courtesy and cash tips */
      { x: 735, emoji: "📅", label: "Ask about the booking etiquette", fn: () => {
          toast("📅 The booking etiquette: six hours' courtesy notice for cancellations, tips in cash, phones on silent — the house rules by the door keep the chair honest for everyone.");
          beep(392, 0.06, "triangle"); beep(494, 0.08, "triangle", 0.05, 0.07);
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
      { x: 385, emoji: "🗺️", label: "Peek at the Map Room", fn: () => {
          /* round 113: the Map Room upstairs — private parties, reservations in advance */
          /* round 306: New Year's week — the Map Room keeps one more celebration */
          if (nyeCountdown() !== null) {
            toast("🗺️ New Year's week in the Map Room: the calendar upstairs already counts engagements, toasts and one thesis defense — and December 31 gets its own entry, written in cocktail pen.");
            beep(523, 0.06, "triangle");
            return;
          }
          const l = [
            "🗺️ The Map Room upstairs: private parties and menu consultations in advance — the kind of room where a birthday turns into an event and the cocktails arrive with a story.",
            "🗺️ 'The Map Room?' — the host points upstairs. Private parties, reserved ahead, and the best view of the kitchen pass from anywhere in the building.",
            "🗺️ The Map Room keeps its own calendar: engagements, toasts, one table that celebrated a thesis defense. Every map leads to a good night.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(523, 0.06, "triangle");
        } },
      { x: 450, emoji: "🛋️", label: "Take a booth", fn: () => {
          toast("🛋️ Elegant booths and button-tufted banquettes, seats around 40 — with a well-placed window over the kitchen, and the <b>Map Room</b> upstairs for private parties (reservations &amp; menu consultation in advance). Dinner from 5 p.m.; the bar runs till 1 a.m. Friday &amp; Saturday.");
        } },
      { x: 498, emoji: "🕯️", label: "Share this two-top", fn: () => shareTable("loloan") },
      { x: 560, emoji: "🍳", label: "Watch the kitchen pass", fn: () => {
          toast("🍳 Through the window: <b>Ikan Bakar</b> — fish marinated in aromatic spice paste, grilled in banana leaf, jasmine rice and sambal tomat — plus ngo hiang, chạo tôm on sugarcane, okoy fritters and the dark toasted-coconut Sop Kambing. Heat and flavour in equal parts, the way the warungs do it.");
        } },
      { x: 627, emoji: "🏛️", label: "Look up at the Marsland's story", fn: () => {
        /* round 224: the building's first life, between the kitchen pass and Oyster Sunday */
        const l = [
          "🏛️ Suite 509 lives in the Marsland building — a seven-storey former bowling alley beside the MacGregor Albert heritage district. A lobby bar where lanes once rolled: uptown does rewrite the endings.",
          "🏛️ The building remembers bowling; the bar remembers Bali — the original Loloan, Petitenget, 2004. Seven floors of history over one lobby bar.",
          "🏛️ You picture the Marsland before: lanes below, cocktails above. The heritage district keeps the neighbours; Loloan keeps the nights.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(440, 0.07, "sine"); beep(554, 0.09, "sine", 0.05, 0.09);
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

  function leeAndMeHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto Willis Way"),
      { x: 190, emoji: "👖", label: "Browse the denim wall", fn: () => {
          if (!st.done.leeandmeDenim) { st.done.leeandmeDenim = true; GameAPI.save(); addCoins(2); sfx.buy(); } 
          toast("👖 The denim wall: jeans &amp; trousers in every wash — the everyday staple that anchors the whole collection. Flip through the folds, find your rise, and check the racks for what it pairs with. +2 🪙");
        } },
      { x: 255, emoji: "🧥", label: "Feel the outerwear wall", fn: () => {
          /* round 108: the outerwear wall between the denim and the racks */
          /* round 297: New Year's week dresses the wall for one night */
          if (nyeCountdown() !== null) {
            toast("🧥 New Year's week at Lee & Me: the outerwear wall is stacked with everything Uptown winter deserves — and one jacket that is officially reserved for December 31. Nobody has to know which one.");
            beep(494, 0.07, "triangle");
            return;
          }
          const l = [
            "🧥 The outerwear wall: coats in every colour Uptown winter deserves. You try on the grey one. The grey one was made for you. Everyone knows it.",
            "🧥 Outerwear wall check: zips up, hood on, pockets deep enough for a whole afternoon of browsing. Winterloo-approved.",
            "🧥 The outerwear wall rotates with the seasons — right now it's all layers and warmth, and one jacket that is only there to be admired.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(494, 0.07, "triangle");
        } },
      { x: 320, emoji: "👗", label: "Flip through the racks", fn: () => {
          toast("👗 Tops, sweaters, dresses, outerwear, shoes &amp; bags — a curated collection from <b>50+ brands</b>: <b>Free People</b>, <b>Gentle Fawn</b>, <b>Dolce Vita</b>, <b>Pixie Mood</b> and <b>Z Supply</b>, with new stock arriving almost weekly.");
        } },
      /* round 202: the shoe wall between the racks and the jewellery counter */
      { x: 385, emoji: "👟", label: "Find the shoe wall", fn: () => {
          toast("👟 Shoes & bags share the curated racks — Free People to Pixie Mood, one aisle — and the full-length mirror by the fitting rooms gives every purchase its final verdict.");
          beep(494, 0.06, "triangle"); beep(587, 0.08, "triangle", 0.05, 0.07);
        } },
      { x: 450, emoji: "💎", label: "Try some Pilgrim jewellery", fn: () => {
          if (!st.done.leeandmeJewellery) { st.done.leeandmeJewellery = true; GameAPI.save(); addCoins(1); sfx.buy(); } 
          toast("💎 <b>Pilgrim jewellery</b> at the counter — delicate gold-tone chains, stacking rings and the little statement earrings everyone in uptown is wearing. And right here: the checkout, where Lee wraps every bag by hand. +1 🪙");
        } },
      { x: 560, emoji: "👗", label: "Peek in the fitting room", fn: () => {
          toast("👗 Two fitting rooms with soft curtains and a full-length mirror — the real test of any piece: how it moves when you do. “Buy it if it makes you happy; leave it if it doesn't.”");
        } },
      { x: 625, emoji: "🧵", label: "Ask about the boutique family", fn: () => {
        /* round 234: the family tree, between the fitting rooms and the new-stock crate */
        const l = [
          "🧵 The family tree: Lee's dad opened the first Denise Boutique in Bloor West Village back in 1990; Lee & Me opened in October 2020 — right in the middle of the pandemic, boutique and online shop the same month.",
          "🧵 You ask about the sisters: Burlington's Studio relaunched in early March 2024, Hamilton followed in late March — 'we basically opened two boutiques in one month.' Waterloo is the third, October 2026.",
          "🧵 A female-owned boutique and the baby sister of Denise — 1990 in Bloor West Village, 2020 through a pandemic, and now King St S with the entrance via Willis Way.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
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
          /* round 327: New Year's week — the kettle joins the countdown */
          toast(nyeCountdown() !== null
            ? "🧪 New Year's week at Dr. Sperling's desk: citizen science never sleeps, and the kettle stays on for the countdown. The whiteboard has one new hypothesis — uptown, sample size: everyone."
            : "🧪 Dr. Sperling waves from her desk — citizen science never sleeps.");
        }
        closeModal();
      });
      $("#rok").addEventListener("click", () => { closeModal(); laurSperlingOffice(); });
    });
    $("#rok").addEventListener("click", () => { closeModal(); openLaurier(); });
  }

  /* ---------------- Wilfrid Laurier University — Dr. Alvin Woods Building (round 147) ---------------- */
  function openDawb() {
    showModal(`<div class="result"><div class="big-emoji">🎓🏛️</div>
      <h2>Dr. Alvin Woods Building</h2>
      <p class="mini-sub">Everyone calls it <b>the DAWB</b>. It opened in <b>1970</b> as Laurier's Central Teaching Building, took Dr. Alvin Woods's name in <b>1996</b>, and was renovated from top to bottom in <b>2007</b>. Five floors, home of the <b>Faculty of Arts</b>.</p>
      <button class="big-btn" id="dawb-in">🚪 Step into the lobby</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="dawb-cs">🛗 Up to Communication Studies, 3-134</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just passing by</button></div>`);
    $("#dawb-in").addEventListener("click", () => enterInterior("dawb"));
    $("#dawb-cs").addEventListener("click", () => enterInterior("commstudies"));
    $("#rok").addEventListener("click", closeModal);
  }

  /* the first look at something in the building is worth a coin */
  function dawbOnce(key, msg) {
    const st = GameAPI.state;
    if (!st.done[key]) { st.done[key] = true; GameAPI.save(); addCoins(1); msg += " +1 🪙"; }
    toast(msg);
  }

  function dawbHotspots() {
    return [
      ifDoor("Step back out to Albert Street"),
      { x: 241, emoji: "🟣", label: "Read the Faculty of Arts timeline", fn: () =>
          dawbOnce("dawbTimeline", "🟣 1924 Waterloo College · 1960 Waterloo Lutheran University · 1970 this building opens · 1973 Wilfrid Laurier University · 2007 the DAWB, renovated.") },
      { x: 333, emoji: "🤫", label: "Ask about the quiet study floors", fn: () => {
          /* round 109: floors 3 to 5 — the quiet study rooms the regulars keep coming back to */
          /* round 309: New Year's week — the quiet floors keep one more silence */
          if (nyeCountdown() !== null) {
            toast("🤫 New Year's week on the DAWB quiet floors: highlighters pause, the thesis paragraph waits politely, and even the silence agrees — some years deserve a good bookend.");
            beep(440, 0.06, "sine");
            return;
          }
          const l = [
            "🤫 Floors 3 to 5: the quiet study rooms. A student gives you a respectful thumbs-up. The silence here is community-built.",
            "🤫 The quiet study floors hum with highlighters and quiet triumph. Somewhere on 4, a thesis paragraph finally works.",
            "🤫 'Save me a seat?' — the universal DAWB greeting. You point at the good window chair. It's taken. It's always taken.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(440, 0.06, "sine");
        } },
      { x: 425, emoji: "🦅", label: "Browse the Hawk Shop", fn: () =>
          dawbOnce("dawbHawkShop", "🦅 Laurier's campus store: hoodies in purple and gold, textbooks, supplies, giftware and tech.") },
      { x: 520, emoji: "🎒", label: "Chat with a student", fn: () =>
          toast("🎒 \"There used to be a one-way escalator in here. The 2007 renovation took it out. Now we wait for the elevator together!\"") },
      { x: 591, emoji: "🛗", label: "Take the elevator to the third floor", fn: () => {
          beep(784, 0.12, "triangle"); beep(988, 0.16, "triangle", 0.05, 0.14);
          enterInterior("commstudies");
        } },
      { x: 657, emoji: "🎓", label: "Ask what DAWB stands for", fn: () => {
        /* round 228: the name on the door, between the elevator and the directory */
        const l = [
          "🎓 DAWB stands for Dr. Alvin Woods Building — five floors of Laurier, one busy concourse, and a name the whole campus shortens to four letters.",
          "🎓 You ask what the letters mean: Dr. Alvin Woods Building. Purple and gold outside, quiet study floors within.",
          "🎓 'DAWB?' — a student translates: Dr. Alvin Woods Building. 'But everyone just says DAWB. It's faster between classes.'",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
      } },
      { x: 723, emoji: "🧭", label: "Check the directory", fn: () => {
          showModal(`<div class="result"><div class="big-emoji">🧭</div>
            <h2>DAWB directory</h2>
            <p class="mini-sub"><b>5-106</b> Faculty of Arts and Arts academic advising<br><b>3-134</b> Department of Communication Studies<br><b>Floors 3 to 5</b> Quiet study rooms<br><b>1-102</b> Graduate Admissions<br><b>Main concourse</b> Hawk Shop</p>
            <p class="tiny">How to read a Laurier room number: the first digit is the floor. DAWB 3-134 is on the third floor, room 134.</p>
            <button class="big-btn" id="rok">Got it</button></div>`);
          $("#rok").addEventListener("click", closeModal);
        } },
    ];
  }

  function commStudiesHotspots() {
    return [
      { x: 84, emoji: "🛗", label: "Take the elevator down to the lobby", fn: () => {
          beep(988, 0.12, "triangle"); beep(784, 0.16, "triangle", 0.05, 0.14);
          enterInterior("dawb", 591);
        } },
      { x: 176, emoji: "📬", label: "Peek at the mail slots", fn: () =>
          dawbOnce("csMail", "📬 One slot for everyone in the department, stuffed with envelopes, journals and essays.") },
      { x: 240, emoji: "📣", label: "Read the student association poster", fn: () =>
          dawbOnce("csStudents", "📣 The Communications Student Association is run by students, for students in the program. New members welcome!") },
      { x: 411, emoji: "💬", label: "Talk to Sylvia Hoang, program assistant", fn: openSylvia },
      { x: 325, emoji: "🔢", label: "Decode a Laurier room number", fn: () => {
          /* round 115: the DAWB directory rule — first digit is the floor */
          const l = [
            "🔢 The rule on the directory board: the first digit is the floor. DAWB 3-134 is the third floor, room 134 — the Communication Studies home. You decode 5-106 (Faculty of Arts) without looking up. Show-off.",
            "🔢 1-102 is Graduate Admissions, 3-134 is Comm Studies, and the quiet study rooms live on 3 to 5. The building reads like a map once you know the trick.",
            "🔢 You decode your own locker number using the Laurier rule. It works. The directory board approves silently.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(587, 0.06, "triangle");
        } },
      { x: 521, emoji: "🤫", label: "Respect the quiet floor", fn: () =>
          /* round 207: the hush between Sylvia's desk and the department board */
          dawbOnce("csQuiet", "🤫 You slow to a whisper on the Comm Studies floor — home is 3-134, and the quiet study rooms run from 3 to 5. Somewhere down the hall, a page turns like a secret.") },
      { x: 632, emoji: "📋", label: "See what the department studies", fn: () => {
          showModal(`<div class="result"><div class="big-emoji">📋📡</div>
            <h2>What we study</h2>
            <p class="mini-sub">Communication Studies looks at where <b>language, media and culture</b> meet. It is one of the largest programs at Laurier, with six areas of strength:</p>
            <p class="mini-sub">📻 Media and communication history<br>💭 Media and cultural theory<br>📷 Visual communication<br>🌍 Global communication<br>🎬 Cultural and creative industries<br>📱 Digital media studies</p>
            <button class="big-btn" id="rok">Fascinating!</button></div>`);
          $("#rok").addEventListener("click", closeModal);
        } },
      { x: 730, emoji: "📺", label: "Explore a century of media", fn: () =>
          dawbOnce("csShelf", "📺 A wooden radio, a typewriter, a film camera, a rotary phone and a television with rabbit ears. Everything your phone does now!") },
    ];
  }

  function openSylvia() {
    const st = GameAPI.state;
    const fig = `<svg viewBox="70 44 280 300" style="height:min(170px,28vh);width:auto" role="img" aria-label="Sylvia Hoang at the front desk">${buildCharacter(SYLVIA, "wave")}</svg>`;
    const say = (title, html) => {
      showModal(`<div class="result"><h2>${title}</h2>${html}<button class="big-btn" id="rok">Back to the desk</button></div>`);
      $("#rok").addEventListener("click", openSylvia);
    };
    showModal(`<div class="result"><div style="text-align:center">${fig}</div>
      <h2>Sylvia Hoang</h2>
      <p class="mini-sub"><b>Program Assistant, Department of Communication Studies</b> · DAWB 3-134</p>
      <p class="mini-sub">"Hi, welcome to Communication Studies! What can I help you with?"</p>
      <button class="big-btn" id="syl-prog">🎓 Which programs are here?</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="syl-adv">🧭 Who do I see about advising?</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="syl-form">📄 Hand in a form</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="syl-bye">👋 Thanks, Sylvia!</button></div>`);
    $("#syl-prog").addEventListener("click", () => say("🎓 The programs", `<p class="mini-sub">A <b>BA in Communication Studies</b>, a combined <b>BA in Cultural Studies</b>, and an <b>MA in Communication Studies</b> with a co-op option: a work term in communications as part of the degree.</p>`));
    $("#syl-adv").addEventListener("click", () => say("🧭 Advising", `<p class="mini-sub">Undergraduate and graduate advising each have their own contact on the department's web page. For anything about an Arts degree as a whole, <b>Arts academic advising</b> is two floors up, in <b>DAWB 5-106</b>.</p>`));
    $("#syl-form").addEventListener("click", () => {
      closeModal();
      if (!st.done.csForm) { markDone("csForm"); addCoins(2); }
      sfx.coin();
      toast("📄 Stamped, dated and in the right tray before you've put your pen away. Thank you, Sylvia!");
    });
    $("#syl-bye").addEventListener("click", () => { closeModal(); toast("👋 \"Have a great day!\""); });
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

  function bookstoreHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto Public Square"),
      { x: 260, emoji: "📖", label: "Flip through a picture book", fn: () => {
          /* round 310: New Year's week — the picture book reads one more page */
          if (nyeCountdown() !== null) {
            toast("📖 New Year's week at Chapter & Verse: the picture book about the heron on Herbertville Creek gets read one more page — the resident cat supervises, with strong opinions about every genre, especially this one.");
            beep(500, 0.06);
            return;
          }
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
      { x: 350, emoji: "🪑", label: "Sink into the reading nook", fn: () => {
          /* round 106: the shop's reading nook — tall shelves, one armchair, zero hurry */
          const l = [
            "🪑 The reading nook at Chapter & Verse: one armchair, one lamp, and a 'just one more chapter' that lasts an hour.",
            "🪑 Someone left a bookmark in the nook book — page 88, pressed maple leaf. The shop frames it every winter.",
            "🪑 The nook chair is reserved for browsers who found something good. You qualify. Sit.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(440, 0.07, "triangle");
        } },
      /* round 197: bookstore time on the left wall — the clock that runs slow on purpose */
      { x: 160, emoji: "🕰️", label: "Check the shop clock", fn: () => {
          toast("🕰️ The shop clock runs a little slow — in a bookstore, that's practically a policy. Nobody has complained since 1984.");
          beep(392, 0.06, "sine"); beep(494, 0.08, "sine", 0.05, 0.07);
        } },
      { x: 505, emoji: "📚", label: "Browse the local shelf", fn: () => {
        /* round 211: the local authors shelf between the staff pick and the shop cat */
        const l = [
          "📚 The local authors shelf: three memoirs about winter, one novel set entirely on King Street in November, and a poetry pamphlet that smells faintly of the Grist Mill.",
          "📚 You flip through the local shelf — a history of bridges, a mystery at the log schoolhouse, and a cookbook that argues about gravy. Correctly.",
          "📚 The local shelf is small and well-read. Someone dog-eared the bridge chapter. The shop pretends not to see.",
        ];
        toast(l[gardenI % l.length]); gardenI++; beep(500, 0.06); beep(590, 0.08, "triangle", 0.04, 0.08);
      } },
      { x: 699, emoji: "🕯️", label: "Share this two-top", fn: () => shareTable("books") },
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
      ${hoursNote("library")}
      ${mysteryClueLeft("library") ? '<button class="big-btn" id="my-lib">🔍 Ask about the missing scrapbook page</button><div style="height:8px"></div>' : ""}
      ${mysteryActive() && st.mystery.clues.length >= 4 ? '<button class="big-btn" id="my-theory">✍️ Tell the librarian what you think happened</button><div style="height:8px"></div>' : ""}
      <button class="big-btn" id="wpl-card">${st.done.wplCard ? `🎒 Your borrowing bag (${bagN})` : "🪪 Get your FREE library card"}</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="wpl-sale">🏷️ Book sale table — 1 🪙 a book</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="wpl-in">🚪 Step inside the library</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="wpl-hours">🕘 Hours, phone &amp; fine print</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just window-shopping</button></div>`);
    /* prompt 11: the librarian checks the shelves — and listens to theories */
    const myLib = $("#my-lib");
    if (myLib) myLib.addEventListener("click", () => { giveClue("library"); openLibrary(); });
    const myTheory = $("#my-theory");
    if (myTheory) myTheory.addEventListener("click", openMysteryEndings);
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
          } else if (nyeCountdown() !== null) {
            /* round 307: New Year's week — the pay phone rings for one last call */
            toast("☎️ New Year's week at the library pay phone: it rings twice for nobody, and twice for everybody — the Albert Street entryway keeping one old-fashioned way to say 'see you at midnight.'");
          } else {
            toast("☎️ The pay phone rings twice for nobody. Some things are worth keeping.");
          }
        } },
      { x: 207, emoji: "🕯️", label: "Share this two-top", fn: () => shareTable("library") },
      { x: 245, emoji: "🪪", label: st.done.wplCard ? "Show your library card" : "Get a FREE library card", fn: () => {
          st.done.wplCard ? wplBagModal() : wplCardCeremony();
        } },
      { x: 300, emoji: "🖥️", label: "Search the catalogue", fn: () => {
          /* round 109: the catalogue computer — every shelf in Uptown, searchable */
          /* round 319: New Year's week — the catalogue knows one more title */
          if (nyeCountdown() !== null) {
            toast("🖥️ New Year's week at the catalogue computer: it finds it in four keystrokes — 'books to read on the couch of January 1' — and the shelf is two rows over, right where the warm window seat is.");
            beep(660, 0.06, "sine");
            return;
          }
          const l = [
            "🖥️ The catalogue computer finds it in four keystrokes: title, author, 'available.' The shelf is two rows over. The library grins.",
            "🖥️ You search the catalogue for 'dragon stories with dogs on the cover.' Zero results, somehow. The librarian suggests 'ask at the desk.' You do.",
            "🖥️ The catalogue knows where every book lives — and holds the ones that are out. Reserves are free, like everything else here.",
          ];
          toast(l[gardenI % l.length]); gardenI++; beep(660, 0.06, "sine");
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
          toast(`📖 Borrowed: ${t} — due ${due}, 3 weeks, renewable at any desk or online.${nyeCountdown() !== null ? " New Year's week reading, officially sanctioned." : ""}`);
          beep(523, 0.07); beep(659, 0.09, "sine", 0.05, 0.1);
        } },
      { x: 416, emoji: "🪜", label: "Lower level and study rooms", fn: visitLibraryRooms },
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
  