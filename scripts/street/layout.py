"""layout.py - dev tool. Where everything on the street stands, in 3D world px, left to right (see SHIFT for game x).

The street is one long walk that loops through Uptown, so every building has its real neighbours:
  Albert St heading north, then down the EAST side of King St (the viewer faces east), along Regina St
  and King St S, over the road, back up the WEST side of King St (facing west), and home through
  Waterloo Park and the Laurel Trail. Lanes are the real cross streets, with a zebra crossing on each.

    python scripts/street/layout.py          # prints every block and door as JSON"""
import json

TILE = 1040
SHIFT = 1040        # the 3D world's zero sits one picture in from the left: game x = world x + SHIFT. Adding DAWB pushed
                    # Albert St to the left of zero, so nothing east of it moved in 3D and its pictures stayed as they were
BLOCKS = [      # name, width in world px
    # --- Albert Street, west side, walking north
    ("start", 90), ("library", 470), ("bikes", 180), ("carnegie", 420), ("green", 340), ("h81", 280), ("h85", 300), ("h87", 240), ("trees1", 70), ("dawb", 1040), ("science", 580), ("src", 170), ("gap0", 30), ("lane_univ_e", 90),
    # --- King Street, east side, walking south
    ("stop", 340), ("mortys", 340), ("gap1", 110), ("lane_central_e", 80), ("ethels", 280), ("gap2", 60), ("caesar", 280), ("midnight", 210), ("gap3", 50), ("rebel", 330), ("gap4", 50), ("crown", 340), ("n52", 230), ("lane_princess_e", 80),
    ("n50", 190), ("twin", 430), ("gap5", 24), ("carryon", 310), ("lane_dupont_e", 80), ("seven", 270), ("longhaul", 310), ("gap6", 36), ("theatre", 320), ("n14", 230), ("n10", 220), ("hotel2", 410), ("lane_erb_e", 90),
    ("s2", 430), ("central", 340), ("letter", 190), ("lane_tracks", 90), ("s42", 150), ("s44", 250), ("words", 230), ("lane_william", 90),
    # --- Regina Street South and King Street South
    ("button", 370), ("gtr", 370), ("cityhall", 450), ("gap7", 100), ("kci", 520), ("gap8", 90), ("lane_south", 90),
    # --- King Street, west side, walking north
    ("starbucks", 290), ("wears", 220), ("lane_willis", 90), ("shops", 540), ("square", 1040), ("market", 500), ("station", 710), ("s15", 480), ("bank", 410), ("lane_erb_w", 90),
    ("madras", 220), ("n13", 140), ("conrad", 200), ("n17", 165), ("n21", 160), ("n23", 170), ("cibc", 230), ("n31", 215), ("lane_dupont_w", 80),
    ("post", 540), ("kraft", 170), ("n47", 250), ("dald", 210), ("n55", 230), ("marsland", 270), ("lane_princess_w", 80),
    ("huether", 590), ("n77", 370), ("roost", 280), ("n99", 260), ("tims", 270), ("lane_central_w", 80), ("macgregor", 480), ("plaza", 440), ("gap9", 60), ("lane_univ_w", 90),
    # --- Waterloo Park, north to south, then the Laurel Trail
    ("hill", 480), ("school", 340), ("farm", 420), ("picnic", 210), ("dogpark", 260), ("splash", 330), ("lake", 760), ("mill", 380), ("gallery", 440), ("perimeter", 480), ("lofts", 560), ("trail", 940),
]
P, _x = {}, -SHIFT
for _n, _w in BLOCKS:
    P[_n] = (_x, _w); _x += _w
W = -(-_x // TILE) * TILE
P["trail"] = (P["trail"][0], W - P["trail"][0])      # the trail takes up the slack


def X(name, off=0):
    return P[name][0] + off


# door and landmark positions, as block + offset. src/world/01-core.js must agree (see DOORS below)
DOORS = {
    "wpl": ("library", 235), "bike": ("bikes", 90), "carnegie": ("carnegie", 210), "gazebo": ("green", 170), "home": ("h85", 118), "dawb": ("dawb", 640), "laurier": ("science", 150),
    "bus": ("stop", 90), "kiosk": ("stop", 235), "mortys": ("mortys", 170), "ethels": ("ethels", 190), "caesar1858": ("caesar", 214), "midnightrun": ("midnight", 105), "rebel": ("rebel", 150), "crown": ("crown", 170),
    "princesstwin": ("twin", 215), "carryon": ("carryon", 98), "seven": ("seven", 135), "longhaul": ("longhaul", 118), "watami": ("n14", 115), "cafe": ("n10", 110), "wordsworth": ("words", 165),
    "button": ("button", 185), "cityhall": ("cityhall", 225), "kci": ("kci", 260),
    "starbucks": ("starbucks", 145), "boutique": ("wears", 110), "leeandme": ("shops", 74), "icecream": ("shops", 466),
    "fountain": ("square", 330), "marlowe": ("square", 150), "books": ("square", 600), "busker": ("square", 760), "bell": ("square", 920),
    "market": ("market", 250), "ion": ("station", 90), "triad": ("station", 270), "ionride": ("station", 450),
    "abeerb": ("s15", 122), "rosies": ("s15", 358), "madras": ("madras", 110), "oldfirehall": ("post", 60), "poppy": ("post", 470), "daldongnae": ("dald", 105), "loloan": ("marsland", 135),
    "hotel": ("huether", 177), "jazzroom": ("huether", 531), "roost": ("roost", 150), "timhortons": ("tims", 135), "macgregor": ("macgregor", 240), "plutus": ("plaza", 120), "secondcup": ("plaza", 330),
    "snowcone": ("ethels", 88), "holidayMarket": ("square", 492),
    "sled": ("hill", 205), "cgarden": ("hill", 390), "logschool": ("school", 170), "farm": ("farm", 160), "picnicspot": ("picnic", 100), "dogpark": ("dogpark", 130), "splash": ("splash", 165), "fish": ("lake", 260), "mill": ("mill", 157),
    "gallery": ("gallery", 210), "laureltrail": ("trail", 90), "mural": ("trail", 520),
}
CROSSINGS = [("lane_univ_e", "lane_univ_w", "University Ave"), ("lane_central_e", "lane_central_w", "Central St"), ("lane_princess_e", "lane_princess_w", "Princess St"), ("lane_dupont_e", "lane_dupont_w", "Dupont St"), ("lane_erb_e", "lane_erb_w", "Erb St"), ("lane_william", "lane_willis", "Willis Way")]
LANES = [(n, *P[n]) for n, _ in BLOCKS if n.startswith("lane")]
ROAD_END = X("lane_univ_w") + 90        # past here it is all park


def D(name):
    b, o = DOORS[name]
    return X(b, o)


if __name__ == "__main__":
    G = SHIFT        # everything printed is in game x
    print(json.dumps({"W": W + G, "tiles": (W + G) // TILE, "road": ROAD_END + G, "blocks": {k: (x + G, w) for k, (x, w) in P.items()}, "doors": {k: D(k) + G for k in DOORS}, "cross": [(X(a) + P[a][1] // 2 + G, X(b) + P[b][1] // 2 + G, n) for a, b, n in CROSSINGS]}))
