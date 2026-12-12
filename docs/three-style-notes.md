# 3-Style corners: what is known, decided and checked

Read this before working on any blind / 3-style page or answering the owner's 3-style questions. Everything
marked *checked* was confirmed in the cube simulator (`js/cube-sim.js`, helpers in `log/three-style-lib.mjs`)
in an earlier session — do not re-simulate it unless the data changes. Last updated 2026-11-08.

## How to talk to the owner about it

- **Speffz sticker letters only.** Never UFR / DFL / "corner V" names (owner: "I can't imagine these, I am
  learning Speffz"). Say "D′ moves K into the G position, then the commutator moves buffer → G → D".
- **C is always "the buffer".** No "helper" in 3-style (that is an Orozco word for B).
- **Orozco is the bridge.** Explain new ideas as "like Orozco, but …". The owner understands Orozco's bases
  as interchange (U′) + outside position (L / H / O).
- Terms (from the Commutators page): **insertion** (the 3-move R … R′ part), **interchange** (the single
  turn), **positions** named by sticker letter. Slot words used once: insertion slot / interchange slot /
  outside slot — prefer "position" and letters.
- Short, phone-sized answers, tables, outcome first; no analogies. Repeated patterns are easier for the owner
  than shorter non-repeating ones (kept the 18-move twist over a 16-move one).
- Moves the owner dislikes: M (M′ and M2 fine), L as a main move, B (setups only, and even then avoided).

## Letters (checked)

| Corner (top/bottom letter) | Stickers |
|---|---|
| A | A E R | 
| B | B N Q |
| C (buffer) | C J M |
| D | D F I |
| U | U G L |
| V | V K P |
| W | W O T |
| X | X H S |

Left layer = corners A, D, U, X (stickers A E R, D F I, U G L, X H S).

Where one turn sends each sticker (checked; `X→Y` = the sticker at X goes to Y's place):

| Turn | Moves |
|---|---|
| U | A→B B→C C→D D→A E→Q F→R I→E J→F M→I N→J Q→M R→N |
| U′ | A→D B→A C→B D→C E→I F→J I→M J→N M→Q N→R Q→E R→F |
| U2 | A→C B→D C→A D→B E→M F→N I→Q J→R M→E N→F Q→I R→J |
| D | G→K H→L K→O L→P O→S P→T S→G T→H U→V V→W W→X X→U |
| D′ | G→S H→T K→G L→H O→K P→L S→O T→P U→X V→U W→V X→W |
| D2 | G→O H→P K→S L→T O→G P→H S→K T→L U→W V→X W→U X→V |
| R | B→T C→Q J→B K→C M→N N→O O→P P→M Q→W T→V V→J W→K |
| R′ | B→J C→K J→V K→W M→P N→M O→N P→O Q→C T→B V→T W→Q |
| L | A→I D→L E→F F→G G→H H→E I→U L→X R→D S→A U→S X→R |
| L′ | A→S D→R E→H F→E G→F H→G I→A L→D R→X S→U U→I X→L |

D and L never touch B or C, so D/L setups never move the buffer; B is the only top position they cannot
reach (so pairs with N or Q need the buffer to move, unless B turns are used).

## The four families of bases (checked; on the By base page and 3-Style solves)

A base = commutator that solves a pair with no setup. Middle turn of the insertion and the interchange are
always on opposite layers.

| Targets | Insertion | Interchange | D turn picks |
|---|---|---|---|
| B + O/H/L (Orozco) | `R D R′` | `U′` | O = D, H = D′, L = D2 |
| D or A + G/P/S | `R′ D R` | D: `U′`, A: `U2` | G = D, P = D′, S = D2 |
| P + L/T/H | `R U R′` | the D turn | L = D, T = D′, H = D2 |
| L + T (extra base) | `L′ U L` | `D2` | – |

As written (insertion first) the pairs are: O/H/L then B; D/A then G/P/S; P then L/T/H; L then T. Halves
swapped = the reverse pair. Letter sets in D, D′, D2 order: **O H L**, **G P S**, **L T H**.

Why (checked): `R D^k R′` swaps the B position with O / H / L; `R′ D^k R` swaps the buffer's own position
with G / P / S; `R U R′` swaps P's position with the buffer's. `U′` brings C into B, D into C; `U2` brings A
into C; `D`, `D′`, `D2` bring L, T, H into P. **Hand-off spots:** Orozco — R takes B down to T (and O to the
P spot); D/D′/D2 bring P/H/L into T; R′ lifts T into B. G P S — R′ takes C down to K (and P to the O spot);
D/D′/D2 bring G/O/S into K; R lifts K into C. P family — R takes C to Q, U takes Q to M, R′ drops M into P.

The R-family bases unused for pairs: `[R′ D^k R , U]` (0 pairs). Total: 30 R bases (15 groups with reverses)
+ `[L′ U L , D2]` and reverse; 12 groups used + L T.

## The tables (data, all generated and checked)

| Page | Data | Rule |
|---|---|---|
| 3-Style (ours) | `data/three-style-ours.js` | shortest R-core commutator, setups ≤ 3 of R U D F; pairs with B = Orozco algs; mean 10.7 moves |
| Dylan / J Perm | `data/three-style-corners.js` | from the sheet, 11 cells fixed |
| By base | `data/three-style-bases.js` | D/L setups only (≤ 4), buffer never moves; one-target first |

By base numbers (checked): one target moves 184 pairs (mean 11.7), both move 122 (12.3), N and Q 72 (use the
3-Style page's commutators). Same pairs on the 3-Style table: 10.3 / 10.9. One setup per "letter into
position" inside each group; across groups 7 letters go in another way because the usual setup would move the
other target: T into P (group H P), R into D (D S and D G), U into S (D S), I into A (A S and A G), E into P (D P) — each shown as a grey line in that group's table.

"Both targets move" structure (checked 2026-11-08; corrects an earlier "other 44 mostly P family"):

| Group | End positions | Bases | Pairs | Setup shapes |
|---|---|---|---|---|
| G P S, left layer | A or D + G or S | `R′ D R`, `R′ D2 R` vs `U′`/`U2` | 78 | L 16, D L 24, L D 18, L D L 14, D L D 4, 4-move 2 |
| G P S, with P | A or D + P | `R′ D′ R` vs `U′`/`U2` | 20 | D L 8, L D 6, D L D 4, L D L 2 |
| P family | P + L/T/H | `R U R′` vs D turns | 24 | D 2, D L 8, L D 4, L D L 6, D L D 2, 4-move 2 |
| Orozco, L T | – | – | 0 | – |

Left-layer group: both end positions on the left layer; both targets already there → one L turn (16).
P family: all on the bottom; both already on the bottom → one D turn (e.g. HL `[D : [D , R U R′]]`).
Built 2026-11-08: the "Both targets move" tab opens with this guide (BOTH_GUIDE in js/three-style-bases.js).

How often a group comes up in a solve (3,000 random solves, 3.8 corner pairs each): A P 33%, B L 20%,
A G 19%, H P 18%, A S 18%, B O 18%, D S 16%, D G 14%, D P 14%, B H 11%, L P 9%, P T 5%, L T 4%.
Learning ladder offered: A P with 0–1 move setups first (the trainer's default), then its 3-move setups,
then H P or A G. Unlearned pairs: do them the Orozco way (1st forwards, 2nd backwards).

Setup-length coverage, buffer still, one target moves (checked): no setup 32, ≤ 1 move 92, ≤ 2 moves 96,
≤ 2 with B 142.

## Orozco step 2 (built 2026-11-08)

Bounded next step after Orozco (owner found full 3-style endless). P plays B's part because L turns never touch P or
the buffer. 2a: `[R U R′ , D/D′/D2]`, positions L/T/H; P with L, D (L), R (L2), X (L′), T, H, G (L), F (L2), E (L′):
18 pairs. 2b: `[R′ D′ R , U2/U′]`: P with A, I (L′), S (L), U (L2); A or D with L (D), T (D′), H (D2): 20 pairs.
Frequency: step 1 48% of solves (0.53 pairs), 2a 13% (0.13), 2a+2b 34% (0.38). Page 3x3/bld/orozco-step2.html,
trainer presets `?preset=step2a|step2` (2a: 1 pair per solve, all share P). Everything else stays plain Orozco.

## Orozco with helper P (removed 2026-12-11)

Removed from the site on the owner's request; the notes are in `docs/archive/helper-p.md`. Its corner (V, K, P) is
now helper V's: `3x3/bld/orozco-v.html`.

## Coverage of the Orozco family (2026-11-09, 5,000 solves)

B pairs 36 (13% of solve pairs, 7.1 commutators per solve); P pairs 36 (7%, 7.4); both 70 (20%, 6.9); both +
helper-P shortcuts 188 = 50% of the 378 (46% of solve pairs, 5.9 per solve; 4-base helper P); plain Orozco 7.6; full 3-style 3.8.
Mixing per pair is fine. **Checker RNG:** use `Math.imul` (the old float LCG was skewed; fixed in all log/*.mjs).

## Orozco B shortcuts and B-or-P per pair (2026-11-10)

Orozco page has a Shortcuts section: 65 letter pairs (130), all need a B turn; quick test O/E/X play B after
B/B′/B2. Per letter, P is shorter for A I U W N Q, B for O T K V, the rest equal (see log/2026-11-10-orozco-b-shortcuts.md).
Quick test levels (2026-11-10, `data/orozco-quick.js` from `log/2026-11-10-quick-tests.mjs`, shown by `js/orozco-quick.js`
on both pages): level 1 (P: L T H; B: O E X) works with every partner, helper-corner letters included (checked, no exceptions);
level 2 = one turn from a level-1 spot, works only with 2-3 listed partners each (partner lands on a base with no setup).

## Third set of 3 bases: helper D and the walk rule (built 2026-11-10)

Full write-up: `docs/third-base-set-status.md` ("Answers"); checker `log/2026-11-10-third-helper-set.mjs` (ALL OK).
- Only three corners can hold an Orozco-style helper (two free faces): B (D, L free), P (L, B free), D (D, B free).
  Third set = **helper D**: `[R′ D^k R , U′]`, positions G / P / S (recommended, already the "D + G/P/S" family), or
  `[F D^k F′ , U′]`, positions K / T / H (shorter setups). Either + the 6 known = 378 / 378, setups ≤ 3 of D L B.
- Helper D twist `(R′ D′ R D)×2 U′ (D′ R′ D R)×2 U`; F: 1st twist, 2nd backwards; I the opposite. 3,000 whole solves.
- **Walk rule** for any pair: each letter has one walk into a helper's place (0: B P D; 1: O E X → B, L T H → P,
  R → D; 2: A G N W via H, Q S via T, K via O, F via E, U via X → B, V via X → D; I never walks). Walk the letter with
  the shorter walk, then the other letter's setup for that helper. All 378, mean setup 2.02; 5 exception pairs
  (IK, IR, IU, RV, UV) have listed 3-move setups.
- Owner chose `[R′ D^k R , U′]` (2026-11-10). Built: `3x3/bld/orozco-d.html` (data/orozco-d.js, js/orozco-d.js,
  log/2026-11-10-orozco-d.mjs) and `3x3/bld/walk-rule.html` (js/walk-rule.js, data/walk-rule.js). Menu section
  "Orozco helpers" holds Orozco step 2, Helper P, Helper D, Walk rule. Not built: a 3-Style solves preset for the walk rule.

## Hard letters and Buffer moves (2026-11-11)

I, V, Q, U pairs (132, 30% of solve pairs) are long with the walk rule (13.1): D/L/B barely move them and no 8-move
buffer base contains I, N or V. A 4th helper (Q) clears the 5 exceptions but helps little; the U family
`[R/L B^k R'/L' , F2]` was rejected (owner: no B in a base). Built instead: Buffer moves page (owner's 9 bases only, setups that may
move the buffer, R U F D first, L/B when 1+ move shorter): 104 hard pairs 13.4 → 11.3, plus 32 other big savings. See log/2026-11-11-buffer-moves.md.
**Readings (checked):** a base turns the same three corners whatever the setup; read from C, M or J it gives three
sticker cycles (L base: C → L → B, M → U → Q, J → G → N). A buffer-moving setup lands the pair on one of them; the page
shows it as Usually / Here / Holds (owner found "the faces next to it" hard to see, Q → G).

## A group and rotations (2026-11-16)

B + D + A `[R' D^k R , U2]` beats B + D + P on every measure (buffer still 11.43 vs 11.55 per pair; buffer may move
10.40 vs 10.60; 36.4 vs 37.1 corner moves per solve); B + D alone 37.7. A group page built; other pages keep P until the
owner says. One cube rotation (owner finds rotations fine, like M2): 34.2 per solve, 244 pairs with 0-1 setup moves
(vs 74). Details in log/2026-11-16-a-group.md.
**Fixed rotation + a whole group from that angle (checked, rotation counted as moves): no gain** (≤ 8 pairs, ≤ 0.2 moves
per solve, every rotation × B/D/A). Per-pair rotations were rejected by the owner (error prone). Don't re-test.
**New groups, buffer still (checked, 69 Orozco-shaped groups, any faces):** best add 2.4 moves per solve to B + D + A
(40.0 → 37.6) but use L or B as main moves (`[L U2 L' , D^k]`, `[L' D^k L , U2]`, `[L B^k L' , F2]`); best without L/B:
`[F' U' F , D^k]` (K with G O S) 38.7, `[F D^k F' , U2]` (A with K T H) 38.8. Orozco with helper A is built (setups F' X F).

## Helper F (2026-11-17)

Setup length depends on the helper's corner: only B's, P's and D's corners (B N Q, P K V, D F I) have two faces that leave
buffer and helper alone, so their groups have 1-2 move setups; A's corner has one (3-move setups) — the owner found the A
group too hard. Built Orozco with helper F: `[U' R' U , L^k]` = z [R' D' R , U^k] z', setups D/B 0/1/2 = 3/11/4.
Fourth group (asked): Q group `[U F U' , B^k]` = x y [R U R' , D^k] halves the pairs needing 3+ setup moves (88 → 44).
See log/2026-11-17-orozco-f.md.
Helper K built (owner rejected Q: two rotations). Both F and K are done holding the rotation for the whole corner phase;
Walk rule / Buffer moves / Pair lookup marked outdated (still B, P, D).
Plan for redoing them with B, D, F, K (not built; for an eval by another agent): `docs/four-helper-plan.md`.

## Picking a group for a pair (2026-11-16, plan only)

`docs/four-helper-picking-rule.md`: level 0 pair has B/D/F/K (41% of solve pairs); level 1 a one-turn letter E G H L O R S X
(42%); level 2 only A I N P Q T U V W (17%: one turn makes one letter S, X, H or L). Owner: four groups only, rotate around
each F or K pair, level 2 must not be two-step Orozco or a separate list. Open: E G O X choice, level 2 option.
Checker `log/2026-11-16-picking-rule.mjs`.

## Picking table with seven helpers (2026-12-12, owner)
Replaces the fixed rule: every pair takes its shortest buffer-still commutator over B D F K Q P V (≤1 D/L/B turn; two turns only for
AI AN IN and reverses). Ties: no rotation first. 37.6 corner moves a solve vs 40.0 (rule) and 37.8 best-with-≤1-turn per the analysis
(`log/2026-12-12-all-helpers.mjs`); a fixed letter rule over the 7 helpers was 38.5, adding P/V only for old level 2 was 38.9. Owner
chose the per-pair shortest, without the I and N sets. No exceptions remain. Data: data/pair-rule.js.

## Helper Q in the rule (2026-11-30, owner)
Pair with Q -> helper Q (level 0, 36 pairs, none longer); two of R S T -> helper Q (level 1, back-face turn, no setup, 6 pairs).
Q is out of the level-2 order (A I U V W N P T). 42 rows changed, 118 moves saved over 378 pairs; levels 0/1/2 = 164/162/52.
The other Q-shorter pairs stay Option 2 (data/pair-q.js, 52). Exceptions unchanged. Checked: log/2026-11-18-pair-rule.mjs,
which-group / pair-drill / pair-decide / four-helper-drill checkers. Fallback for unknown pairs: Which group? #fallback.

## Which group? and Pair lookup built (2026-11-18)

Pages built on `data/pair-rule.js` (`js/which-group.js`, `js/pair-lookup.js`): the rule of the section above with the owner's
decisions (four groups; E, O, X to B, G to K; F and K pairs rotated first and done as seen; level 2 first turns Q A I U V W N P T;
8 exceptions show their `best`). A pair and its reverse share the shorter setup. Buffer moves is only the optional shorter line in
Pair lookup. Walk rule page replaced (redirect); Buffer moves page kept, marked Outdated. Not built yet: the drill
(level-filtered, steps revealed one at a time) from the spec's section 7. Rings and face corners typed in the JS are checked by
`log/2026-11-18-which-group-check.mjs`.

## The deeper goal (owner interview, 2026-11-17)

`docs/three-style-deeper-goal.md`: the owner wants to work pairs out live from a fixed toolkit; the blocker is mentally
tracing stickers through turns (3-move setups, setups moving two pieces: "can't see why", "lose count of turns"; traces by
picturing) plus too many choices in the pair rule. Keep the four helpers; add a tracing skill path beside them (proposed:
a Tracing practice page, levels 1-5). Not built; owner to confirm.

## Decisions (owner)

- **D and L setups only on By base; no B.** B was tried: B wherever shorter → 268 one-target pairs but 26 new
  bases (56 total) and 104 B setups; B only to fix problems → 46 bases. Owner: 46 is too many.
- **One extra base only:** `[L′ U L , D2]` (fixes LT, TL no setup; TX, XT with `L′`; LR, RL with `D2 L2 D2`).
- **Pairs with B keep the owner's Orozco commutators**, no alternatives (shorter ones save 1–3 moves on 16).
- **Twist:** keep `(R′ D′ R D)×2 U (D′ R′ D R)×2 U′` (18 moves). It cancels to 16
  (`R′ D′ R D R′ D′ R U R′ D R D′ R′ D R U′`, the D U D′ = U cancellation) but the owner prefers the
  grouped 18. Nothing on the site changed.
- **Parity (M2 edges):** last letter X → pair X then B, then the R U F Ra
  `R U R′ F′ R U2 R′ U2 R′ F R U R U2 R′ U′`; if X is B/N/Q only the Ra. Owner knows Ra (Orozco) and the
  T-perm (Old Pochmann). 3-style *edges* parity (UF buffer, usually a J-perm style swap) is not built; offered.
- **Twisted corners in Orozco** (e.g. B, C, D twisted in place): no extra move needed — buffer twist sorts
  itself (start with a cycle break); D twisted = two letters "D then F/I"; B twisted = "B then N/Q" (skip +
  twist). Checked on 40 scrambles.
- 46 bases too many; "number of bases" has no standard — Dylan's sheet: 8 cores cover 325/378.
- Core-count experiment (asked, nothing changed): 1 core group → setup 2.5 / 12.0 moves; Orozco's 3 → 2.6 /
  11.9; 4 → 2.0 / 11.1; R vs U only (6) → 1.8 / 10.7; ours (12) → 1.6 / 10.7; any 3-move insertion R U D F
  (24) → 1.4 / 10.2; all faces (80) → 0.6 / 8.9.

## Pictures (how they are drawn)

- `js/sticker-cube.js` `makeCube()`: see-through cube, sticker squares on their own faces, hidden faces
  (L, B, D) dashed; `labelAt` (beside corner) and `labelNear` (beside the square, when two stickers of one
  corner are labelled).
- Colours: buffer blue; swapped position pink thick; D-turn partners / insertion turn green; interchange
  orange; hand-off spot yellow; R lift purple; setup moves purple dashed, start position grey.
- Text: `colourCore()` in `js/three-style-families.js` colours the insertion's middle turn green and the
  interchange orange.
- Only the twist table ("Twisted corners") still uses flat nets.

## Working notes (tooling)

- Quick check snippet: `import { permOf, spotOf, letterAt } from './three-style-lib.mjs'` in a file inside
  `log/`; `to(alg, l) = letterAt.get(permOf(alg)[spotOf(l)])` gives where sticker l goes. Delete the temp file
  (the stop hook complains about untracked files).
- `node --check` on a `.js` ES module can miss errors: copy it to the scratchpad as `.mjs` first. A `'` inside
  a single-quoted JS string broke the families module once.
- Cache versions chain: `three-style-page.js?v=` is imported by three-style.html, three-style-corners.html,
  js/three-style-bases.js, js/three-style-drill.js; bump `three-style-drill.js?v=` in blind-drills.html and
  `js/three-style-bases.js?v=` in three-style-bases.html when they change. `sticker-cube.js?v=` is imported by
  page, families and bases modules — keep them equal.
- The local `python3 -m http.server 8765` dies between turns; restart before screenshots.

## I and V: floating buffer and I / V groups (exploration, 2026-12-10, nothing built)

Owner asked how to dissolve the exceptions and shrink level 2 (I and V are the problem; N is fine, twist it).
- **Permanent buffer B changes nothing:** turn the cube `y` and B is in C's place; the hard letters become M, R, W (I, N, V as seen).
- **Floating** (after C's cycle closes with an even count, turn so B / D / A is the buffer, trace on as seen): rough simulation
  `log/2026-12-10-float-buffer.mjs` (3,000 scrambles, twists/parity not modelled, tracer not yet checked by executing):
  35.3 → 32.2 corner moves per solve (B, else D, else A; floats 29% of solves), mostly from saved cycle breaks; level-2 pairs per
  solve 0.43 → 0.37, exceptions unchanged. Floating to B makes M never a target, but R and W become hard in that part.
- **No 8-move commutator with the buffer contains I, N or V; 9-move ones do** (12-move commutators that cancel to 9, e.g.
  `[R U2 R' , R2 D^k R2]` = `R U2 R D^k R' U2 R D^-k R2`, BI XI UI): 24 no-setup pairs each for I and V, in families of 3 like Orozco.
  I families: `[R U2 R' , R2 D^k R2]`, `[R' F2 R , R2 B^k R2]`, `[L F2 L' , L2 B^k L2]`, `[L' U2 L , L2 D^k L2]` (+ reverses).
  V families: `[D' F2 D , D2 B^k D2]`, `[D R2 D' , D2 L^k D2]`, `[U' R2 U , U2 L^k U2]`, `[U F2 U' , U2 B^k U2]` (+ reverses; all use L or B).
- **I group (setups D/B) + V group (setups L/B)** for pairs without B D F K Q (`log/2026-12-10-i-v-helpers.mjs`, each pair checked as a
  pure 3-cycle; whole solves not run): 56 pairs move to them (34 no setup, 22 one move); **exceptions 8 → 0; level 2 52 → 28** (left:
  pairs of A N P T U W); mean per pair 11.45 → 10.94. Without L/B bases: I covers 26/36 I-pairs, V none.

**Built 2026-12-10 (owner: "solve N this way too; L and B fine; anything with I, N or V; add to Pair lookup, not replace"):** Pair lookup
shows "Option: helper I / N / V" for all 102 pairs with I, N or V. Each base is one turn + an 8-move commutator (9 moves after
cancelling), e.g. `[R : [U2 , R D R']]`; setups keep the buffer and the helper's corner still (I: D B; N: L D; V: L B), 0/1 moves =
72/30, a pair and its reverse share the setup; 36 bases up to reverse. Every one is shorter than the rule (1310 → 978 moves over the
102 pairs; level-2 pairs with I/N/V 34/34 shorter; exceptions IR RI LV VL 14 → 11, RV VR 12 → 9, VW WV 13 → 9). Checked by
`log/2026-12-10-pair-inv.mjs` (pure 3-cycles, 3,000 whole solves). The rule itself (Which group?, drills) is unchanged.
Page and drill (2026-12-10, owner): `3x3/bld/orozco-inv.html` (Orozco helpers, after Helper Q) with see-through cubes before a 3D
model that starts at the case, for every pair; Pair drill mode "I N V". Checked by `log/2026-12-10-inv-drill-check.mjs`.

**Rebuilt 2026-12-10 (owner saw the 12-base version and asked for "an Orozco I"):** one set per helper of shape
`[T : [T Y^k T' , Z2]]`. Over all 102 I/N/V pairs one set saved little (1,310 → ~1,265; 28 pairs at 15 moves), so the owner limited it
to the 40 hard pairs (level 2 or exception), where the best single sets are I `[R' : [R' B^k R , F2]]`, N `[F' : [F' D^k F , U2]]`,
V `[U' : [U' L^k U , R2]]` (534 → 452), plus two extras IU `[R : [R D2 R' , U2]]` and VW `[U : [U B2 U' , F2]]` (both 9; together 436).
Every set reaches all 18 letters with ≤3 setup moves (`log/2026-12-10-orozco-inv-families.mjs`). Owner: show concrete examples before
building next time (now in CLAUDE.md).

## Helper V page; helper P removed (2026-12-11, owner)

- **Orozco with helper V** (`3x3/bld/orozco-v.html`, `data/orozco-v.js`, planner `js/orozco-v.js`, generator
  `log/2026-12-11-orozco-v.mjs --write`): buffer C, 1st letter forwards (buffer → X → V), 2nd backwards; base
  `[U' : [R2 , U' L^k U]]` (forwards) / `[U' : [U' L^k U , R2]]` (backwards), `L` = S, `L'` = Q, `L2` = U; setups L and B
  (≤ 3; 0/1/2/3 = 3/4/6/5), mean 12.4 moves a letter; V skip; K and P twist with the V, K, P corner's twist
  `(R D' R' D)×2 F (D' R D R')×2 F'` (K: 1st twist backwards, 2nd twist; P: 1st twist, 2nd backwards); parity = last letter
  plain Orozco + Ra. 3,000 whole solves. About 94 corner moves a solve against plain Orozco's 76 (20,000 solves; the
  owner chose it anyway to learn V as a helper). The 14 hard pairs with V (one commutator, incl. VW/WV extra) moved there
  from the Helpers I, N, V page, which is now "Helpers I, N" (26 pairs, 348 → 286 moves). Blind drills corner method
  `?corners=orozcoV` replaces `orozcoP` (old links and saved choices map to V).
- **Helper P removed everywhere on the site:** page `orozco-p.html` is a redirect to the V page, menu and Home link
  replaced by Helper V, compare rows with P dropped from the F, K, Q pages, the P column dropped from the D page.
  `js/orozco-p.js` and `data/orozco-p-shortcuts.js` deleted; `data/orozco-p.js` kept for the log scripts (and the twist).
  Still on the site and built on P's bases: **Orozco step 2** (pairs with P in one commutator) and **Buffer moves**
  (marked Outdated) — not removed, waiting for the owner's decision.
- **Later the same day (owner):** helper V uses **one base only**, `[U' : [R2 , U' L U]]` (every letter into S; Q and U each
  2 moves longer, about 1.3 moves a solve more; setups 0/1/2/3 = 1/6/6/5); the V set in `data/pair-inv.js` is the S base too (UV,
  VU 9 → 11; the 40 hard pairs 534 → 440 with the rule's 534). **Orozco step 2 and Buffer moves removed** (redirects).
  **What is left after Helpers I, N and V:** exceptions 0 of 8; level 2: 18 of 52 pairs, all made only of A, P, T, U, W
  (AP AT AU AW PA PT PU PW TA TP TU UA UP UT UW WA WP WU; 12–14 moves with the rule).

## Helper P back with L, T, H (2026-12-11, owner)

Owner asked what helper P does well and whether its A base was the best: with three bases, L T H (the pure `[R U R' , D^k]` family)
and L H A (the old set) are equal per letter (10.11) and per solve (71.9 vs 71.0); L T H A is shortest (9.78, 69.0). Owner chose
L T H, built like the helper V page: `3x3/bld/orozco-p.html`, `log/2026-12-11-orozco-p.mjs`. As one-commutator pairs (D L B setups,
buffer still) helper P beats the rule + I/N option in 52 pairs without P (14 by 3 moves: L with N R S T W, H with T, N with R),
0.71 moves a solve; a letter rule ("P for every pair with L, T or H") is longer overall (32 shorter, 12 same, 52 longer). Letter by
letter P is shortest for A, N, T, W; B for O; D for G, S.
