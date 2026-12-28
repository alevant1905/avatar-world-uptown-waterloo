/* =========================================================
   Prompt 17: share a table — the face-to-face two-tops in the
   cafes (Seven Shores, Second Cup, Tim Hortons, Poppy's,
   Midnight Run, the Roost). Wave a towns-person over and they
   sit across from you; the seat is remembered when you come back.
   Modelled on Morty's booth scene (prompt 15).
   ========================================================= */

/* the two-tops, as baked into rooms.py — chair positions in game units
   (gx = (roomX + hw) / (2*hw) * 780), table depth in room metres */
const TABLE_SPOTS = {
  seven: { playerX: 229, mateX: 322, depth: 1.6, place: "Seven Shores" },
  secondcup: { playerX: 236, mateX: 328, depth: 0.85, place: "Second Cup" },
  timhortons: { playerX: 353, mateX: 443, depth: 0.75, place: "Tim Hortons" },
  poppy: { playerX: 316, mateX: 412, depth: 0.85, place: "Poppy's" },
  midnightrun: { playerX: 173, mateX: 270, depth: 0.85, place: "Midnight Run" },
  roost: { playerX: 163, mateX: 263, depth: 1.9, place: "the Roost" },
  oldfirehall: { playerX: 602, mateX: 698, depth: 2.1, place: "Old Firehall" },
  abeerb: { playerX: 529, mateX: 617, depth: 2.3, place: "Abe Erb" },
  jazzroom: { playerX: 568, mateX: 660, depth: 2.35, place: "The Jazz Room" },
  ethels: { playerX: 535, mateX: 629, depth: 1.7, place: "Ethel's Lounge" },
  caesar1858: { playerX: 581, mateX: 670, depth: 1.5, place: "1858 Caesar Bar" },
  watami: { playerX: 563, mateX: 660, depth: 1.05, place: "Watami Sushi" },
  daldongnae: { playerX: 555, mateX: 650, depth: 1.15, place: "Daldongnae" },
  fourall: { playerX: 530, mateX: 623, depth: 0.8, place: "Four All Ice Cream" },
  starbucks: { playerX: 518, mateX: 606, depth: 0.8, place: "Starbucks" },
  madras: { playerX: 131, mateX: 292, depth: 0.7, place: "Madras Social" },
  rosies: { playerX: 585, mateX: 680, depth: 0.75, place: "Rosie's Burgers" },
  plutus: { playerX: 395, mateX: 488, depth: 0.7, place: "Plutus Greek" },
  loloan: { playerX: 452, mateX: 543, depth: 0.8, place: "Loloan Lobby Bar" },
  wordsworth: { playerX: 538, mateX: 632, depth: 0.85, place: "Words Worth Books" },
  crown: { playerX: 589, mateX: 678, depth: 0.9, place: "Crown Bar & Social" },
  library: { playerX: 155, mateX: 259, depth: 1.5, place: "Waterloo Public Library" },
  carnegie: { playerX: 98, mateX: 187, depth: 1.05, place: "Carnegie Library" },
  carryon: { playerX: 404, mateX: 503, depth: 0.95, place: "Carry-On Comics & Books" },
  books: { playerX: 648, mateX: 748, depth: 1.2, place: "Chapter & Verse Books" },
  rebel: { playerX: 350, mateX: 448, depth: 1.15, place: "Rebel Rebel Vinyl & Vintage" },
};

/* the two-top passport — every shared table in Uptown, at a glance (⋯ More → Two-Tops) */
function openTablePassport() {
  const st = GameAPI.state;
  const rooms = Object.keys(TABLE_SPOTS);
  const done = rooms.filter((r) => st.done["tableVisit_" + r]).length;
  const rows = rooms.map((r) => {
    const seen = st.done["tableVisit_" + r];
    return `<p style="margin:3px 0">${seen ? "✅" : "⬜"} <b>${TABLE_SPOTS[r].place}</b></p>`;
  }).join("");
  showModal(`<div class="result"><div class="big-emoji">🫖🛂</div>
    <h2>The Two-Top Passport</h2>
    <p class="mini-sub">Share the face-to-face two-tops — the best seats in Uptown for meeting people. ${done}/${rooms.length} shared${st.done.tableRegular ? " — and the whole street saves you a chair." : "."}</p>
    <div style="max-height:340px;overflow-y:auto;text-align:left">${rows}</div>
    <div style="height:10px"></div>
    <button class="big-btn" id="rok">Close the passport</button></div>`);
  $("#rok").addEventListener("click", closeModal);
}

/* round 60: a tiny postcard for every taken photo — ten hand-drawn scenes in a 120x80 frame */
function postcardSvg(id) {
  const S = { /* sky, ground */
    carnegie: ["#ffd9a0", "#9ccf7f"], gazebo: ["#bfe6ff", "#8fd07c"], dawb: ["#cfd8ff", "#a8b8d8"],
    fountain: ["#ffe9b0", "#9ccf7f"], market: ["#d9f2d0", "#8fd07c"], ion: ["#cfe8ff", "#b8c4cc"],
    huether: ["#ffe0c0", "#a8b8d8"], logschool: ["#e8f4d9", "#9ccf7f"], boardwalk: ["#cfe8ff", "#4a90c2"],
    mural: ["#f4ede0", "#c9bfa8"], science: ["#d8e8f4", "#a8b8d8"], /* round 153 */
  }[id] || ["#cfe8ff", "#9ccf7f"];
  let scene = "";
  if (id === "carnegie") scene = `<rect x="22" y="26" width="76" height="42" fill="#d8b98a"/><rect x="22" y="22" width="76" height="6" fill="#b89a6a"/><path d="M52 68 v-16 q8 -10 16 0 v16 Z" fill="#7a5c3e"/><rect x="30" y="36" width="10" height="12" fill="#7ab8d8"/><rect x="80" y="36" width="10" height="12" fill="#7ab8d8"/>`;
  else if (id === "gazebo") scene = `<path d="M60 16 L36 42 H84 Z" fill="#d64545"/><rect x="42" y="42" width="5" height="22" fill="#f3e3c3"/><rect x="73" y="42" width="5" height="22" fill="#f3e3c3"/><rect x="36" y="62" width="48" height="6" fill="#d9c49a"/>`;
  else if (id === "dawb") scene = `<rect x="26" y="22" width="68" height="46" fill="#5b3a8a"/><rect x="26" y="34" width="68" height="6" fill="#ffd166"/><rect x="34" y="46" width="10" height="12" fill="#ffd166" opacity=".85"/><rect x="55" y="46" width="10" height="12" fill="#ffd166" opacity=".85"/><rect x="76" y="46" width="10" height="12" fill="#ffd166" opacity=".85"/>`;
  else if (id === "fountain") scene = `<ellipse cx="60" cy="62" rx="34" ry="9" fill="#5a9ad0"/><path d="M60 58 q-3 -22 0 -34 q3 12 0 34" stroke="#bfe6ff" stroke-width="4" fill="none"/><path d="M48 58 q-6 -14 -2 -24" stroke="#bfe6ff" stroke-width="3" fill="none"/><path d="M72 58 q6 -14 2 -24" stroke="#bfe6ff" stroke-width="3" fill="none"/><circle cx="44" cy="30" r="2.5" fill="#ffd166"/><circle cx="78" cy="28" r="2.5" fill="#ffd166"/><circle cx="60" cy="18" r="3" fill="#ffd166"/>`;
  else if (id === "market") scene = `<rect x="24" y="38" width="46" height="28" fill="#f3e3c3"/><path d="M20 38 h54 l-6 -12 h-42 Z" fill="#c9302a"/><rect x="26" y="30" width="8" height="8" fill="#fff"/><rect x="42" y="30" width="8" height="8" fill="#fff"/><rect x="58" y="30" width="8" height="8" fill="#fff"/><circle cx="88" cy="60" r="5" fill="#c9302a"/><circle cx="98" cy="60" r="5" fill="#c9302a"/><circle cx="93" cy="52" r="5" fill="#c9302a"/>`;
  else if (id === "ion") scene = `<rect x="0" y="58" width="120" height="4" fill="#7a8a94"/><rect x="20" y="30" width="80" height="26" rx="10" fill="#4cc9f0"/><rect x="28" y="36" width="14" height="10" rx="3" fill="#fff"/><rect x="52" y="36" width="14" height="10" rx="3" fill="#fff"/><rect x="76" y="36" width="14" height="10" rx="3" fill="#fff"/><path d="M14 56 h92" stroke="#2b3a67" stroke-width="2"/>`;
  else if (id === "huether") scene = `<rect x="30" y="24" width="60" height="44" fill="#a0522d"/><rect x="30" y="24" width="60" height="5" fill="#7a3e22"/><circle cx="60" cy="18" r="6" fill="#ffd166"/><path d="M54 24 q6 -8 12 0" stroke="#ffd166" stroke-width="2" fill="none"/><rect x="38" y="36" width="10" height="12" fill="#ffe9b0"/><rect x="72" y="36" width="10" height="12" fill="#ffe9b0"/>`;
  else if (id === "logschool") scene = `<rect x="32" y="40" width="56" height="28" fill="#8a6244"/><rect x="32" y="44" width="56" height="4" fill="#6b4a30"/><rect x="32" y="52" width="56" height="4" fill="#6b4a30"/><rect x="32" y="60" width="56" height="4" fill="#6b4a30"/><path d="M28 40 L60 22 L92 40 Z" fill="#5a4632"/><rect x="74" y="26" width="6" height="10" fill="#6b4a30"/><circle cx="80" cy="20" r="3" fill="#e8e0d0"/><circle cx="84" cy="15" r="2.5" fill="#e8e0d0"/>`;
  else if (id === "boardwalk") scene = `<rect x="0" y="44" width="120" height="36" fill="#4a90c2"/><path d="M8 80 L40 44" stroke="#b98a5a" stroke-width="10"/><path d="M18 80 L48 46" stroke="#a87a4e" stroke-width="3"/><circle cx="88" cy="56" r="6" fill="#fff"/><circle cx="94" cy="50" r="4" fill="#fff"/><path d="M97 49 l5 2 -5 2 Z" fill="#e0a02a"/>`;
  else if (id === "mural") scene = `<rect x="18" y="20" width="84" height="48" fill="#e8e0d0"/><circle cx="38" cy="38" r="9" fill="#ef476f"/><path d="M58 48 L68 28 L78 48 Z" fill="#06d6a0"/><rect x="84" y="30" width="14" height="14" fill="#ffd166"/><path d="M24 58 q10 -8 20 0 q10 8 20 0 q10 -8 20 0" stroke="#4cc9f0" stroke-width="3" fill="none"/>`;
  else if (id === "science") scene = `<rect x="28" y="26" width="64" height="42" fill="#9fb8cc"/><path d="M28 26 L60 12 L92 26 Z" fill="#c8dcea"/><rect x="36" y="34" width="10" height="12" fill="#e8f4fa"/><rect x="55" y="34" width="10" height="12" fill="#e8f4fa"/><rect x="74" y="34" width="10" height="12" fill="#e8f4fa"/>`; /* round 153: the atrium glass */
  /* round 63: Winterloo postcards — a snow quilt on every roof and flakes in the air */
  const snow = GameAPI.state.winter ? `<g class="pc-snow"><rect width="120" height="5" fill="#fff" opacity=".92"/><circle cx="14" cy="16" r="2" fill="#fff"/><circle cx="38" cy="10" r="1.6" fill="#fff"/><circle cx="62" cy="14" r="2.2" fill="#fff"/><circle cx="86" cy="9" r="1.6" fill="#fff"/><circle cx="106" cy="18" r="2" fill="#fff"/><circle cx="26" cy="30" r="1.5" fill="#fff"/><circle cx="94" cy="32" r="1.8" fill="#fff"/><circle cx="52" cy="24" r="1.4" fill="#fff"/><rect y="74" width="120" height="6" fill="#fff" opacity=".85"/></g>` : "";
  return `<svg class="pc-card${GameAPI.state.winter ? " pc-winter" : ""}" viewBox="0 0 120 80" width="104" style="border-radius:6px;flex:none"><rect width="120" height="80" fill="${S[0]}"/><rect y="62" width="120" height="18" fill="${S[1]}"/>${scene}${snow}<rect x="1.5" y="1.5" width="117" height="77" fill="none" stroke="#fff" stroke-width="3" rx="5"/></svg>`;
}

/* round 68: safe text for anything the player typed */
function pcEsc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/* round 68: write on the back of a taken postcard and send it to someone who should see Uptown too */
function openPostcardSend(f) {
  const st = GameAPI.state;
  if (!st.sentPostcards) st.sentPostcards = {};
  const before = st.sentPostcards[f.id] || "";
  showModal(`<div class="result"><div class="big-emoji">✉️</div>
    <h2>Send a postcard</h2>
    <p class="mini-sub">${postcardSvg(f.id)}</p>
    <p style="margin:4px 0"><b>${f.title}</b> — Uptown Waterloo</p>
    <textarea id="pcmsg" rows="3" maxlength="120" placeholder="${nyeCountdown() !== null ? "Happy New Year from uptown..." : "Wish you were here..."}" style="width:100%;box-sizing:border-box;border-radius:8px;padding:8px;font:inherit;text-align:left">${pcEsc(before)}</textarea>
    <div style="height:8px"></div>
    <button class="big-btn" id="pcgo">📮 Seal &amp; send</button>
    <div style="height:8px"></div>
    <button class="big-btn" id="pcback">← Back to the album</button></div>`);
  $("#pcgo").addEventListener("click", () => {
    const msg = ($("#pcmsg").value || "").trim() || "Wish you were here!";
    st.sentPostcards[f.id] = msg.slice(0, 120);
    GameAPI.save(); sfx.hit();
    closeModal();
    checkPostmaster(); /* round 70: the last postcard may open the trophy instead */
    if (!st.done.postmaster) toast(`✉️ Postcard sent — "${st.sentPostcards[f.id]}" — to someone who should see Uptown too.`);
  });
  $("#pcback").addEventListener("click", openPhotoAlbum);
}

/* round 70: a postcard from every photo op in town — the mail pouch opens */
function checkPostmaster() {
  const st = GameAPI.state;
  if (st.done.postmaster) return;
  const sent = st.sentPostcards || {};
  if (!PHOTO_SPOTS.every((f) => sent[f.id])) return;
  markDone("postmaster");
  addCoins(8);
  confetti(); sfx.trophy();
  showModal(`<div class="trophy"><div class="cup">📮</div>
    <h2>THE POSTMASTER!</h2>
    <p>Every photo op in Uptown Waterloo has a postcard on its way — ten little windows onto the town, all addressed with love. The rec-room wall at 85 Albert St hangs every one of them, and the mail pouch tips +8 🪙.</p>
    <button class="big-btn" id="rok">To the post office!</button></div>`);
  $("#rok").addEventListener("click", closeModal);
}

/* round 69: the rec-room postcard wall — every sent postcard, framed and hung at 85 Albert St */
function openPostcardWall() {
  const st = GameAPI.state;
  const sent = st.sentPostcards || {};
  const ids = PHOTO_SPOTS.filter((f) => sent[f.id]).map((f) => f.id);
  const rows = ids.length
    ? ids.map((id) => {
        const f = PHOTO_SPOTS.find((q) => q.id === id);
        return `<p style="margin:8px 0;display:flex;gap:10px;align-items:center">${postcardSvg(id)}<span style="text-align:left"><b>${f.title}</b><br><span class="mini-sub">✉️ "${pcEsc(sent[id])}"</span></span></p>`;
      }).join("")
    : `<p class="mini-sub">The wall is waiting for its first postcard. Take a photo somewhere on the loop, then write on the back and send it — it hangs right here.</p>`;
  showModal(`<div class="result"><div class="big-emoji">🖼️✉️</div>
    <h2>The Postcard Wall</h2>
    <p class="mini-sub">Framed and hung in the rec room: ${ids.length} postcard${ids.length === 1 ? "" : "s"} from Uptown Waterloo, sent with love.</p>
    <div style="max-height:300px;overflow-y:auto;text-align:left">${rows}</div>
    <div style="height:10px"></div>
    <button class="big-btn" id="rok">Back to game night</button></div>`);
  $("#rok").addEventListener("click", closeModal);
}

/* round 46: the photo album — every photo op on the walk, at a glance (⋯ More → Album).
   Undiscovered spots stay a secret: the album says 'somewhere on the loop', never where. */
function openPhotoAlbum() {
  const st = GameAPI.state;
  const shots = PHOTO_SPOTS.filter((f) => st.done["shot" + f.id]).length;
  const sent = st.sentPostcards || {};
  const sentN = PHOTO_SPOTS.filter((f) => sent[f.id]).length; /* round 70: the sent tally in the header */
  const rows = PHOTO_SPOTS.map((f) => {
    const seen = st.done["shot" + f.id];
    /* round 60: a taken photo gets its postcard; the secret ones stay words.
       round 68: a taken postcard can also be written on and sent. */
    const shotDay = (st.shotDates || {})[f.id]; /* round 168: the album prints the day each photo was taken */
    return seen
      ? `<p style="margin:6px 0;display:flex;gap:10px;align-items:center">${postcardSvg(f.id)}<span>✅ <b>${f.title}</b> — ${f.again}${shotDay ? `<br><span class="mini-sub">📅 Taken ${shotDay}</span>` : ""}${sent[f.id] ? `<br><span class="mini-sub">✉️ sent: "${pcEsc(sent[f.id])}"</span>` : ""}</span><button class="big-btn" style="flex:none;padding:6px 10px" id="pcsend-${f.id}">${sent[f.id] ? "✉️ Again" : "✉️ Send"}</button></p>`
      : `<p style="margin:3px 0">⬜ A photo op somewhere on the loop — keep walking</p>`;
  }).join("");
  showModal(`<div class="result"><div class="big-emoji">📸📖</div>
    <h2>The Uptown Photo Album</h2>
    <p class="mini-sub">Every photo op on the walk, from the Carnegie's 1905 front to the Laurel mural. ${shots}/${PHOTO_SPOTS.length} in the album${shots ? ` — 🖼️ ${shots} postcard${shots === 1 ? "" : "s"} pinned` : ""}${sentN ? ` — ✉️ ${sentN}/${PHOTO_SPOTS.length} sent` : ""}${st.done.photoWalk ? " — and the whole street has posed with you." : "."}</p>
    <div style="max-height:340px;overflow-y:auto;text-align:left">${rows}</div>
    ${caseFileRows()}
    <div style="height:10px"></div>
    <button class="big-btn" id="rok">Close the album</button></div>`);
  $("#rok").addEventListener("click", closeModal);
  PHOTO_SPOTS.forEach((f) => {
    const b = $("#pcsend-" + f.id);
    if (b) b.addEventListener("click", () => openPostcardSend(f));
  });
}

/* round 64: the Street Detective case file rides along under the photos —
   every secret found, in the detective's own words; the ones left stay secret.
   round 73: an unfound secret whispers its district — a hint, never the exact spot. */
function districtOf(x) {
  const d = DISTRICTS.find((dd) => x >= dd[1] && x < dd[2]);
  return d ? d[0] : "Uptown";
}
function caseFileRows() {
  const st = GameAPI.state;
  const found = FINDS.filter((f) => st.done["find" + f.id]).length;
  const rows = FINDS.map((f) => {
    const seen = st.done["find" + f.id];
    return `<p style="margin:3px 0">${seen ? "🔎✅" : "⬜"} ${seen ? "<b>" + f.title + "</b> — " + f.again : `A clue still out there — somewhere around <b>${districtOf(f.x)}</b> — keep looking`}</p>`;
  }).join("");
  return `<h2 style="margin-top:14px">🕵️ The Case File</h2>
    <p class="mini-sub">Every street secret, uncovered. ${found}/${FINDS.length} in the file${found === FINDS.length ? " — the case is closed, detective." : "."}</p>
    <div style="max-height:220px;overflow-y:auto;text-align:left">${rows}</div>`;
}

/* the townspeople who can be waved over — NPCS indices */
const TABLE_MATES = [
  [1, "the King St foodie"],
  [2, "the Square regular"],
  [6, "the paperboy"],
  [8, "the morning jogger"],
  [7, "the Albert St bandmate"],
  [9, "Dr. Sperling"],
  [10, "the Laurier student"],
  [0, "the Albert St neighbour"],
  /* round 66: the last three locals pull up chairs too */
  [3, "the ION regular"],
  [4, "the Silver Lake local"],
  [5, "the mill local"],
];

function tableSeat() {
  const s = GameAPI.state.tableSeat;
  return s && TABLE_SPOTS[s.room] ? s : null;
}
function seatedTableSeat() {
  const s = tableSeat();
  return s && inside && s.room === inside.id ? s : null;
}
function tableMateName(seed) {
  const m = TABLE_MATES.find((t) => t[0] === seed);
  return m ? m[1] : "a friend";
}

/* what each towns-person talks about — grounded in what they already say on the street.
   {p} is replaced with the cafe's name. */
const TABLE_CHATS = {
  1: [
    "Uptown rule number one: you never sit alone at a two-top. Look at us — proving it.",
    "I've ranked every cafe on King Street. This table? Top three. The window seat? Top two. Don't argue with data.",
    "The house policy at {p} is simple: stay as long as you like, and tip in crumbs and compliments.",
    "I once split a box of sticky buns with a stranger and gained a friend. Breakfast is a social act, friend.",
  ],
  2: [
    "Jazz Festival, Busker Carnival, a skating rink in the winter — the Square runs on regulars. You can add me to the list.",
    "My theory: every bench on the Square has exactly one best conversation that happens on it. This table is giving it a run for its money.",
    "I've watched three buskers turn into headliners from this exact corner. I was here first, and I have the photo to prove it.",
    "Winter on the Square: skates, cocoa, and the whole town waving at each other. That's the whole recipe.",
  ],
  6: [
    "Extra, extra! Local player shares a two-top, reports 'genuinely excellent company.' Sources verified.",
    "I deliver the Uptown Times every Saturday morning. Fun fact: everyone on my route waves back. The pigeons too. Especially the pigeons.",
    "The paper taught me this: the best stories happen at small tables, never at the counter.",
    "Today's front page needs a coffee break. Luckily, that's what two-tops are for.",
  ],
  8: [
    "I run the Silver Lake loop before breakfast. This is the only sit-down I allow myself. Don't tell my Strava.",
    "Rest-day legs, two-top reasons. Every runner needs a finish line — mine is a chair across from a friend.",
    "The boardwalk at dawn: herons, geese with strong opinions, and nobody in a hurry. Perfect morning.",
    "A cool-down scoop at Four All is a discipline. Sitting still with good company? That's mastery level.",
  ],
  /* the neighbour and the band member — Morty's booth crew, and wave-overs at the two-tops */
  0: [
    "My porch at 85 is still the best on the street — but this table has a better view of the conversation.",
    "The Carnegie Green gazebo echoes so beautifully — the whole street hums along when they rehearse.",
    "A picnic at the gazebo is just an outdoor living room with better snacks. You're invited.",
  ],
  7: [
    "We rehearse down on Albert Street because the gazebo echoes — Number 85's porch is our unofficial sound check.",
    "Busker Carnival on the Square is the best night of the year. We've got three originals ready. Two and a half.",
    "A pub gig beats a house gig any day — the wings at Morty's are basically a rider clause.",
  ],
  9: [
    "I study how young people learn science — citizen science, nature-based, place-based. A two-top is a field site like any other.",
    "My favourite field site is your backyard — every backyard is a laboratory. The kettle at my office is always on; the tea today is on me.",
    "Two hypotheses, one table: does the split taste better in half? The data says yes. Peer review welcome.",
  ],
  /* round 66: the ION regular, the Silver Lake local, the mill local */
  3: [
    "The ION's golden rule: the doors ding, and everyone in Uptown knows it means 'coming through.' I've never once seen it rude.",
    "Jump aboard and anywhere in Waterloo Region is a ride away — but honestly? The best trip on the line is the one that ends back at a two-top.",
    "I ride at rush hour so you can ride at lunch. We each carry our share of the light rail.",
    "Fun fact: I know exactly which platform doors open first at every stop. It's not a superpower, it's routine. Uptown routines are the best kind.",
  ],
  4: [
    "Waterloo Park is the jewel of the city — and I've never once seen it glitter like it does at golden hour over Silver Lake.",
    "The boardwalk loop is step-free, the playground is accessible, and the splash pad runs all summer. A park that saves a seat for literally everyone — that's Uptown.",
    "My boardwalk report, every single morning: herons first, geese with strong opinions second, and one duck who waves. Probably.",
    "Two laps of the lake and a bench to finish on. That's the whole fitness plan, and it has never once failed me.",
  ],
  5: [
    "Erb settled here in 1806 and built the mill in 1816 — Waterloo's first industry. I come stand by the wheel and feel the timeline.",
    "The mill you see is the 1997 replica on Caroline Street, but the story is the original: farmers came from miles around for that flour.",
    "People ask why I watch a water wheel. Friend, it has turned since 1816. It has more patience than any of us — and better flour.",
    "Every town needs a founding story. Ours literally grinds.",
  ],
  10: [
    "I basically live in the DAWB — five floors, quiet study rooms from three to five. A two-top is just study break with better snacks.",
    "The Hawk Shop hoodies come in purple and gold. I've been negotiating with myself about which one for a week. The two-top breaks the tie.",
    "Fun fact: this building used to have a one-way escalator. The 2007 renovation took it out — now we all wait for the elevator together. Waiting turns out to be a social act.",
    "Comm Studies is 3-134, elevator to the third floor. But first, a table at {p}. Academic priorities.",
  ],
};
let tableChatN = 0; /* chats this sitting — every third one earns a tip */
let tableWatchN = 0; /* street-watching turns this sitting */
let tablePhotoN = 0; /* photos taken this session */
let tableSongN = 0; /* song requests this session */
let tableGreetN = 0; /* greetings handed out this session */
let tableTipN = 0; /* coins left in the jar this sitting */
let tableRxN = 0; /* reactions handed out this session */

/* what your mate says about the shared order */
const TABLE_REACTIONS = [
  "the split thing? Bold. I respect it.",
  "you get the bigger half — I checked the arithmetic twice.",
  "this is how Uptown does dessert, friend.",
  "save me the corner piece. Please. That's not a request, it's a tradition.",
];

/* what the jar (and your mate) say when you tip */
const TABLE_TIPS = [
  "— the jar glows with good decisions.",
  "— your mate pretends not to see, and is completely delighted.",
  "— the tip jar is how Uptown says thank you.",
  "— small change, big manners.",
];

/* where the jar means something specific — drawn from what each room already is */
const TABLE_TIP_ROOMS = {
  seven: ["— at a community-owned cafe, the coin stays right here in Uptown."],
  jazzroom: ["— the Jazz Room is a registered charity; this jar keeps the season running."],
  loloan: ["— the jar says Ingat too — take care, and stay another hour."],
  watami: ["— precision is the whole philosophy here: the right coin, at the right moment."],
  fourall: ["— the 21-flavour board has no notes on this. The jar concurs."],
  madras: ["— the tava hisses its approval from the kitchen."],
  abeerb: ["— the Malt Maverick is on tap, and the jar raises a glass."],
  ethels: ["— trivia at 7, pulled pork from 5 — the jar keeps Randy's night humming."],
};

/* trivia night at the Roost — questions and answers straight from Uptown's own history panels */
const ROOST_TRIVIA = [
  { q: "The Roost building — banked into the hillside behind it — dates from which year?", a: ["1871", "1925", "1998"], c: 0, why: "EST. 1871 — a private residence, a now-rare example in Waterloo." },
  { q: "Before it was a pub, the 1871 house was what?", a: ["a private residence", "a bank vault", "a train station"], c: 0, why: "A private residence banked into the hillside — that's what makes it a 'banked' building." },
  { q: "The 1998 Fáilte Irish Pub era: what does 'fáilte' mean?", a: ["feast", "welcome", "homecoming"], c: 1, why: "'Fáilte' means welcome — with its Celtic bands and good pours." },
  { q: "Morty's carried its tables ~300 steps up King Street in which year?", a: ["1981", "1995", "2000"], c: 2, why: "July 27, 2000 — movers weren't in the budget, so the community moved the pub." },
  { q: "How many house sauces does Morty's toss its wings in?", a: ["six", "twenty", "twelve"], c: 2, why: "Mild through Cajun Wet — all twelve, and the kitchen lets you split unevenly." },
  { q: "Since 1990, the 1905 Carnegie at 40 Albert St has been the head office of…", a: ["the Uptown Chamber", "Habitat for Humanity Canada", "the library board"], c: 1, why: "Habitat for Humanity Canada — the library moved on in 1966, and the gazebo kept echoing." },
];
/* trivia runs at three tables — each host has its own night, its own questions, its own voice */
const TRIVIA_EXTRA = {
  ethels: [
    { q: "Ethel's neon sign was rescued from which kind of club?", a: ["an Eastside Detroit R&B & soul club", "a Winnipeg hockey arena", "a Memphis blues hall"], c: 0, why: "The Eastside Detroit R&B & soul club was run by Ethel herself with an iron fist; it closed in the late '80s, and Glenn liberated the sign — and the name — shortly after." },
    { q: "Who hosts Sunday Night Trivia at Ethel's?", a: ["Randy", "Glenn", "Turk"], c: 0, why: "Sunday Night Trivia, 7–9 pm, hosted by Randy — with a pulled pork special from 5 pm." },
    { q: "Turk & The Hobbits play live at Ethel's…", a: ["every third Wednesday", "every Sunday", "every Friday"], c: 0, why: "Live music every Wednesday, 7:30–10:30 pm, on wing night." },
  ],
  caesar1858: [
    { q: "Trivia Wednesday at Caesar 1858 is played for…", a: ["gift cards", "free glassware", "the secret menu"], c: 0, why: "Trivia Wednesday, 7 pm — gift cards on the line, and a secret menu only trivia nights get." },
    { q: "The 1858 Flight costs…", a: ["$18.58", "$15.99", "$12"], c: 0, why: "New every month — two Caesars side by side, rims already arguing." },
    { q: "Wing Wednesday at Caesar 1858 arrives with…", a: ["free glassware", "a bonus question", "dessert"], c: 0, why: "A pound of naked or dusted wings with fries — and yes, free glassware." },
  ],
};
const TRIVIA_HOSTS = {
  roost: {
    end: "The whole bar is still comparing scorecards. Trivia runs at 8 — teams of 2–6, bar tabs on the line.",
    right: "the whole bar cheers (the bartender raises an Old Fashioned)",
    wrong: "The bartender shrugs, kindly.",
  },
  ethels: {
    end: "The lounge is still comparing scorecards. Trivia runs Sunday 7–9, hosted by Randy — pulled pork special from 5.",
    right: "the lounge cheers — the trivia board approves",
    wrong: "Randy shrugs, kindly.",
  },
  caesar1858: {
    end: "The room is still comparing scorecards. Trivia runs Wednesday at 7 — gift cards on the line, secret menu included.",
    right: "the room cheers — a gift card changes hands",
    wrong: "The room shrugs, kindly.",
  },
};
let triviaHostId = "roost";
function triviaSet(host) { return host === "roost" ? ROOST_TRIVIA : (TRIVIA_EXTRA[host] || ROOST_TRIVIA); }
let roostQuizN = 0; /* questions asked this round */
let roostAnswering = false; /* a question is mid-answer — the next one is landing */
let roostTimer = null; /* the pending next question — cancellable by leaving */

function roostTrivia() {
  const qs = triviaSet(triviaHostId);
  if (roostQuizN >= qs.length) {
    showModal(`<div class="result"><div class="big-emoji">🎲🍸</div>
      <h2>That's the round!</h2>
      <p class="mini-sub">${TRIVIA_HOSTS[triviaHostId].end}</p>
      <button class="big-btn" id="rt-again">🎲 Run it back</button>
      <div style="height:8px"></div>
      <button class="big-btn" id="rt-back">← Back to the two-top</button></div>`);
    $("#rt-again").addEventListener("click", () => { roostQuizN = 0; roostTrivia(); });
    $("#rt-back").addEventListener("click", () => tableHub(triviaHostId));
    return;
  }
  const t = qs[roostQuizN];
  showModal(`<div class="result"><div class="big-emoji">🎲❓</div>
    <h2>Trivia night — question ${roostQuizN + 1} of ${qs.length}</h2>
    <p class="mini-sub">${t.q}</p>
    ${t.a.map((ans, i) => `<div style="height:8px"></div><button class="big-btn" id="rt-a${i}">${ans}</button>`).join("")}
    <div style="height:10px"></div>
    <button class="big-btn" id="rt-back">← Back to the two-top</button></div>`);
  t.a.forEach((_, i) => { $("#rt-a" + i).addEventListener("click", () => roostAnswer(i)); });
  $("#rt-back").addEventListener("click", roostLeave);
}

function roostLeave() {
  if (roostTimer) { clearTimeout(roostTimer); roostTimer = null; }
  roostAnswering = false;
  tableHub(triviaHostId);
}

function roostAnswer(i) {
  if (roostAnswering) return;
  roostAnswering = true;
  const t = triviaSet(triviaHostId)[roostQuizN];
  roostQuizN++;
  if (i === t.c) {
    addCoins(2);
    toast(`🎲 Correct! ${t.why} +2 🪙 — ${TRIVIA_HOSTS[triviaHostId].right}.`);
    heartBurst(inside.px, IFEET - 120);
    sfx.buy();
  } else {
    toast(`🎲 Not quite — ${t.why} ${TRIVIA_HOSTS[triviaHostId].wrong} On to the next one.`);
    sfx.miss();
  }
  roostTimer = setTimeout(() => { roostTimer = null; roostAnswering = false; roostTrivia(); }, 1400); /* the next question lands while the toast is still up */
}

function tableTip(id) {
  const st = GameAPI.state;
  if (st.coins < 1) { toast("🪙 No coins to tip — the jar waits patiently. The counter games earn more!"); sfx.miss(); return; }
  spend(1);
  const s = tableSeat();
  const name = s ? tableMateName(s.mate) : "the cafe";
  tableTipN++;
  const tipPool = (TABLE_TIP_ROOMS[id] || []).concat(TABLE_TIPS);
  const line = tipPool[(tableTipN - 1) % tipPool.length];
  const third = tableTipN % 3 === 0 ? ` ${name} insists the next one's on them — and slides half a cookie across the table.` : "";
  toast(`🪙 You leave a coin in the jar ${line}${third}`);
  heartBurst(inside.px, IFEET - 120);
  sfx.coin ? sfx.coin() : sfx.hit();
}

/* how each towns-person's day has been going, as they slide into the chair */
const TABLE_GREETINGS = {
  1: ["Rough one — I burnt my tongue on the Cake Slice of the Day and it still wasn't worth it.",
    "Good! I've eaten breakfast at four cafés today. Technically that's research.",
    "Slow morning. The pastry case did most of the talking.",
    "I came for the recommendation and stayed for the second cup. Same as always."],
  2: ["Perfect day — skated here, saw three friends, lost one to a sound check.",
    "The Square's buzzing. Somebody's tuning a tuba and the pigeons are unionizing.",
    "Same bench, same view, same good afternoon. What more does a regular want?",
    "I was halfway through my coffee when you waved. Halfway is nothing."],
  6: ["Wind stole half my headlines this morning. Had to chase the Uptown Times across King.",
    "Great route! Everyone waved back. Even the pigeon with the strong opinions.",
    "Deadline's passed, paper's delivered, and now — this. The good part of the day.",
    "Front page tomorrow: local player shares a two-top. You're the source."],
  8: ["Great lap — the herons were out early. Regret: I walked past Four All instead of stopping in.",
    "Rest day! Legs feel like noodles in the best way.",
    "The boardwalk was empty at dawn. Just me, the geese, and one very opinionated heron.",
    "I run first, I sit second, I scoop third. That's the order of operations."],
  7: ["Just came from sound check — the gazebo echo is still in my headphones. Perfect place to sit.",
    "Three originals ready, two and a half. The half is the one that needs a bridge.",
    "Busker Carnival season makes me want to play on every corner. This table is the cool-down.",
    "Sorry if I'm humming — it's not nerves, it's the setlist."],
  9: ["The kettle's just boiled back at the office — at a two-top, I offer the whole pot of conversation.",
    "New thought: every backyard is a laboratory. And every two-top, it turns out, is a field site.",
    "My office is third floor, Science Building — but this table has the better view.",
    "I brought two hypotheses to this table and forgot which was which. The kettle can sort it out."],
  10: ["Just left a quiet study room on the third floor — my brain needed a two-top more than another chapter.",
    "The Hawk Shop hoodie debate is still open. Sit with me and cast the deciding vote.",
    "We all waited for the elevator together — DAWB solidarity. Now this: a table, and no floors to climb.",
    "Comm Studies said 3-134. My break said otherwise. The break won."],
  0: ["Just off the porch at 85 — best porch on the street, but I needed a change of view.",
    "Albert Street is one of the loveliest streets in Uptown — I say it every day and it's still true.",
    "Carnegie Green's gazebo is calling for a picnic. I'm answering from a two-top instead. Close enough.",
    "You're my favourite reason to leave the porch. Don't tell the pigeons."],
};

/* the song that lands on the table — Uptown's jukeboxes, playlists and corners */
const TABLE_SONGS = [
  "The jukebox clicks over to side B — a swingy standard from the Huether's tea-radio era. The whole cafe sways.",
  "Someone requests the sticky bun song. It's just humming, but it catches on.",
  "A Laurel Trail walkers' anthem — the window-seat regulars tap the table in time.",
  "The playlist drifts into busker-carnival territory; your mate starts the chorus without knowing the words.",
  "Jazz Room keys wander into the speakers — for one song, the cafe is a stage.",
  "A used 45 from Rebel's crate spins — loved, and somehow perfect for two coffees.",
  "The jukebox takes a request and gives back something older and kinder. Nobody asks for it again.",
  "Mid-sip the song shifts to waltz time. Two chairs keep time with one foot each.",
];

/* the request that fits the room — only where the room has a sound of its own */
const TABLE_SONG_ROOMS = {
  crown: [
    "The request goes in on a Friday — THE WEEKLY with DJ T-Smoove & Isaac, and the dance floor votes last.",
    "Saturday Social: DJ Whiteout on the decks. The two-top gets the warm-up track, and it's a good one.",
  ],
  jazzroom: [
    "Doors at 6:30, two one-hour sets — the Grand River Jazz Society's season runs September to June. This request is the intermission.",
    "Soul and R&B on select Thursdays, Sunday matinees — the request card goes in, and the Jazz Room keeps its promise.",
  ],
  ethels: [
    "Live music every Wednesday, 7:30 to 10:30, on wing night — Turk & The Hobbits play every third Wednesday. This one's for them.",
    "The neon came from Ethel's, the Eastside Detroit R&B & soul club — so the request leans soul. Obviously.",
  ],
  rebel: [
    "The request goes into the SOUL & FOLK crate — the crew flips until something face-out says yes.",
    "A jazz 45 leaves the crate face-out and walks itself to the listening station. Heads down, no talking.",
  ],
  roost: [
    "The request lands somewhere between the 1871 hillside and the Fáilte era's Celtic bands — and the Roost hums along.",
  ],
};

function tableSong(id) {
  const st = GameAPI.state;
  const pool = (TABLE_SONG_ROOMS[id] || []).concat(TABLE_SONGS);
  const line = pool[tableSongN % pool.length];
  tableSongN++;
  toast(`🎵 Request granted at ${TABLE_SPOTS[id].place}: ${line}`);
  heartBurst(inside.px, IFEET - 120);
  beep(392, 0.06, "triangle"); beep(494, 0.07, "triangle", 0.04, 0.06); beep(587, 0.08, "triangle", 0.03, 0.12);
  const flag = "tableSong_" + id;
  if (!st.done[flag]) { st.done[flag] = true; GameAPI.save(); setTimeout(() => addCoins(1), 1200); }
}

/* the caption card for a table photo */
const TABLE_PHOTO_CAPTIONS = [
  "Two chairs, one small table, and the best conversation on King Street.",
  "{m}, mid-laugh, coffee going cold — the two-top's greatest hit.",
  "The window, the street, and nobody in any hurry. Uptown in one frame.",
  "Crumbs on a shared plate: evidence of a good afternoon.",
  "Eye contact across a two-top — the oldest meeting technology there is.",
  "Somebody was about to say 'should we take a photo?' — so we did.",
];

/* the caption that fits the room — drawn from what each room already is */
const TABLE_PHOTO_ROOMS = {
  seven: ["Sticky buns for two, King Street for a screen — the community table at 10 Regina St N does this every day."],
  watami: ["The tofu cheesecake photobombs — and the two-top, bar seats aside, is the best seat on King Street."],
  daldongnae: ["The grill still sizzles at the edge of the frame: steamed egg, corn cheese and five seasonal sides, all in one photo."],
  fourall: ["Two scoops, one spoon going back and forth — 'Fill Your Box' could never hold this much joy."],
  loloan: ["Rattan pendants over two chairs — the Map Room upstairs has no idea what it's missing."],
  crown: ["The dance floor is still warm behind us — this photo is the cool-down."],
  carnegie: ["Stained glass throws red and gold across the table — Charles Moogk would have approved of the photo."],
  library: ["BLOOM ceramic flowers keeping us company — the pay phone rings for nobody; the photo is for everybody."],
  ethels: ["Wing night on a Wednesday, and the neon that saved Ethel's sign is glowing over our shoulders."],
  jazzroom: ["Two chairs between the sets — the Grand River Jazz Society would call this the intermission."],
  rebel: ["Side B spins, heads down — the crate says no talking; the camera says just this once."],
};

/* a quick white flash over the room — pure SVG, no CSS needed */
function tablePhotoFlash() {
  const svgEl = document.querySelector("#inside-svg");
  if (!svgEl || !svgEl.appendChild) return;
  try {
    const ns = "http://www.w3.org/2000/svg";
    const r = document.createElementNS(ns, "rect");
    r.setAttribute("x", "-500"); r.setAttribute("y", "-200");
    r.setAttribute("width", "2400"); r.setAttribute("height", "1200");
    r.setAttribute("fill", "#fff"); r.setAttribute("opacity", "0");
    r.setAttribute("pointer-events", "none");
    const a = document.createElementNS(ns, "animate");
    a.setAttribute("attributeName", "opacity");
    a.setAttribute("values", "0;.85;0");
    a.setAttribute("dur", "0.4s");
    r.appendChild(a);
    svgEl.appendChild(r);
    setTimeout(() => { if (r.remove) r.remove(); }, 500);
  } catch (e) { /* jsdom / old browsers: the shutter sound still fires */ }
}

function tablePhoto(id) {
  const s = tableSeat();
  if (!s) return;
  const spot = TABLE_SPOTS[id];
  const capPool = (TABLE_PHOTO_ROOMS[id] || []).concat(TABLE_PHOTO_CAPTIONS);
  const cap = capPool[tablePhotoN % capPool.length].replace("{m}", tableMateName(s.mate));
  tablePhotoN++;
  tablePhotoFlash();
  beep(880, 0.05, "square"); beep(660, 0.06, "square", 0.03, 0.07);
  heartBurst(inside.px, IFEET - 120);
  showModal(`<div class="result"><div class="big-emoji">📸🫖</div>
    <h2>Click — the two-top at ${spot.place}</h2>
    <p class="mini-sub">${cap}</p>
    <p class="tiny">Printed, pinned and permanently embarrassing. That's what photos are for.</p>
    <button class="big-btn" id="tp-again">📸 One more angle</button>
    <div style="height:8px"></div>
    <button class="big-btn" id="tp-back">← Back to the table</button></div>`);
  $("#tp-again").addEventListener("click", () => tablePhoto(id));
  $("#tp-back").addEventListener("click", () => tableHub(id));
  const st = GameAPI.state;
  if (!st.done.tablePhoto) { st.done.tablePhoto = true; GameAPI.save(); setTimeout(() => addCoins(2), 1200); }
}

/* what to order for the table — only what these cafes are already known for in-game */
const TABLE_TREATS = {
  seven: [
    ["🥮", "A box of sticky buns, to split", "baked in-house every day — and sold out in twenty minutes, per the Uptown Times"],
    ["🍫", "Two hot chocolates, mountain of marshmallows", "the regulars toast you when the cocoa lands"],
    ["📖", "A pot of coffee and the community board", "every pin on that board is a reason to stay another hour"],
  ],
  secondcup: [
    ["🍰", "The Cake Slice of the Day — $9.45", "split down the middle; neither half feels shortchanged"],
    ["🍌", "Banana loaf, toasted, with butter", "the pastry case has it, and the case is never wrong"],
    ["🍪", "Cookies from the case", "scones, muffins, croissants — the verdict is tabled, literally"],
  ],
  timhortons: [
    ["🍩", "10 assorted Timbits", "Chocolate Glazed, Honey Dip, Birthday Cake — baked fresh all throughout the day"],
    ["🥤", "Two Original Iced Capps, swirled to order", "$3.99 each — thick, cold, and dangerously shareable"],
    ["🍩", "A box of Dream Donuts & Boston Cream", "the weekend classics, straight from the dozen"],
  ],
  poppy: [
    ["🥯", "The Mama's move: any bagel, any schmear", "kettle-boiled, deck-baked, oven-to-table"],
    ["🫐", "Cinnamon brown sugar cream cheese on a blueberry bagel", "the house pride — it demands the blueberry bagel"],
    ["🧅", "Today's feature bagel, split two ways", "chalked fresh daily — dill, pretzel, caramelized onion; the board does the arguing"],
  ],
  midnightrun: [
    ["🍪", "The last chocolate chip cookie", "worth the walk down King Street — and you get the last one. It's a good day."],
    ["🍋", "Lemon poppy seed cake, two forks", "the pastry case yields to no one"],
    ["🥯", "Smoked salmon & cream cheese on a sesame bagel", "the customer favourite, torn down the middle"],
  ],
  roost: [
    ["🍸", "A round of Old Fashioneds — $12 each", "poured without the pretense; the night block says thanks"],
    ["🎲", "A jump-in on trivia night", "teams of 2–6, bar tabs on the line, 8 pm"],
    ["🎶", "Thursday live music, doors at 7", "the whole uptown night block turns up for it"],
  ],
  oldfirehall: [
    ["🍨", "Gelato cups, two spoons", "from $6.50 — the case decides, and nobody argues"],
    ["🍪", "A cookie sandwich, split", "$10.99 of architecture — ice cream between two baked plates"],
    ["🥤", "The Unicorn — Tall, Dark & Handsome", "the signature shake, $7.99, two straws"],
  ],
  abeerb: [
    ["🍺", "A flight of the six house beers", "Abe Light through Malt Maverick — one of each, side by side"],
    ["🎯", "A game in the games room", "pool, darts, foosball, cornhole, crokinole — the two-top is the penalty box"],
    ["🍻", "Happy hour, weekdays 3–5 and after 9", "$2 off drafts, cocktails and apps — the whole room leans in"],
  ],
  jazzroom: [
    ["☕", "Two coffees before the set", "food and bar service all afternoon from the Huether — the two-top saves the seats"],
    ["🎷", "Friday night, doors 6:30", "shows 8–10:30 — two one-hour sets with a half-hour intermission; no reserved seating, so arrive early"],
    ["🎄", "Tom Nagy's Christmas Spectacular", "Fri Dec 18 — sold out, year after year. The two-top just keeps hoping."],
  ],
  ethels: [
    ["🍗", "A pound of never-fried wings", "brined, smoked, finished on the grill — and Wednesday is wing night, so the two-top gets the whole pound"],
    ["🌮", "Pulled pork nachos, split down the middle", "smoked in-house, piled on cheese nachos with green onions — 'shockingly delicious', and they mean it"],
    ["🧠", "Sunday trivia, 7–9 pm", "hosted by Randy, pulled pork from 5 — this two-top has argued about the capital of Ontario before"],
  ],
  caesar1858: [
    ["🍹", "The 1858 Flight — $18.58", "new every month — two Caesars side by side, rims already arguing"],
    ["🍗", "Wing Wednesday, split two ways", "a pound of naked or dusted wings with fries — and yes, free glassware"],
    ["🧠", "Trivia Wednesday, 7 pm", "gift cards on the line, and a secret menu only trivia nights get"],
  ],
  watami: [
    ["🍮", "Tofu cheesecake, two spoons", "Watami's famous light-for-dessert — silky, mild, dangerously good. $8 well spent"],
    ["🍲", "A pot of miso, split", "real dashi — warm, salty, 'Uptown warmth', the chef says"],
    ["🍣", "The chef's slice, split two ways", "salmon cut so thin it turns to light — precision is the whole philosophy here"],
  ],
  daldongnae: [
    ["🥓", "Pork belly across the grill", "thick-cut classic — sizzle, dip in sesame oil, wrap it up"],
    ["🥩", "The signature LA galbi", "sweet-marinated short rib — grilled fast and gone fast"],
    ["🌽", "Corn cheese, shared", "sweet corn and melted cheese bubbling around the grill — people write poems about this"],
  ],
  fourall: [
    ["🍦", "Fill Your Box, split two ways", "if you can't choose just one — that's what the box is for, and what the two-top is for"],
    ["🍨", "A sundae, two spoons", "cones, sundaes and mini cups lined up like tiny soldiers in the case"],
    ["📜", "The 21-flavour board debate", "Salted Caramel Swirl vs Saturday Morning Cartoons — one vote each, the two-top settles it"],
  ],
  starbucks: [
    ["☕", "Two Flat Whites, one name misspelled", "two ristretto shots, silky steamed milk — 'the usual', as is tradition"],
    ["🥐", "The bakery case, split", "croissant, muffin or cookie — oven-warmed if you ask nicely"],
    ["🍺", "A Nitro Cold Brew, poured together", "cascading, creamy, zero dairy — watch the foam settle into the famous wave"],
  ],
  madras: [
    ["🍛", "Masala Dosa, torn and shared", "crisp and golden, with coconut chutney, tomato chutney and vegetable sambar — the tava hisses its approval"],
    ["🍚", "Biryani on the banana leaf, split", "Ambur Chicken $19 or Wedding Mutton $21 — layered, loaded, celebration rice"],
    ["🍮", "Filter Kaapi Tiramisu, two spoons", "$8.50 — the tiffin board's sweet closer"],
  ],
  rosies: [
    ["🍔", "The Rosie, split in half", "handcrafted, smashed thin, laced onto the heat — $13, or a $9 single if you're pacing"],
    ["🍟", "Half & half — fries and rings", "$7.00, 'which is the correct answer' — plus the poutine with good cheese curds and gravy"],
    ["🥤", "Handspun shake, strawberry", "$7.00 — the classic; the chocolate chip cookie ($3, with its sneaky bit of salt) is calling too"],
  ],
  plutus: [
    ["🥙", "Souvlaki plate, split two ways", "grilled marinated chicken over rice and lemon potatoes — with ladolemono and scratch-made tzatziki"],
    ["🫓", "Hand-folded spanakopita, shared", "folded this morning, with premium cow & goat feta — the pita is four simple ingredients, no shortcuts"],
    ["🧃", "Two in-house juices", "reviewers say unlike anything they've tried before, in a good way"],
  ],
  loloan: [
    ["🍸", "Butterfly Pea Martini, two glasses", "it turns blue to violet with the lychee sidecar — and 'Ingat' means take care"],
    ["🍜", "Pho Thoi Trang, split", "bourbon, pho spices, nam plaa, Thai basil and bird's eye chili — a postcard from the Metropole, Hanoi"],
    ["🦪", "Oyster Sunday, a dozen", "nam jims and a bottle of prosecco — 'Sundays are better with oysters and bubbly'"],
  ],
  wordsworth: [
    ["🕵️", "A mystery, read aloud over two cups", "sorted by the only question that matters: 'would I stay up reading this?'"],
    ["📚", "A special order, held for pickup", "hard-to-find and out-of-print, from a catalogue of 5,000,000+ titles"],
    ["⭐", "Two staff picks, swapped at the table", "queer fiction from Alex, manga from Sena, poetry from Jess — and Tom's sci-fi is calling"],
  ],
  crown: [
    ["🍹", "Two Old Fashioneds", "bar rail $5.29 — one of the two the Crown is known for, and the root beer float is always an option"],
    ["🍸", "Two Moscow Mules", "the Crown's other claim to fame, clinking across the two-top"],
    ["🍺", "A round for the social hour", "8–10 p.m. is food, drinks, games and music in a relaxed room — the beat is already loaded"],
  ],
  library: [
    ["📖", "Two books, one card", "a FREE library card lends up to 150 items — books to ice skates — and fines are gone for good"],
    ["💿", "A CD and a vinyl, side by side", "the AV wall lends CDs, DVDs and vinyl — even Daisy books for blind and low-vision patrons"],
    ["🔖", "A three-week stack, renewed together", "loans run 3 weeks and renewals are easy — at any desk or online"],
  ],
  carnegie: [
    ["🕯️", "Banker's-lamp light, two chairs", "oak desks and a silence like snowfall — you borrow nothing and read everything"],
    ["🗂️", "A card pulled from the catalogue", "every book in Waterloo on index cards — small brass handles, no screens, no fines"],
    ["📖", "A story-hour classic, reread aloud", "the first story hour was back in 1922 — little chairs, big picture books"],
  ],
  carryon: [
    ["🦸", "A long-box pull, split page by page", "back issues from 46 years of Carry-On — Andy will order any comic for you"],
    ["📚", "A graphic novel, read cover to cover", "from the wall of graphic novels — the second reader is always a friend"],
    ["🐕", "A belly rub from Bella, the shop dog", "Bella is on duty — every pull is better with an audience"],
  ],
  books: [
    ["📖", "A picture book read aloud, two heads", "a heron on Herbertville Creek — ten out of ten, read to nobody in particular"],
    ["⭐", "The staff pick, split down the middle", "a worn adventure novel with a pressed maple leaf on page 42 — 'it chose you'"],
    ["🐈", "A chapter shared with the shop cat", "the cat sits directly on your book — that's the cover fee"],
  ],
  rebel: [
    ["🎧", "Side A and side B, shared headphones", "heads down, no talking, just the groove — the listening station is spinning"],
    ["💿", "A crate gem, flipped between you", "jazz 45s, punk classics, soul & folk — the crew knows every crate by heart"],
    ["📻", "A Guaraldi record for the Halloween crowd", "new arrivals also include used records the bins don't list — ask and they'll pull it"],
  ],
};

/* what the window offers, while the street goes by */
const TABLE_WATCH = [
  "The ION slides noiseless down the corridor — anywhere in Waterloo Region is one ride away.",
  "A Laurier student weaves through with iced coffee in hand, winning an argument on the phone.",
  "The paperboy flies past on his route — he waves. He always waves.",
  "A jogger takes the lap, headphones on, counting down to the cool-down scoop.",
  "Pigeons hold a summit on the awning. The agenda is crumbs.",
  "Someone's busking, and the corner has that specific Uptown hush — everyone pretending not to listen.",
];

/* what each room's window notices — only where there are facts to stand on */
const TABLE_WATCH_ROOMS = {
  loloan: [
    "Through the window over the kitchen pass: the banana-leaf Ikan Bakar is resting, and the Oyster Sunday board glows — 'Sundays are better with oysters and bubbly.'",
    "The rattan pendants hum over the tufted booths — somebody in the Map Room upstairs is setting a table for a private party.",
  ],
  wordsworth: [
    "In the children's nook the cushions get rearranged for story time — Sarah's 'one more story' pile is taller than ever.",
    "Someone in the Mystery section is already on page two. 'Would I stay up reading this?' They are.",
  ],
  crown: [
    "At ten the lights drop — the dance floor is still warm from the last set and DJ Whiteout is packing the decks.",
    "Upstairs the Empire Lounge stays quiet: more seating, big TVs, and a corner for people who came to talk.",
  ],
  library: [
    "The BLOOM ceramic flowers catch the light over the sofa — and the pay phone in the entryway rings for nobody. It always did.",
    "On the children's rug, somebody reads aloud to a stack of picture books. The stack is listening.",
  ],
  carnegie: [
    "The stained glass throws red and gold across the reading-room floor — exactly where Charles Moogk designed it.",
    "By the honour roll someone traces IN MEMORIAM 1914–1918 with a finger, quietly.",
  ],
  carryon: [
    "Bella the shop dog has relocated to the warmest rug square — the pulls can wait.",
    "The Free Comic Book Day poster curls at one corner: 1st Saturday in May. Mark it.",
  ],
  books: [
    "The shop cat has chosen the window armchair again — mystery yes, poetry no, its opinion stands.",
    "Someone at the staff-picks table is reading the worn adventure novel with the pressed maple leaf. It chose them too.",
  ],
  rebel: [
    "The listening station spins side B — heads down, no talking, just the groove.",
    "A jazz 45 is face-out in the SOUL & FOLK crate. The crew's idea of a recommendation.",
  ],
  abeerb: [
    "The crokinole board is set — a disc rides mid-slide toward the centre hole.",
    "The Malt Maverick is on tap and the beer hall hums — Abe Erb's room was never meant to be quiet.",
  ],
  rosies: [
    "The handspun machine whirls — strawberry for one table, and the chocolate chip cookie with its sneaky bit of salt is calling.",
    "'Half & half — fries and rings' is the correct answer, and the booth crew agrees.",
  ],
  madras: [
    "The tava still hisses — the Masala Dosa came out crisp and golden, coconut chutney on the side.",
    "Filter Kaapi Tiramisu is going two spoons at the next table. The tiffin board's sweet closer.",
  ],
  seven: [
    "The community board by the door has a new pin — and the sticky buns, baked in-house every day, are already down to the last tray.",
    "Somebody on King Street is having a good day, and the whole booth turned to watch. That's the Seven Shores special.",
  ],
  secondcup: [
    "The board says Espresso $3.45, Brewed $3.25 — Fairly Traded, 99% Rainforest Alliance. The Cake Slice of the Day is $9.45 and worth every cent.",
    "The pastry case rotates: scones, muffins, croissants, banana loaf. The case is never wrong.",
  ],
  timhortons: [
    "Timbits baked fresh all throughout the day — Chocolate Glazed, Honey Dip, Birthday Cake — and the box is already half gone.",
    "An Original Iced Cap, swirled to order, $3.99. The swirl is the whole personality of this place, and we love it.",
  ],
  poppy: [
    "Kettle-boiled, deck-baked — the bagels come oven-to-table, and the cinnamon brown sugar cream cheese is the house pride.",
    "Today's feature bagel is chalked fresh daily. The board does the arguing; the two-top settles it.",
  ],
  midnightrun: [
    "The last chocolate chip cookie is still there — worth the walk down King Street, and tonight it's ours.",
    "The customer favourite: smoked salmon & cream cheese on a sesame bagel, torn down the middle. The case yields to no one.",
  ],
  roost: [
    "Trivia night at 8 — teams of 2–6, bar tabs on the line. The 1871 hillside has heard better plans lose.",
    "Thursday live music, doors at 7 — the whole uptown night block turns up for it.",
  ],
  oldfirehall: [
    "The gelato case decides, and nobody argues — cups from $6.50, and the cookie sandwich is $10.99 of architecture.",
    "The Unicorn — Tall, Dark & Handsome — arrives with two straws, $7.99, and complete seriousness.",
  ],
  jazzroom: [
    "Doors at 6:30, two one-hour sets with a half-hour intermission — the Grand River Jazz Society is in town.",
    "Season 16 Jazz Passes are available, and Soul/R&B waits on select Thursdays. Sunday matinees, too.",
  ],
  ethels: [
    "Sunday trivia, 7–9, hosted by Randy — pulled pork special from 5. Reservations recommended, jokes mandatory.",
    "Wednesday is wing night with live music, 7:30 to 10:30 — Turk & The Hobbits play every third Wednesday.",
  ],
  caesar1858: [
    "The 1858 Flight is $18.58 and new every month — two Caesars side by side, rims already arguing.",
    "Trivia Wednesday, 7 pm — gift cards on the line, and a secret menu only trivia nights get.",
  ],
  watami: [
    "The chef is rolling hand rolls right at the bar — precision is the whole philosophy here, and the tofu cheesecake is $8 well spent.",
    "The bar seats are the best seats on King Street. The two-top contests it fiercely, but the bar holds the title.",
  ],
  daldongnae: [
    "The grill is built into the table and it's singing — pork belly, sesame oil dip, wrap it up. House rule: a minimum of two servings.",
    "Corn cheese is bubbling around the grill. People write poems about this.",
  ],
  fourall: [
    "The 21-flavour board is up: Salted Caramel Swirl vs Saturday Morning Cartoons. One vote each — the two-top settles it.",
    "Cones, sundaes and mini cups lined up like tiny soldiers in the case. Fill Your Box is calling.",
  ],
  starbucks: [
    "A Nitro Cold Brew is pouring — the famous wave settling into the foam. Zero dairy, all theatre.",
    "Two Flat Whites, one name misspelled — 'the usual', as is tradition. The bakery case is oven-warmed if you ask nicely.",
  ],
  plutus: [
    "The spanakopita was folded this morning — premium cow & goat feta, and a pita with four simple ingredients, no shortcuts.",
    "The in-house juices are unlike anything reviewers have tried before — in a good way. Ladolemono on the side.",
  ],
};

function tableTreat(id, i) {
  const t = (TABLE_TREATS[id] || [])[i];
  if (!t) return;
  const st = GameAPI.state;
  const s = tableSeat();
  const rx = s ? TABLE_REACTIONS[tableRxN % TABLE_REACTIONS.length] : "";
  tableRxN++;
  toast(`${t[0]} ${t[1]} — ${t[2]}. Split down the middle, because that's what two-tops are for.${s ? ` ${tableMateName(s.mate)}: “${rx}”` : ""}`);
  heartBurst(inside.px, IFEET - 120);
  sfx.buy();
  const flag = "tableTreat_" + id;
  if (!st.done[flag]) { st.done[flag] = true; GameAPI.save(); setTimeout(() => addCoins(1), 1200); }
  tableHub(id); /* back to the table — the treat is on its way */
}

function tableWatch(id) {
  const st = GameAPI.state;
  /* the window reports the weather too */
  const pool = (TABLE_WATCH_ROOMS[id] || []).concat(TABLE_WATCH);
  if (st.winter) pool.push("Snow comes down soft over the rooftops — the whole street looks like a postcard signed 'Uptown'.");
  if (st.rain) pool.push("Rain streaks the window — the best excuse ever invented for staying another hour.");
  if (st.night) pool.push("The lamps come on down King Street one by one — this corner of the two-top is the best seat in the house.");
  /* round 341: New Year's week — the window reports the countdown too */
  if (nyeCountdown() !== null) pool.push("New Year's week from the two-top: uptown is twinkling, the Square is getting its last tidy, and every table in town suddenly wants this one.");
  /* round 348: the Winterloo bridge — Jan 1–23, 2027, uptown is getting ready */
  const wloo = winterlooCountdown();
  if (wloo !== null) pool.push(wloo === 0
    ? "Today is Winterloo 2027 from the two-top: ice-carving demonstrations, snowy activities and family entertainment uptown-wide — and this table has the best view of the crowd."
    : `Winterloo 2027 is in ${wloo} day${wloo === 1 ? "" : "s"} from the two-top — Saturday, January 23, uptown-wide. The Snow King's reign at the Carnegie Green gazebo is being planned, and every venue is already in the directory map.`);
  const line = pool[tableWatchN % pool.length];
  tableWatchN++;
  toast(`👀 From the two-top: ${line}`);
  beep(392, 0.06, "sine"); beep(494, 0.07, "sine", 0.04, 0.06);
  tableHub(id);
}

function tableTreatModal(id) {
  const spot = TABLE_SPOTS[id];
  showModal(`<div class="result"><div class="big-emoji">🍰🫖</div>
    <h2>Order something for the table — ${spot.place}</h2>
    <p class="mini-sub">One order, split down the middle. That's the whole etiquette of the two-top.</p>
    ${(TABLE_TREATS[id] || []).map(([e, n, d], i) => `<div style="height:8px"></div><button class="big-btn" id="ttreat-${i}">${e} ${n}<br><span class="tiny">${d}</span></button>`).join("")}
    <div style="height:10px"></div>
    <button class="big-btn" id="tth-back">← Back to the table</button></div>`);
  (TABLE_TREATS[id] || []).forEach((_, i) => { $("#ttreat-" + i).addEventListener("click", () => tableTreat(id, i)); });
  $("#tth-back").addEventListener("click", () => tableHub(id));
}

function tableChat(id) {
  const s = tableSeat();
  if (!s) return;
  const spot = TABLE_SPOTS[id];
  const lines = TABLE_CHATS[s.mate] || [];
  const line = lines.length ? lines[tableChatN % lines.length].replace("{p}", spot.place) : "the company is good enough that no words are needed.";
  tableChatN++;
  /* round 345: New Year's week — every table chat drifts toward midnight */
  toast(`💬 ${tableMateName(s.mate)}: “${line}”${nyeCountdown() !== null ? " …and in New Year's week the chat drifts toward midnight, the way all uptown conversations do this week." : ""}`);
  heartBurst(inside.px, IFEET - 120);
  beep(523, 0.06, "triangle"); beep(659, 0.07, "triangle", 0.04, 0.07);
  if (tableChatN % 3 === 0) setTimeout(() => addCoins(1), 1200); /* the chat line gets its moment first */
}

/* while seated at your two-top, the table hub is always within reach —
   consulted by frameInside's prompt loop and interact() */
function seatedTablePrompt() {
  if (GameAPI.state.pose !== "sit") return null;
  const s = seatedTableSeat();
  if (!s) return null;
  const spot = TABLE_SPOTS[s.room];
  return { x: spot.playerX, emoji: "🫖", label: `Your table with ${tableMateName(s.mate)}`, fn: () => tableHub(s.room) };
}

function shareTable(id) {
  if (seatedTableSeat()) { tableHub(id); return; }
  tableInviteModal(id);
}

function tableInviteModal(id) {
  const spot = TABLE_SPOTS[id];
  showModal(`<div class="result"><div class="big-emoji">🫖☕</div>
    <h2>Share the two-top at ${spot.place}</h2>
    <p class="mini-sub">The face-to-face two-top — the best seat in Uptown for meeting people. Who looks like they'd make good company?${nyeCountdown() !== null ? " New Year's week: pull up a chair for someone new — the whole town is in a sharing mood." : ""}</p>
    ${TABLE_MATES.map(([seed, name]) => `<div style="height:8px"></div><button class="big-btn" id="tmate-${seed}">👋 Wave over ${name}</button>`).join("")}
    <div style="height:10px"></div>
    <button class="big-btn" id="tmate-back">← Not now</button></div>`);
  TABLE_MATES.forEach(([seed]) => {
    $("#tmate-" + seed).addEventListener("click", () => tableTakeSeat(id, seed));
  });
  $("#tmate-back").addEventListener("click", closeModal);
}

function tableTakeSeat(id, seed) {
  const st = GameAPI.state, spot = TABLE_SPOTS[id];
  st.tableSeat = { room: id, mate: seed };
  st.pose = "sit";
  inside.px = spot.playerX;
  tableChatN = 0; tableWatchN = 0; tableTipN = 0; tableSongN = 0; tablePhotoN = 0; tableGreetN = 0; /* each sitting gets its own playlist, album and first hello */
  st.done["tableVisit_" + id] = true;
  /* the completionist hook: every two-top in Uptown has had you at its table */
  const regular = !st.done.tableRegular && Object.keys(TABLE_SPOTS).every((r) => st.done["tableVisit_" + r]);
  if (regular) st.done.tableRegular = true;
  GameAPI.save();
  rerenderInside();
  const name = tableMateName(seed);
  const greet = (TABLE_GREETINGS[seed] || ["Oh hi — good seat, right?"])[tableGreetN % 4];
  tableGreetN++;
  if (!st.done.tableFirst) {
    st.done.tableFirst = true; GameAPI.save();
    addCoins(2);
    toast(`🫖 You wave ${name} over — they slide into the two-top at ${spot.place}: "${greet}" First shared table: +2 🪙`);
  } else {
    toast(`🫖 ${name} slides into the two-top at ${spot.place}. "${greet}"`);
  }
  heartBurst(inside.px, IFEET - 120);
  sfx.hit();
  if (regular) setTimeout(() => { addCoins(5); toast("🪙 UPTOWN REGULAR — every two-top in Uptown has had you at its table, from the coffee shops to Loloan's candlelight. The whole street saves you a chair. +5 🪙"); }, 1600);
  tableHub(id);
}

function tableHub(id) {
  const s = tableSeat();
  if (!s || s.room !== id) { tableInviteModal(id); return; }
  const spot = TABLE_SPOTS[id], name = tableMateName(s.mate), sitting = GameAPI.state.pose === "sit";
  showModal(`<div class="result"><div class="big-emoji">🫖💬</div>
    <h2>The two-top at ${spot.place}</h2>
    <p class="mini-sub">Face to face across a small round table — the whole point of the two-top. ${name} is ${sitting ? "sitting across from you, halfway through a coffee and completely up for talking." : "still sitting across from you, patient as ever."}</p>
    ${sitting
      ? `<button class="big-btn" id="tth-stand">🧍 Stand up &amp; stretch — keep the seat</button><div style="height:8px"></div>`
      : `<button class="big-btn" id="tth-sit">🪑 Sit back down with ${name}</button><div style="height:8px"></div>`}
    <button class="big-btn" id="tth-chat">💬 Chat with ${name}</button>
    <div style="height:8px"></div>
    <button class="big-btn" id="tth-treat">🍰 Order something to share</button>
    <div style="height:8px"></div>
    <button class="big-btn" id="tth-watch">👀 Watch the street go by</button>
    <div style="height:8px"></div>
    <button class="big-btn" id="tth-photo">📸 Take a table photo</button>
    <div style="height:8px"></div>
    <button class="big-btn" id="tth-song">🎵 Request a song</button>
    <div style="height:8px"></div>
    <button class="big-btn" id="tth-tip">🪙 Leave a tip in the jar</button>
    <div style="height:8px"></div>
    ${id === "roost" || id === "ethels" || id === "caesar1858" ? `<button class="big-btn" id="tth-trivia">🎲 Join trivia night</button><div style="height:8px"></div>` : ""}
    <button class="big-btn" id="tth-wave">👋 Wave ${name} off — free the two-top</button>
    <div style="height:8px"></div>
    <button class="big-btn" id="tth-back">← Back to the room</button></div>`);
  const sit = $("#tth-sit");
  if (sit) sit.addEventListener("click", () => {
    GameAPI.state.pose = "sit"; inside.px = spot.playerX; GameAPI.save();
    rerenderInside(); closeModal();
    toast(`🪑 You settle back into the chair across from ${name}.`);
  });
  const stand = $("#tth-stand");
  if (stand) stand.addEventListener("click", () => {
    GameAPI.state.pose = "stand"; GameAPI.save();
    rerenderInside(); closeModal();
    toast("🧍 You stand up and stretch — the two-top keeps your place.");
  });
  $("#tth-chat").addEventListener("click", () => tableChat(id)); /* the hub stays open — the chat lands as a toast */
  $("#tth-treat").addEventListener("click", () => tableTreatModal(id));
  $("#tth-watch").addEventListener("click", () => tableWatch(id));
  $("#tth-photo").addEventListener("click", () => tablePhoto(id));
  $("#tth-song").addEventListener("click", () => tableSong(id));
  $("#tth-tip").addEventListener("click", () => tableTip(id));
  const trv = $("#tth-trivia"); if (trv) trv.addEventListener("click", () => {
    triviaHostId = id; roostQuizN = 0; roostAnswering = false;
    if (roostTimer) { clearTimeout(roostTimer); roostTimer = null; }
    roostTrivia();
  });
  $("#tth-wave").addEventListener("click", () => {
    GameAPI.state.tableSeat = null; GameAPI.state.pose = "stand"; GameAPI.save();
    tableChatN = 0; tableTipN = 0;
    rerenderInside(); closeModal();
    toast(`👋 ${name} waves back and slides off the bench. "Same time, maybe?" The two-top is yours again.`);
    sfx.hit();
  });
  $("#tth-back").addEventListener("click", closeModal);
}

/* the towns-person across the table, drawn over the baked room */
function tableSeatArt(id) {
  const s = tableSeat();
  if (!s || s.room !== id) return "";
  const spot = TABLE_SPOTS[id];
  return `<g id="table-mate-${id}">` +
    standing({ ...npcState(s.mate), eyes: 0, mouth: 1 }, spot.mateX, roomY(0, spot.depth), "sit", ROOM_SCALE * roomK(spot.depth)) +
    `</g>`;
}

/* the two-top rooms have no other live layers, so hang ours on safely */
Object.assign(ROOM_LIVE, {
  seven: () => tableSeatArt("seven"),
  secondcup: () => tableSeatArt("secondcup"),
  timhortons: () => tableSeatArt("timhortons"),
  poppy: () => tableSeatArt("poppy"),
  midnightrun: () => tableSeatArt("midnightrun"),
  roost: () => tableSeatArt("roost"),
  oldfirehall: () => tableSeatArt("oldfirehall"),
  abeerb: () => tableSeatArt("abeerb"),
  jazzroom: () => tableSeatArt("jazzroom"),
  ethels: () => tableSeatArt("ethels"),
  caesar1858: () => tableSeatArt("caesar1858"),
  watami: () => tableSeatArt("watami"),
  /* Daldongnae keeps its live grill — the two-top mate joins it */
  daldongnae: () => `<g id="bbq-meat" transform="translate(94 105) scale(.75)">${bbqGrillArt()}</g>` + tableSeatArt("daldongnae"),
  fourall: () => tableSeatArt("fourall"),
  starbucks: () => tableSeatArt("starbucks"),
  madras: () => tableSeatArt("madras"),
  rosies: () => tableSeatArt("rosies"),
  plutus: () => tableSeatArt("plutus"),
  loloan: () => tableSeatArt("loloan"),
  wordsworth: () => tableSeatArt("wordsworth"),
  crown: () => tableSeatArt("crown"),
  library: () => tableSeatArt("library"),
  carnegie: () => tableSeatArt("carnegie"),
  carryon: () => tableSeatArt("carryon"),
  books: () => tableSeatArt("books"),
  rebel: () => tableSeatArt("rebel"),
});