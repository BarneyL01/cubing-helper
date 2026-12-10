# 2026-11-30: Trace check page (trace checker, worksheet, error log, Find the mistake)

Built from the owner's spec (learning research handover): the main failure is wrong targets while tracing; time is
lost checking coverage; a non-parity solve was once retraced as parity.

## Owner answers (Qig)
- Corner buffer: **C only** (Orozco / four-helper). Edges from U (M2).
- Twisted-in-place corner is listed by **the letter where white/yellow sits**, so direction is checked. Flipped edges: either letter.
- **New page** `3x3/practice/trace-check.html` (Practice section, after Pair drill; home quick link; link from Blind memo
  with the current scramble). Spec defaults kept: localStorage log with export/import; Parity toggle required.

## What was built
- `js/trace-check.js` (no DOM): walks the owner's letters as swaps with the buffer on the scrambled state (sticker
  level; corner stickers cycled clockwise), so any valid cycle break passes. First mistake per part (edges, flips,
  corners, twists, parity), codes `wrong-piece`, `wrong-sticker`, `bad-break`, `missed-piece`, `extra-letters`,
  `missed-twist`, `missed-flip`, `false-parity`, `missed-parity`; the right trace from the mistake (site rule: break
  into the first unsolved piece in letter order); Retry keeps the right letters. Parity from `bldPlan` (site memo).
  Worksheet: tiles per piece, "Not covered" line, targets = unsolved pieces (buffer always counts) − 1 + cycle breaks
  (minus 2 per listed in-place piece); parity line from the typed edge count. Live and Blank (real cube) modes.
  Find the mistake: one planted mistake, every item re-checked by the checker (exact type and step) or discarded;
  option to weight towards the top logged type.
- `js/trace-log.js` (no DOM): entries (check / real / drill), counts by type in the last 30 (checks + real solves),
  accuracy over the last 10 checks, mastery target (default 9 of 10, changeable), drills kept apart, export / import
  (a corrupt file changes nothing), clear with confirm. Key `cubing-helper:trace-log`; page state `cubing-helper:trace-check`.
- `js/bld-memo.js` now exports `EDGE_STICKERS`, `CORNER_STICKERS`, `stickerKey` (no change in behaviour).
- `css/trace-check.css`; `js/trace-check-page.js`; site-chrome v=25 on every page.

## Checker output (`node log/trace-checker.mjs`)
```
scrambles 3000: site memo passes 3000, twist/flip-list version passes 3000 (1931 with pieces in place), solved buffer at start 247, fewer than 7 unsolved corners 748
planted errors (flagged / tried): wrong-piece 3000/3000, wrong-sticker 3000/3000, bad-break 2887/2887, missed-piece 3000/3000, extra-letters 3000/3000, missed-twist 1334/1334, missed-flip 1053/1053, false-parity 1512/1512, missed-parity 1488/1488
drills 3000: wrong-piece 447, wrong-sticker 461, bad-break 370, missed-piece 450, extra-letters 460, missed-twist 204, missed-flip 159, false-parity 231, missed-parity 218
ALL OK
```
Also checked: expected target count = memo letter count and parity line = bldPlan parity on all 3,000; the log's
stats, export/import round trip and corrupt imports. Browser (390 px): no errors, no sideways scroll, log survives reload.

## Decisions
- "Extra letters" = letters after every piece is solved (or listed). A piece visited twice by mistake is caught earlier
  as a wrong piece.
- The buffer's own twist / flip at the end is not checked: it follows from the others.
- The worksheet's parity line uses the letters typed (not the true answer), so the Parity toggle still tests the owner.

## 2026-12-03: 3D cube on Trace check; turning buttons animate
- Trace check: "Flat net / 3D cube" switch above the scramble picture (saved as `pic` in `cubing-helper:trace-check`); the same
  switch sets the Find the mistake picture, whose cube is kept across redraws (tapping a letter does not reset the view).
- `js/cube-rotatable.js` (v=4): the y' / y / x2 / Reset buttons now turn the cube smoothly to the new view (quaternion slerp,
  320 ms, eased; instant with prefers-reduced-motion). A press during a turn starts from where it is going (two quick y = half
  turn); dragging stops a turn. setView / reset() stay instant. Shared by Blind drills, Cycle breaks, U2 pairs, 3-Style solves,
  How Orozco works and the theory runner (importers' versions bumped).
- Browser check at 390 px: switch, mid-turn frame differs from start and end, Reset returns to the start view, no errors.

## 2026-12-04: x and x' buttons on the 3D cube
`js/cube-rotatable.js` (v=5): buttons now y' · y · x' · x · x2 · Reset. x turns the cube like R (front face up), x' the
other way; both turn smoothly like the others. Checked on a solved cube in the browser: after x the top is green (the front),
after x' twice from there the top is blue (the back). Importers' versions bumped.

## 2026-12-10: timer on Trace check
Owner: check as many times as needed; the timer stops only on a correct check and records the time. Start: a Start timer button
(owner's choice). The running timer is saved with its scramble (survives a reload; a new scramble cancels it); each check while it
runs counts; the correct check is logged with `ms` and `tries` (`js/trace-log.js` keeps them). Mistakes view: "Timed traces"
(count, best, middle of the last 10, right on the first check) and a table of the last 10 (time, checks).
`node log/trace-checker.mjs`: ALL OK. Browser at 390 px: start, wrong check keeps it running, reload keeps it, correct check
stops and logs it, new scramble resets it, no errors.
