# 4x4 blind (4BLD) research

Read 2026-12-25. Answers the nine questions in the handover, in order. Nothing in the tables is from memory: each table was copied from the source named under it, then run through the supplied 4x4 simulator.

## Main findings

- **Beginner standard:** U2 for x-centres, r2 for wings, then whatever corner method the solver already has. This is what every setup-style tutorial found teaches.
- **Orozco also works on all three piece types.** CubeBase publishes a full Orozco-style set for x-centres (buffer A, helper B) and wings (buffer C, helper I), and already writes it in `2R` notation. Tables in section 8.
- **Wing lettering has two versions.** Official Speffz puts A at `UBl`. The r2 tutorials put A at `UBr`. The site uses `UBr` (see below) and should say so.
- **Parity:** x-centres need at most a `U2` (none with a same-face helper), wings have a 15-16 move fix, and corners have a pure fix or a memo swap that costs no extra algorithm.
- **Execution order that is always safe:** x-centres, wings, corners.

## Chosen method: U2 + r2

Decided by the owner on 2026-12-25. Everything else in this file is reference.

| Part | Method | Buffer | Helper | Table to use |
|---|---|---|---|---|
| x-centres | U2 | A (`Ubl`) | C (`Ufr`) | Section 4, "buffer Ubl" |
| Wings | r2 | U (`DFr`) | A (`UBr`) | Section 3, "Setup table (J Perm)" |
| Corners | Orozco, unchanged | C (`UFR`) | B (`UBR`) | Existing 3x3 pages |

**Lettering:** Speffz for x-centres; for wings, the A = `UBr` column in section 2. J Perm, Jack Cai, Noah Arthurs and blind-solver all use it with r2, so their tables work unchanged. It is not the official Speffz wing lettering, so notes from AndrewT99's solves need converting.

### What is new for someone who knows M2

| Learn | Letters | Size |
|---|---|---|
| Wing setups that match M2 | B D E F G J L M O P R T V X | Nothing new, only `2R2` for `M2` |
| Wing setups that change | H N | One new setup each: the 3x3 versions with a wide u move fail on a 4x4 |
| Wing special letters | I S | The 3x3 M2 algorithms with inner-slice moves |
| Wing l-slice letters | Q, then C K W | One setup for Q; the others add one `2L` move |
| Wing parity | - | One algorithm |
| Side x-centres | E to T | 16 setups of 3 or 4 moves, built from a few patterns |
| Bottom x-centres | V, then U W X | One algorithm; the others add a D turn |
| Top x-centres | B D | Two algorithms, traded when 2nd in a pair |
| x-centre parity | - | One `U2` |

ender9994 says a solver who knows M2 can learn U2 within an hour. **One source**, and an opinion.

### Fixed choices for the page

- **Memo:** corners, wings, x-centres. **Execute:** x-centres, wings, corners.
- **x-centre setups:** J Perm's and blind-solver's do exactly the same thing letter by letter (checked), so they can be mixed. blind-solver's avoid cube rotations.
- **Wing parity:** J Perm's algorithm, straight after the last letter, with no extra `2R2`.
- **Corner parity:** the site's Ra-perm, then J Perm's edge fix (section 5, "Corner parity with the site's Ra-perm"). No letters change. The memo swap is the faster option for later.
- **J Perm's, Jack Cai's and Noah Arthurs' corner fixes do not work alone after Orozco.** They swap edges UB and UL back, so they only work after a perm that swapped them, such as the Ra-perm.
- **Common mistakes to warn about:** I/S and B/D trade places when 2nd in a pair; C and W do not trade on r2; wide-move setups for H and N.

Source: [J Perm, "How To Solve a 4x4 Blindfolded Tutorial (4BLD)", video transcript and description, 2018-05-07](https://www.youtube.com/watch?v=dG4J_ro_dDQ); [Jack Cai, "How to Solve a 4x4 Blindfolded (4BLD Tutorial)", video transcript and description, 2021-10-02](https://www.youtube.com/watch?v=WdlPQE6eoy4); [Noah Arthurs, "Noah's 4BLD Tutorial", 2013-11-14](https://www.speedsolving.com/threads/noahs-4bld-tutorial.44872/); [blind-solver repository, `src/methods/r2.ts`, `u2.ts`, `docs/decisions.md`, commit 30e750f, 2026-12-22](https://github.com/ogi02/blind-solver); [ender9994, "4x4 Blindfolded, U2 Centers Method Tutorial", 2011-01-12](https://www.speedsolving.com/threads/4x4-blindfolded-u2-centers-method-tutorial.26716/); [CubeBase, "4BLD" (undated, live 2026-12-25)](https://cubebase-app.vercel.app/en/methods/4x4/4bld); [CubeLab repository, `js/bld4/`, commit db6e5a1, 2026-12-23](https://github.com/somerandomcube/cubelab). Read 2026-12-25.

## How to read the tables

- **Piece names:** the first letter is the sticker's face, capitals are outer layers, lowercase is the inner layer. `UBr` = the U sticker of the wing on the UB edge, on the r side. `Ubl` = the U-face x-centre nearest the back-left corner.
- **Check column:** corner / wing / x-centre stickers moved, the same count `check-alg.mjs` prints. r2 and U2 algorithms include their own `2R2` or `U2`, which moves extra pieces that cancel on the next letter, so a single r2 target is never "pure".
- **Pair test:** for each full r2, U2 or Orozco table, all 506 ordered pairs of different letters were run. "506/506" means every pair was exactly buffer > first > second with no other piece moved, x-centres tracked one by one.
- **Conversion:** in every source here lowercase `r l u d f b` means the inner slice only, so `r` = `2R`. The simulator confirms this reading: with it the tables work.
- **Video timestamps** (such as 25:16) come from YouTube's automatic captions, read in full for J Perm, Jack Cai and Timothy Goh. The captions garble moves, so every algorithm here is copied from a description or page, never from captions.
- **One source** marks a claim found in a single place.

## 1. Method choices

| Source | Date | x-centres | Wings | Corners |
|---|---|---|---|---|
| trying-to-speedcube... | 2009 | U2 to start, or commutators | r2 | one-piece-at-a-time swaps |
| ender9994 | 2011 | U2 | - | - |
| Noah Arthurs | 2013 | U2 | r2 | Old Pochmann |
| J Perm | 2018 | U2 | r2 | Old Pochmann |
| Jack Cai | 2021 | U2 | r2 | same as his 3x3 corners, with an Old Pochmann-type parity fix (0:31, 21:28) |
| blind-solver app | 2026-12 | U2 | r2 | Old Pochmann, Orozco or 3-style |
| CubeLab app | 2026-12 | U2, Orozco, Eka or 3-style | r2, Old Pochmann, Orozco, Eka or 3-style | Old Pochmann, Orozco, Eka or 3-style |
| CubeBase | undated, live 2026 | Orozco-style 3-cycles | Orozco-style 3-cycles | Orozco |

Source: [trying-to-speedcube..., "4x4 Blindfolded tutorial", 2009-03-11](https://www.speedsolving.com/threads/4x4-blindfolded-tutorial.10300/); [ender9994, "4x4 Blindfolded, U2 Centers Method Tutorial", 2011-01-12](https://www.speedsolving.com/threads/4x4-blindfolded-u2-centers-method-tutorial.26716/); [Noah Arthurs, "Noah's 4BLD Tutorial", 2013-11-14](https://www.speedsolving.com/threads/noahs-4bld-tutorial.44872/); [J Perm, "How To Solve a 4x4 Blindfolded Tutorial (4BLD)", video transcript and description, 2018-05-07](https://www.youtube.com/watch?v=dG4J_ro_dDQ); [Jack Cai, "How to Solve a 4x4 Blindfolded (4BLD Tutorial)", video transcript and description, 2021-10-02](https://www.youtube.com/watch?v=WdlPQE6eoy4); [blind-solver repository, `src/methods/r2.ts`, `u2.ts`, `docs/decisions.md`, commit 30e750f, 2026-12-22](https://github.com/ogi02/blind-solver); [CubeLab repository, `js/bld4/`, commit db6e5a1, 2026-12-23](https://github.com/somerandomcube/cubelab); [CubeBase, "4BLD" (undated, live 2026-12-25)](https://cubebase-app.vercel.app/en/methods/4x4/4bld). Read 2026-12-25.

- **Most common:** U2 + r2. All of the setup-style tutorials found use it, from 2009 to 2026.
- **What they expect first:** M2 for edges (J Perm 0:15 and 7:06, Jack Cai 0:23). Jack Cai also expects a memory palace.
- **2023-2026 tutorials are scarce.** The standard videos are from 2018 and 2021. The only 2023-2026 material found is the two repositories, forum posts and probably CubeBase (it carries no date).
- **Path to commutators:** x-centres first, then wings. A July 2026 forum answer to someone moving on from U2/r2 gives this order because x-centres have no orientation and simple setups; it calls D-face centres the hard part. **One source.**
- **Size of the full sets:** 440 x-centre and 506 wing commutators. Same answer; the 440/506 figures also appeared in the previous round's snippet.
- **Mixed step:** Garron passes on Daniel Beyer's suggestion to keep r2 for wings on the L and R faces and use commutators only for the awkward M-slice-type wings. **One source.**

Source: ["Blindsolving Discussion and Help", page 296, 2026-07 to 2026-08](https://www.speedsolving.com/threads/blindsolving-discussion-and-help.27353/page-296); [Lucas Garron, "General r2 for BLD", 2008-02](https://cube.garron.us/BLD/r2/r2.htm). Read 2026-12-25.

## 2. Lettering

Rule from the wiki: faces go U, L, F, R, B, D; letters go clockwise on each face; the D face is read after an `x2`. Where two stickers sit by the starting corner (wings), the **first** letter is the one clockwise from the corner. That gives A = `UBl`.

The r2 tutorials use the other sticker of each edge, so A = `UBr`. That makes `r2` swap U and A, as M2 does on a 3x3.

### Wings (24 stickers)

| Letter | Face | Edge of the face | Official Speffz (A = UBl) | r2 tutorials (A = UBr) |
|---|---|---|---|---|
| A | U | top | `UBl` (left) | `UBr` (right) |
| B | U | right | `URb` (upper) | `URf` (lower) |
| C | U | bottom | `UFr` (right) | `UFl` (left) |
| D | U | left | `ULf` (lower) | `ULb` (upper) |
| E | L | top | `LUb` (left) | `LUf` (right) |
| F | L | right | `LFu` (upper) | `LFd` (lower) |
| G | L | bottom | `LDf` (right) | `LDb` (left) |
| H | L | left | `LBd` (lower) | `LBu` (upper) |
| I | F | top | `FUl` (left) | `FUr` (right) |
| J | F | right | `FRu` (upper) | `FRd` (lower) |
| K | F | bottom | `FDr` (right) | `FDl` (left) |
| L | F | left | `FLd` (lower) | `FLu` (upper) |
| M | R | top | `RUf` (left) | `RUb` (right) |
| N | R | right | `RBu` (upper) | `RBd` (lower) |
| O | R | bottom | `RDb` (right) | `RDf` (left) |
| P | R | left | `RFd` (lower) | `RFu` (upper) |
| Q | B | top | `BUr` (left) | `BUl` (right) |
| R | B | right | `BLu` (upper) | `BLd` (lower) |
| S | B | bottom | `BDl` (right) | `BDr` (left) |
| T | B | left | `BRd` (lower) | `BRu` (upper) |
| U | D | top | `DFl` (left) | `DFr` (right) |
| V | D | right | `DRf` (upper) | `DRb` (lower) |
| W | D | bottom | `DBr` (right) | `DBl` (left) |
| X | D | left | `DLb` (lower) | `DLf` (upper) |

Source: [Speedsolving wiki, "Speffz"](https://www.speedsolving.com/wiki/index.php/Speffz). Read 2026-12-25.

Which source uses which:

- **A = UBl:** the wiki rule, and AndrewT99's 2023-2024 example solves (his memo letters match all 24 rows).
- **A = UBr:** J Perm, Jack Cai, Noah Arthurs, blind-solver ("Scheme 1") and CubeBase. For the written tables this was worked out from the piece each algorithm really moves; J Perm (7:28) and Jack Cai (1:03) say it aloud.
- **Rule for A = UBr:** of the two stickers on an edge of a face, the letter belongs to the one further round clockwise (J Perm 7:28). The other one gets no letter on that face. So the wing at the front right of the UF edge is I, not C (J Perm 9:52).
- CubeLab offers both, and labels UBl "official Speffz" and UBr "r2 lists".

Source: ["The 4BLD Example Solve Game!", AndrewT99 and others, 2023-02 to 2024-02](https://www.speedsolving.com/threads/the-4bld-example-solve-game.89029/); [J Perm, "How To Solve a 4x4 Blindfolded Tutorial (4BLD)", video transcript and description, 2018-05-07](https://www.youtube.com/watch?v=dG4J_ro_dDQ); [Jack Cai, "How to Solve a 4x4 Blindfolded (4BLD Tutorial)", video transcript and description, 2021-10-02](https://www.youtube.com/watch?v=WdlPQE6eoy4); [Noah Arthurs, "Noah's 4BLD Tutorial", 2013-11-14](https://www.speedsolving.com/threads/noahs-4bld-tutorial.44872/); [blind-solver repository, `src/methods/r2.ts`, `u2.ts`, `docs/decisions.md`, commit 30e750f, 2026-12-22](https://github.com/ogi02/blind-solver); [CubeBase, "4BLD" (undated, live 2026-12-25)](https://cubebase-app.vercel.app/en/methods/4x4/4bld); [CubeLab repository, `js/bld4/`, commit db6e5a1, 2026-12-23](https://github.com/somerandomcube/cubelab). Read 2026-12-25.

### x-centres (24 stickers)

| Letter | Face | Position on the face | Piece |
|---|---|---|---|
| A | U | top left | `Ubl` |
| B | U | top right | `Ubr` |
| C | U | bottom right | `Ufr` |
| D | U | bottom left | `Ufl` |
| E | L | top left | `Lub` |
| F | L | top right | `Luf` |
| G | L | bottom right | `Ldf` |
| H | L | bottom left | `Ldb` |
| I | F | top left | `Ful` |
| J | F | top right | `Fur` |
| K | F | bottom right | `Fdr` |
| L | F | bottom left | `Fdl` |
| M | R | top left | `Ruf` |
| N | R | top right | `Rub` |
| O | R | bottom right | `Rdb` |
| P | R | bottom left | `Rdf` |
| Q | B | top left | `Bur` |
| R | B | top right | `Bul` |
| S | B | bottom right | `Bdl` |
| T | B | bottom left | `Bdr` |
| U | D | top left | `Dfl` |
| V | D | top right | `Dfr` |
| W | D | bottom right | `Dbr` |
| X | D | bottom left | `Dbl` |

Source: [Speedsolving wiki, "Speffz"](https://www.speedsolving.com/wiki/index.php/Speffz); [J Perm, "How To Solve a 4x4 Blindfolded Tutorial (4BLD)", video transcript and description, 2018-05-07](https://www.youtube.com/watch?v=dG4J_ro_dDQ); [CubeBase, "4BLD" (undated, live 2026-12-25)](https://cubebase-app.vercel.app/en/methods/4x4/4bld); [blind-solver repository, `src/methods/r2.ts`, `u2.ts`, `docs/decisions.md`, commit 30e750f, 2026-12-22](https://github.com/ogi02/blind-solver). Read 2026-12-25.

All four agree. The one exception is Noah Arthurs' personal scheme, which has B and C differently on the U face.

**Note on `4bld-guide.md` section 3:** its proposed x-centre letters are exactly this table. Its proposed wing letters match neither column (its wing C is `FRu`, which is J in official Speffz), so tutorials could not be followed with it.

## 3. r2 method (wings)

| | |
|---|---|
| Buffer | `DFr` (letter U) |
| Helper | `UBr` (letter A), solved by a bare `2R2` |
| Solve one letter | setup, `2R2`, undo setup |
| Buffer's own letter | U only. Wings have one letter each because they cannot flip |
| Special letters | I (`FUr`) and S (`BDr`): own algorithms, and they **trade places when they come 2nd in a pair** |
| Not special on the 2nd letter | C and W. On M2 they swap, on r2 they do not, because those wings are in the l slice |
| l-slice letters | C, K, W: an `l` move, then Q's setup |

Source: [J Perm, "How To Solve a 4x4 Blindfolded Tutorial (4BLD)", video transcript and description, 2018-05-07](https://www.youtube.com/watch?v=dG4J_ro_dDQ); [Noah Arthurs, "Noah's 4BLD Tutorial", 2013-11-14](https://www.speedsolving.com/threads/noahs-4bld-tutorial.44872/); [trying-to-speedcube..., "4x4 Blindfolded tutorial", 2009-03-11](https://www.speedsolving.com/threads/4x4-blindfolded-tutorial.10300/). Read 2026-12-25.

Letters below use the r2 convention (A = UBr).

### Setup table (J Perm)

| Letter | Target | As written | Site notation (setup) | Check with 2R2 and undo |
|---|---|---|---|---|
| A | `UBr` | none | (bare `2R2`) | 0/8/8 |
| B | `URf` | `R U R' U'` | `R U R' U'` | 0/8/8 |
| C | `UFl` | `l' [swap to Q] l` | `2L' U B' R U' B` | 0/8/8 |
| D | `ULb` | `L' U' L U` | `L' U' L U` | 0/8/8 |
| E | `LUf` | `B L' B'` | `B L' B'` | 0/8/8 |
| F | `LFd` | `B L2 B'` | `B L2 B'` | 0/8/8 |
| G | `LDb` | `B L B'` | `B L B'` | 0/8/8 |
| H | `LBu` | `L B L' B'` | `L B L' B'` | 0/8/8 |
| I | `FUr` | `D r U R2 U' r' U R2 U' D' r2` (whole algorithm) | `D 2R U R2 U' 2R' U R2 U' D' 2R2` | 0/6/8 |
| J | `FRd` | `U R U'` | `U R U'` | 0/8/8 |
| K | `FDl` | `l2 [swap to Q] l2` | `2L2 U B' R U' B` | 0/8/8 |
| L | `FLu` | `U' L' U` | `U' L' U` | 0/8/8 |
| M | `RUb` | `B' R B` | `B' R B` | 0/8/8 |
| N | `RBd` | `R' B' R B` | `R' B' R B` | 0/8/8 |
| O | `RDf` | `B' R' B` | `B' R' B` | 0/8/8 |
| P | `RFu` | `B' R2 B` | `B' R2 B` | 0/8/8 |
| Q | `BUl` | `U B' R U' B` | `U B' R U' B` | 0/8/8 |
| R | `BLd` | `U' L U` | `U' L U` | 0/8/8 |
| S | `BDr` | `r2 D U R2 U' r U R2 U' r' D'` (whole algorithm) | `2R2 D U R2 U' 2R U R2 U' 2R' D'` | 0/6/8 |
| T | `BRu` | `U R' U'` | `U R' U'` | 0/8/8 |
| U | `DFr` | buffer | - | - |
| V | `DRb` | `U R2 U'` | `U R2 U'` | 0/8/8 |
| W | `DBl` | `l [swap to Q] l'` | `2L U B' R U' B` | 0/8/8 |
| X | `DLf` | `U' L2 U` | `U' L2 U` | 0/8/8 |

Source: [J Perm, "How To Solve a 4x4 Blindfolded Tutorial (4BLD)", video transcript and description, 2018-05-07](https://www.youtube.com/watch?v=dG4J_ro_dDQ). Read 2026-12-25.

Notation: `r l` = inner slice, `Rw` = wide. **Pair test: 506/506** with the I/S swap applied. C, K and W are written in the source as a swap to Q; the site column expands that to one setup.

### Which M2 setups carry over

- Setups for letters outside the M slice carry over from M2 (J Perm 8:48, Jack Cai 1:17), apart from the wide-move ones below.
- **H and N: do not use the wide-move M2 setups.** Use the setups in the table (J Perm 23:31 and 23:46). Jack Cai gives the reason: they disturb the x-centres (1:41 for N; 22:38 for H).
- **Q:** his fast M2 algorithm also disturbs x-centres; use the slower one (Jack Cai 1:58).
- **C, K, W:** one l-slice move to reach Q, then Q (Jack Cai 2:14).
- **I and S:** the 3x3 M2 algorithms still work, turned into inner-slice moves (J Perm 11:53 and 12:18; Jack Cai 23:11).

Source: [J Perm, "How To Solve a 4x4 Blindfolded Tutorial (4BLD)", video transcript and description, 2018-05-07](https://www.youtube.com/watch?v=dG4J_ro_dDQ); [Jack Cai, "How to Solve a 4x4 Blindfolded (4BLD Tutorial)", video transcript and description, 2021-10-02](https://www.youtube.com/watch?v=WdlPQE6eoy4). Read 2026-12-25.

### Same targets, other sources

Noah Arthurs writes the whole algorithm. Garron's list agrees with it on every ordinary letter.

| Letter | Noah Arthurs, as written | Site notation | Check |
|---|---|---|---|
| A | `r2` | `2R2` | 0/8/8 |
| B | `(R' U R U') r2 (U R' U' R)` | `(R' U R U') 2R2 (U R' U' R)` | 0/8/8 |
| C | `l' (B' R B U R2 U') r2 (U R2 U' B' R' B)` **(incomplete)** | `2L' (B' R B U R2 U') 2R2 (U R2 U' B' R' B) 2L` | 0/8/8 |
| D | `(L U' L' U) r2 (U' L U L')` | `(L U' L' U) 2R2 (U' L U L')` | 0/8/8 |
| E | `(B L' B') r2 (B L B')` | `(B L' B') 2R2 (B L B')` | 0/8/8 |
| F | `(B L2 B') r2 (B L2 B')` | `(B L2 B') 2R2 (B L2 B')` | 0/8/8 |
| G | `(B L B') r2 (B L' B')` | `(B L B') 2R2 (B L' B')` | 0/8/8 |
| H | `L' (B L B') r2 (B L' B') L` | `L' (B L B') 2R2 (B L' B') L` | 0/8/8 |
| I | `D r (U R2 U') r' (U R2 U') D' r2` | `D 2R (U R2 U') 2R' (U R2 U') D' 2R2` | 0/6/8 |
| J | `(U R U') r2 (U R' U')` | `(U R U') 2R2 (U R' U')` | 0/8/8 |
| K | `l2 (B' R B U R2 U') r2 (U R2 U' B' R' B)` **(incomplete)** | `2L2 (B' R B U R2 U') 2R2 (U R2 U' B' R' B) 2L2` | 0/8/8 |
| L | `(U' L' U) r2 (U' L U)` | `(U' L' U) 2R2 (U' L U)` | 0/8/8 |
| M | `(B' R B) r2 (B' R' B)` | `(B' R B) 2R2 (B' R' B)` | 0/8/8 |
| N | `(R B' R' B) r2 (B' R B R')` | `(R B' R' B) 2R2 (B' R B R')` | 0/8/8 |
| O | `(B' R' B) r2 (B' R B)` | `(B' R' B) 2R2 (B' R B)` | 0/8/8 |
| P | `(B' R2 B) r2 (B' R2 B)` | `(B' R2 B) 2R2 (B' R2 B)` | 0/8/8 |
| Q | `(B' R B U R2 U') r2 (U R2 U' B' R' B)` | `(B' R B U R2 U') 2R2 (U R2 U' B' R' B)` | 0/8/8 |
| R | `(U' L U) r2 (U' L' U)` | `(U' L U) 2R2 (U' L' U)` | 0/8/8 |
| S | `r2 D (U R2 U') r (U R2 U') r' D'` | `2R2 D (U R2 U') 2R (U R2 U') 2R' D'` | 0/6/8 |
| T | `(U R' U') r2 (U R U')` | `(U R' U') 2R2 (U R U')` | 0/8/8 |
| V | `(U R2 U') r2 (U R2 U')` | `(U R2 U') 2R2 (U R2 U')` | 0/8/8 |
| W | `l (B' R B U R2 U') r2 (U R2 U' B' R' B)` **(incomplete)** | `2L (B' R B U R2 U') 2R2 (U R2 U' B' R' B) 2L'` | 0/8/8 |
| X | `(U' L2 U) r2 (U' L2 U)` | `(U' L2 U) 2R2 (U' L2 U)` | 0/8/8 |

Source: [Noah Arthurs, "Noah's 4BLD Tutorial", 2013-11-14](https://www.speedsolving.com/threads/noahs-4bld-tutorial.44872/); [Lucas Garron, "General r2 for BLD", 2008-02](https://cube.garron.us/BLD/r2/r2.htm). Read 2026-12-25.

**Correction:** C, K and W as printed leave the l slice turned. The final `l`, `l2` and `l'` are missing. The site column adds them; with them the algorithms are right, without them they are not. CubeLab's copy of the same list adds them too.

### Alternatives for the awkward letters

| Letter | Source | As written | Site notation | Check |
|---|---|---|---|---|
| C | Wiki | `x' l' F U' R F' U r2 U' F R' U F' l x` | `x' 2L' F U' R F' U 2R2 U' F R' U F' 2L x` | 0/8/8 |
| C | blind-solver | `U b2 R2 b2 U'` (setup) | `U 2B2 R2 2B2 U'` (setup) | 0/8/8 |
| C | CubeLab | `U' f2 L2 f2 U r2 U' f2 L2 f2 U` | `U' 2F2 L2 2F2 U 2R2 U' 2F2 L2 2F2 U` | 0/8/8 |
| I | Wiki | `F d R U R' d' R U' R' F' r2` | `F 2D R U R' 2D' R U' R' F' 2R2` | 0/6/8 |
| I | blind-solver | `[U': [R' F' R, b']] r2` | `[U': [R' F' R, 2B']] 2R2` | 0/6/8 |
| K | Wiki | `x' l2 F U' R F' U r2 U' F R' U F' l2 x` | `x' 2L2 F U' R F' U 2R2 U' F R' U F' 2L2 x` | 0/8/8 |
| K | blind-solver | `l2 B U' L B' U` (setup) | `2L2 B U' L B' U` (setup) | 0/8/8 |
| Q | Wiki | `x' F U' R F' U r2 U' F R' U F' x` | `x' F U' R F' U 2R2 U' F R' U F' x` | 0/8/8 |
| Q | blind-solver | `B U' L B' U` (setup) | `B U' L B' U` (setup) | 0/8/8 |
| S | Wiki | `r2 F R U R' d R U' R' d' F'` | `2R2 F R U R' 2D R U' R' 2D' F'` | 0/6/8 |
| S | blind-solver | `r2 [U': [b', R' F' R]]` | `2R2 [U': [2B', R' F' R]]` | 0/6/8 |
| W | Wiki | `x' l F U' R F' U r2 U' F R' U F' l' x` | `x' 2L F U' R F' U 2R2 U' F R' U F' 2L' x` | 0/8/8 |
| W | blind-solver | `B d2 L2 d2 B'` (setup) | `B 2D2 L2 2D2 B'` (setup) | 0/8/8 |

Source: [Speedsolving wiki, "M2/R2"](https://www.speedsolving.com/wiki/index.php/M2/R2); [blind-solver repository, `src/methods/r2.ts`, `u2.ts`, `docs/decisions.md`, commit 30e750f, 2026-12-22](https://github.com/ogi02/blind-solver); [CubeLab repository, `js/bld4/`, commit db6e5a1, 2026-12-23](https://github.com/somerandomcube/cubelab). Read 2026-12-25.

blind-solver's other letters equal J Perm's except H (`B' U B U'`) and N (`B U B' U'`), both 4 moves. Its full table also passes **506/506**.

### Does r2 disturb x-centres?

- **After an even number of letters: no.** Every pair returns all 24 x-centres exactly.
- **After an odd number: yes, for the moment.** The r slice is half turned, so 8 x-centres show the wrong colour. The wing-parity algorithm repairs that along with the wings.
- **Setups never disturb x-centres** (part of the pair test).

Basis: simulator, using the tables above. blind-solver's test notes say the same.

Source: [blind-solver repository, `src/methods/r2.ts`, `u2.ts`, `docs/decisions.md`, commit 30e750f, 2026-12-22](https://github.com/ogi02/blind-solver). Read 2026-12-25.

## 4. U2 method (x-centres)

| | |
|---|---|
| Buffer | `Ubl` (A): J Perm, Jack Cai (3:16), blind-solver. `Ubr` (B): Noah Arthurs, ender9994, trying-to-speedcube... |
| Helper | The diagonal opposite: `Ufr` (C) for buffer A, `Ufl` (D) for buffer B. Solved by a bare `U2` |
| Solve one letter | setup, `U2`, undo setup |
| Special letters (buffer A) | B and D: own algorithms, and they **trade places when they come 2nd in a pair** |
| D-face letters | Long. One algorithm for V, with a D turn before and after for U, W, X |
| Odd number of letters | One final `U2` |

Source: [J Perm, "How To Solve a 4x4 Blindfolded Tutorial (4BLD)", video transcript and description, 2018-05-07](https://www.youtube.com/watch?v=dG4J_ro_dDQ); [Noah Arthurs, "Noah's 4BLD Tutorial", 2013-11-14](https://www.speedsolving.com/threads/noahs-4bld-tutorial.44872/); [ender9994, "4x4 Blindfolded, U2 Centers Method Tutorial", 2011-01-12](https://www.speedsolving.com/threads/4x4-blindfolded-u2-centers-method-tutorial.26716/); [trying-to-speedcube..., "4x4 Blindfolded tutorial", 2009-03-11](https://www.speedsolving.com/threads/4x4-blindfolded-tutorial.10300/); [blind-solver repository, `src/methods/r2.ts`, `u2.ts`, `docs/decisions.md`, commit 30e750f, 2026-12-22](https://github.com/ogi02/blind-solver). Read 2026-12-25.

### Setup table, buffer Ubl (J Perm and blind-solver)

| Letter | Target | J Perm, as written | J Perm, site notation | Check | blind-solver, as written | blind-solver, site notation | Check |
|---|---|---|---|---|---|---|---|
| A | `Ubl` | buffer | - | - | buffer | - | - |
| B | `Ubr` | `Rw' F' U r U' l' U r' U' l F Rw U2` (whole) | `Rw' F' U 2R U' 2L' U 2R' U' 2L F Rw U2` | 12/16/3 | `U2 [r: [f u f', U']]` (whole) | `U2 [2R: [2F 2U 2F', U']]` | 12/16/3 |
| C | `Ufr` | none | (bare `U2`) | 12/16/4 | none | (bare `U2`) | 12/16/4 |
| D | `Ufl` | `Lw F' r U l' U' r' U l U' F Lw' U2` (whole) | `Lw F' 2R U 2L' U' 2R' U 2L U' F Lw' U2` | 12/16/3 | `U2 [f': [r' u' r, U]]` (whole) | `U2 [2F': [2R' 2U' 2R, U]]` | 12/16/3 |
| E | `Lub` | `r u r'` | `2R 2U 2R'` | 12/16/4 | `r u r'` | `2R 2U 2R'` | 12/16/4 |
| F | `Luf` | `y' u r' u' r` | `y' 2U 2R' 2U' 2R` | 12/16/4 | `f r f' r'` | `2F 2R 2F' 2R'` | 12/16/4 |
| G | `Ldf` | `r' d r` | `2R' 2D 2R` | 12/16/4 | `r' d r` | `2R' 2D 2R` | 12/16/4 |
| H | `Ldb` | `y' r d2 r'` | `y' 2R 2D2 2R'` | 12/16/4 | `f d2 f'` | `2F 2D2 2F'` | 12/16/4 |
| I | `Ful` | `r u2 r'` | `2R 2U2 2R'` | 12/16/4 | `r u2 r'` | `2R 2U2 2R'` | 12/16/4 |
| J | `Fur` | `y' r' u r` | `y' 2R' 2U 2R` | 12/16/4 | `f' u f` | `2F' 2U 2F` | 12/16/4 |
| K | `Fdr` | `d' r' d r` | `2D' 2R' 2D 2R` | 12/16/4 | `d r' d' r` | `2D 2R' 2D' 2R` | 12/16/4 |
| L | `Fdl` | `y' r d r'` | `y' 2R 2D 2R'` | 12/16/4 | `f d f'` | `2F 2D 2F'` | 12/16/4 |
| M | `Ruf` | `r u' r'` | `2R 2U' 2R'` | 12/16/4 | `r u' r'` | `2R 2U' 2R'` | 12/16/4 |
| N | `Rub` | `y' r' u2 r` | `y' 2R' 2U2 2R` | 12/16/4 | `f' u2 f` | `2F' 2U2 2F` | 12/16/4 |
| O | `Rdb` | `r' d' r` | `2R' 2D' 2R` | 12/16/4 | `r' d' r` | `2R' 2D' 2R` | 12/16/4 |
| P | `Rdf` | `y' d' r d r'` | `y' 2D' 2R 2D 2R'` | 12/16/4 | `f' r f r'` | `2F' 2R 2F 2R'` | 12/16/4 |
| Q | `Bur` | `u r u' r'` | `2U 2R 2U' 2R'` | 12/16/4 | `u r u' r'` | `2U 2R 2U' 2R'` | 12/16/4 |
| R | `Bul` | `y' r' u' r` | `y' 2R' 2U' 2R` | 12/16/4 | `f' u' f` | `2F' 2U' 2F` | 12/16/4 |
| S | `Bdl` | `r' d2 r` | `2R' 2D2 2R` | 12/16/4 | `r' d2 r` | `2R' 2D2 2R` | 12/16/4 |
| T | `Bdr` | `y' r d' r'` | `y' 2R 2D' 2R'` | 12/16/4 | `f d' f'` | `2F 2D' 2F'` | 12/16/4 |
| U | `Dfl` | `D [swap to V] D'` | `D Lw' U' 2R2 U' 2L U 2R2 U' 2L' U2 Lw U2 D'` | 12/16/4 | `f R2 u2 R2 f'` | `2F R2 2U2 R2 2F'` | 12/16/4 |
| V | `Dfr` | `Lw' U' r2 U' l U r2 U' l' U2 Lw U2` (whole) | `Lw' U' 2R2 U' 2L U 2R2 U' 2L' U2 Lw U2` | 12/16/4 | `f' R u2 R' f` | `2F' R 2U2 R' 2F` | 12/16/4 |
| W | `Dbr` | `D' [swap to V] D` | `D' Lw' U' 2R2 U' 2L U 2R2 U' 2L' U2 Lw U2 D` | 12/16/4 | `r F2 u2 F2 r'` | `2R F2 2U2 F2 2R'` | 12/16/4 |
| X | `Dbl` | `D2 [swap to V] D2` | `D2 Lw' U' 2R2 U' 2L U 2R2 U' 2L' U2 Lw U2 D2` | 12/16/4 | `D f R2 u2 R2 f'` | `D 2F R2 2U2 R2 2F'` | 12/16/4 |

Source: [J Perm, "How To Solve a 4x4 Blindfolded Tutorial (4BLD)", video transcript and description, 2018-05-07](https://www.youtube.com/watch?v=dG4J_ro_dDQ); [blind-solver repository, `src/methods/r2.ts`, `u2.ts`, `docs/decisions.md`, commit 30e750f, 2026-12-22](https://github.com/ogi02/blind-solver). Read 2026-12-25.

Entries marked "(whole)", and J Perm's U, V, W, X, already contain the `U2`. All others are setups. **Pair test: 506/506 for both sources**, with the B/D swap applied. J Perm's `y'` setups turn the whole cube; blind-solver's do not. blind-solver's D-face setups are much shorter.

### Setup table, buffer Ubr (Noah Arthurs and ender9994)

| Letter | Target | Noah Arthurs, as written | Site notation | Check | ender9994, as written | Site notation | Check |
|---|---|---|---|---|---|---|---|
| A | `Ubl` | `[(r' u r) U (r' u' r) U] [(r' u r) U2 (r' u' r) U2]` | `(2R' 2U 2R) U (2R' 2U' 2R) U (2R' 2U 2R) U2 (2R' 2U' 2R) U2` | 12/16/3 | `{r'ur} U {r'u'r} U {r'ur} U2 {r'u'r} U2` | `(2R' 2U 2R) U (2R' 2U' 2R) U (2R' 2U 2R) U2 (2R' 2U' 2R) U2` | 12/16/3 |
| B | `Ubr` | buffer | - | - | buffer | - | - |
| C | `Ufr` | `[(r' u r) U' (r' u' r) U'] [(r' u r) U2 (r' u' r) U2]` | `(2R' 2U 2R) U' (2R' 2U' 2R) U' (2R' 2U 2R) U2 (2R' 2U' 2R) U2` | 12/16/3 | `{r'ur} U' {r'u'r} U' {r'ur} U2 {r'u'r} U2` | `(2R' 2U 2R) U' (2R' 2U' 2R) U' (2R' 2U 2R) U2 (2R' 2U' 2R) U2` | 12/16/3 |
| D | `Ufl` | `U2` | `U2` | 12/16/4 | `U2` | `U2` | 12/16/4 |
| E | `Lub` | `(f u2 f') U2 (f u2 f')` | `(2F 2U2 2F') U2 (2F 2U2 2F')` | 12/16/4 | `{U l u' l' U'} U2 {U l u l' U'}` | `(U 2L 2U' 2L' U') U2 (U 2L 2U 2L' U')` | 12/16/4 |
| F | `Luf` | `(l' u l) U2 (l' u' l)` | `(2L' 2U 2L) U2 (2L' 2U' 2L)` | 12/16/4 | `{U2 r' u' r U2} U2 {U2 r' u r U2}` | `(U2 2R' 2U' 2R U2) U2 (U2 2R' 2U 2R U2)` | 12/16/4 |
| G | `Ldf` | `(d f' d' f) U2 (f' d f d')` | `(2D 2F' 2D' 2F) U2 (2F' 2D 2F 2D')` | 12/16/4 | `{U' r' d r U} U2 {U' r' d' r U}` | `(U' 2R' 2D 2R U) U2 (U' 2R' 2D' 2R U)` | 12/16/4 |
| H | `Ldb` | `(l d l') U2 (l d' l')` | `(2L 2D 2L') U2 (2L 2D' 2L')` | 12/16/4 | `{l d l'} U2 {l d' l'}` | `(2L 2D 2L') U2 (2L 2D' 2L')` | 12/16/4 |
| I | `Ful` | `(f u' f') U2 (f u f')` | `(2F 2U' 2F') U2 (2F 2U 2F')` | 12/16/4 | `{U2 b u b' U2} U2 {U2 b u' b' U2}` | `(U2 2B 2U 2B' U2) U2 (U2 2B 2U' 2B' U2)` | 12/16/4 |
| J | `Fur` | `(l' u2 l) U2 (l' u2 l)` | `(2L' 2U2 2L) U2 (2L' 2U2 2L)` | 12/16/4 | `{l' u2 l} U2 {l' u2 l}` | `(2L' 2U2 2L) U2 (2L' 2U2 2L)` | 12/16/4 |
| K | `Fdr` | `(f' d' f) U2 (f' d f)` | `(2F' 2D' 2F) U2 (2F' 2D 2F)` | 12/16/4 | `{f' d' f} U2 {f' d f}` | `(2F' 2D' 2F) U2 (2F' 2D 2F)` | 12/16/4 |
| L | `Fdl` | `(d l d' l') U2 (l d l' d')` | `(2D 2L 2D' 2L') U2 (2L 2D 2L' 2D')` | 12/16/4 | `{U2 r d2 r'} U2 {r d2 r' U2}` | `(U2 2R 2D2 2R') U2 (2R 2D2 2R' U2)` | 12/16/4 |
| M | `Ruf` | `(u' f u f') U2 (f u' f' u)` | `(2U' 2F 2U 2F') U2 (2F 2U' 2F' 2U)` | 12/16/4 | `{U2 r u' r'} U2 {r u r' U2}` **(wrong)** | `(U2 2R 2U' 2R') U2 (2R 2U 2R' U2)` | 12/16/4 |
| N | `Rub` | `(l' u' l) U2 (l' u l)` | `(2L' 2U' 2L) U2 (2L' 2U 2L)` | 12/16/4 | `{U2 r' u r U2} U2 {U2 r' u' r U2}` | `(U2 2R' 2U 2R U2) U2 (U2 2R' 2U' 2R U2)` | 12/16/4 |
| O | `Rdb` | `(f' d2 f) U2 (f' d2 f)` | `(2F' 2D2 2F) U2 (2F' 2D2 2F)` | 12/16/4 | `{U' r' d' r U} U2 {U' r' d r U}` | `(U' 2R' 2D' 2R U) U2 (U' 2R' 2D 2R U)` | 12/16/4 |
| P | `Rdf` | `(l d' l') U2 (l d l')` | `(2L 2D' 2L') U2 (2L 2D 2L')` | 12/16/4 | `{l d' l'} U2 {l d l'}` | `(2L 2D' 2L') U2 (2L 2D 2L')` | 12/16/4 |
| Q | `Bur` | `(f u f') U2 (f u' f')` | `(2F 2U 2F') U2 (2F 2U' 2F')` | 12/16/4 | `{U l u2 l' U'} U2 {U l u2 l' U'}` | `(U 2L 2U2 2L' U') U2 (U 2L 2U2 2L' U')` | 12/16/4 |
| R | `Bul` | `(u' l' u l) U2 (l' u' l u)` | `(2U' 2L' 2U 2L) U2 (2L' 2U' 2L 2U)` | 12/16/4 | `{U' f' u' f U} U2 {U' f' u f U}` | `(U' 2F' 2U' 2F U) U2 (U' 2F' 2U 2F U)` | 12/16/4 |
| S | `Bdl` | `(f' d f) U2 (f' d' f)` | `(2F' 2D 2F) U2 (2F' 2D' 2F)` | 12/16/4 | missing | - | - |
| T | `Bdr` | `(l d2 l') U2 (l d2 l')` | `(2L 2D2 2L') U2 (2L 2D2 2L')` | 12/16/4 | `{U b d b' U'} U2 {U b d' b' U'}` | `(U 2B 2D 2B' U') U2 (U 2B 2D' 2B' U')` | 12/16/4 |
| U | `Dfl` | `D' [(l B2 d2 B2 l') U2 (l B2 d2 B2 l')] D` | `D' (2L B2 2D2 B2 2L') U2 (2L B2 2D2 B2 2L') D` | 12/16/4 | `{l B d2 B' l'} U2 {l B d2 B' l'}` | `(2L B 2D2 B' 2L') U2 (2L B 2D2 B' 2L')` | 12/16/4 |
| V | `Dfr` | `D2 [(l B2 d2 B2 l') U2 (l B2 d2 B2 l')] D2` | `D2 (2L B2 2D2 B2 2L') U2 (2L B2 2D2 B2 2L') D2` | 12/16/4 | `{D' l B d2 B' l'} U2 {l B d2 B' l' D}` | `(D' 2L B 2D2 B' 2L') U2 (2L B 2D2 B' 2L' D)` | 12/16/4 |
| W | `Dbr` | `D [(l B2 d2 B2 l') U2 (l B2 d2 B2 l')] D'` | `D (2L B2 2D2 B2 2L') U2 (2L B2 2D2 B2 2L') D'` | 12/16/4 | `{D2 l B d2 B' l'} U2 {l B d2 B' l' D2}` | `(D2 2L B 2D2 B' 2L') U2 (2L B 2D2 B' 2L' D2)` | 12/16/4 |
| X | `Dbl` | `(l B2 d2 B2 l') U2 (l B2 d2 B2 l')` | `(2L B2 2D2 B2 2L') U2 (2L B2 2D2 B2 2L')` | 12/16/4 | `{D l B d2 B' l'} U2 {l B d2 B' l' D'}` | `(D 2L B 2D2 B' 2L') U2 (2L B 2D2 B' 2L' D')` | 12/16/4 |

Source: [Noah Arthurs, "Noah's 4BLD Tutorial", 2013-11-14](https://www.speedsolving.com/threads/noahs-4bld-tutorial.44872/); [ender9994, "4x4 Blindfolded, U2 Centers Method Tutorial", 2011-01-12](https://www.speedsolving.com/threads/4x4-blindfolded-u2-centers-method-tutorial.26716/). Read 2026-12-25.

Letters are Speffz, not Noah's own. In this table square brackets in Noah's column only group moves; they are not commutators. **Pair test: Noah's list 506/506** (A and C trade places when 2nd).

**Problems in ender9994's list:** `Ruf` does nothing but a `U2` (the piece is never reached); `Bdl` is missing; `Bru` is listed twice, and the two entries do the same thing.

### Choosing among same-colour centres, and solved centres

- **Basic rule:** look at the colour in the buffer and shoot to any unsolved position on that face. CubeBase and the 2009 tutorial both teach this; the 2009 one fixes the order so you always take the lowest unsolved position.
- **Solved centres are skipped.** They are never memorised.
- **Cycle breaks:** when the buffer holds its own colour, carry on to another unsolved position on the buffer's face if there is one, otherwise break to any unsolved position (2009 tutorial).
- **Pick alphabetically:** with several choices, take the first letter in order, so you always know which are done (J Perm 4:52, Jack Cai 7:26).
- **The buffer is not solved until its whole face is.** While another position on that face is unsolved, shoot there instead of starting a new cycle (J Perm 4:27, Jack Cai 8:49).
- **Saving a letter:** on each face, leave the position that currently shows the **buffer's colour** until last. This avoids extra cycle breaks (Jack Cai 7:49 and 16:04; CubeLab).
- **Keep track by finger:** one finger per face marks how far you have got (Jack Cai 7:26 and 17:09).
- **Orientation first:** a 4x4 has no fixed centres, so pick the cube up the way that shows the most solved centres (2009 tutorial, Ollie Frost, CubeLab).
- **Odd count:** add one more letter on the buffer's face so the count is even. With buffer A the usual extra letter is C, a bare `U2` (Garron, blind-solver).

Source: [J Perm, "How To Solve a 4x4 Blindfolded Tutorial (4BLD)", video transcript and description, 2018-05-07](https://www.youtube.com/watch?v=dG4J_ro_dDQ); [Jack Cai, "How to Solve a 4x4 Blindfolded (4BLD Tutorial)", video transcript and description, 2021-10-02](https://www.youtube.com/watch?v=WdlPQE6eoy4); [CubeBase, "4BLD" (undated, live 2026-12-25)](https://cubebase-app.vercel.app/en/methods/4x4/4bld); [trying-to-speedcube..., "4x4 Blindfolded tutorial", 2009-03-11](https://www.speedsolving.com/threads/4x4-blindfolded-tutorial.10300/); [CubeLab repository, `js/bld4/`, commit db6e5a1, 2026-12-23](https://github.com/somerandomcube/cubelab); [Ollie Frost, "Tutorial - Freestyle 4BLD center solving", 2014-09-04](https://www.speedsolving.com/threads/tutorial-freestyle-4bld-center-solving.49241/); [Lucas Garron, "General r2 for BLD", 2008-02](https://cube.garron.us/BLD/r2/r2.htm); [blind-solver repository, `src/methods/r2.ts`, `u2.ts`, `docs/decisions.md`, commit 30e750f, 2026-12-22](https://github.com/ogi02/blind-solver). Read 2026-12-25.

## 5. Parity

| Odd count in | What is left | Fix |
|---|---|---|
| x-centres | With U2: the U face half turned. With a same-face helper: nothing visible | One `U2`, or nothing |
| Wings | Two wings swapped (buffer and helper). After r2, also the r slice half turned | A wing-parity algorithm |
| Corners | Two corners swapped (buffer and helper) | A pure corner fix, or a 3x3 parity perm with a wing memo swap |
| Wings and corners | Both | Both fixes, wings first |

J Perm (6:41), Jack Cai (2:33) and CubeBase all state that each piece type has its own parity, judged only by its own letter count.

Source: [J Perm, "How To Solve a 4x4 Blindfolded Tutorial (4BLD)", video transcript and description, 2018-05-07](https://www.youtube.com/watch?v=dG4J_ro_dDQ); [Jack Cai, "How to Solve a 4x4 Blindfolded (4BLD Tutorial)", video transcript and description, 2021-10-02](https://www.youtube.com/watch?v=WdlPQE6eoy4); [CubeBase, "4BLD" (undated, live 2026-12-25)](https://cubebase-app.vercel.app/en/methods/4x4/4bld). Read 2026-12-25.

### Algorithms

| Fixes | Source | As written | Site notation | Check | What it does |
|---|---|---|---|---|---|
| Wing, after r2 | J Perm; blind-solver; Goh | `r' U2 r U2 r' U2 x r U2 r U2 r U2 r2 U2 x' r' U2` | `2R' U2 2R U2 2R' U2 x 2R U2 2R U2 2R U2 2R2 U2 x' 2R' U2` | 0/4/10 | Straight after the last odd letter, no extra r2. Leaves everything solved |
| Wing, after r2, no rotation | blind-solver | `r' U2 r U2 r' U2 r F2 r F2 r F2 r2 F2 r' U2` | `2R' U2 2R U2 2R' U2 2R F2 2R F2 2R F2 2R2 F2 2R' U2` | 0/4/10 | Same effect as the row above |
| Wing, after r2 | Noah Arthurs | `D' L' F l' U2 l' U2 F2 l' F2 r U2 r' U2 l2 F' L D` | `D' L' F 2L' U2 2L' U2 F2 2L' F2 2R U2 2R' U2 2L2 F' L D` | 0/4/4 | Do `2R2` first, then this. Swaps `DFr` and `UBr` |
| Wing, after r2 | trying-to-speedcube... | `r2 D' L' F l' U2 l' U2 F2 l' F2 r U2 r' U2 l2 F' L D` | `2R2 D' L' F 2L' U2 2L' U2 F2 2L' F2 2R U2 2R' U2 2L2 F' L D` | 0/4/10 | The same, with the `2R2` built in |
| Wing, after r2 | Garron | `r' U2 r2 U2 r U2 r U2 r2 l U2 r' U2 r U2 l' U2` | `2R' U2 2R2 U2 2R U2 2R U2 2R2 2L U2 2R' U2 2R U2 2L' U2` | 0/4/4 | Do `2R2` first, then this. Swaps `DFr` and `UBr` |
| Wing, `UFr`-`UBr` | Noah Arthurs (core) | `l' U2 l' U2 F2 l' F2 r U2 r' U2 l2` | `2L' U2 2L' U2 F2 2L' F2 2R U2 2R' U2 2L2` | 0/4/4 | Swaps two wings |
| Wing, `UFl`-`UFr` | CubeBase | `2R2 B2 U2 2L U2 2R' U2 2R U2 F2 2R F2 2L' B2 2R2` | `2R2 B2 U2 2L U2 2R' U2 2R U2 F2 2R F2 2L' B2 2R2` | 0/4/4 | Swaps CubeBase buffer C and helper I |
| Wing, `UFr`-`RDb` | AndrewT99 | `D' 3Rw' Rw2 U2' r' U2 l U2 l' U2 M' U2 l' U2 Rw' D` | `D' 3Rw' Rw2 U2 2R' U2 2L U2 2L' U2 2L' 2R U2 2L' U2 Rw' D` | 0/4/4 | Swaps two wings; one of his 3-style fixes |
| Corner, `UFR`-`UBR` | CubeBase | `R U R' F' R U R' U' R' F R2 U' R' U' R2 D B2 2R2 U2 2R2 Uw2 2R2 Uw2 U2 B2 D' R2` | `R U R' F' R U R' U' R' F R2 U' R' U' R2 D B2 2R2 U2 2R2 Uw2 2R2 Uw2 U2 B2 D' R2` | 6/0/8 | **Pure:** two corners only |
| Corner, `UFR`-`UBR` | CubeLab | `R U R' U' R' F R2 U' R' U' R U R' F' U' Rw2 F2 U2 r2 U2 F2 Rw2 U` | `R U R' U' R' F R2 U' R' U' R U R' F' U' Rw2 F2 U2 2R2 U2 F2 Rw2 U` | 6/0/8 | **Pure:** two corners only |
| Corner, `UFR`-`UBR` | AndrewT99 | `R U R' F' R U R' U' R' F R2 U' R' U'` | `R U R' F' R U R' U' R' F R2 U' R' U'` | 6/8/4 | Also swaps edges UF and UR; needs the memo swap below |
| Corner, after Old Pochmann | J Perm | `U2 R U R' U' (r2 U2 r2 Uw2 r2 Uw2) U' R U' R' U2` | `U2 R U R' U' (2R2 U2 2R2 Uw2 2R2 Uw2) U' R U' R' U2` | 0/8/8 | Swaps edges UB and UL, which an odd number of Y-perms leaves swapped |
| Corner, after Old Pochmann | Noah Arthurs | `U2 (R U R' U') Uw2 Rw2 U2 r2 U2 Rw2 Uw2 (U R U' R') U2` | `U2 (R U R' U') Uw2 Rw2 U2 2R2 U2 Rw2 Uw2 (U R U' R') U2` | 0/8/8 | Same effect |
| Corner, after Old Pochmann | trying-to-speedcube... | `B U' B' Uw2 Rw2 U2 r2 U2 Rw2 Uw2 B U B'` | `B U' B' Uw2 Rw2 U2 2R2 U2 Rw2 Uw2 B U B'` | 0/8/8 | Same effect |
| Corner, after Old Pochmann | Goh | `U2 R U R' U' (Rw2 F2 U2 r2 U2 F2 Rw2) U R U' R' U2` | `U2 R U R' U' (Rw2 F2 U2 2R2 U2 F2 Rw2) U R U' R' U2` | 0/8/8 | Same effect |
| Edges only (core of his fix) | Noah Arthurs | `r2 U2 r2 Uw2 r2 u2` | `2R2 U2 2R2 Uw2 2R2 2U2` | 0/8/8 | Swaps edges UF and UB |

Source: [J Perm, "How To Solve a 4x4 Blindfolded Tutorial (4BLD)", video transcript and description, 2018-05-07](https://www.youtube.com/watch?v=dG4J_ro_dDQ); [blind-solver repository, `src/methods/r2.ts`, `u2.ts`, `docs/decisions.md`, commit 30e750f, 2026-12-22](https://github.com/ogi02/blind-solver); [Timothy Goh, "How to Solve a 5x5 Blindfolded", video transcript and description, 2018-05-14](https://www.youtube.com/watch?v=cFV4ASyTTSY); [Noah Arthurs, "Noah's 4BLD Tutorial", 2013-11-14](https://www.speedsolving.com/threads/noahs-4bld-tutorial.44872/); [trying-to-speedcube..., "4x4 Blindfolded tutorial", 2009-03-11](https://www.speedsolving.com/threads/4x4-blindfolded-tutorial.10300/); [Lucas Garron, "General r2 for BLD", 2008-02](https://cube.garron.us/BLD/r2/r2.htm); [CubeBase, "4BLD" (undated, live 2026-12-25)](https://cubebase-app.vercel.app/en/methods/4x4/4bld); ["The 4BLD Example Solve Game!", AndrewT99 and others, 2023-02 to 2024-02](https://www.speedsolving.com/threads/the-4bld-example-solve-game.89029/); [CubeLab repository, `js/bld4/`, commit db6e5a1, 2026-12-23](https://github.com/somerandomcube/cubelab). Read 2026-12-25.

Every wing and corner fix above moves some x-centres among same-colour positions. **None leaves a wrong colour visible once the solve is finished.** That settles two points from the last round:

- `l' U2 l' U2 F2 l' F2 r U2 r' U2 l2` was reported as not centre-safe. It moves four white U centres among themselves, so it **is** safe by colour (it is not on a supercube).
- `3Lw' U2 l2 U2 M U2 l U2 l' U2 r U2 l' U2 l' U2 Lw` moves 10 wing stickers and leaves 8 x-centres the wrong colour. **Do not use it as written;** the snippet was probably miscopied or uses another meaning of `l`.

### Order

- **x-centres first, then wings, then corners** (J Perm: otherwise the parity algorithms can disturb other pieces).
- **Why x-centres first:** the wing and corner fixes shuffle x-centres within a colour. That is invisible only when those faces are already solved. Garron gives the same warning, and Goh notes that Old Pochmann corners also turn a finished centre face (8:16).
- **Wings before corners:** needed for the memo swap. With a pure fix, or Old Pochmann plus its edge fix, the order of the two does not matter: in the simulator every wing is back in place after the fix. Jack Cai solves corners before wings this way (21:08 to 21:43).
- J Perm teaches x-centres, wings, corners as a fixed rule (0:32).

Source: [J Perm, "How To Solve a 4x4 Blindfolded Tutorial (4BLD)", video transcript and description, 2018-05-07](https://www.youtube.com/watch?v=dG4J_ro_dDQ); [Jack Cai, "How to Solve a 4x4 Blindfolded (4BLD Tutorial)", video transcript and description, 2021-10-02](https://www.youtube.com/watch?v=WdlPQE6eoy4); [Timothy Goh, "How to Solve a 5x5 Blindfolded", video transcript and description, 2018-05-14](https://www.youtube.com/watch?v=cFV4ASyTTSY); [Lucas Garron, "General r2 for BLD", 2008-02](https://cube.garron.us/BLD/r2/r2.htm). Read 2026-12-25.

### Corner parity with the site's Ra-perm

The site's 3x3 page (https://barneyl01.github.io/cubing-helper/3x3/bld/orozco.html#parity) uses `R U R' F' R U2 R' U2 R' F R U R U2 R' U'`. On a 4x4 it swaps corners UFR and UBR, and edges UB and UL. All of this section is **our own result** from the simulator, using algorithms from the sources named.

**On a 3x3 no letters change,** because the M2 parity algorithm leaves UB and UL swapped and the Ra-perm swaps them back. **On a 4x4 the r2 parity algorithm does not touch those edges,** so they need one of these:

| Option | After the last corner letter | Letters traded in the wing memo | Order |
|---|---|---|---|
| **Fix afterwards** (recommended first) | Ra-perm, then `U2 R U R' U' (2R2 U2 2R2 Uw2 2R2 Uw2) U' R U' R' U2` | None | x-centres first; then wings and corners in either order |
| **Memo swap** | Ra-perm only | A/D and E/Q, only when corners are odd | x-centres, wings, corners |

| Algorithm (site notation) | Check | What moves |
|---|---|---|
| `R U R' F' R U2 R' U2 R' F R U R U2 R' U'` | 6/8/4 | Corners UFR-UBR, edges UB-UL |
| Ra-perm, then the edge fix | 6/0/8 | **Only** corners UFR-UBR; every wing is home; x-centres move only within a colour |

- The edge fix is J Perm's corner-parity algorithm, unchanged. The Ra-perm ends in `U'` and the fix starts with `U2`, so together they are one `U`.
- The page's second Ra-perm (the one with D) moves exactly the same pieces.

Source: [J Perm, "How To Solve a 4x4 Blindfolded Tutorial (4BLD)", video transcript and description, 2018-05-07](https://www.youtube.com/watch?v=dG4J_ro_dDQ). Read 2026-12-25.

### The site's M2 setups on a 4x4

Tested with `2R2` in place of `M2`, from https://barneyl01.github.io/cubing-helper/3x3/bld/m2.html.

| Letters | Result |
|---|---|
| B D E F G J L M O P R T V X | Work unchanged, including the `x'` alternatives |
| I S | Work with `2R` for `M'`, `2R'` for `M` and `2R2` for `M2`. That gives J Perm's two algorithms exactly |
| H N | **Fail** (`u' L' u` and `u R u'`): they move x-centres to the wrong colour. Use `L B L' B'` for H and `R' B' R B` for N |
| C Q W | Use section 3 instead |
| K | A target now, not the buffer. Use section 3 |

### Corner parity by memo swap (no extra algorithm)

This answers the "not established" item in `4bld-guide.md` section 8: how solvers account for the edges that a corner swap moves.

1. Memorise corners first. If the count is odd, a 3x3 parity perm will be used at the end.
2. That perm also swaps two whole edges. Trace the wings **as if those two edges were already swapped**.
3. Solve x-centres, then wings. The wings now look wrong on exactly those two edges.
4. Finish the corners and do the 3x3 parity perm. It fixes the corners and the two edges together.

| 3x3 perm | Corners swapped | Edges swapped | Letters to trade while tracing (A = UBr) | Letters to trade (A = UBl) |
|---|---|---|---|---|
| `R U R' F' R U R' U' R' F R2 U' R' U'` (J-perm) | UFR-UBR | UF-UR | B/C and I/M | B/C and I/M |
| `R U' R' U' R U R D R' U' R D' R' U2 R' U'` (Ra-perm) | UFR-UBR | UB-UL | A/D and E/Q | A/D and E/Q |

Source: ["The 4BLD Example Solve Game!", AndrewT99 and others, 2023-02 to 2024-02](https://www.speedsolving.com/threads/the-4bld-example-solve-game.89029/); [blind-solver repository, `src/methods/r2.ts`, `u2.ts`, `docs/decisions.md`, commit 30e750f, 2026-12-22](https://github.com/ogi02/blind-solver); [CubeLab repository, `js/bld4/`, commit db6e5a1, 2026-12-23](https://github.com/somerandomcube/cubelab). Read 2026-12-25.

- AndrewT99 labels this "UF-UR swap". His 2023-12-25 solve uses it with odd wings **and** odd corners; the full solve was run here and ends solved.
- blind-solver's notes list both options for 4x4 corner parity: a separate algorithm, or absorbing it into the wing memo.
- The J-perm row is from the example solves. The Ra-perm row is **our own result** (algorithm from CubeLab's 3x3 list, effect and letters from the simulator). The site's Ra-perm has exactly the same effect.
- This is an extra step for someone who uses M2 parity on a 3x3, where no letters are traded.

## 6. Order of a solve

| Source | Memo order | Execution order |
|---|---|---|
| trying-to-speedcube... (2009) | corners, wings, x-centres | x-centres, wings, corners |
| J Perm (2018) | teaches x-centres, wings, corners; says corners, wings, x-centres has advantages (26:23) | x-centres, wings, corners |
| Jack Cai (2021) | corners, wings, x-centres (from 10:15) | x-centres, corners, wings (18:43, 21:08, 21:43) |
| Goh, 5x5 (2018) | corners, wings, x-centres; or x-centres, wings, corners | x-centres, wings, corners |
| CubeBase | x-centres, wings, corners | x-centres, wings, corners, parity |
| blind-solver | - | x-centres, wings, corners (default) |
| AndrewT99 (2023-2024) | corners, wings, x-centres (as written down) | x-centres, corners, wings, then parity |
| tseitsei (2015) | x-centres, wings, corners | corners, wings, x-centres, then parity |
| 2012 poll: Cubenovice | x-centres, wings, corners | x-centres, wings, corners |
| 2012 poll: Jakube, Cool Frog, bobthegiraffemonkey | x-centres, wings, corners | corners, x-centres, wings |

Source: [trying-to-speedcube..., "4x4 Blindfolded tutorial", 2009-03-11](https://www.speedsolving.com/threads/4x4-blindfolded-tutorial.10300/); [J Perm, "How To Solve a 4x4 Blindfolded Tutorial (4BLD)", video transcript and description, 2018-05-07](https://www.youtube.com/watch?v=dG4J_ro_dDQ); [Jack Cai, "How to Solve a 4x4 Blindfolded (4BLD Tutorial)", video transcript and description, 2021-10-02](https://www.youtube.com/watch?v=WdlPQE6eoy4); [Timothy Goh, "How to Solve a 5x5 Blindfolded", video transcript and description, 2018-05-14](https://www.youtube.com/watch?v=cFV4ASyTTSY); [CubeBase, "4BLD" (undated, live 2026-12-25)](https://cubebase-app.vercel.app/en/methods/4x4/4bld); [blind-solver repository, `src/methods/r2.ts`, `u2.ts`, `docs/decisions.md`, commit 30e750f, 2026-12-22](https://github.com/ogi02/blind-solver); ["The 4BLD Example Solve Game!", AndrewT99 and others, 2023-02 to 2024-02](https://www.speedsolving.com/threads/the-4bld-example-solve-game.89029/); ["Big Cube BLD Discussion", page 27, 2015-03](https://www.speedsolving.com/threads/big-cube-bld-discussion.16775/page-27); ["What are your 4x4 BLD memo/solving methods?", 2012-03](https://www.speedsolving.com/threads/what-are-your-4x4-bld-memo-solving-methods.36025/). Read 2026-12-25.

- **Execution for a beginner:** x-centres, wings, corners. Section 5 gives the reason.
- **Memo: corners, wings, x-centres.** All three videos use or recommend it. x-centres are then solved straight after being memorised, so they can stay in short-term memory (J Perm 26:31, Goh 8:46).
- **The other pattern:** corners memorised last and solved first keeps them in short-term sound memory, but then any fix that touches other pieces has to wait until the end. Corners memorised first allows the memo swap, because you know the corner count before you trace wings.
- tseitsei calls the order mostly personal preference.

## 7. Memo

| Piece type | What people do |
|---|---|
| x-centres | Letter pairs turned into images, placed in locations. tseitsei finds these need the strongest images to stick |
| Wings | Letter pairs as images in locations, or as words and sentences |
| Corners | Sound: letter pairs said as short syllables and repeated. Some use pure visual memory |

Source: ["What are your 4x4 BLD memo/solving methods?", 2012-03](https://www.speedsolving.com/threads/what-are-your-4x4-bld-memo-solving-methods.36025/); ["Big Cube BLD Discussion", page 27, 2015-03](https://www.speedsolving.com/threads/big-cube-bld-discussion.16775/page-27). Read 2026-12-25.

- **Location sizes reported:** 3 pairs per location, about 7 locations for a whole 4x4 (Mike Hughey); 4 pairs per location (bobthegiraffemonkey); two locations for x-centres, 8 letters then the remaining 6-10 (tseitsei).
- **Whole solve as words:** 25-30 words (2009 tutorial).
- **x-centre shapes:** a separate document suggests remembering solved x-centres as shapes instead of tracing them. It is described there as an advanced idea. **One source.**

Source: ["What are your 4x4 BLD memo/solving methods?", 2012-03](https://www.speedsolving.com/threads/what-are-your-4x4-bld-memo-solving-methods.36025/); ["Big Cube BLD Discussion", page 27, 2015-03](https://www.speedsolving.com/threads/big-cube-bld-discussion.16775/page-27); [trying-to-speedcube..., "4x4 Blindfolded tutorial", 2009-03-11](https://www.speedsolving.com/threads/4x4-blindfolded-tutorial.10300/); ["New memorization technique for BigBLD - xcenters" (read in the previous round)](https://docs.google.com/document/d/16H65mwUz1v00UOs54B0jMYtWHJmNKwal4IefUVeaCDQ). Read 2026-12-25.

### What the videos teach

| Topic | J Perm (2018) | Jack Cai (2021) |
|---|---|---|
| Main technique | Story from letter-pair images, or a journey (25:51 to 26:15) | Memory palace, about two images per location (11:19) |
| Corners | As on a 3x3 | One or two locations (10:30) |
| Wings | Same as above | Locations, two images each |
| x-centres | Short-term memory if memorised last (26:31) | First 4 pairs as quick images, the rest (about 5 pairs) as sound (16:28 to 18:35) |
| Knowing you are finished | Letters expected = pieces - 1 - solved pieces + new cycles (25:16) | Keep a finger on each edge where only one of the two wings is visited (12:13); expect about 23-24 wing letters (14:34) |

Source: [J Perm, "How To Solve a 4x4 Blindfolded Tutorial (4BLD)", video transcript and description, 2018-05-07](https://www.youtube.com/watch?v=dG4J_ro_dDQ); [Jack Cai, "How to Solve a 4x4 Blindfolded (4BLD Tutorial)", video transcript and description, 2021-10-02](https://www.youtube.com/watch?v=WdlPQE6eoy4). Read 2026-12-25.

### Letter counts

| Type | AndrewT99, 9 solves: range | Mean | Our simulation: mean | Our simulation: 5%-95% |
|---|---|---|---|---|
| Corners | 6-9 | 7.9 | 8.1 | 6-10 |
| Wings | 22-27 | 24.2 | 23.9 | 21-26 |
| x-centres | 14-17 | 15.4 | 19.3 | 16-22 |

J Perm's worked example has 17 x-centre, 24 wing and 9 corner letters (15:28 to 19:10). Goh gives about 50 letters (25 pairs) for a whole 4x4, against about 20 on a 3x3 (0:07).

Source: ["The 4BLD Example Solve Game!", AndrewT99 and others, 2023-02 to 2024-02](https://www.speedsolving.com/threads/the-4bld-example-solve-game.89029/); [J Perm, "How To Solve a 4x4 Blindfolded Tutorial (4BLD)", video transcript and description, 2018-05-07](https://www.youtube.com/watch?v=dG4J_ro_dDQ); [Timothy Goh, "How to Solve a 5x5 Blindfolded", video transcript and description, 2018-05-14](https://www.youtube.com/watch?v=cFV4ASyTTSY). Read 2026-12-25.

- The simulation is ours, not a source: 200,000 random positions, twisted corners counted as two letters.
- **Why x-centres differ:** the simulation takes the cube as it lies. Solvers first pick the best of 24 ways to hold it, and they swap a few centres by eye.
- This fits Ollie Frost, Mike Hughey and tseitsei, who report 7-9 x-centre commutators per solve (14-18 letters).
- Wings and corners are each odd about half the time.

Source: [Ollie Frost, "Tutorial - Freestyle 4BLD center solving", 2014-09-04](https://www.speedsolving.com/threads/tutorial-freestyle-4bld-center-solving.49241/). Read 2026-12-25.

## 8. Commutators (next step)

**Idea:** the same as 3x3 3-style. One piece is inserted into a layer by an inner slice between two outer turns, the layer is swapped, and both are undone. x-centres use inner slices on both sides; wings use one inner slice and outer turns. A setup move reaches the other cases.

| Source | x-centre buffer | Wing buffer |
|---|---|---|
| AndrewT99 | `Ufr` (C) | `UFr` (C in official Speffz) |
| Ollie Frost | `Ubl` (A), changing when useful | - |
| CubeLab | `Ubl` (A) | `UFr` |
| CubeBase | `Ubl` (A) | `UFl` (C with A = UBr) |
| Forum answer, July 2026 | `Ubl` / `Ub` preferred | `UFr` most popular |

Source: ["The 4BLD Example Solve Game!", AndrewT99 and others, 2023-02 to 2024-02](https://www.speedsolving.com/threads/the-4bld-example-solve-game.89029/); [Ollie Frost, "Tutorial - Freestyle 4BLD center solving", 2014-09-04](https://www.speedsolving.com/threads/tutorial-freestyle-4bld-center-solving.49241/); [CubeLab repository, `js/bld4/`, commit db6e5a1, 2026-12-23](https://github.com/somerandomcube/cubelab); [CubeBase, "4BLD" (undated, live 2026-12-25)](https://cubebase-app.vercel.app/en/methods/4x4/4bld); ["Blindsolving Discussion and Help", page 296, 2026-07 to 2026-08](https://www.speedsolving.com/threads/blindsolving-discussion-and-help.27353/page-296). Read 2026-12-25.

### Wing examples (AndrewT99)

| Cycle | As written | Site notation | Check |
|---|---|---|---|
| UFr > DBr > BLu | `[U L U', r2]` | `[U L U', 2R2]` | 0/6/0 |
| UFr > BLu > LFu | `[L U L', u]` | `[L U L', 2U]` | 0/6/0 |
| UFr > BUr > RFd | `[r, U R U']` | `[2R, U R U']` | 0/6/0 |
| UFr > DBr > FRu | `[U' R U, r2]` | `[U' R U, 2R2]` | 0/6/0 |
| UFr > LDf > LBd | `[D r' D', L']` | `[D 2R' D', L']` | 0/6/0 |
| UFr > FLd > DLb | `[L, D' r2 D]` | `[L, D' 2R2 D]` | 0/6/0 |
| UFr > URb > RDb | `[U', R' u R]` | `[U', R' 2U R]` | 0/6/0 |
| UFr > UBl > RDb | `[r' D' r, U2]` | `[2R' D' 2R, U2]` | 0/6/0 |
| UFr > ULf > BUr | `[Lw: [r', U L' U']]` | `[Lw: [2R', U L' U']]` | 0/6/0 |
| UFr > FUl > LFu | `[Rw' U: [U r2 U', L']]` | `[Rw' U: [U 2R2 U', L']]` | 0/6/0 |

Source: ["The 4BLD Example Solve Game!", AndrewT99 and others, 2023-02 to 2024-02](https://www.speedsolving.com/threads/the-4bld-example-solve-game.89029/). Read 2026-12-25.

Notation: `r` = inner slice, `Rw` = wide. All ten are pure 3-cycles matching the cycle named.

### x-centre examples (AndrewT99)

| Cycle | As written | Site notation | Check |
|---|---|---|---|
| Ufr > Ufl > Rdb | `[r' d' r, U']` | `[2R' 2D' 2R, U']` | 0/0/3 |
| Ufr > Ubr > Bul | `[U', r' u2 r]` | `[U', 2R' 2U2 2R]` | 0/0/3 |
| Ufr > Ldf > Ufl | `[U', r' d r]` | `[U', 2R' 2D 2R]` | 0/0/3 |
| Ufr > Bur > Ful | `[u2, l' U2 l]` | `[2U2, 2L' U2 2L]` | 0/0/3 |
| Ufr > Bdl > Rdb | `[l U2 l', d]` | `[2L U2 2L', 2D]` | 0/0/3 |
| Ufr > Fdl > Bdr | `[l' U l, d2]` | `[2L' U 2L, 2D2]` | 0/0/3 |
| Ufr > Bur > Luf | `[Uw l Uw', r']` | `[Uw 2L Uw', 2R']` | 0/0/3 |
| Ufr > Fdr > Rdb | `[U: [r U' r', d']]` | `[U: [2R U' 2R', 2D']]` | 0/0/3 |
| Ufr > Ubl > Rub | `[U': [r' u r, U2]]` | `[U': [2R' 2U 2R, U2]]` | 0/0/3 |
| Ufr > Rdf > Dbr | `[d': [r2, U l' U']]` | `[2D': [2R2, U 2L' U']]` | 0/0/3 |

Source: ["The 4BLD Example Solve Game!", AndrewT99 and others, 2023-02 to 2024-02](https://www.speedsolving.com/threads/the-4bld-example-solve-game.89029/). Read 2026-12-25.

### x-centre starter set (Ollie Frost's "must know" cases, buffer Ubl)

| Cycle (from the simulator) | As written | Site notation | Check |
|---|---|---|---|
| Ubl > Fur > Rub | `[r U r', u]` | `[2R U 2R', 2U]` | 0/0/3 |
| Ubl > Fur > Bul | `[r U r', u2]` | `[2R U 2R', 2U2]` | 0/0/3 |
| Ubl > Ful > Ufl | `[y: [l u' l', U']]` | `[y: [2L 2U' 2L', U']]` | 0/0/3 |
| Ubl > Dfl > Fur | `[U r U', l2]` | `[U 2R U', 2L2]` | 0/0/3 |
| Ubl > Dfl > Bdr | `[U r' U', l2]` | `[U 2R' U', 2L2]` | 0/0/3 |
| Ubl > Ful > Dfr | `[U r2 U', l']` | `[U 2R2 U', 2L']` | 0/0/3 |
| Ubl > Bdl > Dfr | `[U r2 U', l]` | `[U 2R2 U', 2L]` | 0/0/3 |
| Ubl > Ful > Bdr | `[U r' U', l']` | `[U 2R' U', 2L']` | 0/0/3 |

Source: [Ollie Frost, "Tutorial - Freestyle 4BLD center solving", 2014-09-04](https://www.speedsolving.com/threads/tutorial-freestyle-4bld-center-solving.49241/). Read 2026-12-25.

### Orozco-style x-centres (CubeBase)

Buffer **A** (`Ubl`), helper **B** (`Ubr`). 1st, 3rd, 5th letter: do the algorithm. 2nd, 4th, 6th letter: do it backwards. Letter B itself: do nothing. Helper and buffer are the same colour, so **an odd count needs no fix**.

| Letter | Target | As written (already 2R notation) | Check |
|---|---|---|---|
| C | `Ufr` | `2R 2R 2B2 2R' B 2R 2B2 2R' B' 2R'` | 0/0/3 |
| D | `Ufl` | `2R 2B 2D 2B' U 2B 2D' 2B' U' 2R'` | 0/0/3 |
| E | `Lub` | `U 2R B' 2R' 2B' 2R B 2R' 2B U'` | 0/0/3 |
| F | `Luf` | `2R' 2U' 2R U 2R' 2U 2R U'` | 0/0/3 |
| G | `Ldf` | `2B' 2D2 2B U 2B' 2D2 2B U'` | 0/0/3 |
| H | `Ldb` | `2R 2D' 2R' U 2R 2D 2R' U'` | 0/0/3 |
| I | `Ful` | `2B L' 2B' 2L' 2B L 2B' 2L` | 0/0/3 |
| J | `Fur` | `F' 2L F 2R' F' 2L' F 2R` | 0/0/3 |
| K | `Fdr` | `2B' 2D 2B U 2B' 2D' 2B U'` | 0/0/3 |
| L | `Fdl` | `2R 2D2 2R' U 2R 2D2 2R' U'` | 0/0/3 |
| M | `Ruf` | `2B 2U2 2B' U 2B 2U2 2B' U'` | 0/0/3 |
| N | `Rub` | `2R' 2U 2R U 2R' 2U' 2R U'` | 0/0/3 |
| O | `Rdb` | `U 2R B' 2R' 2B 2R B 2R' 2B' U'` | 0/0/3 |
| P | `Rdf` | `2R 2D 2R' U 2R 2D' 2R' U'` | 0/0/3 |
| Q | `Bur` | `2B 2U' 2B' U 2B 2U 2B' U'` | 0/0/3 |
| R | `Bul` | `2R' 2U2 2R U 2R' 2U2 2R U'` | 0/0/3 |
| S | `Bdl` | `2B L' 2B' 2L 2B L 2B' 2L'` | 0/0/3 |
| T | `Bdr` | `B' 2L' B 2R B' 2L B 2R'` | 0/0/3 |
| U | `Dfl` | `2B L' 2B' 2L2 2B L 2B' 2L2` | 0/0/3 |
| V | `Dfr` | `U' 2F2 U 2R2 U' 2F2 U 2R2` | 0/0/3 |
| W | `Dbr` | `U' U' 2R2 U 2B2 U' 2R2 U 2B2 U` | 0/0/3 |
| X | `Dbl` | `U 2R B' 2R' 2B2 2R B 2R' 2B2 U'` | 0/0/3 |

Source: [CubeBase, "4BLD" (undated, live 2026-12-25)](https://cubebase-app.vercel.app/en/methods/4x4/4bld). Read 2026-12-25.

**Pair test: 506/506.** The source prints some repeated moves, such as `2R 2R` for `2R2`; copied as is. **One source** for the exact algorithms.

### Orozco-style wings (CubeBase)

Buffer **C** (`UFl`), helper **I** (`FUr`, the other wing of the UF edge). Letters use A = UBr. Same rule: odd letters forwards, even letters backwards, letter I does nothing. An odd count leaves C and I swapped; fix with the CubeBase wing parity in section 5.

| Letter | Target | As written (already 2R notation) | Check |
|---|---|---|---|
| A | `UBr` | `2R B 2U' B' U2 B 2U B' U2 2R'` | 0/6/0 |
| B | `URf` | `2R' D' 2F2 D F2 D' 2F2 D F2 2R` | 0/6/0 |
| D | `ULb` | `2R' D 2B2 D' F2 D 2B2 D' F2 2R` | 0/6/0 |
| E | `LUf` | `2R' D' 2F' D F2 D' 2F D F2 2R` | 0/6/0 |
| F | `LFd` | `2R B' 2D2 B U2 B' 2D2 B U2 2R'` | 0/6/0 |
| G | `LDb` | `2R 2R D' 2R' U2 2R D 2R' U2 2R'` | 0/6/0 |
| H | `LBu` | `2L 2R B' 2R' F2 2R B 2R' F2 2L'` | 0/6/0 |
| J | `FRd` | `2R B' 2D B U2 B' 2D' B U2 2R'` | 0/6/0 |
| K | `FDl` | `2R 2R D2 2R' U2 2R D2 2R' U2 2R'` | 0/6/0 |
| L | `FLu` | `2R B 2U B' U2 B 2U' B' U2 2R'` | 0/6/0 |
| M | `RUb` | `2R' D 2B' D' F2 D 2B D' F2 2R` | 0/6/0 |
| N | `RBd` | `2L 2R B 2R' F2 2R B' 2R' F2 2L'` | 0/6/0 |
| O | `RDf` | `2R 2R D 2R' U2 2R D' 2R' U2 2R'` | 0/6/0 |
| P | `RFu` | `2R B 2U2 B' U2 B 2U2 B' U2 2R'` | 0/6/0 |
| Q | `BUl` | `2R' 2R' B2 2R F2 2R' B2 2R F2 2R` | 0/6/0 |
| R | `BLd` | `2R' 2R' B 2R F2 2R' B' 2R F2 2R` | 0/6/0 |
| S | `BDr` | `U 2F 2F D' 2F' U2 2F D 2F' U2 2F' U'` | 0/6/0 |
| T | `BRu` | `2R' 2R' B' 2R F2 2R' B 2R F2 2R` | 0/6/0 |
| U | `DFr` | `2R' D 2B D' F2 D 2B' D' F2 2R` | 0/6/0 |
| V | `DRb` | `2L U' 2B U F2 U' 2B' U F2 2L'` | 0/6/0 |
| W | `DBl` | `U 2B U 2L U' L2 U 2L' U' L2 2B' U'` | 0/6/0 |
| X | `DLf` | `2L U 2F U' F2 U 2F' U' F2 2L'` | 0/6/0 |

Source: [CubeBase, "4BLD" (undated, live 2026-12-25)](https://cubebase-app.vercel.app/en/methods/4x4/4bld). Read 2026-12-25.

**Pair test: 506/506.** The source calls the count 10-12 moves. **One source** for the exact algorithms. CubeLab also offers Orozco for wings, with buffer `UFr` and helper `BUr`, but it computes the algorithms in the browser, so there is no list to copy.

## 9. Notation

| Source | Inner slice | Two layers | Other |
|---|---|---|---|
| J Perm | `r` (stated at 0:24) | `Rw` | `x`, `y'` rotations |
| Jack Cai | spoken as "little r" | - | No written algorithms |
| Noah Arthurs | `r` | `Rw` | Moves grouped with `( )` and `[ ]` |
| ender9994 | `r` | not used | Setups in `{ }` |
| trying-to-speedcube... | `r` | `Rw` | `x'` |
| Garron | `r` | not used | No spaces: `UR'U'`. `[A, B]` and `[A: B]` |
| Speedsolving wiki r2 table | `r` | not used | `x'` |
| blind-solver | `r` | `Rw` | `[A, B]`, `[A: B]` |
| CubeLab | `r`, or `2R` as a display option | `Rw` | Scrambles typed with `r` are read as `Rw` |
| CubeBase | `2R` | `Uw` | Same as this site |
| AndrewT99 | `r` | `Rw`, `3Rw` | `M` = both inner slices; `U2'`, `U'D` run together |
| Ollie Frost | `r` | `Rw`, sometimes `2Dw` | `2Dw` = `Dw` |
| Goh | `r` | `Rw` | `m e` = 5x5 middle slices |

Source: [J Perm, "How To Solve a 4x4 Blindfolded Tutorial (4BLD)", video transcript and description, 2018-05-07](https://www.youtube.com/watch?v=dG4J_ro_dDQ); [Noah Arthurs, "Noah's 4BLD Tutorial", 2013-11-14](https://www.speedsolving.com/threads/noahs-4bld-tutorial.44872/); [ender9994, "4x4 Blindfolded, U2 Centers Method Tutorial", 2011-01-12](https://www.speedsolving.com/threads/4x4-blindfolded-u2-centers-method-tutorial.26716/); [trying-to-speedcube..., "4x4 Blindfolded tutorial", 2009-03-11](https://www.speedsolving.com/threads/4x4-blindfolded-tutorial.10300/); [Lucas Garron, "General r2 for BLD", 2008-02](https://cube.garron.us/BLD/r2/r2.htm); [Speedsolving wiki, "M2/R2"](https://www.speedsolving.com/wiki/index.php/M2/R2); [blind-solver repository, `src/methods/r2.ts`, `u2.ts`, `docs/decisions.md`, commit 30e750f, 2026-12-22](https://github.com/ogi02/blind-solver); [CubeLab repository, `js/bld4/`, commit db6e5a1, 2026-12-23](https://github.com/somerandomcube/cubelab); [CubeBase, "4BLD" (undated, live 2026-12-25)](https://cubebase-app.vercel.app/en/methods/4x4/4bld); ["The 4BLD Example Solve Game!", AndrewT99 and others, 2023-02 to 2024-02](https://www.speedsolving.com/threads/the-4bld-example-solve-game.89029/); [Ollie Frost, "Tutorial - Freestyle 4BLD center solving", 2014-09-04](https://www.speedsolving.com/threads/tutorial-freestyle-4bld-center-solving.49241/); [Timothy Goh, "How to Solve a 5x5 Blindfolded", video transcript and description, 2018-05-14](https://www.youtube.com/watch?v=cFV4ASyTTSY). Read 2026-12-25.

Conversion used: `r` > `2R`, `l` > `2L`, `u d f b` likewise; `Rw`, `3Rw`, `x y z` unchanged; `M` on a 4x4 > `2L 2R'`.

## Conflicts

1. **Wing A:** `UBl` (official Speffz, AndrewT99) or `UBr` (J Perm, Jack Cai, Noah Arthurs, blind-solver, CubeBase).
2. **x-centre buffer for U2:** `Ubl` (J Perm, Jack Cai, blind-solver) or `Ubr` (Noah Arthurs, ender9994, 2009 tutorial). The tables cannot be mixed.
3. **Letter C as the wing buffer** means `UFr` in official Speffz and `UFl` in the r2 convention.
4. **Extra r2 before wing parity:** needed for Noah Arthurs', Garron's and the 2009 fix (built in there); must **not** be added for J Perm's.
5. **Centre safety of `l' U2 l' U2 F2 ...`:** a forum post says unsafe, the simulator says safe by colour.
6. **x-centre parity:** J Perm lists a parity step (`U2`), CubeBase says there is none. Both are right for their own method.
7. **When to solve corners:** last (tutorials), first (several 2012 and 2015 posters), or between x-centres and wings (Jack Cai, AndrewT99).
8. **Errors in sources:** Noah Arthurs' UF, FD and DB wings (missing last move); ender9994's `Ruf`, `Bru` and missing `Bdl`.

## Needs owner paste

Nothing here blocks a U2 + r2 or an Orozco-style page. These would only add detail:

- **Noah Arthurs' two videos** (LtuYHE2H3ig, lcfpxhfA5jQ): YouTube now shows both as private, so they cannot be read. His written algorithms are used above. The last line of his "corner parity, method 2" is cut off in the post, so that method is left out.
- **zodzhao 4BLD notes** (https://zodzhao.github.io/res/4bld.pdf): failed to load. A search extract shows 3-cycles for x-centres, r2-style wings and J Perm's wing-parity algorithm.
- **v2.blddb.net:** named in the July 2026 forum answer as the place for full commutator lists. Not opened.
- **5BLD example-solve Google Doc** linked from Timothy Goh's video: not opened.
- **ruwix.com:** not tried again after the earlier bot check.
