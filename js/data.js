/* =========================================================
   Avatar Uptown Waterloo Mini Studio — art & data
   Character options, colours and SVG accessories.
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

/* Indices and ids are also used by saved outfits and townspeople. */
const HAIR_STYLES = [
  { id: "bald", n: "Buzz" },
  { id: "bob", n: "Bob" },
  { id: "long", n: "Long" },
  { id: "pony", n: "Ponytail" },
  { id: "buns", n: "Space Buns" },
  { id: "twin", n: "Twin Tails" },
  { id: "spiky", n: "Spiky" },
  { id: "pixie", n: "Pixie" },
  { id: "curly", n: "Curly" },
  { id: "braids", n: "Braids" },
  { id: "afro", n: "Afro" },
  { id: "waves", n: "Waves" },
  { id: "topknot", n: "Top Knot" },
  { id: "mohawk", n: "Mohawk" },
  { id: "hime", n: "Hime Cut" },
  { id: "sidesweep", n: "Side Swept" },
  { id: "highPony", n: "High Pony" },
  { id: "fluffAfro", n: "Fluffy Afro" },
  { id: "twinBuns", n: "Twin Buns" },
  { id: "beachWaves", n: "Beach Waves" },
  { id: "wolfCut", n: "Wolf Cut" },
  { id: "mapleBob", n: "Maple Bob" },
];

const EYE_STYLES = ["Round", "Sparkle", "Happy", "Sleepy", "Wink"];
const BROW_STYLES = ["Soft", "Straight", "Raised", "None"];
const MOUTH_STYLES = ["Smile", "Open", "Cat", "Neutral", "Tongue"];

const LIP_COLORS = [
  { n: "Natural", c: "#a04a4a" },
  { n: "Rose", c: "#e0455a" },
  { n: "Berry", c: "#9a3b8f" },
  { n: "Coral", c: "#f0705a" },
  { n: "Plum", c: "#7b2cbf" },
];

const TOPS = [
  { id: "tee", n: "T-Shirt" },
  { id: "hoodie", n: "Hoodie" },
  { id: "tank", n: "Tank Top" },
  { id: "sweater", n: "Sweater" },
  { id: "dress", n: "Dress" },
  { id: "jacket", n: "Jacket" },
  { id: "windbreaker", n: "Windbreaker" },
  { id: "jazzTee", n: "Jazz Fest Tee", locked: true },
  { id: "flannel", n: "Flannel" },
  { id: "mapleSweat", n: "Maple Sweatshirt" },
  { id: "uglySweater", n: "Ugly Sweater" },
].map(t => ({ ...t, fn: color => garmentPreview(t.id, color, "top") }));

const BOTTOMS = [
  { id: "none", n: "No Pants" },
  { id: "jeans", n: "Jeans" },
  { id: "shorts", n: "Shorts" },
  { id: "skirt", n: "Skirt" },
  { id: "leggings", n: "Leggings" },
  { id: "joggers", n: "Joggers" },
];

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
  { id: "room", n: "Cozy Room" },
  { id: "park", n: "Park" },
  { id: "beach", n: "Beach" },
  { id: "city", n: "City Streets" },
  { id: "studio", n: "Dream Studio" },
].map(scene => ({ ...scene, fn: () => illustrated() ? PlayArt.scene(scene.id) : `<image width="420" height="640" preserveAspectRatio="xMidYMid slice" href="${AVATAR_ART[scene.id]}"/>` }));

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