// "How to remember" blocks for the 4x4 parity and edge-pairing algorithms (owner, 2026-12-10: pattern first, then cipher words).
// Cipher: the letters of docs/mnemonics.md only (P = R', V = U', G = F', J = L', C = B', Q = D'), with the w, the 2 / 3 prefix and
// the 2 suffix written literally (Rw' = Pw, 2R' = 2P, 2L' = 2J, Uw' = Vw). No new letters. Named words: Fipgar = F R' F' R, RVP = R U' R'.
// `full` is the algorithm; `parts` joined with spaces must give exactly `full`, and `words` must decode to it
// (checked by log/2026-12-10-4x4-memo-check.mjs). Shown by <div class="nxn-memo" data-memo="KEY"> on the 4x4 pages.
import * as D from './four-by-four.js?v=3';

export const MEMO = {
  OLL_PARITY: {
    full: D.OLL_PARITY,
    pattern: 'Rw U2 x to start, then 8 wide turns with U2 after each one except the last. The 8 turns: Rw Rw Rw\' Lw, then Rw\' Rw Rw\' Rw\'. Lw is the only left turn, 4th of the 8.',
    parts: [
      ["Rw U2 x", 'Start'],
      ["Rw U2 Rw U2 Rw' U2 Lw U2", 'First four: up, up, down, Lw'],
      ["Rw' U2 Rw U2 Rw' U2 Rw'", 'Last four: down, up, down, down (no U2 at the end)'],
    ],
    words: "RwU2 x · RwU2 RwU2 PwU2 LwU2 · PwU2 RwU2 PwU2 Pw",
    hint: 'The 8 wide turns as signs: first four +\u00a0+\u00a0−\u00a0Lw, last four −\u00a0+\u00a0−\u00a0−',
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
    hint: 'Slice order in the middle: 2L, 2R\', 2R, 2R, 2L\' (the left slice opens and closes it)',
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
