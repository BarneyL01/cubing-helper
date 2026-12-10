// 4x4 algorithms used on 4x4/index.html (Reduction, Yau) and 4x4/meyer.html. Every effect written here is checked on the
// simulated cube (js/cube-nxn.js) by log/2026-12-10-4x4-check.mjs. Holding: white on top, green in front unless a step says so.
export const NOTATION = [
  { move: 'R', text: 'the outer right layer (as on a 3x3)' },
  { move: 'Rw', text: 'the two right layers together ("wide")' },
  { move: '2R', text: 'only the inner layer next to R (an "inner slice")' },
  { move: 'x', text: 'the whole cube, the way R turns' },
];

// centres: the moves only touch the top (U) and front (F) centres, so the bottom centre (and, after z, the left and right
// centres) stay as they are. `effect`: the centre pieces that move (as seen holding the cube), checked.
export const CENTRE_MOVES = [
  { alg: "Rw U Rw'", name: 'One piece', effect: "the front centre's top-right piece and the top centre's front-left piece swap" },
  { alg: "Rw U2 Rw'", name: 'Two pieces', effect: "the front centre's right column (2 pieces) and the top centre's left column swap" },
  { alg: "Rw U2 Rw' U2 Rw U2 Rw'", name: 'Last two centres', effect: "the right columns of the top and front centres swap" },
];

// edges
export const PAIR = "Uw' R U R' F R' F' R Uw"; // pairs the two halves in the top halves of the front-left and front-right slots
export const FLIP = "R U R' F R' F' R"; // swaps the two halves in the front-right slot (and moves top-layer pairs round)

// 3x3 stage parities
export const OLL_PARITY = "Rw U2 x Rw U2 Rw U2 Rw' U2 Lw U2 Rw' U2 Rw U2 Rw' U2 Rw'";
export const PLL_PARITY = "2R2 U2 2R2 Uw2 2R2 Uw2";
export const PLL_PARITY_AFTER = 'U2'; // the algorithm also turns the top layer a half turn

// Meyer (Roux) method, 4x4/meyer.html. From the Speedsolving wiki's Meyer page and Kian Mansour's Meyer tutorial video
// (transcript pasted by the owner); the effects below are checked in log/2026-12-10-4x4-check.mjs.
// "Left block" = the 1x3x4 block: the left layer's bottom three rows. "Bottom-back block" = the same block as the video holds
// it while pairing edges: the bottom layer's back three rows (turn the cube with x y to get the block back on the left).
export const MEYER_LEFT_SAFE = ["U", "R", "Rw", "3Rw", "2R", "2L"]; // each turn (also ' and 2) leaves the left block alone
export const MEYER_LEFT_BREAKS = ["Uw", "2U", "3Uw", "D", "F", "B", "L", "Lw", "x", "y", "z"]; // each one moves it
export const MEYER_BOTTOM_SAFE = ["U", "2U", "3U", "Uw", "3Uw", "F"]; // single turns that leave the bottom-back block alone
export const MEYER_BOTTOM_BREAKS = ["R", "L", "B", "D", "Rw", "2R", "2F"]; // single turns that move it (R and L only inside a sandwich)
export const MEYER_INSERT_R = "R U' R'"; // video: "insert" with R U' R'
export const MEYER_INSERT_F = "F' U' F"; // video: "F' U' F"
export const MEYER_INSERT_FR = "F R U' R' F'"; // the transcript reads "F EU prime F prime": this is a reading, not a quote
export const MEYER_TO_ROUX = "x y"; // from the bottom-back block to the left block ("rotate down, x and then y")

// inner-slice OLL parity: flips the front top edge pair and changes NOTHING else (no corners, centres or other edges), so it
// is safe in Roux's last six edges (both blocks and CMLL kept) and an alternative on the Reduction page
export const OLL_PARITY_PURE = "2R2 B2 U2 2L U2 2R' U2 2R U2 F2 2R F2 2L' B2 2R2";
// three edge halves and nothing else (no centres, corners or left block): front-top right half -> back-top right half ->
// front-right lower half -> front-top right half. Checked; not (yet) a full pairing method on its own.
export const WING_CYCLE = "2R U R U' 2R' U R' U'";

// Meyer edge pairing, OUR method (not the video's 3-2-3): one edge at a time, the block on the bottom at the back (as the video
// holds it). The anchor is the half in the top of the front-left slot; its partner (the other half with the same two colours)
// is brought into the front-right slot with one insert, then PAIR (partner in the top half there) or FLIP then PAIR (bottom half).
// Every row, the start rule and the whole method (2,000 random cubes) are checked by log/2026-12-10-meyer-pairing.mjs.
// `pairHalf`: the half of that spot that ends in the top of the front-right slot (so PAIR alone finishes); the other half needs FLIP first.
export const MEYER_PAIRING = [
  { where: 'Front-right slot', insert: '', pairHalf: 'top half' },
  { where: 'Top, front edge', insert: "R U' R'", pairHalf: 'right half' },
  { where: 'Top, back edge', insert: "R U R'", pairHalf: 'left half (seen from the front)' },
  { where: 'Top, right edge', insert: "F' U F", pairHalf: 'front half' },
  { where: 'Top, left edge', insert: "F' U' F", pairHalf: 'back half' },
  { where: 'Bottom, front edge', insert: "F2 U F2 F' U' F", pairHalf: 'right half' },
  { where: 'Back-left slot', insert: "3Uw2 R U R' 3Uw2 R U R'", pairHalf: 'top half' },
  { where: 'Back-right slot', insert: "3Uw R U R' 3Uw' F' U F", pairHalf: 'bottom half' },
];
// front-left slot already paired: drop an unpaired top edge into it (top right: F U F', top left: F U' F', top back: F U2 F';
// top front: U first). No unpaired top edge: lift one first with the first part of the bottom-front or back-slot row, or R U R'.
export const MEYER_ANCHOR = { right: "F U F'", left: "F U' F'", back: "F U2 F'" };
// Yau method (docs/yau-method-research.md). Every effect below is checked in log/2026-12-10-yau-check.mjs.
// Cross held on the left (tactilecuber.com's hold): white centre left, yellow right, three cross edges FL BL DL, the open slot UL.
export const YAU_LEFT_SAFE = ["U", "R", "Rw", "3Rw", "2R", "2L"]; // each turn (also ' and 2) keeps the L and R centres and the three cross edges
export const YAU_LEFT_BREAKS = ["L", "Lw", "D", "Dw", "F", "B", "Uw", "2U", "Fw", "Bw", "x", "y", "z"]; // each one moves one of them
// 3-2-3 pairing with the cross on the bottom, from speedcubing.org's 4x4 Yau tutorial: both keep the four bottom edges and every centre.
export const YAU_323_THREE = "Uw' U' R U R' y' R U' R' y' U' R U R' Uw"; // three edges at once; leaves the cube turned y2 (two y' turns)
export const YAU_323_THREE_AFTER = "y2"; // undo that turn to compare with the starting cube
export const YAU_323_TWO = "Uw' R U' R' Uw"; // two edges: slice, insert one partner, slice back
