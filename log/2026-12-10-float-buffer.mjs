// Floating corner buffer, exploration (2026-12-10): after C's cycle closes (even letter count), turn the cube so another
// unsolved top corner sits in C's place and trace the rest from it, letters as seen. Pairs costed with data/pair-rule.js
// (exceptions at their `best` count). Twists and parity not modelled (counted only).
import { permOf, spotOf, letterAt } from './three-style-lib.mjs';
import { pairRule, PAIR_RULE_STATS } from '../data/pair-rule.js';
import { randomScramble } from '../js/bld-memo.js';
const CORNER = { A: 'AER', B: 'BNQ', C: 'CJM', D: 'DFI', U: 'UGL', V: 'VKP', W: 'WOT', X: 'XHS' };
const cornerOf = (l) => Object.keys(CORNER).find((k) => CORNER[k].includes(l));
const LET = Object.values(CORNER).join('').split('');
const rows = new Map((Array.isArray(pairRule) ? pairRule : Object.values(pairRule)).map((r) => [r.pair, r]));
const EXC = new Map(PAIR_RULE_STATS.exceptions.map((e) => [e.pair, e.bestCount]));
const cost = (p) => (EXC.has(p) ? EXC.get(p) : rows.get(p).count);
const BREAK = [...'ABDGHKOUVWX']; // first corner (by this letter) neither solved nor traced; the site's rule is A B D G H K O
const ROT = { B: 'y', D: "y'", A: 'y2' };
// letter maps under a rotation: original letter -> letter as seen
const seenMap = (r) => { const o = permOf(r); return Object.fromEntries(LET.map((l) => [l, letterAt.get(o[spotOf(l)])])); };
const MAP = Object.fromEntries(Object.entries(ROT).map(([k, r]) => [k, seenMap(r)]));
if (process.argv.includes('--map')) { for (const k in MAP) { const inv = Object.fromEntries(Object.entries(MAP[k]).map(([a, b]) => [b, a]));
  console.log(`float to ${k} (${ROT[k]}): ${k} -> ${MAP[k][k]}; hard I N V as seen are original ${inv.I} ${inv.N} ${inv.V}; solved C corner seen as ${[...'CJM'].map((l) => MAP[k][l]).join('')}`); } }

function state(scr) { const o = permOf(scr); const at = {}; for (const l of LET) at[letterAt.get(o[spotOf(l)])] = l; return at; } // at[spot letter] = home letter there
const solvedC = (at, c) => [...CORNER[c]].every((l) => at[l] === l);
const twistedIn = (at, c) => !solvedC(at, c) && cornerOf(at[CORNER[c][0]]) === c;
function trace(at, buf, done) { // returns { letters, closedEven } with breaks; done = corners treated as solved
  const out = []; const traced = new Set([cornerOf(buf), ...done]);
  let cur = buf, brk = null;
  for (let g = 0; g < 40; g++) {
    const t = at[cur];
    if (cornerOf(t) === cornerOf(buf) && brk === null || (brk && cornerOf(t) === cornerOf(brk) && t !== brk ? (out.push(t), true) : brk && cornerOf(t) === cornerOf(brk))) {
      const nxt = BREAK.find((l) => !traced.has(cornerOf(l)) && !solvedC(at, cornerOf(l)) && !twistedIn(at, cornerOf(l)));
      if (!nxt) break; brk = nxt; traced.add(cornerOf(nxt)); out.push(nxt); cur = nxt; continue; }
    out.push(t); traced.add(cornerOf(t)); cur = t; }
  return out;
}
function firstCycle(at) { const out = []; let cur = 'C'; const cyc = new Set(['C']);
  for (let g = 0; g < 10; g++) { const t = at[cur]; if (cornerOf(t) === 'C') break; out.push(t); cyc.add(cornerOf(t)); cur = t; } return { out, cyc }; }
const pairsOf = (L) => { const p = []; for (let i = 0; i + 1 < L.length; i += 2) p.push(L[i] + L[i + 1]); return { p, odd: L.length % 2 }; };
const score = (pairs) => ({ moves: pairs.reduce((s, p) => s + cost(p), 0), l2: pairs.filter((p) => !EXC.has(p) && rows.get(p).level === 2).length, exc: pairs.filter((p) => EXC.has(p)).length, n: pairs.length });
function plan(at, float) {
  const base = pairsOf(trace(at, 'C', [])); const plain = { ...score(base.p), odd: base.odd, rot: 0, float: '' };
  if (!float) return plain;
  const { out, cyc } = firstCycle(at);
  if (out.length % 2) return plain;
  const opts = [plain];
  for (const k of float) { const c = cornerOf(k); if (cyc.has(c) || solvedC(at, c) || twistedIn(at, c)) continue;
    const after = { ...at }; for (const cc of cyc) for (const l of CORNER[cc]) after[l] = l; // first cycle executed
    const seen = {}; const m = MAP[k]; for (const l of LET) seen[m[l]] = m[after[l]];
    const done = [...cyc].map((cc) => cornerOf(m[CORNER[cc][0]]));
    const rest = pairsOf(trace(seen, 'C', done.filter((d) => d !== 'C')));
    const s = score([...pairsOf(out).p, ...rest.p]); opts.push({ ...s, odd: rest.odd, rot: 1, float: k });
    if (float.fixed) break; }
  return opts.reduce((a, b) => (b.moves < a.moves ? b : a));
}
let seed = 7; Math.random = () => ((seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff) / 2147483648);
const N = 3000; const scr = Array.from({ length: N }, () => state(randomScramble(25)));
const fixed = (a) => Object.assign([...a], { fixed: true });
const RUNS = [['C only (now)', null], ['Float to B when possible', fixed(['B'])], ['Float to D when possible', fixed(['D'])], ['Float to A when possible', fixed(['A'])],
  ['Float B, else D, else A', fixed(['B', 'D', 'A'])], ['Best of C / B / D / A (upper bound)', ['B', 'D', 'A']]];
for (const [name, f] of RUNS) { let m = 0, l2 = 0, ex = 0, n = 0, odd = 0, fl = 0;
  for (const at of scr) { const r = plan(at, f); m += r.moves; l2 += r.l2; ex += r.exc; n += r.n; odd += r.odd; fl += r.rot; }
  console.log(`${name.padEnd(38)} moves ${(m / N).toFixed(1)}  pairs ${(n / N).toFixed(2)}  level-2 ${(l2 / N).toFixed(2)}  exceptions ${(ex / N).toFixed(3)}  odd ${(odd / N * 100).toFixed(0)}%  floated ${(fl / N * 100).toFixed(0)}%`); }
