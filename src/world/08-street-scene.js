or="middle" font-family="Arial" font-size="7.5" fill="#f2ead6">NEGRONI — $13</text>
      <text x="252" y="236" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#f2ead6">APEROL SPRITZ — $11</text>
      <text x="252" y="252" text-anchor="middle" font-family="Arial" font-size="7.5" fill="#f2ead6">WHISKEY SOUR — $13</text>
      <path d="M206 262 h92" stroke="${gold}" stroke-width="1" opacity=".4"/>
      <text x="252" y="278" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#9fc3cd">tonight's off-menu creations —</text>
      <text x="252" y="290" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#9fc3cd">ask your bartender</text>
      <text x="252" y="312" text-anchor="middle" font-size="12">🍸</text>
    </g>
    <!-- the bar: Jimmy & Terry behind the taps -->
    <g>
      <rect x="330" y="200" width="150" height="12" rx="4" fill="${wood}"/>
      ${[[340, "#7a1f2b"], [362, "#1f6f54"], [384, "#8a6d1f"], [406, "#274b65"], [428, "#6a4c93"], [450, "#b3271e"]].map(([bx, c]) => `<rect x="${bx}" y="168" width="12" height="32" rx="3" fill="${c}" stroke="rgba(255,255,255,.3)" stroke-width="1"/><rect x="${bx + 4}" y="158" width="4" height="10" fill="${c}"/>`).join("")}
      <rect x="330" y="380" width="150" height="120" rx="6" fill="${wood}" stroke="#4a3624" stroke-width="3"/>
      <rect x="338" y="392" width="134" height="30" rx="4" fill="rgba(255,255,255,.08)"/>
      <text x="398" y="412" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="${gold}">JIMMY & TERRY</text>
      <g><circle cx="368" cy="352" r="13" fill="#e8b88a"/><path d="M355 348 q13 -11 26 0 l-2 -8 q-11 -7 -22 0 Z" fill="#4a3320"/><rect x="356" y="365" width="24" height="16" rx="5" fill="#3d2b56"/></g>
      <g><circle cx="428" cy="352" r="13" fill="#d9a066"/><path d="M415 346 q13 -10 26 2 l-3 -9 q-10 -6 -20 1 Z" fill="#2b2118"/><rect x="416" y="365" width="24" height="16" rx="5" fill="#1f6f54"/></g>
      <g><path d="M388 372 l14 0 l-7 10 Z" fill="#cfe8f7" stroke="#fff" stroke-width="1"/><path d="M395 382 v8 M390 390 h10" stroke="#cfe8f7" stroke-width="2"/><circle cx="395" cy="370" r="2.4" fill="#e5533d"/></g>
    </g>
    <!-- the history panel: 1871 → Fáilte → Dive Bar → Roost -->
    <g>
      <rect x="500" y="150" width="110" height="180" rx="6" fill="#f2ead6" stroke="#5d452c" stroke-width="3.5"/>
      <text x="555" y="170" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#3d2b56">THE HOUSE ON THE HILL</text>
      <path d="M510 178 h90" stroke="#5d452c" stroke-width="1.2" opacity=".5"/>
      <text x="555" y="196" text-anchor="middle" font-family="Arial" font-size="7" fill="#4a3624">1871 — built as a residence,</text>
      <text x="555" y="207" text-anchor="middle" font-family="Arial" font-size="7" fill="#4a3624">banked into the hillside</text>
      <text x="555" y="224" text-anchor="middle" font-family="Arial" font-size="7" fill="#1f6f54">1998 — Fáilte Irish Pub</text>
      <text x="555" y="235" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#4a3624">"fáilte" means welcome</text>
      <text x="555" y="252" text-anchor="middle" font-family="Arial" font-size="7" fill="#7a1f2b">2017 — Becky's Apartment</text>
      <text x="555" y="269" text-anchor="middle" font-family="Arial" font-size="7" fill="#274b65">2019 — Dive Bar</text>
      <text x="555" y="286" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#8a6d1f">2025 — ROOST opens</text>
      <text x="555" y="306" text-anchor="middle" font-size="11">🏠</text>
      <text x="555" y="322" text-anchor="middle" font-family="Arial" font-size="6" fill="#4a3624">a now-rare example in Waterloo</text>
    </g>
    <!-- window: the banked hillside -->
    <g>
      <rect x="630" y="150" width="90" height="150" rx="6" fill="#f2ead6" stroke="#d9cbb0" stroke-width="3"/>
      <rect x="638" y="158" width="74" height="134" rx="3" fill="#cfe8f7"/>
      <path d="M638 240 q24 -44 74 -52 v104 h-74 Z" fill="#8fd07c"/>
      <path d="M638 268 q30 -10 74 -14 v38 h-74 Z" fill="#7fc8e8" opacity=".7"/>
      <circle cx="660" cy="184" r="9" fill="#ffd166" opacity=".9"/>
      <path d="M675 158 v134 M638 225 h74" stroke="#f2ead6" stroke-width="3"/>
      ${ifWeatherBits(640, 162, 70, 120)}
      <text x="675" y="316" text-anchor="middle" font-family="Arial" font-size="6.4" fill="#cfe0e5">the hillside the house is banked into</text>
    </g>
    <!-- events & hours board -->
    <g>
      <rect x="622" y="340" width="130" height="120" rx="6" fill="#16232a" stroke="#3d5a63" stroke-width="3"/>
      <text x="687" y="360" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="${gold}">WHAT'S ON</text>
      <text x="687" y="378" text-anchor="middle" font-family="Arial" font-size="6.6" fill="#f2ead6">TRIVIA NIGHT · 8 PM · teams of 2–6</text>
      <text x="687" y="392" text-anchor="middle" font-family="Arial" font-size="6.6" fill="#f2ead6">LIVE MUSIC THU · doors 7 pm</text>
      <text x="687" y="406" text-anchor="middle" font-family="Arial" font-size="6.6" fill="#f2ead6">DJ nights · movie night 3rd Thu</text>
      <path d="M632 414 h110" stroke="${gold}" stroke-width="1" opacity=".4"/>
      <text x="687" y="428" text-anchor="middle" font-family="Arial" font-size="6.6" fill="#9fc3cd">MON TUE THU FRI SAT · 7 PM–2 AM</text>
      <text x="687" y="442" text-anchor="middle" font-family="Arial" font-size="6.2" fill="#9fc3cd">closed Wed & Sun · @roostuptown</text>
    </g>`;
  }

  function roostHotspots() {
    const st = GameAPI.state;
    return [
      ifDoor("Step back onto King St N"),
      { x: 155, emoji: "🪧", label: "Read the 1871 brass plaque", fn: () => {
          if (!st.done.roostPlaque) { st.done.roostPlaque = true; GameAPI.save(); addCoins(1); }
          toast("🪧 EST. 1871 — a private residence banked into the hillside behind it, a now-rare example in Waterloo. The house even faced the other way once, before it was turned to face King Street. +1 🪙");
        } },
      { x: 235, emoji: "🍸", label: "Read the signature cocktail board", fn: () => {
          if (!st.done.roostMenu) { st.done.roostMenu = true; GameAPI.save(); addCoins(1); }
          toast("🍸 Old Fashioned $12 · Espresso Martini $14 · Negroni $13 · Aperol Spritz $11 · Whiskey Sour $13 — and tonight's off-menu creations, if you ask the bartender nicely. +1 🪙");
          beep(587, 0.06, "triangle"); beep(740, 0.08, "triangle", 0.05, 0.09);
        } },
      { x: 385, emoji: "🍹", label: "Chat with Jimmy & Terry at the bar", fn: () => {
          if (!st.done.roostBar) { st.done.roostBar = true; GameAPI.save(); addCoins(1); }
          toast("🍹 Jimmy & Terry — the guys behind the Roost — pour without the pretense: 'casual but a little elevated.' A place to Rest, and the whole uptown night block says thanks. +1 🪙");
        } },
      { x: 535, emoji: "📜", label: "Read the history panel", fn: () => {
          if (!st.done.roostHistory) { st.done.roostHistory = true; GameAPI.save(); addCoins(1); }
          toast("📜 1871 residence → 1998 Fáilte Irish Pub ('fáilte' means welcome, with its Celtic bands and good pours) → Becky's Apartment → Dive Bar → 2025: Roost. Every era of uptown left a mark on this house. +1 🪙");
        } },
      { x: 655, emoji: "⛰️", label: "Look at the banked hillside", fn: () => {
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

  function logSchoolSvg() {
    const st = GameAPI.state;
    const night = st.night;
    const logA = night ? "#7a5c34" : "#a9825e";
    const logB = night ? "#6b4f2c" : "#9a7550";
    const seam = night ? "#4a3620" : "#7a5c3e";
    const chink = night ? "#9a8a68" : "#e3d7bd";
    const floor = night ? "#4a3624" : "#8a6a48";
    const floorLn = night ? "#3a2a1c" : "#6e5233";
    const logs = Array.from({ length: 6 }, (_, i) => {
      const y = i * 78;
      return `<rect x="-16" y="${y}" width="812" height="70" rx="22" fill="${i % 2 ? logB : logA}" stroke="${seam}" stroke-width="2"/>
        <path d="M-16 ${y + 71} h812" stroke="${chink}" stroke-width="5" opacity=".5"/>
        <path d="M-16 ${y + 10} l18 25 l-18 25 Z" fill="${seam}" opacity=".85"/>
        <path d="M796 ${y + 10} l-18 25 l18 25 Z" fill="${seam}" opacity=".85"/>
        <path d="M80 ${y + 22} q110 9 220 0 M430 ${y + 46} q130 -10 260 0" stroke="${seam}" stroke-width="1.5" fill="none" opacity=".45"/>`;
    }).join("");
    return `
    <rect width="780" height="470" fill="${logA}"/>
    ${logs}
    <text x="390" y="44" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="21" fill="#f7edd8">🛖 1820 LOG SCHOOLHOUSE · WATERLOO PARK</text>
    <text x="390" y="66" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#e8dcc0">WATERLOO'S FIRST SCHOOL · ONTARIO'S OLDEST STANDING SCHOOLHOUSE · HERITAGE DESIGNATED 2012</text>
    <rect y="470" width="780" height="170" fill="${floor}"/>
    <path d="M0 514 h780 M0 558 h780 M0 602 h780 M95 470 v170 M250 470 v170 M400 470 v170 M550 470 v170 M700 470 v170" stroke="${floorLn}" stroke-width="2.5"/>
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.16)"/>
    <!-- door back into Waterloo Park -->
    <rect x="46" y="150" width="76" height="410" rx="5" fill="#5d3823"/>
    <rect x="53" y="158" width="62" height="236" rx="3" fill="#cfe8f7"/>
    <path d="M84 158 V394" stroke="#5d3823" stroke-width="3"/>
    ${ifWeatherBits(55, 162, 58, 228)}
    <rect x="53" y="400" width="62" height="154" rx="3" fill="#6e4a2e"/>
    <rect x="60" y="330" width="7" height="42" rx="3.5" fill="#ffd166"/>
    <text x="84" y="138" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#5d3823">WATERLOO PARK</text>
    <!-- the cast-iron stove -->
    <g>
      <rect x="176" y="120" width="10" height="216" fill="#2b2d31"/>
      <rect x="146" y="330" width="70" height="10" rx="5" fill="#3a3d44"/>
      <rect x="146" y="336" width="70" height="140" rx="10" fill="#2b2d31"/>
      <rect x="156" y="356" width="50" height="52" rx="6" fill="#17181c"/>
      <rect x="163" y="366" width="36" height="32" rx="4" fill="#e5533d"/>
      <path d="M163 398 h36" stroke="#ffd166" stroke-width="3"/>
      <rect x="152" y="476" width="12" height="26" fill="#2b2d31"/><rect x="208" y="476" width="12" height="26" fill="#2b2d31"/>
    </g>
    <!-- the blackboard -->
    <g>
      <rect x="245" y="170" width="130" height="170" rx="8" fill="#7a5c48" stroke="#5d452c" stroke-width="3"/>
      <rect x="253" y="178" width="114" height="146" rx="4" fill="#2b3a2e"/>
      <text x="310" y="206" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="14" fill="#f2ead6">A B C</text>
      <text x="310" y="228" text-anchor="middle" font-family="Arial" font-size="9" fill="#ffd166">WATERLOO'S</text>
      <text x="310" y="240" text-anchor="middle" font-family="Arial" font-size="9" fill="#ffd166">FIRST SCHOOL</text>
      <path d="M265 252 h90" stroke="#f2ead6" stroke-width="1.4" opacity=".6"/>
      <text x="310" y="270" text-anchor="middle" font-family="Arial" font-size="8" fill="#f2ead6">est. 1820 · winter terms</text>
      <text x="310" y="284" text-anchor="middle" font-family="Arial" font-size="8" fill="#4cc9f0">first teacher: Jonathan Good</text>
      <text x="310" y="300" text-anchor="middle" font-size="11">🪵</text>
      <rect x="253" y="328" width="114" height="8" rx="3" fill="#5d452c"/>
      <rect x="262" y="330" width="26" height="4" rx="2" fill="#f2ead6"/><rect x="296" y="330" width="18" height="4" rx="2" fill="#ffd166"/>
    </g>
    <!-- window onto the park -->
    <g>
      <rect x="415" y="160" width="92" height="150" rx="6" fill="#f2ead6" stroke="#d9cbb0" stroke-width="3"/>
      <rect x="423" y="168" width="76" height="134" rx="3" fill="#cfe8f7"/>
      <circle cx="446" cy="196" r="10" fill="#ffd166" opacity=".9"/>
      <path d="M423 262 q20 -14 40 -4 q22 -12 36 2 v42 h-76 Z" fill="#8fd07c"/>
      <path d="M423 290 q30 -8 76 0 v12 h-76 Z" fill="#7fc8e8"/>
      <path d="M461 168 v134 M423 235 h76" stroke="#f2ead6" stroke-width="3"/>
      ${ifWeatherBits(425, 172, 72, 120)}
    </g>
    <!-- the Levi Carroll panel -->
    <g>
      <rect x="600" y="170" width="100" height="140" rx="6" fill="#5d452c" stroke="#4a3620" stroke-width="3"/>
      <rect x="608" y="178" width="84" height="96" rx="4" fill="#f2ead6"/>
      <circle cx="650" cy="212" r="16" fill="#8a5a44"/>
      <path d="M634 210 q16 -14 32 0 l-3 -10 q-13 -8 -26 0 Z" fill="#2b2118"/>
      <path d="M636 262 q14 -22 28 0 Z" fill="#4361ee"/>
      <text x="650" y="290" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8.5" fill="#f2ead6">LEVI CARROLL</text>
      <text x="650" y="302" text-anchor="middle" font-family="Arial" font-size="7" fill="#ffd166">FREEDOM SEEKER · 1843</text>
    </g>
    <!-- one-room desks -->
    <g>
      ${[490, 560].map((dx) => `<g>
        <rect x="${dx}" y="430" width="62" height="9" rx="3" fill="#a9825e" stroke="#7a5c3e" stroke-width="1.6"/>
        <rect x="${dx + 4}" y="439" width="8" height="66" fill="#7a5c48"/>
        <rect x="${dx + 50}" y="439" width="8" height="66" fill="#7a5c48"/>
        <rect x="${dx - 8}" y="470" width="30" height="7" rx="3" fill="#8a6a48"/>
        <rect x="${dx - 6}" y="477" width="6" height="28" fill="#6e5233"/>
        <rect x="${dx + 14}" y="477" width="6" height="28" fill="#6e5233"/>
        <rect x="${dx + 40}" y="418" width="13" height="12" rx="2" fill="#2b2d31"/>
        <path d="M${dx + 12} 424 h16 M${dx + 12} 428 h12" stroke="#f2ead6" stroke-width="1.6"/>
      </g>`).join("")}
    </g>
    <!-- the heritage plaque on its stand -->
    <g>
      <path d="M712 540 L726 434 M752 540 L738 434" stroke="#6e5233" stroke-width="6"/>
      <rect x="704" y="420" width="56" height="70" rx="6" fill="#8a6a48" stroke="#5d452c" stroke-width="3"/>
      <rect x="710" y="428" width="44" height="54" rx="4" fill="#1d3557"/>
      <text x="732" y="444" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#ffd166">ONTARIO</text>
      <text x="732" y="454" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#ffd166">HERITAGE</text>
      <text x="732" y="468" text-anchor="middle" font-family="Arial" font-size="5.5" fill="#f2ead6">LOG SCHOOL</text>
      <text x="732" y="476" text-anchor="middle" font-family="Arial" font-size="5.5" fill="#f2ead6">HOUSE · 1820</text>
    </g>`;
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
      { x: 310, emoji: "🖍️", label: "Read the blackboard", fn: () => {
          if (!st.done.logschoolBoard) { st.done.logschoolBoard = true; GameAPI.save(); addCoins(1); }
          toast("🖍️ 'A B C — est. 1820.' Schoolbooks were scarce, so lessons went on the board — sometimes in German, the settlers' own tongue. Jonathan Good, the first teacher, started right here. +1 🪙");
        } },
      { x: 460, emoji: "🪟", label: "Peek out the window", fn: () => {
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
        <p class="mini-sub">Raised beds shared by the whole street — tomatoes, beans, marigolds, and one very political zucchini. The watering can is your way in.</p>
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
        <p class="mini-sub">The best off-leash spot in Waterloo Park — fenced, shady, and permanently empty. It's waiting for a pup. Eby Farmstead has one who looks ready.</p>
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
    showModal(`<h2>🎁 Holiday Market — Willis Way</h2>
      <p class="mini-sub">${left.length ? "Wrap a gift for someone who brought Uptown a little sparkle this year. Everyone says thank you in coin." : "Every gift is wrapped and delivered — the whole street is glowing. Literal light strings, actually."}</p>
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
    { id: "mailbox", x: 1062, icon: "💌", label: "Peek in the mailbox", coins: 2,
      title: "Mail for Number 85!",
      text: "Tucked behind the bills is a watercolour postcard from Lake Erie — 'Wish you were here, from the other shore.' Someone downstairs has excellent taste.",
      again: "The mailbox is empty again — but it still smells faintly of envelopes." },
    { id: "bench", x: 1608, icon: "🪑", label: "Take five on the bench", coins: 1,
      title: "Porch-sitting duties",
      text: "You take five and watch Albert St. drift by. A kid on bikes pedals past, waves, and peddles off. This really is the best porch on the street — and now the best bench, too.",
      again: "The bench creaks a happy hello. Regulars nod as they pass." },
    { id: "newsrack", x: 4318, icon: "🗞️", label: "Read the Uptown Times", coins: 2,
      title: "Extra! Extra!",
      text: "HEADLINE: 'ION extends platform hours — riders cheer.' Below the fold: the Grist Mill's water wheel turns again after a very long nap. You feel richer for the news (and the coin someone folded into the rack).",
      again: "You re-read your favourite headline. It's still your favourite headline." },
    { id: "fountain", x: 8215, icon: "🪙", label: "Toss a coin in the fountain", coins: 2,
      title: "Wish granted!",
      text: "Your coin joins a glittering heap at the bottom of the Public Square fountain. Somewhere, a wish you didn't even know you had gets granted. +2 🪙 back for lucky you!",
      again: "You dip your fingers in the cool water. The fountain burbles approval." },
    { id: "ducks", x: 12660, icon: "🦆", label: "Befriend the ducks", coins: 2,
      title: "Quack protocol established",
      text: "You scatter a few crumbs along Silver Lake's edge. The ducks form an orderly queue — leadership! One especially dignified duck shakes your hand with its wing.",
      again: "The ducks waddle in a line to greet you. They remember you. Good." },
    { id: "squirrel", x: 13240, icon: "🐿️", label: "Say hi to the squirrel", coins: 2,
      title: "Snack Inspector promoted",
      text: "The park squirrel stands up very straight, holds one acorn like a microphone, and salutes you. You have been officially promoted to Snack Inspector of Waterloo Park. It hides a shiny coin in your pocket as a signed contract.",
      again: "The squirrel salutes again. The acorn microphone is ready." },
    { id: "picnic", x: 13720, icon: "📝", label: "Check under the picnic table", coins: 3,
      title: "A note left behind",
      text: "Taped under the table: a handwritten recipe for Seven Shores' famous sticky buns — and one line: 'Share with a friend.' Someone meant for you to find this.",
      again: "The note is still taped there, waiting to be shared." },
    { id: "balloon", x: 14960, icon: "🎈", label: "Chat with the balloon seller", coins: 3,
      title: "A balloon, for free!",
      text: "The balloon seller grins and ties a maple-leaf balloon to your wrist. 'On the house — someone who actually stops to talk to people on Laurel Trail deserves one.' It bobbs along nicely.",
      again: "Your balloon bobbs happily. Traffic would pay good money for this energy." },
  ];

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
          <p>All eight Uptown street secrets uncovered — from the mailbox on Albert to the ducks of Silver Lake. You notice <b>everything</b> in this town.</p>
          <p class="tiny">The whole neighbourhood feels a little brighter when you're around. 🍁</p>
          <button class="big-btn" id="rok">Case closed!</button></div>`);
        $("#rok").addEventListener("click", closeModal);
      }
    });
  }

  /* pigeons that scatter when you get close */
  const PIGEONS = [
    { x: 4470, el: "pig-king", key: "pig1", text: "🕊️ SPLOT! The King St. pigeons explode into a grey blur — one leaves a tiny feather like an apology." },
    { x: 9790, el: "pig-square", key: "pig2", text: "🕊️ The Public Square pigeons scatter off the flags — they were winning the statue-sharing contest and didn't want to lose to you." },
    { x: 11730, el: "pig-market", key: "pig3", text: "🕊️ A market pigeon flap-offs in slow motion, stealing one strawberry. Consider it a market tax." },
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