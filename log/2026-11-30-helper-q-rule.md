# 2026-11-30: helper Q in the picking rule, fallback note, Blind study plan

## Helper Q joins the rule (owner: "replace those where Q is best", then chose "rule part only")
Helper Q is shorter than the four-helper rule for 86 pairs, but only two groups follow a letter rule:
- **A pair with Q** (36 pairs): always helper Q, level 0. 28 shorter, 8 the same length, none longer.
- **Two of R, S, T** (6 pairs: RS RT SR ST TR TS): level 1, a back-face turn puts one in Q's place, no setup; 13 -> 10 moves.
The other 44 stay on the old rule; Pair lookup keeps showing helper Q as Option 2 for them (data/pair-q.js now 52 pairs).
Exceptions unchanged (owner: leave them for now); `best` and bufferMove still search the four helpers only.

`log/2026-11-18-pair-rule.mjs` (now with helper Q: `HA`, `GROUPS.Q`, `ROT.Q = x' y'`, `T.Q` from data/orozco-q.js, Q out of
the level-2 order): 42 rows changed, none longer, 118 moves saved over the 378 pairs. Corner moves per solve 40.8 -> 40.0,
rotations per solve 1.74 -> 1.86. Levels 0/1/2: 164/162/52 pairs (48/38/14% of a solve's pairs). 3,000 whole solves: ALL OK.

Updated: Which group? (rule text, level 0/1, 15 bases, x' y', worked example TV instead of QT, every-pair headers),
Pair lookup (How to remember), Pair drill (helper Q filter, level-1 text for R S T; old saved "all four" -> all five),
Helper Q page (which pairs are now in the rule), labels on Orozco / helper D / Small solves.
Checkers updated and passing: which-group-check (TV example; helper Q exactly for pairs with Q and two of R S T),
pair-drill-check (default pool 214), pair-decide-check (Q rotation), four-helper-drill-check (level 2 pool 52), pair-q.

## Fallback (Which group? #fallback)
Two plain commutators through one helper when a pair can't be worked out: level 2 plain Orozco (about 22 moves), pairs with
N helper F (N is B's twist letter), IN / NI helper K; exceptions plain Orozco 20-23. Rule: 13.5 for level 2. About 4 moves per solve.

## Blind study plan (3x3/bld/study-plan.html, own section "Study plan" first in Blindfolded; Home row)
Where you are (table), the order to work in (tracing, parity/coverage, execution, helper rule, words, 3-Style), one section
per area with what to do, a "move on when" check and links to the tools, a 30-minute session, and what is not built yet.
