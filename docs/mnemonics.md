# Mnemonic Cipher

The user encodes 3x3 algorithms as short "words" made of letters that each
stand for a specific move. This file is the single source of truth for
decoding/encoding them — check here (and update here) before adding any
algorithm to the site.

## Letter → move table

| Letter | Move | Notes |
|---|---|---|
| R | R | |
| P | R' | "prime of R" |
| U | U | |
| V | U' | "prime of U" |
| F | F | |
| G | F' | "prime of F" |
| M | M | slice move |
| K | M' | "prime of M" |
| N | M2 | double-M, gets its own letter since it's so common |
| D | D | added 2026-10-30 (owner) |
| Q | D' | added 2026-10-30. Hook: Q is an O with a tail pointing **down**, the backwards Down turn |
| L | L | added 2026-10-30 |
| J | L' | added 2026-10-30. Hook: the hook of a J curls to the **left** |
| B | B | added 2026-10-30 |
| C | B' | added 2026-10-30. Hook: the letter after B, as V follows U and G follows F |
| `2` suffix on R/U/F/D/L/B | doubles that face move | e.g. `U2` = `U U`, `R2` = `R R` — written literally in the word, not spelled out as two letters |

## Letters chosen 2026-10-30

The owner chose D' = Q and asked to cover the other faces at the same time. Rules used: a face's own letter
is the move itself (as R, U, F, M); the prime gets a free letter. Avoided: other move names (E, S, X, Y, Z),
and vowels A, E, I, O, which the words use as fillers (Fipgar, Urvop). Still free for later: H, T, W.

## Named chunks (words)

| Word | Letters | Moves |
|---|---|---|
| Sassy | RUPV | R U R' U' |
| Jolly | RVPV | R U' R' U' |
| Rupture | RUPG | R U R' F' |
| Ugly | RUPU | R U R' U |
| Loopy | RU2P | R U2 R' |
| RVP | RVP | R U' R' |
| Punk | RVPU | R U' R' U |
| Spinner | R2U | R2 U |
| Spanner | R2V | R2 U' |
| Prefer | PFR | R' F R |
| Power | PVR | R' U' R |
| Pup | PUP | R' U R' |
| Privilege | PVG | R' U' F' |
| Pager | PGR | R' F' R |
| Pure | PUR | R' U R |
| Sledge | PFRG | R' F R F' |
| Fipgar | F + PGR | F R' F' R |
| Urvop | U + RVP | U R U' R' |
| Rurdy | RURD | R U R D (made up 2026-10-31; filler y) |
| Poopav | PU2PV | R' U2 R' U' (made up 2026-10-31; "oo" = U2, read from Loopy = R U2 R' — a reading, not confirmed) |
Orozco parity (Ra-perm, `R U' R' U' R U R D R' U' R D' R' U2 R' U'`), grouped in fours (owner, 2026-10-30):
**Jolly · Rurdy · Power Q · Poopav** (RVPV · RURD · PVRQ · PU2PV).
Same parity with R, U, F only (shown first on the page since 2026-11-01): `R U R' F' R U2 R' U2 R' F R U R U2 R' U'`
= **Rupture · Loopy · U2 · Prefer · U · Loopy · V** (existing words only).


## How this was decoded

The user gave letter chunks but not a direct 1:1 dictionary. The mapping
above was derived by decoding whole named algorithms and cross-checking the
result against known standard WCA algorithms — every one below matched
exactly, which is strong confirmation the table is correct:

- **Headlights (T-perm)** = Sassy + Prefer + Jolly + Rupture decodes to
  `R U R' U' R' F R2 U' R' U' R U R' F'` — the standard T-perm, exactly.
  (Also confirms that two adjacent identical quarter turns, e.g. the `R` at
  the end of Prefer meeting the `R` at the start of Jolly, combine into the
  `R2` seen in the real algorithm.)
- **Diagonals (Y-perm)** = F + Jolly + Rupture + Sassy + Prefer + G decodes
  to `F R U' R' U' R U R' F' R U R' U' R' F R F'` — the standard Y-perm,
  exactly.
- **H1 alt**, "F Sassy×3 G", decodes to `F (R U R' U')×3 F'`, matching the
  user's own note "H Alt: F (RUR'U')3 F'" word for word.
- **Pi1**, "RU2-R2V-R2V-R2U2-R", decodes to `R U2 R2 U' R2 U' R2 U2 R`, a
  known Pi-OLL algorithm.
- **Ua-perm**, "NUM-U2-KUN", decodes to `M2 U M U2 M' U M2` — the standard
  M-slice Ua-perm, exactly (confirms M / K / N).
- **Ub-perm**, "NVM-U2-KVN", decodes to `M2 U' M U2 M' U' M2` — the standard
  M-slice Ub-perm, exactly.
- **H-perm**, "NU-N-U2-NU-N", decodes to `M2 U M2 U2 M2 U M2` — the standard
  M-slice H-perm, exactly.
- **Z-perm**, "KU-NU-NU-KU2-NV", decodes to
  `M' U M2 U M2 U M' U2 M2 U'` — consistent with the table above. Confirmed
  correct by the user (2026-09-26).
- **Sledge** (2x2 Ortega's T CMLL = "Sassy Sledge") — the user gave this one
  directly: `R' F R F'`, letter-code `PFRG`. Matches the cipher exactly.
- **Fipgar** and **Urvop** (2x2 Ortega's L CMLL = "Fipgar Urvop") — the user
  didn't spell these out letter-by-letter at first, but said both were
  "already in the table". Read as compressed pronunciations of an added
  letter plus an existing chunk: Fipgar = "F" + Pager (`PGR` = `R' F' R`) →
  `F R' F' R`; Urvop = "U" + RVP (`R U' R'`) → `U R U' R'`. **Independently
  confirmed** when the Roux CMLL notes spelled the same case out letter by
  letter as "F-P-G-R-U-R-V-P", matching exactly (2026-09-27).

## Libby's notation (digits for R and U moves)

A second, shorter way the user writes algorithms, shown as a "Libby's:" line on
the 2-look OLL and PLL cards (`js/libby.js`):

| Move | R | U | R' | U' |
|---|---|---|---|---|
| Digit | 1 | 2 | 3 | 4 |

So Sassy (R U R' U') is `1234`. Any other move stays as written (F, F', M2, …).
A half turn is two quarter turns (R2 = `11`, U2 = `22`) — the user's own T-perm
example writes R' F R2 as `3F11`. Spaces follow the mnemonic words, with two
rules that reproduce the user's two examples exactly:

- a double turn stays with the word it grew from (Prefer ends in R and Jolly
  starts with R → `3F11` then `434`);
- a lone non-R/U move (the G in "Prefer G") joins the group before it, if that
  group has more than one move.

Examples (given by the user, 2026-10-04):
`Y-perm  F 1434 123F' 1234 3F1F'` and `T-perm  1234 3F11 434 123F'`. The user's
T-perm example had `414` for the third group; the algorithm needs `434`
(U' R' U'), so `414` looks like a typo and the site uses `434`.

## 4x4 moves (2026-12-10, owner)

No new letters. Wide turns, inner slices and the 2 suffix are written literally inside the word, the same way
the 2 suffix already is: Rw = `Rw`, Rw' = `Pw`, Uw' = `Vw`, 2R' = `2P`, 2L' = `2J`, 3Uw' = `3Vw`. Rotations stay
as written (`x`). The owner asked for the pattern first and the words second, for the parity and edge-pairing
algorithms only (not the centre moves). New chunk names used there, both plain letter strings: `RUP` = R U R'
(Sassy without its last U'), `GUF` / `GVF` = F' U F / F' U' F. The flip move `R U R' F R' F' R` = RUP · Fipgar.
Data: `data/four-by-four-memo.js`, checked by `log/2026-12-10-4x4-memo-check.mjs` (every word decodes to the
algorithm).

## Still open

- Letters for E, S, X, Y, Z, W turns have not shown up yet (L, D, B were added 2026-10-30) — ask the
  user for these if a method needs them.
