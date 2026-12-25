# Rules for coding agents: Avatar Uptown Waterloo

A side-scrolling browser game. Plain HTML, CSS and JavaScript, with SVG art built from template strings. No framework and no dependencies.

## Hard rules
1. The game must run by double-clicking `index.html`. That means classic `<script>` tags only: no ES modules, no bundler, no npm packages in the game itself.
2. Do only the task you were given. Do not reformat, rename or "clean up" other code.
3. Do not read `js/world.js` whole. It is about 1 MB and fills your context with artwork. Search for the name you need, then read about 80 lines around it.
4. Never break saved games. Do not rename or remove existing state fields.
5. Do not invent facts about real businesses, people or events. If a fact is not already in the repo or in the task, leave it out.
6. Do not commit or push. Show the diff and stop.

## Where things are
| File | Contents |
|---|---|
| `js/data.js` | Character art, colours, shop items (`UPTOWN_SHOP`) |
| `js/app.js` | Studio, `DEFAULT_STATE`, save and load, `window.GameAPI` |
| `js/world.js` | Everything in the walking world, inside one function wrapper |
| `js/multiplayer.js` | Play Together |

If `src/world/` exists, edit the files there and run `node scripts/build-world.mjs`. Never edit `js/world.js` by hand in that case.

## Names to search for in the world code
- `SPOTS`: doors on the street, `{ id, x, icon, label, game }`
- `nearest()` and `interact()`: what the E key picks and does. The table from `game` to its open function is inside `interact()`
- `INTERIORS`: rooms, each with `svg()` and `hotspots()`. A hotspot is `{ x, emoji, label, fn }`
- `enterInterior(id)`, `exitInterior()`, `frameInside(dt)`: room movement
- `NPCS`, `npcDialogBase(i)`, `npcRoutine(dt)`: townspeople
- `questSpots()`, `questBannerText()`, `handleQuest(qid)`: quests
- `MOMENTS`: one-time messages triggered by walking past
- `showModal(html)`, `closeModal()`, `toast(msg)`, `addCoins(n)`, `spend(n)`, `markDone(id)`, `sfx`: shared helpers. Use these, do not write new ones
- `frame(t)`: main loop. `dt` is in seconds

## Conventions
- Street x runs from 0 to 5300. The ground is y = 560. A room is 780 wide.
- State is `GameAPI.state`. Call `GameAPI.save()` after changing it.
- A new state field needs a default in `DEFAULT_STATE` in `js/app.js`.
- Animation must use elapsed time, never a fixed step per frame.
- Every `id` in `index.html` must be unique.
- A modal that starts a timer or loop must stop it by setting `modalCleanup`.
- `addCoins` shows its own message. If you call `toast` after it, yours replaces it.

## Before you say you are done
1. `node --check` passes on every JavaScript file you changed.
2. If `tests/smoke.mjs` exists, it passes.
3. If you changed anything visible and can take screenshots, take one at 1280x800 and one at 844x390, look at them, and fix overlaps or unreadable text.
4. List what you changed, and anything you could not check.
