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
    { id: "mailbox", x: 652, icon: "💌", label: "Peek in the mailbox", coins: 2,
      title: "Mail for Number 85!",
      text: "Tucked behind the bills is a watercolour postcard from Lake Erie — 'Wish you were here, from the other shore.' Someone downstairs has excellent taste.",
      again: "The mailbox is empty again — but it still smells faintly of envelopes." },
    { id: "bench", x: 700, icon: "🪑", label: "Take five on the bench", coins: 1,
      title: "Porch-sitting duties",
      text: "You take five and watch Albert St. drift by. A kid on bikes pedals past, waves, and peddles off. This really is the best porch on the street — and now the best bench, too.",
      again: "The bench creaks a happy hello. Regulars nod as they pass." },
    { id: "newsrack", x: 1600, icon: "🗞️", label: "Read the Uptown Times", coins: 2,
      title: "Extra! Extra!",
      text: "HEADLINE: 'ION extends platform hours — riders cheer.' Below the fold: the Grist Mill's water wheel turns again after a very long nap. You feel richer for the news (and the coin someone folded into the rack).",
      again: "You re-read your favourite headline. It's still your favourite headline." },
    { id: "fountain", x: 2020, icon: "🪙", label: "Toss a coin in the fountain", coins: 2,
      title: "Wish granted!",
      text: "Your coin joins a glittering heap at the bottom of the Public Square fountain. Somewhere, a wish you didn't even know you had gets granted. +2 🪙 back for lucky you!",
      again: "You dip your fingers in the cool water. The fountain burbles approval." },
    { id: "ducks", x: 3590, icon: "🦆", label: "Befriend the ducks", coins: 2,
      title: "Quack protocol established",
      text: "You scatter a few crumbs along Silver Lake's edge. The ducks form an orderly queue — leadership! One especially dignified duck shakes your hand with its wing.",
      again: "The ducks waddle in a line to greet you. They remember you. Good." },
    { id: "squirrel", x: 3896, icon: "🐿️", label: "Say hi to the squirrel", coins: 2,
      title: "Snack Inspector promoted",
      text: "The park squirrel stands up very straight, holds one acorn like a microphone, and salutes you. You have been officially promoted to Snack Inspector of Waterloo Park. It hides a shiny coin in your pocket as a signed contract.",
      again: "The squirrel salutes again. The acorn microphone is ready." },
    { id: "picnic", x: 4105, icon: "📝", label: "Check under the picnic table", coins: 3,
      title: "A note left behind",
      text: "Taped under the table: a handwritten recipe for Seven Shores' famous sticky buns — and one line: 'Share with a friend.' Someone meant for you to find this.",
      again: "The note is still taped there, waiting to be shared." },
    { id: "balloon", x: 4790, icon: "🎈", label: "Chat with the balloon seller", coins: 3,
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
    { x: 1412, el: "pig-king", key: "pig1", text: "🕊️ SPLOT! The King St. pigeons explode into a grey blur — one leaves a tiny feather like an apology." },
    { x: 2400, el: "pig-square", key: "pig2", text: "🕊️ The Public Square pigeons scatter off the flags — they were winning the statue-sharing contest and didn't want to lose to you." },
    { x: 3340, el: "pig-market", key: "pig3", text: "🕊️ A market pigeon flap-offs in slow motion, stealing one strawberry. Consider it a market tax." },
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

  /* round 78: realistic heritage storefront — modelled on the real King St N
     commercial blocks (per the city's heritage designation documents): two-storey
     brick, a wood cornice line dividing the storeys, pilasters with brackets
     rising above the roofline, corbelled + sawtooth brick frieze, segmental-arched
     windows with keystones and drip moulds, recessed off-centre entrance and
     glazed shopfronts with transoms. */
  function heritageStore(x, w, h, o) {
    const y0 = FEET - h;
    const SF = FEET - 152;                 /* the storey-divider cornice line */
    const wall = o.wall, trim = o.trim, base = o.base || trim;
    const dark = "rgba(0,0,0,.16)";
    /* corbelled + sawtooth frieze under the cornice */
    let corbels = "";
    for (let i = 0; i * 11 < w - 8; i++) corbels += `<rect x="${x + 4 + i * 11}" y="${y0 + 3}" width="5" height="7" fill="${dark}"/>`;
    let saw = `M${x} ${y0 + 13}`;
    for (let sx = x; sx < x + w - 10; sx += 10) saw += ` l5 -5 l5 5`;
    /* corner pilasters — their brackets rise above the roofline, like the real blocks */
    const pilasters = [x + 2, x + w - 8].map((px) => `
      <rect x="${px}" y="${y0 + 12}" width="6" height="${SF - y0 - 4}" fill="${trim}" opacity=".85"/>
      <path d="M${px} ${y0 + 12} V${SF + 8}" stroke="rgba(0,0,0,.12)" stroke-width="1"/>
      <rect x="${px - 1.5}" y="${y0 - 15}" width="9" height="8" rx="1.5" fill="${trim}"/>
      <path d="M${px - 1.5} ${y0 - 7} h9" stroke="rgba(0,0,0,.2)" stroke-width="1.5"/>`).join("");
    /* second-storey segmental-arched windows: drip mould, keystone, fanlight, sill */
    let wins = o.wins;
    if (!wins) {
      const n = w >= 140 ? 3 : 2;
      const gap = (w - n * 22) / (n + 1);
      wins = Array.from({ length: n }, (_, i) => x + gap * (i + 1) + 22 * i);
    }
    const wy = y0 + 34, wh = Math.min(88, SF - wy - 16);
    const upWin = (wx) => `
      <path d="M${wx - 2} ${wy} A13 9 0 0 1 ${wx + 24} ${wy}" fill="none" stroke="${trim}" stroke-width="3"/>
      <path d="M${wx} ${wy} A11 7 0 0 1 ${wx + 22} ${wy}" fill="#a8c6dc"/>
      <rect x="${wx + 8}" y="${wy - 10}" width="6" height="7" rx="1" fill="${trim}"/>
      <rect x="${wx}" y="${wy}" width="22" height="${wh}" fill="#a8c6dc" stroke="${trim}" stroke-width="2.5"/>
      <path d="M${wx + 11} ${wy} V${wy + wh} M${wx} ${wy + wh * 0.45} H${wx + 22}" stroke="${trim}" stroke-width="1.5"/>
      <path d="M${wx + 3} ${wy + wh - 5} L${wx + 17} ${wy + 6}" stroke="#fff" stroke-width="3" opacity=".25" stroke-linecap="round"/>
      <rect x="${wx - 3}" y="${wy + wh}" width="28" height="4" rx="1.5" fill="${trim}"/>`;
    /* the shopfront: glazed display windows + a recessed off-centre entrance */
    const doorW = w < 120 ? 32 : 42;
    let dx, zones;
    if (w < 120) {
      dx = Math.round(x + w * 0.58);
      zones = [[x + 8, Math.round(x + w * 0.52) - 2]];
    } else {
      dx = Math.round(x + w * 0.55 - doorW / 2);
      zones = [[x + 8, dx - 8], [dx + doorW + 8, x + w - 8]];
    }
    const shopfront = zones.map(([zx0, zx1]) => {
      const zw = zx1 - zx0;
      if (zw < 14) return "";
      const panes = zw > 34 ? 3 : 2;
      let munt = "";
      for (let i = 1; i < panes; i++) munt += `<path d="M${zx0 + (zw / panes) * i} 461 V544" stroke="${trim}" stroke-width="1.6"/>`;
      return `
      <rect x="${zx0}" y="461" width="${zw}" height="83" fill="#b7d4e8" stroke="${trim}" stroke-width="3"/>
      ${munt}
      <path d="M${zx0} 486 H${zx1}" stroke="${trim}" stroke-width="1.4"/>
      <path d="M${zx0 + 4} 538 L${zx0 + zw * 0.4} 468" stroke="#fff" stroke-width="3.5" opacity=".2" stroke-linecap="round"/>`;
    }).join("");
    /* goods lined up along the bottom of the display windows */
    const items = o.display || [];
    let disp = "";
    zones.forEach(([zx0, zx1], zi) => {
      const zw = zx1 - zx0;
      if (zw < 14) return;
      const mine = items.slice(zi === 0 ? 0 : 2, zi === 0 ? 2 : 4);
      /* step shrinks so every item always fits the pane */
      const step = Math.min(17, Math.max(10, (zw - 10) / Math.max(1, mine.length)));
      const fsize = zw >= 34 ? 13 : 10.5;
      mine.forEach((e, i) => {
        const ix = zx0 + 6 + i * step;
        if (ix + fsize > zx1) return;
        disp += `<text x="${ix}" y="537" font-size="${fsize}">${e}</text>`;
      });
      disp += `<rect x="${zx0 + 3}" y="539" width="${zw - 6}" height="3" rx="1.5" fill="rgba(60,40,30,.35)"/>`;
    });
    const door = `
      <rect x="${dx - 5}" y="461" width="5" height="83" fill="rgba(0,0,0,.25)"/>
      <rect x="${dx + doorW}" y="461" width="5" height="83" fill="rgba(0,0,0,.25)"/>
      <rect x="${dx}" y="461" width="${doorW}" height="83" rx="2" fill="${o.door}"/>
      <rect x="${dx + 4}" y="466" width="${doorW - 8}" height="34" rx="2" fill="#cfe8f7"/>
      <path d="M${dx + doorW / 2} 466 V500" stroke="${o.door}" stroke-width="1.5"/>
      <path d="M${dx + doorW - 10} 496 h6" stroke="#fff" stroke-width="2.5" opacity=".8" stroke-linecap="round"/>
      <rect x="${dx + 4}" y="524" width="${doorW - 8}" height="14" rx="2" fill="rgba(0,0,0,.22)"/>
      <rect x="${dx - 4}" y="544" width="${doorW + 8}" height="5" rx="2" fill="rgba(0,0,0,.18)"/>`;
    /* the fascia sign band + transom */
    const fs = Math.min(15, Math.max(8, (w - 26) / (Math.max(6, o.sign.length) * 0.58)));
    const fascia = `
      <rect x="${x + 4}" y="416" width="${w - 8}" height="30" rx="3" fill="${o.signBg}" stroke="${trim}" stroke-width="1.5"/>
      <text x="${x + w / 2}" y="${o.sub ? 429 : 435.5}" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="${fs.toFixed(1)}" fill="${o.signFg}">${o.sign}</text>
      ${o.sub ? `<text x="${x + w / 2}" y="441.5" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5.5" fill="${o.signFg}" opacity=".85">${o.sub}</text>` : ""}
      <rect x="${x + 8}" y="448" width="${w - 16}" height="11" fill="#b7d4e8" stroke="${trim}" stroke-width="2"/>
      ${Array.from({ length: Math.floor((w - 16) / 12) }, (_, i) => `<path d="M${x + 14 + i * 12} 448 V459" stroke="${trim}" stroke-width="1.2"/>`).join("")}`;
    /* striped awnings over the display windows only (never over the door) */
    const awning = o.awning ? zones.map(([zx0, zx1]) => {
      const zw = zx1 - zx0;
      if (zw < 14) return "";
      return `<g>${Array.from({ length: Math.ceil(zw / 13) }, (_, i) =>
        `<path d="M${zx0 + i * 13} 459 h13 l-3 19 l-7 0 Z" fill="${i % 2 ? "#ffffff" : o.awning}"/>`).join("")}</g>`;
    }).join("") : "";
    /* a little address plate by the entrance — sized to the address, placed
       on whichever display window has room (round 89: Seven Shores' longer
       "10 REGINA ST N" plate moves to the street-side window) */
    const plate = o.addr ? (() => {
      const pw = Math.min(44, Math.max(30, o.addr.length * 3.1));
      const last = zones[zones.length - 1];
      const first = zones[0];
      const zone = (last[1] - last[0]) >= pw ? last : first;
      const zw = zone[1] - zone[0];
      if (zw < pw) return "";
      const px = zone === last ? zone[1] - pw - 1 : zone[0] + 1;
      return `<rect x="${px}" y="466" width="${pw}" height="11" rx="2" fill="#fffdf5" stroke="rgba(0,0,0,.2)"/>
        <text x="${px + pw / 2}" y="474" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.6" fill="#5a4636">${o.addr}</text>`;
    })() : "";
    return `
    <g>
      <rect x="${x - 4}" y="${y0 - 8}" width="${w + 8}" height="10" rx="2" fill="${trim}"/>
      <rect x="${x - 5}" y="${y0 - 11}" width="${w + 10}" height="4" rx="2" fill="rgba(255,255,255,.5)"/>
      ${corbels}
      <path d="${saw}" stroke="${dark}" stroke-width="1.6" fill="none"/>
      <rect x="${x - 5}" y="${y0 + 14}" width="${w + 10}" height="7" rx="2" fill="${trim}"/>
      <rect x="${x - 5}" y="${y0 + 21}" width="${w + 10}" height="3" fill="rgba(0,0,0,.14)"/>
      <rect x="${x}" y="${y0 + 23}" width="${w}" height="${SF - y0 - 23}" fill="${wall}"/>
      ${pilasters}
      ${wins.map(upWin).join("")}
      <rect x="${x - 6}" y="${SF}" width="${w + 12}" height="7" rx="2" fill="${trim}"/>
      <rect x="${x - 6}" y="${SF + 7}" width="${w + 12}" height="3" fill="rgba(0,0,0,.18)"/>
      ${fascia}
      ${shopfront}
      ${disp}
      ${door}
      ${plate}
      ${awning}
      <rect x="${x + 4}" y="544" width="${w - 8}" height="16" fill="${base}"/>
      <path d="M${x + 4} 552 H${x + w - 4}" stroke="rgba(0,0,0,.12)" stroke-width="1.5"/>
      ${o.extra || ""}
    </g>`;
  }

  /* round 71: the real King Street — Huether Hotel, 59 King St N.
     A four-storey Second Empire landmark in buff brick: mansard slate
     roof with dormers, corbelled brickwork, arched stone entrance and
     keystones. Rebscher's Lion Brewery dates to 1842 — one of Canada's
     oldest breweries; the hotel has stood here since 1855. */
  function huetherHotel() {
    const x0 = 20, x1 = 194, w = x1 - x0, cx = 107;
    const brick = "#d9b878", stone = "#eadfc4", slate = "#5a6b7c", glass = "#8fb4d4";
    let brickLines = "";
    for (let yy = 258; yy < 402; yy += 9) brickLines += `<path d="M${x0} ${yy} H${x1}" stroke="rgba(120,84,40,.13)" stroke-width="1"/>`;
    const archWin = (wx, wy, ww, wh) => `
      <path d="M${wx} ${wy + wh} V${wy + ww / 2} A${ww / 2} ${ww / 2} 0 0 1 ${wx + ww} ${wy + ww / 2} V${wy + wh} Z" fill="${glass}" stroke="${stone}" stroke-width="3"/>
      <path d="M${wx + ww / 2} ${wy + 3} V${wy + wh}" stroke="${stone}" stroke-width="1.5"/>
      <rect x="${wx + ww / 2 - 3}" y="${wy - 5}" width="6" height="7" fill="${stone}"/>`;
    const dormer = (dx) => `
      <path d="M${dx - 10} 234 V213 L${dx} 205 L${dx + 10} 213 V234 Z" fill="${stone}" stroke="rgba(0,0,0,.15)" stroke-width="1"/>
      <path d="M${dx - 5} 231 V217 A5 5 0 0 1 ${dx + 5} 217 V231 Z" fill="${glass}" stroke="#46586a" stroke-width="1.4"/>`;
    return `
    <g>
      <!-- mansard slate roof, ridge and dormers -->
      <path d="M${x0 + 2} 240 L${x0 + 16} 208 H${x1 - 16} L${x1 - 2} 240 Z" fill="${slate}"/>
      <path d="M${x0 + 6} 232 H${x1 - 6} M${x0 + 10} 224 H${x1 - 10} M${x0 + 13} 216 H${x1 - 13}" stroke="#46586a" stroke-width="1.4"/>
      <rect x="${x0 + 14}" y="202" width="${w - 28}" height="7" rx="3" fill="#46586a"/>
      ${dormer(58)}${dormer(107)}${dormer(156)}
      <!-- cornice + corbelled brickwork -->
      <rect x="${x0 - 4}" y="238" width="${w + 8}" height="9" rx="2" fill="${stone}"/>
      ${Array.from({ length: 12 }, (_, i) => `<rect x="${x0 + 4 + i * 14}" y="247" width="6" height="5" fill="rgba(120,84,40,.35)"/>`).join("")}
      <!-- buff brick, four storeys -->
      <rect x="${x0}" y="252" width="${w}" height="152" fill="${brick}"/>
      ${brickLines}
      ${archWin(40, 264, 16, 22)}${archWin(80, 264, 16, 22)}${archWin(120, 264, 16, 22)}${archWin(160, 264, 16, 22)}
      <rect x="${x0 - 2}" y="298" width="${w + 4}" height="4" fill="${stone}"/>
      ${archWin(46, 310, 18, 30)}${archWin(98, 310, 18, 30)}${archWin(150, 310, 18, 30)}
      <rect x="${x0 - 2}" y="350" width="${w + 4}" height="4" fill="${stone}"/>
      ${archWin(46, 360, 18, 32)}${archWin(98, 360, 18, 32)}${archWin(150, 360, 18, 32)}
      <rect x="${x0 - 2}" y="402" width="${w + 4}" height="4" fill="${stone}"/>
      <!-- corner quoins -->
      ${Array.from({ length: 6 }, (_, i) => `<rect x="${x0 - 3}" y="${256 + i * 25}" width="7" height="11" fill="${stone}"/><rect x="${x1 - 4}" y="${268 + i * 25}" width="7" height="11" fill="${stone}"/>`).join("")}
      <!-- the hotel sign -->
      <rect x="${x0 + 6}" y="412" width="${w - 12}" height="28" rx="4" fill="#31404a" stroke="#c9a227" stroke-width="2"/>
      <text x="${cx}" y="432" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="16" fill="#ffd166">Huether Hotel</text>
      <!-- stone ground floor: Cafe 1842, Lion Brewery, arched entrance -->
      <rect x="${x0}" y="444" width="${w}" height="${FEET - 444}" fill="${stone}"/>
      <text x="${cx}" y="460" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#7a6a4e">59 KING ST N · EST. 1855 · LION BREWERY EST. 1842</text>
      <text x="${cx}" y="470" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#8a7a5e">AT THE CORNER OF KING &amp; PRINCESS ST</text>
      <path d="M${cx - 17} ${FEET} V494 A17 17 0 0 1 ${cx + 17} 494 V${FEET} Z" fill="#3c2f28"/>
      <path d="M${cx - 17} ${FEET} V494 A17 17 0 0 1 ${cx + 17} 494 V${FEET}" fill="none" stroke="#c9b896" stroke-width="5"/>
      <rect x="${cx - 4}" y="472" width="8" height="8" fill="#c9b896"/>
      <path d="M${cx - 11} 502 V${FEET} M${cx} 496 V${FEET} M${cx + 11} 502 V${FEET}" stroke="#5a4636" stroke-width="1.6"/>
      <rect x="${x0 + 8}" y="498" width="52" height="46" rx="3" fill="#cfe8f7" stroke="#b9a67e" stroke-width="3"/>
      <text x="${x0 + 34}" y="493" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#5a4636">CAFÉ 1842</text>
      <!-- round 96: the Jazz Room blade sign by the Café 1842 doors -->
      <g>
        <rect x="${x0 - 10}" y="468" width="3" height="30" fill="#46586a"/>
        <rect x="${x0 - 27}" y="468" width="19" height="42" rx="3" fill="#31404a" stroke="#c9a227" stroke-width="1.6"/>
        <text x="${x0 - 17.5}" y="482" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="#ffd166">♪</text>
        <text x="${x0 - 17.5}" y="492" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#f2ead6">JAZZ</text>
        <text x="${x0 - 17.5}" y="500" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#f2ead6">ROOM</text>
      </g>
      <rect x="${x1 - 60}" y="498" width="52" height="46" rx="3" fill="#cfe8f7" stroke="#b9a67e" stroke-width="3"/>
      <text x="${x1 - 34}" y="493" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#5a4636">LION BREWERY</text>
    </g>`;
  }

  /* round 71: the heritage back row — real King St N neighbours drawn
     behind the storefronts so the block reads like the real uptown.
     round 113: the bands now run in TRUE street order, west→east =
     south→north reversed: 272 Morty's & MacGregor at the north-end
     gateway, then Ethel's 114, Tim Hortons 109, Caesar 90, Midnight Run
     84, Roost 85, Gold Crown 71, The Order 56, Grillies 50, Hop House
     49, Princess Twin 46, White Rabbit 47, Kindred 34, Old Firehall 35,
     Carry-On 32, Coffee Culture 31, Champa 21, Lost Vessel 13, Ajisen
     15 and Pur & Simple 2 down at the King St S seam. The 1913 Old Post
     Office tower stands by the 35 King St N block. */
  function kingBackRow() {
    const band = (x, w, y, t, bg, fg) => `
      <rect x="${x}" y="${y}" width="${w}" height="17" rx="3" fill="${bg}" stroke="rgba(255,255,255,.35)" stroke-width="1"/>
      <text x="${x + w / 2}" y="${y + 12}" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="${fg}">${t}</text>`;
    const bldg = (x, w, h, c, trim, signs) => {
      const top = FEET - h;
      /* round 78: faint brick courses so the heritage block reads as masonry */
      let brickLines = "";
      for (let yy = top + 16; yy < FEET - 60; yy += 8) brickLines += `<path d="M${x} ${yy} H${x + w}" stroke="rgba(0,0,0,.07)" stroke-width="1"/>`;
      let win = "";
      const rows = Math.max(2, Math.floor((h - 130) / 52));
      for (let r = 0; r < rows; r++) {
        const wy = top + 58 + r * 52;
        for (let i = 0; i < Math.floor(w / 42); i++) {
          win += `<rect x="${x + 16 + i * 42}" y="${wy}" width="18" height="30" rx="8" fill="#9db8cf" stroke="${trim}" stroke-width="2"/>
            <rect x="${x + 13 + i * 42}" y="${wy + 30}" width="24" height="3.5" rx="1.5" fill="${trim}"/>`;
        }
      }
      /* dentil cornice under the parapet cap */
      let dentils = "";
      for (let dx = x + 3; dx < x + w - 5; dx += 10) dentils += `<rect x="${dx}" y="${top + 3}" width="4.5" height="4.5" fill="rgba(0,0,0,.2)"/>`;
      return `
      <rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${c}"/>
      ${brickLines}
      <rect x="${x - 4}" y="${top - 8}" width="${w + 8}" height="10" rx="2" fill="${trim}"/>
      <rect x="${x - 5}" y="${top - 11}" width="${w + 10}" height="4" rx="2" fill="rgba(255,255,255,.45)"/>
      ${dentils}
      <rect x="${x - 4}" y="${top + 8}" width="${w + 8}" height="4" fill="rgba(0,0,0,.18)"/>
      ${win}${signs}`;
    };
    const tower = `
      <rect x="462" y="104" width="54" height="52" fill="#96705f"/>
      <rect x="458" y="98" width="62" height="8" rx="2" fill="#e8dcc2"/>
      <path d="M458 98 L489 74 L520 98 Z" fill="#5a6b7c"/>
      <rect x="487" y="64" width="4" height="12" fill="#46586a"/>
      <circle cx="489" cy="122" r="12" fill="#f6f2e6" stroke="#46586a" stroke-width="2.5"/>
      <path d="M489 122 V114 M489 122 L495 125" stroke="#33424e" stroke-width="2" stroke-linecap="round"/>
      <text x="489" y="148" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#f2ead6">OLD POST OFFICE · 1913</text>`;
    return `
    <g>
      ${bldg(-6, 150, 420, "#8f5e4a", "#e0d3bd", band(4, 134, FEET - 420 + 13, "MORTY'S PUB · 272 KING ST N", "#7a1f1f", "#ffd166") + band(4, 134, FEET - 420 + 34, "MACGREGOR · 32 CENTRAL ST", "#2e4a3c", "#fff"))}
      ${bldg(146, 144, 412, "#7d6858", "#e6dcc6", band(154, 128, FEET - 412 + 13, "ETHEL'S LOUNGE · 114 KING ST N", "#3a1f4d", "#ff9ecf") + band(154, 128, FEET - 412 + 34, "TIM HORTONS · 109 KING ST N", "#DA291C", "#fff"))}
      ${bldg(292, 136, 424, "#a0705a", "#efe3cd", band(300, 120, FEET - 424 + 13, "1858 CAESAR · 90 KING ST N", "#7a1f2b", "#ffd166") + band(300, 120, FEET - 424 + 34, "MIDNIGHT RUN · 84 KING ST N", "#1b1b2f", "#9ad1ff"))}
      ${bldg(430, 118, 410, "#96705f", "#e8dcc2", band(438, 102, FEET - 410 + 13, "ROOST · 85 KING ST N", "#7a1f4e", "#ffd9e8") + band(438, 102, FEET - 410 + 34, "GOLD CROWN BREWERY · 71", "#8a6d1f", "#fff") + band(438, 102, FEET - 410 + 55, "CROWN BAR &amp; SOCIAL · 56 KING ST N", "#1f1a33", "#ffd166"))}
      <g transform="translate(278 0)">${tower}</g>
      ${bldg(550, 150, 414, "#6e5a50", "#d9cbb2", band(558, 134, FEET - 414 + 13, "GRILLIES · 50 KING ST N", "#33415c", "#fff") + band(558, 134, FEET - 414 + 34, "HOP HOUSE · 49 KING ST N", "#7b4a12", "#ffd166"))}
      ${bldg(702, 130, 420, "#8a6a52", "#e4d8c0", band(710, 114, FEET - 420 + 13, "PRINCESS TWIN CINEMAS · 46", "#7a1f2b", "#ffd166") + band(710, 114, FEET - 420 + 34, "WHITE RABBIT PH · 47", "#14532d", "#fff") + band(710, 114, FEET - 420 + 55, "KINDRED SPIRIT · 34 KING ST N", "#800f2f", "#ffd166"))}
      ${bldg(834, 132, 412, "#75604e", "#ddd0b8", band(842, 116, FEET - 412 + 13, "OLD FIREHALL · 35 KING ST N", "#b3567a", "#fff") + band(842, 116, FEET - 412 + 34, "CARRY-ON COMICS · 32 KING ST N", "#1d3557", "#fff") + band(842, 116, FEET - 412 + 55, "COFFEE CULTURE · 31 KING ST N", "#4a2c1a", "#ffd166") + band(842, 116, FEET - 412 + 76, "CHAMPA KITCHEN · 21 KING ST N", "#6a4c93", "#fff") + band(842, 116, FEET - 412 + 97, "LOST VESSEL · 13 KING ST N", "#274b65", "#ffd166") + band(842, 116, FEET - 412 + 118, "AJISEN RAMEN · 15 KING ST N", "#b3271e", "#fff") + band(842, 116, FEET - 412 + 139, "PUR & SIMPLE · 2 KING ST N", "#1f6f54", "#fff"))}
    </g>`;
  }

  /* round 71: a BIA-style King St N directory kiosk on the sidewalk */
  function dirKiosk(x) {
    const rows = ["59 HUETHER HOTEL", "35 OLD POST OFFICE", "PRINCESS TWIN · 46", "KATSUYA 23 · CHAMPA 21", "WATAMI 14 · DALDONGNAE 51", "ROOST 85 · CAESAR BAR 90", "OLD GOAT BOOKS · 8 WILLIAM ST E", "↑ PUBLIC SQUARE · ION →"];
    const list = rows.map((r, i) => `<text x="${x + 23}" y="${492 + i * 9}" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#33424e">${r}</text>`).join("");
    return `
    <g>
      <rect x="${x - 3}" y="468" width="52" height="92" rx="4" fill="#37474f"/>
      <rect x="${x}" y="472" width="46" height="84" rx="2" fill="#f4f1e8"/>
      <rect x="${x - 3}" y="462" width="52" height="8" rx="3" fill="#2f3e46"/>
      <text x="${x + 23}" y="482" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#1f6f54">KING ST N DIRECTORY</text>
      ${list}
    </g>`;
  }

  /* round 72: Waterloo Public Square — the real surroundings.
     The square sits at 75 King Street South, the corner of King &
     Willis Way (opened May 2009 on the former Waterloo Square Mall
     site, National Urban Design Award 2010). Around the plaza: City
     Hall at 100 Regina St S, the Cenotaph at Peace Grove, Seagram
     Lofts, the Clay & Glass Gallery (25 Caroline St N), the Uptown
     Parkade and the Waterloo Bell public-art piece. */
  function squareBackRow() {
    const flagCA = (fx) => `
      <rect x="${fx - 1.5}" y="238" width="3" height="64" fill="#7d8a99"/>
      <rect x="${fx + 1.5}" y="240" width="34" height="20" fill="#fff"/>
      <rect x="${fx + 1.5}" y="240" width="9" height="20" fill="#d52b1e"/>
      <rect x="${fx + 26.5}" y="240" width="9" height="20" fill="#d52b1e"/>
      <text x="${fx + 18.5}" y="255" text-anchor="middle" font-size="9">🍁</text>`;
    const flagON = (fx) => `
      <rect x="${fx - 1.5}" y="238" width="3" height="64" fill="#7d8a99"/>
      <rect x="${fx + 1.5}" y="240" width="34" height="20" fill="#fff"/>
      <rect x="${fx + 1.5}" y="240" width="34" height="8" fill="#d52b1e"/>
      <circle cx="${fx + 18.5}" cy="254" r="4" fill="#d52b1e" opacity=".8"/>`;
    return `
    <g transform="translate(190 0)">
      <!-- Waterloo City Hall — 100 Regina St S ("City Centre") — round 115: moved to its true spot on the King St S row -->
      <rect x="950" y="300" width="170" height="260" fill="#cdd3da"/>
      <rect x="946" y="292" width="178" height="10" rx="3" fill="#aab2bd"/>
      <rect x="950" y="306" width="170" height="26" fill="#37474f"/>
      <text x="1035" y="317" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9.5" fill="#ffd166">WATERLOO CITY HALL</text>
      <text x="1035" y="328" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#cfd8e3">100 REGINA ST S · CITY CENTRE</text>
      ${[0, 1, 2].map((r) => `<rect x="962" y="${344 + r * 34}" width="146" height="20" rx="3" fill="#9db8cf" stroke="#e8edf2" stroke-width="2"/>${[1, 2, 3, 4, 5, 6, 7].map((c) => `<path d="M${(962 + c * 18.25).toFixed(1)} ${344 + r * 34} V${364 + r * 34}" stroke="#e8edf2" stroke-width="1.2"/>`).join("")}`).join("")}
      <rect x="950" y="444" width="170" height="5" fill="#aab2bd"/>
      <rect x="962" y="480" width="30" height="80" rx="3" fill="#8fa3b8"/>
      <rect x="956" y="472" width="42" height="8" rx="2" fill="#546e7a"/>
      <path d="M977 480 V560" stroke="#e8edf2" stroke-width="1.4"/>
      <circle cx="986" cy="522" r="2" fill="#ffd166"/>
      <rect x="958" y="556" width="38" height="4" rx="2" fill="#aab2bd"/>
      ${flagCA(968)}${flagON(1102)}
      </g>
      <g transform="translate(38 0)">
      <!-- Cenotaph at Peace Grove, near City Hall -->
      <rect x="1098" y="536" width="52" height="24" rx="3" fill="#b9b2c6"/>
      <path d="M1108 536 L1112 486 L1136 486 L1140 536 Z" fill="#9aa2b5"/>
      <rect x="1110" y="478" width="28" height="9" rx="2" fill="#b9b2c6"/>
      <text x="1124" y="514" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6" fill="#414a5c">CENOTAPH</text>
      <circle cx="1116" cy="526" r="3" fill="#d52b1e"/><circle cx="1124" cy="529" r="3" fill="#d52b1e"/><circle cx="1132" cy="526" r="3" fill="#d52b1e"/>
      </g>
      <g transform="translate(-190 0)">
      <!-- Seagram Lofts -->
      <rect x="1150" y="160" width="160" height="400" fill="#9c6b4f"/>
      <rect x="1146" y="152" width="168" height="10" rx="3" fill="#7d5238"/>
      <!-- round 98: Abe Erb rooftop sign — 15 King St S, the pub named for Waterloo's founder -->
      <rect x="1226" y="140" width="6" height="16" fill="#7d5238"/>
      <rect x="1156" y="112" width="148" height="32" rx="7" fill="#1f4d3a" stroke="#ffd166" stroke-width="2.5"/>
      <text x="1230" y="126" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#ffd166">🍺 ABE ERB</text>
      <text x="1230" y="138" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.2" fill="#e8f5ee">15 KING ST S · CASUAL · CRAFTED · INTENTIONAL</text>
      <rect x="1150" y="168" width="160" height="20" fill="#5d3a28"/>
      <text x="1230" y="182" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#ffd9a0">SEAGRAM LOFTS</text>
      ${[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => `<rect x="${1162 + c * 36}" y="${198 + r * 62}" width="26" height="42" rx="2" fill="#41586e" stroke="#e0d3bd" stroke-width="2"/><path d="M${1175 + c * 36} ${198 + r * 62} V${240 + r * 62}" stroke="#e0d3bd" stroke-width="1.4"/>`).join("")).join("")}
      </g>
      <!-- Clay & Glass Gallery — 25 Caroline St N -->
      <rect x="1320" y="360" width="140" height="200" fill="#8a6a48"/>
      <rect x="1316" y="352" width="148" height="12" rx="3" fill="#6b4f33"/>
      <rect x="1328" y="372" width="124" height="150" rx="4" fill="#bcd9ea" stroke="#6b4f33" stroke-width="4"/>
      ${[1, 2, 3].map((i) => `<path d="M${1328 + i * 31} 372 V522 M1328 ${372 + i * 37.5} H1452" stroke="#6b4f33" stroke-width="2"/>`).join("")}
      <rect x="1330" y="378" width="120" height="15" rx="3" fill="#fffdf5"/>
      <text x="1390" y="389" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#5d4433">CLAY & GLASS GALLERY · 25 CAROLINE ST N</text>
      <!-- Uptown Parkade -->
      <rect x="1700" y="210" width="156" height="350" fill="#b9b2c6"/>
      <rect x="1696" y="202" width="164" height="10" rx="3" fill="#8e8899"/>
      <rect x="1700" y="216" width="156" height="18" fill="#414a5c"/>
      <text x="1778" y="229" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#ffd166">UPTOWN PARKADE</text>
      ${[0, 1, 2, 3].map((r) => {
        const oy = 244 + r * 62;
        return `<rect x="1710" y="${oy}" width="136" height="46" rx="3" fill="#6e6880"/>
          <rect x="${r % 2 ? 1722 : 1790}" y="${oy + 16}" width="34" height="15" rx="5" fill="${["#e5533d", "#4361ee", "#06d6a0", "#ffd166"][r]}"/>
          <circle cx="${r % 2 ? 1730 : 1798}" cy="${oy + 33}" r="4" fill="#2b2d42"/><circle cx="${r % 2 ? 1748 : 1816}" cy="${oy + 33}" r="4" fill="#2b2d42"/>`;
      }).join("")}
      <!-- round 108: "Triad: Dual, Interface and Reunited" — Ann Roberts, 1981, lost-wax bronze;
           the City of Waterloo's FIRST public art commission. Stolen October 29, 2026 from in front
           of the Uptown Parkade, 60 King St S — valued near $175,000, still missing. The plinth
           stands empty: a MISSING poster taped to it, candles kept by the community. -->
      <g>
        <ellipse cx="1720" cy="557" rx="44" ry="5" fill="#3d2417" opacity=".45"/>
        <rect x="1698" y="549" width="44" height="8" rx="2" fill="#7a5c48" stroke="#5d4433" stroke-width="1.2"/>
        <rect x="1704" y="514" width="32" height="35" rx="2" fill="#b9b2c6" stroke="#7d8a99" stroke-width="1.5"/>
        <rect x="1700" y="508" width="40" height="7" rx="2" fill="#cdd3da" stroke="#7d8a99" stroke-width="1"/>
        <text x="1720" y="544" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5" fill="#414a5c">TRIAD · 1981</text>
        <g transform="rotate(-2 1741 529)">
          <rect x="1726" y="516" width="30" height="26" rx="2" fill="#fffdf5" stroke="#c9c2b8" stroke-width="1"/>
          <text x="1741" y="525" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="6.5" fill="#d52b1e">MISSING</text>
          <text x="1741" y="532" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.2" fill="#414a5c">TRIAD · ANN ROBERTS</text>
          <text x="1741" y="538" text-anchor="middle" font-family="Arial" font-size="3.8" fill="#414a5c">STOLEN OCT 29 2026</text>
        </g>
        <rect x="1684" y="545" width="5" height="12" rx="1.5" fill="#f2ead6"/>
        <path d="M1686.5 539 q3 4 0 7 q-3 -3 0 -7" fill="#ffb703"/>
        <rect x="1692" y="548" width="4" height="9" rx="1.5" fill="#e8a13c"/>
        <path d="M1694 543 q2.4 3.2 0 5.6 q-2.4 -2.4 0 -5.6" fill="#fb8500"/>
        <text x="1720" y="564" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.6" fill="#f2ead6">🕯️ TRIAD STOLEN · WRPS 519-570-9777 EXT. 6399</text>
      </g>
      <!-- round 107: The Waterloo Bell — Bell for Kepler (Royden Rabinowitch, 2009).
           10 feet of corten steel, 6,750 lbs, asymmetric: head, body and legs slightly
           out of balance "like humans or communities in motion"; barrel-stave seams and
           hoop bands — domestic, agricultural, industrial Waterloo artefacts. -->
      <g>
        <rect x="1496" y="550" width="68" height="10" rx="2" fill="#7a5c48" stroke="#5d4433" stroke-width="1.5"/>
        <path d="M1508 504 h46 v44 h-46 Z" fill="#9c5a33" stroke="#6e3f22" stroke-width="2"/>
        <path d="M1512 460 h38 v44 h-38 Z" fill="#a5623a" stroke="#6e3f22" stroke-width="2"/>
        <path d="M1516 430 h30 v30 h-30 Z" fill="#b06a3e" stroke="#6e3f22" stroke-width="2"/>
        <path d="M1510 500 h50 v6 h-50 Z" fill="#6e4a2a"/><path d="M1508 456 h46 v6 h-46 Z" fill="#6e4a2a"/>
        <path d="M1518 504 v44 M1530 504 v44 M1542 504 v44 M1522 460 v44 M1534 460 v44 M1526 430 v30 M1536 430 v30" stroke="#6e3f22" stroke-width="1.2" opacity=".75"/>
        <path d="M1520 432 Q1531 418 1542 432" fill="none" stroke="#6e4a2a" stroke-width="2.5"/>
        <ellipse cx="1531" cy="548" rx="23" ry="4.5" fill="#3d2417"/>
        <text x="1530" y="558" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="4.6" fill="#f2ead6">🔔 BELL FOR KEPLER · RABINOWITCH · 2009</text>
      </g>
    </g>`;
  }

  function catNap(x, s = 1) {
    return `<g transform="translate(${x} ${FEET}) scale(${s})">
      <ellipse cx="0" cy="-10" rx="20" ry="11" fill="#e8a13c"/>
      <circle cx="15" cy="-15" r="8" fill="#e8a13c"/>
      <path d="M10 -21 l2 -6 4 5 Z M17 -22 l4 -5 2 6 Z" fill="#e8a13c"/>
      <path d="M-18 -6 q-11 -2 -9 -13" stroke="#e8a13c" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M12 -15 q2 1.5 4 0 M18 -14 q1.5 1 3 0" stroke="#8a5a34" stroke-width="1.5" fill="none"/>
      <path d="M22 -11 l5 1 M22 -9 l5 2" stroke="#fff" stroke-width="1" opacity=".8"/>
      <text x="30" y="-24" font-size="9" fill="#9a8368">z z</text>
    </g>`;
  }

  function tree(x, y, s = 1) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-8" y="-10" width="16" height="70" rx="7" fill="#8d5b4c"/>
      <circle cx="0" cy="-40" r="42" fill="#5fae54"/><circle cx="-30" cy="-16" r="28" fill="#6dbb60"/><circle cx="30" cy="-16" r="28" fill="#6dbb60"/>
    </g>`;
  }

  function stall(x, c1, c2, goods) {
    const y = FEET - 150;
    let stripes = "";
    for (let i = 0; i < 8; i++) {
      stripes += `<path d="M${x - 14 + i * 24} ${y} l24 0 l-8 26 l-16 0 Z" fill="${i % 2 ? c1 : c2}"/>`;
    }
    let produce = "";
    goods.forEach((g, i) => {
      produce += `<text x="${x + 16 + i * 40}" y="${FEET - 46}" font-size="26" text-anchor="middle">${g}</text>
        <rect x="${x + 4 + i * 40}" y="${FEET - 40}" width="30" height="18" rx="4" fill="#c89b6c"/>`;
    });
    return `<g>
      <rect x="${x - 6}" y="${y + 26}" width="8" height="${150 - 26}" fill="#a9825e"/>
      <rect x="${x + 166}" y="${y + 26}" width="8" height="${150 - 26}" fill="#a9825e"/>
      ${stripes}
      <rect x="${x}" y="${FEET - 60}" width="168" height="22" rx="6" fill="#b98a5a"/>
      ${produce}
    </g>`;
  }

  function lamp(x) {
    return `<g><rect x="${x - 3}" y="${FEET - 170}" width="6" height="170" rx="3" fill="#4a4a58"/>
      <circle cx="${x}" cy="${FEET - 178}" r="12" fill="#ffe9a0" stroke="#4a4a58" stroke-width="4"/></g>`;
  }

  function sign(x, label) {
    return `<g><rect x="${x - 4}" y="${FEET - 118}" width="8" height="118" fill="#7a5c48"/>
      <rect x="${x - 92}" y="${FEET - 158}" width="184" height="42" rx="10" fill="#f6ecd9" stroke="#7a5c48" stroke-width="4"/>
      <text x="${x}" y="${FEET - 131}" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="15" fill="#5a4636">${label}</text></g>`;
  }

  function patio(x) {
    return `<g transform="translate(${x} ${FEET})">
      <rect x="-3" y="-84" width="6" height="84" fill="#7a5c48"/>
      <path d="M-40 -84 Q0 -112 40 -84 Z" fill="#e5533d"/>
      <path d="M-40 -84 Q-20 -98 0 -98 Q20 -98 40 -84" stroke="#fff" stroke-width="4" fill="none" opacity=".6"/>
      <ellipse cx="0" cy="-46" rx="24" ry="7" fill="#fff" stroke="#d9c4a4" stroke-width="3"/>
      <rect x="-2.5" y="-46" width="5" height="46" fill="#7a5c48"/>
    </g>`;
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