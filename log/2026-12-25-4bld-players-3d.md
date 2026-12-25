# 2026-12-25: 4x4 blind letter players, grouped algorithms, shorter scrambles, 3D cube in the drills

Owner: a 3D player for every letter; B and D (U2) shown in grouped normal notation; optimise the small-solve scramble; then the 3D cube.
- 4x4/blind.html: both tables are now one opening row per letter: moves grouped (U2 · 2R · 2F 2U 2F' · U' · 2F 2U' 2F' · U · 2R'),
  J Perm's alternative, notes, and a player from the letter's case (buffer piece pink; I/S/B/D also colour the partner, with why they
  trade). Checked: 46/46 starts as described, groups = the letter's moves.
- Small solves: pairs built from short pure 3-cycles found by search (`log/2026-12-25-4bld-comms.mjs`: 31,968 commutators, conjugates
  of 0-2 moves; 506/506 pairs per type re-run in the simulator). Mean scramble 60.0 → 35.8 moves; drills checker ALL OK.
- 4x4/blind-drills.html: Flat net / 3D cube in Small solves and Whole memo (two cubes as on Trace check).
- Browser at 390 px: blind page (all 48 rows opened, 46 players), drills, Yau, Meyer, Reduction: no errors.
