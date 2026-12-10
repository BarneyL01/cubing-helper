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
