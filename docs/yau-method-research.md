# Yau method (4x4): data gathered for a page (2026-12-10)

For the agent building the Yau page. The Reduction page already has a short Yau table (`4x4/index.html#yau`); this is the
detail behind a full page. Nothing is built here. Facts marked **checked** were run on our 4x4 simulator
(`log/2026-12-10-yau-check.mjs`, prints ALL OK; constants `YAU_*` in `data/four-by-four.js`). Read `docs/4x4-notes.md` first.

## 1. Sources

| Source | Read? | Gives |
|---|---|---|
| CubeSkills PDF by Feliks Zemdegs, "Yau Method for Solving the 4x4 Cube" (https://www.cubeskills.com/uploads/pdf/tutorials/intermediate-tips-and-yau-method.pdf) | Yes (text extracted) | Steps, history, hold, the 3-2-3 idea. No move sequences. |
| CubeSkills PDF "Yau5" (https://www.cubeskills.com/uploads/pdf/tutorials/the-yau5-method.pdf) | Yes | The 5x5 version (two F2L pairs before the last four edges), and storing the last cross edge early |
| speedcubing.org, "4x4 Yau Method Tutorial: 3-2-3 edge pairing" (https://speedcubing.org/pages/4-4-yau-method-tutorial-learn-3-2-3-edge-pairing) | Yes | The only page with 3-2-3 and last-cross-edge move sequences |
| tactilecuber.com, "4x4 Yau Method" (https://tactilecuber.com/other/4x4/4x4-yau-method/) | Yes | Cross on the left, the safe moves while the last centres are built, a worked last-cross-edge example, 3-3-2 |
| zeroplay.io, "4x4 Advanced: Yau Method" (https://zeroplay.io/docs/rubik/tutorials/4x4-advanced) | Yes (diagrams not rendered) | Steps, parity algorithms, notation key |
| Cubelelo blog (https://www.cubelelo.com/blogs/cubing/4x4-cube-yau-method-why-it-is-effective) | Yes | Steps, history, why it is faster (no moves) |
| Google Sites guide (https://sites.google.com/view/rubiks-cube-pare-website/4-by-4/yau-method) | Yes (images not rendered) | Steps, parity algorithms |
| J Perm, "4x4: How To Get Faster" (https://www.jperm.net/4x4/faster) | Yes | Steps, 4x4 speed guide, parity tips; says the four last-two-edges (L2E) algorithms are at the end of its video |
| J Perm, "Learn How to Solve a 4x4 in 10 Minutes (Full Yau Method Tutorial)" (KWOZHbDdOeo) and "4x4 Yau Method: 3-2-3 Edge Pairing (+ special cases)" (XfNVsSl30LQ) | Yes: owner pasted a summary of the first and the full transcript of the second (`docs/sources/jperm-yau-transcripts.md`, 2026-12-10) | Whole method, beginner pairing, 3-2-3 as a talk-through, nine example cases, parity and flip algorithms. Algorithms shown only on screen are not in the text. See section 9. |
| Speedsolving wiki "Yau method" (Yau, Yau4, Yau_method pages) | **No**: Cloudflare challenge (403), not worked around | Only search snippets |
| speedsolving2.fandom.com "Yau Method" | **No**: HTTP 402 | — |

## 2. The method (agreed by every source read)

Proposed in 2009 by Robert Yau (CubeSkills, Cubelelo). Same tools as Reduction, different order. Six steps:

| # | Step | Pieces | Notes |
|---|---|---|---|
| 1 | Two opposite centres | 2 centres | Usually white and yellow. Any opposite pair works. |
| 2 | Three cross edges | 3 paired edges | Around one of the two centres, in their correct relative positions. Leave the fourth open. |
| 3 | The last four centres | 4 centres | Without moving the three cross edges. |
| 4 | The last cross edge | 1 paired edge | Completes the cross. Held on the bottom or the left. |
| 5 | The remaining eight edges | 8 edges | Usually 3-2-3 pairing. The bottom layer is out of the working area. |
| 6 | 3x3 stage | rest | The cross is already done; start at F2L. Parity can still appear. |

The Speedsolving wiki folds step 4 into the centres step (search summary), so counts of five or six steps both appear.

**Why it is faster** (as the sources say it; none gives a number except Cubelelo's claim of "6x-8x" less pairing time, and J Perm's guide of about four
times a 3x3 solve): the cross is built during the centres stage; with the cross solved, no pieces are in the D layer during edge pairing, so 3-2-3 works,
cube rotations are avoided (Feliks: no z or x rotations in edge pairing), lookahead is easier, and the first F2L pair can be planned during the last pairing.

**Hold** (Feliks): hold the two solved centres on the left and right. Right-handed solvers put the cross edges on the left, left-handed on the right. Grip tip:
thumb on the front cross edge, middle finger on the back cross edge (third edge at bottom left) and do not let go while solving the last four centres.

## 3. Step 3, the restriction on the last four centres

The sources disagree on which moves are safe, because they use different holds. Checked for the hold in tactilecuber's guide (white centre on the left,
yellow on the right, cross edges front-left, back-left and bottom-left, open slot top-left):

| Keeps the L and R centres and the three cross edges (checked) | Breaks them (checked) |
|---|---|
| `U`, `R`, `Rw`, `3Rw`, `2R`, `2L` (each also `'` and `2`) | `L`, `Lw`, `D`, `Dw`, `F`, `B`, `Uw`, `2U`, `Fw`, `Bw`, rotations |

- tactilecuber: restrict turns to `U`, `Rw` and the left inner slice `l`; a "right triple layer turn" is `Rw` plus the inner slice (everything except the left side);
  never turn the left face; keep the missing cross edge at left-top. This agrees with the table (its `l` is our `2L`, its triple turn our `3Rw`).
- zeroplay.io: keep white on the bottom and use `Rw`, `Lw`, `Fw`, `Bw` for the first two centres; for the last four, wide moves through the open slot are
  fine. This is for a different hold (cross on the bottom) and was not checked.
- speedcubing.org: do not solve all four cross edges before the centres (a full cross restricts them). Build 1x2 bars as in the beginner method and
  keep the open slot where `U` or `U'` is needed.

## 4. Step 4, the last cross edge

- Feliks and Cubelelo: pair and place it; hold the cross on the bottom or the left. Yau5 notes an alternative: pair it before the last four centres and store it on the right.
- tactilecuber's worked example (no move letters beyond these): split the centres with `Rw`, bring the second wing across the working side, pair with `Rw'`, position with `U`:
  `Rw`, `U`, `R`, `U'`, `Rw'`, `U` (then `L` to align the cross edges with their centres). It says covering all cases is impractical. Not checked (needs the exact wing positions).
- speedcubing.org gives `Uw' L' U L Uw U R' F R F'` (steps: `Uw'` moves the matching wing across, `L' U L` takes the edge out, `Uw` restores the centres, `U R' F R F'`
  inserts it). **Checked: this does not solve a last-cross-edge case as written.** In the case it solves, all four bottom edges are already right and seven other edge
  slots are not, so it behaves as a pairing sequence. Do not put it on a page as "the last cross edge" without another source or the owner's own.

## 5. Step 5, 3-2-3 pairing

What the sources say:

- Feliks: do `Uw` or `Uw'` after the cross and centres, place three edge pairs around the cube so that undoing the slice makes three pairs, then use two of
  the F2L slots to pair the remaining five edges, two or three at a time.
- speedcubing.org: three groups of three, two, three. Sequences as written (cross on the bottom):
  - Three edges: `Uw'`, then for each edge find the matching wing of the front-left edge and insert the partner in the front-right slot, rotate `y'`, repeat three times, restore with `Uw`.
    Inserts: edge 1 `U' R U R'`, edge 2 `R U' R'`, edge 3 and restore `U' R U R' Uw`. As one sequence: `Uw' U' R U R' y' R U' R' y' U' R U R' Uw` (**checked**, below).
  - Two edges: `Uw' R U' R' Uw` (slice open, insert the partner with `R U' R'`, slice back). **Checked.**
  - The last three: "the same final-edge cycling and slice-flip-slice techniques from the beginner method"; no sequence, the page says it depends on which wings are opposite their partners.
  - Advice: look ahead before restoring each slice.
- zeroplay.io: first three with slice-flip-slice (an unpaired edge front-right, its partner on top, `Uw` brings them together); next two by storing one at the back; last three with
  `Dw` moves or flipping; a paired but flipped edge must be broken and re-paired.
- tactilecuber prefers 3-3-2: three edges with a `Dw` turn, three with `Dw'`, the last two with the double edge pairing method (no sequences).
- J Perm: do a slice move and line up three edges, then undo it; pair the rest using cycles; four L2E (last two edges) algorithms are at the end of the video (not on the page).
- Cubelelo and the Google Sites guide only name 3-2-3 and link videos.

**Checked** (cross on the bottom, started from solved; the case each move solves has unpaired edges, so these are real pairing moves):

| Sequence | Result |
|---|---|
| `Uw' U' R U R' y' R U' R' y' U' R U R' Uw` | The four bottom edges and every centre are right. The cube ends turned `y2` (two `y'`), so compare after `y2`. The case it solves has 7 unpaired edge slots. |
| `Uw' R U' R' Uw` | The four bottom edges and every centre are right. The case it solves has 3 unpaired edge slots. |

With one `y` and one `y'` the net turn is nothing and the same facts hold; with two of the same direction the cube is turned `y2` afterwards.

## 6. Parity

All sources say OLL and PLL parity are still possible and are solved as in Reduction (about half the time each, per zeroplay.io).

- OLL parity (one or three flipped top edges): `Rw U2 x Rw U2 Rw U2 Rw' U2 Lw U2 Rw' U2 Rw U2 Rw' U2 Rw'`. zeroplay.io and the Google Sites guide give the same sequence
  (the latter writes "make the face on the bottom at you" where the `x` goes, with R and L as two-layer turns). It is `OLL_PARITY` on our Reduction page. Do it once, then solve the top layer as usual.
- PLL parity (two edges swapped): zeroplay.io writes `r2 U2 r2 Uw2 r2 Uw2`, the Google Sites guide `2R2, U2, 2R2, u2, 2R2 u2`. **Checked:** the form with the inner slice `2R2` followed by
  `U2` swaps only the front-top and back-top edge pairs (4 stickers); the form with `Rw2` changes 24 stickers, including centres and corners. So a lowercase `r` there means the inner slice. It is `PLL_PARITY` plus `U2`.
- J Perm's tips: for PLL parity, force a U perm with solved corners if possible; avoid F and G perms with adjacent corners; force a Y perm with diagonal corners. For OLL parity, an OLL skip trick is only better if it is
  not slower than parity plus the OLL algorithm.

## 7. Conflicts and unknowns for the page

| Item | Status |
|---|---|
| Safe moves in step 3 | Only for the left-cross hold (checked). Other holds not checked. |
| Last cross edge moves | None usable (see section 4). The owner may have their own. |
| Last two edges (L2E) | Four algorithms on a J Perm video, not read. Our Reduction page already has a last-two-edges rule (pairing move, or flip then pairing; 16 cases checked) that may apply, but it uses `Uw'` and `F`, so it was checked for the Reduction case, not with a bottom cross. |
| "First 3 edges" examples, flipped edges, 6-2 pairing | Mentioned by sources (Speedsolving wiki has "3-2-3 and 6-2 Advanced Yau"), none read. |
| Half centres and freeslice | Named only (J Perm, zeroplay.io, Yau5); no content. |
| Speedsolving wiki Yau page | Blocked. If the owner pastes it, section 2 can be checked against it. |
| Hand preference and notation | Notation varies: `l` is the inner slice (our `2L`) in tactilecuber; zeroplay.io defines `Rw` as two layers. Our pages write `Rw` and `2R`, never `r`. |

## 8. Suggested page outline (for the building agent)

Phone first, tables for comparisons, no similes. A Yau page under Other puzzles › 4x4 (add to `MENU` in `js/site-chrome.js`, then Home row text), same layout as `4x4/meyer.html` (steps table, checked move tables,
`.nxn-player` under every algorithm, "Not built yet" list).

1. Steps table (section 2), with what each step restricts.
2. Hold and grip (section 2).
3. Step 3 safe moves table (section 3); the three-line "what each source says" can go in a collapsed note.
4. Step 5: 3-2-3 as three groups with the two checked sequences and a player each; say plainly that the last-three case and L2E are not built.
5. Parity: link to the Reduction page's algorithms rather than repeating them.
6. "Not built yet" and a source note (list in section 1; the page must say the Speedsolving wiki could not be read).

Questions for the owner: keep the last-cross-edge step as a description only? Use cross-on-left or cross-on-bottom as the default hold? Paste the Speedsolving Yau page or a video transcript (as with Meyer) to fill the L2E and special cases?

## 9. J Perm's two videos (owner paste, 2026-12-10)

Text is in `docs/sources/jperm-yau-transcripts.md`. Part 1 is a tool-written summary, part 2 an automatic transcript.

**Agrees with the other sources (checked where it is an algorithm):**
- Same six steps. White centre on the left, three white cross edges placed by the colour scheme (blue, orange, green, red with white on the left), then rotate so the three edges are on the bottom.
- Last four centres: keep the unsolved white-edge slot at the top; use triple-layer turns instead of rotations.
- Flip `R U R' F R' F' R`, OLL parity (`r U2 x r U2 r U2 r' U2 l U2 r' U2 r U2 r' U2 r'`) and PLL parity (`2R2 U2 2R2 u2 2R2 u2`) are token-identical to `FLIP`, `OLL_PARITY`, `PLL_PARITY` (r = Rw, l = Lw, u = Uw). **Checked** in `log/2026-12-10-yau-check.mjs`.

**New: the last cross edge, beginner way (summary, 05:22):** move pieces out of the bottom/white centre, bring top-layer edge pieces into the middle layer, align across horizontal slices to pair, swap with an unsolved edge, restore the centres, move the finished white edge to the bottom. No moves are given.
**New: beginner pairing for the rest (07:18), and last two pairs (07:22):** same slice-and-swap; at the end align the final four pieces across from each other (flip if needed) and pair them before restoring centres. J Perm says 3-2-3 is faster for advanced solvers.

**3-2-3 as talked through (part 2).** Slice with U (`Uw'`/`U` as in the video), pick a top edge, put its match in the slice so the slice back pairs them, pair as many as possible (3, then 2, then 3). Before each slice back, look at the edge about to be paired and insert its partner while taking the edge out ("preserve the edge").
Special cases the video names, in order:

| Case | What he does |
|---|---|
| An edge is already paired | Ignore it; no need to take it out. Slice and carry on. Four edges can pair in the first group, so 3-2-3 is not exact; put any unsolved top edge in the slice and continue with fewer edges. |
| Two swaps (red-blue / red-blue and green-red / green-red crossed) | Pair the first two, insert a random unsolved edge, `U2` to pair the other two (the orange-blue edge stays in the slice), then insert it again and slice back: four edges in one go. |
| The next piece you need is stuck in a pair you already made | Pair it, insert any other edge, slice back (one extra edge done), then continue. |
| One or three extra edges done by the first slice | Carry on as usual; only four edges (not five) remain at the end. |
| An edge was paired by the slice and sits in the way | Ignore it: if the last edge of the group replaces it, it preserves itself. Edges that solve themselves while slicing stay solved. |
| Matching piece is across the layer you want to leave alone | Take the other one out and insert it in front (or the back, without rotating), instead of turning `U2` to preserve it. |
| Last edge of a group is blocked (its piece sits next to the slot you cannot disturb) | Finish the slice with two edges, then go straight into the next group. |
| Last two edges, both in the top layer, across from each other | One algorithm on screen (not in the text); alternative: insert both into side layers, line up, flip, go back. |
| Last two edges, next to each other | "An O algorithm with wide R moves" (on screen only); the reverse of it when they are in the other order. |

**Update 2026-12-10:** the owner sent J Perm's four L2E algorithms; they are on the Yau page (see `docs/4x4-notes.md`). **Earlier, not identified:** the last-two-edges (L2E) algorithms. I **checked** wide Sune (`Rw U Rw' U Rw U2 Rw'`), wide antisune and the left-side forms: none keeps the centres, so the video's algorithms are not these. The page must not invent them. Ask the owner for the algorithms (video description or on-screen text).
