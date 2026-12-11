// Orozco with helper P, bases L T H (2026-12-11, owner: "build like the V one but with LTH"; replaces the removed 3-base helper P). Same shape as
// log/2026-11-10-orozco-d.mjs. Buffer C (memo from C). 1st letter of a pair forwards (buffer -> X -> P), 2nd backwards
// (buffer -> P -> X). Bases [D^k , R U R'] (forwards) / [R U R' , D^k] (backwards): D = L, D' = T, D2 = H, like Orozco's
// [R D R' , U^k] with the U turn picking the position. Setups of L and B turns (they never move the buffer or P's corner),
// at most 3. P skip; K / V twist with the twist for the buffer and the P, K, V corner (rule found here by whole solves);
// odd number of letters: last letter plain Orozco (helper B), then the Ra-perm. Also: the letter pairs (no P) where a
// helper-P commutator (setup of D, L, B, buffer still, up to 3) is shorter than the rule (and the I/N/V option).
//   node log/2026-12-11-orozco-p.mjs           checks; prints ALL OK
//   node log/2026-12-11-orozco-p.mjs --write   also writes data/orozco-p.js
import { writeFileSync } from 'node:fs';
import { permOf, spotOf, letterAt, spots, expandBrackets, cancelMoves, invertAlg } from './three-style-lib.mjs';
import { applyAlg, solvedCube } from '../js/cube-sim.js';
import { bldPlan, randomScramble, cornerMemoFrom } from '../js/bld-memo.js';
import { BLD_PARITY } from '../data/bld.js';
import { orozcoCorners, OROZCO_TWIST, OROZCO_TWIST_REV, OROZCO_HELPER_RULES } from '../data/orozco-corners.js';
import { OROZCO_PARITY_RUF } from '../data/orozco-mnemonics.js';
import { pairRule, PAIR_RULE_STATS } from '../data/pair-rule.js';
import { pairINV } from '../data/pair-inv.js';

const fails = [];
const check = (n, ok) => { if (!ok) fails.push(n); };
const key = (s) => `${s.p.join()}|${s.n.join()}`;
const tracked = () => solvedCube().map((s) => ({ ...s, home: key(s) }));
const C = spotOf('C'), P = spotOf('P'); // P = the helper's place
const CORNER = { A: 'AER', B: 'BNQ', C: 'CJM', D: 'DFI', U: 'UGL', V: 'VKP', W: 'WOT', X: 'XHS' };
const cornerOf = (l) => Object.keys(CORNER).find((k) => CORNER[k].includes(l));

// position -> [forwards core (buffer -> pos -> V), backwards core (buffer -> V -> pos)], found from the three bases
const BASES = {};
const cyc = (alg) => { const p = permOf(expandBrackets(alg)); return [letterAt.get(p[C]), letterAt.get(p[p[C]]), p.filter((v, i) => v !== i).length]; };
for (const k of ['', "'", '2']) { const f = `[D${k} , R U R']`, b = `[R U R' , D${k}]`; const [pos, h, n] = cyc(f);
  check(`${f} = buffer -> ${pos} -> P`, h === 'P' && n === 9 && cyc(b).join() === ['P', pos, 9].join()); BASES[pos] = [f, b]; }
check('positions L T H', Object.keys(BASES).sort().join('') === 'HLT');

// setups of D and B, at most 3 moves, keeping the buffer and D
const turns = ['L', "L'", 'L2', 'B', "B'", 'B2'];
const setups = [''];
for (const a of turns) { setups.push(a); for (const b of turns) if (a[0] !== b[0]) { setups.push(`${a} ${b}`); for (const c of turns) if (c[0] !== b[0]) { setups.push(`${a} ${b} ${c}`); for (const d of turns) if (d[0] !== c[0]) setups.push(`${a} ${b} ${c} ${d}`); } } }
const rank = (s) => [s ? s.split(' ').length : 0, (s.match(/B/g) || []).length, s];
const letters = Object.keys(CORNER).flatMap((k) => [...CORNER[k]]).filter((l) => !['C', 'V'].includes(cornerOf(l))).sort(); // V's corner is P's corner (P K V)
const at = (alg, l) => letterAt.get(permOf(alg)[spotOf(l)]);
const pos3 = (alg, x) => ({ buffer: at(alg, 'C'), first: at(alg, x), second: at(alg, 'P') });
const rows = [];
for (const x of letters) {
  let best = null;
  for (const s of setups) {
    const sp = permOf(s);
    if (sp[C] !== C || [...'PKV'].some((l) => sp[spotOf(l)] !== spotOf(l))) continue;
    const to = letterAt.get(sp[spotOf(x)]);
    if (!BASES[to]) continue;
    const less = (x, y) => { for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] < y[i]; return false; };
    if (!best || less(rank(s), rank(best.s))) best = { s, to };
  }
  check(`${x} has a setup`, !!best); if (!best) continue;
  const [fc, bc] = BASES[best.to];
  const fwd = best.s ? `[${best.s} : ${fc}]` : fc, back = best.s ? `[${best.s} : ${bc}]` : bc;
  check(`${x} forwards = buffer -> ${x} -> P`, cyc(fwd).join() === [x, 'P', 9].join());
  check(`${x} backwards = buffer -> P -> ${x}`, cyc(back).join() === ['P', x, 9].join());
  rows.push({ letter: x, setup: best.s, pos: best.to, forwards: fwd, backwards: back, fMoves: cancelMoves(expandBrackets(fwd)), bMoves: cancelMoves(expandBrackets(back)),
    count: cancelMoves(expandBrackets(fwd)).split(' ').length, spots: spots(x, 'P', best.s, fc), turn: '', base8: fc,
    afterSetup: pos3(best.s, x), afterTurn: pos3(best.s, x) });
}
check('18 letters', rows.length === 18);

// the twist for the buffer and the P, K, V corner (the same as helper V's)
const TWIST = "(R D' R' D)×2 F (D' R D R')×2 F'";
const TWIST_REV = "F (R D' R' D)×2 F' (D' R D R')×2";
{
  const st = applyAlg(tracked(), expandBrackets(TWIST));
  const moved = st.filter((s) => s.home !== key(s));
  const pieces = new Set(moved.map((s) => s.p.join()));
  check('twist moves only the buffer corner and P corner, in place', pieces.size === 2 && pieces.has('1,1,1') && pieces.has('1,-1,1') && moved.every((s) => s.home.split('|')[0] === s.p.join()));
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
    if (l === 'P') return '';
    if (l === 'K' || l === 'V') return expandBrackets(rule[l][first ? 'odd' : 'even'] === 'twist' ? TWIST : TWIST_REV);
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
  const rule = { K: { odd: ko, even: ke }, V: { odd: vo, even: ve } };
  seed = 5; let ok = 0;
  for (let i = 0; i < 400; i++) if (solves(randomScramble(25, rnd), rule)) ok++;
  if (ok === 400) RULE = rule;
}
check('found a K/V rule', !!RULE);
let solved = 0;
if (RULE) { seed = 99; for (let i = 0; i < 3000; i++) if (solves(randomScramble(25, rnd), RULE)) solved++; }
check('3000 whole solves', solved === 3000);
// the module the pages use must agree (run after --write)
try {
  const { orozcoPPlan } = await import('../js/orozco-p.js');
  let same = 0; seed = 7;
  for (let i = 0; i < 500; i++) {
    const bp = bldPlan(randomScramble(25, rnd));
    const o = orozcoPPlan(bp.state);
    const all = [...bp.edges.map((e) => e.moves), bp.parity ? BLD_PARITY[0] : '', ...o.steps.map((x) => x.moves), o.parity ? o.parityAlg : ''].filter(Boolean).join(' ');
    if (applyAlg(bp.state, all).every((st) => st.home === key(st))) same++;
  }
  check('js/orozco-p.js plans solve', same === 500);
  console.log(`js/orozco-p.js: ${same}/500 solves`);
} catch (e) { console.log('js/orozco-p.js not checked:', e.message); }
console.log(`letters ${rows.length}; setups ${JSON.stringify(rows.reduce((h, r) => ((h[r.setup ? r.setup.split(' ').length : 0] = (h[r.setup ? r.setup.split(' ').length : 0] || 0) + 1), h), {}))}; mean ${(rows.reduce((a, r) => a + r.count, 0) / rows.length).toFixed(1)} moves; K/V rule ${JSON.stringify(RULE)}; whole solves ${solved}/3000`);
// pairs (no P) where one helper-P commutator, setup of D L B (buffer still, up to 3), is shorter than the rule and the I/N/V option
const PW3 = ['', "'", '2'];
const S3 = ['']; { let layer = ['']; const t3 = ['D', 'L', 'B'].flatMap((f) => PW3.map((q) => f + q)); for (let d = 1; d <= 3; d++) { layer = layer.flatMap((x) => t3.filter((y) => !x || x.split(' ').at(-1)[0] !== y[0]).map((y) => (x ? `${x} ${y}` : y))); S3.push(...layer); } }
const S3ok = S3.filter((s) => permOf(s)[C] === C);
const BEST = {};
for (const s of S3ok) for (const [f, b] of Object.values(BASES)) for (const core of [f, b]) { const n = s ? `[${s} : ${core}]` : core; const p = permOf(expandBrackets(n));
  if (p.filter((v, i) => v !== i).length !== 9 || p[C] === C) continue; const a2 = p[C], b2 = p[a2]; if (p[b2] !== C) continue; const k = letterAt.get(a2) + letterAt.get(b2);
  const m = cancelMoves(expandBrackets(n)); const c = m.split(' ').length; if (!BEST[k] || c < BEST[k].count || (c === BEST[k].count && s.split(' ').length < BEST[k].setup.split(' ').length)) BEST[k] = { setup: s, core, notation: n, moves: m, count: c }; }
const EXCB = Object.fromEntries(PAIR_RULE_STATS.exceptions.map((e) => [e.pair, e.bestCount]));
const INVC = Object.fromEntries(pairINV.map((x) => [x.pair, x.count]));
const PAIRS = [];
for (const r of pairRule) { if (r.pair.includes('P')) continue; const now = Math.min(EXCB[r.pair] ?? r.count, INVC[r.pair] ?? 99); const b2 = BEST[r.pair];
  if (b2 && b2.count < now) { check(`${r.pair}: P commutator is a 3-cycle`, cyc(b2.notation).join() === [r.first, r.second, 9].join()); PAIRS.push({ pair: r.pair, first: r.first, second: r.second, ...b2, now, saves: now - b2.count, level: r.level, ruleHelper: r.helper }); } }
PAIRS.sort((x, y) => y.saves - x.saves || x.pair.localeCompare(y.pair));
console.log(`pairs where helper P is shorter: ${PAIRS.length} (saves 3: ${PAIRS.filter((x) => x.saves === 3).length})`);
if (process.argv.includes('--write') && !fails.length) {
  writeFileSync(new URL('../data/orozco-p.js', import.meta.url),
    `// BEGIN GENERATED\n// GENERATED by log/2026-12-11-orozco-p.mjs --write. Do not edit by hand.\n// Orozco with helper P (L T H): buffer C, 1st letter forwards (buffer -> X -> P), 2nd backwards; setups of L and B.\nexport const orozcoP = ${JSON.stringify(rows).replace(/\},\{/g, '},\n{')};\nexport const OROZCO_P_BASES = ${JSON.stringify(BASES)};\nexport const OROZCO_P_TWIST = ${JSON.stringify(TWIST)};\nexport const OROZCO_P_TWIST_REV = ${JSON.stringify(TWIST_REV)};\nexport const OROZCO_P_HELPER_RULES = [{"letter":"P","odd":"skip","even":"skip"},{"letter":"K",${JSON.stringify(RULE.K).slice(1, -1)}},{"letter":"V",${JSON.stringify(RULE.V).slice(1, -1)}}];\n// pairs without P where one helper-P commutator is shorter than the rule (and the I/N/V option)\nexport const OROZCO_P_PAIRS = ${JSON.stringify(PAIRS).replace(/\},\{/g, '},\n{')};\n// END GENERATED\n`);
  console.log('wrote data/orozco-p.js');
}
console.log(fails.length ? `FAIL\n${fails.slice(0, 20).join('\n')}` : 'ALL OK');
