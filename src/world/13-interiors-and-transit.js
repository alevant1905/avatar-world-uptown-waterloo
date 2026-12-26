"4"/>
    <path d="M584 306 q8 80 0 156 M596 306 q8 80 0 156 M608 306 q8 80 0 156 M620 306 q8 80 0 156" stroke="#c48fb0" stroke-width="5" fill="none"/>
    <rect x="576" y="288" width="66" height="16" rx="5" fill="#9a68e0"/><text x="609" y="300" text-anchor="middle" font-size="9" font-weight="bold" fill="#fff">FITTING</text>
    <rect x="300" y="440" width="90" height="10" rx="4" fill="#c89b6c"/><rect x="306" y="450" width="8" height="44" fill="#8a6a44"/><rect x="376" y="450" width="8" height="44" fill="#8a6a44"/>
    ${[[310, "#ffd166"], [334, "#06d6a0"], [358, "#ef476f"]].map(([fx, c]) => `<rect x="${fx}" y="430" width="22" height="10" rx="3" fill="${c}"/><rect x="${fx}" y="422" width="22" height="8" rx="3" fill="${c}" opacity=".8"/>`).join("")}
    <path d="M620 470 h26 l-4 26 h-18 Z" fill="#9a68e0"/><path d="M626 470 q7 -10 14 0" stroke="#7b4fc0" stroke-width="3" fill="none"/><path d="M646 476 h20 l-3 20 h-14 Z" fill="#ffd166"/><path d="M650 476 q6 -8 12 0" stroke="#d9a520" stroke-width="3" fill="none"/>
    <rect x="322" y="318" width="34" height="16" rx="4" fill="#fff" stroke="#ef476f" stroke-width="2" transform="rotate(-8 322 318)"/><text x="339" y="330" text-anchor="middle" font-size="9" font-weight="bold" fill="#ef476f" transform="rotate(-8 339 330)">SALE</text>
    <!-- round 65: hat-box shelf + sale banner -->
    <rect x="52" y="176" width="92" height="6" rx="3" fill="#c48fb0"/>
    <rect x="58" y="146" width="30" height="30" rx="4" fill="#9a68e0"/><ellipse cx="73" cy="146" rx="15" ry="5" fill="#7b4fc0"/><rect x="70" y="140" width="6" height="6" rx="2" fill="#ffd166"/>
    <rect x="96" y="156" width="26" height="20" rx="4" fill="#ffd166"/><ellipse cx="109" cy="156" rx="13" ry="4.5" fill="#d9a520"/>
    <rect x="96" y="96" width="96" height="34" rx="6" fill="#fff" stroke="#ef476f" stroke-width="3" transform="rotate(-3 144 113)"/><text x="144" y="119" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="13" fill="#ef476f" transform="rotate(-3 144 113)">NEW DROP ✦</text>`;
  }

  function shopHotspots() {
    return [
      ifDoor("Step back onto King Street"),
      { x: 205, emoji: "🪞", label: "Strike a pose", fn: () => {
          const st = GameAPI.state;
          const p = POSES[Math.floor(Math.random() * POSES.length)];
          st.pose = p.id; GameAPI.save();
          const bob = document.querySelector("#if-bob");
          if (bob) bob.innerHTML = buildCharacter(st, p.id);
          toast(`${p.icon} Strike a pose — ${p.n}! Looking sharp in Willis Way Wears!`);
          heartBurst(inside.px, IFEET - 130);
          beep(600, 0.06); beep(720, 0.08, "sine", 0.04, 0.07);
        } },
      { x: 385, emoji: "👕", label: "Browse the racks", fn: () => { toast("So many Uptown originals on these racks — the Collection shelf glows to the right!"); beep(520, 0.06); } },
      { x: 512, emoji: "🧵", label: "Admire the mannequin's look", fn: () => {
          toast("🧵 The blue mannequin wears this season's Uptown look: denim, sunshine yellow, and trail-walking shoes. Iconic.");
          beep(659, 0.07, "triangle");
        } },
      { x: 700, emoji: "🛍️", label: "Shop the Collection", fn: openShop },
    ];
  }

  /* ----- inside: The Huether Hotel lobby ----- */
  function hotelInteriorSvg() {
    let panels = "";
    for (let x = 20; x < 760; x += 74) panels += `<rect x="${x}" y="376" width="58" height="78" rx="5" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="3"/>`;
    let check = "";
    for (let yy = 0; yy < 3; yy++) for (let x = 0; x < 13; x++) if ((x + yy) % 2) check += `<rect x="${x * 60}" y="${470 + yy * 57}" width="60" height="57" fill="#c9c2b8" opacity=".5"/>`;
    return `
    <rect width="780" height="470" fill="#8c3b4a"/>
    <rect y="360" width="780" height="110" fill="#6b2d3a"/>${panels}
    <rect y="470" width="780" height="170" fill="#e8e2d8"/>${check}
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.15)"/>
    <g><rect x="386" y="0" width="5" height="46" fill="#5d4433"/>
      <path d="M330 66 Q388 96 446 66" stroke="#c9a227" stroke-width="5" fill="none"/>
      <circle cx="388" cy="76" r="14" fill="#ffe9a0"/><circle cx="340" cy="70" r="8" fill="#ffe9a0"/><circle cx="436" cy="70" r="8" fill="#ffe9a0"/>
      <circle cx="388" cy="76" r="26" fill="#ffe9a0" opacity=".3"/></g>
    <rect x="140" y="160" width="86" height="310" rx="12" fill="#c0392b" stroke="#8e2a20" stroke-width="6"/>
    <rect x="152" y="188" width="62" height="120" rx="6" fill="#f5d9d4" stroke="#8e2a20" stroke-width="4"/>
    <rect x="152" y="322" width="62" height="90" rx="6" fill="#a53125" stroke="#8e2a20" stroke-width="4"/>
    <rect x="150" y="168" width="66" height="16" rx="4" fill="#fff"/><text x="183" y="180" text-anchor="middle" font-size="10" font-weight="bold" fill="#c0392b">PHONE</text>
    <text x="380" y="196" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="16" fill="#e8c66a">RECEPTION</text>
    <rect x="300" y="390" width="164" height="80" rx="8" fill="#7a5c48"/>
    <rect x="294" y="380" width="176" height="14" rx="7" fill="#5d4433"/>
    <ellipse cx="380" cy="374" rx="11" ry="6" fill="#ffd23e"/><circle cx="380" cy="367" r="3.5" fill="#ffd23e"/>
    <rect x="318" y="410" width="40" height="26" rx="3" fill="#fffdf5" opacity=".9"/><rect x="404" y="410" width="40" height="26" rx="3" fill="#fffdf5" opacity=".9"/>
    <rect x="520" y="176" width="88" height="294" rx="6" fill="#5d4433"/>
    <rect x="527" y="184" width="36" height="280" rx="4" fill="#c9a227"/><rect x="565" y="184" width="36" height="280" rx="4" fill="#d4af37"/>
    <path d="M545 184 v280 M583 184 v280" stroke="#a5811c" stroke-width="3"/>
    <circle cx="564" cy="160" r="7" fill="#ffd23e"/>
    <path d="M648 470 v-260 q0 -26 26 -26 h56 q26 0 26 26 v260 Z" fill="#3a2530"/>
    <path d="M660 470 v-248 q0 -16 16 -16 h52 q16 0 16 16 v248 Z" fill="#ffb45e" opacity=".5"/>
    <text x="702" y="166" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="12" fill="#e8c66a">THE HUETHER PUB</text>
    <path d="M258 470 h36 l-5 30 h-26 Z" fill="#7a5c48" transform="translate(0 -30)"/>
    <ellipse cx="276" cy="404" rx="12" ry="22" fill="#5fae54"/><ellipse cx="262" cy="412" rx="9" ry="16" fill="#6dbb60" transform="rotate(-26 262 412)"/><ellipse cx="290" cy="412" rx="9" ry="16" fill="#6dbb60" transform="rotate(26 290 412)"/>
    <rect x="60" y="120" width="54" height="44" rx="3" fill="#5d4433"/><rect x="65" y="125" width="44" height="34" rx="2" fill="#e8dcc8"/><text x="87" y="148" text-anchor="middle" font-size="16">🍁</text>
    <!-- grand details: concierge, key rack, rug, sconces, luggage cart, pub interior -->
    <ellipse cx="150" cy="580" rx="110" ry="20" fill="#6b2d3a" opacity=".55"/><ellipse cx="150" cy="580" rx="80" ry="13" fill="none" stroke="#e8c66a" stroke-width="3" opacity=".5"/>
    <g><circle cx="412" cy="336" r="13" fill="#f2c9a0"/><path d="M399 330 q13 -11 26 0 l-3 -9 q-10 -7 -20 0 Z" fill="#33303e"/><rect x="398" y="351" width="28" height="32" rx="8" fill="#33303e"/><rect x="404" y="357" width="16" height="20" rx="4" fill="#fffdf5"/><circle cx="412" cy="352" r="3" fill="#e8c66a"/></g>
    <rect x="318" y="226" width="124" height="76" rx="5" fill="#5d4433"/><text x="380" y="242" text-anchor="middle" font-size="10" font-weight="bold" fill="#e8c66a">KEYS</text>
    ${Array.from({ length: 12 }, (_, i) => `<rect x="${326 + (i % 6) * 20}" y="${250 + Math.floor(i / 6) * 24}" width="14" height="18" rx="2" fill="#c9a227" opacity=".9"/><circle cx="${333 + (i % 6) * 20}" cy="${256 + Math.floor(i / 6) * 24}" r="2" fill="#5d4433"/>`).join("")}
    ${[250, 640].map((sx) => `<path d="M${sx - 10} 210 q10 -18 20 0 q-4 10 -10 10 q-6 0 -10 -10 Z" fill="#ffe9a0"/><circle cx="${sx}" cy="212" r="20" fill="#ffe9a0" opacity=".22"/>`).join("")}
    <g><rect x="462" y="430" width="64" height="10" rx="4" fill="#7a5c48"/><path d="M466 430 L466 380 q0 -8 8 -8 M522 430 L522 380 q0 -8 -8 -8" stroke="#c9a227" stroke-width="5" fill="none"/><circle cx="472" cy="446" r="7" fill="#33303e"/><circle cx="516" cy="446" r="7" fill="#33303e"/><rect x="470" y="404" width="48" height="26" rx="4" fill="#a5713b"/><path d="M470 414 h48" stroke="#7a5c48" stroke-width="3"/><rect x="486" y="392" width="16" height="12" rx="3" fill="#7a5c48"/></g>
    <rect x="664" y="380" width="84" height="12" rx="4" fill="#5d4433"/>
    ${[676, 700, 724].map((bx) => `<rect x="${bx}" y="352" width="10" height="28" rx="3" fill="#3e6b4f"/><rect x="${bx + 2}" y="344" width="6" height="10" rx="2" fill="#3e6b4f"/>`).join("")}
    <circle cx="686" cy="480" r="12" fill="#7a5c48"/><circle cx="726" cy="480" r="12" fill="#7a5c48"/>
    <!-- round 65: heritage poster + flower console -->
    <rect x="460" y="160" width="52" height="70" rx="4" fill="#5d4433"/><rect x="466" y="166" width="40" height="58" rx="2" fill="#e8dcc8"/><text x="486" y="192" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="11" fill="#8e2a20">EST.</text><text x="486" y="208" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="13" fill="#8e2a20">1855</text><path d="M472 216 h28" stroke="#c9a227" stroke-width="2"/>
    <!-- round 82: the REAL brewery cavern — vaulted stone ceiling, semicircular arched entrance, uncovered 1961 -->
    <g>
      <path d="M46 360 V244 A44 44 0 0 1 134 244 V360 Z" fill="#8d8577" stroke="#6e675c" stroke-width="4"/>
      <path d="M56 360 V248 A34 34 0 0 1 124 248 V360 Z" fill="#2e2a26"/>
      <path d="M60 262 q30 -18 60 0 M62 282 q28 -14 56 0 M64 302 q26 -12 52 0 M66 322 q24 -10 48 0" stroke="#57504a" stroke-width="2.5" fill="none" opacity=".85"/>
      <path d="M50 244 A40 40 0 0 1 130 244" stroke="#a39a8a" stroke-width="3" fill="none" opacity=".7"/>
      <rect x="44" y="192" width="92" height="17" rx="3" fill="#5d4433" stroke="#c9a227" stroke-width="1.5"/>
      <text x="90" y="204" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="#e8c66a">BREWERY CAVERN · 1842</text>
      <text x="90" y="382" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#e8dcc8" opacity=".9">vaulted stone ceiling · uncovered 1961</text>
    </g>
    <rect x="52" y="428" width="84" height="8" rx="3" fill="#5d4433"/><rect x="58" y="436" width="7" height="34" fill="#5d4433"/><rect x="127" y="436" width="7" height="34" fill="#5d4433"/>
    <path d="M76 428 h36 l-5 -18 h-26 Z" fill="#c0392b" opacity="0"/><ellipse cx="94" cy="414" rx="17" ry="10" fill="#e5533d"/><circle cx="84" cy="410" r="5" fill="#ffd166"/><circle cx="96" cy="406" r="5" fill="#ef476f"/><circle cx="105" cy="411" r="5" fill="#fff"/><path d="M700 100 q10 -12 22 0" stroke="#c9a227" stroke-width="0" fill="none"/>
    <!-- round 103: the Café 1842 standing board, by the lobby -->
    <g>
      <path d="M234 560 L239 498 L255 498 L260 560 Z" fill="#5d4433"/>
      <rect x="237" y="502" width="20" height="40" rx="2" fill="#3e2f23" stroke="#c9a227" stroke-width="1.3"/>
      <text x="247" y="517" text-anchor="middle" font-size="9">☕</text>
      <text x="247" y="528" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="5.5" fill="#e8c66a">CAFÉ</text>
      <text x="247" y="536" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="6" fill="#e8c66a">1842</text>
      <text x="247" y="574" text-anchor="middle" font-family="Arial" font-size="5.5" fill="#6b2d3a">espresso &amp; pastries</text>
    </g>
    <!-- round 133: the real name-change lineage + the 1880s golden age, on the lobby walls -->
    <g>
      <rect x="152" y="30" width="176" height="104" rx="6" fill="#5d4433" stroke="#c9a227" stroke-width="2.5"/>
      <text x="240" y="48" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="#e8c66a">THE HUETHER THROUGH THE YEARS</text>
      <text x="240" y="62" text-anchor="middle" font-family="Arial" font-size="6" fill="#e8dcc8">1842 · REBSCHER'S BREWERY ON SNIDER LAND</text>
      <text x="240" y="74" text-anchor="middle" font-family="Arial" font-size="6" fill="#e8dcc8">1855 · FIRST HOTEL · 1870 MAIN BUILDING</text>
      <text x="240" y="86" text-anchor="middle" font-family="Arial" font-size="6" fill="#e8dcc8">1911 EWALD HOUSE · 1934 HOTEL KENT</text>
      <text x="240" y="98" text-anchor="middle" font-family="Arial" font-size="6" fill="#e8dcc8">1987 HUETHER AGAIN · HERITAGE 1988</text>
      <text x="240" y="122" text-anchor="middle" font-size="10">🏛️</text>
    </g>
    <g>
      <rect x="622" y="30" width="148" height="104" rx="6" fill="#5d4433" stroke="#c9a227" stroke-width="2.5"/>
      <text x="696" y="48" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="#e8c66a">THE GOLDEN AGE · 1880s</text>
      <text x="696" y="62" text-anchor="middle" font-family="Arial" font-size="6" fill="#e8dcc8">40 WELL-LIT ROOMS</text>
      <text x="696" y="74" text-anchor="middle" font-family="Arial" font-size="6" fill="#e8dcc8">SEVEN PARLOURS · $1 A NIGHT</text>
      <text x="696" y="86" text-anchor="middle" font-family="Arial" font-size="6" fill="#e8dcc8">MANSARD ROOF · IRON CRESTING</text>
      <text x="696" y="98" text-anchor="middle" font-family="Arial" font-size="6" fill="#e8dcc8">BALCONIES OVER KING &amp; PRINCESS</text>
      <text x="696" y="122" text-anchor="middle" font-size="10">🛏️</text>
    </g>`;
  }

  function hotelHotspots() {
    return [
      ifDoor("Step back onto King Street"),
      { x: 90, emoji: "🏛️", label: "Visit the brewery cavern", fn: () => {
          const st = GameAPI.state;
          if (!st.done.cavern) {
            st.done.cavern = true; GameAPI.save();
            addCoins(2); sfx.buy();
            showModal(`<div class="result"><div class="big-emoji">🏛️🍺</div>
              <h2>The Brewery Cavern</h2>
              <p>Beyond the semicircular arched entrance hides a rare storage cavern with a vaulted stone ceiling — part of Waterloo's first brewery, operated by brewer Wilhelm Rebscher from 1842 and later renamed the <b>Lion Brewery</b> by the Huether family. The Adlys family, who restored the hotel in 1953, uncovered the cavern in 1961 when the city paved the lot behind.</p>
              <p class="payout">+2 🪙 — the clerk pours a toast to 1842.</p>
              <button class="big-btn" id="rok">Cheers!</button></div>`);
            $("#rok").addEventListener("click", closeModal);
          } else {
            toast("🏛️ The cavern keeps its cool — vaulted stone, arched entrance, and the quiet of 1842.");
            sfx.hit();
          }
        } },
      { x: 183, emoji: "☎️", label: "Call home from the red phone box", fn: () => {
          toast("☎️ Ring-ring... “Hello? It's me — down in Uptown Waterloo, having the best day!”");
          beep(440, 0.1, "square", 0.03); beep(440, 0.1, "square", 0.03, 0.18);
        } },
      { x: 140, emoji: "📜", label: "Read the years plaque", fn: () => {
          toast("📜 The plaque: Rebscher's 1842 brewery on Snider land, the Huethers' Lion Brewery, Ewald House, Hotel Kent — and the Huether name back in 1987, heritage-designated in 1988.");
          beep(523, 0.06, "triangle");
        } },
      { x: 247, emoji: "☕", label: "Read the Café 1842 board", fn: openCafe1842 },
      { x: 290, emoji: "🔑", label: "Ask about Room 1906", fn: () => {
          const st = GameAPI.state;
          if (!st.done.roomKey) {
            st.done.roomKey = true; GameAPI.save();
            addCoins(4);
            showModal(`<div class="result"><div class="big-emoji">🔑</div>
              <h2>The key to Room 1906!</h2>
              <p>The concierge produces a heavy brass key from the rack: “Room 1906 — the corner room over King Street, with the best view in Uptown. On the house for a good guest.”</p>
              <p class="payout">+4 🪙 — the concierge insists you tip the bellhop.</p>
              <button class="big-btn" id="rok">With thanks!</button></div>`);
            $("#rok").addEventListener("click", closeModal);
          } else {
            toast("🔑 Room 1906's brass key hangs proud on the rack. Uptown royalty.");
            sfx.hit();
          }
        } },
      { x: 380, emoji: "🛎️", label: "Ring the reception bell", fn: () => {
          if (GameAPI.state.night) {
            toast("🛎️ Ding-dong… The night clerk looks up from the crossword: “Quiet night at the Huether. Just the radio jazz and the elevator's hum. Take the long way to Room 1906.”");
          } else {
            toast("🛎️ Ding-dong! The night clerk looks up: “Welcome to the Huether! You're right where the locals are.”");
          }
          heartBurst(inside.px, IFEET - 150);
          beep(880, 0.09, "triangle"); beep(1174, 0.12, "triangle", 0.04, 0.1);
        } },
      { x: 564, emoji: "🛗", label: "Take the elevator up", fn: () => {
          toast("🛗 Ding! Upstairs: the pub, a record-listening lounge, and the best King Street view in Uptown.");
          beep(660, 0.1); beep(520, 0.14, "sine", 0.04, 0.12);
        } },
      { x: 700, emoji: "🍺", label: "Step into the Huether Pub", fn: openPub },
    ];
  }

  /* ----- inside: the Abraham Erb Grist Mill ----- */
  function millInteriorSvg() {
    let stones = "";
    for (let y = 20; y < 460; y += 56) for (let x = (y / 56 % 2) * 44 - 44; x < 780; x += 88)
      stones += `<rect x="${x}" y="${y}" width="84" height="52" rx="6" fill="none" stroke="rgba(0,0,0,.1)" stroke-width="3"/>`;
    let planks = "";
    for (let x = 0; x < 780; x += 90) planks += `<path d="M${x} 470 v170" stroke="#8a6a44" stroke-width="4" opacity=".7"/>`;
    return `
    <rect width="780" height="470" fill="#d8cfc0"/>${stones}
    <rect y="470" width="780" height="170" fill="#b08a5e"/>${planks}
    <rect y="464" width="780" height="8" fill="rgba(0,0,0,.14)"/>
    <rect x="330" y="60" width="120" height="90" rx="8" fill="#fff" stroke="#8a6a44" stroke-width="7"/>
    <rect x="342" y="72" width="96" height="66" fill="#cfe8f7"/>
    <polygon points="342,138 438,138 470,300 380,300" fill="#fff6d8" opacity=".35"/>
    <g transform="translate(170 300)"><g class="wheel">
      <circle r="118" fill="none" stroke="#8a5a44" stroke-width="16"/>
      <circle r="118" fill="none" stroke="#6b4230" stroke-width="4" opacity=".5"/>
      ${Array.from({ length: 8 }, (_, i) => `<rect x="-5" y="-118" width="10" height="236" rx="5" fill="#8a5a44" transform="rotate(${i * 22.5})"/>`).join("")}
      ${Array.from({ length: 16 }, (_, i) => `<rect x="-9" y="-130" width="18" height="16" rx="3" fill="#6b4230" transform="rotate(${i * 22.5})"/>`).join("")}
      <circle r="20" fill="#5d4433"/><circle r="8" fill="#8a5a44"/>
    </g></g>
    <rect x="380" y="470" width="180" height="18" rx="6" fill="#8a6a44"/>
    <ellipse cx="470" cy="452" rx="72" ry="26" fill="#9aa2b5" stroke="#6f7787" stroke-width="5"/>
    <ellipse cx="470" cy="432" rx="58" ry="22" fill="#b8bfc9" stroke="#8a92a2" stroke-width="4"/>
    <circle cx="470" cy="430" r="7" fill="#5d6474"/>
    <rect x="528" y="414" width="46" height="9" rx="4" fill="#7a5c48" transform="rotate(-14 528 414)"/>
    <path d="M596 470 q-8 -66 22 -74 q34 -6 36 30 q2 44 -58 44 Z" fill="#d9c49a" stroke="#b09a6a" stroke-width="4"/>
    <text x="622" y="440" text-anchor="middle" font-size="14">🌾</text>
    <g><ellipse cx="700" cy="404" rx="34" ry="10" fill="#a5713b"/><rect x="666" y="404" width="68" height="66" fill="#b5824a"/><ellipse cx="700" cy="470" rx="34" ry="10" fill="#a5713b"/><path d="M672 410 v60 M700 414 v62 M728 410 v60" stroke="#8a5a2e" stroke-width="3"/></g>
    <g><ellipse cx="636" cy="440" rx="26" ry="8" fill="#a5713b"/><rect x="610" y="440" width="52" height="50" fill="#b5824a"/><ellipse cx="636" cy="490" rx="26" ry="8" fill="#a5713b"/><path d="M616 446 v44 M636 448 v46 M656 446 v44" stroke="#8a5a2e" stroke-width="3"/></g>
    <path d="M40 470 q30 -40 80 -34 M60 470 q24 -28 60 -24" stroke="#d9c49a" stroke-width="8" fill="none" opacity=".8"/>
    <!-- mill details: creek + splash, chute, ladder, lanterns, extra sacks, tools -->
    <path d="M40 500 q130 -26 260 0 q60 12 120 4" stroke="#7fc8e8" stroke-width="16" fill="none" stroke-linecap="round" opacity=".9"/>
    <path d="M70 496 q40 -8 80 0 M200 500 q50 -8 90 2" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>
    <circle cx="150" cy="424" r="4" fill="#a8d8ea"/><circle cx="168" cy="438" r="3" fill="#a8d8ea"/><circle cx="196" cy="428" r="3.5" fill="#a8d8ea"/><circle cx="182" cy="414" r="2.5" fill="#a8d8ea"/>
    <path d="M40 300 L120 260 M40 340 L120 300" stroke="#6b4230" stroke-width="10" stroke-linecap="round"/>
    <rect x="386" y="150" width="14" height="150" rx="4" fill="#8a6a44" transform="rotate(18 393 150)"/>
    <path d="M352 150 L392 150 L382 176 L362 176 Z" fill="#a5713b"/>
    <g><rect x="742" y="200" width="6" height="270" fill="#8a6a44"/><rect x="762" y="200" width="6" height="270" fill="#8a6a44"/>${[230, 268, 306, 344, 382, 420].map((ly) => `<rect x="742" y="${ly}" width="26" height="6" fill="#8a6a44"/>`).join("")}</g>
    ${[300, 560].map((lx) => `<rect x="${lx}" y="140" width="4" height="26" fill="#5d4433"/><rect x="${lx - 8}" y="166" width="20" height="24" rx="4" fill="#ffd166" stroke="#8a6a44" stroke-width="3"/><circle cx="${lx + 2}" cy="178" r="16" fill="#ffe9a0" opacity=".25"/>`).join("")}
    <path d="M250 470 q-6 -50 18 -56 q26 -4 26 28 q0 28 -44 28 Z" fill="#d9c49a" stroke="#b09a6a" stroke-width="4"/>
    <path d="M282 470 q-4 -36 14 -40 q18 -2 18 20 q0 20 -32 20 Z" fill="#cbb27f" stroke="#b09a6a" stroke-width="3"/>
    <path d="M300 240 l0 60 M292 246 l16 0 M294 254 l12 0" stroke="#7a5c48" stroke-width="4" stroke-linecap="round"/>
    <circle cx="430" cy="400" r="3" fill="#fff" opacity=".5"/><circle cx="452" cy="388" r="2.5" fill="#fff" opacity=".45"/><circle cx="500" cy="396" r="3" fill="#fff" opacity=".4"/>
    <!-- round 131: the real history, on the walls -->
    <g>
      <rect x="44" y="44" width="240" height="96" rx="6" fill="#5d4433" stroke="#8a6a44" stroke-width="3"/>
      <text x="164" y="62" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#ffd166">THE REPLICA RAISED 1997 · CAROLINE ST N</text>
      <text x="164" y="78" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#f2ead6">1840s hand-hewn elm, cherry &amp; maple</text>
      <text x="164" y="90" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#f2ead6">field stones · basswood tables · donated ≈ $50,000</text>
      <text x="164" y="102" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#f2ead6">weddings · events · photo shoots · heritage tours</text>
      <text x="164" y="126" text-anchor="middle" font-size="11">🌾</text>
    </g>
    <g>
      <rect x="480" y="44" width="260" height="92" rx="6" fill="#5d4433" stroke="#8a6a44" stroke-width="3"/>
      <text x="610" y="62" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#ffd166">THE ORIGINAL MILL · 1816</text>
      <text x="610" y="76" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#f2ead6">King St, north of the Public Square</text>
      <text x="610" y="88" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#f2ead6">where Abe Erb brews today</text>
      <text x="610" y="100" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#f2ead6">18-ft wheel on Beaver Creek — now Laurel Creek</text>
      <text x="610" y="118" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#ffd166">Snider family · four generations · 1829–late 1920s</text>
    </g>
    <text x="170" y="444" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="7" fill="#5d4433">12-FT WATER WHEEL · THE ORIGINAL TURNED 18 FT</text>`;
  }

  function millHotspots() {
    return [
      ifDoor("Step back into Waterloo Park"),
      { x: 170, emoji: "🎡", label: "Admire the water wheel", fn: () => {
          toast("🎡 The replica's 12-foot water wheel turns slow and steady. The original mill's wheel was 18 feet — powered by Beaver Creek, now Laurel Creek, which still flows under Waterloo Public Square.");
          beep(196, 0.12, "sine"); beep(147, 0.16, "sine", 0.04, 0.14);
        } },
      { x: 470, emoji: "⚙️", label: "Watch the millstones turn", fn: () => {
          toast("⚙️ The great stones turn — wheat in, flour out! Farmers called it “the best mill site west of the Grand River”, and while their grain was ground they traded news by the basement fireplace.");
          heartBurst(inside.px, IFEET - 130);
          beep(330, 0.08, "triangle"); beep(392, 0.1, "triangle", 0.04, 0.09);
        } },
      { x: 580, emoji: "🌾", label: "Grind a sack of flour", fn: () => {
          const st = GameAPI.state;
          if (!st.done.flourGrind) {
            st.done.flourGrind = true; GameAPI.save();
            addCoins(2);
            toast("🌾 You turn the crank and the stones grind slow and steady — a sack of flour for the Uptown bakers! The Snider family milled here for four generations, 1829 to the late 1920s. +2 🪙 (the miller insists)");
            heartBurst(inside.px, IFEET - 130);
            beep(196, 0.1, "sine"); beep(262, 0.12, "sine", 0.04, 0.12);
          } else {
            toast("🌾 The stones turn — wheat in, flour out, just like the Snider days.");
            sfx.hit();
          }
        } },
      { x: 700, emoji: "🛢️", label: "Peek in the flour barrels", fn: () => {
          toast("🛢️ Barrels of fresh flour for the Uptown bakers — Seven Shores always buys local! Four generations of Snider flour, if you please.");
          beep(520, 0.07);
        } },
    ];
  }

  /* ----- riding the ION light rail ----- */
  let railRide = false;

  function ionSceneryTile(ox) {
    return `<g transform="translate(${ox} 0)">
      <rect x="0" y="100" width="780" height="180" fill="#cfe8f7"/>
      <circle cx="140" cy="130" r="16" fill="#ffd166"/>
      <ellipse cx="420" cy="128" rx="30" ry="10" fill="#fff" opacity=".9"/>
      <ellipse cx="650" cy="146" rx="24" ry="8" fill="#fff" opacity=".8"/>
      <rect x="40" y="180" width="70" height="100" fill="#e8b4a0"/><rect x="52" y="192" width="14" height="14" fill="#fff" opacity=".8"/><rect x="78" y="192" width="14" height="14" fill="#fff" opacity=".8"/><rect x="52" y="216" width="14" height="14" fill="#fff" opacity=".8"/><rect x="78" y="216" width="14" height="14" fill="#fff" opacity=".8"/>
      <rect x="130" y="160" width="56" height="120" fill="#b8c8dd"/><rect x="140" y="172" width="10" height="10" fill="#fff" opacity=".7"/><rect x="160" y="172" width="10" height="10" fill="#fff" opacity=".7"/><rect x="140" y="196" width="10" height="10" fill="#fff" opacity=".7"/><rect x="160" y="196" width="10" height="10" fill="#fff" opacity=".7"/>
      <rect x="250" y="200" width="90" height="80" fill="#d9c49a"/><path d="M244 200 L295 172 L346 200 Z" fill="#8a5a44"/>
      <circle cx="410" cy="230" r="34" fill="#5fae54"/><rect x="404" y="240" width="12" height="40" fill="#8d5b4c"/>
      <rect x="470" y="176" width="64" height="104" fill="#a5715b"/><rect x="482" y="190" width="12" height="12" fill="#fff" opacity=".8"/><rect x="506" y="190" width="12" height="12" fill="#fff" opacity=".8"/>
      <circle cx="600" cy="236" r="30" fill="#6dbb60"/><rect x="595" y="244" width="10" height="36" fill="#8d5b4c"/>
      <rect x="660" y="190" width="80" height="90" fill="#e4eede"/><rect x="674" y="204" width="14" height="14" fill="#fff" opacity=".8"/><rect x="704" y="204" width="14" height="14" fill="#fff" opacity=".8"/>
      <rect x="0" y="280" width="780" height="30" fill="#8fd07c"/>
    </g>`;
  }

  function ionInteriorSvg() {
    const night = GameAPI.state.night;
    const sky = night ? "#2b3a67" : null;
    return `
    <rect width="780" height="640" fill="#eef1f8"/>
    <rect y="96" width="780" height="10" fill="#4361ee"/>
    <defs><clipPath id="ionwin">
      <rect x="56" y="130" width="196" height="160" rx="12"/>
      <rect x="292" y="130" width="196" height="160" rx="12"/>
      <rect x="528" y="130" width="196" height="160" rx="12"/>
    </clipPath></defs>
    <g clip-path="url(#ionwin)"><g class="ion-scenery">
      ${sky ? `<rect x="0" y="100" width="1560" height="210" fill="#2b3a67"/><circle cx="500" cy="140" r="12" fill="#fff8d6"/>` : ""}
      ${ionSceneryTile(0)}${ionSceneryTile(780)}
    </g></g>
    <rect x="56" y="130" width="196" height="160" rx="12" fill="none" stroke="#c3cadb" stroke-width="7"/>
    <rect x="292" y="130" width="196" height="160" rx="12" fill="none" stroke="#c3cadb" stroke-width="7"/>
    <rect x="528" y="130" width="196" height="160" rx="12" fill="none" stroke="#c3cadb" stroke-width="7"/>
    <text x="390" y="66" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="22" fill="#4361ee">🚊 ION LIGHT RAIL</text>
    <text x="390" y="88" text-anchor="middle" font-family="Arial" font-size="12" fill="#7d8aa8">WATERLOO PUBLIC SQUARE STATION · NORTHBOUND · OPENED 2019</text>
    <rect x="18" y="330" width="10" height="230" rx="5" fill="#9aa2b5"/><circle cx="23" cy="322" r="10" fill="#b8bfc9"/>
    <rect x="752" y="330" width="10" height="230" rx="5" fill="#9aa2b5"/><circle cx="757" cy="322" r="10" fill="#b8bfc9"/>
    <rect x="0" y="440" width="780" height="26" rx="10" fill="#4361ee"/>
    ${Array.from({ length: 8 }, (_, i) => `<rect x="${20 + i * 96}" y="466" width="72" height="46" rx="10" fill="#3a51d4"/>`).join("")}
    <rect y="512" width="780" height="128" fill="#dfe3ee"/>
    <path d="M0 512 h780" stroke="#c3cadb" stroke-width="4"/>
    <!-- ION details: route map, next-stop board, doors, strap handles, ceiling lights -->
    <rect x="56" y="112" width="668" height="5" rx="2" fill="#c3cadb"/>
    ${Array.from({ length: 9 }, (_, i) => `<circle cx="${86 + i * 76}" cy="114" r="${i === 4 ? 6 : 4}" fill="${i === 4 ? "#4361ee" : "#9aa2b5"}"/>`).join("")}
    <rect x="290" y="20" width="200" height="26" rx="6" fill="#1d2433"/><text x="390" y="38" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="13" fill="#ffb45e">NEXT STOP: EVERYWHERE</text>
    ${[8, 732].map((dx) => `<rect x="${dx}" y="120" width="40" height="392" rx="6" fill="#dfe3ee" stroke="#c3cadb" stroke-width="3"/><rect x="${dx + 8}" y="150" width="24" height="90" rx="8" fill="#bcd9ea"/><rect x="${dx + 4}" y="300" width="32" height="6" rx="3" fill="#9aa2b5"/><circle cx="${dx + 20}" cy="136" r="5" fill="#06d6a0"/>`).join("")}
    ${[40, 270, 390, 510, 740].map((sx) => `<rect x="${sx - 1.5}" y="116" width="3" height="34" fill="#9aa2b5"/><circle cx="${sx}" cy="160" r="10" fill="none" stroke="#9aa2b5" stroke-width="4"/>`).join("")}
    ${[180, 600].map((lx) => `<rect x="${lx - 60}" y="100" width="120" height="7" rx="3" fill="#fff" opacity=".9"/><rect x="${lx - 60}" y="107" width="120" height="4" rx="2" fill="#eef1f8"/>`).join("")}`;
  }

  function ionHotspots() {
    if (railRide) return [];
    return [ifDoor("Step off the ION")];
  }

  function openIonRide() {
    showModal(`<div class="result"><div class="big-emoji">🚊💙</div>
      <h2>Ride the ION</h2>
      <p class="mini-sub"><b>Waterloo Public Square station</b> opened in <b>2019</b>, in the rail corridor at King St at the north end of the Square. Uptown runs one-way: north on King (this platform, northbound only), south on Caroline — the southbound stop is <b>Willis Way station</b>, about <b>200 metres</b> away. The station's feature wall is <b>dark &amp; light blue glass tiles</b>, GRT buses <b>5, 7 &amp; 16</b> connect, and it's a short walk to the Shops at Waterloo Town Square, Perimeter Institute, the Balsillie School and the Public Library.</p>
      <p class="tiny">Holiday service (Dec 21 – Jan 3): on Christmas Day, ION route 301 runs every 30 minutes instead of every 10 — the last trains leave Conestoga at 7:10 p.m. and Fairway at 7:00 p.m. Plan the evening around that, and the ding-dong will still be friendly.</p>
      ${mysteryClueLeft("ion") ? '<button class="big-btn" id="my-ion">🔍 Ask about the missing scrapbook page</button><div style="height:8px"></div>' : ""}
      <button class="big-btn" id="ion-board">Board the ION 🎫</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="ion-badge">${GameAPI.state.done.ionBadge ? "🎫 Admire the conductor badge" : "🎫 Ask the conductor for a badge"}</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="ion-announce">📢 Hear the platform announcement</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Not today</button></div>`);
    /* prompt 11: a rider remembers tucking a loose page into the scrapbook */
    const myIon = $("#my-ion");
    if (myIon) myIon.addEventListener("click", () => { giveClue("ion"); openIonRide(); });
    $("#ion-board").addEventListener("click", rideIon);
    $("#ion-badge").addEventListener("click", () => {
      const st = GameAPI.state;
      if (!st.done.ionBadge) {
        st.done.ionBadge = true; GameAPI.save();
        addCoins(3);
        showModal(`<div class="result"><div class="big-emoji">🎫⭐</div>
          <h2>Conductor badge earned!</h2>
          <p>The conductor grins from the cab: "Every rider who says please and thank you gets one. Ding-dong — next stop, proud!"</p>
          <p class="payout">+3 🪙 — the fare was free, the badge is priceless.</p>
          <button class="big-btn" id="rok">All aboard! 🚊</button></div>`);
        $("#rok").addEventListener("click", closeModal);
      } else {
        toast("🎫 The conductor nods from the cab: 'Still riding smooth, champ.'");
        closeModal();
      }
    });
    $("#ion-announce").addEventListener("click", () => {
      const st = GameAPI.state;
      const first = !st.done.ionAnnounce;
      if (first) { st.done.ionAnnounce = true; GameAPI.save(); addCoins(1); }
      closeModal();
      toast("📢 'Ding-dong. The ION to Waterloo Region is now boarding at Platform 1. Mind the gap, and enjoy the ride.'");
      setTimeout(() => toast("🚊 'Next: Waterloo Public Square, Uptown Waterloo — home of the jazz festival and the best sticky buns in the region.'"), 3300);
    });
    $("#rok").addEventListener("click", closeModal);
  }

  function rideIon() {
    if (railRide) return;
    railRide = true;
    closeModal();
    enterInterior("ion");
    toast("🚊 Ding-dong! Doors closing… next stop: everywhere!");
    beep(660, 0.12); beep(520, 0.16, "sine", 0.04, 0.16);
    setTimeout(() => { if (railRide) toast("🌆 Rolling along the corridor — look at Uptown glide by!"); }, 2600);
    setTimeout(() => {
      if (!railRide) return;
      railRide = false;
      exitInterior();
      addCoins(5);
      toast("🚊 Back at Public Square Station in record time! +5 🪙 — the ION never keeps you waiting.");
      sfx.buy();
    }, 7200);
  }

  /* ----- splash pad ----- */
  const SPLASH_LINES = [
    "💦 SPLASH! The micro-mists dance in the sun — best cooling spot in Waterloo Park!",
    "💦 You hop between the jets — the ground fountain goes WHOOSH!",
    "💦 Splash city! The ducks in Silver Lake are NOT amused.",
    "💦 A rogue fountain soaks you head to toe. Worth it! ❄️",
  ];
  let splashI = 0;

  function openSplash() {
    const st = GameAPI.state;
    if (st.winter) {
      showModal(`<div class="result"><div class="big-emoji">❄️💦</div>
        <h2>Splash Pad — closed for Winterloo</h2>
        <p class="mini-sub">The jets are drained and the pad is tucked in for the winter. It reopens when the season turns — toggle ❄️ Winterloo off to play!</p>
        <button class="big-btn" id="rok">Fair enough</button></div>`);
      $("#rok").addEventListener("click", closeModal);
      return;
    }
    showModal(`<div class="result"><div class="big-emoji">💦🌞</div>
      <h2>Splash Pad — Waterloo Park</h2>
      <p class="mini-sub">A zero-depth splash pad by Silver Lake: ground fountains, jets and micro-mists — the coolest spot in Uptown on a hot day.</p>
      <button class="big-btn" id="splash-go">💦 Splash around!</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Watch from the bench</button></div>`);
    $("#splash-go").addEventListener("click", () => {
      heartBurst(player.x, FEET - 120);
      beep(700, 0.05, "sine"); beep(880, 0.06, "sine", 0.04, 0.06); beep(620, 0.07, "sine", 0.04, 0.13);
      toast(SPLASH_LINES[splashI % SPLASH_LINES.length]);
      splashI++;
      if (!st.done.splash) {
        st.done.splash = true; GameAPI.save();
        addCoins(4);
        toast("First splash of the season! +4 🪙 — someone left a towel here for you.");
      }
      closeModal();
    });
    $("#rok").addEventListener("click", closeModal);
  }

  /* ----- Four All Ice Cream — Uptown Scoop Shop (real flavours) ----- */
  const FLAVOURS = [
    ["🍦", "Vanilla Bean", "The one everyone comes back for — real vanilla bean, creamy and classic."],
    ["🍫", "Chocolate Milk", "Rich, cocoa-deep, tastes like the best sip of chocolate milk. A Four All legend."],
    ["🍪", "Cookies & Cream", "Cold cream with crushed chocolate cookies folded through — crunchy to the last spoonful."],
    ["🎂", "Birthday Cake", "Sweet cake batter with rainbow sprinkles — tastes like a party in a cup."],
    ["🍮", "Salted Caramel Swirl", "Buttery caramel ribbons plus a pinch of sea salt. Adults keep pretending it's theirs."],
    ["🌿", "Mint Fudge Ripple", "Cool mint with dark fudge ripple — the classic that divides the table (and wins)."],
    ["🍪", "Chocolate Chip Cookie Dough", "Safe-to-eat dough plus chocolate chips — the most fun scoop on the board."],
    ["🍯", "Hokey Pokey", "Vanilla loaded with honeycomb toffee crunch. Pure childhood, straight from the Four All board."],
  ];
  const FOURALL_BOARD = [
    "Vanilla Bean", "Chocolate Milk", "Cookies & Cream", "Birthday Cake", "Salted Caramel Swirl",
    "Mint Fudge Ripple", "Chocolate Chip Cookie Dough", "Hokey Pokey", "Espresso Chip",
    "Maple Crème Brûlée", "Strawberries & Cream", "Chocolate Brownie Chunk", "Gingerbread Cookie",
    "Saturday Morning Cartoons", "Chocolate Orange", "White Chocolate Candy Cane", "Pumpkin Pie",
    "Spice Girl (Brown Sugar & Cinnamon)", "Whisky & Espresso", "Lemon Coconut Square", "Apple Caramel Crisp",
  ];

  function openIceCream() {
    const draw = (served) => {
      if (served) {
        showModal(`<div class="result"><div class="big-emoji">${served[0]}🍦</div>
          <h2>${served[1]} — yum!</h2>
          <p class="mini-sub">${served[2]}</p>
          <p class="payout">+3 🪙 — worth every drip on a hot Uptown day.</p>
          <button class="big-btn" id="ice-again">Order another</button>
          <div style="height:8px"></div>
          <button class="big-btn" id="rok">Thanks — see you at the scoop shop!</button></div>`);
        $("#ice-again").addEventListener("click", () => draw(null));
        $("#rok").addEventListener("click", closeModal);
        return;
      }
      showModal(`<div class="result"><div class="big-emoji">🍦🍨</div>
        <h2>Four All Ice Cream — Uptown Scoop Shop</h2>
        <p class="mini-sub">The real Four All flavours, scooped fresh: pints, mini cups and cones — plus “Fill Your Box” if you can't choose just one.</p>
        <p>What sounds good?</p>
        ${FLAVOURS.map((f, i) => `<button class="big-btn ice-order" data-i="${i}">${f[0]} ${f[1]}</button>`).join("")}
        <div style="height:8px"></div>
        <button class="big-btn" id="ice-board">📜 The full flavour board — all 21 pints</button>
        <div style="height:8px"></div>
        <button class="big-btn" id="in-fourall">🚪 Step inside the scoop shop</button>
        <div style="height:8px"></div>
        <button class="big-btn" id="ice-about">🐄 The Four All story — founder, Guernsey milk &amp; the 4+4 board</button>
        <div style="height:8px"></div>
        <button class="big-btn" id="rok">Just browsing</button>
        <p class="tiny">75 King St. S, Unit 56 — entrance on Willis Way · (519) 888-8387 · fourall.ca · open year-round.</p></div>`);
      document.querySelectorAll(".ice-order").forEach((btn) =>
        btn.addEventListener("click", () => {
          addCoins(3);
          markDone("icecream");
          sfx.buy();
          draw(FLAVOURS[+btn.dataset.i]);
        }));
      $("#ice-board").addEventListener("click", () => {
        showModal(`<div class="result"><div class="big-emoji">📜🍧</div>
          <h2>Four All — the full flavour board</h2>
          <p class="mini-sub">Pints $12 · mini cups for little hands · cones &amp; sundaes — with vegan &amp; gluten-free options too. Uptown Scoop Shop hours: closed Mondays · Tue–Thu 2–9pm · Fri &amp; Sat 12–10pm · Sun 12–9pm. Can't pick? “Fill Your Box”: choose 4 or more flavours and box them up to 8.</p>
          <div style="max-height:340px;overflow-y:auto;text-align:left">
            ${FOURALL_BOARD.map((f) => `<p style="margin:3px 0"><b>🍨 ${f}</b></p>`).join("")}
          </div>
          <p class="mini-sub" style="margin-top:6px">4️⃣ The board works in fours: four standard flavours — Vanilla Bean, Chocolate Milk, Salted Caramel &amp; Mad Cat Espresso (beans from a Cambridge roaster) — plus four new rotating varieties every month.</p>
          <p class="mini-sub">🌞 Summer 2026 seasonal four: Lemon Lavender Blueberry (GF) · Goose Tracks (GF — matcha with white chocolate almond bark) · Roasted Strawberry Rhubarb Sorbet (V, GF) · Zobo Hibiscus Sherbet (V, GF — hibiscus, ginger, clove, star anise &amp; lemon).</p>
          <div style="height:10px"></div>
          <button class="big-btn" id="ice-back">↩️ Back to the counter</button>
          <div style="height:8px"></div>
          <button class="big-btn" id="rok">Thanks — see you at the scoop shop!</button></div>`);
        $("#ice-back").addEventListener("click", () => draw(null));
        $("#rok").addEventListener("click", closeModal);
      });
      $("#in-fourall").addEventListener("click", () => enterInterior("fourall"));
      $("#ice-about").addEventListener("click", openIceCreamAbout);
      $("#rok").addEventListener("click", closeModal);
    };
    draw(null);
  }

  function openIceCreamAbout() {
    showModal(`<div class="result"><div class="big-emoji">🐄🍦</div>
      <h2>The Four All Story</h2>
      <p class="mini-sub">75 King St. S, Unit 56, Waterloo — entrance on Willis Way · (519) 888-8387 · fourall.ca</p>
      <p>🎓 <b>The founder</b> — <b>Ajoa Mintah</b> graduated from UW's chemical engineering program, worked six years in the automotive sector and nine as a consultant — then took a course on food process engineering and came up with the idea to make ice cream. Four All was born: locally sourced, all-natural, and well-tolerated by folks with milk sensitivities.</p>
      <p>🐄 <b>The Guernsey milk</b> — the ice cream is made with milk from <b>Guernsey cows</b>, whose milk protein is typically better tolerated. Plus <b>gluten-free waffle cones</b>, <b>dairy-free whipped cream</b> and vegan options — nobody gets left out of the scoop line.</p>
      <p>4️⃣ <b>The board works in fours</b> — four standard flavours: Vanilla Bean, Chocolate Milk, Salted Caramel &amp; <b>Mad Cat Espresso</b> (beans from a Cambridge roaster) — plus <b>four new rotating varieties every month</b>. Summer 2026's seasonal four: Lemon Lavender Blueberry (GF), Goose Tracks (GF — matcha with white chocolate almond bark), Roasted Strawberry Rhubarb Sorbet (V, GF) and Zobo Hibiscus Sherbet (V, GF — hibiscus, ginger, clove, star anise &amp; lemon).</p>
      <p>🏭 <b>Two scoop shops</b> — Uptown Waterloo at 75 King St. S (this one) and the <b>DTK Factory &amp; Scoop Shop at 97 King St. W, Kitchener</b> · (519) 745-0091. Free local pickup (ready within 24 hours) and delivery within 72 hours to Kitchener, Waterloo, Cambridge, Guelph, Elmira &amp; St. Jacobs.</p>
      <p class="tiny">4.6★ from 1,100+ Google reviews · open year-round · Uptown hours: closed Mondays · Tue–Thu 2–9pm · Fri &amp; Sat 12–10pm · Sun 12–9pm.</p>
      <button class="big-btn" id="rok">Guernsey milk, four in fours — worth the scoop.</button></div>`);
    $("#rok").addEventListener("click", closeModal);
  }

  function openMural() {
    showModal(`<div class="result"><div class="big-emoji">🎨🍁</div>
      <h2>The Laurel Community Mural</h2>
      <p class="mini-sub">A hand-painted wall of colour at the east end of the trail — a big red poppy, a golden sun, green hills and a winding blue creek, all flowing into one giant maple leaf.</p>
      <p class="mini-sub">${GameAPI.state.winter
        ? "Local artists paint a new panel every season — right now it's the Winterloo edition: icy blues, frosty hills and a snow-dusted maple leaf."
        : GameAPI.state.rain
          ? "Local artists paint a new panel every season — the rain has the colours running together into a tie-dye, and the artists love it."
          : "Local artists paint a new panel every season. Right now it's screaming “hello” in every colour imaginable."}</p>
      ${mysteryClueLeft("mural") ? '<button class="big-btn" id="my-mural">🔍 Ask about the missing scrapbook page</button><div style="height:8px"></div>' : ""}
      <button class="big-btn" id="mural-admire">✨ Admire it for a while</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="mural-bitsy">🐈 Sneak up on the orange cat</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="mural-fetch">🎾 Play fetch with Bitsy</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="mural-photo">📸 Photograph Bitsy</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="mural-guestbook">✍️ Sign the guestbook</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="mural-gallery">🖼️ Browse the gallery wall</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="mural-paint">🖌️ Grab a brush and help paint</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Walk on</button></div>`);
    /* prompt 11: a kid painting the new panel swears the wind pinned a page to the easel */
    const myMural = $("#my-mural");
    if (myMural) myMural.addEventListener("click", () => { giveClue("mural"); openMural(); });
    $("#mural-admire").addEventListener("click", () => {
      heartBurst(player.x, FEET - 140);
      beep(523, 0.07, "triangle"); beep(659, 0.08, "triangle", 0.04, 0.08);
      toast("🎨 The mural seems to glow a little brighter when someone stops to look. Beautiful.");
      closeModal();
    });
    $("#mural-bitsy").addEventListener("click", () => {
      const st = GameAPI.state;
      heartBurst(player.x, FEET - 90);
      beep(196, 0.14, "sawtooth", 0.02); beep(196, 0.14, "sawtooth", 0.02, 0.18); beep(233, 0.2, "sawtooth", 0.02, 0.36);
      if (!st.done.bitsyMural) {
        st.done.bitsyMural = true; GameAPI.save();
        addCoins(5);
        toast("🐈 MEOW — it's Bitsy! The neighbour's great escape has been holding court at the mural ever since. She blinks slowly… +5 🪙 for services as official mural cat.");
        closeModal();
      } else {
        toast("🐈 Bitsy purrs like a tiny motor and saves you a sunspot. Best cat in Uptown.");
      }
    });
    $("#mural-fetch").addEventListener("click", () => {
      const st = GameAPI.state;
      st.fetchPlays = (st.fetchPlays || 0) + 1; GameAPI.save();
      heartBurst(player.x + 60, FEET - 70);
      beep(700, 0.05); beep(880, 0.07, "sine", 0.04, 0.07); beep(1046, 0.09, "sine", 0.04, 0.15);
      closeModal();
      const lines = [
        "🎾 You toss the ball — Bitsy is a blur of orange! She bounds back with it, tail straight up.",
        "🎾 Fetch round two! Bitsy fakes left, spins, and steals the ball right back from you.",
        "🎾 Mid-air pounce! Bitsy presents the ball proudly, as if to say: 'again?'",
        "🎾 Bitsy drops the ball at your feet and gives the mural one last look of approval.",
      ];
      if (st.fetchPlays === 1) {
        addCoins(3);
        toast("🎾 First game of fetch! Bitsy was so pleased she left her favourite ball behind as a thank-you — +3 🪙!");
      } else {
        toast(lines[(st.fetchPlays - 1) % lines.length]);
      }
    });
    $("#mural-photo").addEventListener("click", () => {
      const st = GameAPI.state;
      closeModal();
      if (!st.done.bitsyPhoto) {
        st.done.bitsyPhoto = true; GameAPI.save();
        addCoins(5);
        heartBurst(4910, FEET - 90);
        toast("📸 Click! The perfect shot: Bitsy mid-blink, mural colours glowing behind her. The photo goes up at Seven Shores' community board — +5 🪙 from the very impressed staff.");
      } else {
        toast("📸 Bitsy strikes her best 'pretend I'm asleep' pose for the camera. Iconic.");
        heartBurst(player.x, FEET - 90);
      }
    });
    $("#mural-guestbook").addEventListener("click", () => {
      const st = GameAPI.state;
      closeModal();
      if (!st.done.guestbook) {
        st.done.guestbook = true; GameAPI.save();
        addCoins(2);
        toast("✍️ You sign the mural guestbook under Bitsy's paw print. 'Visited with the best doggo in Uptown' — the artists frame the page. +2 🪙.");
      } else {
        toast("✍️ Your guestbook page is already framed by the mural. Take a bow.");
        heartBurst(player.x, FEET - 90);
      }
    });
    $("#mural-gallery").addEventListener("click", () => {
      const st = GameAPI.state;
      if (!st.done.muralGallery) {
        st.done.muralGallery = true; GameAPI.save();
        addCoins(2);
        sfx.buy();
        toast("🖼️ The gallery wall beside the mural: rotating mini-masterpieces by Uptown kids. You find your own scribble from three years ago and feel very seen. +2 🪙 from the artists.");
      } else {
        const lines = [
          "🖼️ New on the gallery wall: a sunset painted entirely in crayon stubs. Masterful.",
          "🖼️ A tiny portrait of Bitsy hangs where the sunflower used to be. She preens.",
          "🖼️ The kids are arguing (creatively) about whether the creek should be purple. It should.",
        ];
        toast(lines[gardenI % lines.length]); gardenI++;
      }
      closeModal();
    });
    $("#mural-paint").addEventListener("click", () => {
      playTiming({ emoji: "🖌️", title: "Help Paint the Mural", verb: "Stroke",
        howto: "An artist hands you a brush: one steady stroke at a time. Land each in the green zone and your mark joins the mural forever!",
        rounds: 3, per: 1, bonus: 2, speed: 1.8, flag: "paint", resultEmoji: "🎨" });
    });
    $("#rok").addEventListener("click", closeModal);
  }

  /* ================= round 72: Waterloo City Hall — 100 Regina St S ================= */
  let chI = 0;
  function openCityHall() {
    const st = GameAPI.state;
    showModal(`<div class="result"><div class="big-emoji">🏛️🍁</div>
      <h2>Waterloo City Hall — 100 Regina St S</h2>
      <p class="mini-sub">The <b>City Centre</b> at <b>100 Regina Street South</b>: the <b>council chambers are on the 3rd floor</b> and council meets <b>most Mondays</b> — every meeting is open to everyone, with gallery seating and free parking. Service counters run <b>Mon–Fri 8:30–4:30</b> (☎ 519-886-1550), the secure drop box waits on the William Street side, and the gender-neutral public washrooms stay open <b>8 a.m.–10 p.m.</b> seven days a week.</p>
      <p class="tiny">🏛️ The building: City Hall went up in <b>1987</b> and gained its <b>green roof in 2005</b> — the first Victorian town hall, designed in 1873 by village architect David W. Gingrich for $10,000, served Waterloo for 95 years on the site where <b>Marsland Centre</b> now stands. Free 2-hour parking in the City Centre Lot; the ION's Waterloo Public Square station is 300 m away.</p>
      <button class="big-btn" id="in-ch">🚪 Step into the council chamber</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="ch-agenda">🗳️ Peek at tonight's agenda</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="ch-ceno">🕊️ Hear the Cenotaph's story</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="ch-projects">🏗️ See the Neighbourhood Projects board</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rok">Just admiring the doors</button></div>`);
    $("#in-ch").addEventListener("click", () => enterInterior("cityhall"));
    $("#ch-projects").addEventListener("click", openProjects); /* prompt 10 */
    $("#ch-agenda").addEventListener("click", () => {
      const items = [
        "🗳️ Item 1: extend the fountain's night lights through the summer concert season.",
        "🗳️ Item 2: keep the Public Square rink open 'til 10 p.m. — weather permitting.",
        "🗳️ Item 3: approve two more benches under the leaf shades on Willis Way.",
      ];
      toast(items[chI % items.length]); chI++; beep(520, 0.06);
    });
    $("#ch-ceno").addEventListener("click", () => {
      if (!st.done.cenotaphStory) {
        st.done.cenotaphStory = true; GameAPI.save();
        addCoins(2); sfx.buy();
        showModal(`<div class="result"><div class="big-emoji">🕊️🌹</div>
          <h2>The Cenotaph at Peace Grove</h2>
          <p>The Waterloo Cenotaph honours the 14 men of Waterloo who died in the First World War. Moved from Memorial Park, it was re-dedicated at Peace Grove near City Hall on May 26, 1993 — and every November 11 the whole city gathers there.</p>
          <p class="payout">+2 🪙 — a poppy pin, pressed flat between the pages of history.</p>
          <button class="big-btn" id="rok">Thank you.</button></div>`);
        $("#rok").addEventListener("click", closeModal);
      } else {
        toast("🕊️ Poppies rest at the cenotaph's base. Someone always straightens them a little more before Remembrance Day.");
        closeModal();
      }
    });
    $("#rok").addEventListener("click", closeModal);
  }

  function cityhallSvg() {
    const chair = (cx, mayor) => `
      <rect x="${cx - (mayor ? 17 : 13)}" y="${mayor ? 352 : 362}" width="${mayor ? 34 : 26}" height="${mayor ? 58 : 48}" rx="7" fill="${mayor ? "#7a4b2a" : "#3d5a80"}" stroke="rgba(0,0,0,.2)" stroke-width="2"/>`;
    const councillor = (cx) => `
      <circle cx="${cx}" cy="384" r="9" fill="#f2c39b"/>
      <path d="M${cx - 12} 412 q0 -18 12 -18 q12 0 12 18 Z" fill="#415a77"/>`;
    return `
    <rect width="780" height="560" fill="#8a6a48"/>
    ${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 66} 0 V430" stroke="rgba(74,54,38,.35)" stroke-width="3"/>`).join("")}
    <rect y="424" width="780" height="10" fill="#5d4433"/>
    <rect y="434" width="780" height="126" fill="#6b4f33"/>
    <rect y="520" width="780" height="120" fill="#9c5a5a"/>
    <path d="M0 528 H780" stroke="#7d4444" stroke-width="4"/>
    <!-- door, window and the service-counter plaque -->
    <rect x="58" y="416" width="52" height="104" rx="5" fill="#4a3626" stroke="#3a2a1c" stroke-width="3"/>
    <circle cx="100" cy="470" r="3.5" fill="#ffd166"/>
    <rect x="96" y="180" width="110" height="110" rx="6" fill="#cfe8f7" stroke="#5d4433" stroke-width="5"/>
    <path d="M151 180 V290 M96 235 H206" stroke="#5d4433" stroke-width="3"/>
    ${ifWeatherBits(100, 184, 102, 102)}
    <rect x="96" y="312" width="126" height="64" rx="6" fill="#f4f1e8" stroke="#5d4433" stroke-width="3"/>
    <text x="159" y="330" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#37474f">SERVICE COUNTERS</text>
    <text x="159" y="345" text-anchor="middle" font-family="Arial" font-size="8" fill="#5a6273">MON–FRI · 8:30–4:30</text>
    <text x="159" y="360" text-anchor="middle" font-family="Arial" font-size="7" fill="#8a6a52">drop box: William St side</text>
    <!-- chamber sign + clock -->
    <rect x="268" y="196" width="244" height="40" rx="9" fill="#37474f" stroke="#c9a227" stroke-width="2"/>
    <text x="390" y="214" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="13" fill="#ffd166">WATERLOO CITY HALL</text>
    <text x="390" y="229" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8" fill="#cfd8e3">COUNCIL CHAMBER · 100 REGINA ST S</text>
    <circle cx="390" cy="126" r="26" fill="#f6f2e6" stroke="#5d4433" stroke-width="4"/>
    <path d="M390 126 V108 M390 126 L402 132" stroke="#33424e" stroke-width="3" stroke-linecap="round"/>
    <!-- flags: Canada and Ontario flanking the dais -->
    <rect x="238" y="252" width="4" height="164" fill="#7d8a99"/>
    <rect x="242" y="256" width="46" height="28" fill="#fff"/>
    <rect x="242" y="256" width="12" height="28" fill="#d52b1e"/>
    <rect x="276" y="256" width="12" height="28" fill="#d52b1e"/>
    <text x="265" y="276" text-anchor="middle" font-size="12">🍁</text>
    <rect x="538" y="252" width="4" height="164" fill="#7d8a99"/>
    <rect x="542" y="256" width="46" height="28" fill="#fff"/>
    <rect x="542" y="256" width="46" height="11" fill="#d52b1e"/>
    <circle cx="565" cy="275" r="5" fill="#d52b1e" opacity=".85"/>
    <!-- dais: platform, chairs, crest, councillors, curved table -->
    <rect x="150" y="486" width="480" height="36" rx="6" fill="#7a5c48"/>
    <rect x="150" y="486" width="480" height="6" fill="#8a6a52"/>
    ${chair(230)}${chair(286)}${chair(342)}${chair(390, true)}${chair(438)}${chair(494)}${chair(550)}
    <circle cx="390" cy="368" r="10" fill="#c9a227"/><text x="390" y="373" text-anchor="middle" font-size="10">🍁</text>
    ${councillor(286)}${councillor(438)}${councillor(550)}
    <path d="M182 452 Q390 414 598 452 L598 470 Q390 432 182 470 Z" fill="#6b4f33" stroke="#4a3626" stroke-width="3"/>
    <rect x="378" y="424" width="24" height="8" rx="3" fill="#8a5a44"/>
    <rect x="386" y="430" width="8" height="12" rx="2" fill="#6b4f33"/>
    <!-- podium with the city crest -->
    <rect x="152" y="420" width="42" height="66" rx="5" fill="#5d4433" stroke="#4a3626" stroke-width="3"/>
    <path d="M152 420 L194 420 L188 408 L158 408 Z" fill="#6b4f33"/>
    <circle cx="173" cy="446" r="9" fill="#c9a227"/>
    <path d="M186 408 q10 -14 22 -16" stroke="#414a5c" stroke-width="3" fill="none"/>
    <circle cx="210" cy="390" r="4" fill="#414a5c"/>
    <!-- public gallery -->
    <rect x="612" y="336" width="156" height="8" rx="3" fill="#4a3626"/>
    ${[620, 658, 696, 734, 762].map((px) => `<rect x="${px}" y="336" width="5" height="56" fill="#4a3626"/>`).join("")}
    <rect x="622" y="356" width="136" height="10" rx="3" fill="#7a5c48"/>
    <rect x="622" y="376" width="136" height="10" rx="3" fill="#7a5c48"/>
    <rect x="612" y="392" width="156" height="12" rx="4" fill="#5d4433"/>
    <rect x="620" y="404" width="10" height="116" fill="#4a3626"/>
    <rect x="752" y="404" width="10" height="116" fill="#4a3626"/>
    <!-- round 132: the real City Hall facts, on the walls -->
    <g>
      <rect x="44" y="48" width="204" height="112" rx="6" fill="#37474f" stroke="#c9a227" stroke-width="2.5"/>
      <text x="146" y="68" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8.5" fill="#ffd166">COUNCIL CHAMBERS · 3RD FLOOR</text>
      <text x="146" y="84" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#cfd8e3">COUNCIL MEETS MOST MONDAYS</text>
      <text x="146" y="96" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#cfd8e3">MEETINGS OPEN TO EVERYONE</text>
      <text x="146" y="108" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#cfd8e3">GALLERY SEATING · FREE PARKING</text>
      <text x="146" y="120" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#cfd8e3">SERVICE COUNTERS ☎ 519-886-1550</text>
      <text x="146" y="140" text-anchor="middle" font-size="10">🏛️</text>
    </g>
    <g>
      <rect x="532" y="48" width="204" height="112" rx="6" fill="#37474f" stroke="#c9a227" stroke-width="2.5"/>
      <text x="634" y="68" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="8.5" fill="#ffd166">THE BUILDING</text>
      <text x="634" y="84" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#cfd8e3">CITY HALL BUILT 1987</text>
      <text x="634" y="96" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#cfd8e3">GREEN ROOF SINCE 2005</text>
      <text x="634" y="108" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#cfd8e3">FIRST TOWN HALL · 1873 VICTORIAN</text>
      <text x="634" y="120" text-anchor="middle" font-family="Arial" font-size="6.5" fill="#cfd8e3">WHERE MARSLAND CENTRE STANDS NOW</text>
      <text x="634" y="140" text-anchor="middle" font-size="10">🍁</text>
    </g>`;
  }

  function cityhallHotspots() {
    const st = GameAPI.state;
    const spot = (x, emoji, label, fn) => ({ x, emoji, label, fn });
    return [
      ifDoor("Step back onto Public Square"),
      spot(145, "📋", "Read the service-counter plaque", () => {
        toast("📋 The plaque: service counters open Monday to Friday, 8:30 to 4:30 — customer service ☎ 519-886-1550 — and the secure drop box on the William Street side never sleeps.");
        beep(500, 0.06);
      }),
      spot(190, "🎙️", "Speak from the podium", () => {
        toast("🎙️ You try the mayor's podium. 'Item one: the leaf shades on Public Square are officially leaf-tastic.' The chamber echoes politely.");
        heartBurst(inside.px, IFEET - 120); beep(392, 0.07, "triangle"); beep(494, 0.09, "sine", 0.04, 0.08);
      }),
      spot(262, "🍁", "Salute the flags", () => {
        toast("🍁 Canada and Ontario stand together over the council chamber. Someone straightened these flags this morning — you can tell.");
        heartBurst(inside.px, IFEET - 120); beep(523, 0.06, "triangle");
      }),
      spot(390, "🔔", "Ring the council bell", () => {
        if (!st.done.cityHallBell) {
          st.done.cityHallBell = true; GameAPI.save();
          addCoins(3); sfx.buy();
          showModal(`<div class="result"><div class="big-emoji">🔔</div>
            <h2>Bel