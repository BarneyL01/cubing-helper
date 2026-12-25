// Short pure 3-cycles for the 4x4 blind drills' scrambles (2026-12-25): for every ordered pair of letters (a, b) and each type,
// the shortest commutator found of the form [S : [P , Q]] (S 0-2 moves, P one move or "x y x'", Q one move; moves R L U D F B and
// the inner slices 2R 2L 2U 2D 2F 2B) that does exactly what solving the pair does: the piece in the buffer goes to a, a's to b,
// b's to the buffer, nothing else moves (wings: corners and every other wing exactly; x-centres: colours). Not shown on the pages
// as algorithms to learn: only used to make short scrambles. --write writes data/four-bld-comms.js. Checks: every entry re-run.
//   node log/2026-12-25-4bld-comms.mjs [--write]
import { writeFileSync } from 'node:fs';
import { solvedCube, applyAlg, invertAlg, faceOf } from '../js/cube-nxn.js';
import { WING, XC, LETTERS, cancel } from '../js/four-bld.js';
import { R2, U2 } from '../data/four-bld.js';
const S0 = solvedCube(4);
const key = (p, n) => `${p.join()}|${n.join()}`;
const SLOT = new Map(S0.map((s, i) => [key(s.p, s.n), i]));
const N = S0.length;
const kindOf = (p) => { const o = p.filter((v) => Math.abs(v) === 3).length; return o === 3 ? 'corner' : o === 2 ? 'wing' : 'xcentre'; };
const KIND = S0.map((s) => kindOf(s.p));
const COLOUR = S0.map((s) => s.colour);
const FACE = S0.map((s) => faceOf(s.n));
// a move as a permutation: m[i] = slot where the sticker now at slot i goes
const permOf = (alg) => { const s = applyAlg(S0.map((x, i) => ({ ...x, id: i })), alg); const m = new Array(N); for (const x of s) m[x.id] = SLOT.get(key(x.p, x.n)); return m; };
const comp = (a, b) => a.map((x) => b[x]); // a then b
const inv = (a) => { const r = new Array(N); a.forEach((x, i) => (r[x] = i)); return r; };
const BASE = ['R', 'L', 'U', 'D', 'F', 'B', '2R', '2L', '2U', '2D', '2F', '2B'];
const MOVES = BASE.flatMap((m) => [m, `${m}'`, `${m}2`]);
const MP = Object.fromEntries(MOVES.map((m) => [m, permOf(m)]));
const axis = (m) => ({ R: 0, L: 0, U: 1, D: 1, F: 2, B: 2 })[m.replace(/^2/, '')[0]];
const seqPerm = (moves) => moves.reduce((p, m) => comp(p, MP[m]), [...Array(N).keys()]);
const lettered = { wings: LETTERS.map((l) => SLOT.get(key(WING[l].p, WING[l].n))), xcentres: LETTERS.map((l) => SLOT.get(key(XC[l].p, XC[l].n))) };
const letterOfSlot = { wings: new Map(lettered.wings.map((s, i) => [s, LETTERS[i]])), xcentres: new Map(lettered.xcentres.map((s, i) => [s, LETTERS[i]])) };
// lettered wing stickers always land on lettered wing slots
for (const m of MOVES) for (const s of lettered.wings) if (!letterOfSlot.wings.has(MP[m][s])) throw new Error('lettered wings not closed under ' + m);
// is this effect a pure 3-cycle of the type? returns [x, y, z] slots of lettered stickers with p[x] = y, p[y] = z, p[z] = x
function pure3(p, type) {
  const moved = []; for (let i = 0; i < N; i++) if (p[i] !== i) moved.push(i);
  if (type === 'wings') {
    if (moved.some((i) => KIND[i] !== 'wing') || moved.length !== 6) return null;
  } else {
    // wings and corners exactly fixed; x-centres: after the move, the colour at each slot must be its face except 3 spots
    if (moved.some((i) => KIND[i] !== 'xcentre')) return null;
    if (moved.length !== 3) return null; // exact 3-cycle of pieces (simplest; enough for scrambles)
  }
  const L = moved.filter((i) => letterOfSlot[type].has(i)); if (L.length !== 3) return null;
  const [x] = L; const y = p[x], z = p[y]; if (p[z] !== x) return null;
  return [x, y, z];
}
const best = { wings: new Map(), xcentres: new Map() }; // "x,y,z" (rotated so the smallest first) -> { P, Q, len }
const norm = (t) => { const i = t.indexOf(Math.min(...t)); return [t[i], t[(i + 1) % 3], t[(i + 2) % 3]].join(); };
const Ps = [...MOVES.map((m) => [m]), ...MOVES.flatMap((a) => MOVES.filter((b) => axis(b) !== axis(a)).map((b) => [a, b, invertAlg(a)]))];
let tried = 0;
for (const P of Ps) { const pp = seqPerm(P), pi = inv(pp);
  for (const Q of MOVES) { if (P.length === 1 && axis(P[0]) === axis(Q)) continue; tried++;
    const qp = MP[Q]; const c = comp(comp(comp(pp, qp), pi), inv(qp));
    for (const type of ['wings', 'xcentres']) { const t = pure3(c, type); if (!t) continue;
      const k = norm(t); const len = 2 * P.length + 2; const cur = best[type].get(k);
      if (!cur || len < cur.len) best[type].set(k, { P: P.join(' '), Q, len, t }); } } }
console.log(`commutators tried ${tried}; distinct 3-cycles: wings ${best.wings.size}, x-centres ${best.xcentres.size}`);
// conjugates: S of 0-2 moves
const Ss = [[], ...MOVES.map((m) => [m]), ...MOVES.flatMap((a) => MOVES.filter((b) => axis(b) !== axis(a)).map((b) => [a, b]))];
const out = { wings: {}, xcentres: {} };
for (const type of ['wings', 'xcentres']) {
  const buf = type === 'wings' ? R2.buffer : U2.buffer;
  const slotOf = (l) => lettered[type][LETTERS.indexOf(l)];
  const want = new Map(); // norm triple -> pair
  for (const a of LETTERS) for (const b of LETTERS) if (a !== b && a !== buf && b !== buf) want.set(norm([slotOf(buf), slotOf(a), slotOf(b)]), a + b);
  for (const S of Ss) { const sp = seqPerm(S), si = inv(sp);
    for (const c of best[type].values()) { const tt = c.t.map((x) => si[x]); if (!tt.every((x) => letterOfSlot[type].has(x))) continue;
      const pair = want.get(norm(tt)); if (!pair) continue;
      // conj effect: Sinv[x] -> Sinv[y] -> Sinv[z]; we need buffer -> a -> b in that direction
      const i = tt.indexOf(slotOf(buf)); if (i < 0) continue;
      if (tt[(i + 1) % 3] !== slotOf(pair[0])) continue;
      const comm = `[${c.P} , ${c.Q}]`; const notation = S.length ? `[${S.join(' ')} : ${comm}]` : comm;
      const moves = cancel(`${S.join(' ')} ${c.P} ${c.Q} ${invertAlg(c.P)} ${invertAlg(c.Q)} ${invertAlg(S.join(' '))}`.trim());
      const len = moves.split(' ').length; const cur = out[type][pair];
      if (!cur || len < cur.len) out[type][pair] = { notation, moves, len }; } }
}
// checks: every pair found and correct on the full simulator
const fails = [];
for (const type of ['wings', 'xcentres']) {
  const buf = type === 'wings' ? R2.buffer : U2.buffer; const T = type === 'wings' ? WING : XC;
  for (const a of LETTERS) for (const b of LETTERS) { if (a === b || a === buf || b === buf) continue; const e = out[type][a + b];
    if (!e) { fails.push(`${type} ${a}${b} missing`); continue; }
    const s = applyAlg(S0, e.moves); const at = (l) => s.find((x) => key(x.p, x.n) === key(T[l].p, T[l].n)).home;
    const ok = at(a) === key(T[buf].p, T[buf].n) && at(b) === key(T[a].p, T[a].n) && at(buf) === key(T[b].p, T[b].n)
      && s.filter((x) => x.home !== key(x.p, x.n)).length === (type === 'wings' ? 6 : 3);
    if (!ok) fails.push(`${type} ${a}${b} wrong`); } }
const mean = (type) => (Object.values(out[type]).reduce((s, e) => s + e.len, 0) / Object.keys(out[type]).length).toFixed(1);
console.log(`pairs: wings ${Object.keys(out.wings).length}/506 (mean ${mean('wings')} moves), x-centres ${Object.keys(out.xcentres).length}/506 (mean ${mean('xcentres')} moves)`);
if (process.argv.includes('--write') && !fails.length) {
  const strip = (o) => Object.fromEntries(Object.entries(o).sort().map(([k, v]) => [k, v.moves]));
  writeFileSync(new URL('../data/four-bld-comms.js', import.meta.url), `// GENERATED by log/2026-12-25-4bld-comms.mjs --write. Do not edit by hand.\n// For the 4x4 blind drills' scrambles only: for each ordered pair, a short sequence that does what solving the pair does (buffer ->\n// 1st -> 2nd), nothing else. Not algorithms to learn.\nexport const COMMS4 = ${JSON.stringify({ wings: strip(out.wings), xcentres: strip(out.xcentres) })};\n`);
  console.log('wrote data/four-bld-comms.js'); }
console.log(fails.length ? `FAIL (${fails.length})\n${fails.slice(0, 10).join('\n')}` : 'ALL OK');
