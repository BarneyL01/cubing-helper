// 2026-12-12 analysis: the picking rule with all the owner's helpers (B D F K Q + P V). Prints options per pair; no writes.
import { permOf, spotOf, letterAt, expandBrackets, cancelMoves } from './three-style-lib.mjs';
import { bldPlan, randomScramble, cornerMemoFrom } from '../js/bld-memo.js';
import { orozcoCorners } from '../data/orozco-corners.js';
import { orozcoD } from '../data/orozco-d.js';
import { orozcoF } from '../data/orozco-f.js';
import { orozcoK } from '../data/orozco-k.js';
import { orozcoQ } from '../data/orozco-q.js';
import { orozcoP } from '../data/orozco-p.js';
import { orozcoV } from '../data/orozco-v.js';
import { pairRule } from '../data/pair-rule.js';
import { pairINV } from '../data/pair-inv.js';
const C = spotOf('C');
const CORNER = { A: 'AER', B: 'BNQ', C: 'CJM', D: 'DFI', U: 'UGL', V: 'VKP', W: 'WOT', X: 'XHS' };
const cornerOf = (l) => Object.keys(CORNER).find((k) => CORNER[k].includes(l));
const LET = [...'ABDEFGHIKLNOPQRSTUVWX'];
const PAIRS = []; for (const a of LET) for (const b of LET) if (cornerOf(a) !== cornerOf(b)) PAIRS.push(a + b);
const swapHalves = (alg) => { const m = alg.match(/^\[(.+) , (.+)\]$/); return `[${m[2]} , ${m[1]}]`; };
const cycOf = (alg) => { const p = permOf(expandBrackets(alg)); if (p.filter((v, i) => v !== i).length !== 9 || p[C] === C) return null; const a = p[C], b = p[a]; return p[b] === C ? letterAt.get(a) + letterAt.get(b) : null; };
const mk = (s, c) => (s ? `[${s} : ${c}]` : c);
const cnt = (n) => cancelMoves(expandBrackets(n)).split(' ').filter(Boolean).length;
const stripSetup = (alg, setup) => (setup ? alg.slice(`[${setup} : `.length, -1) : alg);
const T = {}; const HS = [...'BDFKQPV'];
T.B = {}; for (const r of orozcoCorners) { const core = { D: "[R D R' , U']", "D'": "[R D' R' , U']", D2: "[R D2 R' , U']" }[r.base]; const f = cycOf(core)[1] === 'B' ? core : swapHalves(core); T.B[r.letter] = { setup: r.setup || '', f, b: swapHalves(f) }; }
for (const [h, d] of [['D', orozcoD], ['F', orozcoF], ['K', orozcoK], ['Q', orozcoQ], ['P', orozcoP], ['V', orozcoV]]) { T[h] = {}; for (const r of d) T[h][r.letter] = { setup: r.setup || '', f: stripSetup(r.forwards, r.setup), b: stripSetup(r.backwards, r.setup) }; }
for (const h of HS) for (const [l, r] of Object.entries(T[h])) { if (cycOf(mk(r.setup, r.f)) !== l + h || cycOf(mk(r.setup, r.b)) !== h + l) throw new Error(h + l); }
const pw = ['', "'", '2']; const TURNS = [...'DLB'].flatMap((f) => pw.map((q) => f + q));
const mm = {}; for (const t of TURNS) { const p = permOf(t); mm[t] = Object.fromEntries(LET.map((l) => [l, letterAt.get(p[spotOf(l)])])); }
// options for a pair with helpers hs, up to `maxTurns` pre-turns (D L B)
function opts(p, hs, maxTurns) { const out = [];
  const walks = [[]]; if (maxTurns >= 1) for (const t of TURNS) walks.push([t]); if (maxTurns >= 2) for (const t of TURNS) for (const u of TURNS) if (t[0] !== u[0]) walks.push([t, u]);
  for (const h of hs) for (const xi of [0, 1]) for (const w of walks) { const x = p[xi], y = p[1 - xi];
    const x2 = w.reduce((a, t) => mm[t][a], x); if (x2 !== h) continue; const y2 = w.reduce((a, t) => mm[t][a], y); const r = T[h][y2]; if (!r) continue;
    const setup = [...w, r.setup].filter(Boolean).join(' '); const n = mk(setup, xi === 0 ? r.b : r.f); if (cycOf(n) !== p) throw new Error('bad ' + p + n);
    out.push({ h, x, turns: w.join(' '), level: w.length, setup, notation: n, count: cnt(n), setupLen: setup ? setup.split(' ').length : 0 }); }
  return out; }
let seed = 11; const rnd = () => ((seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff) / 2147483648);
const freq = Object.fromEntries(PAIRS.map((p) => [p, 0]));
for (let i = 0; i < 3000; i++) { const t = cornerMemoFrom(bldPlan(randomScramble(25, rnd)).state, 'C').map((x) => x.letter); for (let j = 0; j + 1 < t.length; j += 2) if (t[j] + t[j + 1] in freq) freq[t[j] + t[j + 1]]++; }
const RULE = Object.fromEntries(pairRule.map((r) => [r.pair, r])); const INV = Object.fromEntries(pairINV.map((r) => [r.pair, r]));
const per = (f) => (PAIRS.reduce((a, p) => a + f(p) * freq[p], 0) / 3000).toFixed(1);
console.log('rule now', per((p) => RULE[p].count), '| rule + INV', per((p) => (INV[p] ? INV[p].count : RULE[p].count)));
const best = (p, hs, t) => opts(p, hs, t).reduce((a, b) => (!a || b.count < a.count ? b : a), null);
for (const [name, hs] of [['old 5', [...'BDFKQ']], ['7', HS]]) for (const t of [0, 1, 2]) { const miss = PAIRS.filter((p) => !best(p, hs, t)).length; console.log(name, 'turns<=' + t, 'missing', miss, 'moves', per((p) => (best(p, hs, t) || RULE[p]).count)); }
// door letters per helper
for (const h of HS) console.log('door', h, TURNS.flatMap((t) => LET.filter((l) => mm[t][l] === h).map((l) => l + ':' + t)).join(' '));
export { opts, PAIRS, RULE, INV, freq, T, mm, TURNS, HS, cnt, per };
