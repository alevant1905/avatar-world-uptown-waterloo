/* =========================================================
   Avatar Uptown Waterloo Mini Studio — game logic (original project)
   ========================================================= */

const $ = (sel) => document.querySelector(sel);
const SAVE_KEY = "avatarWorldMiniSave_v1";

const DEFAULT_STATE = {
  clockOn: false, /* prompt 8: the optional day-passes clock */
  clockMin: 540,  /* 9:00 */
  clockSynced: false, /* round 158: the clock's first run syncs Uptown to the player's real time */
  projects: {},   /* prompt 10: neighbourhood projects — id → coins pledged */
  mystery: { step: 0, clues: [], guess: null }, /* prompt 11: The Missing Page */
  skin: 1,
  hairStyle: 1,   // bob
  hairColor: 1,   // brown
  eyes: 0,
  brows: 0,
  mouth: 0,
  blush: true,
  lip: 0,       // lip colour index (LIP_COLORS)
  top: "tee",
  topColor: 0,
  bottom: "jeans",
  bottomColor: 5, // denim
  shoes: "sneakers",
  shoeColor: 9,   // cloud
  extra: "none",
  bg: 0,
  // Uptown Waterloo game economy
  coins: 10,
  earned: 0,
  unlocked: [],
  done: {},
  pet: false,
  night: false,
  winter: false,
  rain: false,
  // sticky-bun gifting & friendships
  buns: 0,
  friends: {},
  // puppy trick training
  tricks: [],
  // puppy outing side-quest
  dogQ: 0,
  // quest system progress
  qIdx: 0,
  qStep: 0,
  qPages: [],
  qSnow: 0,
  // photo poses + room decorating (85 Albert St)
  pose: "stand",
  room: { wall: 0, floor: 0, items: [] },
  skyMode: "day", // round 68: day | golden | dawn
  houseFloor: "main", // round 66: main | two | three | base
  houseRoom: null,    // round 66: current room on the upper floors
  giftDay: "",   // daily gift box at 85 Albert St
  spinDay: "",   /* round 136: the Wheel of Uptown — the day of the free spin */
  huntStep: 0,   /* round 137: the Uptown Treasure Hunt — clues collected, 0–5; 6 means the treasure is found */
  duckDay: "",   /* round 139: rock-paper-scissors with the Lake Duck — "date|outcome" of today's matchup */
  fortuneDay: "", /* round 140: Madame Maple's Uptown fortune — the day it was last read */
  luckyDay: "",   /* round 141: The Lucky Three — wheel + duck + fortune in one day, once per day */
  quizDay: "",   /* round 156: the Uptown Quiz Board — "date|score" of today's three questions */
  wplBag: [],    // round 92: Waterloo Public Library borrowing bag
  tableSeat: null, /* prompt 17: sharing a two-top — { room, mate } or null */
  sentPostcards: {}, /* round 68: postcard id → the message you wrote on the back */
  shotDates: {}, /* round 168: photo op id → the real date the photo was taken */
  outfits: [], /* round 77: up to three saved looks — { look: {...} } snapshots */
  muralStrokes: [], /* round 78: your brushstrokes on the Laurel mural practice wall — { x, y, c } */
  civicNotes: [], /* round 79: notes dropped in the City Hall suggestion box — { text, day } */
  dailyChallenge: { date: "", done: false }, /* round 81: today's Uptown challenge — which day it was set, and whether it's solved */
  timeCapsule: { text: "", sealed: "" }, /* round 87: the rec-room time capsule at 85 Albert — a sealed note to the future */
  nyResolution: { text: "", made: "" }, /* round 346: the rec-room New Year's resolution board at 85 Albert */
};

let state = { ...DEFAULT_STATE };

/* ---------- poses (photo mode) ---------- */
const POSES = [
  { id: "stand", n: "Stand", icon: "🧍", lArm: "M168 298 Q150 350 133 400", rArm: "M252 298 Q270 350 287 400" },
  { id: "wave",  n: "Wave",  icon: "👋", lArm: "M168 298 Q150 350 133 400", rArm: "M252 298 Q300 282 318 226" },
  { id: "cheer", n: "Cheer", icon: "🙌", lArm: "M168 298 Q120 282 102 226", rArm: "M252 298 Q300 282 318 226" },
  { id: "heart", n: "Heart", icon: "🫶", lArm: "M168 298 Q174 342 198 354", rArm: "M252 298 Q246 342 222 354", heart: true },
  { id: "dance", n: "Dance", icon: "💃", lArm: "M168 298 Q134 338 168 384", rArm: "M252 298 Q296 260 306 206", tilt: -6 },
  { id: "sit",   n: "Sit",   icon: "🪑", lArm: "M168 298 Q142 344 152 392", rArm: "M252 298 Q278 344 268 392" },
  { id: "peace", n: "Peace", icon: "✌️", lArm: "M168 298 Q150 350 133 400", rArm: "M252 298 Q298 270 304 212" },
  { id: "twirl", n: "Twirl", icon: "🌀", lArm: "M168 298 Q136 330 120 372", rArm: "M252 298 Q288 268 306 220", tilt: 5 },
  { id: "salute", n: "Salute", icon: "🫡", lArm: "M168 298 Q150 350 133 400", rArm: "M252 298 Q280 250 262 196" },
  { id: "curtsy", n: "Curtsy", icon: "🎀", lArm: "M168 298 Q146 342 136 388", rArm: "M252 298 Q288 322 298 358", tilt: -4 },
  { id: "highfive", n: "High Five", icon: "✋", lArm: "M168 298 Q150 350 133 400", rArm: "M252 298 Q304 252 314 188" },
  { id: "bow", n: "Bow", icon: "\ud83d\ude47", lArm: "M168 298 Q158 348 150 396", rArm: "M252 298 Q262 348 270 396", tilt: 14 },
  { id: "hero", n: "Superhero", icon: "\ud83e\uddb8", lArm: "M168 298 Q138 322 182 352", rArm: "M252 298 Q282 322 238 352" },
];

/* ---------- character assembly ---------- */
/* grown: natural proportions for the world (smaller head, longer body). The Studio keeps the big, editable face. */
const BODY_EXTRAS = ["necklace", "fairyWings", "backpack", "tote", "scarf", "floralScarf", "festBadge", "uptownCamera"];
const GROWN_HEAD = 'transform="translate(210 214) scale(.66) translate(-210 -262)"';
const GROWN_BODY = 'transform="translate(210 590) scale(.88 1.14) translate(-210 -590)"';
function buildCharacter(s, poseId = "stand", grown = false) {
  const pose = POSES.find((p) => p.id === poseId) || POSES[0];
  const skin = SKINS[s.skin].c;
  const hair = HAIR_COLORS[s.hairColor];
  const fill = (tpl) => tpl.replaceAll("{{C}}", hair.c).replaceAll("{{D}}", hair.d);

  const style = HAIR_STYLES[s.hairStyle];
  let mouthArt = MOUTH_STYLES[s.mouth].fn;
  if (s.lip && LIP_COLORS[s.lip] && LIP_COLORS[s.lip].c !== "#a04a4a") mouthArt = mouthArt.replaceAll("#a04a4a", LIP_COLORS[s.lip].c);
  const top = TOPS.find((t) => t.id === s.top);
  const bottom = BOTTOMS.find((b) => b.id === s.bottom);
  const extra = EXTRAS.find((e) => e.id === s.extra);
  const dress = s.top === "dress";

  // eyes
  let eyes = "";
  if (s.eyes === 4) {
    eyes = EYE_STYLES[0].fn(176) + EYE_STYLES[2].fn(244);
  } else {
    eyes = EYE_STYLES[s.eyes].fn(176) + EYE_STYLES[s.eyes].fn(244);
  }
  // round 118: optional iris colour (e.g. Stella's blue eyes)
  if (s.eyeColor) eyes = eyes.replaceAll("#3a2b28", s.eyeColor);

  const shoeTpl = SHOE_L[s.shoes] || "";
  const shoe = shoeTpl
    ? MIRROR(shoeTpl.replaceAll("{{S}}", OUTFIT_COLORS[s.shoeColor].c))
    : "";

  const head = grown ? GROWN_HEAD : "", body = grown ? GROWN_BODY : "";
  let bodyExtra = "", headExtra = extra.fn();
  if (grown && BODY_EXTRAS.includes(s.extra)) {
    bodyExtra = headExtra; headExtra = "";
    /* the floral scarf comes with earrings: those stay on the ears */
    if (s.extra === "floralScarf") bodyExtra = bodyExtra.replace(/<circle[^>]*cy="201"[^>]*\/>/g, (m) => { headExtra += m; return ""; });
  }
  return `
  <g class="char"${pose.tilt ? ` transform="rotate(${pose.tilt} 210 420)"` : ""}>
    ${style.back ? `<g ${head}>${fill(style.back)}</g>` : ""}
    <g ${body}>
    <!-- legs -->
    <path d="M186 412 L182 552" stroke="${skin}" stroke-width="32" stroke-linecap="round"/>
    <path d="M234 412 L238 552" stroke="${skin}" stroke-width="32" stroke-linecap="round"/>
    <path d="M199 428 L197 536" stroke="rgba(0,0,0,.07)" stroke-width="9" stroke-linecap="round"/>
    <path d="M221 428 L223 536" stroke="rgba(0,0,0,.07)" stroke-width="9" stroke-linecap="round"/>
    ${shoe}
    <!-- arms -->
    <path d="${pose.lArm}" stroke="${skin}" stroke-width="26" fill="none" stroke-linecap="round"/>
    <path d="${pose.rArm}" stroke="${skin}" stroke-width="26" fill="none" stroke-linecap="round"/>
    ${pose.heart ? `<text x="210" y="368" text-anchor="middle" font-size="32">❤️</text>` : ""}
    <!-- neck + torso -->
    <rect x="194" y="238" width="32" height="46" rx="14" fill="${skin}"/>
    <path d="M158 282 Q210 264 262 282 L270 402 Q210 418 150 402 Z" fill="${skin}"/>
    <ellipse cx="210" cy="264" rx="24" ry="9" fill="rgba(0,0,0,.10)"/>
    <!-- clothing -->
    ${!dress && bottom ? bottom.fn(OUTFIT_COLORS[s.bottomColor].c) : ""}
    ${top.fn(OUTFIT_COLORS[s.topColor].c)}
    <path d="M246 278 Q268 320 266 360 Q264 396 248 410 Q262 380 262 340 Q262 300 246 278 Z" fill="rgba(0,0,0,.08)"/>
    ${bodyExtra}
    </g>
    <!-- head -->
    <g ${head}>
    <circle cx="131" cy="190" r="13" fill="${skin}"/>
    <circle cx="289" cy="190" r="13" fill="${skin}"/>
    <circle cx="131" cy="190" r="6" fill="rgba(0,0,0,.06)"/>
    <circle cx="289" cy="190" r="6" fill="rgba(0,0,0,.06)"/>
    <ellipse cx="210" cy="180" rx="80" ry="85" fill="${skin}"/>
    <path d="M258 118 Q292 152 288 200 Q284 244 252 260 Q274 226 274 186 Q274 148 258 118 Z" fill="rgba(0,0,0,.06)"/>
    <g class="face">
      <g class="eyes">${eyes}</g>
      ${BROW_STYLES[s.brows].fn}
      <path d="M209 214 q5 7 -1 11" stroke="rgba(0,0,0,.14)" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${mouthArt}
      ${s.blush ? BLUSH : ""}
    </g>
    ${style.front ? `<g>${fill(style.front)}</g>` : ""}
    ${style.front ? `<path d="M152 118 Q184 92 228 96" stroke="rgba(255,255,255,.25)" stroke-width="7" fill="none" stroke-linecap="round"/>` : ""}
    ${headExtra}
    </g>
  </g>`;
}

function renderStage() {
  const svg = $("#stage-svg");
  svg.innerHTML = SCENES[state.bg].fn() + GROUND_SHADOW + buildCharacter(state, state.pose);
}

/* ---------- UI: category tabs ---------- */
const TABS = [
  { id: "hair", label: "Hair", icon: "M8 20c-3 0-5-2-5-5V11a9 9 0 0 1 18 0v4c0 3-2 5-5 5M7 13c4-1 6-4 6-7 1 3 2 4 4 5v2c0 4-2 8-5 8-2 0-4-2-5-5" },
  { id: "face", label: "Face", icon: "M21 11c0 6-4 11-9 11S3 17 3 11a9 9 0 0 1 18 0ZM8 10v1m8-1v1m-7 4q3 3 6 0" },
  { id: "tops", label: "Tops", icon: "M8 3c1 4 7 4 8 0l6 3-2 6-3-1v10H7V11l-3 1-2-6Z" },
  { id: "bottoms", label: "Bottoms", icon: "M6 3h12l2 18h-6l-2-10-2 10H4ZM6 6h12m-6 0v4" },
  { id: "shoes", label: "Shoes", icon: "M3 7c0-1 1-1 2 0 2 2 5 1 6-1l6 6c2 1 5 1 5 4v3H2v-4Zm0 9h19M12 8l-2 2m5 0-2 2" },
  { id: "extras", label: "Extras", icon: "M2 10h7l1 2c0 4-1 6-4 6s-4-3-4-8Zm20 0h-7l-1 2c0 4 1 6 4 6s4-3 4-8Zm-12 2h4M2 10l3-5m17 5-3-5" },
  { id: "scene", label: "Scene", icon: "M5 3h14q3 0 3 3v12q0 3-3 3H5q-3 0-3-3V6q0-3 3-3ZM3 18l5-5 3 3 5-6 6 7M10 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Z" },
  { id: "photo", label: "Photo", icon: "M8 7l2-3h4l2 3h4a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm8 6a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z" },
  { id: "outfits", label: "Outfits", icon: "M9 7a3 3 0 1 1 4 3q-1 .4-1 1v1L3 17q-2 2 0 2h18q2 0 0-2l-9-5" },
];

/* round 77: the fields an outfit snapshot carries (scene and pose are not outfits) */
const LOOK_FIELDS = ["skin", "hairStyle", "hairColor", "eyes", "brows", "mouth", "blush", "lip", "top", "topColor", "bottom", "bottomColor", "shoes", "shoeColor", "extra"];

const THUMB_VIEWS = {
  hair: "80 30 260 250",
  face: "120 110 180 150",
  tops: "95 235 230 200",
  bottoms: "95 370 230 190",
  shoes: "125 460 170 140",
  extras: "85 30 250 260",
  scene: "0 0 420 640",
  photo: "55 55 310 570",
};

function swatches(colors, currentIdx, key) {
  return `<div class="swatch-row" data-key="${key}">` + colors.map((col, i) =>
    `<button class="swatch ${i === currentIdx ? "on" : ""}" style="background:${col.c}" title="${col.n}" data-i="${i}"></button>`
  ).join("") + `</div>`;
}

function itemGrid(items, currentId, view, makeSvg, extraClass = "") {
  return `<div class="grid ${extraClass}">` + items.map((it) => `
    <button class="tile ${it.id === currentId ? "on" : ""}" data-id="${it.id}">
      <svg viewBox="${it.view || view}" class="thumb">${makeSvg(it)}</svg>
      <span>${it.n}</span>
    </button>`).join("") + `</div>`;
}

let activeTab = "hair";

function buildPanel() {
  const panel = $("#panel");
  const s = state;
  let html = "";

  if (activeTab === "hair") {
    html += `<h3>Style</h3>`;
    html += itemGrid(HAIR_STYLES, HAIR_STYLES[s.hairStyle].id, THUMB_VIEWS.hair,
      (it) => `<ellipse cx="210" cy="180" rx="80" ry="85" fill="${SKINS[s.skin].c}"/>` +
        it.back.replaceAll("{{C}}", HAIR_COLORS[s.hairColor].c).replaceAll("{{D}}", HAIR_COLORS[s.hairColor].d) +
        it.front.replaceAll("{{C}}", HAIR_COLORS[s.hairColor].c).replaceAll("{{D}}", HAIR_COLORS[s.hairColor].d));
    html += `<h3>Hair Color</h3>` + swatches(HAIR_COLORS, s.hairColor, "hairColor");
    html += `<h3>Skin Tone</h3>` + swatches(SKINS, s.skin, "skin");
  } else if (activeTab === "face") {
    const faceBase = `<ellipse cx="210" cy="180" rx="80" ry="85" fill="${SKINS[s.skin].c}"/>`;
    html += `<h3>Eyes</h3>`;
    html += `<div class="grid">` + EYE_STYLES.map((e, i) => {
      let art = e.fn ? e.fn(176) + e.fn(244) : EYE_STYLES[0].fn(176) + EYE_STYLES[2].fn(244);
      return `<button class="tile ${s.eyes === i ? "on" : ""}" data-id="${i}">
        <svg viewBox="${THUMB_VIEWS.face}" class="thumb">${faceBase}${art}</svg><span>${e.n}</span></button>`;
    }).join("") + `</div>`;
    html += `<h3>Eyebrows</h3>`;
    html += `<div class="grid">` + BROW_STYLES.map((b, i) =>
      `<button class="tile ${s.brows === i ? "on" : ""}" data-id="${i}">
        <svg viewBox="${THUMB_VIEWS.face}" class="thumb">${faceBase}${b.fn}</svg><span>${b.n}</span></button>`).join("") + `</div>`;
    html += `<h3>Mouth</h3>`;
    html += `<div class="grid">` + MOUTH_STYLES.map((m, i) =>
      `<button class="tile ${s.mouth === i ? "on" : ""}" data-id="${i}">
        <svg viewBox="${THUMB_VIEWS.face}" class="thumb">${faceBase}${m.fn}</svg><span>${m.n}</span></button>`).join("") + `</div>`;
    html += `<h3>Lip Colour</h3>` + swatches(LIP_COLORS, s.lip || 0, "lip");
    html += `<h3>Blush</h3><div class="toggle-row">
      <button class="pill ${s.blush ? "on" : ""}" data-blush="1">On</button>
      <button class="pill ${!s.blush ? "on" : ""}" data-blush="0">Off</button></div>`;
  } else if (activeTab === "tops") {
    html += `<h3>Top</h3>`;
    html += itemGrid(TOPS.filter((t) => !t.locked || state.unlocked.includes(t.id)), s.top, THUMB_VIEWS.tops,
      (t) => t.fn(OUTFIT_COLORS[s.topColor].c));
    html += `<h3>Color</h3>` + swatches(OUTFIT_COLORS, s.topColor, "topColor");
  } else if (activeTab === "bottoms") {
    html += `<h3>Bottom</h3>`;
    html += itemGrid(BOTTOMS, s.bottom, THUMB_VIEWS.bottoms,
      (b) => b.fn(OUTFIT_COLORS[s.bottomColor].c) || `<text x="210" y="470" text-anchor="middle" font-size="22" fill="#999">none</text>`);
    html += `<h3>Color</h3>` + swatches(OUTFIT_COLORS, s.bottomColor, "bottomColor");
  } else if (activeTab === "shoes") {
    html += `<h3>Shoes</h3>`;
    html += itemGrid(SHOES, s.shoes, THUMB_VIEWS.shoes,
      (sh) => MIRROR((SHOE_L[sh.id] || "").replaceAll("{{S}}", OUTFIT_COLORS[s.shoeColor].c)));
    html += `<h3>Color</h3>` + swatches(OUTFIT_COLORS, s.shoeColor, "shoeColor");
  } else if (activeTab === "extras") {
    html += `<h3>Accessory</h3>`;
    html += itemGrid(EXTRAS.filter((e) => !e.locked || state.unlocked.includes(e.id)), s.extra, THUMB_VIEWS.extras,
      (e) => e.fn());
  } else if (activeTab === "scene") {
    html += `<h3>Scene</h3>`;
    html += itemGrid(SCENES, SCENES[s.bg].id, THUMB_VIEWS.scene,
      (sc) => sc.fn());
  } else if (activeTab === "photo") {
    html += `<h3>Pose</h3>`;
    html += itemGrid(POSES, s.pose, THUMB_VIEWS.photo,
      (p) => buildCharacter({ ...s, pose: p.id }, p.id));
    html += `<div class="toggle-row"><button class="pill on" id="btn-takephoto" style="flex:1">📸 Take a photo!</button></div>`;
  } else if (activeTab === "outfits") {
    /* round 77: three outfit slots — save the current look, wear it any time, in the studio or out on the street */
    const slots = state.outfits || [];
    const nameOf = (list, id) => { const it = list.find((x) => x.id === id); return it ? it.n : "—"; };
    html += `<h3>Outfit slots</h3>`;
    html += `<p class="tiny" style="margin:2px 0 8px">Save up to three looks and wear them whenever you like — the whole street sees what you wear.</p>`;
    for (let i = 0; i < 3; i++) {
      const o = slots[i];
      html += `<div class="toggle-row" style="margin:6px 0;align-items:center;gap:8px">`;
      if (o && o.look) {
        const sum = `${nameOf(TOPS, o.look.top)} · ${nameOf(BOTTOMS, o.look.bottom)} · ${nameOf(SHOES, o.look.shoes)}`;
        html += `<span class="tiny" style="flex:1;text-align:left">🧥 Slot ${i + 1}: ${sum}</span>
          <button class="pill on" data-slot-wear="${i}">Wear</button>
          <button class="pill" data-slot-clear="${i}" title="Clear this slot">🗑</button>`;
      } else {
        html += `<span class="tiny" style="flex:1;text-align:left">🧻 Slot ${i + 1}: empty</span>
          <button class="pill" data-slot-save="${i}">📌 Save current look</button>`;
      }
      html += `</div>`;
    }
  }

  panel.innerHTML = html;

  // wire events
  bindSwatches(panel);
  panel.querySelectorAll(".grid").forEach((grid) => {
    grid.querySelectorAll(".tile").forEach((tile) =>
      tile.addEventListener("click", () => onTileClick(grid, tile)));
  });
  panel.querySelectorAll("[data-blush]").forEach((btn) =>
    btn.addEventListener("click", () => {
      state.blush = btn.dataset.blush === "1";
      save(); renderStage(); buildPanel();
    }));
  const take = panel.querySelector("#btn-takephoto");
  if (take) take.addEventListener("click", openPhoto);
  /* round 77: outfit slot buttons */
  if (!state.outfits) state.outfits = [];
  panel.querySelectorAll("[data-slot-save]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const i = +btn.dataset.slotSave;
      const look = {};
      LOOK_FIELDS.forEach((f) => { look[f] = state[f]; });
      state.outfits[i] = { look };
      save(); buildPanel();
    }));
  panel.querySelectorAll("[data-slot-wear]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const o = (state.outfits || [])[+btn.dataset.slotWear];
      if (!o || !o.look) return;
      LOOK_FIELDS.forEach((f) => { state[f] = o.look[f]; });
      save(); renderStage(); buildPanel();
    }));
  panel.querySelectorAll("[data-slot-clear]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const i = +btn.dataset.slotClear;
      state.outfits[i] = null;
      save(); buildPanel();
    }));
}

/* swatch rows are tagged with data-key when created */
function bindSwatches(panel) {
  panel.querySelectorAll(".swatch-row").forEach((row) => {
    const key = row.dataset.key;
    if (!key) return;
    row.querySelectorAll(".swatch").forEach((btn) =>
      btn.addEventListener("click", () => {
        state[key] = +btn.dataset.i;
        save(); renderStage(); buildPanel();
      }));
  });
}

function onTileClick(grid, tile) {
  const id = tile.dataset.id;
  // decide which list this grid belongs to by inspecting panel tab + heading
  const heading = grid.previousElementSibling ? grid.previousElementSibling.textContent : "";
  if (activeTab === "hair" && heading === "Style") state.hairStyle = HAIR_STYLES.findIndex((h) => h.id === id);
  else if (activeTab === "face") {
    if (heading === "Eyes") state.eyes = +id;
    else if (heading === "Eyebrows") state.brows = +id;
    else if (heading === "Mouth") state.mouth = +id;
  } else if (activeTab === "tops") state.top = id;
  else if (activeTab === "bottoms") state.bottom = id;
  else if (activeTab === "shoes") state.shoes = id;
  else if (activeTab === "extras") state.extra = id;
  else if (activeTab === "scene") state.bg = SCENES.findIndex((sc) => sc.id === id);
  else if (activeTab === "photo") state.pose = id;
  save(); renderStage(); buildPanel();
}

function buildTabs() {
  const tabs = $("#tabs");
  tabs.innerHTML = TABS.map((t) =>
    `<button class="tab ${t.id === activeTab ? "on" : ""}" data-tab="${t.id}" title="${t.label}">
      <svg class="tab-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${t.icon}"/></svg>
      <span class="tab-label">${t.label}</span></button>`).join("");
  tabs.querySelectorAll(".tab").forEach((btn) =>
    btn.addEventListener("click", () => {
      activeTab = btn.dataset.tab;
      buildTabs(); buildPanel();
    }));
}

/* ---------- actions ---------- */
function randomize() {
  const pick = (n) => Math.floor(Math.random() * n);
  const econ = { coins: state.coins, earned: state.earned, unlocked: state.unlocked, done: state.done, qIdx: state.qIdx, qStep: state.qStep, qPages: state.qPages, qSnow: state.qSnow, pose: state.pose, room: state.room, rain: state.rain, buns: state.buns, friends: state.friends, tricks: state.tricks, dogQ: state.dogQ, wplBag: state.wplBag, outfits: state.outfits }; /* round 77: randomize keeps the saved outfits */
  state = {
    ...DEFAULT_STATE,
    ...econ,
    skin: pick(SKINS.length),
    hairStyle: pick(HAIR_STYLES.length),
    hairColor: pick(HAIR_COLORS.length),
    eyes: pick(EYE_STYLES.length),
    brows: pick(BROW_STYLES.length),
    mouth: pick(MOUTH_STYLES.length),
    blush: Math.random() > 0.3,
    lip: pick(LIP_COLORS.length),
    top: TOPS[pick(TOPS.length)].id,
    topColor: pick(OUTFIT_COLORS.length),
    bottom: BOTTOMS[pick(BOTTOMS.length)].id,
    bottomColor: pick(OUTFIT_COLORS.length),
    shoes: SHOES[pick(SHOES.length)].id,
    shoeColor: pick(OUTFIT_COLORS.length),
    extra: Math.random() > 0.45 ? "none" : EXTRAS[1 + pick(EXTRAS.length - 1)].id,
    bg: pick(SCENES.length),
  };
  save(); renderStage(); buildPanel();
}

function resetLook() {
  /* reset ONLY the look fields — every other field (pet, coins, quests, progress…) stays as it is */
  const look = { skin: DEFAULT_STATE.skin, hairStyle: DEFAULT_STATE.hairStyle, hairColor: DEFAULT_STATE.hairColor, eyes: DEFAULT_STATE.eyes, brows: DEFAULT_STATE.brows, mouth: DEFAULT_STATE.mouth, blush: DEFAULT_STATE.blush, lip: DEFAULT_STATE.lip, top: DEFAULT_STATE.top, topColor: DEFAULT_STATE.topColor, bottom: DEFAULT_STATE.bottom, bottomColor: DEFAULT_STATE.bottomColor, shoes: DEFAULT_STATE.shoes, shoeColor: DEFAULT_STATE.shoeColor, extra: DEFAULT_STATE.extra, bg: DEFAULT_STATE.bg };
  state = { ...state, ...look };
  save(); renderStage(); buildPanel();
}

/* ---------- photo mode: polaroid snapshots ---------- */
function studioModal(html) {
  $("#modal-body").innerHTML = html;
  $("#modal").hidden = false;
}
function closeStudioModal() {
  $("#modal").hidden = true;
  $("#modal-body").innerHTML = "";
}

function photoSVG() {
  const pad = 24, sc = 0.8;
  const pw = Math.round(420 * sc), ph = Math.round(640 * sc);
  const w = pw + pad * 2, h = ph + pad * 2 + 64;
  const pose = POSES.find((p) => p.id === state.pose) || POSES[0];
  const date = new Date().toLocaleDateString();
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <rect width="${w}" height="${h}" rx="14" fill="#fffdf7" stroke="#e8ddca" stroke-width="3"/>
    <svg x="${pad}" y="${pad}" width="${pw}" height="${ph}" viewBox="0 0 420 640" preserveAspectRatio="xMidYMid slice">${SCENES[state.bg].fn()}${GROUND_SHADOW}${buildCharacter(state, state.pose)}</svg>
    <text x="${w / 2}" y="${ph + pad + 30}" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="20" fill="#7a5c48">Uptown Waterloo 🍁</text>
    <text x="${w / 2}" y="${ph + pad + 52}" text-anchor="middle" font-size="14" fill="#9a83a8">${pose.n} pose · ${date}</text>
  </svg>`;
}

function openPhoto() {
  studioModal(`<div class="result"><div class="big-emoji">📸✨</div>
    <h2>Say cheese!</h2>
    <div class="polaroid">${photoSVG()}</div>
    <p class="mini-sub">An instant polaroid of your avatar in Uptown Waterloo.</p>
    <button class="big-btn" id="photo-save">⬇️ Save photo</button>
    <div style="height:8px"></div>
    <button class="big-btn" id="photo-close">Close</button></div>`);
  $("#photo-save").addEventListener("click", downloadPhoto);
  $("#photo-close").addEventListener("click", closeStudioModal);
}

function downloadPhoto() {
  const str = photoSVG();
  const m = str.match(/width="(\d+)" height="(\d+)"/);
  const w = +m[1] * 2, h = +m[2] * 2; // 2x for crispness
  const url = URL.createObjectURL(new Blob([str], { type: "image/svg+xml;charset=utf-8" }));
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = w; canvas.height = h;
    canvas.getContext("2d").drawImage(img, 0, 0, w, h);
    URL.revokeObjectURL(url);
    canvas.toBlob((blob) => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "uptown-photo.png";
      a.click();
      URL.revokeObjectURL(a.href);
    });
  };
  img.onerror = () => { // fallback: hand over the raw SVG
    const a = document.createElement("a");
    a.href = url; a.download = "uptown-photo.svg"; a.click();
    URL.revokeObjectURL(url);
  };
  img.src = url;
}

function downloadPNG() {
  const svg = $("#stage-svg").cloneNode(true);
  svg.setAttribute("width", "840");
  svg.setAttribute("height", "1280");
  svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  const str = new XMLSerializer().serializeToString(svg);
  const url = URL.createObjectURL(new Blob([str], { type: "image/svg+xml;charset=utf-8" }));
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 840; canvas.height = 1280;
    canvas.getContext("2d").drawImage(img, 0, 0, 840, 1280);
    URL.revokeObjectURL(url);
    canvas.toBlob((blob) => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "my-avatar.png";
      a.click();
      URL.revokeObjectURL(a.href);
    });
  };
  img.src = url;
}

/* ---------- persistence ---------- */
function save() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {}
}
function load() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) state = { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch (e) {}
}

/* ---------- boot ---------- */
load();
renderStage();
buildTabs();
buildPanel();

$("#btn-random").addEventListener("click", randomize);
$("#btn-reset").addEventListener("click", resetLook);
$("#btn-png").addEventListener("click", downloadPNG);
$("#btn-photo").addEventListener("click", () => document.body.classList.toggle("photo"));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.body.classList.remove("photo");
    // in world mode, world.js owns the modal (it runs game cleanup); here we only close studio modals
    if ($("#world-mode").hidden) closeStudioModal();
  }
});
$("#modal-x").addEventListener("click", () => {
  if ($("#world-mode").hidden) closeStudioModal(); // studio photos only; world mode wires its own
});

/* ---------- modes: studio <-> uptown world ---------- */
window.GameAPI = {
  get state() { return state; },
  save,
  refreshEditor() { renderStage(); buildPanel(); },
};

function enterWorld() {
  $("main").hidden = true;
  $("header").hidden = true;
  $("footer").hidden = true;
  $("#world-mode").hidden = false;
  UptownWorld.refresh();
  UptownWorld.enter();
}
function enterStudio() {
  UptownWorld.exit();
  $("#world-mode").hidden = true;
  $("main").hidden = false;
  $("header").hidden = false;
  $("footer").hidden = false;
}

$("#btn-play").addEventListener("click", enterWorld);
$("#btn-studio").addEventListener("click", enterStudio);
window.__enterStudio = enterStudio; // used by the "home" interaction in world mode
