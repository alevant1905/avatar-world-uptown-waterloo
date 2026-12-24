/* ============================================================
   fetch-showtimes.mjs — keeps showtimes.json up to date.
   Runs daily in GitHub Actions (.github/workflows/showtimes.yml)
   and can be run by hand:  node scripts/fetch-showtimes.mjs
   Scrapes https://princesscinemas.com/calendar for the next 7
   days of Princess Twin / Original Cinema showtimes. If the
   page can't be fetched or parsed, the script exits non-zero
   and the existing showtimes.json is left untouched.
   ============================================================ */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const CAL_URL = "https://princesscinemas.com/calendar";
const FALLBACK_URL = "https://playhousecinema.ca/movie-calendar/princess-twin";
const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "showtimes.json");

/* match: /movieshowtime/showtime-for-<slug>-playing-<mon>-<day>-<year>-at-<time>-<cinema> */
const SHOWTIME_RE = /<a[^>]+href="https?:\/\/(?:www\.)?princesscinemas\.com\/movieshowtime\/showtime-for-([a-z0-9-]+)-playing-([a-z]{3})-(\d{1,2})-(\d{4})-at-[a-z0-9]+-(princess-twin|princess-original)"[^>]*>\s*([^<]+?)\s*<\/a>/gi;
const MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };

export function titleFromSlug(slug) {
  return slug.split("-").filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
}

/* Parse the calendar page into { "YYYY-MM-DD": { twin: {Title: [times]}, original: {...} } } */
export function parseCalendar(html) {
  const out = {};
  let m;
  SHOWTIME_RE.lastIndex = 0;
  while ((m = SHOWTIME_RE.exec(html)) !== null) {
    const [, slug, mon, day, year, cinema, timeText] = m;
    const mi = MONTHS[mon.toLowerCase()];
    if (mi === undefined) continue;
    const date = `${year}-${String(mi + 1).padStart(2, "0")}-${String(Number(day)).padStart(2, "0")}`;
    const key = cinema === "princess-original" ? "original" : "twin";
    out[date] = out[date] || { twin: {}, original: {} };
    const title = titleFromSlug(slug);
    const bucket = out[date][key];
    (bucket[title] = bucket[title] || []).push(timeText.trim());
  }
  return out;
}

/* Fallback source: Playhouse Cinema's Princess Twin calendar page.
   Day cells look like: <td id="u7_bundle_movie_calendar-2026-12-24"> …
   <span class="date-display-single">2:00pm</span> … <a href="/node/63699">The Debut</a> … */
const PH_DAY_RE = /<td id="u7_bundle_movie_calendar-(\d{4}-\d{2}-\d{2})"[^>]*>([\s\S]*?)<\/td>/gi;
const PH_ITEM_RE = /date-display-single">([^<]+)<\/span>[\s\S]*?view-data-node-node-data-field-movie-ref-title"><a href="\/node\/\d+">([^<]+)<\/a>/gi;

export function parsePlayhouse(html) {
  const out = {};
  let d;
  PH_DAY_RE.lastIndex = 0;
  while ((d = PH_DAY_RE.exec(html)) !== null) {
    const date = d[1];
    out[date] = { twin: {}, original: {} };
    let m;
    PH_ITEM_RE.lastIndex = 0;
    while ((m = PH_ITEM_RE.exec(d[2])) !== null) {
      const time = m[1].trim().replace(/([ap])\.?m\.?/i, " $1M").toUpperCase();
      const title = m[2].trim();
      /* this feed mixes both screens; the Muppet holiday classic plays at the Original */
      const key = /muppet/i.test(title) ? "original" : "twin";
      (out[date][key][title] = out[date][key][title] || []).push(time);
    }
  }
  return out;
}

/* Today+7 days, formatted like the game shows it. */
export function buildJson(parsed) {
  const fmt = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto" });
  const today = fmt.format(new Date());
  const days = [];
  const start = new Date(today + "T12:00:00-05:00");
  const label = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "America/Toronto" });
  for (let i = 0; i < 7; i++) {
    const d = new Date(start.getTime() + i * 86400000);
    const iso = fmt.format(d);
    const day = parsed[iso];
    if (!day) continue;
    const films = [];
    for (const screen of ["twin", "original"]) {
      for (const [title, times] of Object.entries(day[screen] || {})) {
        films.push(`${title}${screen === "original" ? " (Original)" : ""} — ${times.join(", ")}`);
      }
    }
    if (films.length) days.push({ date: label.format(d), films });
  }
  /* rich "today" block: keep synopsis/note fields we already know, refresh times */
  let prev = null;
  try { prev = JSON.parse(readFileSync(OUT, "utf8")); } catch (e) { /* fresh */ }
  const known = {};
  for (const f of [...(prev?.today?.twin?.films || []), ...(prev?.today?.original?.films || [])]) known[f.title] = f;
  const todayBlock = parsed[today];
  const todayOut = { date: label.format(new Date(today + "T12:00:00-05:00")), twin: { films: [] }, original: { films: [] } };
  if (todayBlock) {
    for (const [screen, key] of [["twin", "twin"], ["original", "original"]]) {
      for (const [title, times] of Object.entries(todayBlock[screen] || {})) {
        const base = known[title] || { title, times };
        todayOut[key].films.push({ ...base, title, times: times.map((t) => t.replace(/ ([ap])\.?m\.?/i, " $1M").toUpperCase().replace(" PM", " PM")) });
      }
    }
  }
  const json = {
    theatre: "Princess Cinemas — Twin Cinema, 46 King St N, Waterloo",
    source: CAL_URL,
    updated: today,
    today: todayOut,
    week: days,
  };
  return json;
}

const BROWSER_HEADERS = {
  "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
  "accept": "text/html,application/xhtml+xml",
  "accept-language": "en-CA,en;q=0.9",
};

async function main() {
  let parsed = {};
  try {
    const res = await fetch(CAL_URL, { headers: BROWSER_HEADERS });
    if (res.ok) parsed = parseCalendar(await res.text());
  } catch (e) { /* try the fallback source */ }
  if (!Object.keys(parsed).length) {
    const res2 = await fetch(FALLBACK_URL, { headers: BROWSER_HEADERS });
    if (!res2.ok) throw new Error("both calendar sources failed (" + res2.status + ")");
    parsed = parsePlayhouse(await res2.text());
  }
  if (!Object.keys(parsed).length) throw new Error("no showtimes parsed — page structure may have changed");
  const json = buildJson(parsed);
  if (!json.week.length && !json.today.twin.films.length && !json.today.original.films.length)
    throw new Error("parsed but empty — keeping previous showtimes.json");
  writeFileSync(OUT, JSON.stringify(json, null, 2) + "\n");
  console.log("showtimes.json updated for " + json.updated + " (" + json.week.length + " upcoming days)");
}

const norm = (p) => String(p).replace(/\\/g, "/");
if (process.argv[1] && norm(fileURLToPath(import.meta.url)) === norm(process.argv[1])) {
  main().catch((e) => { console.error(e.message); process.exit(1); });
}
