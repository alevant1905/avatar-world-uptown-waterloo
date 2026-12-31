/* The head and garments use the same 420 x 640 coordinates in the studio,
   the figure cache, and exported SVGs. Each drawing owns its paint servers. */
let avatarSerial = 0;
function avatarPrefix() { return "av" + (++avatarSerial) + "-"; }

function studioShadow() {
  if (illustrated()) return '<ellipse cx="210" cy="585" rx="100" ry="14" fill="#943455" opacity=".21"/>';
  const id = avatarPrefix() + "floor";
  return `<radialGradient id="${id}"><stop stop-color="#291814" stop-opacity=".76"/>
    <stop offset="1" stop-color="#291814" stop-opacity="0"/></radialGradient>
    <g fill="url(#${id})">
      <ellipse cx="324" cy="569" rx="195" ry="28" transform="rotate(-8 324 569)" opacity=".56"/>
      <ellipse cx="210" cy="586" rx="105" ry="16"/>
      <ellipse cx="184" cy="587" rx="30" ry="6"/><ellipse cx="236" cy="587" rx="30" ry="6"/>
    </g>`;
}

// Remap the luminance of each fabric, retaining dark seams and specular highlights.
function dye(id, color, mid = .5) {
  const channels = [1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16) / 255);
  const curves = channels.map((c, i) => {
    const values = Array.from({ length: 11 }, (_, j) => {
      const x = j / 10;
      return (x <= mid ? c * (x / mid) ** 1.32 : c + (1 - c) * ((x - mid) / (1 - mid)) ** 1.6).toFixed(3);
    });
    return `<feFunc${"RGB"[i]} type="table" tableValues="${values.join(" ")}"/>`;
  });
  return `<filter id="${id}" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0"/>
    <feComponentTransfer>${curves.join("")}</feComponentTransfer></filter>`;
}

function avatarTexture(key, box, filter = "") {
  const [x, y, width, height] = box;
  return `<image x="${x}" y="${y}" width="${width}" height="${height}" preserveAspectRatio="none"
    ${filter ? `filter="url(#${filter})"` : ""} href="${AVATAR_ART[key]}"/>`;
}

// Each crop is registered at the temples. Allow space above the crown for buns.
const HAIR_BOX = {
  bob: [96, 53, 228, 247], long: [75, 54, 270, 373], pony: [112, 52, 244, 312],
  buns: [78, 27, 264, 283], twin: [76, 53, 268, 303], spiky: [93, 37, 234, 182],
  pixie: [111, 46, 198, 164], curly: [77, 34, 265, 202], braids: [103, 53, 214, 336],
  afro: [47, 4, 326, 295], waves: [54, 50, 309, 382], topknot: [107, 2, 206, 282],
  mohawk: [124, 5, 172, 203], hime: [84, 51, 252, 349], sidesweep: [75, 45, 270, 366],
  highPony: [107, 28, 275, 335], fluffAfro: [44, 11, 332, 278], twinBuns: [76, 20, 268, 335],
  beachWaves: [60, 57, 300, 360], wolfCut: [76, 35, 268, 300], mapleBob: [73, 50, 274, 299],
};

function avatarHead(s, style, p = avatarPrefix()) {
  if (illustrated()) return PlayArt.head(s, style);
  const hair = HAIR_COLORS[s.hairColor];
  const lip = LIP_COLORS[s.lip || 0].c;
  const iris = /^#[0-9a-f]{6}$/i.test(s.eyeColor) ? s.eyeColor : "";
  // The two registered portraits share the same lighting. Expose only the
  // resting features selected in the face panel.
  const box = [129, 74, 162, 206];
  const relaxed = [
    s.brows ? '<rect x="146" y="139" width="128" height="24"/>' : "",
    s.eyes === 2 || s.eyes === 3 ? '<rect x="148" y="163" width="124" height="25"/>' : "",
    s.eyes === 4 ? '<rect x="221" y="163" width="52" height="25"/>' : "",
    s.mouth === 3 ? '<ellipse cx="210" cy="238" rx="39" ry="17"/>' : "",
  ].join("");
  const eye = (x, right) => {
    const closed = s.eyes === 2 || s.eyes === 3 || (s.eyes === 4 && right);
    return `<g transform="translate(${x} 172)">
      ${closed ? "" :
        `${iris ? `<ellipse rx="6" ry="4.7" fill="${iris}" opacity=".7"/><circle r="2.5" fill="#201714"/><circle cx="-2" cy="-2" r="1" fill="white"/>` : ""}
        ${s.eyes === 1 ? `<circle cx="-2" cy="-2" r="1.6" fill="white"/><circle cx="3" cy="2" r="1" fill="white"/>` : ""}`}
      ${s.blush ? `<ellipse cx="${right ? 9 : -9}" cy="30" rx="25" ry="17" fill="url(#${p}rose)"/>` : ""}
    </g>`;
  };
  const brow = (right) => `<g transform="translate(${right ? 245 : 175} 155) scale(${right ? -1 : 1} 1)">
    ${s.brows === 3 ? "" : `<path d="M-22 2 Q-10 ${s.brows === 2 && !right ? -18 : -4} 20 -1 L20 3 Q-7 ${s.brows === 2 && !right ? -10 : 1} -22 2" fill="${hair.d}"/>`}
  </g>`;
  const smile = `<path d="M182 231 Q200 224 210 229 Q222 224 238 231 Q212 261 182 231" fill="${lip}" opacity=".64"/>`;
  const mouth = [
    s.lip ? smile : "",
    `${smile}<path d="M183 231 Q210 237 237 231 Q210 258 183 231" fill="#501c20"/><path d="M186 232 Q210 236 234 232 Q211 244 186 232" fill="#fffcf1"/>`,
    `${smile}<path d="M184 231 Q197 243 210 233 Q223 243 236 231" stroke="#6b2223" stroke-width="2" fill="none"/>`,
    s.lip ? smile : "",
    `${smile}<path d="M184 231 Q210 237 236 231 Q210 257 184 231" fill="#602021"/><path d="M198 241 Q210 235 222 241 Q210 264 198 241" fill="#e87a81"/>`,
  ][s.mouth];
  // Skin tone is applied to the shaded portrait and the expression together.
  const exposure = [[1.06,1.13,1.16],[1,1,1],[.92,.86,.8],[.78,.68,.61],[.62,.52,.47],[.46,.37,.33]][s.skin];
  return `<defs>
    <filter id="${p}skin" color-interpolation-filters="sRGB"><feComponentTransfer>
      ${exposure.map((v,i) => `<feFunc${"RGB"[i]} type="gamma" amplitude="${v}" exponent="${1 + s.skin * .033}"/>`).join("")}
    </feComponentTransfer></filter>
    ${relaxed ? `<clipPath id="${p}relaxed">${relaxed}</clipPath>` : ""}
    <radialGradient id="${p}rose"><stop stop-color="#f74755" stop-opacity=".32"/><stop offset="1" stop-color="#e84855" stop-opacity="0"/></radialGradient>
    ${style !== "bald" ? dye(p+"hair", hair.c, .32) : ""}
  </defs>
  <g class="face" filter="url(#${p}skin)">
    ${avatarTexture(s.portrait || "face", box)}
    ${relaxed ? `<g clip-path="url(#${p}relaxed)">${avatarTexture("rest",box)}</g>` : ""}
    ${s.eyes === 2 ? '<path d="M151 178q5 -4 9 -2m-8 6 7 -3 M269 178q-5 -4 -9 -2m8 6 -7 -3" stroke="#874a35" opacity=".55" fill="none" stroke-width="1.5"/>' : ""}
    ${s.brows ? brow(false) + brow(true) : ""}
    <g class="eyes">${eye(180,false)}${eye(241,true)}</g>${mouth}
  </g>
  ${style === "bald" ? "" : avatarTexture(style, HAIR_BOX[style], p+"hair")}
  ${style === "mapleBob" ? '<text x="134" y="154" font-size="24">🍁</text>' : ""}`;
}

// Angles from vertical, positive outwards. Forearms move independently of sleeves.
const POSES = [
  { id:"stand", n:"Stand", icon:"🧍" },
  { id:"wave", n:"Wave", icon:"👋", right:[51,161] },
  { id:"cheer", n:"Cheer", icon:"🙌", left:[119,155], right:[119,155] },
  { id:"heart", n:"Heart", icon:"🫶", left:[13,-71], right:[13,-71], heart:true },
  { id:"dance", n:"Dance", icon:"💃", left:[46,-38], right:[110,150], tilt:-6 },
  { id:"sit", n:"Sit", icon:"🪑", left:[14,-33], right:[14,-33] },
  { id:"peace", n:"Peace", icon:"✌️", right:[47,175] },
  { id:"twirl", n:"Twirl", icon:"🌀", left:[65,22], right:[98,156], tilt:5 },
  { id:"salute", n:"Salute", icon:"🫡", right:[109,216] },
  { id:"curtsy", n:"Curtsy", icon:"🎀", left:[27,-16], right:[54,-22], tilt:-4 },
  { id:"highfive", n:"High Five", icon:"✋", right:[96,166] },
  { id:"bow", n:"Bow", icon:"🙇", left:[12,-26], right:[12,-26], tilt:14 },
  { id:"hero", n:"Superhero", icon:"🦸", left:[44,-57], right:[44,-57] },
];
const BODY_EXTRAS = ["necklace","fairyWings","backpack","tote","scarf","floralScarf","festBadge","uptownCamera"];
const CLOTH_BOX = {
  tee:[121,171,178,164], hoodie:[103,150,214,199], tank:[156,169,108,166],
  sweater:[104,169,212,180], dress:[111,170,198,277], jacket:[104,159,212,192],
  windbreaker:[103,156,214,193], flannel:[118,161,184,175], uglySweater:[104,168,212,181],
  jeans:[151,290,118,274], shorts:[148,300,124,102], skirt:[124,297,172,143],
  leggings:[154,292,112,272], joggers:[147,295,126,273],
  sneakers:[157,543,106,48], boots:[154,463,112,129], sandals:[153,544,114,48],
  flats:[159,545,102,47], hightops:[157,511,106,81],
};

function garment(id, color, p) {
  const key = id === "jazzTee" ? "tee" : id === "mapleSweat" ? "sweater" : id;
  if (!Object.hasOwn(CLOTH_BOX, key)) return "";
  const original = (key === "jeans" && color === OUTFIT_COLORS[5].c) || (key === "sneakers" && color === OUTFIT_COLORS[9].c);
  const label = id === "jazzTee" ? '<text x="210" y="247" fill="white" font-family="Georgia" text-anchor="middle" font-size="15">♫ JAZZ ♫</text><text x="210" y="259" fill="white" text-anchor="middle" font-size="10">F E S T</text>'
    : id === "mapleSweat" ? '<text x="210" y="254" font-size="38" text-anchor="middle">🍁</text>' : "";
  return (original ? "" : dye(p, color, key === "sneakers" ? .81 : .55)) +
    avatarTexture(key, CLOTH_BOX[key], original ? "" : p) + label;
}

function garmentPreview(id, color, kind) {
  if (illustrated()) return PlayArt.preview(id,color,kind);
  const art = garment(id, color, avatarPrefix()+"cloth");
  if (!art) return "";
  const dy = kind === "top" ? 86 : kind === "bottom" ? 77 : -6;
  return `<g transform="translate(0 ${dy})">${art}</g>`;
}

// Both arms pivot about the shoulder and elbow. Split a sleeve at the same
// joints and carry the cuff with the hand as the player changes pose.
function avatarArm(p, side, angles, long, tank, peace) {
  const [upper, lower] = angles || [14, 12];
  const clip = (name, part) => `<g clip-path="url(#${p}${name})"><use href="#${p}${part}"/></g>`;
  const upperSleeve = angles && !tank ? clip("upper", "shirt") : "";
  const forearm = long ? `<g transform="translate(-134 -266) rotate(-12 134 266)">
      <g transform="translate(10 5) translate(110 338) scale(1 .8) translate(-110 -338)">${clip("hand","arm")}</g>
      ${angles ? clip("lower","shirt") : ""}
    </g>` : `<g transform="scale(1 .91) translate(-134 -266) rotate(-20 134 266)">${clip("forearm","arm")}</g>`;
  return `<g transform="translate(210 0) scale(${-side} 1) translate(-210 0)">
    <g transform="translate(${upper > 40 ? 8 : 0} 0) rotate(${upper-14} 153 197)">
      ${long ? "" : clip("shoulder","arm")}
      ${upperSleeve}
      <g transform="translate(134 266) rotate(${lower-upper+14})">
        ${forearm}
        ${peace ? `<path d="M1 88 l-6 24 M3 89 l7 23" stroke="#d9a481" stroke-linecap="round" stroke-width="5" filter="url(#${p}skin)"/>` : ""}
      </g>
    </g>
  </g>`;
}

function buildCharacter(s, poseId = "stand", grown = false, p = avatarPrefix()) {
  if (illustrated()) return PlayArt.doll(s,poseId);
  const pose = POSES.find(item => item.id === poseId) || POSES[0];
  const style = HAIR_STYLES[s.hairStyle].id;
  const long = ["sweater","windbreaker","jacket","mapleSweat","uglySweater","hoodie"].includes(s.top);
  const tank = s.top === "tank";
  const short = s.top === "dress" || ["skirt","none","shorts"].includes(s.bottom);
  const color = idx => OUTFIT_COLORS[idx].c;
  const shirt = garment(s.top, color(s.topColor), p+"top");
  const pants = s.top === "dress" ? "" : s.bottom === "none"
    ? garment("shorts", "#363446", p+"pants")
    : garment(s.bottom, color(s.bottomColor), p+"pants");
  const shoes = garment(s.shoes, color(s.shoeColor), p+"shoe");
  const arm = side => avatarArm(p, side, side === 1 ? pose.right : pose.left, long, tank, side === 1 && pose.id === "peace");
  const extra = EXTRAS.find(e => e.id === s.extra).fn();
  let headExtra = extra, bodyExtra = "";
  if (BODY_EXTRAS.includes(s.extra)) {
    headExtra = "";
    bodyExtra = extra.replace(/<circle[^>]*cy="201"[^>]*\/>/g, m => { headExtra += m; return ""; });
  }
  const leg = `<g clip-path="url(#${p}legs)">${avatarTexture("legs",[151,344,118,248],p+"skin")}</g>`;
  const neck = tank ? "M193 145H227L228 168L238 174Q241 211 210 211Q178 211 182 174L192 168Z" :
    long || s.top === "flannel" ? "M194 143H226L228 171Q210 183 192 171Z" :
    "M194 143H226L229 169L232 173Q231 188 210 188Q189 188 188 173L191 169Z";
  const boots = s.shoes === "boots", high = s.shoes === "hightops";
  const tucked = !short && (boots || high);
  const opening = {
    flats: "M171 544 Q178 569 191 572 Q195 566 186 544Z",
    sandals: "M169 555 L168 558 L187 565 L186 555Z M163 586 Q178 576 192 586 Q177 592 163 586Z",
  }[s.shoes];
  const behind = !["heart","hero","sit","bow","curtsy"].includes(pose.id);
  const arms = arm(-1) + arm(1);
  return `<g class="char" transform="translate(210 0) scale(.94 1) translate(-210 0)">
    <defs>
      ${tucked ? `<clipPath id="${p}trousers"><rect x="140" y="286" width="140" height="${boots ? 182 : 234}"/></clipPath>` : ""}
      <clipPath id="${p}showLegs"><rect x="140" y="${short ? 345 : 548}" width="140" height="${(s.shoes === "bare" ? 592 : 572) - (short ? 345 : 548)}"/></clipPath>
      <g id="${p}arm">${avatarTexture("arm",[98,178,73,207],p+"skin")}</g>
      <g id="${p}shirt">${shirt}</g>
      <clipPath id="${p}shoulder"><path d="M168 180 Q148 180 142 191 Q136 200 134 212 L128 244 Q126 254 121 264 L119 270 Q132 285 146 267 L157 230 L159 217 L166 195Z"/></clipPath>
      <clipPath id="${p}forearm"><path d="M126 254 Q116 268 111 301 L106 320 L104 327 L101 353 L105 377 Q111 391 111 361 Q118 372 118 350 L116 335 L119 325 L144 268 Q142 256 126 254Z"/></clipPath>
      <clipPath id="${p}hand"><path d="M105 322 L101 353 L105 377 Q111 391 111 361 Q118 372 118 350 L116 335 L120 322Z"/></clipPath>
      <clipPath id="${p}neck"><path d="${neck}"/></clipPath>
      <clipPath id="${p}legs"><path d="M156 357 L264 357 L258 385 Q249 419 253 453 Q263 477 251 524 L248 540 L251 563 L257 578 Q261 588 244 588 Q229 590 231 579 L232 545 Q219 481 225 452 L218 427 L211 371 L209 371 L201 427 L195 452 Q201 481 188 545 L189 579 Q191 590 176 588 Q159 588 162 578 L169 563 L172 540 Q155 477 166 453 Q170 419 159 385Z"/></clipPath>
      <clipPath id="${p}upper"><path d="M172 173 L171 211 L152 274 H85 V173Z"/></clipPath>
      <clipPath id="${p}lower"><path d="M95 257 Q134 248 149 263 L144 352 H95Z"/></clipPath>
      <clipPath id="${p}torso"><path d="M${pose.left && !tank ? '153 147 L158 202 L164 218 L165 252 L156 295 L151 352 L76 352' : '76 147'} V470 H344
        ${pose.right && !tank ? 'V352 L269 352 L264 295 L255 252 L256 218 L262 202 L267 147' : 'V147'}Z"/></clipPath>
    </defs>
    <g clip-path="url(#${p}showLegs)">${leg}</g>
    ${tucked ? `<g clip-path="url(#${p}trousers)">${pants}</g>` + shoes : shoes + pants}
    ${opening && (short || s.shoes === "sandals") ? `<clipPath id="${p}ankle"><path d="${opening}"/><path d="${opening}" transform="translate(420 0) scale(-1 1)"/></clipPath>
      <g clip-path="url(#${p}ankle)">${leg}</g>` : ""}
    <g transform="rotate(${pose.tilt || 0} 210 315)">
      ${behind ? arms : ""}
      ${tank ? `<path d="M149 190 Q157 181 193 174 H227 Q263 181 271 190 L254 220 L247 311 H173 L166 220Z" fill="#e5ad8b" filter="url(#${p}skin)"/>` : ""}
      <use href="#${p}shirt" clip-path="url(#${p}torso)"/>
      <g clip-path="url(#${p}neck)">${avatarTexture("neck",[179,140,62,74],p+"skin")}</g>
      <g transform="translate(210 175) scale(.92 1.05) translate(-210 -274)">${bodyExtra}</g>
      <g transform="translate(210 157) scale(${grown ? .395 : .42}) translate(-210 -278)">
        ${avatarHead(s,style,p)}
        <g transform="translate(0 -11)">${headExtra}</g>
      </g>
      ${behind ? "" : arms}
      ${pose.heart ? '<text x="210" y="299" font-size="34" text-anchor="middle">❤️</text>' : ""}
    </g>
  </g>`;
}
