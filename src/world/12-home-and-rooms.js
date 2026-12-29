    rerenderInside();
          checkHolidayTrophy();
          return;
        }
        /* round 266: in NYE week the tree counts down with the house */
        if (nyeCountdown() !== null) {
          toast("🎄 Admiring the tree in New Year's week — every bauble from every year of the street, and someone has hung one fresh ornament for the year that's about to wrap. The glowstick stays. It has tenure.");
        } else {
          const l = ["🎄 The tree sparks politely. Someone stuck a glowstick in the star once. It stays.", "🎄 Under the tree: three gifts, one bike with training wheels, and a sock for the pup. Priorities.", "🎄 The tree hums faintly festive. It's fine. Probably fine."];
          toast(l[gardenI % l.length]); gardenI++;
        }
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
      spot(380, "🎨", "Mix a new colour", "🎨 Emy squeezes out a new colour on the palette: 'Uptown Waterloo in October.' The maple leaves approved the mixture on first sniff."),
      spot(640, "🖼️", "Hang the week's work", "🖼️ The week's paintings go on the line by the window — seven canvases and one that is only, so far, a very confident smear. It hangs."),
      spot(130, "🎨", "Line up the paint tubes", "🎨 Emy's paint tubes stand in rainbow order by the easel — cadmium yellow first, 'because it's the colour of Uptown at 4 pm.' The lineup takes one minute and is worth it."), /* round 101 */
      ...(nyeCountdown() !== null ? [spot(570, "🎆", "Sketch the countdown", "🎆 Emy starts sketching the fireworks she plans to paint on New Year's Eve — one burst in 'Uptown Waterloo Gold,' one in 'Carnegie Green.' The easel stands by, ready for December 31st.")] : []), /* round 271 */
    ];
    if (id === "vilda") return [
      spot(320, "🎸", "Strum the guitar", "🎸 Vilda strums three chords and declares the next song 'basically finished.' The guitar agrees."),
      spot(520, "🎹", "Play the keyboard", "🎹 The keyboard plays a wobbly scale that somehow turns into the theme song of your day. 10/10."),
      spot(150, "📝", "Scribble a song title", "📝 Vilda scribbles a song title on the notepad by the door: 'The Water Tower Shuffle.' It gets demoed twice before dinner. Both takes go on the family mixtape."),
      spot(660, "🥁", "Tap out the drum machine", "🥁 The drum machine counts in with four polite clicks, then Vilda finds the pocket. The neighbours tap along through the floor. It counts as a duet."),
      spot(420, "🎧", "Play back yesterday's demo", "🎧 Vilda plays yesterday's demo back on the laptop speaker. The bridge is better than she remembered. She records one more take and names the file 'final_FINAL_v3'."), /* round 101 */
      ...(nyeCountdown() !== null ? [spot(590, "🎸", "Tune up for the countdown", "🎸 Vilda tunes up for the New Year's Eve living-room set — one song that ends exactly at midnight. She has tested it twice. It is basically finished.")] : []), /* round 271 */
    ];
    if (id === "athena") return [
      spot(130, "📚", "Pick a shelf book", "📚 Athena pulls a dragon-and-dog story off the shelf. 'This one's a classic,' she says, already three chapters deep."),
      spot(330, "⚽", "Nudge the soccer ball", "⚽ The soccer ball rolls into a goal made of two school shoes. The rebound keeper (a sock) makes the save."),
      spot(520, "🐉", "Start the next dragon adventure", "🐉 Page one of the next dragon adventure: the dragon has lost its roar and is borrowing the cat's purr. The cat is not amused. The book is glowing."),
      spot(660, "🧦", "Retire the sock keeper", "🧦 The rebound keeper (a sock) has made 400 saves in service. It is retired to the shelf of honour with full Uptown honours. The new keeper is a mitten. It has potential."),
      spot(230, "👟", "Lace up the soccer cleats", "👟 Athena laces up the soccer cleats by the door, toes in, ready to run. The grass stains on them are championship-grade."), /* round 101 */
      ...(nyeCountdown() !== null ? [spot(425, "🐉", "Read ahead to January 1st", "🐉 Athena reads ahead in the dragon adventure — the chapter where the dragon learns to roar again. It is timed for New Year's Day. Coincidence. Completely a coincidence.")] : []), /* round 271 */
    ];
    if (id === "bath2") return [
      spot(420, "🛁", "Test the oval tub", "🛁 The oval tub at 85 Albert: deep, warm, and officially designated 'the good bath.' Bubbles are family property."),
      spot(130, "🚿", "Try the rain shower", "🚿 The shower runs like gentle rain on Waterloo Park. Somebody left the duck on the shelf. The duck stays."),
      spot(250, "🪞", "Draw in the steam-mirror", "🪞 Someone has drawn a little sailboat in the steam on the mirror. The hull reads 'S.S. Albert St.' It sets off on its second voyage the moment the steam clears."),
      spot(600, "🫧", "Blow a bubble cluster", "🫧 The oval tub produces a bubble cluster the size of the pup. It lasts exactly as long as the 'ooh' does. The duck supervises the cleanup."), /* round 99 */
      ...(nyeCountdown() !== null ? [spot(335, "🦆", "Bubble the year out", "🦆 In New Year's week the oval tub runs one last family soak of the year — the duck is promoted to official countdown supervisor, and the bubbles are let go one by one, like wishes.")] : []), /* round 273 */
    ];
    if (id === "laundry") return [
      spot(150, "🧺", "Check the laundry", "🧺 Laundry day at 85 Albert: the dryer hums a warm little tune and every towel comes out smelling like Uptown sunshine."),
      spot(410, "👕", "Fold a stack", "👕 You fold a mountain of towels into cubes so neat the family stares. Socks remain unmanaged. As intended."),
      spot(262, "🪟", "Look out the laundry window", "🪟 From the laundry window at 85 Albert: Albert Street rooftops, a sparrow on the wire, and the whole slow afternoon of Uptown."),
      spot(620, "🧦", "Man the drying rack", "🧦 The drying rack does its quiet work in the window light. One sock has escaped to become a legend."),
      spot(336, "🧦", "Match a sock to its pair", "🧦 The sock drawer at 85 Albert: one orphan sock is finally matched to its pair after three weeks of solitary service. They go back to duty together."), /* round 104 */
      ...(nyeCountdown() !== null ? [spot(515, "🧺", "Fold the New Year's outfits", "🧺 The laundry room folds the New Year's outfits into neat stacks — and one lucky sock is assigned to the countdown, pending performance review.")] : []), /* round 273 */
    ];
    if (id === "bedroom") return [
      spot(240, "🛏️", "Make the bed", "🛏️ The bed at 85 Albert gets the hospital-corner treatment. Sleep: officially scheduled."),
      spot(385, "🌆", "Look out over King Street", "🌆 From our bedroom window: King Street rooftops, the water tower, and the whole slow sparkle of Uptown Waterloo."),
      spot(540, "⏰", "Wind the clock radio", "⏰ The clock radio gets wound and starts humming a morning playlist from another decade. Alex and Stella agree, unanimously, on 'not yet.' The radio respects the veto."),
      spot(660, "🛌", "Deploy the extra blanket", "🛌 The extra blanket lives in the bottom drawer, folded like a flag. Deployment authorized. This is what blanket emergencies are for — and there is always one."),
      spot(310, "📖", "Add a line to the dream journal", "📖 The dream journal on the nightstand gets one more line: 'Uptown, but the fountain is chocolate.' Alex votes yes. The fountain is duly unimpressed."), /* round 104 */
      ...(nyeCountdown() !== null ? [spot(462, "🌆", "Plan the countdown from the window", "🌆 From our bedroom window in New Year's week: King Street already twinkling, the water tower standing guard. Alex and Stella agree on one thing — the countdown plan goes on the fridge tomorrow.")] : []), /* round 272 */
      ...(winterlooCountdown() !== null ? [spot(462, "🎪", "Watch the uptown Winterloo prep", "🎪 From the bedroom window, uptown is getting festival-ready for Winterloo 2027 — Saturday, January 23, uptown-wide. Alex and Stella agree on one thing: ice-carving demonstration, the rink, and hot chocolate — in that order.")] : []), /* round 353 */
    ];
    if (id === "alex") return [
      spot(210, "🖥️", "Check Alex's desk", "🖥️ Alex's office: one monitor, one cold-coffee rescue mission, and a to-do list that respects the coffee more."),
      spot(420, "✅", "Cross something off the to-do list", "✅ Alex crosses something off the to-do list with excessive satisfaction. The pen does a little victory lap. Two items remain, both 'urgent-ish.'"),
      spot(600, "🪴", "Water the desk plant", "🪴 The desk plant at 85 Albert has grown one whole new leaf since last week's watering. Alex names it 'Progress' and refuses to explain further."),
      spot(700, "📎", "Staple one document, triumphantly", "📎 Alex staples one document with the seriousness of a courtroom stapling. The staple is perfect. The document is impressed. The to-do list forgives one item."), /* round 99 */
      ...(nyeCountdown() !== null ? [spot(315, "✅", "Refile the to-do list", "✅ Alex re-files the to-do list for the New Year — December 31 goes in the 'celebrate' column, and it is by far the largest item on it.")] : []), /* round 272 */
    ];
    if (id === "stella") return [
      spot(210, "💻", "Peek at Stella's desk", "💻 Stella's office: laptop open to 'Uptown ideas #47,' a blooming plant, and a very supportive book stack."),
      spot(420, "✏️", "Sketch Uptown ideas #48", "✏️ Stella sketches Uptown ideas #48: a gondola across the Public Square fountain in winter. 'It's for next year,' she says. The fountain pretends not to hear."),
      spot(600, "📚", "Pull a book from the support stack", "📚 The support stack leans in sympathetically as a book comes off it. Stella reads two pages under the desk lamp and underlines one sentence twice. The sentence underlines back."),
      spot(700, "🖼️", "Pin idea #48 to the board", "🖼️ Idea #48 — the winter gondola — goes on the board with one pushpin and two pieces of tape. The board now holds 48 ideas and zero doubt."), /* round 99 */
      ...(nyeCountdown() !== null ? [spot(315, "✏️", "Sketch Uptown ideas #49", "✏️ Stella sketches Uptown ideas #49: countdown confetti made of maple leaves. 'It's for next year,' she says. Idea #48 pretends not to have heard.")] : []), /* round 272 */
    ];
    if (id === "bath3") return [
      spot(390, "🚿", "Our bathroom tour", "🚿 Our bathroom at 85 Albert: glass shower, big mirror, towels folded like little Uptown flags."),
      spot(150, "💧", "Test the shower pressure", "💧 The shower at 85 Albert runs like Waterloo Park rain on a July afternoon. The squeegee lives here now; it has opinions about mirrors."),
      spot(715, "🧺", "Stack the good towels", "🧺 The good towels live on the stool — folded into squares sharp enough to cut Uptown cake. Nobody uses the scratchy ones. Nobody."),
      spot(560, "🪥", "Line up the toothbrushes", "🪥 The toothbrushes stand in a neat row by the sink — each one a different colour, none of them touching. Order at 85 Albert, one small cup at a time."),
      spot(475, "🎤", "Sing in the shower", "🎤 The shower at 85 Albert doubles as the best acoustics in Waterloo. One song, fully drenched, zero regrets. The squeegee listens respectfully."), /* round 104 */
      ...(nyeCountdown() !== null ? [spot(270, "🛁", "Fold the New Year's towels", "🛁 The good towels in our bathroom get folded into party hats for New Year's week. Nobody complains. This is the 85 Albert standard.")] : []), /* round 272 */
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
      { x: 230, emoji: "📌", label: "Read the community board", fn: () => {
        /* round 276: in NYE week the Seven Shores board pins the countdown beside the bun news */
        if (nyeCountdown() !== null) {
          toast("📌 The Seven Shores board in New Year's week: sticky buns in-house every day, same as ever — plus the week's big pin: countdown at the Public Square rink at 6, uptown's moving to Crown Bar & Social at 9.");
          beep(500, 0.06);
          return;
        }
        toast(UPTOWN_FACTS[factI % UPTOWN_FACTS.length]); factI++; beep(500, 0.06);
      } },
      { x: 275, emoji: "🫖", label: "Share this two-top", fn: () => shareTable("seven") },
      { x: 350, emoji: "📖", label: "Story time with the regulars", fn: () => {
          /* round 325: New Year's week picks the chapter */
          if (nyeCountdown() !== null) {
            toast("📖 New Year's week story time at Seven Shores: the regulars read the chapter where the new year begins — a circle of kids, one pup, and everyone agrees the next chapter starts at midnight.");
            heartBurst(inside.px, IFEET - 120);
            beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.07);
            return;
          }
          toast("📖 Story time at Seven Shores: the regulars read a chapter to a circle of kids (and one pup). Everyone claps. Everyone comes back tomorrow.");
          heartBurst(inside.px, IFEET - 120);
          beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
        } },
      { x: 520, emoji: "🎵", label: "Request a song on the jukebox", fn: () => {
          const l = [
            /* round 325: in NYE week the jukebox takes one more request */
            ...(nyeCountdown() !== null ? ["🎵 New Year's week jukebox request: the whole cafe picks the same song — one that ends exactly at midnight. The jukebox, for once, agrees with everyone."] : []),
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
          } else if (nyeCountdown() !== null) {
            /* round 326: New Year's week — the marshmallows make one more heart */
            toast("🍫 New Year's week hot chocolate at Seven Shores: the marshmallows arrange themselves into a heart, and the regulars toast you — because in Uptown, every cup is a countdown in a mug.");
          } else {
            const l = ["🍫 Second hot chocolate? At Seven Shores that's called 'doing inventory.'", "🍫 The marshmallows arrange themselves into a heart. Nobody knows how.", "🍫 Cocoa weather outside — the window seat is fully booked by mugs."];
            toast(l[factI % l.length]); factI++;
          }
        } },
      { x: 690, emoji: "☕", label: "Order at the counter", fn: openSeven },
    ];
  }

