# Cubing Helper — Project Plan

## Goal

A quick-reference and practice site for recalling how to solve, and
practising, the Rubik's cube family: 3x3 (multiple methods), 2x2,
Megaminx. Hosted free on GitHub Pages.

## Decisions made (2026-09-26)

| Question | Decision |
|---|---|
| Tech stack | Plain HTML/CSS/JS, no build step |
| Graphics | Self-drawn pictures by default, toggle to cubing.js 3D (changed 2026-09-27 — was 3D-first) |
| V1 scope | 3x3 CFOP: just the OLL/PLL cases in the user's notes |
| Other methods (Roux, Beginner's, 2x2, Megaminx) | Placeholder pages/nav now, content later |
| Mnemonics | Custom letter-substitution cipher, decoded in `docs/mnemonics.md` |
| Practice tools (2026-10-16) | Allowed: the site can have practice pages (drills, scrambles, hidden answers, checks) as well as reference pages. No timers, statistics or session history unless asked for |

## Site structure (v1)

- `index.html` — landing page, links out to each puzzle/method
- `3x3/cfop/oll.html` — 2-look OLL cases
- `3x3/cfop/pll.html` — 2-look PLL cases
- `3x3/cfop/f2l.html` — F2L map (all 41 cases), transcribed from the
  dogschasingsquirrels chart — credited on the page. A page of the CFOP
  section ("F2L map"); has a "Find a case" search/filter panel
- `3x3/roux/index.html` — CMLL done (shares the same 7 cases as Ortega's
  OLL); LSE built out 2026-10-06 (4a EO, 4b UL/UR, 4c M slice, DFDB —
  added on request, verified by simulation); block building still placeholder
- `3x3/beginners/index.html` — all 7 steps (1–4 standard method, not from
  the user's notes; 5–7 from their notes), one numbered section per step
  with a goal and "how", previous/next links, and the steps in "On this page"
- `3x3/8355/index.html` — 8355 method (Reheart Sheu; from the wiki text the
  user pasted, not their notes): 5 steps + example solve + "getting faster",
  its own one-page section "8355" in the menu
- `3x3/bld/index.html` — Blind Overview: order of a solve and the letter nets, with links to
  `m2.html` (M2 edges: setup table + parity) and `old-pochmann.html` (corner tips, swap, setup
  table) — split out of the old single page on 2026-10-23; old `#edge-*` / `#corner-*` anchors on
  index.html redirect to the new pages. From the user's notes.
- `3x3/bld/letter-pairs.html` — Letter pairs (Blind section): a word for every pair of memo letters
- `3x3/bld/corner-8355.html` — After 8355 (Commutators section), one page since 2026-10-23 with a
  "Setups: R U F D only / Any face (L, B too)" switch (`?setups=lb`); `corner-8355-lb.html` redirects there
- `3x3/practice/blind-drills.html` — Blind drills (Practice section)
- `3x3/bld/practice.html` — "Blind memo" (Practice section): scramble + colour net, memo
  letters worked out, moves for each letter (hideable letters for recall)
- `3x3/roux/practice.html` — "Block practice" (Roux section, built 2026-11-19): first block (goal ladder),
  second block and last-pair drills with an in-browser shortest-solution search in a worker. Spec:
  `docs/roux-block-practice-plan.md`
- `3x3/bld/commutators.html` — "Commutators" tab: how commutators work,
  variants, building one, 7 exercises (from notes the user pasted)
- `3x3/bld/corner-cycles.html` — rebuilt 2026-10-21 around three base commutators plus
  a setup (`data/corner-bases.js`); the old full table is `corner-table.html` and twists/parity
  is `corner-twists.html`. The entry below is the original build.
- `3x3/bld/corner-cycles.html` — "Corner cycles" tab, built 2026-10-16
  (choosing which corners to cycle, buffer DFR traced from V; setup moves; lookup of all
  378 letter pairs; 8 fixed exercises). Spec: `docs/bld-corner-cycles-plan.md`;
  generator and checks: `log/2026-10-16-bld-cycles-generate.mjs`
- `3x3/bld/edge-cycles.html` — "Edge cycles" tab, built 2026-10-16 except the
  odd-count edge method (the page teaches the corner side only, owner's choice). Same approach for
  edges, buffer UF; 440 pairs; flips. Spec: `docs/bld-edge-cycles-plan.md`
- `3x3/heise/index.html` — Heise method (Ryan Heise), from a pasted spec, 2026-10-20: four steps with checked
  3-cycle examples; the gaps the spec leaves are listed on the page. Partial.
- `2x2/index.html` — Ortega: OLL and PBL done, all 7 OLL cases recorded
- `4x4/index.html` — Reduction (centres, edge pairing, 3x3 stage, OLL/PLL parity incl. a pure slice OLL parity) + Yau
  as the next step; `4x4/meyer.html` — Meyer (Roux-style 4x4), Partial: steps, centres and last-six-edges parity done,
  edge pairing open. Own N×N simulator `js/cube-nxn.js`. Facts and open items: `docs/4x4-notes.md` (2026-12-10)
- `megaminx/index.html` — Gray star, align star, and Gray corner notes
  recorded; no interactive 3D preview (see Open questions)
- shared: `css/style.css`, `js/algs.js`, `js/render-cases.js`,
  `js/cube-sim.js` + `js/cube-diagram.js` (pictures), `js/view-toggle.js`
  (Pictures / 3D switch), `data/`
  (per-page algorithm data as ES modules — `data/corner-orientation.js`
  holds the 7 corner-orientation cases shared by Ortega and Roux CMLL)
- `3x3/marshall/index.html` — Marshall method (Philip Marshall, "The Ultimate Solution"), from his own page (helm.lu), 2026-10-22: two series with checked pictures, five steps reworded from his text, and a "not checked yet" list (his 1,000-scramble and 65-move figures are not re-measured; steps 2–5 judgement is not coded). Partial.

## Per-algorithm content

Each case shows:

- Case name + when it applies (with orientation note, e.g. `^` = alternate
  orientation from the base case)
- Standard WCA algorithm
- The user's mnemonic word + letter breakdown
- Picture of the case (default), computed from the algorithm
- Interactive 3D twisty player (via the Pictures / 3D toggle)
- OLL only: what the case turns into once you finish 2-look OLL (per the
  user's table) and any alt algorithm + memory-story notes

## Roadmap

- **v1** — CFOP 2-look OLL/PLL (the content in the user's notes); placeholder
  pages for everything else
- **v1.1** — Beginner's Method last layer (match cross colours, match
  corners, orient corners) — done
- **v2** — Full CFOP: F2L map — done (2026-09-27); full 57 OLL / 21 PLL —
  TBD if wanted
- **v3** — Roux: CMLL — done; LSE (4a/4b/4c + DFDB) — done (2026-10-06); block building still to come
- **v3.1** — Roux block practice (first + second block drills) — built 2026-11-19 (planned
  2026-10-16), spec in `docs/roux-block-practice-plan.md`. Other training ideas
  from the same review (case scrambles and recognition quizzes for CMLL/LSE,
  a 4b table drill, a DFDB drill, a full LSE walkthrough, weak-case focus,
  quick-look mode, colour-neutral option) are not planned yet
- **v7.1** — Blindfolded "Corner cycles" and "Edge cycles" tabs (extend
  Commutators) — corner tab done 2026-10-16; edge tab done except the odd-count
  edge odd-count method, left out (corner side only, owner's choice)
  (`log/2026-10-16-bld-edge-cycles.md`)
- **v4** — Beginner's Method: white cross, white corners, second layer,
  yellow cross — done (standard method, 2026-09-27)
- **v4.1** — 8355 method: all steps, examples and shortcuts — done
  (2026-10-03, from the wiki)
- **v5** — 2x2: Ortega (OLL + PBL) — done
- **v6** — Megaminx: Gray star / align star / Gray corners — done (last
  layer only so far); still needs a 3D preview and earlier steps
- **v7** — 4x4: Reduction + Yau done; Meyer (Roux) partial (2026-12-10) — see `docs/4x4-notes.md`

## Open questions / TBD

- BLD cycle tabs: answered 2026-10-16 — edges get their own tab; buffers UFR
  (corners) and UF (edges); tabs "Corner cycles" / "Edge cycles". Still open:
  a 3-style option on the Practice tab (default: not in this version)
- BLD edge tab, odd number of edge letters: answered 2026-10-20 — teach the corner
  side only; the edge side stays off the page.

- Roux block practice: answered 2026-10-16 — default block blue–white on the
  left; show solutions one move longer as well as the shortest. Still open:
  timer/inspection countdown, smaller first-block move set, mnemonics for
  generated solutions, step-by-step picture strip — defaults in
  `docs/roux-block-practice-plan.md` section 10

- 4x4 Meyer edge pairing: no source readable from the build environment (speedsolving.com blocked); our tries did not pair
  every case. Needs the method's text from the owner, or speedsolving.com allowed. Details in `docs/4x4-notes.md`
- Whether to build full OLL/PLL beyond the "struggle cases" — wait and see
- Megaminx method choice for the earlier steps (first layer, etc.) — ask
  when we get there; last layer is settled/recorded
- OLL "Uv" case has no primary algorithm recorded (only the alt) — add one
  if/when the user finds a main algorithm they prefer
- Megaminx has no picture or 3D preview: the simulator only does cubes, and
  cubing.js's twisty-player uses its own megaminx notation, not plain cube
  R/U/F. Now that cubing.js is self-hosted (it includes megaminx) this can
  be tested locally — figure out the notation mapping if a megaminx
  preview is wanted
- F2L map in 3D mode loads up to 48 players on one page; they only draw
  when scrolled into view, but it may be slow on older phones
- Roux LSE: the user's one recorded card (`M U2 M` / `M' U2 M'`, "2o/2",
  "4c") is kept as recorded on the Roux page. Their "2o/2" is the (U+D)-Line
  EO case (Scheopner's notation), and the card reads as the first three moves
  of its algorithm (`M U2 M` + `U2 M' U M'`, mirror `M' U2 M' U2 M U M`),
  matching their wording "M or M' + U2 and reverse". This is our reading;
  asked the user to confirm. On its own the card changes no edge orientation.
- Roux LSE 4a/4b/4c/DFDB are our own derivation, checked by simulation and
  compared with Scheopner's page and athefre's DFDB overview (speedsolving.com
  is still blocked). Our DFDB table is an equivalent, not athefre's convention;
  the EO names are Scheopner's.

## Mobile redesign (2026-10-06)

Done from the approved mockup: shared `js/site-chrome.js` (header, grouped menu,
breadcrumbs, "About this page" — header, menu and breadcrumbs replaced on 2026-10-23, see
"Navigation redesign"), home grouped by puzzle (by menu group since 2026-10-23), new case-card layout
with Libby's line always visible, picture index on OLL/PLL/2x2/Megaminx, Keep
screen on, Partial badge colour, 44 px targets. Decisions and deviations are in
`log/2026-10-06-mobile-redesign.md`. Add new pages to `MENU` in
`js/site-chrome.js`.

## Navigation redesign (2026-10-23)

Built from the approved brief and mockup (`docs/nav-redesign-brief.md`, `docs/nav-mockup.html`,
"menu panel" view). `MENU` in `js/site-chrome.js` has four groups (Methods, Blindfolded, Practice,
Other puzzles) of sections; a section is one page or up to 6. Three tiers, all built by
`js/site-chrome.js` from `MENU`:

1. Header: Menu button, brand, "› <section>". The menu is a 340 px panel on the left over a scrim
   from **900 px**, a full-screen accordion below (multi-page sections open with +/−).
2. Section row: under the title on pages of multi-page sections, plus a kicker with the section name
   above the h1 (the h1 is the page name). Replaces the old `nav.tabs` bars.
3. On this page: from `h2.section-heading` (and `section.step[id]` on steps pages); a sticky control
   on phones, a right-hand column from 900 px; only with 3+ entries; picks up headings added by page
   scripts. Replaces the step bar and the old `js/page-jump.js` "Jump to" bars.

Breadcrumbs and the inline wide-screen nav are gone. Rejected and not built: search, hide-on-scroll
header, recent/pinned pages, bottom bar, new prev/next links, picture index as table of contents,
keyboard shortcuts. Details: `log/2026-10-23-nav-redesign.md`.

## Deploy

Live at https://barneyl01.github.io/cubing-helper/, deployed by
`.github/workflows/deploy-pages.yml` on every push to `main` (it
auto-configured the Pages source on its first run — no manual settings step
turned out to be needed). Feature-branch work gets merged to `main`
automatically once verified locally — see CLAUDE.md's "Branch workflow".

## v1 status

Built: `index.html`, shared `css/style.css`, `js/algs.js` (WCA-notation
algorithm helpers) + `js/render-cases.js` (renders a case list into cards
with an embedded `<twisty-player>`), `data/oll.js` + `data/pll.js` (decoded
algorithm data), the CFOP OLL/PLL pages, and placeholder pages for Roux,
Beginner's, 2x2, and Megaminx.
- `3x3/roux/lse-map.html` — "LSE map" tab (2026-10-22): edge orientation by repeating U' M' until an arrow; data `data/lse-map.js` from `log/2026-10-22-lse-eo-map.mjs --write`.
- `3x3/practice/recognition.html` — Recognition practice (2026-10-23): timed 3D OLL / PLL / CMLL cases with the solution shown afterwards.
