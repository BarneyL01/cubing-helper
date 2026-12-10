// "How to remember" blocks for the 4x4 parity and edge-pairing algorithms (owner, 2026-12-10: pattern first, then cipher words).
// Cipher: the letters of docs/mnemonics.md only (P = R', V = U', G = F', J = L', C = B', Q = D'), with the w, the 2 / 3 prefix and
// the 2 suffix written literally (Rw' = Pw, 2R' = 2P, 2L' = 2J, Uw' = Vw). No new letters. Named words: Fipgar = F R' F' R, RVP = R U' R'.
// `full` is the algorithm; `parts` joined with spaces must give exactly `full`, and `words` must decode to it
// (checked by log/2026-12-10-4x4-memo-check.mjs). `also`: other ways to write it; each must give the same cube (checked). Shown by <div class="nxn-memo" data-memo="KEY"> on the 4x4 pages.
import * as D from './four-by-four.js?v=3';

export const MEMO = {
  OLL_PARITY: {
    full: D.OLL_PARITY,
    pattern: 'Rw U2 x to start, then 8 wide turns with U2 after each one except the last. In the up/down pattern Lw counts as an up turn (Lw is the same as Rw with the whole cube turned x\'). Then the 8 turns are: up up · down up down up · down down. Two the same, four that take turns, two the same.',
    parts: [
      ["Rw U2 x", 'Start'],
      ["Rw U2 Rw U2", 'Up, up'],
      ["Rw' U2 Lw U2 Rw' U2 Rw U2", 'Down, up, down, up (Lw is the first up)'],
      ["Rw' U2 Rw'", 'Down, down (no U2 at the end)'],
    ],
    words: "RwU2 x · RwU2 RwU2 · PwU2 LwU2 PwU2 RwU2 · PwU2 Pw",
    hint: 'Signs: +\u00a0+ · −\u00a0+\u00a0−\u00a0+ · −\u00a0−',
    also: [
      { alg: "Rw U2 Rw F2 Rw F2 Rw' F2 Rw U2 Rw' U2 Rw U2 Rw' U2 Rw'",
        note: 'The same algorithm with no x and no Lw: every wide turn is Rw, the signs are the same (plus the first Rw), and the half turns are U2, then F2 three times, then U2 four times.' },
    ],
  },
  OLL_PARITY_PURE: {
    full: D.OLL_PARITY_PURE,
    pattern: 'A set-up, a middle part, then the set-up undone. Set-up: 2R2 B2; undo: B2 2R2 (same moves, backwards). In the middle every slice turn has U2 before it, except the last; the 2R in the middle is between two F2.',
    parts: [
      ["2R2 B2", 'Set-up'],
      ["U2 2L", 'U2, left slice up'],
      ["U2 2R'", 'U2, right slice down'],
      ["U2 2R", 'U2, right slice up'],
      ["U2 F2 2R F2", 'U2, then 2R between two F2'],
      ["2L'", 'Left slice back down'],
      ["B2 2R2", 'Undo the set-up'],
    ],
    words: "2R2 B2 · U2 2L · U2 2P · U2 2R · U2 F2 2R F2 · 2J · B2 2R2",
    hint: 'Slices in the middle: 2L, 2R\', 2R, 2R, 2L\'. The left slice opens and closes it; the right slice goes down once, then up twice.',
  },
  PLL_PARITY: {
    full: `${D.PLL_PARITY} ${D.PLL_PARITY_AFTER}`,
    pattern: '2R2 three times. After each one a half turn on top: U2 the first time, Uw2 the other two. Then U2.',
    parts: [
      ["2R2 U2", '2R2, U2'],
      ["2R2 Uw2", '2R2, Uw2'],
      ["2R2 Uw2", '2R2, Uw2'],
      ["U2", 'Last turn'],
    ],
    words: "2R2 U2 · 2R2 Uw2 · 2R2 Uw2 · U2",
    hint: 'Top turns: U2, Uw2, Uw2, U2 (thin, wide, wide, thin)',
    also: [
      { alg: "U2 2R2 U2 2R2 Uw2 2R2 Uw2",
        note: 'The same result with the last U2 moved to the start. Top half turn and 2R2 take turns; the top turns go thin, thin, wide, wide.' },
      { alg: "2R2 U2 2R2 Uw2 2R2 2U2",
        note: 'The same result with the last Uw2 U2 written as one turn (2U2, the inner slice only). The top turn after each 2R2 is: the top layer, both top layers, the inner layer.' },
    ],
  },
  FLIP: {
    full: D.FLIP,
    pattern: 'R U R\' (Sassy without its last U\'), then Fipgar.',
    parts: [
      ["R U R'", 'Sassy without the U\''],
      ["F R' F' R", 'Fipgar'],
    ],
    words: "RUP · Fipgar",
  },
  PAIR: {
    full: D.PAIR,
    pattern: 'The flip move, with Uw\' before it and Uw after it.',
    parts: [
      ["Uw'", 'Open'],
      ["R U R'", 'Flip move, part 1 (Sassy without the U\')'],
      ["F R' F' R", 'Flip move, part 2 (Fipgar)'],
      ["Uw", 'Close'],
    ],
    words: "Vw · RUP · Fipgar · Uw",
  },
  MEYER_INSERTS: {
    full: "R U' R' R U R' F' U F F' U' F",
    pattern: 'Every insert opens a slot, turns the top and closes the slot: the third move undoes the first. R side: R … R\'. F side: F\' … F. The top turn says where the partner goes.',
    parts: [
      ["R U' R'", 'Top front: RVP'],
      ["R U R'", 'Top back: RUP'],
      ["F' U F", 'Top right: GUF'],
      ["F' U' F", 'Top left: GVF'],
    ],
    words: "RVP · RUP · GUF · GVF",
    hint: 'Longer rows are two of these. Bottom front: F2 U F2, then GVF. Back-left: (3Uw2 RUP) twice. Back-right: 3Uw RUP 3Vw GUF.',
  },
};
