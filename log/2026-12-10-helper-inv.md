# 2026-12-10 Helper I / N / V option on Pair lookup

Owner asked how to dissolve the exceptions and shrink level 2 (I and V the problem, later N too), and whether a different buffer helps.

- Permanent buffer change: no gain (turn the cube and the hard letters are I, N, V as seen again).
- Floating buffer (after C's cycle closes, turn so B / D / A is the buffer): rough model 35.3 -> 32.2 corner moves per solve, mostly
  saved cycle breaks; level 2 barely changes. `log/2026-12-10-float-buffer.mjs` (twists/parity not modelled).
- No 8-move commutator with the buffer contains I, N or V; 9-move ones (one turn + an 8-move commutator) do.
  `log/2026-12-10-i-v-helpers.mjs` measured I and V groups: exceptions 8 -> 0, level 2 52 -> 28.
- Built (owner: L and B fine, all pairs with I, N or V, add to Pair lookup): `data/pair-inv.js` from
  `log/2026-12-10-pair-inv.mjs --write`; 102 pairs, setups 0/1 = 72/30, all shorter than the rule (1310 -> 978 moves);
  3,000 whole solves with the option wherever it exists: all solved. Pair lookup (`js/pair-lookup.js`) shows it as
  "Option: helper I / N / V" with how to read it, the cancelled moves and the pair row (pictures, steps, cube runner).
  Browser check at 390 px: no console errors, no sideways scroll.
- Not changed: the picking rule, Which group?, Pair drill, Blind drills.

## Page and drill (same day)

Owner: one page under Orozco helpers after Helper Q; drills for these; 3D models starting at the unsolved case, with the
see-through cubes before them explaining what the model shows.
- `3x3/bld/orozco-inv.html` + `js/orozco-inv.js`: why; how to read the pictures; worked example B → I (open); per helper I / N / V:
  "No setup (the bases)" and "One setup move" lists; each pair opens to three see-through cubes (pair, after the setup, after the
  turn with the 8-move commutator's arrows) and a 3D runner (parts Setup / Turn / Commutator / Undo turn / Undo setup) starting at
  the case; the 8 exceptions table. Menu: Orozco helpers › "Helpers I N V" (7th page). site-chrome v=29 on every page.
- Data gained `turn`, `base8`, `afterSetup`, `afterTurn` (checked in `log/2026-12-10-pair-inv.mjs`).
- Pair drill: third mode "I N V" (`?mode=inv&pair=BI`), own filters and state; `log/2026-12-10-inv-drill-check.mjs` checks the
  steps for all 102 pairs (positions by simulation, moves, pool, no repeats). Pair drill / decide / which-group checkers still ALL OK.
- Browser at 390 px: page and drill, no console errors, no sideways scroll; runners draw.
