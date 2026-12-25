# 4x4 blind research: what could be read (2026-12-25)

Answers `docs/4bld-research-brief.md` as far as this build environment can. **Most of it is still open**: the pages that hold the r2 / U2 tables
(Speedsolving wiki M2/r2 pages, the Speedsolving 4BLD tutorials) are behind a Cloudflare challenge (HTTP 403, not worked around), ruwix.com returned a
bot check, and the two Google Docs found are not 4BLD method guides. Nothing below is filled in from memory. Our own checked facts are in `docs/4bld-guide.md`.

## What was found (with sources)

| Q | Finding | Source |
|---|---|---|
| 1 Method choices | Only search snippets: r2 for wings and U2 for x-centres are the standard execution moves; 3-cycles (commutators) first appeared in 4x4 blind discussions (Chris Hardwick, 2005) and Daniel Beyer used them on 4BLD from late 2006; UF and UFR became the usual 3x3 buffers. One forum snippet: 440 centre commutators per centre type and 506 for wings; popular wing buffers UF / UFr, centre buffers Ubl / Ub (one source, snippet only). | cubinghistory.com/BlindfoldSolving/Methods/3Style (read); Speedsolving thread "Intuitive 3-style as a beginner blind method" (snippet, not read) |
| 2 Lettering | **Not found.** A memo-checker form (csclub.uwaterloo.ca/~krmatthe/4x4x4.cgi, read) has blank fields for corner, wing and x-centre schemes and buffers: no values. A visualiser (calixtang.github.io/posts/bld_explorer, read, 2024-06-01) names pieces by face plus position, lowercase for inner slices ("Ufr = the centre closest to the UFR piece on a 4x4"); Speffz is only a planned feature there. One snippet says it does not matter which lettering is used. | as listed |
| 3 r2 wings | One snippet only (Speedsolving wiki M2 page): r2 is the wing counterpart of M2, buffer DFr, most r2 targets reuse M2 algorithms with the slice swapped. The memo form offers "use r2 or l2 for wings and account for swapped r/l-slice targets in memo". No table. | snippets; csclub form (read) |
| 4 U2 centres | Same form: "use U2 for x-centres and account for swapped U-face targets in memo". A snippet from a Speedsolving 4BLD tutorial: an odd number of centres to memorise is fixed by a U2. No table. | csclub form (read); snippet |
| 5 Parity | A wing-parity helper `l' U2 l' U2 F2 l' F2 r U2 r' U2 l2` (a shared spreadsheet; a forum post says it is **not centre-safe**, so it suits centres-first solves). A Speffz memo thread gives `3Lw' U2 l2 U2 M U2 l U2 l' U2 r U2 l' U2 l' U2 Lw` (snippet). Sources use lowercase l and r as the inner slice in some places (`2R2 U2 2R2 Uw2 2R2 Uw2` forms elsewhere). **Not run in our simulator yet.** | search snippets only (spreadsheet and thread not readable) |
| 6 Order | Not found. | |
| 7 Memo | Reading of a Google Doc "New_xcenters_memo" (read): trace x-centres clockwise starting from the same piece on every face, notice **solved x-centres as shapes** (dot, L, line, diagonal, whole face) instead of tracing them, use numbers for single solved dots, pre-moves to turn shapes to the wanted orientation, and encode two targets with one letter. The author says that in 4BLD there are more solved centres, so you switch between shapes and plain tracing, and that the saving in memo time is not clear. | docs.google.com/document/d/16H65mwUz1v00UOs54B0jMYtWHJmNKwal4IefUVeaCDQ (PDF, text extracted) |
| 8 Commutators | Not found beyond counts (above). | |
| 9 Notation | Lowercase `r` / `l` is the inner slice in the sources that use it; some forum posts use `Rw` for two layers. Convert: r = 2R, l = 2L (one layer), Rw = two layers. Not verified per source. | |

## Read but not about 4BLD
- Google Doc "Triforce (MDC Aug 2021)" (docs.google.com/document/d/1AMvJgn0LJtQPxu60iOpQsw4UVaBQJj2hoWsjRF7QyCc): a speedsolve method for 4x4. Contains `m' U2 m` (rotates F centres 180 degrees and cycles 3 edges), the PLL parity fix `R2 u2 R2 u2 R2`, and the statement that the PLL parity alg swaps the UF and UB edges with the uF and uB centres. Not blindfolded.

## Still needed (what would settle it)
1. Text of the Speedsolving wiki pages "M2", "r2" (or "4x4x4 Blindfolded") and the Speedsolving 4BLD tutorials (Noah Arthur, Daniel Sheppard, "Tutorial - Freestyle 4BLD center solving"): **the owner can paste them** (as was done for Meyer and Yau).
2. A Speffz table for wings and x-centres: the owner's own choice is simplest (our proposal is in `docs/4bld-guide.md` section 3).
3. Parity algorithms above must be run through `js/cube-nxn.js` before any page uses them.
