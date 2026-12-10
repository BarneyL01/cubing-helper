# 2026-11-29: helper Q in Small solves; U2 pairs drill

- Blind drills › Small solves / Tracing: corner method "Orozco with helper Q (x' y')" (`?corners=orozcoQ`). Planner
  `js/orozco-q.js` (memo from C; letters written as seen after x' y'; B / N Orozco's twist in its seen form; odd count: rotate
  back, last letter plain Orozco, Ra). Checked by `log/2026-11-28-orozco-q.mjs` (its last check: the module plans 500 whole
  solves, all solved). The moves table shows only the seen form for helper Q letters.
- The U2 family: `[R D^k R' , U2]` (and halves swapped) never moves the buffer's corner; the setup carries the buffer into
  the base. With any-face setups up to 4, it is shorter than what is used now (rule or helper Q option) for 126 pairs
  (setup moves 1/2/3 = 20/88/18; saves 1/2/3+ = 58/38/30); exceptions left out. All 378 pairs are possible with it alone
  (mean 11.6 moves vs 11.1 now). Helper Q alone (one commutator per pair, buffer-still setups ≤ 3) covers only 328 pairs;
  helper Q or U2 whichever is shorter: 11.3. `data/u2-pairs.js` from `log/2026-11-29-u2-pairs.mjs --write` (pure 3-cycles;
  the base cycles the setup's spots).
- Blind drills mode "U2 pairs" (`?mode=u2`, `js/u2-drill.js`, state `cubing-helper:u2-drill`): 1-3 U2 pairs per corner
  scramble, filter by setup length 1 / 2 / 3; answer shows each pair's commutator, moves vs now, and where the setup puts
  the buffer and the letters. Scrambles from `js/three-style-trainer.js`; checked by `log/2026-11-29-u2-drill-check.mjs`
  (1,321 scrambles over every filter and pair count: memo = the pairs, U2 commutators solve them).
- Later the same day: explanation page `3x3/bld/u2-family.html` (Any pair section, "U2 family"): why it works (Orozco's base vs the U2 base, see-through cubes), the three bases (B → D → O / H / L; D picks the bottom spot as in Orozco), I → U worked example with pictures, all 126 pairs grouped by setup length (pair rows with 'now N · saves N'), link to the drill. The drill links back.
- Two sets (owner chose helper Q + U2 over Orozco B + U2): `data/q-u2-pairs.js` from `log/2026-11-29-q-u2.mjs --write`: one
  commutator per ordered pair, the shorter of helper Q `[U F U' , B^k]` (x' y' view) and U2 `[R D^k R' , U2]` with any-face
  setups up to 4 (U2 214 pairs, Q 164; setups 0/1/2/3/4 = 6/60/228/66/18; against now: 170 shorter, 126 same, 82 longer).
  Measured before choosing (corner moves per solve): B + U2 38.0, Q + U2 37.7, now 39.0. Planner `js/q-u2-plan.js` (twisted
  corners letter by letter, odd last letter plain Orozco + Ra): 3,000 / 3,000 whole solves. Blind drills corner method
  "Two sets: helper Q + U2" (`?corners=qu2`, moves table with set and commutator, links to the pair). U2 family page section
  "Two sets" (`#two-sets`): all 378 pairs by first letter, `#two-XY` opens that pair.
