# ✨ Spark Alchemy

A cozy little browser game about discovery. You start with four sparks —
**Spark, Water, Air, and Dust** — and combine them two at a time to unlock a
whole tree of cosmic and nature elements: stars, storms, planets, plants,
rainbows, galaxies, and more. **33 elements** in all, waiting to be found.

Everything runs offline. The recipe tree is hand-authored (no live services,
no accounts, no keys), and your discoveries are saved in your browser so they
survive a refresh.

## How to play

1. Open `index.html` in any modern browser — just double-click it, or run:
   ```
   # optional: serve it locally
   python3 -m http.server 8000
   # then visit http://localhost:8000
   ```
2. Tap an element in the **Discovered** panel on the right to drop it onto the
   board.
3. Drop a second element the same way, then **drag one element on top of the
   other**. If they have a recipe, they merge into something new.
4. Newly discovered elements pop up with a little celebration and join your
   panel. Try to find all 33.

Buttons: **Clear board** tidies the play area; **Reset all** starts you back at
the four sparks.

A few recipes to get you going:

- Spark + Dust → ⭐ Star
- Spark + Air → ⚡ Lightning
- Water + Air → ☁️ Cloud
- Cloud + Water → 🌧️ Rain
- Rain + Dust → 🌱 Plant
- Star + Star → 🌌 Galaxy

## Running the tests

```
node test.js
```

or, for the built-in test runner's nicer output:

```
node --test
```

## What "working correctly" looks like

- `node --test` reports **6 passing tests, 0 failing** (0 skipped). The suite
  checks that combining is order-independent, that every recipe references
  real elements, and — the key one — that **all 33 elements are reachable**
  from the four starting sparks. If the recipe tree ever had an unreachable
  element or a typo'd ingredient, that test fails.
- In the browser: dropping **Spark** onto **Dust** produces **⭐ Star**, a "New!"
  banner appears, and Star is added to the Discovered panel. Refreshing the
  page keeps everything you've found.

## Project layout

- `index.html` — the page and all styling
- `recipes.js` — element data and the combining rules (shared by game and tests)
- `game.js` — drag-and-drop, discovery, and localStorage persistence
- `test.js` — the automated checks
