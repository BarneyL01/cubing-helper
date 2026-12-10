// Blind drills › Letters on a scrambled cube (2026-12-10): pick a random sticker letter, scramble the cube, and say where that
// letter's sticker is now. The answer is the sticker's own letter (from its colours), not the spot it sits in. No DOM; checked by
// log/2026-12-10-scrambled-letters-check.mjs.
import { scrambledState, randomScramble, EDGE_STICKERS, CORNER_STICKERS, stickerKey } from './bld-memo.js';
import { faceOf } from './cube-sim.js';

const TABLE = { edges: EDGE_STICKERS, corners: CORNER_STICKERS };
// colour names for the drill's hold (white top, green front; COLOURS in blind-drills.html)
export const COLOUR_NAME = { U: 'white', D: 'yellow', F: 'green', B: 'blue', R: 'red', L: 'orange' };
const homeKey = (kind, l) => stickerKey(TABLE[kind][l].p, TABLE[kind][l].n);

// letters of one piece, the given letter first (e.g. E -> E A R)
export function pieceLetters(kind, letter) {
  const p = TABLE[kind][letter].p.join();
  return [letter, ...Object.keys(TABLE[kind]).filter((l) => l !== letter && TABLE[kind][l].p.join() === p).sort()];
}

// { kind, letter, scramble, key (where the sticker is now), spot (the letter of that spot), view, colours (the piece's
// colours, this sticker's first) }. The sticker is never left in its home spot.
export function scrambledLetter(kind, letter, rnd = Math.random) {
  for (let tries = 0; tries < 50; tries++) {
    const scramble = randomScramble(25, rnd);
    const state = scrambledState(scramble);
    const s = state.find((x) => x.home === homeKey(kind, letter));
    const key = stickerKey(s.p, s.n);
    const spot = Object.keys(TABLE[kind]).find((l) => homeKey(kind, l) === key);
    if (spot === letter) continue;
    const view = [1, 1, 1].map((d, i) => s.p[i] || d);
    const colours = pieceLetters(kind, letter).map((l) => COLOUR_NAME[faceOf(TABLE[kind][l].n)]);
    return { kind, letter, scramble, key, spot, view, colours };
  }
  throw new Error('no scramble found');
}
