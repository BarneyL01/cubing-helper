# 4x4 notes (verified facts, decisions, open items)

Read this before changing the 4x4 pages. Everything marked "checked" is tested by `node log/2026-12-10-4x4-check.mjs`
(prints ALL OK); do not re-derive it.

## Owner decisions (2026-12-10)
- Pages: Reduction as the main method, Yau as a short "next step" table on the same page; Meyer (Roux-style) on its own page.
- Build a 4x4 simulator so every 4x4 algorithm and picture is checked like the rest of the site (no unchecked algorithms).

## Files
- `js/cube-nxn.js` — N×N sticker simulator. Doubled coordinates (4x4 layers -3, -1, 1, 3). Moves: R, Rw (two layers),
  3Rw, 2R (inner slice), lowercase r = 2R, x y z. The pages write **Rw and 2R, never r** (sites disagree on r).
- `js/cube-nxn-draw.js` — isometric U/F/R picture, outlines; white top, green front.
- `js/four-by-four-page.js` — fills `.nxn-pic` pictures (`data-alg`, `data-marks` = changed | centres | front) and
  `code[data-from]` from `data/four-by-four.js`.
- `data/four-by-four.js` — every 4x4 algorithm used on the pages. `log/2026-12-10-4x4-check.mjs` — all checks.

## Checked facts
| Item | Algorithm | Checked effect |
|---|---|---|
| Simulator, N = 3 | — | agrees with `js/cube-sim.js` on 300 random algorithms |
| Centre move | `Rw U Rw'` | front centre top-right ↔ top centre front-left; bottom, left, right centres and the left block untouched |
| Centre move | `Rw U2 Rw'` | front centre right column ↔ top centre left column |
| Last two centres | `Rw U2 Rw' U2 Rw U2 Rw'` | right columns of the top and front centres swap |
| Pairing move | `Uw' R U R' F R' F' R Uw` | keeps centres; pairs the halves in the top of the front-left and front-right slots |
| Flip move | `R U R' F R' F' R` | swaps the two halves of the front-right slot; every other pair stays paired |
| Last two edges | rule | all 16 arrangements: top halves look the same → pairing move, else flip move then pairing move |
| OLL parity | `Rw U2 x Rw U2 Rw U2 Rw' U2 Lw U2 Rw' U2 Rw U2 Rw' U2 Rw'` | flips the front top edge pair, keeps F2L and centres, **but also moves/twists the two front top corners and swaps the left/right top edges** |
| Pure OLL parity | `2R2 B2 U2 2L U2 2R' U2 2R U2 F2 2R F2 2L' B2 2R2` | flips only the front top edge pair (4 stickers), nothing else; keeps both Roux blocks |
| PLL parity | `2R2 U2 2R2 Uw2 2R2 Uw2` then `U2` | swaps only the front-top and back-top edge pairs; keeps both blocks. Without the U2 the top layer is also turned a half turn |
| Edge 3-cycle | `2R U R U' 2R' U R' U'` | moves three edge halves only (UF right → UB right → FR lower → UF right); no centres, corners or left block |
| Meyer hold | `y` | in this hold the pairing and flip moves keep the left block (block at the back) and the centres |

## Meyer (Roux-style) — what is known
- From the Speedsolving wiki via search summaries only (the page itself is blocked from here): Richard Meyer; steps = two
  opposite centres, a 1x3x4 left block, the last four centres, the remaining edge pairs, then Roux (second block, CMLL,
  last six edges). A variant (named after Shadowslice on the wiki) builds the right block before the last centres.
- Built on the page: step table with Roux equivalents, centre moves (checked to keep the block), parity in the last six
  edges (pure OLL parity, PLL parity + U2; both keep both blocks and the CMLL corners).

## Open: Meyer edge pairing
Tried and **not** good enough (all on the simulator, scripts were scratch, results recorded here):
1. The Reduction pairing move as normally held breaks the left block.
2. Held with y it keeps the block, but with only U and F as setups the bottom-left / bottom-right halves cannot be reached:
   20 of 20 realistic test cubes ended with 2–5 unpaired edges.
3. The edge 3-cycle with setups of up to 2 moves from U, R, 2R, 2L: 14 of the 18 free halves reachable by U/R setups, all
   18 with 2R/2L setups, but a greedy pairer (with one-step lookahead) left 2–5 edges unpaired on most of 200 test cubes. It
   works in principle (3-cycles reach every even arrangement) but needs blindfold-style planning, not a learnable method.
4. No sequence of up to 6 moves from R, U, 2R, Rw pairs an edge while keeping the block and centres.
Update 2026-12-10 (later): the owner pasted the wiki's Meyer page and the transcript of Kian Mansour's Meyer video. What they
gave and what was checked is in `log/2026-12-10-meyer.md` and on `4x4/meyer.html`. In short: the video pairs edges with the block
on the **bottom, back three rows** (not the y hold tried above); there U, 2U, 3U, Uw, 3Uw (the "triple U") and F keep the block, the
inserts `R U' R'`, `F' U' F`, `F R U' R' F'` and the flip keep it and the centres, and `x y` takes that block back to the left
(all checked, constants `MEYER_*` in `data/four-by-four.js`). Tries 1-4 above did not use those setups. Still open: a table of which
setup/slice/insert pairs each case (the video shows examples, not a list).

## Move players (2026-12-10)

- Owner asked for a 3D model on the 4x4 algorithms: plays the algorithm, always shown (not behind a button).
- One `.nxn-player` per algorithm (Reduction 8, Meyer 12 incl. the video's inserts, flip and x y): centre moves (from solved), pairing move and flip + pairing (from the case), OLL parity,
  pure OLL parity, PLL parity + U2 (from the case), and on Meyer the edge 3-cycle (from solved). They replaced the still
  pictures of those algorithms; the four notation pictures are still pictures.
- `js/cube-rotatable.js` now takes `size` (4) and `turnOf`; positions are cubie units (the simulator's doubled coordinates / 2).
- `log/2026-12-10-4x4-players-check.mjs`: every case player ends solved, and the 3D turn of each of the 21 moves used puts
  every sticker where the simulator does.
- Owner (2026-12-10): every player starts at the situation the moves solve, not from solved; `data-only` greys the pieces that
  do not matter (checked by the players checker, which fails on a player without `data-before`).

## Meyer pairing table (2026-12-10, ours)
- Owner asked to fill the gap by simulation. Built: one-edge-at-a-time pairing in the bottom-back hold (`MEYER_PAIRING`,
  `MEYER_ANCHOR` in `data/four-by-four.js`, section `#pairing-table` on `4x4/meyer.html`). Checked by
  `log/2026-12-10-meyer-pairing.mjs` (16 places, 2,000 whole cubes, ~125 moves). Facts: two halves of one edge in one slot always
  match (no in-slot flip case); the back slots need a 3Uw conjugate (`3Uw R U R' 3Uw'`, `3Uw2 R U R' 3Uw2`). It is not the video's 3-2-3.

## Yau data (2026-12-10)
Gathered for a future Yau page: `docs/yau-method-research.md` (sources, what each says, conflicts, checked facts, suggested outline) and
`log/2026-12-10-yau-check.mjs` (constants `YAU_*` in `data/four-by-four.js`). Checked: with the cross on the left (FL BL DL, open slot UL) the
turns U, R, Rw, 3Rw, 2R, 2L keep the L and R centres and the cross; the 3-2-3 sequences `YAU_323_THREE` and `YAU_323_TWO` keep the bottom edges and
every centre; speedcubing.org's "last cross edge" sequence does not solve a last-cross-edge case. Not read: the Speedsolving wiki (Cloudflare).

## Yau page (2026-12-10, built)
Owner answers: cross on the bottom; last cross edge and 3-2-3 = ours by simulation; last two edges = wait for J Perm's (owner sends).
Checked by `log/2026-12-10-yau-tables.mjs` (shared helpers `log/yau-lib.mjs`):
- Last cross edge: hold the open slot at the front. The **left half** (DF-left wing; in the front-left top it shows green front, white left)
  must be the one in the top of the front-left slot: with the other half there, many partner places have no short solution. Then the
  partner rows are exactly the Meyer rows (+ PAIR or FLIP PAIR) and `F` finishes; partner below it in the same slot: `F'`. 17/17 places
  each, 2,000 cubes, mean 20.6 moves, max 35.
- 3-2-3: pairs made while the slice is open are split by closing, and pairs made by closing are split by the next opening, so middle-layer
  pairs go to the top before opening (`R U^k R'`, dropping an unpaired top edge). Inserts change only the front-right column and the top
  (back-right rows also the back-right column; never drop a finished pair there). Over 2,000 cubes: 63% reach two edges or none by slices
  alone; with the pairing table for the rest all pair; ~56 moves vs ~109 with the table alone.
- PAIR, FLIP, the Meyer inserts and the Reduction last-two-edges rule (16/16) all keep the full bottom cross.
- Tried and dropped: inserting while closed and opened alternately (about 40-50% reach two edges); rotations only, no lifting (stalls
  after the first slice).

## 4x4 blindfolded (2026-12-10)
`docs/4bld-guide.md` (how to do 4BLD from the owner's 3-style: what transfers, wing and centre bases, parity, what is not established) and
`log/2026-12-10-4bld-check.mjs` (`--search` re-runs the commutator search). Checked: all 378 corner commutators of the pair rule move only three corners
on a 4x4; pure wing and centre 3-cycles exist as 8-move commutators (536 and 636); the pure OLL parity above is a two-wing swap. Not built: any 4BLD page or drill.

Update 2026-12-10 (J Perm Yau videos): the owner pasted a summary of J Perm's full Yau tutorial and the 3-2-3 transcript, saved in `docs/sources/jperm-yau-transcripts.md`; findings in `docs/yau-method-research.md` section 9. His parity and flip algorithms equal `OLL_PARITY`, `PLL_PARITY`, `FLIP` (checked). Still missing: his three last-two-edges algorithms (shown on screen only; wide Sune/antisune do not keep centres). Yau page still not built.

## Yau last two edges (2026-12-10, built)

The owner pasted J Perm's four L2E algorithms. Checked (`log/2026-12-10-yau-tables.mjs` section 7):
- All four keep the full cross and the centres (the `x'` one after a closing `x`). Corners and other top edges move.
- Both loose edges on top, front+back: 16 arrangements, 8 each for alg 1 (the two left halves are the same edge) and alg 2 (front-left
  with back-right). Front+right: 8 each for `Rw2 D Rw' U2 Rw D' Rw' U2 Rw'` (front-left with right-front) and
  `Rw U2 Rw D Rw' U2 Rw D' Rw2` (the two halves at the front-right corner). Each rule picks the only algorithm that works.
- Alg 1 also swaps the back-right slot's two halves (that edge stays paired, flipped).
- Whole step from any two loose edges (448 placements): lift each loose middle-slot edge with `R U R'` (cube turned so it is front-right,
  top turned so the back top edge is paired), U turn, rule, algorithm: all paired, mean 12.9 moves, max 17.

## 4x4 blind (2026-12-25)
- Method U2 + r2 + Orozco corners; sources and every table in `docs/4bld-research.md`; our checks in `log/2026-12-25-4bld-check.mjs`.
- Wing letters on the site are the r2 lettering (A = UBr). Official Speffz (A = UBl) is shown only as a reference column.
- Checked: 506/506 wing pairs and x-centre pairs (blind-solver and J Perm centre setups), wing parity after any single letter, Ra-perm +
  `CORNER_EDGE_FIX` moves only the two corners, 2,000 whole solves (our memo engine `js/four-bld.js`, scrambles of 40 moves incl. wide and
  inner turns). Our x-centre memo takes the cube as it is: mean 19.6 letters (solvers pick the best hold: about 15).
