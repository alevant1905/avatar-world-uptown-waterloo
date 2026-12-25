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

  /* ================= round 66: the rest of 85 Albert St ================= */
  const upPlank = `<path d="M0 530 h780 M0 590 h780" stroke="rgba(0,0,0,.09)" stroke-width="2.5"/>`;
  function upShell(wall, floorC) {
    return `<rect width="780" height="470" fill="${wall}"/><rect y="470" width="780" height="170" fill="${floorC}"/>${upPlank}<rect y="464" width="780" height="8" fill="rgba(0,0,0,.12)"/><rect y="0" width="780" height="9" fill="rgba(0,0,0,.10)"/><rect y="9" width="780" height="3" fill="rgba(255,255,255,.30)"/>`;
  }
  function upDoor(dx, dw, name, col, emoji) {
    const pw = Math.min(dw - 8, 68);
    return `<g><rect x="${dx}" y="180" width="${dw}" height="290" rx="8" fill="${col}" stroke="rgba(0,0,0,.22)" stroke-width="4"/><rect x="${dx + 12}" y="198" width="${dw - 24}" height="96" rx="6" fill="rgba(255,255,255,.28)"/><circle cx="${dx + dw - 14}" cy="345" r="5" fill="#ffd23e"/><rect x="${dx + dw / 2 - pw / 2}" y="152" width="${pw}" height="20" rx="5" fill="#fffdf5" stroke="#d9c4a4" stroke-width="2"/><text x="${dx + dw / 2}" y="166" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9.5" fill="#5d4433">${name}</text><text x="${dx + dw / 2}" y="336" text-anchor="middle" font-size="24">${emoji}</text></g>`;
  }
  function upStairs() {
    return `<g><rect x="692" y="326" width="9" height="144" fill="#7a5c48"/><rect x="748" y="326" width="9" height="144" fill="#7a5c48"/><path d="M692 336 Q725 314 757 336" stroke="#7a5c48" stroke-width="7" fill="none"/><path d="M684 470 h96" stroke="#5d4433" stroke-width="7"/><path d="M700 380 h50 M700 420 h50" stroke="#8a6a48" stroke-width="5"/></g>`;
  }
  function upWin(wx, wy, ww, wh) {
    const st = GameAPI.state, night = st.night;
    return `<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" rx="8" fill="#fff" stroke="#d9c4a4" stroke-width="6"/><rect x="${wx + 8}" y="${wy + 8}" width="${ww - 16}" height="${wh - 16}" fill="${night ? "#2b3a67" : "#cfe8f7"}"/>${night ? `<circle cx="${wx + ww - 30}" cy="${wy + 26}" r="9" fill="#fff8d6"/>` : `<ellipse cx="${wx + 34}" cy="${wy + 28}" rx="18" ry="7" fill="#fff" opacity=".9"/>`}<path d="M${wx + ww / 2} ${wy + 8} v${wh - 16}" stroke="#fff" stroke-width="4"/><rect x="${wx + 8}" y="${wy + wh - 50}" width="${ww - 16}" height="42" fill="${st.winter ? "#eef5fb" : night ? "#243055" : "#8fd07c"}"/>`;
  }

  /* second floor — the girls' rooms + washroom + laundry */
  function up2Svg() {
    return `${upShell("#f9e3ea", "#d9a066")}
    <text x="390" y="44" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="22" fill="#b04a80">THE GIRLS' FLOOR</text>
    <text x="390" y="66" text-anchor="middle" font-family="Arial" font-size="12" fill="#c97aa8">EMY ✦ VILDA ✦ ATHENA — 85 ALBERT ST</text>
    ${upDoor(110, 96, "EMY", "#7fd0c8", "🎨")}
    ${upDoor(250, 96, "VILDA", "#b89ae0", "🎵")}
    ${upDoor(390, 96, "ATHENA", "#8ab8e8", "📚")}
    ${upDoor(530, 84, "WASHROOM", "#cfe0ea", "🛁")}
    ${upDoor(636, 60, "LAUNDRY", "#e8dcc8", "🧺")}
    ${upStairs()}
    <ellipse cx="390" cy="585" rx="180" ry="16" fill="rgba(176,74,128,.12)"/>
    <ellipse cx="390" cy="585" rx="130" ry="11" fill="none" stroke="rgba(176,74,128,.25)" stroke-width="3"/>
    <!-- round 143: the girls' landing gets a toy basket, a chess table, cushions & a backpack -->
    <g transform="translate(230 545)"><!-- the toy basket -->
      <path d="M-30 0 h60 l-6 -34 h-48 Z" fill="#c89b6c" stroke="#a9825e" stroke-width="3"/>
      <path d="M-28 -12 h56 M-26 -24 h52" stroke="#a9825e" stroke-width="2"/>
      <circle cx="-14" cy="-38" r="8" fill="#e5533d"/><rect x="2" y="-44" width="12" height="12" rx="2" fill="#4361ee"/><rect x="16" y="-40" width="10" height="8" rx="2" fill="#ffd166"/>
    </g>
    <g transform="translate(380 545)"><!-- the chess table, mid-game -->
      <rect x="-40" y="-34" width="80" height="10" rx="4" fill="#8a5a44"/><rect x="-34" y="-24" width="8" height="24" fill="#6b4230"/><rect x="26" y="-24" width="8" height="24" fill="#6b4230"/>
      <rect x="-22" y="-44" width="44" height="10" rx="2" fill="#f2ead6" stroke="#5d4433" stroke-width="1.5"/>
      ${[-18, -6, 6].map((cx) => `<rect x="${cx}" y="-42" width="6" height="4" fill="#2b2d42"/>`).join("")}
      <circle cx="-10" cy="-48" r="3" fill="#2b2d42"/><circle cx="8" cy="-48" r="3" fill="#e5533d"/>
    </g>
    <g transform="translate(500 562)"><!-- floor cushions -->
      <ellipse cx="-16" cy="-8" rx="22" ry="10" fill="#06d6a0" opacity=".85"/><ellipse cx="18" cy="-6" rx="20" ry="9" fill="#ffd166" opacity=".85"/>
    </g>
    <g transform="translate(630 545)"><!-- the backpack, recently emptied -->
      <rect x="-16" y="-40" width="32" height="40" rx="8" fill="#e0576e"/><rect x="-10" y="-24" width="20" height="14" rx="4" fill="#ffd166"/>
      <path d="M-16 -36 q-8 -14 4 -18 M16 -36 q8 -14 -4 -18" stroke="#c94358" stroke-width="3" fill="none"/>
    </g>
    <g><path d="M52 470 q-8 -30 6 -50 q4 24 10 30 q-4 -30 12 -40 q6 26 2 44 Z" fill="#5fae54"/><rect x="48" y="466" width="36" height="24" rx="5" fill="#b04a80"/></g>
    <rect x="388" y="0" width="4" height="26" fill="#7a5c48"/><circle cx="390" cy="40" r="13" fill="#fff6d8" stroke="#d9c4a4" stroke-width="3"/><circle cx="390" cy="40" r="24" fill="#ffe9a0" opacity=".25"/>`;
  }

  /* third floor — our bedroom, two offices, our bathroom */
  function up3Svg() {
    return `${upShell("#f3ede0", "#c89b6c")}
    <text x="390" y="44" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="22" fill="#7a5c48">ALEX &amp; STELLA'S FLOOR</text>
    <text x="390" y="66" text-anchor="middle" font-family="Arial" font-size="12" fill="#a9825e">OUR ROOM ✦ TWO OFFICES ✦ OUR BATHROOM</text>
    ${upDoor(110, 96, "OUR ROOM", "#e8b8c8", "🛏️")}
    ${upDoor(250, 96, "ALEX", "#9ab8d8", "🖥️")}
    ${upDoor(390, 96, "STELLA", "#e8a8c8", "💻")}
    ${upDoor(530, 84, "BATHROOM", "#cfe0ea", "🚿")}
    ${upStairs()}
    <ellipse cx="390" cy="585" rx="180" ry="16" fill="rgba(122,92,72,.14)"/>
    <g><rect x="46" y="430" width="60" height="40" rx="6" fill="#8a5a44"/><rect x="52" y="414" width="48" height="16" rx="4" fill="#a9825e"/><circle cx="62" cy="450" r="3" fill="#ffd23e"/><circle cx="90" cy="450" r="3" fill="#ffd23e"/></g>
    <!-- round 141: the landing gets a reading nook, a runner rug & a peace lily -->
    <g><!-- the runner rug --><rect x="300" y="512" width="290" height="58" rx="12" fill="#b04a80" opacity=".26"/><rect x="312" y="520" width="266" height="42" rx="9" fill="none" stroke="#b04a80" stroke-width="2.5" opacity=".32"/></g>
    <g transform="translate(190 530)"><!-- the reading nook: armchair, cushion & floor lamp -->
      <rect x="-46" y="-46" width="92" height="46" rx="12" fill="#7a5c8a"/>
      <rect x="-56" y="-66" width="20" height="66" rx="9" fill="#684d76"/><rect x="36" y="-66" width="20" height="66" rx="9" fill="#684d76"/>
      <rect x="-38" y="-72" width="76" height="32" rx="10" fill="#8d6da0"/>
      <rect x="-24" y="-58" width="34" height="22" rx="7" fill="#ffd166"/>
      <rect x="-30" y="-50" width="22" height="8" rx="2" fill="#4361ee" transform="rotate(-6 -19 -46)"/>
    </g>
    <g transform="translate(272 530)"><rect x="-3" y="-96" width="6" height="96" fill="#5d4433"/><path d="M-20 -96 h40 l-8 -26 h-24 Z" fill="#ffd166"/><ellipse cx="0" cy="2" rx="16" ry="4" fill="#5d4433"/></g>
    <g transform="translate(630 520)"><path d="M0 -10 q-16 -30 -4 -52 q10 18 8 44 q2 -34 18 -44 q6 26 -8 52 Z" fill="#5fae54"/><rect x="-16" y="-12" width="32" height="26" rx="5" fill="#c96a4b"/></g>
    <rect x="388" y="0" width="4" height="26" fill="#7a5c48"/><circle cx="390" cy="40" r="13" fill="#fff6d8" stroke="#d9c4a4" stroke-width="3"/><circle cx="390" cy="40" r="24" fill="#ffe9a0" opacity=".25"/>`;
  }

  /* basement rec room */
  function baseSvg() {
    return `${upShell("#8a7a9a", "#b07f4f")}
    <rect x="0" y="30" width="780" height="14" fill="#5d4f6b"/><rect x="120" y="0" width="16" height="44" fill="#5d4f6b"/><rect x="380" y="0" width="16" height="44" fill="#5d4f6b"/><rect x="640" y="0" width="16" height="44" fill="#5d4f6b"/>
    <text x="390" y="84" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="22" fill="#fffdf5">REC ROOM ✦ BASEMENT</text>
    <text x="390" y="106" text-anchor="middle" font-family="Arial" font-size="12" fill="#d9cde8">85 ALBERT ST — SHH, MOVIE NIGHT IN PROGRESS</text>
    <g><rect x="180" y="400" width="240" height="26" rx="10" fill="#2f6b4f" stroke="#1e4a35" stroke-width="4"/><rect x="196" y="426" width="16" height="60" fill="#5d4433"/><rect x="388" y="426" width="16" height="60" fill="#5d4433"/><circle cx="204" cy="412" r="6" fill="#1e4a35"/><circle cx="400" cy="412" r="6" fill="#1e4a35"/><circle cx="300" cy="408" r="7" fill="#e5533d"/><circle cx="330" cy="414" r="7" fill="#ffd166"/><circle cx="262" cy="414" r="7" fill="#4361ee"/><path d="M180 404 h240" stroke="#fff" stroke-width="2" opacity=".35"/></g>
    <rect x="480" y="330" width="90" height="140" rx="8" fill="#4361ee" stroke="#2b3f9e" stroke-width="4"/><rect x="492" y="346" width="66" height="44" rx="4" fill="#1d2433"/><circle cx="508" cy="412" r="6" fill="#ef476f"/><circle cx="528" cy="412" r="6" fill="#ffd166"/><rect x="540" y="404" width="20" height="8" rx="3" fill="#9aa2b5"/><text x="525" y="332" text-anchor="middle" font-size="11" font-weight="bold" fill="#ffd166" font-family="Arial">ARCADE</text>
    <g><rect x="560" y="452" width="110" height="52" rx="18" fill="#e0576e"/><path d="M572 452 q42 -26 86 0" fill="#c94358"/></g>
    <rect x="40" y="300" width="110" height="70" rx="6" fill="#2b2d42"/><rect x="48" y="308" width="94" height="54" rx="3" fill="#31427a"/><path d="M58 344 q12 -14 24 0 q12 -14 24 0 q12 -14 24 0" stroke="#7fc8e8" stroke-width="3" fill="none" opacity=".8"/><rect x="86" y="370" width="18" height="12" fill="#1d2433"/>
    <g><rect x="40" y="420" width="150" height="50" rx="12" fill="#5a6273"/><rect x="34" y="404" width="22" height="66" rx="10" fill="#4a5263"/><rect x="174" y="404" width="22" height="66" rx="10" fill="#4a5263"/><rect x="70" y="428" width="40" height="30" rx="8" fill="#e8a13c"/><rect x="120" y="428" width="40" height="30" rx="8" fill="#06d6a0"/></g>
    <rect x="620" y="200" width="120" height="8" rx="3" fill="#5d4f6b"/><rect x="632" y="172" width="12" height="28" rx="2" fill="#e5533d"/><rect x="648" y="176" width="12" height="24" rx="2" fill="#4361ee"/><rect x="664" y="170" width="12" height="30" rx="2" fill="#06d6a0"/><rect x="680" y="178" width="12" height="22" rx="2" fill="#ffd166"/><rect x="696" y="174" width="12" height="26" rx="2" fill="#9a68e0"/>
    <!-- round 137: movie night, properly -->
    <g><!-- the projector hung from the ceiling beam --><rect x="344" y="44" width="10" height="14" fill="#2b2d42"/><rect x="336" y="58" width="26" height="12" rx="3" fill="#2b2d42"/><circle cx="349" cy="64" r="3" fill="#4cc9f0"/><path d="M349 70 L262 124 L436 124 Z" fill="rgba(255,240,200,.09)"/></g>
    <g><!-- the screen above the pool table --><rect x="240" y="124" width="220" height="140" rx="6" fill="#1d2433" stroke="#0f1420" stroke-width="5"/><rect x="252" y="136" width="196" height="100" rx="3" fill="#31427a"/><circle cx="300" cy="168" r="15" fill="#ffd166"/><path d="M252 236 q40 -34 80 -8 q44 -30 76 8 Z" fill="#2f6b4f"/><path d="M368 156 q6 -6 12 0 M386 164 q6 -6 12 0" stroke="#fffdf5" stroke-width="1.6" fill="none" opacity=".7"/><text x="350" y="255" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#ffd166">TONIGHT: UPTOWN WATERLOO ✦ THE MOVIE</text></g>
    <g><!-- the wall clock --><circle cx="196" cy="152" r="15" fill="#fffdf5" stroke="#5d4f6b" stroke-width="4"/><path d="M196 152 V142 M196 152 L204 156" stroke="#2b2d42" stroke-width="2.5"/><circle cx="196" cy="152" r="1.8" fill="#2b2d42"/></g>
    <g><!-- the movie poster over the TV --><rect x="52" y="146" width="84" height="116" rx="4" fill="#fffdf5" stroke="#5d4f6b" stroke-width="3"/><circle cx="94" cy="182" r="18" fill="none" stroke="#8a7a9a" stroke-width="4"/><circle cx="94" cy="182" r="4" fill="#8a7a9a"/><path d="M94 160 v-6 M94 204 v6 M72 182 h-6 M116 182 h6" stroke="#8a7a9a" stroke-width="3"/><text x="94" y="220" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#5d4f6b">NOW SHOWING</text><text x="94" y="234" text-anchor="middle" font-family="Arial" font-size="7" fill="#8a7a9a">85 ALBERT ST · HOME EDITION</text><text x="94" y="252" text-anchor="middle" font-size="10">🎬</text></g>
    <g><!-- string lights over the door corners --><path d="M0 108 q48 16 96 0" stroke="#5d4f6b" stroke-width="2" fill="none"/><path d="M684 108 q48 16 96 0" stroke="#5d4f6b" stroke-width="2" fill="none"/>${[[24, 116, "#ffd166"], [48, 121, "#ef476f"], [72, 116, "#4cc9f0"], [708, 116, "#06d6a0"], [732, 121, "#ffd166"], [756, 116, "#9a68e0"]].map(([bx, by, bc]) => `<circle cx="${bx}" cy="${by}" r="3.5" fill="${bc}"/>`).join("")}</g>
    <g><!-- the snack fridge between pool & arcade --><rect x="430" y="352" width="42" height="118" rx="6" fill="#dfe8ec" stroke="#9aa2b5" stroke-width="4"/><rect x="434" y="358" width="34" height="52" rx="3" fill="#cfe8f7"/>${[0, 1, 2].map((i) => `<rect x="${437 + i * 10}" y="364" width="7" height="16" rx="2" fill="${["#e5533d", "#06d6a0", "#ffd166"][i]}"/>`).join("")}<rect x="462" y="368" width="4" height="20" rx="2" fill="#9aa2b5"/><rect x="434" y="418" width="34" height="46" rx="3" fill="#cfe8f7"/><path d="M434 440 h34" stroke="#9aa2b5" stroke-width="2"/><rect x="462" y="424" width="4" height="16" rx="2" fill="#9aa2b5"/><text x="451" y="482" text-anchor="middle" font-family="Arial" font-size="6" fill="#fffdf5" opacity=".8">SODA</text></g>
    <g><!-- board-game crates under the book shelf --><rect x="624" y="236" width="112" height="52" rx="4" fill="#7a5c48" stroke="#5d4433" stroke-width="3"/>${["#e5533d", "#4361ee", "#06d6a0", "#ffd166"].map((c, i) => `<rect x="${632 + i * 24}" y="${246 + (i % 2) * 6}" width="14" height="${32 - (i % 2) * 6}" rx="2" fill="${c}"/>`).join("")}<text x="680" y="302" text-anchor="middle" font-family="Arial" font-size="7" fill="#fffdf5" opacity=".85">GAME NIGHT: FRIDAY</text></g>
    <ellipse cx="300" cy="560" rx="130" ry="14" fill="rgba(31,74,53,.12)"/>
    ${upStairs()}`;
  }

  /* round 66: room switchboard for the upper floors */
  function roomSvg(id) {
    if (id === "emy") return emyRoomSvg();
    if (id === "vilda") return vildaRoomSvg();
    if (id === "athena") return athenaRoomSvg();
    if (id === "bath2") return bath2Svg();
    if (id === "laundry") return laundrySvg();
    if (id === "bedroom") return bedroom3Svg();
    if (id === "alex") return office3Svg("ALEX", "#9ab8d8");
    if (id === "stella") return office3Svg("STELLA", "#e8a8c8");
    if (id === "bath3") return bath3Svg();
    return up2Svg();
  }

  function emyRoomSvg() {
    return `${upShell("#dff3f0", "#d9a066")}
    <text x="390" y="44" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="20" fill="#2f8a80">EMY'S ROOM ✦ THE ARTIST</text>
    ${upWin(56, 96, 130, 150)}
    <g><rect x="430" y="386" width="160" height="84" rx="8" fill="#8a5a44"/><rect x="436" y="364" width="148" height="56" rx="10" fill="#7fd0c8"/><rect x="436" y="398" width="148" height="44" rx="8" fill="#4fb8ae"/><rect x="560" y="322" width="14" height="148" rx="5" fill="#6b4230"/><rect x="444" y="368" width="50" height="28" rx="8" fill="#fffdf5" stroke="#e8dcc8" stroke-width="2"/><path d="M452 402 h120 M452 418 h120" stroke="#3aa89e" stroke-width="3" opacity=".6"/></g>
    <g><path d="M212 470 L242 330 L272 470" stroke="#8a5a44" stroke-width="8" fill="none"/><path d="M242 330 L242 470" stroke="#8a5a44" stroke-width="5"/><rect x="214" y="336" width="86" height="66" rx="4" fill="#fffdf5" stroke="#6b4230" stroke-width="4"/><path d="M224 386 q16 -26 30 -8 q12 -20 30 4" stroke="#e5533d" stroke-width="4" fill="none"/><circle cx="240" cy="352" r="8" fill="#ffd166"/><rect x="208" y="404" width="98" height="8" rx="3" fill="#6b4230"/><rect x="238" y="396" width="26" height="8" rx="3" fill="#4361ee"/></g>
    <g><rect x="330" y="436" width="54" height="34" rx="5" fill="#c89b6c"/><rect x="338" y="416" width="10" height="22" rx="3" fill="#ef476f"/><rect x="352" y="412" width="10" height="26" rx="3" fill="#4361ee"/><rect x="366" y="418" width="10" height="20" rx="3" fill="#06d6a0"/></g>
    <path d="M640 190 q40 -44 80 0" stroke="#e5533d" stroke-width="8" fill="none"/><path d="M648 190 q32 -34 64 0" stroke="#ffd166" stroke-width="8" fill="none"/><path d="M656 190 q24 -24 48 0" stroke="#4361ee" stroke-width="8" fill="none"/>
    <rect x="646" y="196" width="68" height="40" rx="4" fill="#fffdf5" stroke="#8a5a44" stroke-width="3"/><text x="680" y="222" text-anchor="middle" font-size="18">🎨</text>
    <ellipse cx="390" cy="586" rx="150" ry="15" fill="rgba(47,138,128,.14)"/>`;
  }

  function vildaRoomSvg() {
    return `${upShell("#efe0f7", "#d9a066")}
    <text x="390" y="44" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="20" fill="#7b4fc0">VILDA'S ROOM ✦ THE MUSICIAN</text>
    ${upWin(590, 96, 130, 150)}
    <g><rect x="80" y="386" width="160" height="84" rx="8" fill="#8a5a44"/><rect x="86" y="364" width="148" height="56" rx="10" fill="#b89ae0"/><rect x="86" y="398" width="148" height="44" rx="8" fill="#9a68e0"/><rect x="76" y="322" width="14" height="148" rx="5" fill="#6b4230"/><rect x="94" y="368" width="50" height="28" rx="8" fill="#fffdf5" stroke="#e8dcc8" stroke-width="2"/></g>
    <g transform="translate(320 470)"><ellipse cx="0" cy="-40" rx="26" ry="34" fill="#c96a4b"/><circle cx="0" cy="-40" r="9" fill="#5d4433"/><rect x="-4" y="-128" width="8" height="62" rx="3" fill="#8a5a44"/><rect x="-7" y="-138" width="14" height="14" rx="3" fill="#5d4433"/><path d="M-14 -66 q14 10 28 0" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/></g>
    <g><rect x="430" y="420" width="180" height="16" rx="5" fill="#2b2d42"/><rect x="436" y="424" width="168" height="8" rx="2" fill="#fffdf5"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${438 + i * 14}" y="424" width="2" height="8" fill="#2b2d42"/>`).join("")}${[4, 5, 9, 10].map((k) => `<rect x="${438 + k * 14 + 9}" y="424" width="8" height="5" fill="#2b2d42"/>`).join("")}<path d="M448 436 v34 M592 436 v34" stroke="#5d4433" stroke-width="7"/></g>
    <text x="660" y="300" font-size="22" fill="#7b4fc0">♪</text><text x="690" y="330" font-size="16" fill="#9a68e0">♫</text><text x="636" y="344" font-size="18" fill="#b89ae0">♪</text>
    <rect x="240" y="150" width="80" height="60" rx="4" fill="#fffdf5" stroke="#7b4fc0" stroke-width="3"/><text x="280" y="188" text-anchor="middle" font-size="24">🎵</text>
    <ellipse cx="390" cy="586" rx="150" ry="15" fill="rgba(123,79,192,.13)"/>`;
  }

  function athenaRoomSvg() {
    return `${upShell("#e0ecfa", "#d9a066")}
    <text x="390" y="44" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="20" fill="#3a6ea8">ATHENA'S ROOM ✦ THE BOOKWORM</text>
    ${upWin(320, 96, 130, 150)}
    <g><rect x="560" y="386" width="160" height="84" rx="8" fill="#8a5a44"/><rect x="566" y="364" width="148" height="56" rx="10" fill="#8ab8e8"/><rect x="566" y="398" width="148" height="44" rx="8" fill="#5f96cc"/><rect x="700" y="322" width="14" height="148" rx="5" fill="#6b4230"/><rect x="574" y="368" width="50" height="28" rx="8" fill="#fffdf5" stroke="#e8dcc8" stroke-width="2"/></g>
    <g><rect x="60" y="300" width="170" height="10" rx="4" fill="#6b4230"/>${["#e5533d", "#4361ee", "#06d6a0", "#ffd166", "#9a68e0"].map((c, i) => `<rect x="${70 + i * 30}" y="${268 + (i % 2) * 6}" width="20" height="${36 - (i % 2) * 6}" rx="2" fill="${c}"/>`).join("")}</g>
    <g><rect x="80" y="420" width="140" height="10" rx="4" fill="#c89b6c"/><rect x="88" y="430" width="8" height="40" fill="#8a6a48"/><rect x="204" y="430" width="8" height="40" fill="#8a6a48"/><circle cx="120" cy="404" r="14" fill="#4361ee"/><path d="M106 404 q14 -10 28 0 M120 390 v28" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/><rect x="160" y="398" width="36" height="12" rx="3" fill="#ffd166"/><rect x="164" y="386" width="28" height="12" rx="3" fill="#e5533d"/></g>
    <circle cx="330" cy="548" r="16" fill="#fffdf5" stroke="#2b2d42" stroke-width="2.5"/><path d="M330 534 l7 5 l-3 8 h-8 l-3 -8 Z" fill="#2b2d42"/><path d="M316 544 l8 -3 M344 544 l-8 -3 M322 560 l5 -7 M338 560 l-5 -7" stroke="#2b2d42" stroke-width="2"/>
    <path d="M540 150 l70 0 l-10 18 l10 18 l-70 0 Z" fill="#fffdf5" stroke="#3a6ea8" stroke-width="3"/><text x="575" y="180" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="11" fill="#3a6ea8">READ MORE</text>
    <ellipse cx="390" cy="586" rx="150" ry="15" fill="rgba(58,110,168,.13)"/>`;
  }

  function bath2Svg() {
    let tile = "";
    for (let x = 0; x < 780; x += 60) tile += `<path d="M${x} 0 v470" stroke="rgba(0,0,0,.05)" stroke-width="2"/>`;
    for (let y = 60; y < 470; y += 60) tile += `<path d="M0 ${y} h780" stroke="rgba(0,0,0,.05)" stroke-width="2"/>`;
    return `${upShell("#e8f4f8", "#dfe8ec")}${tile}
    <text x="390" y="44" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="20" fill="#3a7ca8">FAMILY WASHROOM ✦ 2ND FLOOR</text>
    <g><rect x="56" y="160" width="150" height="310" rx="6" fill="#cfe8f2" stroke="#9fc4d8" stroke-width="4"/><rect x="64" y="168" width="60" height="294" fill="rgba(255,255,255,.5)" stroke="#9fc4d8" stroke-width="2"/><path d="M124 168 v294" stroke="#9fc4d8" stroke-width="3"/><circle cx="100" cy="196" r="10" fill="#9aa2b5"/><path d="M100 206 v10" stroke="#9aa2b5" stroke-width="4"/>${Array.from({ length: 6 }, (_, i) => `<circle cx="${92 + (i % 3) * 8}" cy="${228 + Math.floor(i / 3) * 22}" r="2.5" fill="#7fc8e8" opacity=".8"/>`).join("")}<rect x="140" y="300" width="50" height="8" rx="3" fill="#9fc4d8"/><rect x="146" y="284" width="12" height="16" rx="3" fill="#06d6a0"/><rect x="162" y="284" width="12" height="16" rx="3" fill="#ef476f"/></g>
    <g><ellipse cx="420" cy="440" rx="120" ry="46" fill="#fff" stroke="#b8ccd8" stroke-width="5"/><ellipse cx="420" cy="432" rx="100" ry="34" fill="#7fc8e8"/><ellipse cx="420" cy="430" rx="86" ry="26" fill="#a8dcf0" opacity=".8"/><path d="M316 420 q-14 -4 -12 -18 q10 2 14 10" stroke="#9aa2b5" stroke-width="5" fill="none"/><ellipse cx="352" cy="486" rx="10" ry="6" fill="#b8ccd8"/><ellipse cx="488" cy="486" rx="10" ry="6" fill="#b8ccd8"/><path d="M480 402 q30 -14 44 6" stroke="#fff" stroke-width="5" fill="none"/></g>
    <g><rect x="620" y="360" width="110" height="16" rx="6" fill="#fff" stroke="#b8ccd8" stroke-width="3"/><rect x="640" y="376" width="70" height="70" rx="6" fill="#e8f4f8" stroke="#b8ccd8" stroke-width="3"/><ellipse cx="675" cy="360" rx="30" ry="9" fill="#dfeef5"/><circle cx="675" cy="352" r="4" fill="#9aa2b5"/><rect x="632" y="180" width="86" height="110" rx="8" fill="#cfe8f7" stroke="#9fc4d8" stroke-width="4"/><path d="M640 270 q20 -16 40 0 q16 -12 30 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/></g>
    <g><rect x="560" y="200" width="8" height="90" rx="3" fill="#9aa2b5"/><rect x="552" y="210" width="24" height="44" rx="4" fill="#e0576e"/><rect x="552" y="258" width="24" height="30" rx="4" fill="#ffd166"/></g>`;
  }

  function laundrySvg() {
    const st = GameAPI.state;
    return `${upShell("#f2ede2", "#dfe8ec")}
    <text x="390" y="44" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="20" fill="#8a6a48">LAUNDRY ✦ 2ND FLOOR</text>
    <g><rect x="90" y="330" width="120" height="140" rx="10" fill="#fff" stroke="#b8c4cc" stroke-width="4"/><circle cx="150" cy="410" r="38" fill="#cfe8f7" stroke="#9aa2b5" stroke-width="5"/><path d="M126 410 q24 -18 48 0" stroke="#7fc8e8" stroke-width="4" fill="none"/><circle cx="112" cy="352" r="6" fill="#9aa2b5"/><circle cx="134" cy="352" r="6" fill="#9aa2b5"/><rect x="160" y="346" width="36" height="12" rx="4" fill="#06d6a0"/></g>
    <g><rect x="90" y="180" width="120" height="140" rx="10" fill="#fff" stroke="#b8c4cc" stroke-width="4"/><circle cx="150" cy="260" r="38" fill="#f2e2c4" stroke="#9aa2b5" stroke-width="5"/><path d="M130 250 q10 10 20 0 q10 10 20 0" stroke="#c96a4b" stroke-width="3" fill="none"/><circle cx="112" cy="202" r="6" fill="#9aa2b5"/><rect x="140" y="196" width="56" height="12" rx="4" fill="#e8a13c"/></g>
    <g><rect x="300" y="400" width="220" height="14" rx="5" fill="#c89b6c"/><rect x="312" y="414" width="10" height="56" fill="#8a6a48"/><rect x="498" y="414" width="10" height="56" fill="#8a6a48"/><rect x="320" y="376" width="56" height="14" rx="4" fill="#4cc9f0"/><rect x="324" y="364" width="48" height="12" rx="4" fill="#ef476f"/><rect x="328" y="354" width="40" height="10" rx="4" fill="#ffd166"/><rect x="420" y="370" width="70" height="20" rx="4" fill="#06d6a0" opacity=".85"/></g>
    <g><path d="M580 470 h80 l-8 -60 h-64 Z" fill="#c89b6c" stroke="#a9825e" stroke-width="3"/><path d="M584 424 h72 M588 440 h64 M592 456 h56" stroke="#a9825e" stroke-width="2.5"/><circle cx="600" cy="404" r="10" fill="#e0576e"/><circle cx="622" cy="400" r="10" fill="#4361ee"/><circle cx="644" cy="404" r="10" fill="#ffd166"/></g>
    <rect x="560" y="180" width="130" height="8" rx="3" fill="#8a6a48"/><rect x="572" y="146" width="18" height="34" rx="4" fill="#4361ee"/><rect x="596" y="152" width="16" height="28" rx="4" fill="#06d6a0"/><rect x="618" y="148" width="18" height="32" rx="4" fill="#e5533d"/><rect x="642" y="154" width="14" height="26" rx="4" fill="#ffd166"/><text x="625" y="212" text-anchor="middle" font-size="11" fill="#8a6a48" font-family="Arial">soap &amp; sparkle</text>
    <!-- round 141: a window over the machines, a drying rack & a towel tower -->
    <g><!-- the laundry window --><rect x="228" y="150" width="72" height="104" rx="8" fill="#fff" stroke="#d9c4a4" stroke-width="5"/><rect x="235" y="157" width="58" height="90" rx="4" fill="${st.night ? "#2b3a67" : "#cfe8f7"}"/>${st.night ? `<circle cx="283" cy="175" r="8" fill="#fff8d6"/>` : `<ellipse cx="255" cy="178" rx="13" ry="5" fill="#fff" opacity=".9"/>`}<path d="M264 157 v90 M235 202 h58" stroke="#fff" stroke-width="3"/><rect x="235" y="215" width="58" height="32" fill="${st.winter ? "#eef5fb" : st.night ? "#243055" : "#8fd07c"}"/></g>
    <g transform="translate(620 470)"><!-- the drying rack does its quiet work -->
      <path d="M-50 0 L-20 -120 M50 0 L20 -120 M-30 0 L30 -120 M30 0 L-30 -120" stroke="#9aa3b2" stroke-width="4"/>
      <path d="M-40 -70 h80" stroke="#9aa3b2" stroke-width="3"/>
      <rect x="-34" y="-68" width="26" height="34" rx="3" fill="#4cc9f0"/><rect x="8" y="-64" width="26" height="30" rx="3" fill="#ef476f"/>
      <circle cx="-21" cy="-70" r="2.4" fill="#5d4433"/><circle cx="21" cy="-66" r="2.4" fill="#5d4433"/>
    </g>
    <g><!-- the towel tower --><rect x="530" y="452" width="46" height="12" rx="4" fill="#7fc8e8"/><rect x="534" y="440" width="42" height="12" rx="4" fill="#ffd166"/><rect x="530" y="428" width="46" height="12" rx="4" fill="#06d6a0"/></g>`;
  }

  function bedroom3Svg() {
    const st = GameAPI.state, night = st.night;
    return `${upShell("#f6e8ee", "#c89b6c")}
    <text x="390" y="44" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="20" fill="#b04a80">OUR ROOM ✦ ALEX &amp; STELLA</text>
    <g><rect x="300" y="96" width="170" height="160" rx="8" fill="#fff" stroke="#d9c4a4" stroke-width="6"/><rect x="310" y="106" width="150" height="140" fill="${night ? "#2b3a67" : "#cfe8f7"}"/>${night ? `<circle cx="430" cy="130" r="10" fill="#fff8d6"/>` : `<ellipse cx="345" cy="132" rx="20" ry="8" fill="#fff" opacity=".9"/>`}<rect x="310" y="196" width="34" height="50" fill="${night ? "#3a3550" : "#d8d2e0"}"/><rect x="350" y="206" width="40" height="40" fill="${night ? "#2c2840" : "#e8edf5"}"/><rect x="396" y="190" width="30" height="56" fill="${night ? "#3a3550" : "#cfc8dc"}"/><rect x="432" y="202" width="28" height="44" fill="${night ? "#2c2840" : "#dcd4e8"}"/>${night ? `<rect x="356" y="212" width="8" height="7" fill="#ffe9a0"/><rect x="402" y="198" width="8" height="7" fill="#ffe9a0"/>` : ""}<path d="M385 106 v140" stroke="#fff" stroke-width="4"/></g>
    <g><rect x="120" y="380" width="240" height="96" rx="10" fill="#8a5a44"/><rect x="128" y="356" width="224" height="60" rx="12" fill="#e8b8c8"/><rect x="128" y="396" width="224" height="48" rx="10" fill="#d490aa"/><rect x="108" y="310" width="16" height="166" rx="5" fill="#6b4230"/><rect x="136" y="362" width="66" height="32" rx="9" fill="#fffdf5" stroke="#e8dcc8" stroke-width="2"/><rect x="212" y="362" width="66" height="32" rx="9" fill="#fffdf5" stroke="#e8dcc8" stroke-width="2"/><path d="M150 410 h196" stroke="#c07898" stroke-width="3" opacity=".6"/></g>
    <g><rect x="600" y="380" width="130" height="90" rx="8" fill="#8a5a44"/><rect x="608" y="400" width="114" height="22" rx="4" fill="#6b4230"/><circle cx="665" cy="411" r="4" fill="#ffd23e"/><rect x="608" y="432" width="114" height="22" rx="4" fill="#6b4230"/><circle cx="665" cy="443" r="4" fill="#ffd23e"/><rect x="620" y="330" width="90" height="44" rx="5" fill="#2b2d42"/><rect x="626" y="336" width="78" height="32" rx="3" fill="${night ? "#31427a" : "#4cc9f0"}"/></g>
    <rect x="420" y="300" width="54" height="42" rx="3" fill="#fffdf5" stroke="#8a5a44" stroke-width="3"/><text x="447" y="328" text-anchor="middle" font-size="16">💛</text>
    <rect x="486" y="290" width="44" height="56" rx="3" fill="#fffdf5" stroke="#8a5a44" stroke-width="3"/><text x="508" y="326" text-anchor="middle" font-size="18">🏠</text>
    <ellipse cx="390" cy="586" rx="170" ry="16" fill="rgba(176,74,128,.12)"/>
    <g><path d="M60 470 q-8 -28 6 -46 q4 22 10 28 q-4 -28 12 -36 q6 24 2 40 Z" fill="#5fae54"/><rect x="56" y="466" width="34" height="22" rx="5" fill="#c96a4b"/></g>`;
  }

  function office3Svg(who, accent) {
    const st = GameAPI.state;
    return `${upShell("#eef0e8", "#c89b6c")}
    <text x="390" y="44" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="20" fill="#5d6455">${who}'S OFFICE ✦ 3RD FLOOR</text>
    ${upWin(560, 96, 130, 140)}
    <g><rect x="100" y="400" width="240" height="14" rx="5" fill="#c89b6c"/><rect x="112" y="414" width="10" height="56" fill="#8a6a48"/><rect x="318" y="414" width="10" height="56" fill="#8a6a48"/><rect x="150" y="330" width="120" height="64" rx="6" fill="#2b2d42"/><rect x="158" y="338" width="104" height="48" rx="3" fill="${st.night ? "#31427a" : accent}"/><path d="M168 372 q14 -14 28 0 q14 -14 28 0 q12 -12 24 0" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/><rect x="200" y="394" width="20" height="8" fill="#1d2433"/><rect x="130" y="384" width="90" height="6" rx="3" fill="#5d6474"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${134 + i * 10}" y="386" width="7" height="3" rx="1" fill="#9aa2b5"/>`).join("")}<circle cx="290" cy="388" r="9" fill="#fffdf5"/><path d="M290 382 v6 l4 3" stroke="#5d6474" stroke-width="2" fill="none"/></g>
    <g><rect x="180" y="440" width="70" height="12" rx="6" fill="#5d6474"/><rect x="210" y="452" width="10" height="24" fill="#4a4a58"/><ellipse cx="215" cy="480" rx="26" ry="6" fill="#4a4a58"/><rect x="182" y="404" width="66" height="38" rx="10" fill="${accent}"/><rect x="186" y="370" width="58" height="40" rx="10" fill="${accent}" opacity=".85"/></g>
    <g><rect x="420" y="250" width="150" height="10" rx="4" fill="#6b4230"/>${["#e5533d", "#4361ee", "#06d6a0", "#ffd166"].map((c, i) => `<rect x="${432 + i * 32}" y="${218 + (i % 2) * 6}" width="22" height="${36 - (i % 2) * 6}" rx="2" fill="${c}"/>`).join("")}<circle cx="452" cy="240" r="0" /></g>
    <g><rect x="430" y="300" width="60" height="46" rx="4" fill="#fffdf5" stroke="#8a5a44" stroke-width="3"/><text x="460" y="330" text-anchor="middle" font-size="16">${who === "ALEX" ? "📈" : "🌸"}</text><rect x="502" y="292" width="48" height="58" rx="4" fill="#fffdf5" stroke="#8a5a44" stroke-width="3"/><text x="526" y="328" text-anchor="middle" font-size="18">${who === "ALEX" ? "☕" : "📚"}</text></g>
    <g><path d="M90 470 q-6 -24 6 -40 q4 20 8 26 q-2 -24 10 -32 q6 22 2 38 Z" fill="#5fae54"/><rect x="86" y="466" width="32" height="22" rx="5" fill="#b04a80" opacity=".85"/></g>
    <ellipse cx="390" cy="586" rx="150" ry="15" fill="rgba(93,100,85,.12)"/>`;
  }

  function bath3Svg() {
    let tile = "";
    for (let x = 0; x < 780; x += 60) tile += `<path d="M${x} 0 v470" stroke="rgba(0,0,0,.05)" stroke-width="2"/>`;
    for (let y = 60; y < 470; y += 60) tile += `<path d="M0 ${y} h780" stroke="rgba(0,0,0,.05)" stroke-width="2"/>`;
    return `${upShell("#eef4f0", "#dfe8ec")}${tile}
    <text x="390" y="44" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="20" fill="#4a7a5f">OUR BATHROOM ✦ 3RD FLOOR</text>
    <g><rect x="70" y="150" width="160" height="320" rx="6" fill="#d8ece4" stroke="#9fc8b4" stroke-width="4"/><rect x="78" y="158" width="64" height="304" fill="rgba(255,255,255,.5)" stroke="#9fc8b4" stroke-width="2"/><circle cx="116" cy="186" r="10" fill="#9aa2b5"/><path d="M116 196 v10" stroke="#9aa2b5" stroke-width="4"/>${Array.from({ length: 6 }, (_, i) => `<circle cx="${108 + (i % 3) * 8}" cy="${218 + Math.floor(i / 3) * 22}" r="2.5" fill="#7fc8e8" opacity=".8"/>`).join("")}</g>
    <g><rect x="330" y="360" width="120" height="16" rx="6" fill="#fff" stroke="#b8ccd8" stroke-width="3"/><rect x="350" y="376" width="80" height="70" rx="6" fill="#eef4f0" stroke="#b8ccd8" stroke-width="3"/><ellipse cx="390" cy="360" rx="32" ry="9" fill="#dfeef5"/><circle cx="390" cy="352" r="4" fill="#9aa2b5"/><rect x="340" y="180" width="100" height="120" rx="8" fill="#cfe8f7" stroke="#9fc8b4" stroke-width="4"/><path d="M350 280 q24 -18 48 0 q20 -14 34 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/></g>
    <g><rect x="560" y="220" width="8" height="100" rx="3" fill="#9aa2b5"/><rect x="552" y="230" width="24" height="48" rx="4" fill="#e0576e"/><rect x="552" y="282" width="24" height="34" rx="4" fill="#4cc9f0"/></g>
    <!-- round 142: the good towels, the leaf print & the bath mat -->
    <g><!-- the towel stool --><rect x="694" y="430" width="56" height="8" rx="3" fill="#c89b6c"/><rect x="698" y="438" width="6" height="32" fill="#8a6a48"/><rect x="740" y="438" width="6" height="32" fill="#8a6a48"/><rect x="698" y="414" width="48" height="10" rx="4" fill="#e0576e"/><rect x="700" y="402" width="44" height="10" rx="4" fill="#ffd166"/></g>
    <g><!-- the leaf print over the towels --><rect x="690" y="180" width="64" height="84" rx="4" fill="#fffdf5" stroke="#9fc8b4" stroke-width="3"/><path d="M706 244 q16 -30 32 0" stroke="#4a7a5f" stroke-width="3" fill="none"/><circle cx="722" cy="208" r="8" fill="#ffd166"/></g>
    <g><!-- the toilet, quietly excellent --><rect x="614" y="330" width="56" height="70" rx="6" fill="#fff" stroke="#b8ccd8" stroke-width="3"/><rect x="636" y="342" width="12" height="6" rx="3" fill="#9aa2b5"/><rect x="620" y="400" width="44" height="52" rx="10" fill="#fff" stroke="#b8ccd8" stroke-width="3"/><ellipse cx="642" cy="404" rx="24" ry="8" fill="#dfeef5" stroke="#b8ccd8" stroke-width="2"/></g>
    <rect x="84" y="482" width="132" height="22" rx="11" fill="#bcd9ea" opacity=".7"/>
    <g><path d="M560 470 q-6 -24 6 -40 q4 20 8 26 q-2 -24 10 -32 q6 22 2 38 Z" fill="#5fae54"/><rect x="556" y="466" width="32" height="22" rx="5" fill="#c96a4b"/></g>`;
  }

  /* ----- inside: Seven Shores Community Cafe ----- */
  function sevenInteriorSvg() {
    const st = GameAPI.state;
    const night = st.night;
    let floorPat = "";
    for (let x = 0; x < 780; x += 90) floorPat += `<path d="M${x} 470 v170" stroke="#b07f4f" stroke-width="4" opacity=".6"/>`;
    floorPat += `<path d="M0 530 h780 M0 590 h780" stroke="#b07f4f" stroke-width="2.5" opacity=".45"/>`;
    return `
    <rect width="780" height="470" fill="#fdf3e3"/>
    <rect y="470" width="780" height="170" fill="#d9a066"/>${floorPat}
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.12)"/>
    <text x="390" y="46" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="27" fill="#8a5a44">☕ SEVEN SHORES</text>
    <text x="390" y="68" text-anchor="middle" font-family="Arial" font-size="12" fill="#b07f4f">COMMUNITY OWNED · EST. 2007 · 10 REGINA ST N</text>
    <rect x="36" y="180" width="96" height="290" rx="10" fill="#8a5a44" stroke="#6b4230" stroke-width="6"/>
    <rect x="52" y="198" width="64" height="110" rx="6" fill="${night ? "#2b3a67" : "#cfe8f7"}" stroke="#6b4230" stroke-width="4"/>
    <circle cx="118" cy="345" r="6" fill="#ffd23e"/>
    <rect x="58" y="212" width="52" height="20" rx="4" fill="#fff" stroke="#d9c4a4"/>
    <text x="84" y="226" text-anchor="middle" font-size="11" font-weight="bold" fill="#3e9e5f">OPEN</text>
    <rect x="170" y="90" width="170" height="180" rx="8" fill="#fff" stroke="#d9c4a4" stroke-width="7"/>
    <rect x="182" y="102" width="146" height="156" fill="${night ? "#2b3a67" : st.rain ? "#93a7bc" : "#cfe8f7"}"/>
    ${night
      ? `<circle cx="300" cy="126" r="10" fill="#fff8d6"/><circle cx="210" cy="118" r="2" fill="#fff"/><circle cx="250" cy="134" r="2" fill="#fff"/>`
      : `<circle cx="300" cy="126" r="12" fill="#ffd166"/><ellipse cx="215" cy="130" rx="20" ry="8" fill="#fff" opacity=".9"/>`}
    <rect x="182" y="212" width="146" height="46" fill="${st.winter ? "#eef5fb" : night ? "#243055" : "#9aa7b8"}"/>
    <rect x="196" y="224" width="34" height="34" fill="${night ? "#3a3550" : "#e8edf5"}"/>
    <rect x="240" y="230" width="40" height="28" fill="${night ? "#3a3550" : "#f2e2c4"}"/>
    <path d="M266 102 v156" stroke="#fff" stroke-width="5"/>
    ${ifWeatherBits(188, 108, 134, 140)}
    <rect x="380" y="96" width="150" height="140" rx="8" fill="#3a3f4b" stroke="#8a5a44" stroke-width="6"/>
    <text x="455" y="126" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="16" fill="#fff">MENU</text>
    <text x="455" y="152" text-anchor="middle" font-size="11" fill="#e8e2d0">🍳 Urban Farmer · $14</text>
    <text x="455" y="172" text-anchor="middle" font-size="11" fill="#e8e2d0">🥞 Pancakes $14 · 🥮 Sticky Buns</text>
    <text x="455" y="192" text-anchor="middle" font-size="11" fill="#e8e2d0">🍲 Soup $8/$12 · 🥢 Rolls $16</text>
    <rect x="170" y="300" width="120" height="92" rx="6" fill="#d9b98a" stroke="#b07f4f" stroke-width="5"/>
    <text x="230" y="320" text-anchor="middle" font-size="10" font-weight="bold" fill="#7a5c48">UPTOWN NEWS</text>
    <rect x="182" y="330" width="28" height="24" fill="#fff3d6" transform="rotate(-4 196 342)"/>
    <rect x="218" y="334" width="28" height="24" fill="#ffe4ec" transform="rotate(3 232 346)"/>
    <rect x="252" y="330" width="26" height="24" fill="#e0f5e9" transform="rotate(-2 265 342)"/>
    <rect x="545" y="366" width="222" height="104" rx="8" fill="#b07f4f"/>
    <path d="M565 370 v96 M585 370 v96 M605 370 v96 M625 370 v96 M645 370 v96 M665 370 v96 M685 370 v96 M705 370 v96 M725 370 v96 M745 370 v96" stroke="#8a5a44" stroke-width="3" opacity=".45"/>
    <rect x="505" y="354" width="269" height="16" rx="7" fill="#8a5a44"/>
    <rect x="545" y="288" width="115" height="64" rx="8" fill="#dff0fa" opacity=".92" stroke="#9fc4d8" stroke-width="3"/>
    <text x="556" y="330" font-size="20">🥮</text><text x="584" y="330" font-size="20">🧁</text><text x="612" y="330" font-size="20">🥐</text><text x="640" y="330" font-size="18">🍪</text>
    <g> <!-- hot chocolate + marshmallow jar on the counter -->
      <rect x="666" y="332" width="20" height="22" rx="4" fill="#fff" stroke="#d9c4a4" stroke-width="2.5"/>
      <path d="M686 338 q8 2 0 10" stroke="#d9c4a4" stroke-width="2.5" fill="none"/>
      <circle class="steam-p" cx="674" cy="326" r="2.6" fill="rgba(255,255,255,.7)"/>
      <circle class="steam-p s2" cx="680" cy="320" r="2.2" fill="rgba(255,255,255,.7)"/>
      <rect x="688" y="334" width="12" height="20" rx="4" fill="#dff0fa" stroke="#9fc4d8" stroke-width="2"/>
      <circle cx="692" cy="348" r="2.4" fill="#fff"/><circle cx="697" cy="345" r="2.4" fill="#fff"/>
    </g>
    <rect x="706" y="296" width="52" height="56" rx="6" fill="#9aa2b5"/>
    <rect x="714" y="306" width="36" height="18" rx="3" fill="#5d6474"/>
    <rect x="722" y="330" width="20" height="12" rx="2" fill="#fff"/>
    <ellipse cx="250" cy="500" rx="52" ry="12" fill="#fff" stroke="#d9c4a4" stroke-width="4"/>
    <rect x="246" y="500" width="8" height="52" fill="#b07f4f"/>
    <ellipse cx="250" cy="556" rx="26" ry="7" fill="#8a5a44"/>
    <text x="240" y="494" font-size="15">☕</text>
    <rect x="178" y="462" width="36" height="9" rx="4" fill="#c96a4b"/><rect x="180" y="471" width="7" height="62" fill="#8a5a44"/><rect x="205" y="471" width="7" height="62" fill="#8a5a44"/><rect x="176" y="424" width="9" height="42" fill="#c96a4b"/>
    <g> <!-- the communal wooden table — six seats at the far end -->
      <rect x="356" y="490" width="108" height="13" rx="6" fill="#b07f4f"/>
      <path d="M362 496 h96" stroke="#8a5a44" stroke-width="2" opacity=".5"/>
      <rect x="366" y="503" width="7" height="52" fill="#8a5a44"/><rect x="447" y="503" width="7" height="52" fill="#8a5a44"/>
      ${[372, 405, 438].map((cx) => `<rect x="${cx}" y="466" width="20" height="8" rx="3" fill="#c96a4b"/><rect x="${cx + 2}" y="474" width="5" height="16" fill="#8a5a44"/><rect x="${cx + 13}" y="474" width="5" height="16" fill="#8a5a44"/>`).join("")}
      ${[372, 405, 438].map((cx) => `<rect x="${cx}" y="548" width="20" height="8" rx="3" fill="#c96a4b"/><rect x="${cx + 2}" y="556" width="5" height="14" fill="#8a5a44"/><rect x="${cx + 13}" y="556" width="5" height="14" fill="#8a5a44"/>`).join("")}
      <text x="380" y="486" font-size="12">🥮</text><text x="412" y="484" font-size="12">☕</text><text x="440" y="486" font-size="12">📖</text>
    </g>
    <path d="M508 486 h34 l-5 26 h-24 Z" fill="#c96a4b"/>
    <ellipse cx="525" cy="474" rx="10" ry="16" fill="#5fae54"/>
    <ellipse cx="513" cy="478" rx="8" ry="12" fill="#6dbb60" transform="rotate(-24 513 478)"/>
    <ellipse cx="537" cy="478" rx="8" ry="12" fill="#6dbb60" transform="rotate(24 537 478)"/>
    <!-- cozy details: pendants, wainscot, barista, jars, hanging plants, specials -->
    ${[200, 400, 600].map((px) => `<rect x="${px - 2}" y="0" width="4" height="44" fill="#5d4433"/><path d="M${px - 18} 60 L${px + 18} 60 L${px + 12} 44 L${px - 12} 44 Z" fill="#e5533d"/><circle cx="${px}" cy="66" r="7" fill="#ffe9a0"/><circle cx="${px}" cy="64" r="16" fill="#ffe9a0" opacity=".22"/>`).join("")}
    <rect x="0" y="402" width="540" height="68" fill="#f0dfc2"/><rect x="0" y="398" width="540" height="6" rx="3" fill="#d9c49a"/>
    <g><circle cx="528" cy="312" r="12" fill="#f2c9a0"/><path d="M516 306 q12 -10 24 0 l-3 -8 q-9 -6 -18 0 Z" fill="#5d4433"/><rect x="514" y="326" width="28" height="36" rx="8" fill="#588157"/><rect x="520" y="332" width="16" height="24" rx="4" fill="#fffdf5"/><path d="M514 340 q-8 6 -6 16 M542 340 q8 6 6 16" stroke="#588157" stroke-width="6" fill="none" stroke-linecap="round"/></g>
    <rect x="700" y="330" width="18" height="24" rx="3" fill="#fff" opacity=".85"/><rect x="722" y="326" width="18" height="28" rx="3" fill="#ffd166" opacity=".8"/><rect x="700" y="326" width="18" height="5" rx="2" fill="#c96a4b"/><rect x="722" y="322" width="18" height="5" rx="2" fill="#c96a4b"/>
    <g><rect x="330" y="0" width="3" height="36" fill="#8a5a44"/><path d="M316 44 h32 l-5 18 h-22 Z" fill="#c96a4b"/><ellipse cx="322" cy="40" rx="7" ry="11" fill="#5fae54" transform="rotate(-28 322 40)"/><ellipse cx="332" cy="38" rx="7" ry="11" fill="#6dbb60" transform="rotate(20 332 38)"/><ellipse cx="340" cy="44" rx="6" ry="9" fill="#5fae54" transform="rotate(40 340 44)"/></g>
    <g><rect x="462" y="0" width="3" height="30" fill="#8a5a44"/><path d="M448 38 h32 l-5 18 h-22 Z" fill="#c96a4b"/><ellipse cx="454" cy="34" rx="7" ry="11" fill="#6dbb60" transform="rotate(-28 454 34)"/><ellipse cx="464" cy="32" rx="7" ry="11" fill="#5fae54" transform="rotate(20 464 32)"/><ellipse cx="472" cy="38" rx="6" ry="9" fill="#6dbb60" transform="rotate(40 472 38)"/></g>
    <text x="455" y="212" text-anchor="middle" font-size="11" fill="#ffd166">TODAY: 🥮 + ☕ = 💛</text>
    <circle class="steam-p" cx="244" cy="478" r="3.5" fill="rgba(255,255,255,.75)"/>
    <circle class="steam-p s2" cx="252" cy="468" r="3" fill="rgba(255,255,255,.75)"/>
    <!-- round 64: seven shores detail pass — polaroid wall, wifi poster, bread crate -->
    <g><rect x="556" y="88" width="40" height="34" rx="2" fill="#fff" stroke="#d9c4a4" stroke-width="2"/><text x="576" y="112" text-anchor="middle" font-size="14">🧑‍🍳</text></g>
    <g><rect x="604" y="96" width="36" height="42" rx="2" fill="#fff" stroke="#d9c4a4" stroke-width="2"/><text x="622" y="124" text-anchor="middle" font-size="15">☕</text></g>
    <text x="598" y="152" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#b07f4f">WALL OF REGULARS</text>
    <rect x="706" y="90" width="48" height="52" rx="4" fill="#fffdf5" stroke="#d9c4a4" stroke-width="2"/><text x="730" y="114" text-anchor="middle" font-size="14">📶</text><text x="730" y="132" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#3e9e5f">FREE WIFI</text>
    <rect x="640" y="474" width="48" height="50" rx="4" fill="#8a5a44" stroke="#6b4230" stroke-width="3"/><path d="M640 490 h48 M640 506 h48" stroke="#6b4230" stroke-width="2"/><ellipse cx="656" cy="470" rx="12" ry="7" fill="#e8a13c"/><ellipse cx="674" cy="468" rx="11" ry="6" fill="#c89b6c"/>
    <!-- round 70: the REAL Seven Shores layout — window nook, book swap, community room, kid nook, water station, jukebox -->
    <g> <!-- the window-seat nook -->
      <rect x="132" y="496" width="44" height="14" rx="5" fill="#c96a4b"/>
      <rect x="136" y="510" width="6" height="34" fill="#8a5a44"/><rect x="166" y="510" width="6" height="34" fill="#8a5a44"/>
      <rect x="136" y="488" width="16" height="10" rx="4" fill="#ffd166"/><rect x="156" y="488" width="16" height="10" rx="4" fill="#06d6a0"/>
      <text x="154" y="482" font-size="11">☕</text>
    </g>
    <g> <!-- book swap stand (a real Seven Shores fixture) -->
      <rect x="312" y="482" width="44" height="60" rx="5" fill="#7a5c48" stroke="#5d4433" stroke-width="3"/>
      <rect x="317" y="490" width="34" height="5" rx="2" fill="#5d4433"/><rect x="317" y="508" width="34" height="5" rx="2" fill="#5d4433"/><rect x="317" y="526" width="34" height="5" rx="2" fill="#5d4433"/>
      <rect x="319" y="497" width="7" height="11" rx="1.5" fill="#e5533d"/><rect x="328" y="497" width="7" height="11" rx="1.5" fill="#4361ee"/><rect x="337" y="497" width="7" height="11" rx="1.5" fill="#06d6a0"/>
      <rect x="319" y="515" width="7" height="11" rx="1.5" fill="#ffd166"/><rect x="328" y="515" width="7" height="11" rx="1.5" fill="#9a68e0"/><rect x="337" y="515" width="7" height="11" rx="1.5" fill="#ef476f"/>
      <text x="334" y="476" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#8a5a44">BOOK SWAP</text>
    </g>
    <g> <!-- community room door -->
      <rect x="348" y="244" width="64" height="220" rx="6" fill="#8a5a44" stroke="#6b4230" stroke-width="5"/>
      <rect x="356" y="256" width="48" height="64" rx="4" fill="#cfe8f7" stroke="#6b4230" stroke-width="3"/>
      <circle cx="404" cy="340" r="4" fill="#ffd23e"/>
      <text x="380" y="360" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7.5" fill="#fffdf5">COMMUNITY</text>
      <text x="380" y="372" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7.5" fill="#fffdf5">ROOM</text>
      <text x="380" y="388" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#ffe9c9">meetings · quiet work</text>
    </g>
    <g> <!-- kid nook: toy shelf on the back wall -->
      <rect x="424" y="286" width="82" height="9" rx="3" fill="#8a5a44"/>
      <rect x="424" y="326" width="82" height="9" rx="3" fill="#8a5a44"/>
      <text x="430" y="284" font-size="13">🧸</text><text x="452" y="284" font-size="13">🚗</text><text x="474" y="284" font-size="13">🧩</text>
      <text x="430" y="324" font-size="12">📚</text><text x="452" y="324" font-size="12">🪀</text><text x="474" y="324" font-size="12">🎨</text>
      <text x="465" y="266" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#b07f4f">KID NOOK ✦ toys &amp; picture books</text>
    </g>
    <ellipse cx="480" cy="524" rx="58" ry="16" fill="#f4e3c7" stroke="#d9c4a4" stroke-width="3"/>
    <rect x="452" y="504" width="12" height="12" rx="2" fill="#e5533d"/><rect x="466" y="510" width="10" height="10" rx="2" fill="#4361ee"/><rect x="478" y="502" width="11" height="11" rx="2" fill="#ffd166"/>
    <text x="496" y="518" font-size="12">🧸</text>
    <g> <!-- the big UV air purifier (a real Seven Shores fixture) -->
      <rect x="8" y="402" width="26" height="76" rx="7" fill="#f4f6fb" stroke="#c3cadb" stroke-width="3"/>
      <rect x="13" y="410" width="16" height="26" rx="3" fill="#9ad0ec"/>
      <circle cx="21" cy="452" r="5" fill="#06d6a0" opacity=".85"/>
      <text x="21" y="396" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#8a94a8">UV CLEAN</text>
    </g>
    <g> <!-- mason-jar water station — help yourself -->
      <rect x="430" y="400" width="60" height="10" rx="4" fill="#8a5a44"/>
      <rect x="434" y="410" width="6" height="68" fill="#6b4230"/><rect x="480" y="410" width="6" height="68" fill="#6b4230"/>
      <rect x="438" y="362" width="26" height="38" rx="5" fill="#dff0fa" opacity=".9" stroke="#9fc4d8" stroke-width="2.5"/>
      <rect x="441" y="372" width="20" height="25" rx="3" fill="#bfe0f0"/>
      <text x="451" y="356" text-anchor="middle" font-family="Arial" font-size="7" fill="#4a7a94">WATER</text>
      <rect x="468" y="376" width="10" height="24" rx="3" fill="#e8f4fb" stroke="#9fc4d8" stroke-width="2"/>
      <rect x="480" y="380" width="8" height="20" rx="3" fill="#e8f4fb" stroke="#9fc4d8" stroke-width="2"/>
    </g>
    <g> <!-- jukebox -->
      <rect x="497" y="400" width="44" height="78" rx="12" fill="#9a68e0" stroke="#6b4a9e" stroke-width="4"/>
      <path d="M503 416 q16 -12 32 0" stroke="#ffd166" stroke-width="4" fill="none"/>
      <circle cx="519" cy="438" r="10" fill="#2b1d3e"/><circle cx="519" cy="438" r="4" fill="#ffd166"/>
      <rect x="505" y="456" width="28" height="10" rx="3" fill="#ffd166"/>
      <text x="519" y="394" text-anchor="middle" font-size="11">🎵</text>
    </g>`;
  }

  function sevenHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King Street"),
      { x: 155, emoji: "🪟", label: "Take the window seat", fn: () => {
          toast("🪟 The window seat at Seven Shores: best people-watching on King Street, warm cider optional.");
          heartBurst(inside.px, IFEET - 120);
          beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
        } },
      { x: 230, emoji: "📌", label: "Read the community board", fn: () => { toast(UPTOWN_FACTS[factI % UPTOWN_FACTS.length]); factI++; beep(500, 0.06); } },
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

  /* ----- inside: Willis Way Wears boutique ----- */
  function shopInteriorSvg() {
    const st = GameAPI.state;
    const coll = [["uptownCap", "🧢", 596], ["tote", "👜", 655], ["scarf", "🧣", 714]];
    let racks = "";
    const rackCols = ["#ef476f", "#ffd166", "#06d6a0", "#4cc9f0", "#9a68e0"];
    [[320, 0], [440, 3]].forEach(([rx, off]) => {
      racks += `<rect x="${rx}" y="330" width="130" height="6" rx="3" fill="#9aa2b5"/><rect x="${rx + 6}" y="336" width="6" height="184" fill="#9aa2b5"/><rect x="${rx + 118}" y="336" width="6" height="184" fill="#9aa2b5"/>`;
      for (let i = 0; i < 4; i++) {
        const hx = rx + 18 + i * 28, c = rackCols[(off + i) % rackCols.length];
        racks += `<path d="M${hx} 336 v8" stroke="#9aa2b5" stroke-width="3"/><rect x="${hx - 11}" y="344" width="22" height="${44 + (i % 2) * 12}" rx="5" fill="${c}" opacity=".92"/>`;
      }
    });
    return `
    <rect width="780" height="470" fill="#f7ecf5"/>
    <rect y="470" width="780" height="170" fill="#e8d9c3"/>
    <path d="M0 530 h780 M0 590 h780" stroke="#cbb694" stroke-width="3" opacity=".7"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.12)"/>
    <text x="390" y="46" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="26" fill="#9a68e0">🛍️ WILLIS WAY WEARS</text>
    <text x="390" y="68" text-anchor="middle" font-family="Arial" font-size="12" fill="#b98ad4">UPTOWN ORIGINALS · EST. WHENEVER YOU VISIT</text>
    <rect x="36" y="180" width="96" height="290" rx="10" fill="#e0b7cf" stroke="#c48fb0" stroke-width="6"/>
    <rect x="52" y="198" width="64" height="110" rx="6" fill="#cfe8f7" stroke="#c48fb0" stroke-width="4"/>
    <circle cx="118" cy="345" r="6" fill="#9a68e0"/>
    <ellipse cx="205" cy="310" rx="44" ry="96" fill="#dff0fa" stroke="#d4af37" stroke-width="8"/>
    <path d="M185 250 q-8 40 4 84" stroke="#fff" stroke-width="6" fill="none" opacity=".8"/>
    ${racks}
    <rect x="560" y="110" width="190" height="160" rx="8" fill="#fff" stroke="#d9c4a4" stroke-width="6"/>
    <text x="655" y="136" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="12" fill="#9a68e0">UPTOWN COLLECTION</text>
    ${coll.map(([id, emoji, cx]) => st.unlocked.includes(id)
      ? `<text x="${cx}" y="196" text-anchor="middle" font-size="30">${emoji}</text><text x="${cx}" y="224" text-anchor="middle" font-size="13" fill="#3e9e5f" font-weight="bold">✓ owned</text>`
      : `<text x="${cx}" y="196" text-anchor="middle" font-size="26" opacity=".45">🔒</text><text x="${cx}" y="224" text-anchor="middle" font-size="11" fill="#b98ad4">buy me!</text>`).join("")}
    <rect x="640" y="400" width="124" height="70" rx="8" fill="#e0b7cf"/>
    <rect x="640" y="392" width="124" height="12" rx="6" fill="#c48fb0"/>
    <rect x="672" y="352" width="58" height="40" rx="6" fill="#5d6474"/>
    <rect x="680" y="360" width="42" height="16" rx="2" fill="#9be8c0"/>
    <!-- chic details: pendants, mannequins, fitting room, folded table, bags, sale tag -->
    ${[250, 400, 550].map((px) => `<rect x="${px - 2}" y="0" width="4" height="38" fill="#9aa2b5"/><circle cx="${px}" cy="48" r="12" fill="#fff" stroke="#d4af37" stroke-width="3"/><circle cx="${px}" cy="48" r="22" fill="#fff6d8" opacity=".3"/>`).join("")}
    <g><circle cx="262" cy="330" r="10" fill="#e8c8a0"/><rect x="252" y="340" width="20" height="52" rx="8" fill="#ef476f"/><path d="M252 360 q-8 10 -4 22 M272 360 q8 10 4 22" stroke="#ef476f" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="256" y="392" width="12" height="58" fill="#9aa2b5"/><ellipse cx="262" cy="452" rx="18" ry="5" fill="#7d8494"/></g>
    <g><circle cx="512" cy="330" r="10" fill="#e8c8a0"/><rect x="502" y="340" width="20" height="52" rx="8" fill="#4cc9f0"/><path d="M502 360 q-8 10 -4 22 M522 360 q8 10 4 22" stroke="#4cc9f0" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="506" y="392" width="12" height="58" fill="#9aa2b5"/><ellipse cx="512" cy="452" rx="18" ry="5" fill="#7d8494"/></g>
    <rect x="576" y="296" width="66" height="174" rx="6" fill="#e0b7cf" stroke="#c48fb0" stroke-width=