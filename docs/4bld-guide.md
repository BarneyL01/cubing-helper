# 4x4 blindfolded (4BLD) for someone who can do their own 3-style (2026-12-10)

Written for the owner, and for an agent that may later build 4BLD tools. Assumption: corners are done with the current 3-style
(Speffz letters, buffer C, the four-helper rule on Pair lookup). Nothing is built on the site for 4BLD.

How much to trust each part:
- **Checked** = run on our 4x4 simulator by `node log/2026-12-10-4bld-check.mjs` (add `--search` for the commutator search; prints ALL OK).
  Pieces are tracked by identity, so wings and centres are told apart.
- **Sources** = from a page I could read, or only from a search snippet (said each time).
- **Not established** = no readable source and not derived here. These are listed in section 8; do not build on them.

## 1. The short version

A 4x4 has 8 corners, 24 wings (edge pieces) and 24 centre pieces (Wikipedia: "8 corners, 24 edges and 24 centres"). A 4BLD solve is three
solves in one memo: corners, wings, centres. Each is done with 3-cycles (commutators) and a few parity fixes.

| Part | Pieces | Method | New for you? |
|---|---|---|---|
| Corners | 8 | Your 3-style, unchanged | No (checked, section 2) |
| Wings | 24 | 3-cycle commutators using an inner slice, with setups | Yes: section 4 |
| Centres | 24 | 3-cycle commutators using inner slices, with setups | Yes: section 4 |
| Parity | | A wing swap, and a corner swap that also swaps wings | Section 5 |

## 2. Your corners work on a 4x4 as they are (checked)

All 378 corner commutators of your pair rule (`data/pair-rule.js`, moves as held) and all 378 of the 3-Style (ours) table move exactly three corners and
nothing else on a 4x4: no wing and no centre piece moves. So the corner part of a 4BLD solve is the corner part you already do.

## 3. Lettering for wings and centres (ours: no standard was found)

The sources I could read give no common lettering for wings and centres (one search result says wing letters are per solver). This one reuses the
Speffz corner letters you know, so there is nothing new to learn. Checked: each rule below is a one-to-one match with the 24 letters.

| Piece | Letter X means |
|---|---|
| Centre X | The centre piece on the same face as corner sticker X, next to that corner |
| Wing X | The wing next to corner sticker X's corner, on the edge that points away from the face X is on (the edge that leaves the corner at a right angle to that face) |

Examples, all at the corner whose stickers are C (top), J (front) and M (right): centre J is the front-face centre piece next to it and centre M the right-face
piece. Wing C is the wing next to it on the edge that runs down from the corner; wing M is the wing next to it on the edge that runs left, away from the right face.

Notation below: `A > B` means the piece at A goes to B's place. A commutator `A > B > C` sends the piece at A to B, B to C and C back to A.
Memo reading is "buffer, first target, second target", so a commutator whose cycle starts at the buffer solves the pair "first second".

## 4. Wings and centres: bases and setups, like your corners

All of these are pure 3-cycles (checked): only the three named pieces move, no corner, no other wing and no other centre. The notation is the
site's: `2R` is the inner slice next to R; `Rw`, `r` are not used.

**Wing bases** (an outer turn against a conjugated inner slice; the slice amount picks the third letter, like D / D' / D2 in Orozco):

| Commutator | Cycle (from C) | Pair with buffer C |
|---|---|---|
| `[R , U 2R U']` | C > Q > P | QP |
| `[R , U 2R' U']` | C > Q > R | QR |
| `[R , U 2R2 U']` | C > Q > O | QO |

Each has a reverse (swap the two halves). `[R , U 2R2 U']` uses only a half-turn of the slice, so it is the one with no quarter turn of an inner slice.
Other forms found: the same shape with `D` or `F` in place of `U`; with the slice as the outer part (`[2R , U R' U']`); 32 forms in all, 536 different wing 3-cycles at 8 moves.

**Centre bases** (every move an inner slice except one outer turn):

| Commutator | Cycle (from M) | Pair with buffer M |
|---|---|---|
| `[R , 2U 2R 2U']` | M > N > V | NV |
| `[R , 2U 2R' 2U']` | M > N > B | NB |
| `[R , 2U 2R2 2U']` | M > N > T | NT |

44 forms, 636 different centre 3-cycles at 8 moves. These use quarter turns of inner slices (`2U`, `2R`); you dislike M, and this is the same kind of move, so expect
to look for half-turn versions later (not searched).

**Reach with setups** (checked, `--search`): a pair is `[setup : base]` with a setup of up to three turns of R, U, D, F and any base above.

| Buffer | Ordered pairs reached | Mean moves |
|---|---|---|
| Wing C (any wing is the same) | 440 of 506 (87%) | 10.1 |
| Centre J or M (front or right face) | 394 of 506 (78%) | 9.7 |
| Centre A (top face) | 366 of 506 (72%) | 10.1 |
| Centre Q (back face) | 314 of 506 (62%) | 9.8 |

The rest need longer setups, turns of L or B, or other bases. Reasonable first choices: wing buffer C and centre buffer M or J.
The numbers are for the commutators found; no solver for the full tables was run, and no 4BLD pair table exists on the site yet.

## 5. Parity

What is checked, by piece:
- A quarter turn of an outer layer changes the parity of corners and of centres, not of wings. A quarter turn of an inner slice changes the parity of wings only.
- Corner parity and wing parity are independent: all four combinations occur in random sequences. So a solve can need a corner fix, a wing fix, both or neither.
- **Wing swap** (two wings, nothing else visible): the "pure OLL parity" on the Reduction page `2R2 B2 U2 2L U2 2R' U2 2R U2 F2 2R F2 2L' B2 2R2` swaps exactly two wings
  and moves no corner. So does Lucas Garron's wing parity read with `r` = `2R` and `l` = `2L` (the inner slices): `2R' U2 2R2 U2 2R U2 2R U2 2R2 2L U2 2R' U2 2R U2 2L' U2` (from his r2 page, quoted in a search result; the page
  itself gave HTTP 503). Both move four centre pieces among same-colour pieces, which is not visible.
- **Corner swap** (a 3x3 Ra or T perm): swaps two corners and also two pairs of wings on a 4x4 (checked). So after a corner fix the wings are not where the memo says.
- One parity algorithm from `sirwaffle.com` (a personal list), read with `r` = `2R` and `l` = `2L`, changes centre colours, so it is not used here.

From sources, not checked:
- Garron: when an odd number of pieces have to be shot, parity is "easily dispensed with by shooting an extra piece that is identical to the buffer" (search snippet).
- A tutorial snippet says a centre parity can occur with an odd number of centres memorised, and that U2 fixes it in the U2 centres method.

**Not established:** how solvers account for the wing change of a corner swap in the memo, when each parity occurs, and the centre parity rule. See section 8.

## 6. Order and memo

Sources (snippets of forum threads; those threads could not be opened): memo is usually letter pairs; one solver stores centres and wings as image pairs and corners as an
audio loop; common method choices are "centres with commutators, wings with r2 or commutators, corners with 3-style or Old Pochmann". The M2/R2 history page (cubinghistory.com) says
Erik Akkersdijk applied M2 to 4x4 edges, and gives Pochmann's 4x4 edge method (`r` half turns, buffer DFr).

Checked: the corner commutators and the wing and centre bases above are pure, so they do not disturb each other: corners, wings and centres can be executed in any order. Only parity
algorithms change other pieces, so the order matters around them.

Suggested flow (ours, not from a source): memo corners as now, then wings from buffer C, then centres from buffer M; execute corners, wings, centres; decide parity before the wing
and corner parts. A solve has about 7 corner targets, up to 23 wing targets and up to 23 centre targets, so expect roughly three times the memo of a 3x3 (our estimate).

## 7. Other methods in the sources

| Method | What it is | Source |
|---|---|---|
| r2 / M2 style | Wings by setup moves and an inner-slice half turn (r2) with a fixed buffer; corners by 3-style or Old Pochmann | cubinghistory.com M2/R2; Garron's r2 page (snippet) |
| U2 centres | Centres by setups and U2 | Speedsolving thread (snippet) |
| Commutators for all three | What this guide follows | Speedsolving threads (snippets) |
| K4 | A direct 4x4 solve, not blindfolded | Wikipedia |

Records (Wikipedia): single 51.96 s (Stanley Chapel, 2023), mean of three 59.39 s (2025).

## 8. Not established, and what would settle it

| Question | Needed |
|---|---|
| How to fold a corner swap's two wing swaps into the memo | A solver's description, e.g. Noah Arthur's 4BLD tutorial (Speedsolving thread, not readable from here) |
| Centre memo: pieces of one colour are interchangeable, so which piece is "the target" | Same |
| Wing and centre parity: when it occurs and the fix for each | Same, or the Speedsolving wiki "4x4x4 Blindfolded" page (Cloudflare 403) |
| Half-turn versions of the centre bases | A search with `2U2`, `2R2` only (not run) |
| A full pair table for wings and centres | Build it like `data/pair-rule.js`: not built |
| zodzhao's 4BLD PDF (3-cycles for centres, M2 for edges, Old Pochmann corners) | The link returned 404 |

Questions for the owner:
1. Use the proposed lettering in section 3, or paste a lettering you prefer?
2. Is a quarter turn of an inner slice acceptable, or only half turns (r2)?
3. Do you use M2 for edges on a 3x3? If yes, wings with r2 is the natural next step and the base `[R , U 2R2 U']` is the closest to it.
4. Build 4BLD pages (a pair table and a drill like Pair drill) once the missing rules are found?

## 9. Sources

| Source | Read? | Used for |
|---|---|---|
| Wikipedia, Rubik's Revenge | Yes | Piece counts, records, K4 note |
| cubinghistory.com, M2/R2 | Yes | History of r2 and M2 on 4x4 |
| sirwaffle.com, 4BLD algs | Yes | A personal algorithm list (U2 and r2 algorithms, one parity fix) |
| Lucas Garron, "General r2" (cube.garron.us/BLD/r2/r2.htm) | No (HTTP 503) | Wing parity algorithm, quoted from a search result |
| Noah's 4BLD Tutorial, other Speedsolving threads and wiki pages | No (Cloudflare 403) | Search snippets only |
| zodzhao.github.io/res/4bld.pdf | No (404) | Search snippet only |
| YouTube 4BLD tutorials | No | Titles only |
