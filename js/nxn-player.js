// 4x4 move players for the 4x4 pages: the step runner (js/move-runner.js: a cube you can drag round, Back / Next / Play,
// each move turning on screen) driven by the 4x4 simulator (js/cube-nxn.js).
// <div class="nxn-player" data-name="Pairing move" data-alg="{PAIR}" data-before="inv({PAIR})"
//      data-start="..." data-done="..."></div>
//   data-alg: the moves played; data-before: moves done to a solved cube first (the case), default none;
//   {NAME} = that constant from data/four-by-four.js, inv(...) = the moves backwards.
//   Several parts: separate data-alg and data-name with | (e.g. data-name="Flip move|Pairing move").
//   data-only: colour only some pieces (the rest grey), by where they belong on the solved cube; comma-separated names
//   from ONLY below (e.g. data-only="centres").
import { solvedCube, applyAlg, invertAlg, parseMove } from './cube-nxn.js?v=1';
import { createMoveRunner } from './move-runner.js?v=4';
import * as D from '../data/four-by-four.js?v=5';

// white top, green front (as the pictures on the page)
const PALETTE = { U: '#ffffff', D: '#ffd500', F: '#009b48', B: '#0046ad', R: '#b71234', L: '#ff5800', X: '#6b7280', M: '#e11d74' };
// data-palette="white-bottom" (Yau page): the same cube turned z2 in colour only: white bottom, yellow top, green front, orange right
const PALETTES = { 'white-bottom': { ...PALETTE, U: PALETTE.D, D: PALETTE.U, R: PALETTE.L, L: PALETTE.R } };
// piece groups by home position (doubled coordinates: -3, -1, 1, 3)
export const ONLY = {
  centres: (p) => p.filter((v) => Math.abs(v) === 3).length === 1,
  'block-left': (p) => p[0] === -3 && p[1] <= 1, // the 1x3x4 block: left layer, bottom three rows
  'block-bottom-back': (p) => p[1] === -3 && p[2] <= 1, // the same block as held while pairing (bottom layer, back three rows)
  'column-FR': (p) => p[0] === 3 && p[2] === 3 && p[1] <= 1, // the front-right edge pair and the corner below it
  'column-FL': (p) => p[0] === -3 && p[2] === 3 && p[1] <= 1,
  'edge-FR': (p) => p[0] === 3 && p[2] === 3 && Math.abs(p[1]) === 1, // the two halves of the green–red edge only
  'edge-FL': (p) => p[0] === -3 && p[2] === 3 && Math.abs(p[1]) === 1,
  'edge-DF': (p) => p[1] === -3 && p[2] === 3 && Math.abs(p[0]) === 1,
  'edge-UF': (p) => p[1] === 3 && p[2] === 3 && Math.abs(p[0]) === 1,
  'edge-UB': (p) => p[1] === 3 && p[2] === -3 && Math.abs(p[0]) === 1,
  'edge-UR': (p) => p[0] === 3 && p[1] === 3 && Math.abs(p[2]) === 1,
  cross: (p) => p[1] === -3 && p.filter((v) => Math.abs(v) === 3).length === 2, // the four bottom edges
  wings: (p) => p.filter((v) => Math.abs(v) === 3).length === 2, // 4x4 blind page: every wing
  corners: (p) => p.filter((v) => Math.abs(v) === 3).length === 3,
};
const homeP = (s) => s.home.split('|')[0].split(',').map(Number);
// also "at:x_y_z/x_y_z": only the pieces whose home is at those (doubled) positions (4x4 blind page, 2026-12-25)
const atTest = (n) => { const set = new Set(n.slice(3).split('/').map((q) => q.split('_').join(','))); return (p) => set.has(p.join()); };
export const greyExcept = (names) => {
  const tests = names.split(',').map((n) => (n.trim().startsWith('at:') ? atTest(n.trim()) : ONLY[n.trim()])).filter(Boolean);
  return (st) => st.map((s) => (tests.some((t) => t(homeP(s))) ? s : { ...s, colour: 'X' }));
};
export const resolveAlg = (s) => String(s || '').replace(/\{(\w+)\}/g, (_, k) => D[k]).replace(/inv\(([^)]*)\)/g, (_, a) => invertAlg(a)).trim();

// the simulator uses doubled coordinates (-3, -1, 1, 3); the 3D cube uses cubie units (-1.5 … 1.5)
const toUnits = (st) => st.map((s) => ({ ...s, p: s.p.map((v) => v / 2) }));
export function turnOf(move) {
  try {
    const { axis, layers, turns } = parseMove(move, 4);
    return { axis, layers: layers && layers.map((v) => v / 2), angle: (turns === 3 ? -1 : turns) * (Math.PI / 2) };
  } catch { return null; }
}

export function mountPlayers(root = document) {
  for (const host of root.querySelectorAll('.nxn-player')) {
    const algs = (host.dataset.alg || '').split('|');
    const names = (host.dataset.name || 'Moves').split('|');
    const runner = createMoveRunner(host, {
      palette: PALETTES[host.dataset.palette] || PALETTE,
      label: '4x4 cube after the moves so far; drag to turn it',
      applyAlg: (st, a) => applyAlg(st, a, 4),
      invertAlg,
      size: 4,
      turnOf,
    });
    runner.set({
      parts: algs.map((a, i) => ({ name: (names[i] || names[0]).trim(), moves: resolveAlg(a) })),
      start: applyAlg(solvedCube(4), resolveAlg(host.dataset.before)),
      // data-pink="at:x_y_z": those pieces drawn pink (4x4 blind page: the piece in the buffer, 2026-12-25)
      shown: (st0) => { let st = host.dataset.only ? greyExcept(host.dataset.only)(st0) : st0;
        if (host.dataset.pink) { const t = atTest(host.dataset.pink); st = st.map((x) => (t(homeP(x)) ? { ...x, colour: 'M' } : x)); }
        return toUnits(st); },
      startText: host.dataset.start || '',
      doneText: host.dataset.done || '',
    });
  }
}
