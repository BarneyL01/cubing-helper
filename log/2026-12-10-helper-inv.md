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

## Rebuilt: three sets and two extras (same day)

The owner found 12 different-looking bases per helper too many and asked for an Orozco-style set. Searched families
`[T : [T Y^k T' , Z]]`: 8 per helper, each reaching all 18 letters (setups 0/1/2/3 = 3/4/6/5). Examples best to worst were shown
side by side with the rule; one set over all 102 pairs saved little, so the owner chose the 40 hard pairs only, the best set per
helper for those, and two extras (IU, VW). Replaced everywhere: `data/pair-inv.js` (40 rows + `INV_SETS`, `INV_EXTRAS`), the page
(sets, three bases each, hard pairs by setup length, extras, old exception list), Pair lookup's option (40 pairs only), Pair drill's
I N V mode (filters per set, extras, setup 0-2). Checks: `log/2026-12-10-pair-inv.mjs` (3-cycles, shorter than the rule, 3,000
whole solves), `log/2026-12-10-inv-drill-check.mjs` (exactly the 40 hard pairs, each uses its set, steps by simulation), Pair drill /
decide checkers ALL OK; browser at 390 px: no errors, no sideways scroll, runners draw, old-exception links open their pairs.

## Fallback with an existing Orozco set (2026-12-11)

Owner found the sets' moves tricky and asked which existing Orozco set is best letter by letter for the 40 pairs, and whether it is
always helper B. Measured all six (B, P, D, F, K, Q; 1st forwards, 2nd backwards, cancelled): best per pair is P 18, Q 16, K 14,
F 12, B 2 (ties counted); totals B 996, P 872, D 1036, F 968, K 952, Q 928. Simple rule without rotation: V in the pair → plain
Orozco, else helper P: 806 (best per pair of B/P/D: 798). Built as `fallback` in `data/pair-inv.js` (generator checks each as a
3-cycle), section `#fallback` on the Helpers I, N, V page, a line on Pair lookup, the drill's last step and a row in Which group?'s
fallback table. Browser at 390 px: no errors.

### Recheck: without helper P (same day)

Owner: helper P is not one of their helpers. Recomputed with B, D, F, K, Q only: B only 996, best of B/D (no rotation) 920, best of all
five per pair 800, rule "V → plain Orozco, P → helper D, else helper K (y')" 846 (20 pairs need y'). Fallback, page text, Pair lookup,
drill step and Which group? row changed to that rule. Also fixed the drill's last step (extra "[" with no setup; "helper d").
