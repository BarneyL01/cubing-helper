# 4x4 Meyer method: what could and could not be found (2026-12-10)

Request: get the 4x4 Meyer details from the web and add them to the newest branch. The Meyer page
(`4x4/meyer.html`) is marked "Partly built": it has the step list and the centre moves, but not how Meyer pairs the
remaining edges or handles parity in the last six edges (L6E).

## Result

**The missing details (edge pairing without breaking the left block, and L6E parity) were not found.** No readable
source gives them. Everything below is what the searches did return.

## What the sources say

| Fact | Source | How it was read |
|---|---|---|
| Steps: two opposite centres, a 1x3x4 block, the last centres, the remaining dedges, then solve as Roux | Speedsolving wiki, Meyer method | Search summary only (the page returns HTTP 403, a Cloudflare challenge) |
| Meyer method is by Richard Meyer, meant for Roux users, also usable on bigger cubes; dated about 2007 | same | Search summary only |
| Shadowslice-Meyer: proposed by Joseph Briggs ("shadowslice") in 2015; after the 1x3x4 block on the left, a 1x3x3 block on the right is built, to reduce hidden edges | same | Search summary only |
| A forum thread describes Meyer as opposite centres, first block, then centres and edges, then the 3x3 stage with the first block done; it adds that K4 is the most preferred method among fast Roux users | Speedsolving thread "Roux on 4x4x4" and related | Search summary only; the threads return 403 |
| Pairing edges does not change the OLL parity state, because each pairing is a pair of inner slice moves | ruwix / Adventures in Cubing parity pages | Search summary only |
| PLL parity is locked in during the last stage of edge pairing, because you cannot tell whether two edges are swapped | same | Search summary only |
| A single flipped edge is fixed with `R U R' F R' F' R` | speedcube.us / ruwix | Search summary only; this move is already on our Reduction page (FLIP) |

## Sources tried

| Source | Result |
|---|---|
| speedsolving.com wiki and forum (Meyer method, CR4, BigRoux, threads) | HTTP 403 (Cloudflare challenge). Not fetched through any other route. |
| Google Doc "Triforce (MDC Aug 2021)" (came up in a Meyer search) | Read: it describes the Triforce 4x4 method (U/D centres and a 1x2x4 block). It does not mention Meyer. |
| jperm.net 4x4 pages, ruwix, speedcube, GAN guides | Reduction and parity only; no Meyer |
| Searches for a Meyer tutorial or blog | None found |

## What would settle it

- Paste the text of the Speedsolving wiki's Meyer method page (and its Shadowslice-Meyer section), or the forum
  thread "Roux on 4x4x4". Any move sequence on them can then be checked on our N×N simulator before it goes on the page,
  as the existing Meyer page does for the centre moves.
- Or allow speedsolving.com for this environment.
- A video tutorial's transcript would also work.

## Page change

`4x4/meyer.html`: the variant note now names Shadowslice-Meyer and its proposer (Briggs, 2015) and dates Meyer's method
about 2007, both marked as taken from a search summary. No other page content changed.
