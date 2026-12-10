// Pair lookup's I / N / V option (2026-12-10, owner: "take anything where I N or V is a letter in the pair. Add to the Pair Lookup
// not replace"; L and B are fine). No 8-move commutator with the buffer contains I, N or V; 9-move ones do (a 12-move commutator
// [X Y2 X' , X2 Z^k X2] that cancels to 9). Each is also one turn + an 8-move base, e.g. R U2 R D R' U2 R D' R2 = [R : [U2 , R D R']].
// For every ordered pair with I, N or V: that letter as the helper, the shortest [setup : [turn : base]] with a setup of turns that
// leave the buffer and the helper's corner still (I: D B, N: L D, V: L B; up to 3), compared with the pair rule's commutator.
// Checks: every commutator is a pure corner 3-cycle buffer -> first -> second; 3,000 whole solves (M2 edges, corners pair by pair)
// using this option for every pair that has one.
//   node log/2026-12-10-pair-inv.mjs            checks; prints ALL OK
//   node log/2026-12-10-pair-inv.mjs --write    also writes data/pair-inv.js
import { writeFileSync } from 'node:fs';
import { permOf, spotOf, letterAt, spots, expandBrackets, cancelMoves } from './three-style-lib.mjs';
import { pairRule } from '../data/pair-rule.js';

const fails = []; const check = (n, ok) => { if (!ok) fails.push(n); };
const C = spotOf('C');
const PW = ['', "'", '2'], F = ['R', 'L', 'U', 'D', 'F', 'B'];
const MV = F.flatMap((f) => PW.map((p) => f + p));
const inv = (m) => (m.endsWith("'") ? m[0] : m.endsWith('2') ? m : m + "'");
const conj = MV.flatMap((x) => MV.filter((y) => y[0] !== x[0]).map((y) => `${x} ${y} ${inv(x)}`));
const cyc = (alg) => { const p = permOf(expandBrackets(alg)); const moved = p.filter((v, i) => v !== i).length; if (moved !== 9 || p[C] === C) return null;
  const a = p[C], b = p[a]; return p[b] === C && letterAt.get(a) && letterAt.get(b) ? letterAt.get(a) + letterAt.get(b) : null; };
const len = (s) => (s ? s.split(' ').length : 0);
// 8-move bases [X Y X' , Z] and [Z , X Y X'] that are pure corner 3-cycles (any buffer position: used after one turn)
const B8 = []; for (const a of conj) for (const z of MV) for (const core of [`[${a} , ${z}]`, `[${z} , ${a}]`]) {
  const p = permOf(expandBrackets(core)); const moved = p.map((v, i) => (v !== i ? i : -1)).filter((i) => i >= 0);
  if (moved.length === 9 && moved.every((i) => letterAt.has(i))) B8.push(core); }
// 9-move bases with the buffer: one turn + an 8-move base, the turn not cancelling into nothing; keep the shortest per pair
// a pair and its reverse use the same turn and base with the halves swapped
const swapInner = (core) => core.replace(/\[(\S+) : \[(.+) , (.+)\]\]$/, '[$1 : [$3 , $2]]');
const B9 = new Map();
for (const m of MV) for (const b of B8) { const core = `[${m} : ${b}]`; const k = cyc(core); if (!k || k[0] > k[1]) continue;
  const c = len(cancelMoves(expandBrackets(core))); if (c !== 9) continue;
  const cur = B9.get(k); if (!cur || core.length < cur.length || (core.length === cur.length && core < cur)) B9.set(k, core); }
for (const [k, core] of [...B9]) { const r = swapInner(core); check(`${k}: reverse base`, cyc(r) === k[1] + k[0]); B9.set(k[1] + k[0], r); }
const HELP = { I: ['D', 'B'], N: ['L', 'D'], V: ['L', 'B'] };
const CORN = { I: 'DFI', N: 'BNQ', V: 'VKP' };
const setupsFor = (fs) => { const turns = fs.flatMap((f) => PW.map((p) => f + p)); const out = ['']; let layer = [''];
  for (let d = 1; d <= 3; d++) { layer = layer.flatMap((x) => turns.filter((t) => !x || x.split(' ').at(-1)[0] !== t[0]).map((t) => (x ? `${x} ${t}` : t))); out.push(...layer); } return out; };
const mk = (s, c) => (s ? `[${s} : ${c}]` : c);
const rows = [];
const RULEP = Object.fromEntries(pairRule.map((r) => [r.pair, r]));
for (const r of pairRule) {
  if (r.first > r.second) continue;
  const hs = [...'INV'].filter((h) => r.pair.includes(h)); if (!hs.length) continue;
  let best = null;
  for (const h of hs) { const bases = [...B9].filter(([k]) => k.includes(h));
    for (const s of setupsFor(HELP[h])) { const S = permOf(s);
      if (S[C] !== C || [...CORN[h]].some((l) => S[spotOf(l)] !== spotOf(l))) continue;
      const k = letterAt.get(S[spotOf(r.first)]) + letterAt.get(S[spotOf(r.second)]);
      const b = bases.find(([kk]) => kk === k); if (!b) continue;
      const notation = mk(s, b[1]); const moves = cancelMoves(expandBrackets(notation)); const count = len(moves);
      if (!best || count < best.count || (count === best.count && len(s) < best.setupMoves)) best = { helper: h, setup: s, core: b[1], notation, moves, count, setupMoves: len(s) }; } }
  check(`${r.pair}: has an I/N/V commutator`, !!best); if (!best) continue;
  check(`${r.pair}: pure 3-cycle buffer -> ${r.first} -> ${r.second}`, cyc(best.notation) === r.pair);
  const shownCount = r.exception ? r.best && r.bestCount ? r.bestCount : r.count : r.count;
  rows.push({ pair: r.pair, first: r.first, second: r.second, ...best, notationSeen: best.notation, spots: spots(r.first, r.second, best.setup, best.core), shownCount, saves: shownCount - best.count });
  const rr = RULEP[r.second + r.first]; const core = swapInner(best.core); const notation = mk(best.setup, core); const moves = cancelMoves(expandBrackets(notation));
  check(`${rr.pair}: reverse is a pure 3-cycle`, cyc(notation) === rr.pair);
  rows.push({ pair: rr.pair, first: rr.first, second: rr.second, ...best, core, notation, moves, count: len(moves), notationSeen: notation, spots: spots(rr.first, rr.second, best.setup, core), shownCount: rr.count, saves: rr.count - len(moves) });
}
rows.sort((a, b) => (a.pair < b.pair ? -1 : 1));
// the turn, the 8-move commutator, and where the buffer and the two letters are after the setup and after the turn
for (const x of rows) { const m = x.core.match(/^\[(\S+) : (\[.+\])\]$/); check(`${x.pair}: core is [turn : base]`, !!m); if (!m) continue;
  x.turn = m[1]; x.base8 = m[2];
  const at = (alg, l) => letterAt.get(permOf(alg)[spotOf(l)]);
  const pos = (alg) => ({ buffer: at(alg, 'C'), first: at(alg, x.first), second: at(alg, x.second) });
  x.afterSetup = pos(x.setup || ''); x.afterTurn = pos(`${x.setup} ${x.turn}`.trim());
  const P = permOf(expandBrackets(x.base8)); const [b, f, s2] = [x.afterTurn.buffer, x.afterTurn.first, x.afterTurn.second].map(spotOf);
  check(`${x.pair}: ${x.base8} cycles ${x.afterTurn.buffer} -> ${x.afterTurn.first} -> ${x.afterTurn.second}`, P[b] === f && P[f] === s2 && P[s2] === b);
  check(`${x.pair}: setup keeps the buffer`, x.afterSetup.buffer === 'C');
  check(`${x.pair}: base is 8 moves`, len(expandBrackets(x.base8)) === 8); }
// exceptions: compare with their best
import { PAIR_RULE_STATS } from '../data/pair-rule.js';
for (const e of PAIR_RULE_STATS.exceptions) { const x = rows.find((y) => y.pair === e.pair); if (x) { x.shownCount = e.bestCount; x.saves = e.bestCount - x.count; } }
// whole solves: M2 edges, then corners pair by pair (memo from C), the I/N/V option wherever it exists, else the rule (exceptions: best);
// odd count: last letter plain Orozco + the R U F Ra (as in log/2026-11-18-pair-rule.mjs)
{ const { applyAlg, solvedCube } = await import('../js/cube-sim.js');
  const { bldPlan, randomScramble, cornerMemoFrom } = await import('../js/bld-memo.js');
  const { BLD_PARITY } = await import('../data/bld.js');
  const { orozcoCorners, OROZCO_TWIST, OROZCO_TWIST_REV, OROZCO_HELPER_RULES } = await import('../data/orozco-corners.js');
  const OZT = { twist: OROZCO_TWIST, 'twist-rev': OROZCO_TWIST_REV, skip: '' };
  const invMoves = (m) => m.split(' ').reverse().map((x) => (x.endsWith("'") ? x[0] : x.endsWith('2') ? x : x + "'")).join(' ');
  const { OROZCO_PARITY_RUF } = await import('../data/orozco-mnemonics.js');
  const key = (s) => `${s.p.join()}|${s.n.join()}`;
  const OZ = Object.fromEntries(orozcoCorners.map((r) => [r.letter, r])), OZH = Object.fromEntries(OROZCO_HELPER_RULES.map((r) => [r.letter, r]));
  const TBL = Object.fromEntries(pairRule.map((r) => [r.pair, r.exception ? r.best.moves : r.moves]));
  for (const x of rows) TBL[x.pair] = x.moves;
  let s0 = 91; const rnd = () => ((s0 = (Math.imul(s0, 1103515245) + 12345) & 0x7fffffff) / 2147483648);
  let ok = 0, used = 0; const N = 3000; const OPT = new Set(rows.map((x) => x.pair));
  for (let i = 0; i < N; i++) { const bp = bldPlan(randomScramble(25, rnd)); const t = cornerMemoFrom(bp.state, 'C').map((x) => x.letter); const steps = [];
    for (let j = 0; j < t.length; j += 2) { if (j === t.length - 1) { steps.push(OZH[t[j]] ? expandBrackets(OZT[OZH[t[j]].odd]) : OZ[t[j]].moves); break; }
      const oneOz = (l, first) => (OZH[l] ? (OZT[OZH[l][first ? 'odd' : 'even']] ? expandBrackets(OZT[OZH[l][first ? 'odd' : 'even']]) : '') : first ? OZ[l].moves : invMoves(OZ[l].moves));
      const pr = t[j] + t[j + 1]; if (OPT.has(pr)) used++; if (TBL[pr]) steps.push(TBL[pr]); else steps.push(oneOz(t[j], true), oneOz(t[j + 1], false)); }
    const all = [...bp.edges.map((e) => e.moves), bp.parity ? BLD_PARITY[0] : '', ...steps, t.length % 2 ? OROZCO_PARITY_RUF : ''].filter(Boolean).join(' ');
    if (applyAlg(bp.state, all).every((st) => st.home === key(st))) ok++; }
  check(`whole solves ${ok}/${N}`, ok === N); console.log(`whole solves with the I/N/V option: ${ok}/${N} solved, option used ${used} times`); }
const by = (f) => rows.filter(f).length;
console.log(`pairs with I, N or V: ${rows.length}; helper I/N/V: ${by((x) => x.helper === 'I')}/${by((x) => x.helper === 'N')}/${by((x) => x.helper === 'V')}; setups 0/1/2/3: ${[0, 1, 2, 3].map((n) => by((x) => x.setupMoves === n)).join('/')}; shorter ${by((x) => x.saves > 0)}, same ${by((x) => x.saves === 0)}, longer ${by((x) => x.saves < 0)}; moves ${rows.reduce((a, x) => a + x.shownCount, 0)} -> ${rows.reduce((a, x) => a + Math.min(x.count, x.shownCount), 0)} (taking the shorter)`);
const lv = (n) => rows.filter((x) => pairRule.find((r) => r.pair === x.pair).level === n);
console.log(`level 2 pairs with I/N/V: ${lv(2).length}, shorter ${lv(2).filter((x) => x.saves > 0).length}; exceptions: ${PAIR_RULE_STATS.exceptions.map((e) => { const x = rows.find((y) => y.pair === e.pair); return `${e.pair} ${e.bestCount}->${x.count}`; }).join(' ')}`);
console.log('bases used:', [...new Set(rows.map((x) => x.core))].length, [...new Set(rows.map((x) => x.core))].slice(0, 6).join(' '));
if (process.argv.includes('--write') && !fails.length) {
  writeFileSync(new URL('../data/pair-inv.js', import.meta.url), `// GENERATED by log/2026-12-10-pair-inv.mjs --write. Do not edit by hand.\n// Pair lookup's I / N / V option: every pair with I, N or V, done with that letter as the helper (9-move bases).\nexport const pairINV = [\n${rows.map((x) => `  ${JSON.stringify(x)},`).join('\n')}\n];\n`);
  console.log('wrote data/pair-inv.js'); }
console.log(fails.length ? `FAIL ${fails.length}\n${fails.slice(0, 10).join('\n')}` : 'ALL OK');
