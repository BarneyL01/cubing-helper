// Orozco with helper V (2026-12-11, owner: "learn it as its own helper and solve all corners via that"). Same shape as
// log/2026-11-10-orozco-d.mjs (helper D). Buffer C (memo from C). 1st letter of a pair forwards (buffer -> X -> V), 2nd
// backwards (buffer -> V -> X). Bases: the V set of Helpers I, N, V, [U' : [R2 , U' L^k U]] (forwards) and
// [U' : [U' L^k U , R2]] (backwards), positions S Q U; setups of L and B turns (they never move the buffer or V's corner),
// at most 3 moves. V skip; K / P twist or twist backwards with helper P's twist (V, K, P are one corner; rule found here
// by whole solves); odd number of letters: last letter plain Orozco (helper B), then the Ra-perm.
//   node log/2026-12-11-orozco-v.mjs           checks; prints ALL OK
//   node log/2026-12-11-orozco-v.mjs --write   also writes data/orozco-v.js
import { writeFileSync } from 'node:fs';
import { permOf, spotOf, letterAt, spots, expandBrackets, cancelMoves, invertAlg } from './three-style-lib.mjs';
import { applyAlg, solvedCube } from '../js/cube-sim.js';
import { bldPlan, randomScramble, cornerMemoFrom } from '../js/bld-memo.js';
import { BLD_PARITY } from '../data/bld.js';
import { orozcoCorners, OROZCO_TWIST, OROZCO_TWIST_REV, OROZCO_HELPER_RULES } from '../data/orozco-corners.js';
import { OROZCO_PARITY_RUF } from '../data/orozco-mnemonics.js';
import { OROZCO_P_TWIST, OROZCO_P_TWIST_REV } from '../data/orozco-p.js';

const fails = [];
const check = (n, ok) => { if (!ok) fails.push(n); };
const key = (s) => `${s.p.join()}|${s.n.join()}`;
const tracked = () => solvedCube().map((s) => ({ ...s, home: key(s) }));
const C = spotOf('C'), P = spotOf('V'); // P = the helper's place (V)
const CORNER = { A: 'AER', B: 'BNQ', C: 'CJM', D: 'DFI', U: 'UGL', V: 'VKP', W: 'WOT', X: 'XHS' };
const cornerOf = (l) => Object.keys(CORNER).find((k) => CORNER[k].includes(l));

// position -> [forwards core (buffer -> pos -> V), backwards core (buffer -> V -> pos)], found from the three bases
const BASES = {};
const cyc = (alg) => { const p = permOf(expandBrackets(alg)); return [letterAt.get(p[C]), letterAt.get(p[p[C]]), p.filter((v, i) => v !== i).length]; };
// one base only since 2026-12-11 (owner: "remove Q ... U and I both setup into S, so everything moves to S"): L = S
for (const k of ['']) { const f = `[U' : [R2 , U' L${k} U]]`, b = `[U' : [U' L${k} U , R2]]`; const [pos, h, n] = cyc(f);
  check(`${f} = buffer -> ${pos} -> V`, h === 'V' && n === 9 && cyc(b).join() === ['V', pos, 9].join()); BASES[pos] = [f, b]; }
check('position S', Object.keys(BASES).join('') === 'S');

// setups of D and B, at most 3 moves, keeping the buffer and D
const turns = ['L', "L'", 'L2', 'B', "B'", 'B2'];
const setups = [''];
for (const a of turns) { setups.push(a); for (const b of turns) if (a[0] !== b[0]) { setups.push(`${a} ${b}`); for (const c of turns) if (c[0] !== b[0]) { setups.push(`${a} ${b} ${c}`); for (const d of turns) if (d[0] !== c[0]) setups.push(`${a} ${b} ${c} ${d}`); } } }
const rank = (s) => [s ? s.split(' ').length : 0, (s.match(/B/g) || []).length, s];
const letters = Object.keys(CORNER).flatMap((k) => [...CORNER[k]]).filter((l) => !['C', 'V'].includes(cornerOf(l))).sort();
const at = (alg, l) => letterAt.get(permOf(alg)[spotOf(l)]);
const pos3 = (alg, x) => ({ buffer: at(alg, 'C'), first: at(alg, x), second: at(alg, 'V') });
const rows = [];
for (const x of letters) {
  let best = null;
  for (const s of setups) {
    const sp = permOf(s);
    if (sp[C] !== C || [...'VKP'].some((l) => sp[spotOf(l)] !== spotOf(l))) continue;
    const to = letterAt.get(sp[spotOf(x)]);
    if (!BASES[to]) continue;
    const less = (x, y) => { for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] < y[i]; return false; };
    if (!best || less(rank(s), rank(best.s))) best = { s, to };
  }
  check(`${x} has a setup`, !!best); if (!best) continue;
  const [fc, bc] = BASES[best.to];
  const fwd = best.s ? `[${best.s} : ${fc}]` : fc, back = best.s ? `[${best.s} : ${bc}]` : bc;
  check(`${x} forwards = buffer -> ${x} -> V`, cyc(fwd).join() === [x, 'V', 9].join());
  check(`${x} backwards = buffer -> V -> ${x}`, cyc(back).join() === ['V', x, 9].join());
  rows.push({ letter: x, setup: best.s, pos: best.to, forwards: fwd, backwards: back, fMoves: cancelMoves(expandBrackets(fwd)), bMoves: cancelMoves(expandBrackets(back)),
    count: cancelMoves(expandBrackets(fwd)).split(' ').length, spots: spots(x, 'V', best.s, fc), turn: "U'", base8: fc.replace(/^\[U' : (.+)\]$/, '$1'),
    afterSetup: pos3(best.s, x), afterTurn: pos3(`${best.s} U'`.trim(), x) });
}
check('18 letters', rows.length === 18);

// the twist for the buffer and V's corner: helper P's twist (P, K, V are one corner)
const TWIST = OROZCO_P_TWIST;
const TWIST_REV = OROZCO_P_TWIST_REV;
{
  const st = applyAlg(tracked(), expandBrackets(TWIST));
  const moved = st.filter((s) => s.home !== key(s));
  const pieces = new Set(moved.map((s) => s.p.join()));
  check('twist moves only the buffer corner and V corner, in place', pieces.size === 2 && pieces.has('1,1,1') && pieces.has('1,-1,1') && moved.every((s) => s.home.split('|')[0] === s.p.join()));
  check('twist backwards undoes it', applyAlg(applyAlg(tracked(), expandBrackets(TWIST)), expandBrackets(TWIST_REV)).every((s) => s.home === key(s)));
}

// a whole plan for the corners
const ROW = Object.fromEntries(rows.map((r) => [r.letter, r]));
const OZ = Object.fromEntries(orozcoCorners.map((r) => [r.letter, r]));
const OZH = Object.fromEntries(OROZCO_HELPER_RULES.map((r) => [r.letter, r]));
const OZT = { twist: OROZCO_TWIST, 'twist-rev': OROZCO_TWIST_REV, skip: '' };
function plan(state, rule) {
  const t = cornerMemoFrom(state, 'C').map((x) => x.letter);
  const odd = t.length % 2 === 1;
  const steps = t.map((l, i) => {
    const first = i % 2 === 0;
    if (odd && i === t.length - 1) { // parity: plain Orozco for the last letter
      if (OZH[l]) return expandBrackets(OZT[OZH[l].odd]);
      return OZ[l].moves;
    }
    if (l === 'V') return '';
    if (l === 'K' || l === 'P') return expandBrackets(rule[l][first ? 'odd' : 'even'] === 'twist' ? TWIST : TWIST_REV);
    return expandBrackets(first ? ROW[l].forwards : ROW[l].backwards);
  });
  return { t, moves: steps.filter(Boolean).join(' '), parity: odd };
}
// find the K / P rule by trying both on positions where the letter comes up
let seed = 11;
const rnd = () => ((seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff) / 2147483648);
const solves = (scr, rule) => {
  const bp = bldPlan(scr);
  const p = plan(bp.state, rule);
  const all = [...bp.edges.map((e) => e.moves), bp.parity ? BLD_PARITY[0] : '', p.moves, p.parity ? OROZCO_PARITY_RUF : ''].filter(Boolean).join(' ');
  return applyAlg(bp.state, all).every((s) => s.home === key(s));
};
const options = ['twist', 'twist-rev'];
let RULE = null;
for (const ko of options) for (const ke of options) for (const vo of options) for (const ve of options) {
  if (RULE) break;
  const rule = { K: { odd: ko, even: ke }, P: { odd: vo, even: ve } };
  seed = 5; let ok = 0;
  for (let i = 0; i < 400; i++) if (solves(randomScramble(25, rnd), rule)) ok++;
  if (ok === 400) RULE = rule;
}
check('found a K/P rule', !!RULE);
let solved = 0;
if (RULE) { seed = 99; for (let i = 0; i < 3000; i++) if (solves(randomScramble(25, rnd), RULE)) solved++; }
check('3000 whole solves', solved === 3000);
// the module the pages use must agree (run after --write)
try {
  const { orozcoVPlan: orozcoPPlan } = await import('../js/orozco-v.js');
  let same = 0; seed = 7;
  for (let i = 0; i < 500; i++) {
    const bp = bldPlan(randomScramble(25, rnd));
    const o = orozcoPPlan(bp.state);
    const all = [...bp.edges.map((e) => e.moves), bp.parity ? BLD_PARITY[0] : '', ...o.steps.map((x) => x.moves), o.parity ? o.parityAlg : ''].filter(Boolean).join(' ');
    if (applyAlg(bp.state, all).every((st) => st.home === key(st))) same++;
  }
  check('js/orozco-v.js plans solve', same === 500);
  console.log(`js/orozco-v.js: ${same}/500 solves`);
} catch (e) { console.log('js/orozco-v.js not checked:', e.message); }
console.log(`letters ${rows.length}; setups ${JSON.stringify(rows.reduce((h, r) => ((h[r.setup ? r.setup.split(' ').length : 0] = (h[r.setup ? r.setup.split(' ').length : 0] || 0) + 1), h), {}))}; mean ${(rows.reduce((a, r) => a + r.count, 0) / rows.length).toFixed(1)} moves; K/P rule ${JSON.stringify(RULE)}; whole solves ${solved}/3000`);
if (process.argv.includes('--write') && !fails.length) {
  writeFileSync(new URL('../data/orozco-v.js', import.meta.url),
    `// BEGIN GENERATED\n// GENERATED by log/2026-12-11-orozco-v.mjs --write. Do not edit by hand.\n// Orozco with helper V: buffer C, 1st letter forwards (buffer -> X -> V), 2nd backwards; setups of L and B.\nexport const orozcoV = ${JSON.stringify(rows).replace(/\},\{/g, '},\n{')};\nexport const OROZCO_V_BASES = ${JSON.stringify(BASES)};\nexport const OROZCO_V_TWIST = ${JSON.stringify(TWIST)};\nexport const OROZCO_V_TWIST_REV = ${JSON.stringify(TWIST_REV)};\nexport const OROZCO_V_HELPER_RULES = [{"letter":"V","odd":"skip","even":"skip"},{"letter":"K",${JSON.stringify(RULE.K).slice(1, -1)}},{"letter":"P",${JSON.stringify(RULE.P).slice(1, -1)}}];\n// END GENERATED\n`);
  console.log('wrote data/orozco-v.js');
}
console.log(fails.length ? `FAIL\n${fails.slice(0, 20).join('\n')}` : 'ALL OK');
