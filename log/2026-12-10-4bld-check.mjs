// Checks the facts in docs/4bld-guide.md on the 4x4 simulator (js/cube-nxn.js).
//   node log/2026-12-10-4bld-check.mjs            quick checks (a few seconds), prints ALL OK
//   node log/2026-12-10-4bld-check.mjs --search   also re-runs the commutator search and the coverage tables (about a minute)
// "Pieces" are tracked by identity (a sticker's home position), so wings and centres are told apart.
import { solvedCube, applyAlg, changedStickers } from '../js/cube-nxn.js';
import { pairRule } from '../data/pair-rule.js';
import { threeStyleOurs } from '../data/three-style-ours.js';
import { OLL_PARITY_PURE } from '../data/four-by-four.js';
import { SPEFFZ } from './three-style-lib.mjs';

const fails = []; const ok = (n, c) => { if (!c) fails.push(n); };
const C = solvedCube(4); const N = C.length;
const key = (s) => `${s.p.join()}|${s.n.join()}`; const IDX = new Map(C.map((s, i) => [key(s), i]));
const TAG = C.map((s, i) => ({ ...s, colour: i }));
const permOf = (alg) => { const o = new Uint8Array(N); for (const s of applyAlg(TAG, alg)) o[s.colour] = IDX.get(key(s)); return o; }; // o[start] = end
const hard = (p) => p.filter((v) => Math.abs(v) === 3).length; // 1 centre, 2 wing, 3 corner
const kindS = C.map((s) => hard(s.p)); const posS = C.map((s) => s.p.join());

// ---- piece-level facts: which pieces move, and the permutation of each kind
function pieces(alg) {
  const p = permOf(alg); const res = {};
  for (const [kind, name] of [[3, 'corners'], [2, 'wings'], [1, 'centres']]) {
    const next = new Map(); for (let i = 0; i < N; i++) if (kindS[i] === kind) next.set(posS[i], posS[p[i]]);
    const seen = new Set(); let swaps = 0, moved = 0; const cycles = [];
    for (const s of next.keys()) { if (seen.has(s)) continue; let len = 0, x = s; while (!seen.has(x)) { seen.add(x); len++; x = next.get(x); } if (len > 1) { moved += len; swaps += len - 1; cycles.push(len); } }
    res[name] = { moved, odd: swaps % 2 === 1, cycles: cycles.sort() };
  }
  return res;
}
const colourStickers = (alg) => { const k = { 3: 0, 2: 0, 1: 0 }; for (const s of changedStickers(applyAlg(C, alg))) k[hard(s.p)]++; return { corners: k[3], wings: k[2], centres: k[1] }; };

// 1. every corner commutator of the owner's pair rule and of the 3-Style (ours) table moves three corners and nothing else on a 4x4
for (const [name, rows] of [['pair rule', pairRule], ['3-Style (ours)', threeStyleOurs]]) {
  let pure = 0; for (const r of rows) { const a = pieces(r.moves); if (a.corners.moved === 3 && a.wings.moved === 0 && a.centres.moved === 0) pure++; }
  ok(`${name}: all 378 corner commutators move only 3 corners on a 4x4`, pure === rows.length && rows.length === 378);
  console.log(`${name}: ${pure} of ${rows.length} corner commutators move exactly three corners and nothing else on a 4x4`);
}

// 2. parity of single turns (by piece), and the link between the parities
{ const t = (a) => pieces(a);
  for (const m of ['U', 'R', 'F']) { const x = t(m); ok(`${m}: corners odd, wings even, centres odd`, x.corners.odd && !x.wings.odd && x.centres.odd); }
  for (const m of ['2U', '2R', '2F']) { const x = t(m); ok(`${m}: corners even, wings odd, centres even`, !x.corners.odd && x.wings.odd && !x.centres.odd); }
  let seed = 5; const rnd = () => ((seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff) / 2147483648);
  const MV = ['R', 'U', 'F', 'L', 'D', 'B', '2R', '2U', '2F', '2L', '2D', '2B']; const combos = new Set(); let same = 0;
  for (let i = 0; i < 400; i++) { const a = Array.from({ length: 12 }, () => MV[Math.floor(rnd() * 12)] + ['', "'", '2'][Math.floor(rnd() * 3)]).join(' '); const x = t(a); if (x.corners.odd === x.centres.odd) same++; combos.add(`${x.corners.odd}/${x.wings.odd}`); }
  ok('corner parity equals centre parity (by piece) in 400 of 400 random sequences', same === 400);
  ok('corner parity and wing parity are independent (all four combinations seen)', combos.size === 4);
  console.log('single outer quarter turn: corners odd, wings even, centres odd; inner slice quarter turn: wings odd only'); }

// 3. wing swap algorithms: exactly two wings, no corners, nothing visible on the centres
const GARRON = "2R' U2 2R2 U2 2R U2 2R U2 2R2 2L U2 2R' U2 2R U2 2L' U2"; // Lucas Garron's wing parity with r = 2R, l = 2L
for (const [name, a] of [['pure OLL parity', OLL_PARITY_PURE], ['Garron wing parity', GARRON]]) {
  const x = pieces(a); const c = colourStickers(a);
  ok(`${name}: swaps exactly two wings and moves no corner`, x.wings.moved === 2 && x.corners.moved === 0);
  ok(`${name}: no centre sticker changes colour`, c.centres === 0 && c.corners === 0);
  console.log(`${name}: wings moved ${x.wings.moved}, corners ${x.corners.moved}, centre pieces ${x.centres.moved} (same-colour, nothing visible)`); }
// 3b. a 3x3 corner swap (Ra, T) also swaps two pairs of wings on a 4x4
for (const [name, a] of [["Ra", "R U R' F' R U2 R' U2 R' F R U R U2 R' U'"], ['T', "R U R' U' R' F R2 U' R' U' R U R' F'"]]) {
  const x = pieces(a); ok(`${name}: swaps two corners and two pairs of wings`, x.corners.moved === 2 && x.wings.moved === 4 && x.wings.cycles.join() === '2,2');
  console.log(`${name}: corners ${x.corners.moved}, wings ${x.wings.moved} in cycles ${x.wings.cycles.join('+')}`); }

// 4. lettering: Speffz letters from the corner stickers. centre X = the centre piece next to corner sticker X on its face;
//    wing X = the wing next to X's corner on the edge that runs away from X's face (the edge perpendicular to the face)
const AX = { R: [0, 3], L: [0, -3], U: [1, 3], D: [1, -3], F: [2, 3], B: [2, -3] };
const letterInfo = (letter) => { const name = SPEFFZ[letter]; const corner = [0, 0, 0]; for (const f of name) corner[AX[f][0]] = AX[f][1];
  const axis = AX[name[0]][0]; const centre = corner.map((v, i) => (i === axis ? v : Math.sign(v))); const wing = corner.map((v, i) => (i === axis ? Math.sign(v) : v)); return { centre: centre.join(), wing: wing.join(), name }; };
const LETTERS = Object.keys(SPEFFZ); const centreLetter = new Map(), wingLetter = new Map();
for (const l of LETTERS) { const i = letterInfo(l); centreLetter.set(i.centre, l); wingLetter.set(i.wing, l); }
ok('centre lettering is a bijection onto the 24 centre pieces', centreLetter.size === 24 && [...centreLetter.keys()].every((p) => hard(p.split(',').map(Number)) === 1));
ok('wing lettering is a bijection onto the 24 wings', wingLetter.size === 24 && [...wingLetter.keys()].every((p) => hard(p.split(',').map(Number)) === 2));
console.log(`lettering ok: wing C is at ${letterInfo('C').wing}, wing M at ${letterInfo('M').wing}, centre J at ${letterInfo('J').centre}`);
const cycleLetters = (alg, kind) => { const p = permOf(alg); const next = new Map(); for (let i = 0; i < N; i++) if (kindS[i] === kind && p[i] !== i) next.set(posS[i], posS[p[i]]); const L = kind === 2 ? wingLetter : centreLetter; const start = [...next.keys()][0]; const out = [L.get(start)]; let x = next.get(start); while (x !== start) { out.push(L.get(x)); x = next.get(x); } return out.join(' > '); };

// 5. the toolkit: shapes of pure 3-cycles
const WING_BASES = ["[R , U 2R U']", "[R , U 2R' U']", "[R , U 2R2 U']"]; const CENTRE_BASES = ["[R , 2U 2R 2U']", "[R , 2U 2R' 2U']", "[R , 2U 2R2 2U']"];
const inv = (s) => s.split(' ').reverse().map((m) => (m.endsWith("'") ? m.slice(0, -1) : m.endsWith('2') ? m : `${m}'`)).join(' ');
const expand = (t) => { const [a, b] = t.slice(1, -1).split(' , '); return `${a} ${b} ${inv(a)} ${inv(b)}`; };
for (const [kindName, kind, list] of [['wing', 2, WING_BASES], ['centre', 1, CENTRE_BASES]]) for (const b of list) {
  const x = pieces(expand(b)); const moved = kind === 2 ? x.wings.moved : x.centres.moved; const others = (kind === 2 ? x.centres.moved : x.wings.moved) + x.corners.moved;
  ok(`${b} is a pure ${kindName} 3-cycle`, moved === 3 && others === 0);
  console.log(`${b.padEnd(22)} ${kindName} cycle ${cycleLetters(expand(b), kind)}`); }

if (process.argv.includes('--search')) {
  const base = ['R', 'U', 'D', 'F', '2R', '2U', '2D', '2F'].flatMap((f) => ['', "'", '2'].map((a) => f + a)).map((name) => ({ name, p: permOf(name) }));
  const invp = (p) => { const q = new Uint8Array(N); for (let i = 0; i < N; i++) q[p[i]] = i; return q; };
  const then = (x, y) => { const z = new Uint8Array(N); for (let i = 0; i < N; i++) z[i] = y[x[i]]; return z; };
  const seqs = (maxLen) => { let cur = [{ name: '', p: Uint8Array.from({ length: N }, (_, i) => i), last: '' }]; const all = [];
    for (let L = 1; L <= maxLen; L++) { const nx = []; for (const c of cur) for (const b of base) { const face = b.name.replace(/['2]/g, ''); if (face === c.last) continue; const q = { name: (c.name + ' ' + b.name).trim(), p: then(c.p, b.p), last: face }; nx.push(q); all.push(q); } cur = nx; } return all; };
  const A = seqs(2), B = seqs(3); for (const s of [...A, ...B]) s.inv = invp(s.p);
  const found = { 2: new Map(), 1: new Map() };
  for (const a of A) for (const b of B) {
    const c = then(then(then(a.p, b.p), a.inv), b.inv); const m = { 1: new Set(), 2: new Set(), 3: new Set() };
    for (let i = 0; i < N; i++) if (c[i] !== i) m[kindS[i]].add(posS[i]);
    if (m[3].size === 0 && ((m[2].size === 3 && m[1].size === 0) || (m[1].size === 3 && m[2].size === 0))) { const kind = m[2].size === 3 ? 2 : 1; const sig = c.join(); if (!found[kind].has(sig)) found[kind].set(sig, { alg: `[${a.name} , ${b.name}]`, p: c }); }
  }
  console.log(`search: ${found[2].size} distinct pure wing 3-cycles, ${found[1].size} pure centre 3-cycles, all with 8-move commutators`);
  ok('536 pure wing 3-cycles at 8 moves', found[2].size === 536); ok('636 pure centre 3-cycles at 8 moves', found[1].size === 636);
  // coverage: [setup : base] with setups of up to 3 turns of R U D F
  const OUT = ['R', 'U', 'D', 'F'].flatMap((f) => ['', "'", '2'].map((a) => f + a)); const bp = Object.fromEntries(OUT.map((m) => [m, permOf(m)]));
  const setups = [{ n: 0, p: Uint8Array.from({ length: N }, (_, i) => i), face: '' }]; let cur = setups.slice();
  for (let L = 1; L <= 3; L++) { const nx = []; for (const c of cur) for (const m of OUT) { if (m[0] === c.face) continue; const q = { n: L, p: then(c.p, bp[m]), face: m[0] }; nx.push(q); setups.push(q); } cur = nx; }
  for (const [kind, label, bufferLetter] of [[2, 'wings', 'C'], [1, 'centres', 'J'], [1, 'centres', 'M'], [1, 'centres', 'A'], [1, 'centres', 'Q']]) {
    const bases = [...found[kind].values()]; const slots = [...new Set(C.filter((s, i) => kindS[i] === kind).map((s) => s.p.join()))];
    const buf = (kind === 2 ? letterInfo(bufferLetter).wing : letterInfo(bufferLetter).centre); const best = new Map();
    for (const s of setups) { const si = invp(s.p); for (const b of bases) { const c = then(then(s.p, b.p), si); const nxt = new Map(); for (let i = 0; i < N; i++) if (kindS[i] === kind && c[i] !== i) nxt.set(posS[i], posS[c[i]]);
      if (!nxt.has(buf)) continue; const x = nxt.get(buf), y = nxt.get(x); const k = `${x}>${y}`; const len = 2 * s.n + 8; if (!best.has(k) || len < best.get(k)) best.set(k, len); } }
    const total = (slots.length - 1) * (slots.length - 2); const mean = [...best.values()].reduce((a, v) => a + v, 0) / best.size;
    console.log(`${label}, buffer ${bufferLetter}: ${best.size} of ${total} ordered pairs (${(100 * best.size / total).toFixed(0)}%), mean ${mean.toFixed(1)} moves`);
    ok(`${label} buffer ${bufferLetter} coverage recorded in the guide`, best.size === ({ C: 440, J: 394, M: 394, A: 366, Q: 314 })[bufferLetter]);
  }
}
console.log(fails.length ? `FAIL ${fails.length}\n${fails.slice(0, 10).join('\n')}` : 'ALL OK');
