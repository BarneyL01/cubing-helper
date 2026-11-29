// Checks js/u2-drill.js: for every setup-length filter and 1-3 pairs, 100 scrambles each: the corner memo from C is exactly
// the drawn U2 pairs, every pair is of the chosen setup lengths, edges are solved, and the U2 commutators solve the corners.
//   node log/2026-11-29-u2-drill-check.mjs    prints ALL OK
import { u2Scramble } from '../js/u2-drill.js';
import { cornerMemoFrom, scrambledState } from '../js/bld-memo.js';
import { applyAlg } from '../js/cube-sim.js';
let seed = 29; const rnd = () => ((seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff) / 2147483648);
const key = (s) => `${s.p.join()}|${s.n.join()}`;
const fails = []; let made = 0, none = 0;
for (const setups of [[1], [2], [3], [1, 2], [1, 2, 3]]) for (const n of [1, 2, 3]) for (let i = 0; i < 100; i++) {
  const r = u2Scramble(setups, n, rnd);
  if (!r) { none++; continue; }
  made++;
  const st = scrambledState(r.scramble);
  const memo = cornerMemoFrom(st, 'C').map((t) => t.letter).join('');
  if (memo !== r.pairs.map((e) => e.pair).join('')) fails.push(`memo ${r.scramble}`);
  if (!r.pairs.every((e) => setups.includes(Math.min(3, e.setupMoves)))) fails.push(`setups ${r.scramble}`);
  if (!applyAlg(st, r.pairs.map((e) => e.moves).join(' ')).every((s) => s.home === key(s))) fails.push(`solve ${r.scramble}`);
}
console.log(`made ${made}, none found ${none}`);
console.log(fails.length ? `FAIL ${fails.length}\n${fails.slice(0, 5).join('\n')}` : 'ALL OK');
