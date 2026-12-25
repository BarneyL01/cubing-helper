# Cubing Helper

A personal quick-reference website for remembering how to solve twisty puzzles —
starting with the 3x3 (CFOP, Roux, beginner's method), later adding 2x2 and
Megaminx. It is a reference tool **and a practice tool**: reference pages for
looking things up, plus practice pages that help the user train a step
(scrambles, set-up positions, hidden answers, checks). Practice tools have
been allowed since 2026-10-16 (user decision); the first one was the
Blindfolded Practice tab. Timers, statistics and session history are still
not built unless asked for.

## Purpose

Built to stop forgetting 2-look OLL/PLL (and eventually full algorithm sets),
and to practise the steps that need training rather than memory (e.g. Roux
block building). Optimize for fast lookup on reference pages and for quick,
repeatable drills on practice pages, not completeness for its own sake —
content and drills get added as they're actually needed.

## Hosting & stack

- Plain HTML/CSS/JS. No build step, no framework.
- Website source lives at the **repo root** (`index.html`, `css/`, `js/`,
  `data/`, `assets/`).
- Served via GitHub Pages, deployed by `.github/workflows/deploy-pages.yml`
  on every push to `main`. That workflow copies only the site folders
  (`index.html`, `css/`, `js/`, `data/`, `3x3/`, `2x2/`, `megaminx/`,
  `assets/` if present) into the published artifact — `docs/`, `log/`, and
  `CLAUDE.md` are intentionally left out of the deployed site. Do not put
  the site under a folder literally named `docs/` — that name is reserved
  for planning docs (see below).
- Graphics: **pictures by default**, drawn by our own code —
  `js/cube-sim.js` applies each algorithm's inverse to a solved cube and
  `js/cube-diagram.js` draws the resulting layer(s) as SVG, so a picture
  can never disagree with its algorithm and needs no outside service. A
  "Pictures / 3D" toggle (`js/view-toggle.js`, choice kept in
  localStorage) switches to cubing.js's `<twisty-player>`, **self-hosted**
  in `js/vendor/cubing/` (unmodified esbuild bundle of cubing.js v0.63.7 +
  three.js; licence notices and rebuild steps in its README). It's ~1 MB,
  so it's only loaded when someone picks 3D, and the page falls back to
  pictures if it fails. The site makes no requests to outside servers.
  Per-case data fields: `stickering` ('full' default, 'oll', 'cmll', 'eo',
  'f2l', 'cross', 'layer1'), `diagramViews` (`['U']` default, `['U', 'D']` for both layers,
  `['cube']` for the top/front/right view), `hold` (a whole-cube rotation
  for cases you reach already holding the cube turned — otherwise worked
  out automatically for algorithms containing y/d etc.), `noViewer` (no
  picture or 3D, for procedural steps or unsupported puzzles), `filmstrip`
  (a card spans the whole row and shows a position after each stage of an
  algorithm — `js/alg-filmstrip.js`; set `noViewer` too; frames come from the
  simulator, with `marks` outlining chosen pieces by their colours, and
  `fromSolved` for "what this does to a solved cube"), `setup` (an exercise's
  setup scramble) and `hideAlg` (solution behind a button). Stickering
  `'edges'` colours edges and centres and greys corners. A case's `then` link
  (F2L map) can also carry `thenDiagram: { alg, hold }`: a small picture of the
  position it leads to, shown under the "Then →" link (it stays visible in 3D
  mode; the F2L page uses the next case's own full algorithm).

- **Page chrome and phone layout** (redesign, 2026-10-06; the owner approved a
  mockup and answered the open questions — see `log/2026-10-06-mobile-redesign.md`).
  Phone (390 px, cube in hand) is the primary target.
  - **Navigation (redesign 2026-10-23, `docs/nav-redesign-brief.md`, log
    `log/2026-10-23-nav-redesign.md`).** Every page has only `<header class="site-header"
    id="site-header">` with a plain Home link inside (the no-JS fallback) and loads
    `js/site-chrome.js?v=N` in `<head>`. **One `MENU` list at the top of `js/site-chrome.js` —
    add new pages there**: four groups (Methods, Blindfolded, Practice, Other puzzles) of
    sections; a section is one page (`{ label, path }`) or up to 6 (`{ label, pages }`; Orozco helpers has 7 since 2026-12-10, owner). Every
    page is in exactly one section. The module builds three tiers:
    1. Header (all widths): "☰ Menu", brand (home), "› <section>" (its first page). The menu is
       a 340 px panel on the left over a scrim from **900 px** (`MENU_WIDE`; every section and
       page listed), a full-screen accordion below (multi-page sections open with +/−, the
       current one starts open). Close / Esc / scrim close it; focus stays inside and returns
       to Menu; page scroll is locked.
    2. On pages of multi-page sections: a kicker with the section name above the h1 (the h1 is
       the page name) and a quiet section row of the section's pages (after the subtitles
       under the h1). Never hand-write tab bars.
    3. "On this page" from `h2.section-heading` (`data-short` = short label; ids added if
       missing) and `section.step[id]` on steps pages: a sticky control on phones, a right-hand
       column from 900 px. Only with 3+ entries; headings in a `[hidden]` part are left out;
       headings that page scripts add later are picked up (MutationObserver).
       A `.page-switch` right under the title (After 8355) stays above it.
    It also moves every `.source-note` into a collapsed "About this page" at the bottom.
    Anchors land below the header/On this page via `--anchor-offset`. No breadcrumbs, no
    jump/step/pill bars, no footer. Rejected, do not build: search box, hide-on-scroll header,
    recent/pinned pages, bottom bar, new prev/next links, picture index as table of contents,
    keyboard shortcuts.
  - Case cards (`js/render-cases.js`): picture/3D left, name + step label +
    mnemonic word right, algorithm full width at 19 px, **Libby's line
    directly under the algorithm, never inside a collapsed section**, then a
    collapsed "Breakdown and notes" (mnemonic breakdown, alternative
    algorithm, story, notes). A case with only `altAlg` (no `alg`) shows that
    as its main algorithm. Exercises (`hideAlg`) keep everything inside their
    hidden solution. Every card gets an id (`anchor`, else `<container>-<n>`).
  - Picture index: pages with `<div id="picture-index">` call
    `renderPictureIndex(slotId, [{ title, container }])` after `renderCases`:
    thumbnails copied from the cards' own pictures (text list for Megaminx,
    which has none), each linking to its card; cards get "↑ Index". On OLL,
    PLL, 2x2 and Megaminx.
  - `mountViewToggle(slot, { view: false })` also mounts **Keep screen on**
    (Screen Wake Lock): off by default, last choice kept in localStorage
    `cubing-helper:keep-awake`, re-requested when the tab returns, hidden when
    the API is missing, shows off if the browser refuses.
  - Badges: only "Partial" / "Coming soon"; no "Ready". Partial uses
    `--partial` (#8a6408, white text; light colour in dark mode). Tappable
    controls are at least 44 px tall.
  - Home (`index.html`) is grouped by the four menu groups with one `.row-card` per
    section (icon, title, one-line description, chevron) and quick links (CFOP: OLL,
    PLL, F2L map; Blind: M2 edges, Old Pochmann, Letter pairs; Commutators: Corner
    cycles, After 8355; Practice: Recognition, Blind drills, Blind memo, 3-Style solves, Pair drill, Trace check). `.method-card` (whole
    card clickable via its stretched link) is only used on the CFOP hub now.

## Owner preferences (learnt; apply everywhere)

- Phone reader: outcome first, short, tables for comparisons, bullets for lists, no similes/metaphors/analogies.
  Ask when something is unclear rather than guessing (the owner has said so several times).
- **Show concrete examples before building** (owner, 2026-12-10): for a new set of algorithms or a new method, first show a few real
  cases from best to worst, side by side with what exists now, and get a yes before building pages or drills. Remind the owner of this.
- **"Qig"** in a message = "questions if gaps": before building, ask about anything unclear or missing in the request (owner, 2026-11-18).
- Blind / 3-style: **Speffz sticker letters only** — never UFR-style or "corner V" names; "the buffer" for C;
  explain new ideas with Orozco as the bridge. Full notes, verified facts and past decisions:
  **`docs/three-style-notes.md` — read it before 3-style work and do not re-simulate what it lists as checked.**
- Moves: dislikes M (M′, M2 fine), L as a main move, B (setups at most). Prefers short repeated patterns
  over shorter irregular algorithms.

## Repo layout

- `/` — site source (HTML/CSS/JS/data/assets)
- `docs/` — planning docs: scope, site structure, content roadmap, decisions
- `log/` — dated progress-log entries (one file per session/milestone)
- `CLAUDE.md` — this file

## Content scope (current)

Grows one struggle-case at a time as the user sends notes — nothing here was
built ahead of being asked for. As of 2026-10-03:

- **3x3 CFOP** — 2-look OLL (8 cases) and PLL (6 cases) from the user's
  original notes. `data/oll.js`, `data/pll.js` (both reachable straight
  from the home page since 2026-10-06, as well as via the CFOP page). Also
  the **full OLL (57) and full PLL (21)** lists, added 2026-10-23, on their own pages since 2026-10-28
  (`3x3/cfop/oll-full.html`, `pll-full.html`, CFOP section; `oll.html#full-oll` / `pll.html#full-pll` forward there): standard J Perm algorithms (`data/oll-full.js`,
  `data/pll-full.js`), standard names only. Plus an **F2L map**
  (`data/f2l.js`, `3x3/cfop/f2l.html`): all 41 cases + 7 in-between steps,
  each step leading to another case. **Not our original work** — it's a
  transcription of the dogschasingsquirrels chart
  (https://dogschasingsquirrels.files.wordpress.com/2014/06/f2l.jpg); keep
  that credit on the page and in the data file. No mnemonic words for F2L
  (they weren't in the user's notes). It is a page of the CFOP section
  ("F2L map"), and a "Find a case" panel:
  filters (pieces' location, white sticker direction, edge state, pair)
  computed from the simulated case by `js/f2l-features.js`, chart
  category, and free text (`js/f2l-finder.js`).
- **3x3 Roux** — CMLL done, reusing `data/corner-orientation.js` (see
  below). On the Roux pages (and Recognition practice) **H's main algorithm is `F (R U R' U')×3 F'`**
  (owner, 2026-10-23): `rouxCmllCases` in `data/roux.js` swaps H's main and alternative; 2x2 Ortega keeps the shared data. **LSE built out on request 2026-10-06, not from the user's
  notes** (the page says so). Algorithms and tables are our own, found and
  checked by simulation, then compared with Scheopner's LSE page
  (scheopner.com/cube/lse.php) and athefre's DFDB page
  (sites.google.com/site/athefre/roux/dfdb-recognition), which are reachable;
  speedsolving.com is still blocked from the build environment. The comparison:
  the EO cards carry Scheopner's names/notation ((top/bottom) bad counts, a =
  adjacent, o = opposite; his 9 non-mirror cases = our 11 cards with two mirror
  pairs shown both ways) and his V + D-Line algorithm is identical to ours; his
  two 3-cycle and H algorithms match our cards; his "Dots" (`M' E2 M E2`) is
  our `U2 M' U2 M2 U2 M' U2` case (checked). Our DFDB is an equivalent we
  built, not athefre's wording (his page has no case table): 4a EO (11 cards, one per family up to
  turning U), 4b UL/UR (30-row table by where the left/right pieces are), 4c
  M slice (11 cards + solved = 12 cases), and a DFDB section (the edges in
  DF and DB, with the centres lined up, identify the 4c case; plus which slots
  to read before the lining-up M turn, and a sticker-match version). The page
  uses `js/steps-page.js` (step bar). Block building is placeholder.
  **LSE map tab (2026-10-22, `3x3/roux/lse-map.html`, `data/lse-map.js`):** the owner's way of doing 4a —
  repeat `U' M'`, look after every pair, finish the arrow with `M' U M` or a mirror (U turn first if needed).
  One card per bad-edge pattern (32, grouped by family) with a picture after every pair; 16 patterns need a
  short fix first (they loop otherwise). Generated and checked by `log/2026-10-22-lse-eo-map.mjs --write`.
  The Roux section has three pages (Reference / LSE map / Block practice) in `MENU` and its section row.
  **Block practice (built 2026-11-19, `3x3/roux/practice.html`, spec `docs/roux-block-practice-plan.md`):** modes First block
  (goals 1 edge / 2 edge then look (front pair outlined after your edge moves) / 3 square (shorter of front and back) / 4
  whole block), Second block (U R M r, after the shortest or your own first block) and Last pair; shortest solutions + up to
  3 one move longer with "group after move N" notes, Check my solution, faded solution (first 1-3 moves), inspection
  countdown (Off / 15 s / 5-30 s) then "close your eyes", Keep screen on; pieces named by colour (blue–white edge …); fixed
  hold blue–white left (colour options not built, plan 11.8); **no records**. Solver `js/block-solver.js` (no DOM; IDA*,
  4-piece / full small tables) runs in a module worker `js/block-solver-worker.js` (tables 2.5 s at 4x CPU slowdown);
  checked by `log/2026-11-19-roux-block-practice-check.mjs` (full BFS tables: 5,322,240 / 1,088,640 positions, longest 9 / 14).
  Last-pair cards: `data/roux-last-pair.js` from `log/2026-11-19-roux-last-pair.mjs --write` (419 cases per square, 370 cards
  after grouping by U turn; finish and no-B finish; "via the top"); `js/roux-last-pair.js`. State `cubing-helper:roux-practice`
  and `cubing-helper:roux-practice-lp`; `?scramble=&mode=fb|sb|lp`. `colourNet` takes `{ only, marks }`. The
  user's one recorded LSE card (`M U2 M`) is kept in a "Your recorded LSE note"
  section. Their "2o/2" is the (U+D)-Line EO case, and `M U2 M` / `M' U2 M'`
  read as the first three moves of its two mirror-image algorithms (ours
  `M U2 M U2 M' U M' U'`, Scheopner's `M' U2 M' U2 M U M`); the page shows the
  whole algorithm beside the card and asks the user to confirm that reading —
  it is a reading, not something they wrote. `data/roux.js`.
  **Key rule: every LSE sequence returns the top corners to line up with the
  blocks (net zero quarter U turns).** Searching on edges alone ignores the
  corners and gives algorithms that leave the corners a quarter/half turn
  out. The whole chain (align centres → 4a → 4b → align centres → 4c) solves
  all 46,080 legal LSE positions; the checker is in the log entry — re-run it
  if anything in `data/roux.js` changes.
- **Recognition practice (2026-10-23, `3x3/practice/recognition.html`):** a timed practice page — a still
  3D-style picture of the cube (our own isometric SVG, `js/cube-3d.js`: top, front and right faces, shaded, with mirrors of the left and back faces; no
  cubing.js, which did not show on the owner's phone here) shows a random 2-look OLL, 2-look PLL and/or Roux
  CMLL case with a random top-layer turn; after the case time (default 30 s) the solution (name, U turn +
  algorithm, mnemonic, Libby's line for OLL/PLL) shows for the solution time (default 3 s, can be switched off),
  then the next case. Settings in localStorage `cubing-helper:recognition`; Keep screen on. Every case and turn
  checked by `log/2026-10-23-recognition-check.mjs` (84 combinations). Page "Recognition" of the Practice section (menu, section row, home quick link).
- **3x3 Marshall Method** — Philip Marshall's edges-first method ("The Ultimate Solution to Rubik's Cube"),
  from his own page (helm.lu/cube/MarshallPhilipp, read 2026-10-22), **not from the user's notes** (the page says
  so and credits him). Two series (`F R' F' R`, `U R U' L' U R' U' L` and its mirror) with checked picture strips,
  then five steps reworded from his text. His figures are not reproduced. Not checked: the whole method on random
  scrambles and his 65-move figure, and the judgement in steps 2–5 (listed on the page). `data/marshall.js`,
  `3x3/marshall/index.html`, menu link "Marshall" (Partial); checks in `log/2026-10-22-marshall-check.mjs`.
- **3x3 8355 Method** — Reheart Sheu's beginner method, from the
  Speedsolving wiki text the user pasted (2026-10-03), **not from the
  user's own notes** (the page says so and credits the wiki). `data/
  method-8355.js`, `3x3/8355/index.html`, its own one-page section "8355" in the menu.
  Same layout as the Beginner's page (shared `js/steps-page.js`): 5 steps
  (cross, 3 corners, 3 middle edges with a keyhole, remaining edges, last 5
  corners) plus an "Example solve" and a "Getting faster" section. Every
  algorithm, both wiki examples and the last-5-corners procedure were
  checked by simulation (log/2026-10-03-8355-method.md); where the wiki's
  text needed a fix the step has an "Added here, not on the wiki" note
  (turn the bottom layer so an unsolved corner is under the buffer before
  each Sassy; the final two twisted corners; the trailing U2 on the last-two-
  edges swaps; the final D in the wiki's last-corners example). Step 4
  (remaining edges) is taught as one move, the **cycle** (`R U^k R'` /
  `F' U^k F`: lift the slot edge, turn the top, drop another edge), with
  step-by-step picture strips: the wiki's two "swap" algorithms are just the
  cycle done twice. Checked: the cycle alone solves all 1,920 arrangements of
  the five loose edges in at most 5 cycles; I have **not** found a simple
  rule that always picks the best cycle for part A (the wiki calls it
  intuitive), and the page says so. Re-run the checks if anything in the data
  file changes.
- **3x3 Heise Method** — Ryan Heise's intuitive method, from a spec the owner pasted on
  2026-10-20 plus answers another agent read off ryanheise.com (the build environment cannot read it),
  **not from the user's own notes** (the page says so). Heise shows almost every move sequence only in an
  animated applet, so none is on the page except our own checked examples. `data/heise.js`, `3x3/heise/index.html`, menu link "Heise" (Partial);
  same layout as the 8355 page (`js/steps-page.js`). Four steps (squares; match + orient edges;
  remaining edges + two corners; last three corners) plus a "what is not on this page yet" list.
  Examples are only the ones that could be checked: outer/inner square pictures, the four squares in
  their solved places, a corner 3-cycle that solves two corners, an edge 3-cycle, a corner twist, and three
  last-three-corners solves (`[R U' R', D]` direct, with `R2`, with `U R2`). **Derived from the spec's rules
  (not Heise's text):** the four squares' solved places (96 arrangements, all the first two layers of the
  shared colour minus one corner/edge pair, so 5 edges and 5 corners are unsolved at the start of step 3)
  and edge orientation along the F/B axis. They are made and checked by
  `log/2026-10-20-heise-examples.mjs` (`--write` rewrites the GENERATED block). **Not built, because
  Heise gives them only as applet pictures:** the rule for correct/incorrect/neutral edges, the simple swap,
  criss/cross and free-column moves, the pair 3-cycles (v1 to v3) and conjugations, the two edge 3-cycle
  varieties, and a worked scramble-to-solution example. Do not invent them; ask for the details. Corrected
  2026-10-20: the orientation-preserving group is R, L, U, D and half turns of F and B (not "two opposite faces").
- **3x3 Repeat Method** (2026-10-29, `3x3/repeat/index.html`, `data/repeat-method.js`, menu "Repeat"): our own
  corners-first beginner method, every step a repeat like Sassy (owner asked; no L, no M — M' only in the flip).
  Corners: Sassy, `(R2 U F2)×4`, Sassy×2 twists; edges: the drop `(R2 U2 R2 F2)×2` with four setups, top cycle,
  `(U' M')×4` flips (owner's U' M' pairing); each edge card also shows a shorter version on `M' U2 M U2` (`SHORT`, same setups as the drop cards, ~200 vs ~235 moves). Checked by `log/2026-10-29-repeat-method-check.mjs` (1,000 whole solves per card set).
- **Cube theory** (2026-10-28, `3x3/theory/`, Methods group): Overview (built ideas + ideas still to explore),
  Laws of the cube, Conjugates, Order of an algorithm. Our own explanations; every number and "what changed" is worked
  out on the page by `js/cube-laws.js`; animated runner `js/move-runner.js` (shared). Checked by
  `log/2026-10-28-theory-check.mjs`. See `log/2026-10-28-cube-theory.md`.
- **3x3 Beginner's Method** — all 7 steps, one data file
  (`data/beginners.js`, `beginnerSteps`: per step a title, short bar label,
  source, goal, numbered "how", and cases). `js/steps-page.js` builds a
  numbered section per step, a sticky step bar (highlights the current
  step) and previous/next links at the foot of each step — the 8355 page
  uses the same module (steps can also have `notes`, `intro`, `extra`
  sections and a `custom` renderer). Steps 1–4 (white cross,
  white corners, middle edges, yellow cross) are the **standard method
  filled in on request, not from the user's notes** — each step's tag says
  so; swap in the user's own version if they send one. Steps 5–7 are from
  their notes. Step 7 is done with yellow on the **bottom**, turning the
  bottom layer between corners (Sassy with yellow on top breaks the cube —
  checked by simulation). The step 5–7 "how" instructions were checked over
  thousands of random last-layer states; re-run that if they change.
- **3x3 Blindfolded** — M2 edges + Old Pochmann corners, Speffz letters,
  from the user's notes: setup moves for every letter, parity, corner swap.
  `data/bld.js`, letter nets from `js/bld-net.js`. **Split 2026-10-23** into the Blind section:
  Overview (`3x3/bld/index.html`: order and letters, links to the two pages below and Blind memo),
  M2 edges (`m2.html`: edge setup table + parity) and Old Pochmann (`old-pochmann.html`: tips, swap,
  corner setup table), Orozco (`orozco.html`), How Orozco works (`orozco-explained.html`), plus Letter pairs (`letter-pairs.html`). A small script on index.html sends
  old anchors (`#edge-*`, `#corner-*`, `#bld-edges`, `#bld-parity`, `#bld-tips`, `#bld-swap`,
  `#bld-corners`, `#edges-m2`, `#corners-old-pochmann`) to the new pages.
  Verified by simulating 500 full blind solves (memo from the scramble →
  execute every setup/alg) — all solve. One fix to the user's notes: edge
  B's setup is `R' U R U'` (notes said `R' U R' U'`, which targets V);
  flagged on the page. Edges must be done before corners (each corner swap
  also swaps UL/UB). Re-run that simulation if any setup changes.
  **Blind memo** (`3x3/bld/practice.html`, a page of the Practice section; the
  file stays in `3x3/bld/`) generates a random-move scramble (or takes the user's own,
  face turns only), draws it as a colour net (WCA white-top or yellow-top
  colours), and shows the edge/corner memo in letter pairs plus the moves
  for every letter — worked out by `js/bld-memo.js` from `data/bld.js`.
  The current scramble (plus the previous one, hidden-letters and open
  moves list) is saved in localStorage (`cubing-helper:bld-practice`), so
  leaving the page never loses it — only "New scramble" / own scramble
  replaces it, and "← Previous scramble" undoes that once. A `?scramble=`
  link still wins.
  Cycle breaks start at the first unsolved piece in letter order. Checked:
  running every listed move solves 2,000 random scrambles; re-run if the
  memo code or any setup changes.
  **Orozco corners** (`3x3/bld/orozco.html`, Blind section, 2026-10-25; not from the user's notes): buffer UFR
  (memo from C), helper UBR; 1st of each pair forwards, 2nd backwards (from cubinghistory.com /
  speedsolving.com, which the build environment could not read in full). Worked out here: 18 commutators,
  all `[R D R', U']`, `[R D' R', U']` or `[R D2 R', U']` with a 0-2 move D/L setup (`data/orozco-corners.js`,
  generated); helper letters B skip, N twist / twist backwards, Q the reverse (the owner's twist algorithm,
  which twists UFR and UBR); odd count: Ra-perm at the end (M2 parity leaves UL/UB swapped); the page shows first the R U F Ra `R U R' F' R U2 R' U2 R' F R U R U2 R' U'` (Rupture · Loopy · U2 · Prefer · U · Loopy · V, `data/orozco-mnemonics.js`), then the D one. `js/orozco.js`
  plans a solve. `log/2026-10-25-orozco-corners.mjs` (`--write`) checks 3,000 full solves (M2 edges then Orozco).
  Research (`docs/orozco-research-notes.md`, from cubinghistory.com and Riu's note.com tutorial) confirmed memo from C,
  the forwards/backwards rule and the helper rule; the published list (`data/orozco-published.js`, hand-copied) is shown
  under ours where different and checked by the same script. Published parity swaps UF/UB (for Orozco edges); Ra is kept for M2.
  Owner: ours are the ones to learn, published ones are labelled alternatives. Shortcuts section (2026-11-10): 65 letter pairs in one commutator with a B-turn setup, quick test O/E/X play B (`data/orozco-b-shortcuts.js`, `log/2026-11-10-orozco-b-shortcuts.mjs`). Five worked examples as tabs (`data/orozco-examples.js`). Tables switch By base / By letter (`cubing-helper:orozco-order`).
  **3-Style: all verified facts, numbers and owner decisions are in `docs/three-style-notes.md`.**
  **Orozco step 2 and Buffer moves removed (2026-12-11, owner):** both pages are redirects (`orozco-step2.html` → `orozco-d.html`, `buffer-moves.html` → `pair-lookup.html`); 3-Style solves lost its step 2 lists; `js/orozco-step2.js` deleted; `data/orozco-step2.js` and `js/buffer-moves.js` (Pair lookup's `readingTable`) stay.
  **Orozco with helper P, bases L T H (2026-12-11, owner: back after a short removal, "build like the V one but with LTH"):** `3x3/bld/orozco-p.html` (first page of Orozco helpers), base `[D^k , R U R']` forwards / `[R U R' , D^k]` backwards (D = L, D' = T, D2 = H; Orozco's shape turned over), L/B setups 0/1/2 = 3/11/4, mean 10.1 moves a letter (plain Orozco 10.2), P skip, K/V twist (the P, K, V corner's twist), parity plain Orozco + Ra; sections: by position (L, T, H) with pictures + 3D, every letter (see-through cubes + 3D), "P, B or D: which to choose" (per letter: P shortest for A, N, T, W; B for O; D for G, S; using P for every pair with L, T or H is longer overall), "Pairs where helper P is the shortest" (52 pairs without P, 14 save 3 moves: HT TH LN NL LR RL LS SL LT TL LW WL NR RN; 0.71 moves a solve). `data/orozco-p.js` (`orozcoP`, `OROZCO_P_PAIRS`), `js/orozco-p.js` (`orozcoPPlan`), `log/2026-12-11-orozco-p.mjs --write` (3,000 whole solves); Blind drills method `?corners=orozcoP` again. The earlier 3-base helper P (L, H, A) is in `docs/archive/helper-p.md`. **Orozco with helper V** (`3x3/bld/orozco-v.html`, 2026-12-11, Orozco helpers section in P's old place): buffer C, 1st forwards / 2nd backwards, **one base only since 2026-12-11 (owner): `[U' : [R2 , U' L U]]`, every letter set up into S** (Q and U 2 moves longer, about 1.3 moves a solve), L/B setups ≤ 3 (0/1/2/3 = 1/6/6/5), V skip, K/P twist `(R D' R' D)x2 F (D' R D R')x2 F'`, parity plain Orozco + Ra; longer than plain Orozco (~94 vs ~76 corner moves a solve), chosen by the owner to learn V; also holds the 14 hard pairs with V in one commutator (moved from the I, N, V page). Each letter opens to see-through cubes + a 3D model from the case. `data/orozco-v.js`, `js/orozco-v.js`, `log/2026-12-11-orozco-v.mjs --write` (3,000 whole solves); Blind drills method `?corners=orozcoV`.
  **Orozco with helper D** (`3x3/bld/orozco-d.html`, 2026-11-10, section "Orozco helpers"): the third helper (only B, P, D have two free faces). Bases `[R' D^k R , U']` (G, P, S), D and B setups (max 3), D skip, F/I twist `(R' D' R D)×2 U' (D' R' D R)×2 U`, parity = last letter plain Orozco + Ra; `data/orozco-d.js`, `js/orozco-d.js`, `log/2026-11-10-orozco-d.mjs --write` (3,000 whole solves); Blind drills method `?corners=orozcoD`.
  **Which group?** (`3x3/bld/which-group.html`, 2026-11-18, replaced the Walk rule page; `walk-rule.html` redirects, `js/walk-rule.js` and `data/walk-rule.js` removed, their generator stays in `log/`): the four-helper picking rule (B, D, F, K; P not used here) in three levels: 0 the pair has a helper letter, 1 a one-turn letter E G H L O R S X (E, O, X to B, G to K), 2 only A I N P Q T U V W (first turn makes S, X, H or L; order Q A I U V W N P T), with an "All 12 bases" table (F and K as seen after the rotation), the face test and rings, worked example QT, z / y' paragraphs, the 8 exceptions (their `best` commutator) and every pair by turned letter. Owner: for F and K pairs rotate first (z / y'), then turns, setup and base as seen, rotate back; the as-held form is secondary. Pair pictures, steps and the cube runner for F/K pairs show the cube as held after the rotation (`view` option of `pairRow` in `js/three-style-page.js`; data fields `seenPos`, `spotsSeen`, `movesSeen`, `readingSeen`). `js/which-group.js` (also the shared pair code for Pair lookup), `data/pair-rule.js` from `log/2026-11-18-pair-rule.mjs --write` (378 rows, 3,000 whole solves); `log/2026-11-18-which-group-check.mjs` checks the face/ring facts typed in the JS.
  **Buffer moves** (removed 2026-12-11, see above).
  **Orozco with helper F / helper K** (`3x3/bld/orozco-f.html`, `orozco-k.html`, 2026-11-17, Orozco helpers; F replaced the A group page, `orozco-a.html` redirects): Orozco with F (bases `[U' R' U , L^k]` = z [R' D' R , U^k] z', buffer → E/G/H → F; D/I helper D's twist) or K (`[F D F' , U^k]` = y' [R D R' , U^k] y, buffer → B/D/A → K; P/V helper V's twist (the V, K, P corner)). Owner: rotate once before the corners, do every letter and twist as seen in that hold, rotate back; odd count: last letter plain Orozco + Ra after rotating back. Setups 0/1/2 = 3/11/4 for both (seen after the rotation: F's are L and B, K's are F and L). Shared `js/rot-helper.js`; `data/orozco-f.js`, `data/orozco-k.js` from `log/2026-11-17-orozco-f.mjs` / `-k.mjs --write` (3,000 whole solves each; every rotated form checked). The A group (`[R' D^k R , U2]`) needed 3-move setups (A's corner has one free face); Q group (x y) rejected by the owner (two rotations).
  **Orozco with helper Q** (`3x3/bld/orozco-q.html`, 2026-11-28, Orozco helpers section, 6th page): bases `[U F U' , B^k]` (buffer → T/R/S → Q), rotation **x' y'** (back y x; reads as Orozco's `[R D R' , U^k]`), setups D/L as held (F/L seen) 0/1/2 = 3/11/4, B/N Orozco's twist, parity plain Orozco + Ra; `data/orozco-q.js` from `log/2026-11-28-orozco-q.mjs --write` (3,000 whole solves). **Pair lookup "Option 2, helper Q"** for 86 non-exception pairs where a helper Q commutator is shorter (`data/pair-q.js` from `log/2026-11-28-pair-q.mjs --write`); the 4-helper rule itself is unchanged. See `log/2026-11-28-helper-q.md`.
  **Picking table with all seven helpers (2026-12-12, owner chose "B: re-pick everything", without the I and N sets):** every pair takes its
  **shortest** buffer-still commutator over helpers B D F K Q P V (level 0 = a letter is the helper, 1 = one D/L/B turn into a helper's place,
  2 = two turns, only AI AN IN and reverses); ties: no rotation (B D P V), then F K, then Q, then shorter setup. 190/182/6 pairs, no exceptions,
  37.6 corner moves a solve (was 40.0), rotations 1.19 a solve. Generator `log/2026-11-18-pair-rule.mjs` (rebuilt in place; sections about door letters
  and the level-2 order are the old rule, unused). Which group? rewritten (#rule, new #grid = 21×21 table of helpers, 19 bases, P/V in direction table,
  #level2 the 6 pairs with worked example AN, exceptions section removed, simpler fallback); Pair lookup lost the I/N/V option, helper Q Option 2 and
  the buffer-move line (`js/buffer-moves.js` now unused); Pair drill helpers filter B D P V F K Q, exceptions filter hidden; Blind drills method
  "four" is labelled "Picking table". All four checkers updated. `log/2026-12-12-picking-table.md`. The text below describes the older rule.
  **2026-12-24:** **Cycle breaks page** (`3x3/bld/cycle-breaks.html`, Blind section 7th page, Home quick link): the rule (don't write the
  buffer letter; first unsolved, untraced piece in A B D G H K O / A B C D F G H J N O S; write its first letter; trace; close on that piece),
  break-order tables, a worked example from the site's memo code with "New example" (`js/cycle-breaks-page.js`, `breakSteps`,
  `cubing-helper:cycle-breaks`), letter count = unsolved + breaks, turned pieces, buffer in place; checked by
  `log/2026-12-24-cycle-breaks-check.mjs` (3,000 scrambles). **Hard pairs in Pair drill:** letter filter A I N U V (`?letters=AINUV`,
  "Hard pairs" button, Home quick link) and **Without helper V** (`?nov=1`; owner has not learned V): `PAIR_RULE_NO_V` in `data/pair-rule.js`
  (46 rows: the shortest without V, two turns allowed only when needed; 8 pairs are shorter than V's), also shown on Pair lookup for V pairs.
  **4x4 blind** (`4x4/blind.html`, 4x4 section "Blind"; built 2026-12-25 from `docs/4bld-research.md`, owner's choice there): **U2 x-centres**
  (buffer A Ubl, helper C Ufr; blind-solver setups, J Perm's as the 2nd column; B/D whole algorithms, trade when 2nd; odd → U2), **r2 wings**
  (buffer U DFr, helper A UBr; **wing letters A = UBr, the r2 lettering, not official Speffz**; J Perm setups; H/N new setups; I/S whole,
  trade when 2nd; C K W = 2L turn + Q's setup; odd → J Perm wing parity straight after), **Orozco corners unchanged** (odd → Ra-perm then
  `CORNER_EDGE_FIX`, our combination). Memo corners, wings, x-centres; execute x-centres, wings, corners. Data `data/four-bld.js`; engine
  `js/four-bld.js` (letters on the nxn simulator, memo of all three types, `plan4`); page `js/four-bld-page.js` (4x4 letter nets, tables,
  3 players, worked example with "New example", `cubing-helper:4bld-example`). Checked by `log/2026-12-25-4bld-check.mjs` (506/506 wing and
  x-centre pairs, J Perm centres too, wing parity, 2,000 whole solves). Parity facts: `log/2026-12-24-4bld-parity.mjs`. Orozco-style x-centres/wings
  (CubeBase, in the research) dropped from the page (owner 2026-12-25: we use U2). **4x4 blind drills** (`4x4/blind-drills.html`, 4x4 section
  "Blind drills", Home quick link; `js/four-bld-drills.js`, state `cubing-helper:4bld-drills`, `?mode=letters|small|whole`): Letters (outlined
  sticker on a 4x4 net, wings / x-centres / both), Small solves (only wings or only x-centres, 2-12 letters, made by `smallSolve` = the
  letters done backwards, `cancel` merges turns), Whole memo (`randomScramble4`, memo of all three parts); checked by
  `log/2026-12-25-4bld-drills-check.mjs` (2,000 small solves per kind, 500 whole memos). **Since 2026-12-25 (later):** every letter of both tables is
  an opening row (`letterRows` in `js/four-bld-page.js`) with the moves in groups (`groupsOf` in `js/four-bld.js` writes out [A : B] / [A , B];
  I and S have `groups` in the data) and a lazily mounted 3D player that starts at the letter's case: only the buffer's and the letter's
  pieces (and the partner for I/S/B/D) in colour, the buffer's own piece pink (`data-pink`, `at:` positions in `data-only`, `nxn-player.js`);
  start claims checked (46/46) in `log/2026-12-25-4bld-check.mjs`. Small-solve scrambles now use short pure 3-cycles
  (`data/four-bld-comms.js` from `log/2026-12-25-4bld-comms.mjs --write`, 506 pairs per type, ~8.5 moves; scrambles 60 → 36 moves).
  Drills Small solves / Whole memo have a Flat net / 3D cube switch (`st.pic`): two 4x4 cubes, one to turn and a fixed back view. **U2 setup switch (2026-12-25, owner prefers J Perm's: no 2F):**
  J Perm's (default; `jperm` / `jpermWhole` / `jpermGroups` in `data/four-bld.js`, U V W X use blind-solver's short setups in both sets (owner 2026-12-25); J Perm's long V-based versions are `jpermAlt`, shown as a note and checked equal)
  or blind-solver's; choice in `cubing-helper:4bld-centres` (`centreSet()`), used by the table, worked example and drills' answers.
  **"How to memo the x-centres"** section (`mountCentreMemo`: the colour rule + a step-by-step worked example from `xcentreMemo`'s
  `colour` / `why` / `skipped` / `gave`). Drills' Letters mode is on a 3D cube by default (`letterPic`; sticker outlined, piece turned to face you). `nxn-player.js` ONLY has `wings` and `corners`.
  **Helper Q in the picking rule (2026-11-30, owner):** a pair with Q always uses helper Q (level 0); two of R S T use helper Q
  (level 1: a back-face turn puts one in Q's place, no setup). Q left the level-2 order (now A I U V W N P T). The other pairs where
  Q is shorter stay Option 2 on Pair lookup (`data/pair-q.js`, 52 pairs). Exceptions unchanged. Which group? has a **fallback**
  section (`#fallback`: plain Orozco; helper F for N pairs; helper K for IN/NI). `log/2026-11-30-helper-q-rule.md`.
  **Blind study plan** (`3x3/bld/study-plan.html`, 2026-11-30, its own one-page section first in the Blindfolded group, Home row):
  where the owner is, order to work in, per-area what to do / move-on check / tool links, a 30-minute session, not-built list.
  Update it when the owner's level or the tools change.
  **Pair lookup** (`3x3/bld/pair-lookup.html`, rebuilt 2026-11-18 on `data/pair-rule.js` only, section "Any pair"): two letters → level, helper, numbered steps (rotate if F/K; turn(s) and where the other letter is now; its setup; the base; undo; rotate back), the commutator as seen after the rotation (as held in small type), pictures open, exception note, optional bufferMove line with `readingTable`; "How to remember" generated from the data. `js/pair-lookup.js`, `cubing-helper:pair-lookup`, `?pair=GO`. **Helper I / N / V option** (2026-12-10, rebuilt the same day; owner: "3 base sets and two specific algs", replacing the first 12-bases-per-helper version): only the **40 hard pairs** (level 2 or exception, with I, N or V); everything else stays on the rule. One Orozco-style set per helper, shape `[T : [T Y^k T' , Z2]]` (the base's first move once more before the base; k picks one of three positions): **I `[R' : [R' B^k R , F2]]` (H P A, setups D B), N `[F' : [F' D^k F , U2]]` (X D W, setups L D), V `[U' : [U' L U , R2]]` (S only since 2026-12-11, setups L B)**, plus **two extras: IU/UI `[R : [R D2 R' , U2]]`, VW/WV `[U : [U B2 U' , F2]]`**. Setups 0/1/2 = 10/20/10, counts 9/11/13 = 10/20/10, 534 → 440 moves, every pair shorter than the rule; replaces the rule's 8-pair exception list. `data/pair-inv.js` (`pairINV`, `INV_SETS`, `INV_EXTRAS`) from `log/2026-12-10-pair-inv.mjs --write` (3,000 whole solves); the set search is `log/2026-12-10-orozco-inv-families.mjs` (every set covers all 18 letters with ≤3 setup moves). Exploration behind it: `docs/three-style-notes.md`. **Helpers I, N page** (`3x3/bld/orozco-inv.html`, menu "Helpers I N"; V moved to its own page 2026-12-11, so the page shows the I and N sets, the IU extra and their 26 hard pairs; the data and the drill still cover all 40): the idea + sets table, how to read the see-through cubes, worked example I → P, per helper the set, its three bases (rows with pictures + 3D) and its hard pairs by setup length, the two extras (open), the old exception list; each pair opens to see-through cubes (pair, after the setup, after the turn) and a 3D model that starts at the case (`pairPictures` in `js/orozco-inv.js`; `pairCube` / `watch` / `cornerDiagram` exported from `js/three-style-page.js`). **Pair drill "I N V" mode** (`?mode=inv&pair=IP`, state `cubing-helper:pair-drill-inv`, filters set I/N/V/extras, setup 0-2, old exceptions only); checked by `log/2026-12-10-inv-drill-check.mjs`. **Letter-by-letter fallback** (2026-12-11, owner: which existing Orozco set for these 40 pairs?; rechecked the same day: **helper P is not one of the owner's helpers, use only B, D, F, K, Q**): **pair has V → plain Orozco; has P → helper D; otherwise helper K (y′ first, as seen, y after)** (V and P are K's twist letters, N is B's, I is F's); 846 moves vs 996 plain Orozco for all, 920 best of B/D without rotation, 800 best of all five per pair; `fallback` field in `data/pair-inv.js` (checked as 3-cycles), shown on Helpers I, N, V `#fallback` (table of all 40), Pair lookup's option, the drill's last step and Which group? `#fallback`.
  Menu (2026-11-16; "Study plan" section first since 2026-11-30): section "Orozco helpers" = Helper P, Helper D, Helper F, Helper K, Helper Q, Helper V, Helpers I N (since 2026-12-11); section "Any pair" = Pair lookup, Which group?, U2 family (2026-11-29, `3x3/bld/u2-family.html`: why `[R D^k R' , U2]` works, the 126 pairs); section "3-Style" = 3-Style, By base, Dylan / J Perm.
  **3-Style (ours)** (`3x3/bld/three-style.html`, 2026-11-03): our own table, R cores against a U/D turn, setups ≤ 3 moves of
  R U D F (the 36 pairs with B are the owner's Orozco commutators), 12 groups, mean 10.7 moves; `data/three-style-ours.js` from `log/2026-11-03-3style-ours.mjs --write`. Both 3-style pages
  use `js/three-style-page.js` (By commutator / By 1st target; each pair opens to show what the setup moves where, the
  core's cycle, two nets, "Watch it" runner; each group shows its cores as see-through cubes with the 3 positions labelled by the sticker letters of the cycle (owner is learning Speffz: name positions only by sticker letter, e.g. "D' moves K into the G position"; never UFR-style or "corner V" names, on pages or in chat) and arrows in cycle order (sticker squares on their faces, `js/sticker-cube.js`; pair pictures and By base "Into" pictures are the same cubes since 2026-11-07, letter nets dropped), starting at the first of UFR UFL UBL UBR DFR DFL DBL DBR so a core and its reverse match; `spots` from `log/three-style-lib.mjs`). Menu section 3-Style: "3-Style" and "Dylan / J Perm".
  Parity + twists on both (M2 edges): last letter X -> pair X then B + R U F Ra; twisted corners at the end with the Orozco twist after a
  B/D/L setup into UBR, or "without B" buffer twists `[setup : [R' D R D' R' D R , U^k]]` (`data/three-style-twists.js`,
  `log/2026-11-03-3style-twists.mjs`: 3,000 whole solves per table). Pairs known from Orozco (with B) carry an "Orozco" badge.
  Blind drills has a "3-Style" mode (`js/three-style-drill.js`): random pair, filters, reveal, timer.
  **3-Style by base** (`3x3/bld/three-style-bases.html`, 2026-11-05, menu 3-Style › "By base"): 3-style the Orozco way: 30 bases
  (no-setup commutators, each with its reverse) + one extra base `[L' U L , D2]` (owner, for LT TL TX XT LR RL) + setups of D and L only (owner: no B, tried and dropped), so the buffer never moves. Tabs: One
  target moves (184), Both targets move (122), N and Q (72, unreachable with D/L: the 3-Style page's commutators). Pairs with B
  are the Orozco ones. "Find letters" search (1 or 2 letters). "Which base?" family table + one picture per family from `js/three-style-families.js` (also on 3-Style solves). **3-Style solves** trainer (`3x3/practice/three-style-solves.html`, Practice section, 2026-11-05): small blind solves made only of the chosen base groups / setup lengths (1-3 pairs), `js/three-style-trainer.js`, checked by `log/2026-11-05-3style-trainer-check.mjs`. `js/three-style-bases.js`, `data/three-style-bases.js` from `log/2026-11-05-3style-bases.mjs --write`.
  **3-Style corners: Dylan / J Perm** (`3x3/bld/three-style-corners.html`, 2026-11-02): all 378 pairs from
  Dylan's (J Perm's) 3-Style Learning Sheet, buffer UFR; data `data/three-style-corners.js` generated and checked by
  `log/2026-11-02-3style-corners.mjs --write` from `docs/sheets/3-style/UFR-Comms.csv` + `UFR-Types.csv`; 11 sheet
  cells fixed (listed on the page); views By 1st target and By commutator (setup + core, 27 groups, 8 cores cover 325 pairs). Parity, twists and edges from the sheet not added yet.
  **How Orozco works** (`3x3/bld/orozco-explained.html`, Blind section, 2026-10-27): the base `[R D R', U']` taken apart for
  learning commutators: 3D pictures with only the three corners coloured, part by part, why only three move, and a step
  runner (rotatable cube, each move animated, Back/Next/Play, from solved or from the case); tabs for O, H, L and K (setup); switch for three corners / whole cube in colour. `log/2026-10-27-orozco-explained.md`.
  **Pair drill** (`3x3/practice/pair-drill.html`, `js/pair-drill.js`, 2026-11-18; practice page, not yet in `MENU` when written): drills the four-helper picking rule (`docs/four-helper-picking-rule.md`, data `data/pair-rule.js`). A random pair (uniform over the filtered list); "Next step" reveals level + letter, turns (seen after the F/K rotation), where the other letter is now (+ in-between letter on level 2), its setup, then the whole commutator as seen with the rotation, count, exception note (shows `best`) and the pair's pictures (`pairRow`). Filters levels 0/1/2 (default 1, 2), helpers B/D/F/K, exceptions only; state in `cubing-helper:pair-drill`; `?pair=QT`. Step logic is DOM-free and checked for all 378 pairs by `log/2026-11-18-pair-drill-check.mjs`. See `log/2026-11-18-pair-drill.md`. **Decide mode (2026-11-19; `?mode=decide`, mode saved in the same state):** a Steps / Decide switch; Decide shows the pair and asks by buttons which letter goes into a helper's place, which helper (then the rotation) and the first turn(s) as seen (3 powers on level 1, 4 options changing one turn's power on level 2), marking each answer at once with a one-line reason, then the setup of the other letter, the base with which half (interchange = the one-move half, insertion = the three-move half) is written first and its first move, the whole commutator (and `best` for exceptions); score for this visit only. Pure functions `decideFor`, `baseDirection`, `directionText` in `js/pair-drill.js`, checked for all 378 pairs by `log/2026-11-19-pair-decide-check.mjs`. See `log/2026-11-19-pair-decide.md`.
  **Trace check** (`3x3/practice/trace-check.html`, Practice section, 2026-11-30, spec from the owner): type your own trace
  (edges from U, corners from C, optional twisted corners = the letter where white/yellow sits, flipped edges, required
  Parity Yes/No); `js/trace-check.js` walks it as buffer swaps on the scrambled state and names the first mistake (9 codes) with
  the right trace from there and Retry; Flat net / 3D cube switch (2026-12-03, `pic`; since 2026-12-11 the 3D picture is two cubes side by side: the turnable one (front, top, right to start; buttons below both) and a fixed view from the back, bottom and left, owner); timer (2026-12-10: Start button, runs through wrong checks, stops on the first correct one, logged with `ms` and `tries`; Timed traces in the Mistakes view); per-scramble attempts (2026-12-11, owner: each check logs `attempt` = its number on that scramble; after a check "Right on check N of this scramble"; Mistakes view: right on the first check / on a later check / not right yet over the last 20 scrambles, mean checks until right, table 1 / 2 / 3 / 4+ / not yet; `scrambleStats` in `js/trace-log.js`, checked in `log/trace-checker.mjs`); worksheet (coverage tiles, Not covered, targets = unsolved pieces − 1 + cycle breaks,
  parity from the edge count; Live / Blank modes); Find the mistake drill (one planted mistake, each verified by the checker);
  error log `js/trace-log.js` (`cubing-helper:trace-log`: checks, real-solve mistakes by stage, drills kept apart; counts by type
  in the last 30, accuracy over the last 10 checks, mastery default 9 of 10; export/import JSON). **Statistics and history are
  allowed for this error log only** (owner, 2026-11-30). Checked by `log/trace-checker.mjs` (3,000 scrambles, planted errors,
  3,000 drills); `log/2026-11-30-trace-training.md`.
  **Blind drills** (`3x3/practice/blind-drills.html`, Practice section, 2026-10-23): Letters (coloured
  net, target sticker outlined, face names optional; timer mode 2026-10-31 like Recognition: time to answer, then the answer, then the next; Keep screen on; `letterTimer` in the saved state; picture Flat net / 3D cube 2026-11-01: `rotatableCube` with `setView(viewFrom(v))` turned so the sticker's piece faces you, `setMarks` outlines it pink and labels it; `letterPic` saved; Cube: Solved / Scrambled 2026-12-10, `letterCube`: on a scrambled cube the answer is the sticker's own letter from its colours, `js/letter-scrambled.js`, checked by `log/2026-12-10-scrambled-letters-check.mjs`), Tracing (a cube you can drag round,
  `js/cube-rotatable.js`, our own SVG with y' / y / x' / x / x2 / Reset buttons (x' / x since 2026-12-04), which turn smoothly to the new view since 2026-12-03; or the flat net), Memo, Small solves. Tracing has "Step through the trace" (2026-11-01): corners (chosen method, from E or C) then M2 edges (from U), one sticker per step on the 3D cube, turned to it and outlined (buffer blue, targets pink), with captions for cycle breaks/closes; Back/Next/Play (every N s, `traceStepTime`)/End. Tracing and Small solves have "Corners solved with: Old Pochmann / Orozco" and "Count: pieces out of place / letters to solve"; with pieces out of place, "Parity: Sometimes / Always / Never" (2026-11-10; Always needs 2+ corners and 2+ edges; saved as `parityMode`) (memo from UBL or UFR; moves from `js/bld-memo.js` or `js/orozco.js`).
  Small solves "Scramble" choice (2026-11-29, `scrambleKind`: Numbers above / Real-solve corners = corner count from real solves, parity 50% with two edges, twists as they come / Whole cube = `randomScramble(25)`; old `realCorners` = corners); "Parity: Sometimes" now decided up front (was 88% with 8 corners), `log/2026-11-29-real-solve-corners.md`. Scrambles with N corners / M edges unsolved come from `js/bld-drill.js` (short pure pieces from `data/drill-pieces.js`, reversed; shortest of ~0.15 s of tries; no solver),
  checked by `log/2026-10-23-bld-drill-check.mjs`. Corner method "Orozco with helper Q (x' y')" (2026-11-29, `?corners=orozcoQ`, `js/orozco-q.js`). Corner method "Two sets: helper Q + U2" (2026-11-29, `?corners=qu2`, `js/q-u2-plan.js`, `data/q-u2-pairs.js` from `log/2026-11-29-q-u2.mjs --write`, 3,000 whole solves; list on the U2 family page `#two-sets`). Mode "U2 pairs" (2026-11-29, `?mode=u2`, `js/u2-drill.js`, `data/u2-pairs.js` from `log/2026-11-29-u2-pairs.mjs --write`, checked by `log/2026-11-29-u2-drill-check.mjs`): small solves of `[R D^k R' , U2]` pairs whose setup carries the buffer into the base (126 pairs shorter than now). Mode "Cycle breaks" (2026-11-20, `?mode=cbreak`, `js/cycle-break-drill.js`, checked by `log/2026-11-20-cycle-break-check.mjs`): corners-only scrambles stopped at each cycle break, answer = first corner in A B D G H K O neither solved nor traced (the rule is also on Which group? `#cycle-break`). Corner method "Four helpers (B, D, F, K)" (2026-11-18, `?corners=four`): pairs of ticked kinds (Level 0/1/2, Exceptions), 1-5 pairs (memo built with real cycle breaks), Twisted corners setting; `js/four-helper-drill.js`, checked by `log/2026-11-18-four-helper-drill-check.mjs` (`log/2026-11-18-four-helper-small-solves.md`). Letter-pair words: `data/letter-pairs.js` (rewritten 2026-11-19 to the owner's sound rules: X = "sh", J = "y", Q = "qu" only, C = hard c spelled C; one word = the 2nd letter is the first and only clear consonant; two words (2nd word starts with the 2nd letter) always for C, Q and vowels, never for K; vowel as one word only with no other consonant (bee); avoid ph/th/ng/x/soft c-g; initials stay; vivid, suggestive ok but nothing outright NSFW (2026-11-19); a 2nd word used for at most 3 pairs; **since 2026-11-30: J may be "y" or "j", and names and abbreviations the owner knows well are fine** (no-people rule dropped); the owner is choosing their own words in the Letter-pair words spreadsheet (Claude Sheets artifact https://claude.ai/artifact/9cnbp4jDESB9YfrVArhQzq, column "Use"), to be copied into this file when done and the checker loosened to match),
  checked by `log/2026-11-19-letter-pairs-check.mjs` (the 2026-10-23 checker is superseded). Letter pairs page: By 1st / By 2nd letter switch (`cubing-helper:letter-pairs`). See `log/2026-10-23-blind-drills.md`.
  The **Commutators** section (2026-10-23): Basics, Corner cycles, Corner table, After 8355,
  Twists & parity, Edge cycles. Basics (`3x3/bld/commutators.html`, `data/commutators.js`)
  explains commutators (insertion + interchange), the effect of changing the
  interchange turn, how to build one, and seven set-up-then-solve exercises
  (setup scramble and picture shown, solution behind a button). From notes
  the user pasted 2026-10-04 (the paste began mid-explanation, so the opening
  paragraph and the picture strip are ours). Every table row, cycle and
  exercise was checked by simulation; one explanation in the paste was wrong
  (`(R' D' R D)×2` twists four corners, not one) and is corrected on the page.
  No mnemonics for most of it: the cipher has no D letter.
  **Corner tabs rebuilt around three bases (2026-10-21):** "Corner cycles"
  (`3x3/bld/corner-cycles.html`) teaches buffer V with three base commutators
  `[R U R', D]`, `[R U R', D']`, `[R U R', D2]` (and reverses) plus a setup of any
  faces (0-3 moves, mean 2.1; every pair is base + setup). Data `data/corner-bases.js`
  is generated and checked by `log/2026-10-21-bld-three-base.mjs` (`--write`).
  The old full table (one shortest commutator per pair) moved to "Corner table"
  (`corner-table.html`), twists and parity to "Twists & parity" (`corner-twists.html`),
  both still using `data/corner-cycles.js`. The older notes below describe that table.
  **"After 8355" (2026-10-21, `3x3/bld/corner-8355.html`; one page since 2026-10-23 with a switch
  "Setups: R U F D only / Any face (L, B too)", kept in localStorage `cubing-helper:corner-8355`,
  `?setups=lb` selects any face; `corner-8355-lb.html` is a redirect there, keeping the hash; the
  sections below follow the switch, section 3 shows in both):** for someone who finishes the first two
  layers with 8355, so only the corners UBL UBR UFR UFL (A-D) and DFR (V) are unsolved. Lists the 108
  pairs among them (12 target stickers on 4 corners), same three bases, setups restricted to R U F D
  (no L/B; mean 2.78 setup moves vs 2.15 with any face; max 15 moves). Data `data/corner-8355.js`,
  generated and checked by `log/2026-10-21-bld-8355-corners.mjs` (`--write`).
  **Any face (was the "After 8355 (L/B)" tab):** the same 108 pairs with setups of any face
  (setup moves 1/2/3 = 18/56/34, none longer; mean 2.15, mean 11.70 total moves, max 14). Data
  `data/corner-8355-lb.js` from `node log/2026-10-21-bld-8355-corners.mjs --lb --write`.
  Section 3 (2026-10-22; shown for both setup choices; two of its 12 cards use L2): "put the corners in place, twist later" — the easiest commutator for each
  of the 12 ordered pairs of corners (orientation ignored), with pictures and the site-wide Pictures / 3D toggle (render-cases `palette: WHITE_TOP` keeps 3D white-on-top); memo by pieces,
  then fix twists with the owner's twist algorithm. Checked on all 4,860 positions (at most 3 pairs, then at most
  3 twists) by `log/2026-10-22-8355-placing.mjs --write` (`data/corner-8355-place.js`).
  **Two more tabs are built (2026-10-16):** "Corner cycles"
  (`3x3/bld/corner-cycles.html`, buffer DFR (the corner Old Pochmann's swap exchanges with UBL), letters V/K/P, traced from V: 378 pairs, twists, odd count,
  setup moves, lookup, 8 exercises) and "Edge cycles" (`3x3/bld/edge-cycles.html`,
  buffer UF: 440 pairs, flips, 8 exercises). Their tables are generated and
  checked by `log/2026-10-16-bld-cycles-generate.mjs` (`--write` rewrites the
  GENERATED blocks in `data/corner-cycles.js` and `data/edge-cycles.js`). **Open:**
  the edge side of an odd number of letters is not on the page (the first
  method tried solved 1 of 493 random scrambles); the owner chose to teach the
  corner side only. Corner parity uses the Old Pochmann corner swap
  (`BLD_CORNER_SWAP`: UBL↔DFR and two edges) with U/L/B setups that bring the last letter to E.
  Setup moves are shown in orange (`js/move-format.js`). Long pages get "On this page" from their
  `h2.section-heading[id]` headings (`data-short` = short label), built by `js/site-chrome.js`
  (`js/page-jump.js` was removed 2026-10-23).
- **2x2 Ortega** — all 7 OLL (corner-orientation) cases plus all 5 PBL
  cases. `data/ortega.js`.
- **4x4** (2026-12-10, folder `4x4/`, copied by the deploy workflow; menu Other puzzles › 4x4, Home row): Reduction page
  (`4x4/index.html`: centres, edge pairing, 3x3 stage + OLL/PLL parity, Yau as the next step) and Meyer (Roux) page
  (`4x4/meyer.html`, Partial: built from the wiki text and the Kian Mansour video transcript the owner pasted 2026-12-10: steps,
  the move sets that keep the 1x3x4 block in the left and the bottom-back positions, the 3-2-3 pairing method as the video shows it,
  parity (video's OLL parity, pure slice OLL parity, PLL parity; block-safe), Shadowslice-Meyer; plus **our own pairing table** found by simulation (one edge
  at a time, 8 rows, `log/2026-12-10-meyer-pairing.mjs`: 2,000 whole cubes); NOT built: the video's 3-2-3 as a case list; see `log/2026-12-10-meyer.md`). Our own **N×N simulator**
  `js/cube-nxn.js` (notation R, Rw, 2R inner slice, x y z; pages write Rw and 2R, never r) and picture `js/cube-nxn-draw.js`;
  algorithms in `data/four-by-four.js`, every claim checked by `log/2026-12-10-4x4-check.mjs`. **Move players** (owner, 2026-12-10): a
  3D cube under every algorithm, always shown, starting at the case, Back / Next / Play (`js/nxn-player.js`, `.nxn-player`
  with `data-alg` / `data-before` / `data-name` / `data-only` (grey all but centres, a block, a slot), `|` for parts; **every player starts at the case it solves, never from solved** (owner); `js/move-runner.js` and `js/cube-rotatable.js` take `size` and
  `turnOf` for other sizes); checked by `log/2026-12-10-4x4-players-check.mjs`. The notation pictures stay still pictures. **How to remember** blocks (owner, 2026-12-10: pattern first, then cipher words with w / 2-prefix written literally, no new letters) under the parity algorithms, the pairing and flip moves and the Meyer inserts: `data/four-by-four-memo.js`, `<div class="nxn-memo" data-memo=KEY>`, checked by `log/2026-12-10-4x4-memo-check.mjs`. **Yau page** (`4x4/yau.html`, 2026-12-10, Partial; research in `docs/yau-method-research.md`): owner chose cross on the bottom (players `data-palette="white-bottom"`: white bottom, green front, orange right), **our own** last-cross-edge table (left half into the front-left top: `YAU_ANCHOR`; partner: the Meyer rows + PAIR/FLIP, then F) and **our own** 3-2-3 (take middle pairs out with `R U^k R'`, `Uw'`, partner of the front-left bottom half into the front-right top by `YAU_INSERTS`, y, up to 3, `Uw`; pairing table when no row fits), J Perm's special cases in words, speedcubing.org's two sequences; checked by `log/2026-12-10-yau-tables.mjs` (2,000 cubes each step; 3-2-3 + table ~56 moves vs ~109 table alone). **Last two edges: J Perm's four algorithms (owner pasted 2026-12-10, `YAU_L2E`): loose edges on top front+back (two left halves match → `Rw' F R' F' R U' R U 2R`; front-left matches back-right → `x' Rw2 D2 Rw' U2 Rw D2 Rw' U2 Rw'` then x) or front+right (front-left matches right-front → `Rw2 D Rw' U2 Rw D' Rw' U2 Rw'`; halves at the front-right corner match → `Rw U2 Rw D Rw' U2 Rw D' Rw2`); lift from a middle slot with `R U R'`; rules checked on all 32 arrangements and 448 placements (mean 12.9 moves).** **Read `docs/4x4-notes.md` before 4x4 work** (checked facts, what was tried for Meyer edge pairing). Note: the OLL parity algorithm
  also moves/twists the two front top corners (checked); PLL parity needs a U2 after it. `log/2026-12-10-4x4.md`.
- **Megaminx** — last-layer notes (Gray star, align star, Gray corners).
  Earlier steps are placeholder, and there's no interactive 3D preview yet
  (see `docs/plan.md`'s Open questions). `data/megaminx.js`.

`data/corner-orientation.js` holds the 7 last-layer corner-orientation
cases (Sune, Antisune, H, T, L, U, Pi) shared by 2x2 Ortega's OLL step and
Roux's CMLL — they're the same cases and algorithms on both. CFOP's 3x3 OLL
cases are genuinely different algorithms (they also have to preserve edge
positions) and stay separate in `data/oll.js`.

## The mnemonic cipher

The user encodes algorithms as words built from a personal letter-substitution
cipher (e.g. "Sassy" = RUPV = `R U R' U'`). **Always decode/encode through
`docs/mnemonics.md`** — never invent new letter meanings without confirming
with the user. Every algorithm shown on the site should display both the
standard WCA notation and the user's mnemonic word breakdown.
**Letters added 2026-10-30 (owner):** D, Q = D′, L, J = L′, B, C = B′ (2 suffix on D/L/B too); H, T, W
still free; vowels are word fillers. Pages that say "no mnemonic: no D letter" predate this.

**Exception (2026-10-23):** the full OLL (57) and full PLL (21) lists
(`data/oll-full.js`, `data/pll-full.js`; their sections on the OLL and PLL
pages, and their sets in Recognition practice) show standard names and
notation only: no mnemonic words and no Libby's line. The user asked for that.

## Libby's notation

2-look OLL and PLL cards (and any alternative algorithm on them) also show a
**"Libby's:"** line: R=1, U=2, R'=3, U'=4 (Sassy = `1234`), R2 = `11`, U2 =
`22`, every other move as written, spaces following the mnemonic words
(`js/libby.js`; rules and the user's examples in `docs/mnemonics.md`). It's
switched on per page with `renderCases(id, cases, { libby: true })` — only the
two 2-look pages use it so far. The line is computed from the algorithm and its
mnemonic chunks, so a new case there gets it automatically.

## Terminology

The user calls `R U R' U'` **Sassy**. Always write Sassy — never the name
other sources use for it — including when rewriting pasted text from the
wiki or anywhere else (user request, 2026-10-03). Method names that contain
that other word are written with Sassy too (e.g. the 8355 variant "Sassy
Method").

## Working conventions

- Standard WCA move notation for all algorithms; mnemonic word shown
  alongside, never instead of.
- Method cards on the CFOP hub (`.method-card`) are clickable all over, not
  just the "Open →" link: the card's link stretches over the card via CSS, so
  any new card only needs a link inside it. Cards with no link (e.g. "Coming
  soon") stay inert. Home rows (`.row-card`) are clickable all over through
  their `.row-main` link.
- Keep pages static and fast — these are lookup and practice tools used
  mid-solve or while practicing, not a heavy app. Practice pages compute what
  they need in the browser (e.g. a solver's tables built on page load) rather
  than loading large precomputed tables or outside services. Algorithm lists
  in `data/` are fine even when a script generated them (keep the script and
  its checks in `log/`).
- Practice pages: one page per drill area, listed as a page of the Practice
  section in `MENU` (Recognition, Blind drills, Blind memo, 3-Style solves, Pair drill, Trace check so far; the menu and
  section row come from there — no hand-written tabs). The current item is kept in localStorage (`cubing-helper:<page>`),
  answers are hidden until a button is pressed, and anything generated (a
  scramble, a solver's solution) is checked by simulation in a Node checker
  kept in `log/`.
- When adding a new algorithm/case, update `docs/mnemonics.md` if it
  introduces new cipher letters, and add a dated entry to `log/`.
- Check `docs/plan.md` for current site structure and roadmap before
  restructuring pages/nav.

## Branch workflow

Develop on the session's designated feature branch (the session instructions name it; e.g. `ccr-30dfe743-5np96h`),
verify locally (see "Verification" below), then **merge to `main` and let it
deploy automatically** — the user has given standing permission for this, so
it does not need to be asked for each time. Only pause to ask if something
about a specific change feels like it should get a human look first (e.g. an
algorithm you can't verify, a structural change to the site).

## Verification

Before merging to `main`, check new/changed pages with a local static server
(`python3 -m http.server` from the repo root) plus a headless-Chromium
check (screenshots + console error capture) — this has caught real bugs
before (e.g. a flexbox overflow clipping long algorithms). The 3D view can
be checked too now it's self-hosted: launch Chromium with
`--use-gl=swiftshader --enable-unsafe-swiftshader`, click the 3D button,
and scroll each player into view before screenshotting (players only draw
when visible). `js/cube-sim.js` also works as an algorithm
checker under Node (copy `js/` + `data/` somewhere with a
`{"type":"module"}` package.json): e.g. every CFOP OLL case must leave the
first two layers solved, every PLL case must also leave the top oriented.
Run that kind of check when adding algorithms.
