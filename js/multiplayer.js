/* ============================================================
   Avatar Uptown Waterloo — Multiplayer ("Play Together")
   Round 75. Two ways to play with others:
   · Same computer: open the page in another browser tab —
     players discover each other automatically over a
     BroadcastChannel. No codes, no setup.
   · Different devices: tap “Join Uptown” and everyone lands
     in the same public room — no code. The first one there
     quietly hosts it; if the host leaves, the next player
     takes over automatically. Private 4-letter-code rooms
     still work too (PeerJS, free public signalling).
   All sync is cosmetic: positions, poses, looks, chat bubbles
   and emotes. The world itself stays single-player.
   ============================================================ */
(() => {
  const $ = (s) => document.querySelector(s);
  const NS = "http://www.w3.org/2000/svg";
  /* constants mirrored from world.js (stable across rounds) */
  const SCALE = 0.26, ROOM_SCALE = 0.52, FEET = 560, IFEET = 560;
  const LOOK_FIELDS = ["skin", "hairStyle", "hairColor", "eyes", "brows", "mouth", "blush", "lip", "top", "topColor", "bottom", "bottomColor", "shoes", "shoeColor", "extra"];
  const CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const PEER_PREFIX = "uwt-mp-";
  const BC_NAME = "uwt-mp";
  const SEND_MS = 200, TIMEOUT_MS = 6000;

  const myId = "p" + Math.random().toString(36).slice(2, 10);
  let myName = "";
  try { myName = localStorage.getItem("uwt-mp-name") || ""; } catch (e) { /* private mode */ }
  if (!myName) {
    myName = "Neighbour " + (10 + Math.floor(Math.random() * 90));
    try { localStorage.setItem("uwt-mp-name", myName); } catch (e) { /* fine */ }
  }

  /* id -> player record (never contains the local player) */
  const players = new Map();
  let meBubble = null;        // { el, t } — emote/chat bubble above our own avatar
  let bc = null;              // BroadcastChannel (same-device tabs)
  let peer = null;            // PeerJS instance (online rooms)
  let hostConn = null;        // client -> host data channel
  let conns = new Map();      // host: peerId -> DataConnection
  let roomCode = null;
  let isHost = false;
  let sessionOn = false;      // true once the bc layer is live
  let lastSent = null;
  let rafId = null;

  function lookDefaults() {
    const st = window.GameAPI && GameAPI.state;
    const look = {};
    if (st) for (const f of LOOK_FIELDS) look[f] = st[f];
    return look;
  }
  const lookOf = () => lookDefaults();
  const poseOf = () => (window.GameAPI && GameAPI.state && GameAPI.state.pose) || "stand";
  const worldModeOn = () => { const wm = $("#world-mode"); return !!wm && !wm.hidden; };

  /* ---------------- transport ---------------- */
  function ensureBC() {
    if (bc || typeof BroadcastChannel === "undefined") return;
    try {
      bc = new BroadcastChannel(BC_NAME);
      bc.onmessage = (e) => handle(e.data, "bc");
      sessionOn = true;
      send({ t: "hello", look: lookOf(), pose: poseOf() });
    } catch (e) { bc = null; }
  }

  function send(msg) {
    msg.from = myId;
    msg.name = myName;
    if (bc) { try { bc.postMessage(msg); } catch (e) { /* closed */ } }
    if (hostConn && hostConn.open) { try { hostConn.send(msg); } catch (e) { /* drop */ } }
    else if (isHost) {
      conns.forEach((c) => { if (c.open) { try { c.send(msg); } catch (e) { /* drop */ } } });
    }
  }

  function handle(msg, via) {
    if (!msg || msg.from === myId) return;
    const t = msg.t;
    if (t === "hello") {
      ensurePlayer(msg);
      if (!msg.__hi) {
        send({ t: "hello", look: lookOf(), pose: poseOf(), __hi: true });
        sendState(true);
        toast(via === "bc" ? `👋 ${msg.name} opened another window of Uptown!` : `👋 ${msg.name} joined the room!`);
      }
    } else if (t === "st") {
      const p = ensurePlayer(msg);
      p.tx = msg.x; p.dir = msg.dir || p.dir; p.pose = msg.pose || "stand";
      if (msg.look) p.look = Object.assign({}, p.look, msg.look);
      p.ins = msg.ins && msg.ins.id ? msg.ins : null;
      p.last = Date.now();
    } else if (t === "emote") {
      const p = players.get(msg.from);
      if (p && p.el) showBubble(p.el.querySelector(".mp-bubble"), msg.emoji, 2600, 30);
    } else if (t === "chat") {
      const p = players.get(msg.from);
      if (p && p.el) showBubble(p.el.querySelector(".mp-bubble"), msg.text, 4200, 15);
      addChatLine(msg.name || "?", msg.text, false);
    } else if (t === "bye") {
      removePlayer(msg.from, true);
    }
  }

  /* ---------------- players & sprites ---------------- */
  function ensurePlayer(msg) {
    let p = players.get(msg.from);
    if (p) return p;
    p = {
      id: msg.from, name: msg.name || "Neighbour", look: Object.assign(lookDefaults(), msg.look || {}),
      pose: msg.pose || "stand", x: msg.x != null ? msg.x : 540, tx: msg.x != null ? msg.x : 540,
      dir: msg.dir || 1, ins: null, last: Date.now(), el: null, bubbleT: null,
    };
    players.set(msg.from, p);
    buildSprite(p);
    updatePill();
    return p;
  }

  function removePlayer(id, announce) {
    const p = players.get(id);
    if (!p) return;
    if (p.el) p.el.remove();
    players.delete(id);
    if (announce) toast(`🏠 ${p.name} headed home.`);
    updatePill();
  }

  function svgEl(tag, attrs) {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    return el;
  }

  function escapeXml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  const BUBBLE_INNER =
    `<rect class="mp-bubble-bg" x="-70" y="-30" width="140" height="38" rx="14" fill="#fffdf5" stroke="#e0b7cf" stroke-width="3"/>` +
    `<text class="mp-bubble-t" y="-4" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="17" fill="#5a4636"></text>`;

  function buildSprite(p) {
    if (typeof buildCharacter !== "function") return;
    const W = window.UptownWorld;
    const g = svgEl("g", { class: "mp-player", "data-id": p.id });
    g.innerHTML =
      `<ellipse cx="210" cy="592" rx="84" ry="12" fill="rgba(0,0,0,.12)"/>` +
      `<g class="mp-in">${W && W.figure ? W.figure(p.look, p.pose) : buildCharacter(p.look, p.pose, true)}</g>` +
      `<g class="mp-tag" transform="translate(210 74)">` +
      `<rect x="-74" y="-27" width="148" height="30" rx="13" fill="rgba(43,42,62,.88)"/>` +
      `<text y="-6" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="15" fill="#fff">${escapeXml(p.name)}</text></g>` +
      `<g class="mp-bubble" transform="translate(210 22)" style="display:none">${BUBBLE_INNER}</g>`;
    p.el = g;
    layerFor(p.ins).appendChild(g);
    place(p);
    if (W && W.lightFigures) W.lightFigures();
  }

  /* the world svg gets rebuilt on refresh/season changes — re-attach when wiped */
  function layerFor(ins) {
    const svg = ins ? $("#inside-svg") : $("#world-svg");
    if (!svg) return document.createDocumentFragment();
    let g = svg.querySelector("#mp-layer");
    if (!g) { g = svgEl("g", { id: "mp-layer" }); svg.appendChild(g); }
    return g;
  }

  function place(p) {
    if (!p.el) return;
    const layer = layerFor(p.ins);
    if (p.el.parentNode !== layer) layer.appendChild(p.el);
    const k = p.ins && p.ins !== "kingNorth" ? ROOM_SCALE : SCALE; /* people are smaller on the street */
    const ty = (p.ins ? IFEET : FEET) - k * 590;
    const tx = p.x - k * p.dir * 210;
    p.el.setAttribute("transform", `translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${(k * p.dir).toFixed(2)} ${k})`);
    /* names and bubbles stay the same readable size everywhere */
    const up = (ROOM_SCALE / k).toFixed(2);
    const tag = p.el.querySelector(".mp-tag"), bub = p.el.querySelector(".mp-bubble");
    if (tag) tag.setAttribute("transform", `translate(210 84) scale(${up})`);
    if (bub) bub.setAttribute("transform", `translate(210 ${up > 1 ? -20 : 22}) scale(${up})`);
  }

  function showBubble(bubbleEl, text, ms, fontPx) {
    if (!bubbleEl) return;
    const t = bubbleEl.querySelector(".mp-bubble-t");
    const bg = bubbleEl.querySelector(".mp-bubble-bg");
    if (!t || !bg) return;
    t.textContent = text;
    t.setAttribute("font-size", fontPx);
    const w = Math.max(56, Math.min(320, text.length * (fontPx > 20 ? 32 : 9) + 24));
    bg.setAttribute("x", (-w / 2).toFixed(0));
    bg.setAttribute("width", w.toFixed(0));
    bubbleEl.style.display = "";
    const owner = bubbleEl.closest ? bubbleEl : null;
    if (owner && owner.__bt) clearTimeout(owner.__bt);
    if (owner) owner.__bt = setTimeout(() => { bubbleEl.style.display = "none"; }, ms);
  }

  /* bubble above the local avatar (re-created whenever the world rebuilds) */
  function localBubbleEl() {
    if (meBubble && meBubble.el && meBubble.el.isConnected) return meBubble.el;
    const pg = $("#player-g");
    if (!pg) return null;
    const b = svgEl("g", { class: "mp-bubble", transform: `translate(210 60) scale(${(ROOM_SCALE / SCALE).toFixed(2)})`, style: "display:none" });
    b.innerHTML = BUBBLE_INNER;
    pg.appendChild(b);
    meBubble = { el: b };
    return b;
  }

  /* ---------------- local state broadcast ---------------- */
  function sendState(force) {
    if (!sessionOn) return;
    const dbg = window.UptownWorld && UptownWorld._debug;
    if (!dbg || typeof dbg.inside !== "function" || !worldModeOn()) return;
    const inside = dbg.inside();
    const snap = {
      t: "st", x: dbg.player.x, dir: dbg.player.dir, pose: poseOf(),
      look: lookOf(), ins: inside ? { id: inside.id, px: inside.px } : null,
    };
    const key = JSON.stringify(snap);
    if (!force && key === lastSent) return;
    lastSent = key;
    send(snap);
  }

  /* ---------------- render tick ---------------- */
  function tick() {
    players.forEach((p) => {
      const dx = p.tx - p.x;
      if (Math.abs(dx) > 0.5) { p.x += dx * 0.3; if (Math.abs(dx) > 4) p.dir = dx > 0 ? 1 : -1; }
      place(p);
      if (Date.now() - p.last > TIMEOUT_MS && !isRoomPeer(p.id)) removePlayer(p.id, true);
    });
    rafId = requestAnimationFrame(tick);
  }
  function isRoomPeer(id) {
    if (isHost) return conns.has(id);
    return !!(hostConn && hostConn.open);
  }

  /* ---------------- PeerJS online rooms ---------------- */
  function loadPeerJS() {
    return new Promise((resolve, reject) => {
      if (window.Peer) return resolve();
      const s = document.createElement("script");
      s.src = "https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js";
      s.onload = () => resolve();
      s.onerror = () => reject(new Error("PeerJS failed to load — check your internet connection."));
      document.head.appendChild(s);
    });
  }
  const newCode = () => Array.from({ length: 4 }, () => CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)]).join("");

  function setStatus(msg) { const el = $("#mp-msg"); if (el) el.textContent = msg || ""; }

  async function hostRoom(retries = 3) {
    ensureBC();
    setStatus("Warming up the projector…");
    try { await loadPeerJS(); } catch (e) { setStatus(e.message); return; }
    teardownPeer();
    isHost = true;
    roomCode = newCode();
    peer = new Peer(PEER_PREFIX + roomCode);
    peer.on("open", () => {
      setStatus("");
      showRoomUI();
      toast(`🏠 Room ${roomCode} is open! Share the code — family can join from any device.`);
    });
    peer.on("connection", (conn) => {
      conns.set(conn.peer, conn);
      conn.on("data", (d) => {
        handle(d, "peer");
        conns.forEach((c) => { if (c.peer !== conn.peer && c.open) { try { c.send(d); } catch (e) { /* drop */ } } });
      });
      conn.on("close", () => { conns.delete(conn.peer); removePlayer(conn.peer, true); });
      conn.on("error", () => { conns.delete(conn.peer); });
    });
    peer.on("error", (e) => {
      if (e.type === "unavailable-id" && retries > 0) { const p = peer; peer = null; try { p.destroy(); } catch (er) { /* fine */ } hostRoom(retries - 1); return; }
      setStatus("😕 Couldn't open the room (" + (e.type || "error") + "). Same-device tabs still work — or try again.");
    });
  }

  async function joinRoom(code) {
    ensureBC();
    setStatus("Knocking on door " + code + "…");
    try { await loadPeerJS(); } catch (e) { setStatus(e.message); return; }
    teardownPeer();
    isHost = false;
    roomCode = code;
    peer = new Peer();
    const timeout = setTimeout(() => {
      if (!hostConn || !hostConn.open) setStatus("😕 No room with that code. Double-check it? (Same-device tabs connect automatically.)");
    }, 9000);
    peer.on("open", () => {
      hostConn = peer.connect(PEER_PREFIX + code, { reliable: true });
      hostConn.on("open", () => {
        clearTimeout(timeout);
        setStatus("");
        showRoomUI();
        send({ t: "hello", look: lookOf(), pose: poseOf() });
        sendState(true);
        toast(`🎟️ You're in room ${code}! Say hi — everyone can see you.`);
      });
      hostConn.on("data", (d) => handle(d, "peer"));
      hostConn.on("close", () => { setStatus("🔌 The room closed."); clearTimeout(timeout); });
      hostConn.on("error", () => { clearTimeout(timeout); setStatus("😕 Connection error — try again?"); });
    });
    peer.on("error", (e) => {
      clearTimeout(timeout);
      setStatus(e.type === "peer-unavailable" ? "😕 No room with that code. Double-check it?" : "😕 " + (e.type || "Connection") + " problem — try again?");
    });
  }

  /* ---------------- the public room: no code, everybody together ---------------- */
  const PUBLIC_ID = PEER_PREFIX + "uptown-public";
  let isPublic = false;

  async function joinPublicRoom(attempt = 0) {
    ensureBC();
    if (attempt === 0) setStatus("Looking for the whole of Uptown…");
    try { await loadPeerJS(); } catch (e) { setStatus(e.message); return; }
    teardownPeer();
    isPublic = true;
    isHost = true;
    roomCode = "UPTOWN";
    peer = new Peer(PUBLIC_ID);
    peer.on("open", () => {
      setStatus("");
      showRoomUI();
      if (attempt === 0) toast("🌍 Welcome to Uptown! Everyone who taps Join Uptown is right here — say hi in 💬 Chat.");
    });
    peer.on("connection", (conn) => {
      conns.set(conn.peer, conn);
      conn.on("data", (d) => {
        handle(d, "peer");
        conns.forEach((c) => { if (c.peer !== conn.peer && c.open) { try { c.send(d); } catch (e) { /* drop */ } } });
      });
      conn.on("close", () => { conns.delete(conn.peer); removePlayer(conn.peer, true); });
      conn.on("error", () => { conns.delete(conn.peer); });
    });
    peer.on("error", (e) => {
      if (e.type === "unavailable-id") {
        /* somebody is already hosting Uptown — join them instead */
        const p = peer; peer = null; try { p.destroy(); } catch (er) { /* fine */ }
        connectToPublicHost(attempt);
        return;
      }
      if (isPublic) setStatus("😕 Public room trouble (" + (e.type || "error") + "). Same-device tabs still work — or try again.");
    });
  }

  function connectToPublicHost(attempt = 0) {
    isHost = false;
    roomCode = "UPTOWN";
    peer = new Peer();
    const timeout = setTimeout(() => {
      if (isPublic && (!hostConn || !hostConn.open)) takeoverPublic(attempt + 1);
    }, 9000);
    peer.on("open", () => {
      hostConn = peer.connect(PUBLIC_ID, { reliable: true });
      hostConn.on("open", () => {
        clearTimeout(timeout);
        setStatus("");
        showRoomUI();
        send({ t: "hello", look: lookOf(), pose: poseOf() });
        sendState(true);
        if (attempt === 0) toast("🌍 You're in Uptown! Walk up to anyone and say hi — 💬 Chat opens a window.");
      });
      hostConn.on("data", (d) => handle(d, "peer"));
      hostConn.on("close", () => { clearTimeout(timeout); if (isPublic) takeoverPublic(attempt + 1); else setStatus("🔌 The room closed."); });
      hostConn.on("error", () => { clearTimeout(timeout); if (isPublic) takeoverPublic(attempt + 1); });
    });
    peer.on("error", (e) => {
      clearTimeout(timeout);
      if (!isPublic) return;
      if (e.type === "peer-unavailable") takeoverPublic(attempt + 1);
      else setStatus("😕 " + (e.type || "Connection") + " problem — trying again…");
    });
  }

  /* the host stepped out — the next player reopens Uptown */
  function takeoverPublic(attempt) {
    if (!isPublic) return;
    if (attempt > 6) { setStatus("😕 Uptown is quiet right now — tap Join Uptown again in a moment."); return; }
    setStatus("The host stepped out — reopening Uptown…");
    const p = peer; peer = null; try { p.destroy(); } catch (er) { /* fine */ }
    hostConn = null;
    setTimeout(() => { if (isPublic) joinPublicRoom(attempt); }, 800 + attempt * 700);
  }

  function teardownPeer() {
    conns.forEach((c) => { try { c.close(); } catch (e) { /* fine */ } });
    conns.clear();
    if (hostConn) { try { hostConn.close(); } catch (e) { /* fine */ } hostConn = null; }
    if (peer) { try { peer.destroy(); } catch (e) { /* fine */ } peer = null; }
  }

  function leaveRoom() {
    send({ t: "bye" });
    isPublic = false;
    Array.from(players.keys()).forEach((id) => removePlayer(id, false));
    teardownPeer();
    roomCode = null; isHost = false;
    const lobby = $("#mp-lobby"), room = $("#mp-room");
    if (lobby) lobby.hidden = false;
    if (room) room.hidden = true;
    const chat = $("#mp-chatbox"); if (chat) chat.hidden = true;
    setStatus("You left the room. Same-device tabs still say hi to each other.");
    updatePill();
  }

  /* ---------------- UI ---------------- */
  function showRoomUI() {
    const lobby = $("#mp-lobby"), room = $("#mp-room");
    if (lobby) lobby.hidden = true;
    if (room) room.hidden = false;
    const codeEl = $("#mp-room-code");
    if (codeEl) codeEl.textContent = isPublic ? "UPTOWN 🌍" : (roomCode || "—");
    const hintEl = $("#mp-room-hint");
    if (hintEl) hintEl.textContent = isPublic
      ? "No code needed — everyone who taps “Join Uptown” is right here. Open 💬 Chat and say hi!"
      : "Share this code! Anyone with it can join from a phone, tablet or computer.";
    updatePill();
  }

  function updatePill() {
    const pill = $("#mp-pill");
    if (!pill) return;
    if (players.size > 0 || roomCode) {
      pill.hidden = false;
      pill.textContent = `👥 ${players.size + 1}${roomCode ? " · " + roomCode : ""}`;
    } else pill.hidden = true;
    updateWho();
  }

  /* round 103: the "who's here" roster — names + where they are, tap to wave */
  const ROOM_NAMES = {
    kingNorth: "King St N", home: "85 Albert St", backyard: "the backyard at 85 Albert",
    seven: "Seven Shores Café", shop: "the Uptown shop", hotel: "the Huether", mill: "the Mill",
    ion: "the ION", books: "the bookstore", watami: "Watami Sushi", daldongnae: "Daldongnae BBQ",
    fourall: "Four All Ice Cream", cityhall: "City Hall", timhortons: "Tim Hortons", starbucks: "Starbucks",
    princessTwin: "the Princess Twin", library: "the Public Library", ethels: "Ethel's Lounge",
    dawb: "DAWB at Laurier", commstudies: "Laurier Comm Studies", macgregor: "MacGregor School",
    logschool: "the Log Schoolhouse", roost: "the Roost", rebel: "Rebel Records",
    secondcup: "Second Cup", madras: "Madras", crown: "the Crown", rosies: "Rosie's",
    plutus: "Plutus", longhaul: "Long Haul Barber", loloan: "Loloan", leeandme: "Lee & Me",
    jazzroom: "the Jazz Room", midnightrun: "Midnight Run Café", oldfirehall: "the Old Firehall",
    abeerb: "Abe Erb", mortys: "Morty's", carnegie: "Carnegie Library",
    wordsworth: "Words Worth Books", carryon: "Carry On Books", poppy: "Poppy's Diner",
    caesar1858: "Caesar 1858",
  };
  /* street zones mirror the minimap in index.html */
  function zoneName(x) {
    if (x < 4210) return "Albert St 🏠";
    if (x < 14360) return "King St east ☕";
    if (x < 17150) return "Public Square 🎷";
    if (x < 24380) return "King St west 🏨";
    if (x < 29040) return "Waterloo Park 🦆";
    return "Laurel Trail 🥾";
  }
  function placeName(p) {
    if (p.ins && p.ins.id) return ROOM_NAMES[p.ins.id] || p.ins.id;
    return zoneName(p.tx != null ? p.tx : p.x);
  }
  function updateWho() {
    const box = $("#mp-who"), title = $("#mp-who-title");
    if (!box) return;
    if (players.size === 0) { box.innerHTML = ""; if (title) title.hidden = true; return; }
    if (title) title.hidden = false;
    box.innerHTML = "";
    players.forEach((p) => {
      const row = document.createElement("button");
      row.className = "mp-who-row";
      row.textContent = p.name + " — " + placeName(p);
      row.addEventListener("click", () => {
        send({ t: "emote", emoji: "👋" });
        showBubble(localBubbleEl(), "👋", 2600, 30);
        toast(`👋 You waved at ${p.name}.`);
      });
      box.appendChild(row);
    });
  }

  function addChatLine(name, text, mine) {
    const box = $("#mp-msgs");
    if (!box) return;
    const div = document.createElement("div");
    div.className = "mp-line" + (mine ? " mine" : "");
    div.textContent = (mine ? "You: " : name + ": ") + text;
    box.appendChild(div);
    while (box.children.length > 40) box.removeChild(box.firstChild);
    box.scrollTop = box.scrollHeight;
  }

  function stopKeysSteer(el) {
    ["keydown", "keyup"].forEach((ev) => el.addEventListener(ev, (e) => e.stopPropagation(), true));
  }

  function wireUI() {
    const btn = $("#btn-mp"), panel = $("#mp-panel"), closeB = $("#mp-close");
    if (!btn || !panel) return;
    btn.addEventListener("click", () => {
      ensureBC();
      panel.hidden = !panel.hidden;
      const nameEl = $("#mp-name");
      if (nameEl && !nameEl.value) nameEl.value = myName;
    });
    if (closeB) closeB.addEventListener("click", () => { panel.hidden = true; });
    const nameEl = $("#mp-name");
    if (nameEl) {
      stopKeysSteer(nameEl);
      nameEl.addEventListener("change", () => {
        myName = (nameEl.value || "").trim().slice(0, 14) || myName;
        try { localStorage.setItem("uwt-mp-name", myName); } catch (e) { /* fine */ }
        send({ t: "hello", look: lookOf(), pose: poseOf(), __hi: true });
      });
    }
    const pubB = $("#mp-public");
    if (pubB) pubB.addEventListener("click", () => joinPublicRoom(0));
    const hostB = $("#mp-host"), joinB = $("#mp-join"), codeIn = $("#mp-code");
    if (hostB) hostB.addEventListener("click", () => hostRoom());
    if (joinB) joinB.addEventListener("click", () => {
      const code = ((codeIn && codeIn.value) || "").trim().toUpperCase();
      if (code.length !== 4) { setStatus("Room codes are 4 letters — like K1NG."); return; }
      joinRoom(code);
    });
    if (codeIn) { stopKeysSteer(codeIn); codeIn.addEventListener("keydown", (e) => { if (e.key === "Enter") joinB.click(); }); }
    const leaveB = $("#mp-leave");
    if (leaveB) leaveB.addEventListener("click", leaveRoom);
    const chatT = $("#mp-chat-toggle"), chatbox = $("#mp-chatbox");
    if (chatT) chatT.addEventListener("click", () => { if (chatbox) chatbox.hidden = !chatbox.hidden; });
    const input = $("#mp-input"), sendB = $("#mp-send");
    const doSend = () => {
      const text = ((input && input.value) || "").trim().slice(0, 80);
      if (!text) return;
      if (input) input.value = "";
      send({ t: "chat", text });
      addChatLine("You", text, true);
      showBubble(localBubbleEl(), text, 4200, 15);
    };
    if (sendB) sendB.addEventListener("click", doSend);
    if (input) {
      stopKeysSteer(input);
      input.addEventListener("keydown", (e) => { if (e.key === "Enter") doSend(); });
    }
    document.querySelectorAll("#mp-emotes button").forEach((b) => {
      b.addEventListener("click", () => {
        const emoji = b.getAttribute("data-e") || "👋";
        send({ t: "emote", emoji });
        showBubble(localBubbleEl(), emoji, 2600, 30);
      });
    });
    window.addEventListener("beforeunload", () => { try { send({ t: "bye" }); } catch (e) { /* fine */ } });
  }

  function toast(msg) {
    try {
      const dbg = window.UptownWorld && UptownWorld._debug;
      if (dbg && typeof dbg.toast === "function") { dbg.toast(msg); return; }
    } catch (e) { /* fall through */ }
    const t = $("#toast");
    if (t) { t.textContent = msg; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2600); }
  }

  /* ---------------- boot ---------------- */
  function boot() {
    wireUI();
    ensureBC();
    setInterval(() => sendState(false), SEND_MS);
    setInterval(() => { if (players.size > 0) updateWho(); }, 1200); /* round 103: keep the roster's locations fresh */
    rafId = requestAnimationFrame(tick);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  /* test hook */
  window.UptownMP = {
    myId,
    players,
    inject: (msg) => handle(msg, "test"),
    sendState,
    isHost: () => isHost,
    isPublic: () => isPublic,
    roomCode: () => roomCode,
  };
})();
