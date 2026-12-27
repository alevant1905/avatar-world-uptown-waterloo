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
};

/* the townspeople who can be waved over — NPCS indices */
const TABLE_MATES = [
  [1, "the King St foodie"],
  [2, "the Square regular"],
  [6, "the paperboy"],
  [8, "the morning jogger"],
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
    <p class="mini-sub">The face-to-face two-top by the window — the best seat in Uptown for meeting people. Who looks like they'd make good company?</p>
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
  GameAPI.save();
  rerenderInside();
  const name = tableMateName(seed);
  if (!st.done.tableFirst) {
    st.done.tableFirst = true; GameAPI.save();
    addCoins(2);
    toast(`🫖 You wave ${name} over — they slide into the two-top at ${spot.place} and the conversation starts before the mugs land. First shared table: +2 🪙`);
  } else {
    toast(`🫖 ${name} slides into the two-top at ${spot.place}. "Oh hi — good seat, right?"`);
  }
  heartBurst(inside.px, IFEET - 120);
  sfx.hit();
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
  $("#tth-wave").addEventListener("click", () => {
    GameAPI.state.tableSeat = null; GameAPI.state.pose = "stand"; GameAPI.save();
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

/* the six two-top rooms have no other live layers, so hang ours on safely */
Object.assign(ROOM_LIVE, {
  seven: () => tableSeatArt("seven"),
  secondcup: () => tableSeatArt("secondcup"),
  timhortons: () => tableSeatArt("timhortons"),
  poppy: () => tableSeatArt("poppy"),
  midnightrun: () => tableSeatArt("midnightrun"),
  roost: () => tableSeatArt("roost"),
});