// 4x4 blind (4BLD) with U2 x-centres, r2 wings and Orozco corners (owner's choice, 2026-12-25).
// Copied from the sources named in docs/4bld-research.md (read 2026-12-25), written in this site's notation: 2R = the inner
// right slice only (the sources write r), Rw = two layers. Every table is checked in our own 4x4 simulator by
// log/2026-12-25-4bld-check.mjs (every ordered pair, and whole solves). Letters: Speffz for x-centres; for wings the
// "r2 lettering" (A = UBr), which J Perm, Jack Cai, Noah Arthurs and blind-solver use; official Speffz puts A at UBl.

// Piece names: the first capital is the sticker's face; then the edge (capital) or the corner area (lower case).
// UBr = U-face sticker of the wing on the UB edge, on the R side. Ubl = the U-face x-centre nearest the back-left corner.
export const WING_LETTERS = {
  A: 'UBr', B: 'URf', C: 'UFl', D: 'ULb', E: 'LUf', F: 'LFd', G: 'LDb', H: 'LBu', I: 'FUr', J: 'FRd', K: 'FDl', L: 'FLu',
  M: 'RUb', N: 'RBd', O: 'RDf', P: 'RFu', Q: 'BUl', R: 'BLd', S: 'BDr', T: 'BRu', U: 'DFr', V: 'DRb', W: 'DBl', X: 'DLf',
};
export const WING_LETTERS_OFFICIAL = { // official Speffz, for reading other people's notes
  A: 'UBl', B: 'URb', C: 'UFr', D: 'ULf', E: 'LUb', F: 'LFu', G: 'LDf', H: 'LBd', I: 'FUl', J: 'FRu', K: 'FDr', L: 'FLd',
  M: 'RUf', N: 'RBu', O: 'RDb', P: 'RFd', Q: 'BUr', R: 'BLu', S: 'BDl', T: 'BRd', U: 'DFl', V: 'DRf', W: 'DBr', X: 'DLb',
};
export const XCENTRE_LETTERS = {
  A: 'Ubl', B: 'Ubr', C: 'Ufr', D: 'Ufl', E: 'Lub', F: 'Luf', G: 'Ldf', H: 'Ldb', I: 'Ful', J: 'Fur', K: 'Fdr', L: 'Fdl',
  M: 'Ruf', N: 'Rub', O: 'Rdb', P: 'Rdf', Q: 'Bur', R: 'Bul', S: 'Bdl', T: 'Bdr', U: 'Dfl', V: 'Dfr', W: 'Dbr', X: 'Dbl',
};

// ---- r2 wings: buffer U (DFr), helper A (UBr) = a bare 2R2. One letter: setup, 2R2, undo setup.
// `whole`: the letter's own algorithm (2R2 included). I and S trade places when they are the 2nd letter of a pair.
// Setups: J Perm's video description (2018); C, K and W are "an inner left turn, then Q's setup" written out.
export const R2 = {
  buffer: 'U', helper: 'A', core: '2R2',
  rows: [
    { letter: 'A', setup: '' },
    { letter: 'B', setup: "R U R' U'", m2: true },
    { letter: 'C', setup: "2L' U B' R U' B", via: 'Q', note: "2L' brings it to Q's place, then Q's setup" },
    { letter: 'D', setup: "L' U' L U", m2: true },
    { letter: 'E', setup: "B L' B'", m2: true },
    { letter: 'F', setup: "B L2 B'", m2: true },
    { letter: 'G', setup: "B L B'", m2: true },
    { letter: 'H', setup: "L B L' B'", note: "not the 3x3 M2 setup with a wide turn: that one moves x-centres" },
    { letter: 'I', whole: "D 2R U R2 U' 2R' U R2 U' D' 2R2", groups: ['D', '2R', "U R2 U'", "2R'", "U R2 U'", "D'", '2R2'], swap: 'S', note: 'the 3x3 M2 algorithm with 2R for M′' },
    { letter: 'J', setup: "U R U'", m2: true },
    { letter: 'K', setup: "2L2 U B' R U' B", via: 'Q', note: "2L2 brings it to Q's place, then Q's setup" },
    { letter: 'L', setup: "U' L' U", m2: true },
    { letter: 'M', setup: "B' R B", m2: true },
    { letter: 'N', setup: "R' B' R B", note: "not the 3x3 M2 setup with a wide turn: that one moves x-centres" },
    { letter: 'O', setup: "B' R' B", m2: true },
    { letter: 'P', setup: "B' R2 B", m2: true },
    { letter: 'Q', setup: "U B' R U' B" },
    { letter: 'R', setup: "U' L U", m2: true },
    { letter: 'S', whole: "2R2 D U R2 U' 2R U R2 U' 2R' D'", groups: ['2R2', 'D', "U R2 U'", '2R', "U R2 U'", "2R'", "D'"], swap: 'I', note: 'the 3x3 M2 algorithm with 2R for M′' },
    { letter: 'T', setup: "U R' U'", m2: true },
    { letter: 'U', buffer: true },
    { letter: 'V', setup: "U R2 U'", m2: true },
    { letter: 'W', setup: "2L U B' R U' B", via: 'Q', note: "2L brings it to Q's place, then Q's setup" },
    { letter: 'X', setup: "U' L2 U", m2: true },
  ],
  // odd number of wing letters: straight after the last letter (no extra 2R2). J Perm; also blind-solver and Timothy Goh.
  parity: "2R' U2 2R U2 2R' U2 x 2R U2 2R U2 2R U2 2R2 U2 x' 2R' U2",
  parityNoRotation: "2R' U2 2R U2 2R' U2 2R F2 2R F2 2R F2 2R2 F2 2R' U2", // blind-solver, same effect
};

// ---- U2 x-centres: buffer A (Ubl), helper C (Ufr) = a bare U2. One letter: setup, U2, undo setup.
// Two sets, chosen with the page's switch (owner 2026-12-25 prefers J Perm's: no 2F moves): `setup` / `whole` = blind-solver (no cube
// rotations, short D-face setups); `jperm` = J Perm's (2018 video description; y' instead of 2F, long D-face letters), `jpermWhole` when it is a
// whole algorithm (U2 inside), `jpermGroups` its readable groups. Both do the same thing letter by letter (checked). B and D have their own algorithms (U2 included) and trade places when they are the 2nd letter of a pair.
export const U2 = {
  buffer: 'A', helper: 'C', core: 'U2',
  rows: [
    { letter: 'A', buffer: true },
    { letter: 'B', whole: "U2 [2R : [2F 2U 2F' , U']]", jperm: "Rw' F' U 2R U' 2L' U 2R' U' 2L F Rw U2", jpermWhole: true,
      jpermGroups: ["Rw' F'", "U 2R U'", "2L'", "U 2R' U'", '2L', 'F Rw', 'U2'], swap: 'D' }, // [Rw' F' : [U 2R U' , 2L']] U2
    { letter: 'C', setup: '' },
    { letter: 'D', whole: "U2 [2F' : [2R' 2U' 2R , U]]", jperm: "Lw F' 2R U 2L' U' 2R' U 2L U' F Lw' U2", jpermWhole: true,
      jpermGroups: ["Lw F'", '2R', "U 2L' U'", "2R'", "U 2L U'", "F Lw'", 'U2'], swap: 'B' }, // [Lw F' : [2R , U 2L' U']] U2
    { letter: 'E', setup: "2R 2U 2R'", jperm: "2R 2U 2R'" },
    { letter: 'F', setup: "2F 2R 2F' 2R'", jperm: "y' 2U 2R' 2U' 2R" },
    { letter: 'G', setup: "2R' 2D 2R", jperm: "2R' 2D 2R" },
    { letter: 'H', setup: "2F 2D2 2F'", jperm: "y' 2R 2D2 2R'" },
    { letter: 'I', setup: "2R 2U2 2R'", jperm: "2R 2U2 2R'" },
    { letter: 'J', setup: "2F' 2U 2F", jperm: "y' 2R' 2U 2R" },
    { letter: 'K', setup: "2D 2R' 2D' 2R", jperm: "2D' 2R' 2D 2R" },
    { letter: 'L', setup: "2F 2D 2F'", jperm: "y' 2R 2D 2R'" },
    { letter: 'M', setup: "2R 2U' 2R'", jperm: "2R 2U' 2R'" },
    { letter: 'N', setup: "2F' 2U2 2F", jperm: "y' 2R' 2U2 2R" },
    { letter: 'O', setup: "2R' 2D' 2R", jperm: "2R' 2D' 2R" },
    { letter: 'P', setup: "2F' 2R 2F 2R'", jperm: "y' 2D' 2R 2D 2R'" },
    { letter: 'Q', setup: "2U 2R 2U' 2R'", jperm: "2U 2R 2U' 2R'" },
    { letter: 'R', setup: "2F' 2U' 2F", jperm: "y' 2R' 2U' 2R" },
    { letter: 'S', setup: "2R' 2D2 2R", jperm: "2R' 2D2 2R" },
    { letter: 'T', setup: "2F 2D' 2F'", jperm: "y' 2R 2D' 2R'" },
    // U V W X: blind-solver's in both sets (owner 2026-12-25: shorter). J Perm's (shown as a note): V's algorithm [Lw' U' : [2R2 , U' 2L U]] U2,
    // with D / D' / D2 before and undone after for U, W, X
    { letter: 'U', setup: "2F R2 2U2 R2 2F'", jpermAlt: "D Lw' U' 2R2 U' 2L U 2R2 U' 2L' U2 Lw U2 D'", jpermAltGroups: ['D', ...["Lw' U'", '2R2', "U' 2L U", '2R2', "U' 2L' U", "U Lw", 'U2'], "D'"] },
    { letter: 'V', setup: "2F' R 2U2 R' 2F", jpermAlt: "Lw' U' 2R2 U' 2L U 2R2 U' 2L' U2 Lw U2", jpermAltGroups: ["Lw' U'", '2R2', "U' 2L U", '2R2', "U' 2L' U", "U Lw", 'U2'] },
    { letter: 'W', setup: "2R F2 2U2 F2 2R'", jpermAlt: "D' Lw' U' 2R2 U' 2L U 2R2 U' 2L' U2 Lw U2 D", jpermAltGroups: ["D'", ...["Lw' U'", '2R2', "U' 2L U", '2R2', "U' 2L' U", "U Lw", 'U2'], 'D'] },
    { letter: 'X', setup: "D 2F R2 2U2 R2 2F'", jpermAlt: "D2 Lw' U' 2R2 U' 2L U 2R2 U' 2L' U2 Lw U2 D2", jpermAltGroups: ['D2', ...["Lw' U'", '2R2', "U' 2L U", '2R2', "U' 2L' U", "U Lw", 'U2'], 'D2'] },
  ],
  parity: 'U2', // odd number of x-centre letters: one more U2
};

// ---- corners: Orozco unchanged (data/orozco-corners.js). Odd number of corner letters: the site's Ra-perm, then J Perm's
// 4x4 corner-parity algorithm, which here only puts back the two edges the Ra-perm swaps (UB and UL) on a 4x4.
export const CORNER_EDGE_FIX = "U2 R U R' U' 2R2 U2 2R2 Uw2 2R2 Uw2 U' R U' R' U2";

// Memo corners, wings, x-centres; execute x-centres, wings, corners (docs/4bld-research.md sections 5 and 6).
export const ORDER = { memo: ['corners', 'wings', 'xcentres'], execute: ['xcentres', 'wings', 'corners'] };
