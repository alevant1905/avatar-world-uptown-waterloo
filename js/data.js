/* =========================================================
   Avatar Uptown Waterloo Mini Studio — art & data
   All artwork below is original, drawn with simple SVG
   shapes for this fan-made practice project.
   ========================================================= */

const SKINS = [
  { n: "Porcelain", c: "#ffe0c7" },
  { n: "Sand",      c: "#f6c39f" },
  { n: "Honey",     c: "#e2a273" },
  { n: "Caramel",   c: "#c07b4e" },
  { n: "Cocoa",     c: "#8f5a35" },
  { n: "Espresso",  c: "#5d3a22" },
];

const HAIR_COLORS = [
  { n: "Black",   c: "#33303e", d: "#221f2b" },
  { n: "Brown",   c: "#6d452a", d: "#54341f" },
  { n: "Chestnut",c: "#94592f", d: "#74421f" },
  { n: "Blonde",  c: "#eec95f", d: "#c9a33e" },
  { n: "Ginger",  c: "#c65a33", d: "#a24322" },
  { n: "Pink",    c: "#f584b0", d: "#d95f92" },
  { n: "Blue",    c: "#5d7fe0", d: "#4463bd" },
  { n: "Purple",  c: "#9a68e0", d: "#7c4cc4" },
  { n: "Mint",    c: "#63c9b4", d: "#43a893" },
  { n: "Silver",  c: "#d8d8e2", d: "#b3b3c4" },
  { n: "Snow",    c: "#f5f2ec", d: "#d8d2c6" },
  { n: "Rose Gold", c: "#e0a48a", d: "#bd7f66" },
  { n: "Forest",  c: "#457a52", d: "#2f5c3c" },
  { n: "Sunset",  c: "#f08a4b", d: "#cf6b30" },
];

const OUTFIT_COLORS = [
  { n: "Rose",     c: "#ef476f" },
  { n: "Coral",    c: "#f78c6b" },
  { n: "Sunshine", c: "#ffd166" },
  { n: "Mint",     c: "#06d6a0" },
  { n: "Sky",      c: "#4cc9f0" },
  { n: "Denim",    c: "#4361ee" },
  { n: "Grape",    c: "#7b2cbf" },
  { n: "Peach",    c: "#f4978e" },
  { n: "Midnight", c: "#2b2d42" },
  { n: "Cloud",    c: "#e8e8ee" },
  { n: "Mocha",    c: "#8d5b4c" },
  { n: "Forest",   c: "#588157" },
];

/* ---------- geometry helpers ---------- */
const MIRROR = (inner) =>
  inner + `<g transform="translate(420 0) scale(-1 1)">${inner}</g>`;

/* ---------- HAIR ----------
   Each style: { back: svg behind body, front: svg over head } */
const CAP = 'M124 196 Q112 76 210 70 Q308 76 296 196 Q296 228 284 246 Q288 180 262 155 Q235 140 210 142 Q185 140 158 155 Q132 180 136 246 Q124 228 124 196 Z';

const HAIR_STYLES = [
  { id: "bald", n: "Buzz", back: "", front: "" },
  {
    id: "bob", n: "Bob",
    back: "",
    front: `<path d="${CAP}" fill="{{C}}"/>`,
  },
  {
    id: "long", n: "Long",
    back: `<path d="M118 170 Q104 380 138 440 L282 440 Q316 380 302 170 Q302 74 210 68 Q118 74 118 170 Z" fill="{{C}}"/>`,
    front: `<path d="${CAP}" fill="{{C}}"/>`,
  },
  {
    id: "pony", n: "Ponytail",
    back: `<path d="M286 130 Q348 152 338 252 Q332 334 296 360 Q314 268 288 200 Q278 160 286 130 Z" fill="{{C}}"/>`,
    front: `<path d="${CAP}" fill="{{C}}"/><circle cx="290" cy="150" r="9" fill="{{D}}"/>`,
  },
  {
    id: "buns", n: "Space Buns",
    back: "",
    front: `<circle cx="140" cy="94" r="30" fill="{{C}}"/><circle cx="280" cy="94" r="30" fill="{{C}}"/>
      <path d="M126 94 Q140 82 154 94" stroke="{{D}}" stroke-width="4" fill="none"/>
      <path d="M266 94 Q280 82 294 94" stroke="{{D}}" stroke-width="4" fill="none"/>
      <path d="${CAP}" fill="{{C}}"/>`,
  },
  {
    id: "twin", n: "Twin Tails",
    back: MIRROR(`<path d="M132 160 Q94 224 104 322 Q110 352 130 344 Q118 258 148 192 Z" fill="{{C}}"/>
      <circle cx="138" cy="176" r="9" fill="{{D}}"/>`),
    front: `<path d="${CAP}" fill="{{C}}"/>`,
  },
  {
    id: "spiky", n: "Spiky",
    back: "",
    front: `<path d="M124 200 Q112 76 210 70 Q308 76 296 200
      L276 176 L262 204 L244 168 L228 198 L210 162 L192 198 L176 168 L158 204 L144 176 Z" fill="{{C}}"/>`,
  },
  {
    id: "pixie", n: "Pixie",
    back: "",
    front: `<path d="M128 186 Q120 80 210 74 Q300 80 292 186 Q292 206 284 220 Q286 170 264 150 Q236 132 210 134 Q184 132 156 150 Q134 170 136 220 Q128 206 128 186 Z" fill="{{C}}"/>`,
  },
  {
    id: "curly", n: "Curly",
    back: `<circle cx="135" cy="112" r="36" fill="{{C}}"/><circle cx="285" cy="112" r="36" fill="{{C}}"/>
      <circle cx="210" cy="78" r="40" fill="{{C}}"/><circle cx="118" cy="176" r="30" fill="{{C}}"/><circle cx="302" cy="176" r="30" fill="{{C}}"/>`,
    front: `<path d="M124 190 Q116 84 210 78 Q304 84 296 190 Q296 210 288 222 Q288 172 262 152 Q235 138 210 140 Q185 138 158 152 Q132 172 132 222 Q124 210 124 190 Z" fill="{{C}}"/>`,
  },
  {
    id: "braids", n: "Braids",
    back: MIRROR(`<ellipse cx="142" cy="252" rx="17" ry="22" fill="{{C}}"/>
      <ellipse cx="136" cy="292" rx="16" ry="21" fill="{{C}}"/>
      <ellipse cx="140" cy="332" rx="15" ry="20" fill="{{C}}"/>
      <path d="M132 348 L140 372 L150 348 Z" fill="{{C}}"/>
      <circle cx="141" cy="234" r="7" fill="{{D}}"/>`),
    front: `<path d="M124 196 Q112 76 210 70 Q308 76 296 196 Q296 220 286 234 Q288 176 262 152 Q235 138 210 140 Q185 138 158 152 Q132 176 134 234 Q124 220 124 196 Z" fill="{{C}}"/>`,
  },
  {
    id: "afro", n: "Afro",
    back: `<circle cx="210" cy="140" r="112" fill="{{C}}"/>`,
    front: `<path d="M124 196 Q118 96 210 92 Q302 96 296 196 Q296 218 288 230 Q288 178 262 156 Q235 142 210 144 Q185 142 158 156 Q132 178 132 230 Q124 218 124 196 Z" fill="{{C}}"/>`,
  },
  {
    id: "waves", n: "Waves",
    back: `<path d="M112 180 Q96 300 118 380 Q104 420 128 452 L292 452 Q316 420 302 380 Q324 300 308 180 Q308 74 210 68 Q112 74 112 180 Z" fill="{{C}}"/>
      <path d="M130 220 q-10 42 4 80 M290 220 q10 42 -4 80" stroke="{{D}}" stroke-width="4" fill="none" opacity=".6"/>`,
    front: `<path d="${CAP}" fill="{{C}}"/>
      <path d="M152 128 Q196 96 252 118 Q276 130 286 156 Q258 122 210 124 Q172 126 152 128 Z" fill="{{D}}" opacity=".45"/>`,
  },
  {
    id: "topknot", n: "Top Knot",
    back: `<circle cx="210" cy="56" r="26" fill="{{C}}"/>
      <path d="M188 62 Q210 48 232 62" stroke="{{D}}" stroke-width="4" fill="none"/>`,
    front: `<path d="M128 190 Q120 84 210 78 Q300 84 292 190 Q292 208 284 220 Q286 168 262 150 Q235 136 210 138 Q185 136 158 150 Q134 168 136 220 Q128 208 128 190 Z" fill="{{C}}"/>
      <rect x="194" y="74" width="32" height="11" rx="5.5" fill="{{D}}"/>`,
  },
  {
    id: "mohawk", n: "Mohawk",
    back: "",
    front: `<path d="M194 164 Q188 80 202 46 L210 62 L218 44 Q232 80 226 164 Q210 152 194 164 Z" fill="{{C}}"/>
      <path d="M156 148 Q172 122 194 132 M264 148 Q248 122 226 132" stroke="{{D}}" stroke-width="5" fill="none" opacity=".45"/>`,
  },
  {
    id: "hime", n: "Hime Cut",
    back: `<path d="M114 170 Q108 300 118 356 L156 356 Q146 290 148 190 Z" fill="{{C}}"/>
      <path d="M306 170 Q312 300 302 356 L264 356 Q274 290 272 190 Z" fill="{{C}}"/>
      <path d="M118 170 Q104 380 138 440 L282 440 Q316 380 302 170 Q302 74 210 68 Q118 74 118 170 Z" fill="{{C}}"/>`,
    front: `<path d="M124 196 Q112 76 210 70 Q308 76 296 196 L290 168 Q250 152 210 154 Q170 152 130 168 Z" fill="{{C}}"/>
      <path d="M130 168 L130 196 Q136 178 148 170 Z" fill="{{D}}" opacity=".4"/>`,
  },
  {
    id: "sidesweep", n: "Side Swept",
    back: `<path d="M120 170 Q106 360 136 430 L240 430 Q270 360 262 200 Q262 74 210 68 Q118 74 120 170 Z" fill="{{C}}"/>`,
    front: `<path d="M124 196 Q112 76 210 70 Q308 76 296 196 Q296 220 288 234 Q292 168 260 148 Q220 130 176 148 Q140 166 134 234 Q124 220 124 196 Z" fill="{{C}}"/>
      <path d="M150 120 Q210 88 268 128 Q288 142 292 168 Q262 116 206 118 Q168 120 150 120 Z" fill="{{D}}" opacity=".5"/>`,
  },
  {
    id: "highPony", n: "High Pony",
    back: `<path d="M282 150 Q334 192 324 282 Q318 334 294 358 Q312 298 300 238 Q292 190 266 166 Z" fill="{{C}}"/>`,
    front: `<path d="M124 196 Q112 76 210 70 Q308 76 296 196 Q292 158 262 144 Q230 130 210 130 Q190 130 158 144 Q128 158 124 196 Z" fill="{{C}}"/>
      <path d="M212 70 Q252 76 272 102" stroke="{{D}}" stroke-width="4" fill="none" opacity=".5"/>`,
  },
  {
    id: "fluffAfro", n: "Fluffy Afro",
    back: `<circle cx="210" cy="138" r="94" fill="{{C}}"/><circle cx="138" cy="182" r="32" fill="{{C}}"/><circle cx="282" cy="182" r="32" fill="{{C}}"/>`,
    front: `<path d="M132 176 Q140 96 210 92 Q280 96 288 176 Q270 128 210 124 Q150 128 132 176 Z" fill="{{C}}"/>
      <circle cx="170" cy="118" r="10" fill="{{D}}" opacity=".35"/><circle cx="210" cy="104" r="11" fill="{{D}}" opacity=".35"/><circle cx="250" cy="118" r="10" fill="{{D}}" opacity=".35"/>`,
  },
  {
    id: "twinBuns", n: "Twin Buns",
    back: `<circle cx="148" cy="84" r="30" fill="{{C}}"/><circle cx="272" cy="84" r="30" fill="{{C}}"/>
      <path d="M120 170 Q112 300 130 362 L162 362 Q148 280 150 190 Z" fill="{{C}}"/><path d="M300 170 Q308 300 290 362 L258 362 Q272 280 270 190 Z" fill="{{C}}"/>`,
    front: `<path d="M124 196 Q112 76 210 70 Q308 76 296 196 Q288 148 254 136 Q230 128 210 128 Q190 128 166 136 Q132 148 124 196 Z" fill="{{C}}"/>`,
  },
  {
    id: "beachWaves", n: "Beach Waves",
    back: `<path d="M118 170 Q104 380 138 440 L282 440 Q316 380 302 170 Q302 74 210 68 Q118 74 118 170 Z" fill="{{C}}"/>`,
    front: `<path d="M124 196 Q112 76 210 70 Q308 76 296 196 Q290 166 266 150 Q280 190 260 212 Q270 168 242 148 Q252 192 234 208 Q240 164 210 148 Q180 164 186 208 Q168 192 178 148 Q150 168 160 212 Q140 190 154 150 Q130 166 124 196 Z" fill="{{C}}"/>`,
  },
  {
    id: "wolfCut", n: "Wolf Cut",
    back: `<path d="M116 170 Q104 300 126 372 L150 344 L158 386 L182 352 L198 392 L210 356 L222 392 L238 352 L262 386 L270 344 L294 372 Q316 300 304 170 Q304 72 210 66 Q116 72 116 170 Z" fill="{{C}}"/>`,
    front: `<path d="M124 196 Q112 76 210 70 Q308 76 296 196 Q288 150 258 138 Q268 172 246 156 Q252 186 228 160 Q220 132 210 132 Q200 132 192 160 Q168 186 174 156 Q152 172 162 138 Q132 150 124 196 Z" fill="{{C}}"/>\n      <path d="M212 70 Q252 76 272 102" stroke="{{D}}" stroke-width="4" fill="none" opacity=".5"/>`,
  },
  {
    id: "mapleBob", n: "Maple Bob",
    back: `<path d="M118 170 Q110 300 142 352 Q170 380 210 380 Q250 380 278 352 Q310 300 302 170 Q302 74 210 68 Q118 74 118 170 Z" fill="{{C}}"/>`,
    front: `<path d="M124 196 Q112 76 210 70 Q308 76 296 196 Q292 150 258 138 Q230 128 210 128 Q190 128 162 138 Q128 150 124 196 Z" fill="{{C}}"/>\n      <circle cx="150" cy="150" r="5" fill="#e5533d"/><path d="M150 145 v10 M146 148 l8 5 M154 148 l-8 5" stroke="#8a5a44" stroke-width="1.5"/>`,
  },
];

/* ---------- FACE ---------- */
const EYE_STYLES = [
  { n: "Round", fn: (x) => `<circle cx="${x}" cy="186" r="10" fill="#3a2b28"/><circle cx="${x + 3}" cy="182" r="3.5" fill="#fff"/><circle cx="${x - 4}" cy="190" r="1.8" fill="#fff"/>` },
  { n: "Sparkle", fn: (x) => `<circle cx="${x}" cy="186" r="12" fill="#3a2b28"/><circle cx="${x + 4}" cy="181" r="5" fill="#fff"/><circle cx="${x - 5}" cy="191" r="2.4" fill="#fff"/>` },
  { n: "Happy", fn: (x) => `<path d="M${x - 12} 188 Q${x} 172 ${x + 12} 188" stroke="#3a2b28" stroke-width="5" fill="none" stroke-linecap="round"/>` },
  { n: "Sleepy", fn: (x) => `<path d="M${x - 11} 186 Q${x} 194 ${x + 11} 186" stroke="#3a2b28" stroke-width="5" fill="none" stroke-linecap="round"/>` },
  { n: "Wink", fn: null }, // special: left round, right happy
];

const BROW_STYLES = [
  { n: "Soft", fn: `<path d="M160 158 Q176 149 192 158" stroke="#5a4636" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path d="M228 158 Q244 149 260 158" stroke="#5a4636" stroke-width="4.5" fill="none" stroke-linecap="round"/>` },
  { n: "Straight", fn: `<path d="M162 158 L190 156" stroke="#5a4636" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M230 156 L258 158" stroke="#5a4636" stroke-width="4.5" stroke-linecap="round"/>` },
  { n: "Raised", fn: `<path d="M162 156 Q176 146 190 154" stroke="#5a4636" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path d="M230 160 L258 160" stroke="#5a4636" stroke-width="4.5" stroke-linecap="round"/>` },
  { n: "None", fn: "" },
];

const MOUTH_STYLES = [
  { n: "Smile", fn: `<path d="M196 220 Q210 233 224 220" stroke="#a04a4a" stroke-width="4.5" fill="none" stroke-linecap="round"/>` },
  { n: "Open", fn: `<path d="M195 217 A15 13 0 0 0 225 217 Z" fill="#7c3b3b"/><ellipse cx="210" cy="226" rx="8" ry="4.5" fill="#f08a8a"/>` },
  { n: "Cat", fn: `<path d="M197 221 Q203.5 228 210 221 Q216.5 228 223 221" stroke="#a04a4a" stroke-width="4" fill="none" stroke-linecap="round"/>` },
  { n: "Neutral", fn: `<path d="M200 223 L220 223" stroke="#a04a4a" stroke-width="4.5" stroke-linecap="round"/>` },
  { n: "Tongue", fn: `<path d="M195 216 A15 13 0 0 0 225 216 Z" fill="#7c3b3b"/><path d="M204 224 Q210 238 216 224 Z" fill="#f08a8a"/>` },
];

/* ---------- lip colours (mouth stroke tint) ---------- */
const LIP_COLORS = [
  { n: "Natural", c: "#a04a4a" },
  { n: "Rose", c: "#e0455a" },
  { n: "Berry", c: "#9a3b8f" },
  { n: "Coral", c: "#f0705a" },
  { n: "Plum", c: "#7b2cbf" },
];

const BLUSH = `<ellipse cx="157" cy="210" rx="13" ry="8" fill="#ff9db0" opacity="0.55"/>
  <ellipse cx="263" cy="210" rx="13" ry="8" fill="#ff9db0" opacity="0.55"/>`;

/* ---------- TOPS ---------- */
const TOPS = [
  { id: "tee", n: "T-Shirt", fn: (c) => `
    <path d="M164 290 L142 344" stroke="${c}" stroke-width="30" stroke-linecap="round"/>
    <path d="M256 290 L278 344" stroke="${c}" stroke-width="30" stroke-linecap="round"/>
    <path d="M158 282 Q210 264 262 282 L268 404 Q210 418 152 404 Z" fill="${c}"/>
    <path d="M186 276 Q210 292 234 276" stroke="rgba(0,0,0,.15)" stroke-width="6" fill="none"/>` },
  { id: "hoodie", n: "Hoodie", fn: (c) => `
    <path d="M160 296 L130 396" stroke="${c}" stroke-width="30" stroke-linecap="round"/>
    <path d="M260 296 L290 396" stroke="${c}" stroke-width="30" stroke-linecap="round"/>
    <path d="M152 284 Q210 262 268 284 L276 410 Q210 424 144 410 Z" fill="${c}"/>
    <path d="M170 282 Q210 308 250 282 Q246 298 210 302 Q174 298 170 282 Z" fill="rgba(0,0,0,.14)"/>
    <path d="M178 356 L242 356 L236 398 L184 398 Z" fill="rgba(0,0,0,.08)" stroke="rgba(0,0,0,.12)" stroke-width="3"/>
    <path d="M198 298 L196 332 M222 298 L224 332" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="196" cy="335" r="3.5" fill="#fff"/><circle cx="224" cy="335" r="3.5" fill="#fff"/>` },
  { id: "tank", n: "Tank Top", fn: (c) => `
    <path d="M170 288 Q178 266 192 266 L198 284 Q210 292 222 284 L228 266 Q242 266 250 288 L254 402 Q210 414 166 402 Z" fill="${c}"/>` },
  { id: "sweater", n: "Sweater", fn: (c) => `
    <path d="M160 294 L132 398" stroke="${c}" stroke-width="30" stroke-linecap="round"/>
    <path d="M260 294 L288 398" stroke="${c}" stroke-width="30" stroke-linecap="round"/>
    <path d="M154 282 Q210 264 266 282 L272 402 Q210 416 148 402 Z" fill="${c}"/>
    <rect x="150" y="392" width="120" height="14" rx="7" fill="rgba(0,0,0,.12)"/>
    <path d="M184 276 Q210 290 236 276" stroke="rgba(0,0,0,.15)" stroke-width="7" fill="none"/>` },
  { id: "dress", n: "Dress", fn: (c) => `
    <path d="M164 290 L142 338" stroke="${c}" stroke-width="28" stroke-linecap="round"/>
    <path d="M256 290 L278 338" stroke="${c}" stroke-width="28" stroke-linecap="round"/>
    <path d="M162 280 Q210 262 258 280 L266 340 L296 468 Q210 492 124 468 L154 340 Z" fill="${c}"/>
    <path d="M158 334 Q210 350 262 334 L262 350 Q210 366 158 350 Z" fill="rgba(0,0,0,.16)"/>
    <circle cx="210" cy="344" r="5" fill="#ffd166"/>` },
  { id: "jacket", n: "Jacket", fn: (c) => `
    <path d="M162 292 L132 396" stroke="${c}" stroke-width="30" stroke-linecap="round"/>
    <path d="M258 292 L288 396" stroke="${c}" stroke-width="30" stroke-linecap="round"/>
    <path d="M164 282 Q210 266 256 282 L262 404 Q210 416 158 404 Z" fill="#ffffff"/>
    <path d="M160 282 Q186 268 202 272 L198 406 L156 402 Z" fill="${c}"/>
    <path d="M260 282 Q234 268 218 272 L222 406 L264 402 Z" fill="${c}"/>
    <path d="M202 272 L188 300 L200 308 Z" fill="rgba(0,0,0,.15)"/>
    <path d="M218 272 L232 300 L220 308 Z" fill="rgba(0,0,0,.15)"/>
    <circle cx="210" cy="344" r="4.5" fill="rgba(0,0,0,.35)"/>` },
  { id: "windbreaker", n: "Windbreaker", fn: (c) => `
    <path d="M160 296 L132 394" stroke="${c}" stroke-width="30" stroke-linecap="round"/>
    <path d="M260 296 L288 394" stroke="${c}" stroke-width="30" stroke-linecap="round"/>
    <path d="M156 284 Q210 266 264 284 L270 406 Q210 420 150 406 Z" fill="${c}"/>
    <path d="M210 278 v130" stroke="rgba(255,255,255,.75)" stroke-width="5"/>
    <path d="M158 302 h104" stroke="rgba(255,255,255,.75)" stroke-width="6"/>
    <path d="M186 278 Q210 294 234 278" stroke="rgba(0,0,0,.15)" stroke-width="6" fill="none"/>
    <rect x="164" y="352" width="26" height="18" rx="4" fill="rgba(255,255,255,.5)"/>
    <rect x="230" y="352" width="26" height="18" rx="4" fill="rgba(255,255,255,.5)"/>` },
  { id: "jazzTee", n: "Jazz Fest Tee", locked: true, fn: (c) => `
    <path d="M164 290 L142 344" stroke="${c}" stroke-width="30" stroke-linecap="round"/>
    <path d="M256 290 L278 344" stroke="${c}" stroke-width="30" stroke-linecap="round"/>
    <path d="M158 282 Q210 264 262 282 L268 404 Q210 418 152 404 Z" fill="${c}"/>
    <text x="210" y="340" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="26" fill="#fff">♪ ♫</text>
    <text x="210" y="366" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="15" fill="rgba(255,255,255,.9)" letter-spacing="1">JAZZ FEST</text>` },
  { id: "flannel", n: "Flannel", fn: (c) => `
    <path d="M164 290 L142 344" stroke="${c}" stroke-width="30" stroke-linecap="round"/>
    <path d="M256 290 L278 344" stroke="${c}" stroke-width="30" stroke-linecap="round"/>
    <path d="M158 282 Q210 264 262 282 L268 404 Q210 418 152 404 Z" fill="${c}"/>
    <path d="M172 298 v104 M192 290 v114 M228 290 v114 M248 298 v104" stroke="rgba(255,255,255,.32)" stroke-width="7"/>
    <path d="M156 318 h108 M153 350 h114 M155 382 h110" stroke="rgba(0,0,0,.16)" stroke-width="7"/>
    <path d="M210 286 v118" stroke="rgba(0,0,0,.22)" stroke-width="4"/>
    <path d="M186 276 Q210 292 234 276" stroke="rgba(0,0,0,.18)" stroke-width="6" fill="none"/>` },
  { id: "mapleSweat", n: "Maple Sweatshirt", fn: (c) => `
    <path d="M160 294 L132 398" stroke="${c}" stroke-width="30" stroke-linecap="round"/>
    <path d="M260 294 L288 398" stroke="${c}" stroke-width="30" stroke-linecap="round"/>
    <path d="M154 282 Q210 264 266 282 L272 402 Q210 416 148 402 Z" fill="${c}"/>
    <rect x="150" y="392" width="120" height="14" rx="7" fill="rgba(0,0,0,.12)"/>
    <path d="M184 276 Q210 290 236 276" stroke="rgba(0,0,0,.15)" stroke-width="7" fill="none"/>
    <text x="210" y="356" text-anchor="middle" font-size="36">🍁</text>` },
  { id: "uglySweater", n: "Ugly Sweater", fn: (c) => `
    <path d="M160 294 L132 398" stroke="${c}" stroke-width="30" stroke-linecap="round"/>
    <path d="M260 294 L288 398" stroke="${c}" stroke-width="30" stroke-linecap="round"/>
    <path d="M154 282 Q210 264 266 282 L272 402 Q210 416 148 402 Z" fill="${c}"/>
    <path d="M150 316 h120 M149 348 h122 M148 380 h124" stroke="rgba(255,255,255,.35)" stroke-width="5"/>
    <rect x="150" y="392" width="120" height="14" rx="7" fill="rgba(0,0,0,.12)"/>
    <path d="M184 276 Q210 290 236 276" stroke="rgba(0,0,0,.15)" stroke-width="7" fill="none"/>
    <text x="210" y="344" text-anchor="middle" font-size="30">🦌</text>
    <text x="172" y="378" text-anchor="middle" font-size="16">❄️</text>
    <text x="248" y="378" text-anchor="middle" font-size="16">❄️</text>` },
];

/* ---------- BOTTOMS ---------- */
const BOTTOMS = [
  { id: "none", n: "No Pants", fn: () => "" },
  { id: "jeans", n: "Jeans", fn: (c) => `
    <path d="M186 412 L182 548" stroke="${c}" stroke-width="36" stroke-linecap="round"/>
    <path d="M234 412 L238 548" stroke="${c}" stroke-width="36" stroke-linecap="round"/>
    <path d="M152 394 Q210 412 268 394 L268 442 Q210 458 152 442 Z" fill="${c}"/>
    <path d="M156 404 Q210 420 264 404" stroke="rgba(0,0,0,.18)" stroke-width="4" fill="none"/>` },
  { id: "shorts", n: "Shorts", fn: (c) => `
    <path d="M186 412 L184 470" stroke="${c}" stroke-width="36" stroke-linecap="round"/>
    <path d="M234 412 L236 470" stroke="${c}" stroke-width="36" stroke-linecap="round"/>
    <path d="M152 394 Q210 412 268 394 L268 448 Q210 464 152 448 Z" fill="${c}"/>` },
  { id: "skirt", n: "Skirt", fn: (c) => `
    <path d="M154 396 Q210 412 266 396 L296 498 Q210 522 124 498 Z" fill="${c}"/>
    <path d="M156 404 Q210 420 264 404" stroke="rgba(0,0,0,.18)" stroke-width="4" fill="none"/>` },
  { id: "leggings", n: "Leggings", fn: (c) => `
    <path d="M186 412 L182 550" stroke="${c}" stroke-width="30" stroke-linecap="round"/>
    <path d="M234 412 L238 550" stroke="${c}" stroke-width="30" stroke-linecap="round"/>
    <path d="M154 394 Q210 410 266 394 L266 434 Q210 448 154 434 Z" fill="${c}"/>` },
  { id: "joggers", n: "Joggers", fn: (c) => `
    <path d="M186 412 L181 536" stroke="${c}" stroke-width="34" stroke-linecap="round"/>
    <path d="M234 412 L239 536" stroke="${c}" stroke-width="34" stroke-linecap="round"/>
    <path d="M171 424 L167 530 M249 424 L253 530" stroke="rgba(255,255,255,.5)" stroke-width="5" stroke-linecap="round"/>
    <rect x="163" y="532" width="37" height="14" rx="7" fill="rgba(0,0,0,.2)"/>
    <rect x="220" y="532" width="37" height="14" rx="7" fill="rgba(0,0,0,.2)"/>
    <path d="M152 394 Q210 412 268 394 L268 442 Q210 458 152 442 Z" fill="${c}"/>
    <path d="M198 412 q12 10 24 0" stroke="rgba(255,255,255,.7)" stroke-width="4" fill="none"/>` },
];

/* ---------- SHOES ---------- */
const SHOE_L = {
  sneakers: `<path d="M160 542 Q160 534 172 534 L194 534 Q204 534 204 546 L204 564 Q204 576 190 576 L168 576 Q158 576 158 564 Z" fill="{{S}}"/>
    <rect x="156" y="566" width="50" height="12" rx="6" fill="#fff" stroke="rgba(0,0,0,.12)" stroke-width="2"/>
    <path d="M164 546 L196 546" stroke="rgba(255,255,255,.7)" stroke-width="4" stroke-linecap="round"/>`,
  boots: `<path d="M164 498 L200 498 L202 562 Q202 576 188 576 L168 576 Q158 576 158 562 Z" fill="{{S}}"/>
    <rect x="158" y="492" width="46" height="14" rx="7" fill="rgba(255,255,255,.35)"/>`,
  sandals: `<rect x="156" y="564" width="50" height="11" rx="5.5" fill="{{S}}"/>
    <path d="M162 564 Q182 546 202 564" stroke="{{S}}" stroke-width="5" fill="none"/>`,
  flats: `<path d="M160 556 Q160 546 174 546 L192 546 Q204 546 204 558 L204 564 Q204 574 192 574 L170 574 Q160 574 160 564 Z" fill="{{S}}"/>
    <circle cx="182" cy="552" r="4" fill="rgba(255,255,255,.6)"/>`,
  hightops: `<path d="M162 500 L200 500 L202 562 Q202 576 188 576 L168 576 Q158 576 158 562 Z" fill="{{S}}"/>
    <rect x="156" y="566" width="50" height="12" rx="6" fill="#fff" stroke="rgba(0,0,0,.12)" stroke-width="2"/>
    <path d="M164 514 L198 514 M164 528 L198 528" stroke="rgba(255,255,255,.65)" stroke-width="4" stroke-linecap="round"/>
    <circle cx="180" cy="544" r="5" fill="rgba(255,255,255,.5)"/>`,
  bare: "",
};

const SHOES = [
  { id: "sneakers", n: "Sneakers" },
  { id: "boots", n: "Boots" },
  { id: "sandals", n: "Sandals" },
  { id: "flats", n: "Flats" },
  { id: "hightops", n: "High Tops" },
  { id: "bare", n: "Barefoot" },
];

/* ---------- EXTRAS ---------- */
const EXTRAS = [
  { id: "none", n: "None", fn: () => "" },
  { id: "roundGlasses", n: "Round Glasses", fn: () => `
    <circle cx="176" cy="186" r="21" fill="rgba(255,255,255,.14)" stroke="#4a3f35" stroke-width="5"/>
    <circle cx="244" cy="186" r="21" fill="rgba(255,255,255,.14)" stroke="#4a3f35" stroke-width="5"/>
    <path d="M197 184 Q210 176 223 184" stroke="#4a3f35" stroke-width="5" fill="none"/>
    <path d="M155 184 L134 178 M265 184 L286 178" stroke="#4a3f35" stroke-width="5" stroke-linecap="round"/>` },
  { id: "squareGlasses", n: "Square Glasses", fn: () => `
    <rect x="154" y="166" width="44" height="40" rx="9" fill="rgba(255,255,255,.14)" stroke="#4a3f35" stroke-width="5"/>
    <rect x="222" y="166" width="44" height="40" rx="9" fill="rgba(255,255,255,.14)" stroke="#4a3f35" stroke-width="5"/>
    <path d="M198 182 Q210 176 222 182" stroke="#4a3f35" stroke-width="5" fill="none"/>` },
  { id: "shades", n: "Sunglasses", fn: () => `
    <rect x="152" y="168" width="48" height="36" rx="10" fill="#2c2c34"/>
    <rect x="220" y="168" width="48" height="36" rx="10" fill="#2c2c34"/>
    <path d="M200 178 Q210 172 220 178" stroke="#2c2c34" stroke-width="6" fill="none"/>
    <path d="M160 176 L176 176" stroke="rgba(255,255,255,.4)" stroke-width="4" stroke-linecap="round"/>` },
  { id: "cap", n: "Cap", fn: () => `
    <path d="M128 152 Q130 64 210 60 Q290 64 292 152 Q210 126 128 152 Z" fill="#e5533d"/>
    <path d="M118 150 Q210 124 302 150 Q302 168 210 158 Q118 168 118 150 Z" fill="#c73e2b"/>
    <circle cx="210" cy="62" r="7" fill="#c73e2b"/>` },
  { id: "beanie", n: "Beanie", fn: () => `
    <path d="M130 158 Q132 68 210 64 Q288 68 290 158 Z" fill="#4cc9f0"/>
    <rect x="124" y="146" width="172" height="24" rx="12" fill="#38a8cc"/>
    <circle cx="210" cy="58" r="16" fill="#fff"/>` },
  { id: "bow", n: "Hair Bow", fn: () => `
    <g transform="translate(148 106) rotate(-15)">
      <path d="M0 0 L-26 -14 L-26 14 Z" fill="#ff6b9d"/>
      <path d="M0 0 L26 -14 L26 14 Z" fill="#ff6b9d"/>
      <circle cx="0" cy="0" r="7" fill="#e14b82"/>
    </g>` },
  { id: "headphones", n: "Headphones", fn: () => `
    <path d="M126 172 Q126 58 210 58 Q294 58 294 172" stroke="#3b3b46" stroke-width="12" fill="none"/>
    <rect x="112" y="158" width="28" height="46" rx="12" fill="#3b3b46"/>
    <rect x="280" y="158" width="28" height="46" rx="12" fill="#3b3b46"/>
    <rect x="118" y="166" width="8" height="30" rx="4" fill="#ef476f"/>
    <rect x="294" y="166" width="8" height="30" rx="4" fill="#ef476f"/>` },
  { id: "necklace", n: "Necklace", fn: () => `
    <path d="M186 266 Q210 290 234 266" stroke="#f2c14e" stroke-width="4" fill="none"/>
    <circle cx="210" cy="284" r="6.5" fill="#f2c14e"/>` },
  { id: "earrings", n: "Earrings", fn: () => `
    <circle cx="131" cy="206" r="5.5" fill="#f2c14e"/>
    <circle cx="289" cy="206" r="5.5" fill="#f2c14e"/>` },
  { id: "tiara", n: "Tiara", fn: () => `
    <path d="M168 98 L181 68 L196 90 L210 60 L224 90 L239 68 L252 98 Q210 84 168 98 Z" fill="#f2c14e"/>
    <circle cx="210" cy="86" r="5" fill="#ef476f"/>
    <circle cx="184" cy="92" r="3.5" fill="#4cc9f0"/>
    <circle cx="236" cy="92" r="3.5" fill="#4cc9f0"/>` },
  { id: "beret", n: "Beret", fn: () => `
    <g transform="rotate(-8 210 100)">
      <path d="M138 122 Q142 60 210 56 Q278 60 282 122 Q210 100 138 122 Z" fill="#c0453a"/>
      <path d="M138 122 Q210 100 282 122 Q210 112 138 122 Z" fill="#9c352c"/>
      <circle cx="214" cy="54" r="8" fill="#9c352c"/>
    </g>` },
  { id: "flowerCrown", n: "Flower Crown", fn: () => `
    <path d="M140 128 Q210 100 280 128" stroke="#588157" stroke-width="5" fill="none"/>
    <g>
      <circle cx="152" cy="122" r="8" fill="#ef476f"/><circle cx="152" cy="122" r="3" fill="#ffd166"/>
      <circle cx="182" cy="112" r="8" fill="#f584b0"/><circle cx="182" cy="112" r="3" fill="#fff"/>
      <circle cx="212" cy="108" r="8" fill="#9a68e0"/><circle cx="212" cy="108" r="3" fill="#ffd166"/>
      <circle cx="242" cy="112" r="8" fill="#4cc9f0"/><circle cx="242" cy="112" r="3" fill="#fff"/>
      <circle cx="270" cy="122" r="8" fill="#ffd166"/><circle cx="270" cy="122" r="3" fill="#ef476f"/>
    </g>` },
  { id: "starSticker", n: "Star Cheek", view: "120 110 180 150", fn: () => `
    <path d="M150 224 l4 9 9 1 -7 7 2 10 -8 -5 -8 5 2 -10 -7 -7 9 -1 Z" fill="#ffd166"/>
    <path d="M270 224 l4 9 9 1 -7 7 2 10 -8 -5 -8 5 2 -10 -7 -7 9 -1 Z" fill="#ef476f"/>` },
  { id: "coolShades", n: "Cool Shades", view: "120 110 180 150", fn: () => `
    <rect x="150" y="168" width="52" height="36" rx="10" fill="#2b2d42"/>
    <rect x="218" y="168" width="52" height="36" rx="10" fill="#2b2d42"/>
    <path d="M202 178 Q210 172 218 178" stroke="#2b2d42" stroke-width="6" fill="none"/>
    <path d="M150 178 L132 172 M270 178 L288 172" stroke="#2b2d42" stroke-width="6" stroke-linecap="round"/>
    <path d="M158 176 l14 0 M226 176 l14 0" stroke="#fff" stroke-width="3" opacity=".5"/>` },
  { id: "cowboyHat", n: "Cowboy Hat", fn: () => `
    <path d="M118 132 Q210 94 302 132 Q296 114 274 110 Q282 58 210 52 Q138 58 146 110 Q124 114 118 132 Z" fill="#b07f4f"/>
    <path d="M146 110 Q210 90 274 110" stroke="#8a5a44" stroke-width="6" fill="none"/>
    <path d="M118 132 Q210 100 302 132" stroke="#8a5a44" stroke-width="5" fill="none"/>` },
  { id: "fairyWings", n: "Fairy Wings", view: "60 130 300 320", fn: () => `
    <path d="M170 300 Q108 258 116 332 Q122 384 176 382 Z" fill="#a9def9" opacity=".75" stroke="#7fc8e8" stroke-width="3"/>
    <path d="M250 300 Q312 258 304 332 Q298 384 244 382 Z" fill="#a9def9" opacity=".75" stroke="#7fc8e8" stroke-width="3"/>
    <circle cx="144" cy="332" r="5" fill="#fff" opacity=".8"/><circle cx="276" cy="332" r="5" fill="#fff" opacity=".8"/>` },
  { id: "djCans", n: "DJ Cans", fn: () => `
    <path d="M132 176 Q132 84 210 84 Q288 84 288 176" stroke="#e5533d" stroke-width="10" fill="none"/>
    <rect x="118" y="164" width="26" height="44" rx="10" fill="#e5533d"/>
    <rect x="276" y="164" width="26" height="44" rx="10" fill="#e5533d"/>
    <rect x="124" y="172" width="14" height="28" rx="6" fill="#2b2d42"/>
    <rect x="282" y="172" width="14" height="28" rx="6" fill="#2b2d42"/>` },
  { id: "backpack", n: "Backpack", fn: () => `
    <path d="M186 288 Q180 340 186 396" stroke="#4361ee" stroke-width="10" fill="none"/>
    <path d="M234 288 Q240 340 234 396" stroke="#4361ee" stroke-width="10" fill="none"/>
    <rect x="176" y="330" width="68" height="12" rx="6" fill="#2b3a67"/>
    <path d="M290 318 Q318 328 314 380 Q310 414 286 410 Q296 364 286 328 Z" fill="#4361ee"/>
    <rect x="292" y="352" width="18" height="24" rx="6" fill="#2b3a67"/>` },
  { id: "bucketHat", n: "Bucket Hat", fn: () => `
    <path d="M148 122 Q150 58 210 56 Q270 58 272 122 Z" fill="#588157"/>
    <path d="M118 122 Q210 96 302 122 Q308 146 210 142 Q112 146 118 122 Z" fill="#4a6b48"/>
    <path d="M152 108 Q210 92 268 108" stroke="rgba(255,255,255,.3)" stroke-width="5" fill="none"/>` },
  /* --- Uptown Waterloo unlockables --- */
  { id: "uptownCap", n: "Uptown Cap", locked: true, fn: () => `
    <path d="M128 152 Q130 64 210 60 Q290 64 292 152 Q210 126 128 152 Z" fill="#2b3a67"/>
    <path d="M118 150 Q210 124 302 150 Q302 168 210 158 Q118 168 118 150 Z" fill="#e5533d"/>
    <text x="210" y="118" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="24" fill="#ffffff" letter-spacing="2">UPTOWN</text>
    <circle cx="210" cy="62" r="7" fill="#e5533d"/>` },
  { id: "tote", n: "Market Tote", locked: true, view: "230 330 120 150", fn: () => `
    <path d="M274 402 Q287 368 300 402" stroke="#b98a5a" stroke-width="5" fill="none"/>
    <path d="M266 400 L308 400 L303 454 L271 454 Z" fill="#f3e3c3" stroke="#d9c49a" stroke-width="3"/>
    <circle cx="287" cy="418" r="7" fill="#5fae54"/>
    <rect x="285.5" y="424" width="3" height="7" fill="#8d5b4c"/>
    <text x="287" y="446" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="10" fill="#7a5c3e">MARKET</text>` },
  { id: "scarf", n: "Maple Scarf", locked: true, view: "140 210 160 170", fn: () => `
    <path d="M180 250 Q210 272 240 250 L244 276 Q210 298 176 276 Z" fill="#d64545"/>
    <path d="M196 282 L188 344 L208 338 L210 286 Z" fill="#d64545"/>
    <path d="M190 330 L206 326" stroke="#f3e3c3" stroke-width="4"/>
    <path d="M190 344 L188 356 M196 342 L195 354 M202 340 L202 352" stroke="#d64545" stroke-width="3" stroke-linecap="round"/>` },
  { id: "floralScarf", n: "Floral Scarf", locked: true, view: "140 210 160 170", fn: () => `
    <path d="M180 250 Q210 272 240 250 L244 276 Q210 298 176 276 Z" fill="#d9cde8"/>
    <path d="M196 282 L188 344 L208 338 L210 286 Z" fill="#d9cde8"/>
    <path d="M184 258 q6 -9 12 0 q-6 9 -12 0 Z" fill="#5a4a7a"/>
    <path d="M212 266 q6 -9 12 0 q-6 9 -12 0 Z" fill="#5a4a7a"/>
    <path d="M195 298 q5 -8 10 0 q-5 8 -10 0 Z" fill="#5a4a7a"/>
    <path d="M199 286 l4 -6 4 6 -4 6 Z" fill="#7a689a"/>
    <path d="M196 316 l3 -5 3 5 -3 5 Z" fill="#7a689a"/>
    <path d="M190 330 L206 326" stroke="#b9a8d4" stroke-width="4"/>
    <path d="M190 344 L188 356 M196 342 L195 354 M202 340 L202 352" stroke="#d9cde8" stroke-width="3" stroke-linecap="round"/>
    <circle cx="131" cy="201" r="4" fill="#d6456b"/>
    <circle cx="289" cy="201" r="4" fill="#d6456b"/>` },
  /* round 48: two new Uptown originals — the camera that goes on the photo walk, and a beret for art class */
  { id: "uptownCamera", n: "Uptown Camera", locked: true, view: "140 230 140 160", fn: () => `
    <path d="M182 264 L200 316 M238 264 L220 316" stroke="#5a4632" stroke-width="7" fill="none" stroke-linecap="round"/>
    <rect x="182" y="314" width="56" height="40" rx="8" fill="#3a3f4a"/>
    <rect x="196" y="306" width="28" height="12" rx="4" fill="#2b2f38"/>
    <rect x="188" y="308" width="8" height="6" rx="2" fill="#e5533d"/>
    <circle cx="210" cy="334" r="13" fill="#1d2027"/>
    <circle cx="210" cy="334" r="7" fill="#4a5a7a"/>
    <circle cx="206" cy="330" r="2.5" fill="#fff" opacity=".8"/>
    <circle cx="230" cy="322" r="3" fill="#ffd166"/>` },
  { id: "artistBeret", n: "Artist's Beret", locked: true, fn: () => `
    <ellipse cx="204" cy="104" rx="88" ry="40" fill="#7a4a8a" transform="rotate(-6 204 104)"/>
    <path d="M136 132 Q210 108 284 130 L284 146 Q210 124 136 148 Z" fill="#5a3a6a"/>
    <circle cx="212" cy="66" r="7" fill="#5a3a6a"/>
    <path d="M258 92 L290 62" stroke="#b98a5a" stroke-width="6" stroke-linecap="round"/>
    <path d="M290 62 l10 -10" stroke="#e5533d" stroke-width="8" stroke-linecap="round"/>` },
  { id: "ionBeanie", n: "ION Beanie", fn: () => `
    <path d="M136 136 Q210 70 284 136 L284 152 L136 152 Z" fill="#4361ee"/>
    <rect x="132" y="146" width="156" height="16" rx="8" fill="#2b3a67"/>
    <circle cx="210" cy="84" r="9" fill="#ffd166"/>
    <path d="M150 128 h120" stroke="rgba(255,255,255,.35)" stroke-width="4"/>` },
  { id: "festBadge", n: "Fest Badge", fn: () => `
    <rect x="230" y="292" width="16" height="6" rx="2" fill="#7b2cbf"/>
    <circle cx="238" cy="308" r="9" fill="#ffd166" stroke="#e8a13c" stroke-width="2"/>
    <path d="M234 308 l3 3 5 -6" stroke="#7a5c48" stroke-width="2" fill="none"/>` },
  { id: "starStickers", n: "Star Stickers", fn: () => `
    <path d="M158 214 l3 7 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1 Z" fill="#ffd166"/>
    <path d="M262 214 l3 7 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1 Z" fill="#ef476f"/>` },
  { id: "santaHat", n: "Santa Hat", fn: () => `
    <path d="M138 128 Q210 60 292 122 Q300 96 282 84 Q296 44 246 40 Q268 20 240 16 Q196 14 176 52 Q160 84 138 128 Z" fill="#d64545" transform="translate(0 46)"/>
    <path d="M132 158 Q210 130 296 152 Q298 168 292 172 Q210 150 138 176 Q132 168 132 158 Z" fill="#fff"/>
    <circle cx="288" cy="92" r="14" fill="#fff"/>` },
  { id: "earmuffs", n: "Fleece Earmuffs", fn: () => `
    <path d="M128 168 Q128 78 210 78 Q292 78 292 168" stroke="#06d6a0" stroke-width="9" fill="none"/>
    <rect x="112" y="156" width="30" height="48" rx="14" fill="#06d6a0"/>
    <rect x="278" y="156" width="30" height="48" rx="14" fill="#06d6a0"/>
    <rect x="118" y="164" width="18" height="32" rx="9" fill="#05b083"/>
    <rect x="284" y="164" width="18" height="32" rx="9" fill="#05b083"/>` },
  /* round 192: a shop-only hat for the New Year's Eve window — non-collection, so the collar trophy is untouched */
  { id: "nyeHat", n: "New Year's Eve Hat", locked: true, fn: () => `
    <path d="M172 138 L210 44 L248 138 Q210 122 172 138 Z" fill="#2b3a67"/>
    <path d="M192 88 L228 88 L234 104 L186 104 Z" fill="#ffd166"/>
    <path d="M182 112 L238 112 L242 124 L178 124 Z" fill="#ffd166"/>
    <circle cx="210" cy="42" r="10" fill="#ffd166"/>
    <path d="M168 132 Q210 116 252 132 Q254 144 210 140 Q166 144 168 132 Z" fill="#e5533d"/>` },
  /* round 240: a Winterloo beanie for the January 1–23 window — non-collection, so the collar trophy is untouched */
  { id: "wlooBeanie", n: "Winterloo Beanie", locked: true, fn: () => `
    <path d="M172 128 Q172 56 210 56 Q248 56 248 128 Z" fill="#3a86ff"/>
    <path d="M190 62 L190 126" stroke="#5ca8ff" stroke-width="6" stroke-linecap="round"/>
    <path d="M210 58 L210 126" stroke="#5ca8ff" stroke-width="6" stroke-linecap="round"/>
    <path d="M230 62 L230 126" stroke="#5ca8ff" stroke-width="6" stroke-linecap="round"/>
    <circle cx="210" cy="50" r="12" fill="#ffffff"/>
    <rect x="166" y="120" width="88" height="20" rx="10" fill="#ffffff"/>` },
  /* round 250: Winterloo earmuffs for the January 1–23 window — non-collection, so the collar trophy is untouched */
  { id: "wlooMuffs", n: "Winterloo Earmuffs", locked: true, fn: () => `
    <path d="M166 118 Q166 42 210 42 Q254 42 254 118" stroke="#06d6a0" stroke-width="10" fill="none" stroke-linecap="round"/>
    <rect x="150" y="102" width="36" height="54" rx="17" fill="#06d6a0"/>
    <rect x="234" y="102" width="36" height="54" rx="17" fill="#06d6a0"/>
    <rect x="157" y="110" width="22" height="38" rx="11" fill="#ffffff" opacity=".85"/>
    <rect x="241" y="110" width="22" height="38" rx="11" fill="#ffffff" opacity=".85"/>
    <circle cx="210" cy="46" r="7" fill="#ffffff"/>` },
];

/* ---------- SCENES ---------- */
const SCENES = [
  { id: "room", n: "Cozy Room", fn: () => `
    <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffeaf3"/><stop offset="1" stop-color="#ffd3e4"/>
    </linearGradient></defs>
    <rect width="420" height="640" fill="url(#sg)"/>
    <rect y="470" width="420" height="170" fill="#e6b98c"/>
    <rect y="462" width="420" height="10" fill="#d9a877"/>
    <rect x="36" y="70" width="120" height="150" rx="10" fill="#bfe6ff" stroke="#fff" stroke-width="8"/>
    <line x1="96" y1="74" x2="96" y2="216" stroke="#fff" stroke-width="6"/>
    <line x1="40" y1="145" x2="152" y2="145" stroke="#fff" stroke-width="6"/>
    <rect x="300" y="90" width="72" height="88" rx="8" fill="#fff" stroke="#f2a6c3" stroke-width="6"/>
    <path d="M336 118 q-11 -13 -19 0 q-6 11 19 27 q25 -16 19 -27 q-8 -13 -19 0 z" fill="#f27ea0"/>
    <ellipse cx="210" cy="568" rx="162" ry="40" fill="#f9c6d9"/>
    <ellipse cx="210" cy="568" rx="120" ry="27" fill="#fbdce8"/>` },
  { id: "park", n: "Park", fn: () => `
    <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#a5dcff"/><stop offset="1" stop-color="#e9f8ff"/>
    </linearGradient></defs>
    <rect width="420" height="640" fill="url(#sg)"/>
    <circle cx="352" cy="82" r="36" fill="#ffd166"/>
    <g fill="#fff" opacity=".9">
      <ellipse cx="84" cy="92" rx="38" ry="16"/><ellipse cx="112" cy="80" rx="26" ry="12"/>
      <ellipse cx="252" cy="58" rx="32" ry="13"/>
    </g>
    <path d="M0 470 Q105 440 210 466 Q315 492 420 456 L420 640 L0 640 Z" fill="#8fd07c"/>
    <path d="M0 562 Q210 532 420 566 L420 640 L0 640 Z" fill="#79c06a"/>
    <rect x="52" y="360" width="18" height="112" rx="8" fill="#8d5b4c"/>
    <circle cx="60" cy="330" r="48" fill="#5fae54"/><circle cx="28" cy="362" r="32" fill="#5fae54"/><circle cx="94" cy="362" r="32" fill="#5fae54"/>
    <circle cx="340" cy="520" r="6" fill="#ffd166"/><circle cx="368" cy="548" r="6" fill="#f4978e"/><circle cx="60" cy="540" r="6" fill="#fff"/>` },
  { id: "beach", n: "Beach", fn: () => `
    <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9fe2ff"/><stop offset="1" stop-color="#e6f9ff"/>
    </linearGradient></defs>
    <rect width="420" height="640" fill="url(#sg)"/>
    <circle cx="80" cy="80" r="34" fill="#ffd166"/>
    <rect y="396" width="420" height="86" fill="#5fc4e8"/>
    <path d="M0 400 Q40 392 80 400 Q120 408 160 400 Q200 392 240 400 Q280 408 320 400 Q360 392 400 400" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/>
    <path d="M0 474 Q210 452 420 474 L420 640 L0 640 Z" fill="#f6e2ae"/>
    <path d="M60 474 Q72 384 58 322" stroke="#8d5b4c" stroke-width="14" fill="none"/>
    <g stroke="#4ca653" stroke-width="10" fill="none" stroke-linecap="round">
      <path d="M58 322 Q20 302 4 322"/><path d="M58 322 Q98 298 118 320"/>
      <path d="M58 322 Q40 280 18 272"/><path d="M58 322 Q80 280 100 274"/>
    </g>
    <path d="M330 528 L336 542 L351 543 L340 553 L343 568 L330 560 L317 568 L320 553 L309 543 L324 542 Z" fill="#ff9f68"/>` },
  { id: "city", n: "City Streets", fn: () => {
      let windows = "";
      const cols = [[30, 250, 60], [120, 200, 80], [230, 260, 70], [330, 220, 64]];
      for (const [x, y, w] of cols) {
        for (let wy = y + 22; wy < 520; wy += 44) {
          for (let wx = x + 12; wx < x + w - 14; wx += 30) {
            windows += `<rect x="${wx}" y="${wy}" width="14" height="18" rx="2" fill="#ffe9a0" opacity="${(wx * wy) % 3 ? 0.9 : 0.35}"/>`;
          }
        }
      }
      return `
      <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffc48a"/><stop offset="1" stop-color="#ff9db0"/>
      </linearGradient></defs>
      <rect width="420" height="640" fill="url(#sg)"/>
      <rect x="20" y="250" width="70" height="330" fill="#5a5e7a"/>
      <rect x="110" y="200" width="90" height="380" fill="#6b6f8f"/>
      <rect x="220" y="260" width="80" height="320" fill="#565a75"/>
      <rect x="320" y="220" width="80" height="360" fill="#666a88"/>
      ${windows}
      <rect y="560" width="420" height="80" fill="#4a4a58"/>
      <path d="M0 598 L420 598" stroke="#ffe9a0" stroke-width="6" stroke-dasharray="26 20"/>`;
    } },
  { id: "studio", n: "Dream Studio", fn: () => `
    <defs><radialGradient id="sg" cx=".5" cy=".42" r=".75">
      <stop offset="0" stop-color="#fff6fb"/><stop offset="1" stop-color="#d9c8f5"/>
    </radialGradient></defs>
    <rect width="420" height="640" fill="url(#sg)"/>
    <g fill="#fff" opacity=".65">
      <circle cx="60" cy="100" r="5"/><circle cx="360" cy="140" r="6"/><circle cx="90" cy="300" r="4"/>
      <circle cx="340" cy="330" r="5"/><circle cx="50" cy="480" r="6"/><circle cx="370" cy="500" r="4"/>
    </g>
    <g stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round">
      <path d="M320 70 l0 18 M311 79 l18 0"/>
      <path d="M80 200 l0 14 M73 207 l14 0"/>
      <path d="M350 420 l0 14 M343 427 l14 0"/>
    </g>
    <ellipse cx="210" cy="592" rx="130" ry="20" fill="rgba(120,90,180,.14)"/>` },
];

const GROUND_SHADOW = `<ellipse cx="210" cy="592" rx="92" ry="14" fill="rgba(0,0,0,.13)"/>`;

/* ---------- Uptown Waterloo shop ---------- */
const UPTOWN_SHOP = [
  { id: "uptownCap", price: 15, collection: true },
  { id: "tote",      price: 12, collection: true },
  { id: "scarf",     price: 10, collection: true },
  { id: "floralScarf", price: 10, collection: true },
  { id: "jazzTee",   price: 8 },
  { id: "uptownCamera", price: 14 },
  { id: "artistBeret",  price: 11 },
  { id: "dogBandana", price: 6 },
  { id: "dogHat",      price: 5 },
  { id: "dogSweater",  price: 7 },
  { id: "dogBoots",    price: 4 },
  { id: "nyeHat",      price: 9 }, /* round 192: New Year's Eve hat — back every Dec 27–31 */
  { id: "wlooBeanie",  price: 9 }, /* round 240: Winterloo beanie — back every Jan 1–23 */
  { id: "wlooMuffs",   price: 9 }, /* round 250: Winterloo earmuffs — back every Jan 1–23 */
];
const COLLECTION_IDS = UPTOWN_SHOP.filter((i) => i.collection).map((i) => i.id);