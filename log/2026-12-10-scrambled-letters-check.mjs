// Checks js/letter-scrambled.js: for 5,000 random items the sticker drawn at `key` on the scrambled cube is the asked
// letter's own sticker (its colours), `spot` names that position, and the sticker is never at home.
//   node log/2026-12-10-scrambled-letters-check.mjs    prints ALL OK
import { scrambledLetter, pieceLetters, COLOUR_NAME } from '../js/letter-scrambled.js';
import { scrambledState, EDGE_STICKERS, CORNER_STICKERS, stickerKey } from '../js/bld-memo.js';
import { faceOf } from '../js/cube-sim.js';
let seed = 1210; const rnd = () => ((seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff) / 2147483648);
const T = { edges: EDGE_STICKERS, corners: CORNER_STICKERS };
let bad = 0;
for (let i = 0; i < 5000; i++) {
  const kind = i % 2 ? 'edges' : 'corners', letters = Object.keys(T[kind]);
  const letter = letters[Math.floor(rnd() * letters.length)];
  const it = scrambledLetter(kind, letter, rnd);
  const st = scrambledState(it.scramble);
  const at = st.find((s) => stickerKey(s.p, s.n) === it.key);
  const home = T[kind][letter];
  if (at.home !== stickerKey(home.p, home.n)) bad++;
  if (at.colour !== faceOf(home.n)) bad++; // the drawn colour is the letter's face colour
  if (stickerKey(T[kind][it.spot].p, T[kind][it.spot].n) !== it.key || it.spot === letter) bad++;
  if (it.colours[0] !== COLOUR_NAME[faceOf(home.n)] || it.colours.length !== (kind === 'edges' ? 2 : 3)) bad++;
}
if (pieceLetters('corners', 'E').join('') !== 'EAR' || pieceLetters('corners', 'F').join('') !== 'FDI') bad++;
console.log(bad ? `FAIL ${bad}` : 'ALL OK');
