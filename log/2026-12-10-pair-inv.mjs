// Helpers I, N, V (2026-12-10, owner: "3 base sets and two specific algs", replacing the 12-base version). Only the 40 hard pairs:
// level 2 or exception in data/pair-rule.js, with I, N or V. Each helper has one Orozco-style set [T : [T Y^k T' , Z2]]
// (do the base's first move once, then the base; k = 1, ', 2 picks one of three positions), setups of the two faces that move
// neither the buffer nor the helper's corner (I: D B, N: L D, V: L B; up to 3). Two extras for the pairs no set does well:
// IU / UI [R : [R D2 R' , U2]] and VW / WV [U : [U B2 U' , F2]].
// Checks: every commutator is a pure corner 3-cycle buffer -> first -> second; a pair and its reverse share the setup; the 8-move
// base cycles the positions after the turn; every pair is shorter than the rule; 3,000 whole solves (M2 edges, then corners pair by
// pair, this option for the 40 pairs, the rule for the rest).
//   node log/2026-12-10-pair-inv.mjs            checks; prints ALL OK
//   node log/2026-12-10-pair-inv.mjs --write    also writes data/pair-inv.js
import { writeFileSync } from 'node:fs';
import { permOf, spotOf, letterAt, spots, expandBrackets, cancelMoves } from './three-style-lib.mjs';
import { pairRule, PAIR_RULE_STATS } from '../data/pair-rule.js';

const fails = []; const check = (n, ok) => { if (!ok) fails.push(n); };
const C = spotOf('C'); const PW = ['', "'", '2'];
const inv = (m) => (m.endsWith("'") ? m[0] : m.endsWith('2') ? m : m + "'");
const len = (s) => (s ? s.split(' ').length : 0);
const CORN = { A: 'AER', B: 'BNQ', C: 'CJM', D: 'DFI', U: 'UGL', V: 'VKP', W: 'WOT', X: 'XHS' };
const cOf = (l) => Object.keys(CORN).find((k) => CORN[k].includes(l));
const cyc = (alg) => { const p = permOf(expandBrackets(alg)); if (p.filter((v, i) => v !== i).length !== 9 || p[C] === C) return null;
  const a = p[C], b = p[a]; return p[b] === C && letterAt.has(a) && letterAt.has(b) ? letterAt.get(a) + letterAt.get(b) : null; };
const mk = (s, c) => (s ? `[${s} : ${c}]` : c);
const swapInner = (core) => core.replace(/\[(\S+) : \[(.+) , (.+)\]\]$/, '[$1 : [$3 , $2]]');
// the three sets: [T : [T Y^k T' , Z]]
const SETS = [
  { helper: 'I', turn: "R'", ins: ['R\'', 'B'], z: 'F2', faces: ['D', 'B'] },
  { helper: 'N', turn: "F'", ins: ["F'", 'D'], z: 'U2', faces: ['L', 'D'] },
  { helper: 'V', turn: "U'", ins: ["U'", 'L'], z: 'R2', faces: ['L', 'B'], ks: [''] }, // S base only since 2026-12-11 (owner)
];
const EXTRAS = [{ pairs: ['IU', 'UI'], helper: 'I', core: "[R : [R D2 R' , U2]]" }, { pairs: ['VW', 'WV'], helper: 'V', core: "[U : [U B2 U' , F2]]" }];
const baseOf = (s, k) => `[${s.ins[0]} ${s.ins[1]}${k} ${inv(s.ins[0])} , ${s.z}]`;
for (const s of SETS) {
  s.formula = s.ks ? `[${s.turn} : [${s.ins[0]} ${s.ins[1]} ${inv(s.ins[0])} , ${s.z}]]` : `[${s.turn} : [${s.ins[0]} ${s.ins[1]}^k ${inv(s.ins[0])} , ${s.z}]]`;
  s.bases = (s.ks || PW).map((k) => { const core = `[${s.turn} : ${baseOf(s, k)}]`; const key = cyc(core);
    check(`${s.helper} ${core} is a 3-cycle with ${s.helper}`, !!key && key[0] === s.helper);
    const at = (alg, l) => letterAt.get(permOf(alg)[spotOf(l)]);
    const moves = cancelMoves(expandBrackets(core));
    return { k: k || '1', core, pair: key, position: key?.[1], first: key?.[0], second: key?.[1], setup: '', turn: s.turn, base8: baseOf(s, k), moves, count: len(moves),
      afterSetup: { buffer: 'C', first: key?.[0], second: key?.[1] }, afterTurn: key && { buffer: at(s.turn, 'C'), first: at(s.turn, key[0]), second: at(s.turn, key[1]) } }; });
  s.positions = s.bases.map((b) => b.position);
  s.corner = CORN[cOf(s.helper)];
}
const setupsFor = (fs) => { const t = fs.flatMap((f) => PW.map((p) => f + p)); const out = ['']; let layer = [''];
  for (let d = 1; d <= 3; d++) { layer = layer.flatMap((x) => t.filter((y) => !x || x.split(' ').at(-1)[0] !== y[0]).map((y) => (x ? `${x} ${y}` : y))); out.push(...layer); } return out; };
const RULE = Object.fromEntries(pairRule.map((r) => [r.pair, r]));
const EXC = Object.fromEntries(PAIR_RULE_STATS.exceptions.map((e) => [e.pair, e.bestCount]));
const ruleCount = (p) => EXC[p] ?? RULE[p].count;
const HARD = pairRule.filter((r) => /[INV]/.test(r.pair) && (r.level === 2 || r.exception)).map((r) => r.pair);
check('40 hard pairs', HARD.length === 40);
function bestFor(pair) { let b = null;
  for (const s of SETS.filter((x) => pair.includes(x.helper))) for (const st of setupsFor(s.faces)) { const S = permOf(st);
    if (S[C] !== C || [...s.corner].some((l) => S[spotOf(l)] !== spotOf(l))) continue;
    for (const base of s.bases) for (const core of [base.core, swapInner(base.core)]) { const n = mk(st, core); if (cyc(n) !== pair) continue;
      const moves = cancelMoves(expandBrackets(n)); const c = len(moves);
      if (!b || c < b.count || (c === b.count && len(st) < b.setupMoves)) b = { helper: s.helper, setup: st, core, notation: n, moves, count: c, setupMoves: len(st), k: base.k }; } }
  return b; }
const rows = [];
const add = (pair, b, extra) => { const r = RULE[pair]; const m = b.core.match(/^\[(\S+) : (\[.+\])\]$/);
  const at = (alg, l) => letterAt.get(permOf(alg)[spotOf(l)]);
  const pos = (alg) => ({ buffer: at(alg, 'C'), first: at(alg, r.first), second: at(alg, r.second) });
  const x = { pair, first: r.first, second: r.second, ...b, notationSeen: b.notation, turn: m[1], base8: m[2], extra: !!extra,
    afterSetup: pos(b.setup || ''), afterTurn: pos(`${b.setup} ${m[1]}`.trim()), spots: spots(r.first, r.second, b.setup, b.core),
    level: r.level, exception: !!r.exception, shownCount: ruleCount(pair) };
  x.saves = x.shownCount - x.count;
  const P = permOf(expandBrackets(x.base8)); const [p0, p1, p2] = [x.afterTurn.buffer, x.afterTurn.first, x.afterTurn.second].map(spotOf);
  check(`${pair}: base cycles after the turn`, P[p0] === p1 && P[p1] === p2 && P[p2] === p0);
  check(`${pair}: pure 3-cycle`, cyc(x.notation) === pair);
  check(`${pair}: shorter than the rule (${x.count} vs ${x.shownCount})`, x.count < x.shownCount);
  rows.push(x); };
for (const e of EXTRAS) for (const [i, p] of e.pairs.entries()) { const core = i ? swapInner(e.core) : e.core;
  add(p, { helper: e.helper, setup: '', core, notation: core, moves: cancelMoves(expandBrackets(core)), count: len(cancelMoves(expandBrackets(core))), setupMoves: 0, k: '' }, true); }
const extraPairs = EXTRAS.flatMap((e) => e.pairs);
for (const p of HARD) { if (extraPairs.includes(p) || p[0] > p[1] && HARD.includes(p[1] + p[0])) continue;
  const b = bestFor(p); check(`${p}: found`, !!b); if (!b) continue; add(p, b);
  const rp = p[1] + p[0]; if (HARD.includes(rp)) { const core = swapInner(b.core); const n = mk(b.setup, core); const moves = cancelMoves(expandBrackets(n));
    add(rp, { ...b, core, notation: n, moves, count: len(moves) }); } }
for (const p of HARD) check(`${p}: has a row`, rows.some((x) => x.pair === p));
rows.sort((a, b) => a.pair.localeCompare(b.pair));
// Fallback (2026-12-11, owner: "if I just use one of the existing Orozco sets, which is the best?", rechecked the same day with only
// the helpers the owner uses: B, D, F, K, Q; P is not one of them): the pair letter by letter, 1st letter forwards and 2nd backwards:
// V in the pair -> plain Orozco (helper B); P in the pair -> helper D; otherwise helper K (y' first, every letter as seen, y after).
// Every result is checked as a 3-cycle (held moves).
{ const OB = await import('../data/orozco-corners.js'), OD = await import('../data/orozco-d.js'), OK = await import('../data/orozco-k.js');
  const invM = (a) => a.split(' ').reverse().map(inv).join(' ');
  const SET = { B: { rows: Object.fromEntries(OB.orozcoCorners.map((r) => [r.letter, { f: r.moves, b: invM(r.moves) }])), rules: OB.OROZCO_HELPER_RULES, tw: OB.OROZCO_TWIST, twr: OB.OROZCO_TWIST_REV },
    D: { rows: Object.fromEntries(OD.orozcoD.map((r) => [r.letter, { f: r.fMoves, b: r.bMoves }])), rules: OD.OROZCO_D_HELPER_RULES, tw: OD.OROZCO_D_TWIST, twr: OD.OROZCO_D_TWIST_REV },
    K: { rows: Object.fromEntries(OK.orozcoK.map((r) => [r.letter, { f: r.fMoves, b: r.bMoves }])), rules: OK.OROZCO_K_HELPER_RULES, tw: OK.OROZCO_K_TWIST, twr: OK.OROZCO_K_TWIST_REV } };
  const one = (h, l, first) => { const s = SET[h]; const hr = s.rules.find((r) => r.letter === l);
    if (hr) { const k = hr[first ? 'odd' : 'even']; return k === 'skip' ? { moves: '', what: 'skip (the helper itself)' } : { moves: expandBrackets(k === 'twist' ? s.tw : s.twr), what: k === 'twist' ? 'the twist' : 'the twist backwards' }; }
    const r = s.rows[l]; return { moves: first ? r.f : r.b, what: first ? 'forwards' : 'backwards' }; };
  const cost = (x, h) => { const a = one(h, x.first, true), b = one(h, x.second, false); const moves = cancelMoves(`${a.moves} ${b.moves}`.trim()); return { a, b, moves, count: len(moves) }; };
  for (const x of rows) { const h = x.pair.includes('V') ? 'B' : x.pair.includes('P') ? 'D' : 'K'; const c = cost(x, h);
    check(`${x.pair}: fallback is a 3-cycle`, cyc(c.moves) === x.pair);
    x.fallback = { helper: h, rotation: h === 'K' ? "y'" : '', count: c.count, moves: c.moves, first: c.a.what, second: c.b.what, plainCount: cost(x, 'B').count }; } }
// whole solves
{ const { applyAlg } = await import('../js/cube-sim.js');
  const { bldPlan, randomScramble, cornerMemoFrom } = await import('../js/bld-memo.js');
  const { BLD_PARITY } = await import('../data/bld.js');
  const { orozcoCorners, OROZCO_TWIST, OROZCO_TWIST_REV, OROZCO_HELPER_RULES } = await import('../data/orozco-corners.js');
  const { OROZCO_PARITY_RUF } = await import('../data/orozco-mnemonics.js');
  const key = (s) => `${s.p.join()}|${s.n.join()}`;
  const OZ = Object.fromEntries(orozcoCorners.map((r) => [r.letter, r])), OZH = Object.fromEntries(OROZCO_HELPER_RULES.map((r) => [r.letter, r]));
  const OZT = { twist: OROZCO_TWIST, 'twist-rev': OROZCO_TWIST_REV, skip: '' };
  const invMoves = (m) => m.split(' ').reverse().map(inv).join(' ');
  const oneOz = (l, first) => (OZH[l] ? (OZT[OZH[l][first ? 'odd' : 'even']] ? expandBrackets(OZT[OZH[l][first ? 'odd' : 'even']]) : '') : first ? OZ[l].moves : invMoves(OZ[l].moves));
  const TBL = Object.fromEntries(pairRule.map((r) => [r.pair, r.exception ? r.best.moves : r.moves])); for (const x of rows) TBL[x.pair] = x.moves;
  let s0 = 91; const rnd = () => ((s0 = (Math.imul(s0, 1103515245) + 12345) & 0x7fffffff) / 2147483648);
  let ok = 0, used = 0; const N = 3000; const OPT = new Set(rows.map((x) => x.pair));
  for (let i = 0; i < N; i++) { const bp = bldPlan(randomScramble(25, rnd)); const t = cornerMemoFrom(bp.state, 'C').map((x) => x.letter); const steps = [];
    for (let j = 0; j < t.length; j += 2) { if (j === t.length - 1) { steps.push(OZH[t[j]] ? expandBrackets(OZT[OZH[t[j]].odd]) : OZ[t[j]].moves); break; }
      const pr = t[j] + t[j + 1]; if (OPT.has(pr)) used++; if (TBL[pr]) steps.push(TBL[pr]); else steps.push(oneOz(t[j], true), oneOz(t[j + 1], false)); }
    const all = [...bp.edges.map((e) => e.moves), bp.parity ? BLD_PARITY[0] : '', ...steps, t.length % 2 ? OROZCO_PARITY_RUF : ''].filter(Boolean).join(' ');
    if (applyAlg(bp.state, all).every((st) => st.home === key(st))) ok++; }
  check(`whole solves ${ok}/${N}`, ok === N); console.log(`whole solves: ${ok}/${N} solved, these pairs used ${used} times`); }
const by = (f) => rows.filter(f).length;
for (const s of SETS) console.log(`set ${s.helper}: ${s.formula} positions ${s.positions.join(' ')}; bases ${s.bases.map((b) => `${b.pair} ${b.moves}`).join(' | ')}`);
console.log(`fallback letter by letter: plain Orozco ${by((x) => x.fallback.helper === 'B')}, helper D ${by((x) => x.fallback.helper === 'D')}, helper K ${by((x) => x.fallback.helper === 'K')}; moves ${rows.reduce((a, x) => a + x.fallback.count, 0)} (plain Orozco for all: ${rows.reduce((a, x) => a + x.fallback.plainCount, 0)})`);
console.log(`${rows.length} pairs; helper I/N/V ${by((x) => x.helper === 'I')}/${by((x) => x.helper === 'N')}/${by((x) => x.helper === 'V')}; extras ${by((x) => x.extra)}; setups 0/1/2/3 ${[0, 1, 2, 3].map((n) => by((x) => x.setupMoves === n)).join('/')}; counts 9/11/13 ${[9, 11, 13].map((n) => by((x) => x.count === n)).join('/')}; moves ${rows.reduce((a, x) => a + x.shownCount, 0)} -> ${rows.reduce((a, x) => a + x.count, 0)}`);
if (process.argv.includes('--write') && !fails.length) {
  writeFileSync(new URL('../data/pair-inv.js', import.meta.url), `// GENERATED by log/2026-12-10-pair-inv.mjs --write. Do not edit by hand.
// Helpers I, N, V: three Orozco-style sets and two extras for the 40 hard pairs (level 2 or exception, with I, N or V).
export const INV_SETS = ${JSON.stringify(SETS.map(({ helper, turn, formula, positions, faces, corner, bases }) => ({ helper, turn, formula, positions, faces, corner, bases })), null, 1)};
export const INV_EXTRAS = ${JSON.stringify(EXTRAS)};
export const pairINV = [
${rows.map((x) => `  ${JSON.stringify(x)},`).join('\n')}
];
`);
  console.log('wrote data/pair-inv.js'); }
console.log(fails.length ? `FAIL ${fails.length}\n${[...new Set(fails)].slice(0, 12).join('\n')}` : 'ALL OK');
