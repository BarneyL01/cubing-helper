// 4x4 move players for the 4x4 pages: the step runner (js/move-runner.js: a cube you can drag round, Back / Next / Play,
// each move turning on screen) driven by the 4x4 simulator (js/cube-nxn.js).
// <div class="nxn-player" data-name="Pairing move" data-alg="{PAIR}" data-before="inv({PAIR})"
//      data-start="..." data-done="..."></div>
//   data-alg: the moves played; data-before: moves done to a solved cube first (the case), default none;
//   {NAME} = that constant from data/four-by-four.js, inv(...) = the moves backwards.
//   Several parts: separate data-alg and data-name with | (e.g. data-name="Flip move|Pairing move").
import { solvedCube, applyAlg, invertAlg, parseMove } from './cube-nxn.js?v=1';
import { createMoveRunner } from './move-runner.js?v=4';
import * as D from '../data/four-by-four.js?v=2';

// white top, green front (as the pictures on the page)
const PALETTE = { U: '#ffffff', D: '#ffd500', F: '#009b48', B: '#0046ad', R: '#b71234', L: '#ff5800' };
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
      palette: PALETTE,
      label: '4x4 cube after the moves so far; drag to turn it',
      applyAlg: (st, a) => applyAlg(st, a, 4),
      invertAlg,
      size: 4,
      turnOf,
    });
    runner.set({
      parts: algs.map((a, i) => ({ name: (names[i] || names[0]).trim(), moves: resolveAlg(a) })),
      start: applyAlg(solvedCube(4), resolveAlg(host.dataset.before)),
      shown: toUnits,
      startText: host.dataset.start || '',
      doneText: host.dataset.done || '',
    });
  }
}
