// Checks the 4x4 blind drills (js/four-bld.js smallSolve, randomScramble4, plan4): for 2,000 small solves of each kind with 2-12
// letters: exactly n letters in our memo, only that kind of piece out of place (by colour; wings also by piece), and the memo's
// moves (+ parity) solve it. 500 whole-memo scrambles: plan4's moves solve them.
//   node log/2026-12-25-4bld-drills-check.mjs     prints ALL OK
import { applyAlg, faceOf } from '../js/cube-nxn.js';
import { smallSolve, randomScramble4, plan4, scrambled, solvedByColour, cancel } from '../js/four-bld.js';
let seed = 3; const rnd = () => ((seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff) / 2147483648);
const fails = []; const ok = (n, c) => { if (!c && fails.length < 30) fails.push(n); else if (!c) fails.push(''); };
const kindOf = (p) => { const o = p.filter((v) => Math.abs(v) === 3).length; return o === 3 ? 'corner' : o === 2 ? 'wing' : 'xcentre'; };
ok('cancel', cancel("R U2 U2 R 2R2 2R2 F F' Uw Uw") === 'R2 Uw2');
const stats = { wings: 0, xcentres: 0, nulls: 0, len: 0 };
for (const type of ['wings', 'xcentres']) for (let i = 0; i < 2000; i++) {
  const n = 2 + (i % 11); const r = smallSolve({ type, n, rnd });
  if (!r) { stats.nulls++; ok(`${type} ${n}: made`, false); continue; }
  const st = scrambled(r.scramble);
  ok(`${type} ${n}: memo length`, r.letters.length === n);
  const other = type === 'wings' ? 'xcentre' : 'wing';
  ok(`${type} ${r.scramble}: only that kind out of place`, st.every((s) => kindOf(s.p) === (type === 'wings' ? 'wing' : 'xcentre') || s.colour === faceOf(s.n)) && st.filter((s) => kindOf(s.p) === 'corner').every((s) => s.home === `${s.p.join()}|${s.n.join()}`));
  const p = plan4(r.scramble);
  ok(`${type} ${r.scramble}: plan memo = drill memo`, (type === 'wings' ? p.wings : p.xc).map((t) => t.letter).join('') === r.letters.join('') && (type === 'wings' ? p.xc : p.wings).length === 0 && p.corners.length === 0);
  ok(`${type} ${r.scramble}: solves`, solvedByColour(applyAlg(st, p.solution)));
  stats[type]++; stats.len += r.scramble.split(' ').length; void other;
}
let whole = 0; for (let i = 0; i < 500; i++) { const s = randomScramble4(40, rnd); const p = plan4(s); if (solvedByColour(applyAlg(p.state, p.solution))) whole++; else ok(`whole ${s}`, false); }
console.log(`small solves: wings ${stats.wings}, x-centres ${stats.xcentres}, not made ${stats.nulls}; mean scramble ${(stats.len / 4000).toFixed(1)} moves; whole memos ${whole}/500`);
console.log(fails.length ? `FAIL (${fails.length})\n${fails.filter(Boolean).slice(0, 10).join('\n')}` : 'ALL OK');
