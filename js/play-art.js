/* Illustrated wardrobe. Hair silhouettes from the original Uptown Studio. */
const PlayArt = (() => {
const MIRROR = (inner) =>
  inner + `<g transform="translate(420 0) scale(-1 1)">${inner}</g>`;

/* ---------- HAIR ----------
   Each style: { back: svg behind body, front: svg over head } */
const CAP = 'M124 196 Q112 76 210 70 Q308 76 296 196 Q296 228 284 246 Q288 180 262 155 Q235 140 210 142 Q185 140 158 155 Q132 180 136 246 Q124 228 124 196 Z';

const cuts = [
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
      L276 152 L262 164 L244 138 L228 153 L210 131 L192 156 L176 135 L158 163 L144 147 Z" fill="{{C}}"/>`,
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
    front: `<path d="M124 196 Q112 76 210 70 Q308 76 296 196 Q290 166 266 150 Q280 188 270 207 Q268 153 240 142 Q245 157 232 161 Q235 146 210 138 Q185 146 188 161 Q175 157 180 142 Q152 153 150 207 Q140 188 154 150 Q130 166 124 196 Z" fill="{{C}}"/>`,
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
  const ink = "#482e46";
  const path = (d, fill, stroke = "none", width = 0) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const line = (d, c, w) => path(d, "none", c, w);
  const dot = (x,y,r,c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const spark = (x,y,k,c) => `<g transform="translate(${x} ${y}) scale(${k})">${path("M0 -12Q2 -2 10 0Q2 2 0 12Q-2 2 -10 0Q-2 -2 0 -12",c)}</g>`;
  const shade = "#5e21502b", shine = "#ffffff80";
  function face(s, cut, back = false) {
    const h = HAIR_COLORS[s.hairColor], skin = SKINS[s.skin].c;
    const style = cuts.find(t => t.id === cut) || cuts[0];
    const dyeHair = str => str.replaceAll("{{C}}",h.c).replaceAll("{{D}}",h.d);
    if (back) return `<g stroke="${h.d}" stroke-width="3">${cut === "bob" ?
      path("M124 178Q123 72 210 75Q297 72 296 178L308 254Q307 273 210 272Q113 273 112 254Z",h.d) : dyeHair(style.back)}</g>`;
    const eye = side => {
      if (s.eyes === 2 || (s.eyes === 4 && side)) return line("M153 192Q169 170 185 192",ink,6);
      if (s.eyes === 3) return line("M152 185Q167 198 184 185M156 188L150 191",ink,5);
      return path("M151 188C151 157 187 157 187 188C187 218 151 218 151 188","#fff") +
        dot(170,187,16,ink) + dot(170,190,13,s.eyeColor || "#915455") +
        dot(170,184,11,"#392439") + line("M149 188Q152 153 186 176M153 176L146 171",ink,4.5) +
        (s.eyes === 1 ? spark(167,182,.91,"white") : dot(165,180,5,"white")) + dot(177,194,2.8,"white");
    };
    const lip = !s.lip && s.skin>=3 ? "#562d40" : LIP_COLORS[s.lip || 0].c;
    const lips = [
      line("M198 223Q210 236 222 223",lip,4),
      path("M196 221H224Q220 249 196 221",lip,ink,2)+line("M201 222H219","white",3),
      line("M194 223Q201 234 210 223Q219 234 226 223",lip,3.6),
      line("M201 225H219",lip,3.8),
      path("M202 223Q211 253 218 223","#ff819e",lip,2)+line("M195 223H225",lip,3)
    ];
    return MIRROR(dot(131,198,15,skin)+dot(131,198,8,shade)) +
      path("M130 172Q124 91 210 91Q296 91 290 172L288 207C286 276 134 276 132 207Z",skin,"#67324380",2.5) +
      path("M132 203Q142 258 221 251Q280 244 288 203C286 276 134 276 132 203",shade) +
      (s.blush ? MIRROR(`<ellipse cx="154" cy="211" rx="14" ry="8" fill="#ff6785" opacity=".55"/>` + dot(150,209,2,"#fff9")+dot(156,209,1.4,"#fff9")) : "") +
      (s.brows === 3 ? "" : MIRROR(line(["M155 157Q165 150 179 154","M155 155H179","M154 151Q165 140 179 148"][s.brows],h.d,4))) +
      `<g class="doll-eyes">${eye(false)}<g transform="translate(420 0) scale(-1 1)">${eye(true)}</g></g>` +
      line("M207 207Q210 210 213 207",shade,3.5) + lips[s.mouth] +
      `<g stroke="${h.d}" stroke-width="2.4" stroke-linejoin="round">${dyeHair(style.front)}</g>` +
      (cut === "bald" ? "" : line("M145 121Q153 105 169 100M176 97L180 96","#fff6",6)) +
      (cut === "bob" ? path("M130 165Q128 84 224 84Q208 133 137 158Q162 140 168 127Q144 151 130 165",h.c) +
        line("M151 116Q163 101 181 97","#fff6",6)+MIRROR(line("M136 155L148 146","#ffce68",6)) : "");
  }
  function head(s,cut) { return face(s,cut,true) + face(s,cut); }

  function top(id,c) {
    const dress = id === "dress", zip = ["jacket","windbreaker","flannel"].includes(id);
    const knit = ["sweater","mapleSweat","uglySweater"].includes(id);
    const d = dress ? "M164 304Q210 278 256 304L254 364L289 465Q210 490 131 465L166 364Z" :
      id === "tank" ? "M174 302L189 296Q210 343 231 296L246 302L262 416Q210 428 158 416Z" :
        "M149 307L185 293Q210 308 235 293L271 307L276 414Q210 432 144 414Z";
    return path(d,c,ink,4) +
      path("M149 395Q204 410 271 393L273 411Q211 427 147 411Z",shade) +
      (zip ? path("M183 297H237L227 420H193Z","#fff9ec",ink,3)+
        MIRROR(path("M185 294L161 305L175 320L167 332L192 360Z",shine,ink,2.6)) +
        (id === "flannel" ? MIRROR(line("M162 340V410M149 366H185M149 395H185",shade,10)) : MIRROR(line("M158 371L176 377",ink,3))) : "") +
      (knit ? line("M151 403Q210 418 269 403",shine,9) : "") +
      (id === "hoodie" ? path("M178 374H242L255 403H165Z",shade,ink,2)+
        line("M168 302Q210 336 252 302",shade,16)+MIRROR(line("M197 316V346","#fff",5)+dot(197,348,4,ink)) : "") +
      (id === "tee" ? path("M210 344C192 314 162 350 210 376C258 350 228 314 210 344","#fff5da") + spark(237,336,.7,"#ffeb75") : "") +
      (dress ? line("M166 366H254","#fff6cd",11) + MIRROR(path("M210 362L187 349V380L210 369","#fff6cd",ink,2)) : "") +
      (id === "tank" || id === "sweater" ? line("M173 352H247M173 369H247","#fff9",7) : "") +
      (id === "uglySweater" ? MIRROR(path("M146 340L165 357L186 340L210 357V382L186 365L165 382L146 365","#fff5de")) : "") +
      (["mapleSweat","jazzTee"].includes(id) ? `<text x="210" y="375" fill="white" font-size="56" text-anchor="middle">${id==="mapleSweat"?"🍁":"♫"}</text>` : "");
  }

  function legs(id,c,skin) {
    const shorts = id === "shorts" || id === "none", skirt = id === "skirt";
    const leg = "M174 423L170 564";
    const w = id === "leggings" ? 42 : id === "joggers" ? 62 : 54;
    return MIRROR(line(leg,ink,44)+line(leg,skin,37)) +
      (skirt ? path("M156 400H264L284 485Q210 503 136 485Z",c,ink,4)+MIRROR(line("M175 416L167 484",shade,7)) :
      MIRROR(path(`M${174-w/2} 398H210V437L201 445L${170+w/2} ${shorts?477:551}H${170-w/2}Z`,c,ink,4)+
        line(`M${176-w/2} 424L${177-w/2} ${shorts?471:542}`,shine,4) +
        (shorts ? "" : line(`M${173-w/2} 536h${w-6}`,shine,12)) +
        (id==="jeans" ? line("M153 422Q168 441 179 421",shine,3) : "")));
  }
  function shoes(id,c,skin) {
    const boot = id === "boots", high = id === "hightops", bare = id==="bare" || id==="sandals";
    const foot = path(`M149 ${boot?506:high?530:551}H194L199 580Q199 593 133 588Q119 571 149 557Z`,bare ? skin : c,ink,4) +
      (id==="bare" ? "" : line("M134 582H193",bare?c:"#fffbef",8))+
      (id==="sandals" ? line("M147 563L186 574",c,10) : "") +
      (boot ? line("M147 512H197",shine,14) : ["sneakers","hightops"].includes(id) ?
        line("M151 560L170 564M147 568L164 571","#fff",4) + dot(185,565,5,shade) : "");
    return `<g class="shoe-left">${foot}</g><g transform="translate(420 0) scale(-1 1)"><g class="shoe-right">${foot}</g></g>`;
  }
  function arm(id,c,skin,angles) {
    const [a,b] = angles || [16,10];
    const long = !["tee","tank","jazzTee","dress","flannel"].includes(id);
    const fore = line("M0 0V60",ink,37)+line("M0 0V60",skin,30)+dot(0,63,19,ink)+dot(0,63,15.5,skin) +
      (long ? line("M0 0V39",ink,49)+line("M0 0V39",c,42)+line("M-18 42H18",shine,7) : "");
    return `<g transform="translate(159 321) rotate(${a})">
      ${line("M0 0V60",ink,38)+line("M0 0V60",skin,31)}
      <g transform="translate(0 60) rotate(${b-a})">${fore}</g>
      ${id==="tank"?"":line(long?"M0 0V60":"M0 0V32",ink,51)+line(long?"M0 0V60":"M0 0V32",c,44)}
      ${long ? dot(0,60,21,c) : ""}
    </g>`;
  }
  function preview(id,c,kind) {
    if (kind==="top") return arm(id,c,"#f6c39f") + `<g transform="translate(420 0) scale(-1 1)">${arm(id,c,"#f6c39f")}</g>` + top(id,c);
    return kind==="bottom" ? legs(id,c,"#f6c39f") : shoes(id,c,"#f6c39f");
  }
  function doll(s,poseId) {
    const seated=poseId==="lounge";
    const pose = POSES.find(p => p.id===(seated?"sit":poseId)) || POSES[0];
    const cut = HAIR_STYLES[s.hairStyle].id, skin = SKINS[s.skin].c;
    const color = i => OUTFIT_COLORS[i].c;
    const extra = EXTRAS.find(e => e.id===s.extra)?.fn() || "";
    const onBody = BODY_EXTRAS.includes(s.extra);
    const arms = arm(s.top,color(s.topColor),skin,pose.left) +
      `<g transform="translate(420 0) scale(-1 1)">${arm(s.top,color(s.topColor),skin,pose.right)}</g>`;
    const front = ["heart","hero","sit","bow"].includes(pose.id);
    const scale = ["curly","afro","fluffAfro","topknot","buns","twinBuns","highPony","mohawk"].includes(cut) ? 1.14 : 1.32;
    const headAt = `translate(210 289) scale(${scale}) translate(-210 -254)`;
    return `<g class="char" stroke-linejoin="round">
      <g transform="rotate(${pose.tilt||0} 210 420)">
        <g transform="${headAt}">${face(s,cut,true)}</g>
        <g transform="${seated?"translate(0 128) scale(1 .68)":""}">${legs(s.top==="dress"?"none":s.bottom,s.bottom==="none"?"#634873":color(s.bottomColor),skin)}</g>
        <g transform="${seated?"translate(0 -48)":""}">${shoes(s.shoes,color(s.shoeColor),skin)}</g>
        ${front?"":arms}
        ${top(s.top,color(s.topColor))}
        ${line("M210 266V288",skin,44)}
        ${onBody?`<g transform="translate(0 33)">${extra}</g>`:""}
        <g transform="${headAt}">${face(s,cut)}${onBody?"":extra}</g>
        ${front?arms:""}
        ${pose.heart?path("M210 386C180 340 150 396 210 425C270 396 240 340 210 386","#ff557f",ink,4):""}
      </g>
    </g>`;
  }

  const scenes = [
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
  function scene(id) {
    if (id !== "room") return scenes.find(sc=>sc.id===id).fn().replaceAll("sg", avatarPrefix()+"bg");
    const stripe = Array.from({length:12},(_,i)=>line("M"+(i*38)+" 0V470","#ffffff36",18)).join("");
    return `<rect width="420" height="640" fill="#ffd0cd"/>${stripe}
      <rect y="455" width="420" height="185" fill="#ffdbad"/>
      ${line("M0 456H420","#fff6ea",18)}
      ${line("M0 496H420M0 534H420M0 584H420M107 466L13 640M312 466L406 640","#eeb890",3)}
      <rect x="-20" y="74" width="163" height="237" rx="65" fill="#94e0f4" stroke="#de968f" stroke-width="20"/>
      ${dot(45,145,25,"#ffe381") + dot(4,214,29,"#fff")+dot(33,219,19,"#fff")}
      <rect x="-20" y="74" width="163" height="237" rx="65" fill="none" stroke="white" stroke-width="14"/>
      ${line("M-2 190H140M61 80V300","#fff",9)}
      ${path("M-12 0H57Q58 141 13 247L45 384H-12Z","#bf9aee","#a183d9",4)}
      ${line("M-10 244H18","#fdefab",14)}
      <rect x="318" y="102" width="80" height="106" rx="12" fill="#b59cee" stroke="#fff9ec" stroke-width="9"/>
      ${spark(354,151,2.2,"#ffe688")+spark(374,127,.6,"white")+spark(377,174,.9,"white")}
      <rect x="299" y="333" rx="14" width="140" height="155" fill="#62c8c9" stroke="#459fac" stroke-width="4"/>
      ${[350,413].map(y=>`<rect x="311" y="${y}" width="116" height="54" rx="10" fill="#9eedde"/>${dot(370,y+25,9,"#52aba9")+dot(370,y+22,9,"#fff7cc")}`).join("")}
      ${path("M362 300Q309 290 321 244Q354 244 362 300Q372 254 403 258Q411 294 362 300","#48b798","#339681",3)}
      ${path("M359 300Q331 242 368 232Q391 245 359 300","#81d798","#339681",3)}
      ${path("M335 289H389L381 333H345Z","#fa938c","#d97484",4)}
      ${line("M336 294H388","#ffbb95",12)}
      ${line("M0 18Q220 100 420 14","#b47186",3)}
      ${[25,79,133,196,270,340,400].map(x=>dot(x,63-(210-x)**2/955,8,"#fffbd0")).join("")}
      <ellipse cx="210" cy="554" rx="190" ry="75" fill="#ec96ac"/>
      <ellipse cx="210" cy="546" rx="190" ry="75" fill="#fff3e1"/>
      <ellipse cx="210" cy="546" rx="176" ry="62" fill="#ffd0db" stroke="#f4a9c2" stroke-width="4"/>
      ${spark(72,320,1.6,"#fff")+spark(344,79,1.3,"#fff")+spark(51,355,.8,"#fff")}`;
  }
  return {doll,head,preview,scene};
})();
function illustrated() { return state.artStyle !== "detailed"; }
