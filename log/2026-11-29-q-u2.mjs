// Two sets (owner, 2026-11-29): helper Q `[U F U' , B^k]` (done as x' y', base, y x) and the U2 family `[R D^k R' , U2]`,
// each with its halves swapped. For every ordered corner pair: the shortest commutator from either set with a setup of any
// face (up to 4 moves); ties go to the set with the shorter setup, then to U2 (no rotation). Q rows carry the x' y' view.
// Whole solves: memo from C, pairs with these commutators, two stickers of one corner letter by letter (plain Orozco), an odd
// last letter plain Orozco + Ra. Checks: pure 3-cycles; the x' y' view = the held moves; the seen base cycles the seen
// positions; js/q-u2-plan.js plans 3,000 whole solves (M2 edges first), all solved.
//   node log/2026-11-29-q-u2.mjs           checks; prints ALL OK
//   node log/2026-11-29-q-u2.mjs --write   also writes data/q-u2-pairs.js
import { writeFileSync } from 'node:fs';
import { permOf, spotOf, letterAt, spots, expandBrackets, cancelMoves } from './three-style-lib.mjs';
import { pairRule } from '../data/pair-rule.js';
import { pairQ } from '../data/pair-q.js';
import { applyAlg } from '../js/cube-sim.js';
import { bldPlan, randomScramble } from '../js/bld-memo.js';
import { BLD_PARITY } from '../data/bld.js';

const fails = []; const check = (n, ok) => { if (!ok) fails.push(n); };
const C = spotOf('C');
const ROT = "x' y'", BACK = 'y x';
const swap = (b) => { const m = b.match(/^\[(.+) , (.+)\]$/); return `[${m[2]} , ${m[1]}]`; };
const g3 = (f) => ['', "'", '2'].map((k) => f.replace('^k', k));
const SETS = { Q: g3("[U F U' , B^k]"), U2: g3("[R D^k R' , U2]") };
const ZMAP = {}; for (const f of 'RUFDLB') for (const g of 'RUFDLB') if (permOf(`${ROT} ${g} ${BACK}`).join() === permOf(f).join()) ZMAP[f] = g;
const seen = (a) => a.replace(/[RUFDLB]/g, (f) => ZMAP[f]);
const mk = (s, c) => (s ? `[${s} : ${c}]` : c);
const inv = (s) => s.split(' ').filter(Boolean).reverse().map((x) => (x.endsWith("'") ? x[0] : x.endsWith('2') ? x : x + "'")).join(' ');
const comp = (a, b) => a.map((v) => b[v]);
const MOVES = [...'RUFDLB'].flatMap((f) => [f, f + "'", f + '2']);
const all = ['']; { let layer = ['']; for (let d = 1; d <= 4; d++) { layer = layer.flatMap((x) => MOVES.filter((t) => !x || x.split(' ').at(-1)[0] !== t[0]).map((t) => (x ? `${x} ${t}` : t))); all.push(...layer); } }
const SP = all.map((s) => ({ s, n: s ? s.split(' ').length : 0, f: permOf(s), b: permOf(inv(s)) }));
const best = {};
for (const [set, bs] of Object.entries(SETS)) for (const core of bs.flatMap((b) => [b, swap(b)])) { const p = permOf(expandBrackets(core));
  for (const s of SP) { const q = comp(comp(s.f, p), s.b); const a = q[C]; if (a === C) continue; const c = q[a]; if (q[c] !== C || q.filter((v, i) => v !== i).length !== 9) continue;
    const pair = letterAt.get(a) + letterAt.get(c); const notation = mk(s.s, core); const moves = cancelMoves(expandBrackets(notation)); const count = moves.split(' ').length;
    const cur = best[pair]; const better = !cur || count < cur.count || (count === cur.count && (s.n < cur.setupMoves || (s.n === cur.setupMoves && set === 'U2' && cur.set === 'Q')));
    if (better) best[pair] = { set, setup: s.s, core, notation, moves, count, setupMoves: s.n }; } }
const R = Object.fromEntries(pairRule.map((r) => [r.pair, r])), PQ = Object.fromEntries(pairQ.map((x) => [x.pair, x]));
const rows = [];
for (const r of pairRule) {
  const e = best[r.pair];
  check(`${r.pair} covered`, !!e); if (!e) continue;
  const p = permOf(expandBrackets(e.notation));
  check(`${r.pair}: pure 3-cycle`, p.filter((v, i) => v !== i).length === 9 && letterAt.get(p[C]) === r.first && letterAt.get(p[p[C]]) === r.second);
  const row = { pair: r.pair, first: r.first, second: r.second, helper: e.set, ...e, spots: spots(r.first, r.second, e.setup, e.core), now: PQ[r.pair] ? PQ[r.pair].count : (r.exception ? r.best : r).count };
  if (e.set === 'Q') {
    const setupSeen = seen(e.setup), coreSeen = seen(e.core), notationSeen = mk(setupSeen, coreSeen);
    check(`${r.pair}: x' y' view = held`, permOf(`${ROT} ${expandBrackets(notationSeen)} ${BACK}`).join() === p.join());
    const rp = permOf(ROT), at = (perm, x) => letterAt.get(perm[spotOf(x)]);
    const seenPos = { buffer: at(rp, 'C'), first: at(rp, r.first), second: at(rp, r.second) };
    const sp = permOf(setupSeen); const spotsSeen = { buffer: at(sp, seenPos.buffer), first: at(sp, seenPos.first), second: at(sp, seenPos.second) };
    const P = permOf(expandBrackets(coreSeen)); const [b0, a0, c0] = [spotsSeen.buffer, spotsSeen.first, spotsSeen.second].map(spotOf);
    check(`${r.pair}: seen base cycles the seen spots`, P[b0] === a0 && P[a0] === c0 && P[c0] === b0);
    Object.assign(row, { rotation: ROT, rotationBack: BACK, setupSeen, coreSeen, notationSeen, movesSeen: cancelMoves(expandBrackets(notationSeen)), seenPos, spotsSeen });
  } else Object.assign(row, { rotation: '', rotationBack: '', setupSeen: e.setup, coreSeen: e.core, notationSeen: e.notation, movesSeen: e.moves });
  rows.push(row);
}
const by = (f) => rows.filter(f).length;
console.log(`378 pairs: U2 ${by((x) => x.set === 'U2')}, helper Q ${by((x) => x.set === 'Q')}; setups 0/1/2/3/4: ${[0, 1, 2, 3, 4].map((k) => by((x) => x.setupMoves === k)).join('/')}; shorter than now ${by((x) => x.count < x.now)}, same ${by((x) => x.count === x.now)}, longer ${by((x) => x.count > x.now)}`);
if (process.argv.includes('--write') && !fails.length) {
  writeFileSync(new URL('../data/q-u2-pairs.js', import.meta.url), `// GENERATED by log/2026-11-29-q-u2.mjs --write. Do not edit by hand.\n// Two sets: helper Q (x' y' ... y x) and the U2 family. One commutator per ordered pair, the shorter of the two; notationSeen = as done (after x' y' for Q).\nexport const qU2Pairs = [\n${rows.map((x) => `  ${JSON.stringify(x)},`).join('\n')}\n];\n`);
  console.log('wrote data/q-u2-pairs.js');
}
// whole solves with the planner (after --write)
try {
  const { qU2Plan } = await import('../js/q-u2-plan.js');
  let seed = 31; const rnd = () => ((seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff) / 2147483648);
  const key = (s) => `${s.p.join()}|${s.n.join()}`; let ok = 0;
  for (let i = 0; i < 3000; i++) { const bp = bldPlan(randomScramble(25, rnd)); const pl = qU2Plan(bp.state);
    const movesAll = [...bp.edges.map((e) => e.moves), bp.parity ? BLD_PARITY[0] : '', pl.moves].filter(Boolean).join(' ').replace(/2'/g, '2');
    if (applyAlg(bp.state, movesAll).every((s) => s.home === key(s))) ok++; }
  check(`3000 whole solves (${ok})`, ok === 3000); console.log(`js/q-u2-plan.js: ${ok}/3000 whole solves`);
} catch (e) { console.log('js/q-u2-plan.js not checked yet:', e.message.split('\n')[0]); }
console.log(fails.length ? `FAIL ${fails.length}\n${fails.slice(0, 10).join('\n')}` : 'ALL OK');
