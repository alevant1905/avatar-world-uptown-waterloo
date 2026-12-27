    rerenderInside();
          checkHolidayTrophy();
          return;
        }
        const l = ["🎄 The tree sparks politely. Someone stuck a glowstick in the star once. It stays.", "🎄 Under the tree: three gifts, one bike with training wheels, and a sock for the pup. Priorities.", "🎄 The tree hums faintly festive. It's fine. Probably fine."];
        toast(l[gardenI % l.length]); gardenI++;
      } },
      ...(st.pet ? [{ x: 660, emoji: "🎾", label: "Teach the pup a trick", fn: openTricks }] : []),
      { x: 640, emoji: "🎱", label: "Down to the rec room (basement)", fn: () => goFloor("base") },
      { x: 730, emoji: "⬆️", label: "Up to the girls' floor", fn: () => goFloor("two") },
    ];
    return spots;
  }

  /* round 66: little moments inside each upper-floor room */
  function roomSpots(id, _back) {
    const spot = (x, emoji, label, text) => ({ x, emoji, label, fn: () => { toast(text); heartBurst(inside.px, IFEET - 120); beep(523, 0.06, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.07); } });
    if (id === "emy") return [
      spot(250, "🎨", "Admire the easel", "🎨 Emy's easel: Carnegie Green mid-sunrise. 'It's not finished,' Emy says. It has been 'not finished' for four days. It's a masterpiece."),
      spot(500, "🛏️", "Fluff the quilt", "🛏️ Emy's quilt is stitched in paint-splattered patterns. One favourite brush got used on it once. It worked."),
    ];
    if (id === "vilda") return [
      spot(320, "🎸", "Strum the guitar", "🎸 Vilda strums three chords and declares the next song 'basically finished.' The guitar agrees."),
      spot(520, "🎹", "Play the keyboard", "🎹 The keyboard plays a wobbly scale that somehow turns into the theme song of your day. 10/10."),
    ];
    if (id === "athena") return [
      spot(130, "📚", "Pick a shelf book", "📚 Athena pulls a dragon-and-dog story off the shelf. 'This one's a classic,' she says, already three chapters deep."),
      spot(330, "⚽", "Nudge the soccer ball", "⚽ The soccer ball rolls into a goal made of two school shoes. The rebound keeper (a sock) makes the save."),
    ];
    if (id === "bath2") return [
      spot(420, "🛁", "Test the oval tub", "🛁 The oval tub at 85 Albert: deep, warm, and officially designated 'the good bath.' Bubbles are family property."),
      spot(130, "🚿", "Try the rain shower", "🚿 The shower runs like gentle rain on Waterloo Park. Somebody left the duck on the shelf. The duck stays."),
    ];
    if (id === "laundry") return [
      spot(150, "🧺", "Check the laundry", "🧺 Laundry day at 85 Albert: the dryer hums a warm little tune and every towel comes out smelling like Uptown sunshine."),
      spot(410, "👕", "Fold a stack", "👕 You fold a mountain of towels into cubes so neat the family stares. Socks remain unmanaged. As intended."),
      spot(262, "🪟", "Look out the laundry window", "🪟 From the laundry window at 85 Albert: Albert Street rooftops, a sparrow on the wire, and the whole slow afternoon of Uptown."),
      spot(620, "🧦", "Man the drying rack", "🧦 The drying rack does its quiet work in the window light. One sock has escaped to become a legend."),
    ];
    if (id === "bedroom") return [
      spot(240, "🛏️", "Make the bed", "🛏️ The bed at 85 Albert gets the hospital-corner treatment. Sleep: officially scheduled."),
      spot(385, "🌆", "Look out over King Street", "🌆 From our bedroom window: King Street rooftops, the water tower, and the whole slow sparkle of Uptown Waterloo."),
    ];
    if (id === "alex") return [
      spot(210, "🖥️", "Check Alex's desk", "🖥️ Alex's office: one monitor, one cold-coffee rescue mission, and a to-do list that respects the coffee more."),
    ];
    if (id === "stella") return [
      spot(210, "💻", "Peek at Stella's desk", "💻 Stella's office: laptop open to 'Uptown ideas #47,' a blooming plant, and a very supportive book stack."),
    ];
    if (id === "bath3") return [
      spot(390, "🚿", "Our bathroom tour", "🚿 Our bathroom at 85 Albert: glass shower, big mirror, towels folded like little Uptown flags."),
      spot(150, "💧", "Test the shower pressure", "💧 The shower at 85 Albert runs like Waterloo Park rain on a July afternoon. The squeegee lives here now; it has opinions about mirrors."),
      spot(715, "🧺", "Stack the good towels", "🧺 The good towels live on the stool — folded into squares sharp enough to cut Uptown cake. Nobody uses the scratchy ones. Nobody."),
    ];
    return [];
  }

  function sevenHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto Regina Street"),
      { x: 155, emoji: "🪟", label: "Take the window seat", fn: () => {
          toast("🪟 The window seat at Seven Shores: best people-watching on King Street, warm cider optional.");
          heartBurst(inside.px, IFEET - 120);
          beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
        } },
      { x: 230, emoji: "📌", label: "Read the community board", fn: () => { toast(UPTOWN_FACTS[factI % UPTOWN_FACTS.length]); factI++; beep(500, 0.06); } },
      { x: 275, emoji: "🫖", label: "Share this two-top", fn: () => shareTable("seven") },
      { x: 350, emoji: "📖", label: "Story time with the regulars", fn: () => {
          toast("📖 Story time at Seven Shores: the regulars read a chapter to a circle of kids (and one pup). Everyone claps. Everyone comes back tomorrow.");
          heartBurst(inside.px, IFEET - 120);
          beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
        } },
      { x: 520, emoji: "🎵", label: "Request a song on the jukebox", fn: () => {
          const l = [
            "🎵 Jukebox request: a swingy standard from the Huether's tea-radio era. The whole room sways.",
            "🎵 Someone requests the sticky bun song. It's just humming, but it catches on.",
            "🎵 The jukebox clicks to side B — the Laurel Trail walkers' anthem.",
            "🎵 A busker's tune! The whole cafe claps along on the chorus.",
          ];
          toast(l[factI % l.length]); factI++;
          heartBurst(inside.px, IFEET - 120);
          beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
        } },
      { x: 460, emoji: "☕", label: "Free refill · Uptown hospitality", fn: () => {
          const st = GameAPI.state;
          if (!st.done.refill) {
            st.done.refill = true; GameAPI.save();
            addCoins(1);
            toast("☕ Free refill from the Seven Shores tap — 'Uptown hospitality,' the staff insist. +1 🪙 for the tip jar.");
          } else {
            toast("☕ The refill tap drips happily. Top up and roam.");
            sfx.hit();
          }
        } },
      { x: 585, emoji: "🥮", label: "Sticky buns to go · 2 🪙", fn: () => {
          if (st.coins < 2) { toast("Not enough coins for buns — the counter games earn more!"); sfx.miss(); return; }
          spend(2); st.buns++; GameAPI.save(); updateHUD(); sfx.buy();
          toast("Sticky buns to go! 🥮 Gift one to any Uptown local!");
        } },
      { x: 625, emoji: "🍫", label: "Sip hot chocolate", fn: () => {
          if (!st.done.hotChoc) {
            st.done.hotChoc = true; GameAPI.save();
            addCoins(2);
            toast("🍫 Hot chocolate at Seven Shores with a mountain of marshmallows. The regulars toast you. +2 🪙 — 'for the marshmallow budget.'");
          } else {
            const l = ["🍫 Second hot chocolate? At Seven Shores that's called 'doing inventory.'", "🍫 The marshmallows arrange themselves into a heart. Nobody knows how.", "🍫 Cocoa weather outside — the window seat is fully booked by mugs."];
            toast(l[factI % l.length]); factI++;
          }
        } },
      { x: 690, emoji: "☕", label: "Order at the counter", fn: openSeven },
    ];
  }

