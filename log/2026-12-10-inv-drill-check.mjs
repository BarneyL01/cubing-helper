// Checks the Helpers I, N, V page data as the drill shows it (js/orozco-inv.js invSteps, invPool, pickInv) for all 102 pairs:
// the setup puts the letters where step 2 says, the turn where step 3 says, the 8-move commutator cycles those positions,
// and [setup : [turn : base]] cancels to the moves in step 5 and is a pure 3-cycle buffer -> first -> second.
//   node log/2026-12-10-inv-drill-check.mjs     prints ALL OK
import { permOf, spotOf, letterAt, expandBrackets, cancelMoves } from './three-style-lib.mjs';
import { INV, invSteps, invPool, pickInv, STEP_COUNT, rowOf } from '../js/orozco-inv.js';
const fails = []; const ok = (n, c) => { if (!c) fails.push(n); };
const C = spotOf('C');
const at = (alg, l) => letterAt.get(permOf(alg)[spotOf(l)]);
for (const x of INV) {
  const s = invSteps(x); ok(`${x.pair}: ${STEP_COUNT} steps`, s.length === STEP_COUNT);
  ok(`${x.pair}: helper is in the pair`, x.pair.includes(x.helper) && s[0].text.includes(`<strong>${x.helper}</strong>`));
  for (const [l, k] of [[x.first, 'first'], [x.second, 'second']]) {
    ok(`${x.pair}: setup puts ${l} at ${x.afterSetup[k]}`, at(x.setup || '', l) === x.afterSetup[k]);
    ok(`${x.pair}: turn puts ${l} at ${x.afterTurn[k]}`, at(`${x.setup} ${x.turn}`.trim(), l) === x.afterTurn[k]);
    ok(`${x.pair}: step text names ${x.afterTurn[k]}`, s[2].text.includes(`${l} ${x.afterSetup[k] === x.afterTurn[k] ? 'stays in' : 'into'} the ${x.afterTurn[k]} position`)); }
  ok(`${x.pair}: setup keeps buffer and helper corner`, at(x.setup || '', 'C') === 'C');
  const P = permOf(expandBrackets(x.base8)); const [b, f, g] = [x.afterTurn.buffer, x.afterTurn.first, x.afterTurn.second].map(spotOf);
  ok(`${x.pair}: base cycles`, P[b] === f && P[f] === g && P[g] === b);
  const full = `${x.setup} ${x.turn} ${expandBrackets(x.base8)} ${x.turn ? invAlg(x.turn) : ''} ${x.setup ? invAlg(x.setup) : ''}`.replace(/\s+/g, ' ').trim();
  ok(`${x.pair}: moves`, cancelMoves(full) === x.moves && s[4].text.includes(x.moves));
  const p = permOf(x.moves); ok(`${x.pair}: pure 3-cycle`, p.filter((v, i) => v !== i).length === 9 && letterAt.get(p[C]) === x.first && letterAt.get(p[p[C]]) === x.second);
}
function invAlg(a) { return a.split(' ').reverse().map((m) => (m.endsWith("'") ? m[0] : m.endsWith('2') ? m : m + "'")).join(' '); }
ok('102 pairs', INV.length === 102);
const all = invPool({ helpers: ['I', 'N', 'V'], setups: [0, 1], exceptionsOnly: false }); ok('pool all', all.length === 102);
ok('pool exceptions', invPool({ helpers: ['I', 'N', 'V'], setups: [0, 1], exceptionsOnly: true }).length === 8);
ok('pool by helper', ['I', 'N', 'V'].reduce((a, h) => a + invPool({ helpers: [h], setups: [0, 1], exceptionsOnly: false }).length, 0) === 102);
let seed = 3; const rnd = () => ((seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff) / 2147483648);
let prev = null; for (let i = 0; i < 500; i++) { const p = pickInv(all, prev, rnd); ok('never the same twice', p.pair !== prev); prev = p.pair; }
ok('rowOf', rowOf('BI')?.pair === 'BI' && rowOf('BC') === null);
console.log(`${INV.length} pairs checked`); console.log(fails.length ? `FAIL ${fails.length}\n${[...new Set(fails)].slice(0, 10).join('\n')}` : 'ALL OK');
process.exit(fails.length ? 1 : 0);
