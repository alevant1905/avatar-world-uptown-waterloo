/* split-world.mjs — dev tool (not part of the game).
   Splits js/world.js into ordered, byte-exact pieces under src/world/.
   Cuts only before a line that starts a two-space-indented function
   ("  function name(") and follows a blank line. ~60 KB per piece.
   The pieces are fragments of one wrapper function, so they are not
   valid JavaScript alone. Rebuild with scripts/build-world.mjs. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "js", "world.js");
const OUT = path.join(ROOT, "src", "world");
const TARGET = 55000; // bytes per piece

const src = fs.readFileSync(SRC, "utf8");
const lines = src.split("\n");

/* byte offset of the start of each line */
const off = new Array(lines.length + 1).fill(0);
for (let i = 0; i < lines.length; i++) off[i + 1] = off[i] + Buffer.byteLength(lines[i], "utf8") + 1;
off[lines.length] = Buffer.byteLength(src, "utf8"); // last line may have no "\n"

/* eligible cut: before line i */
const isEligible = (i) =>
  i >= 1 && i < lines.length &&
  lines[i - 1].trim() === "" &&
  /^  function [A-Za-z0-9_$]+\(/.test(lines[i]);

/* choose cut points: whenever the current piece passes TARGET, take the
   next eligible line as the start of a new piece */
const starts = [0];
let lastCut = 0;
for (let i = 1; i < lines.length; i++) {
  if (off[i] - off[starts[starts.length - 1]] >= TARGET && isEligible(i) && i - lastCut > 20) {
    starts.push(i);
    lastCut = i;
  }
}
starts.push(lines.length); // end sentinel
/* merge tiny tail pieces into the previous one */
while (starts.length > 2 && off[starts[starts.length - 1]] - off[starts[starts.length - 2]] < 25000) starts.splice(starts.length - 2, 1);

/* name each piece after what is mostly in it: score topics against the
   function names the piece declares, fall back to full-text counts */
const TOPICS = [
  ["quests-and-npcs", /quest|npcDialog|giftBun|handleQuest|npcRoutine|stampPassport|passPort|trophy/i],
  ["shops-and-restaurants", /SecondCup|secondcup|Madras|madras|Crown|crown|Rosies|rosies|Plutus|plutus|LongHaul|longHaul|Loloan|loloan|LeeAndMe|leeAndMe|Bookstore|bookstore|sperling|Sperling|Laurier|laur|Kci|kci|Rebel|rebel/i],
  ["library", /Library|library|wpl|books|due|Bag|book/i],
  ["civic-buildings", /Ethels|ethels|MacGregor|macGregor|MacStory|Carnegie|carnegie|WordsWorth|wordsWorth|WWClubs|CarryOn|carryOn|Poppy|poppy/i],
  ["food-and-nightlife", /Caesar|caesar|Bell|bell|Triad|triad|LaurelTrail|laurel|Mortys|morty|AbeErb|abeErb|MidnightRun|midnightRun|MrMenu|MrEvents|OldFirehall|oldFirehall|OfMenu|OfAbout|JazzRoom|jazzRoom|JazzWhatsOn|JazzJam|Roost|roost|LogSchool|logSchool|LogHistory|LogCarroll|Watami|watami|Daldongnae|daldongnae|BBQ|bbq|Fourall|fourall|IceCream|iceCream|SnowCone|snowCone/i],
  ["street-scene", /buildWorld|shopBuilding|heritageStore|huetherHotel|BackRow|backRow|Kiosk|kiosk|catNap|Tree|tree|stall|lamp|sign|patio|House|house85|seams|mailbox|rack|bin|roadDetails|roundProps|garden|Garden|DogPark|dogPark|Holiday|holiday|HolidayMarket|tallHouse|streetSign|gazebo|bench|newsrack|balloonStand|butterfly|crosswalk|manhole|trafficLight|aframe|cinematicPass|bloomPass/i],
  ["art-and-weather", /NightLayer|WinterLayer|snowfall|RainLayer|umbrella|dogSvg|buildScene|updateSeason|updateNight|updateSky|updateWeather|petDog|heartBurst|bloomPass|cinematicPass|parallax|Parallax|hills|atmosphere|skyline|wreath|butterfly|pigeon|gazebo|bench|newsrack/i],
  ["world-props-and-input", /svgMap|hitAvatar|startDrag|dragMove|dragEnd|onAvatarPointerDown|fitViewport|^frame$|interact|nearest|critterWatch|dogWatch|checkFashionDog|updatePhotoCaption|checkDistrict|jazzWatch|puddleWatch|owlWatch|winterWatch|plaqueWatch|busWatch|checkLocal|momentsWatch|firePigeon|pigeonWatch|doFind|onKeyDown|onKeyUp/i],
  ["home-and-rooms", /homeInterior|homeFloor|backyard|roomSpots|upShell|upDoor|upStairs|upWin|up2Svg|up3Svg|baseSvg|roomSvg|emyRoom|vildaRoom|athenaRoom|bath2Svg|laundrySvg|bedroom3Svg|office3Svg|bath3Svg|openHome/i],
  ["interiors-and-transit", /sevenInterior|shopInterior|shopBuildingSvg|hotelInterior|millInterior|ionInterior|ionScenery|openIonRide|rideIon|openSplash|openMural|mural|openCityHall|cityhall|loadShowtimes|Princess|princess|showtimes|TimHortons|timhortons|Tims|Starbucks|starbucks|Sbux|openPub|openCafe1842|openHotel|openMill|openBus|busSvg|boardBus|openCafe$|openFarm|Farm|openMemory/i],
  ["minigames-and-openers", /openSeven|openBusker|openSkate|openSled|openMarket|openDecorate|openTricks|teachTrick|learnTrick|openBake|openFishing|openBike|openShift|playTiming|openShop|shopName|previewSvg/i],
  ["inside-movement", /ifMarkers|ifDoor|ifWeatherBits|updateInsidePlayer|frameInside|enterInterior|exitInterior|rerenderInside|interiorLight|interiorDepth|roomSVG/i],
  ["helpers-and-hud", /showModal|closeModal|beep|toast|addCoins|spend|markDone|updateHUD|checkTrophy|confetti/i],
];

function pieceName(fns, text) {
  let best = null, bestScore = 0;
  for (const [name, reSrc] of TOPICS) {
    const re = new RegExp(reSrc.source, reSrc.flags.includes("g") ? reSrc.flags : reSrc.flags + "g");
    let score = 0;
    for (const f of fns) if (re.test(f)) score++;
    if (score > bestScore) { bestScore = score; best = name; }
  }
  if (!best) best = "street-scene"; // data-heavy scene chunks default here
  return best;
}

/* write pieces */
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const names = [];
const fnLists = [];
for (let p = 0; p < starts.length - 1; p++) {
  const text = src.slice(off[starts[p]], off[starts[p + 1]]);
  const fns = (text.match(/^  function ([A-Za-z0-9_$]+)\(/gm) || []).map((s) => s.replace(/^  function /, "").replace(/\($/, ""));
  fnLists.push(fns);
  names.push(p === 0 ? "core" : pieceName(fns, text));
}
/* make names unique with a numeric suffix where duplicated */
const seen = {};
for (let p = 1; p < names.length; p++) {
  if (seen[names[p]]) { seen[names[p]]++; names[p] = `${names[p]}-${seen[names[p]] + 1}`; } else seen[names[p]] = 1;
}
seen[names[0]] = 1;
for (let p = 0; p < starts.length - 1; p++) {
  const text = src.slice(off[starts[p]], off[starts[p + 1]]);
  const file = String(p + 1).padStart(2, "0") + "-" + names[p] + ".js";
  fs.writeFileSync(path.join(OUT, file), text);
  console.log(`${file}  ${(Buffer.byteLength(text) / 1024).toFixed(1)} KB  ${fnLists[p].slice(0, 6).join(", ")}${fnLists[p].length > 6 ? ` … (${fnLists[p].length} functions)` : ""}`);
}
console.log(`\n${starts.length - 1} pieces written to src/world/`);