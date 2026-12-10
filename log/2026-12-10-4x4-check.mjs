// Checks js/cube-nxn.js and every 4x4 algorithm and claim in data/four-by-four.js (4x4 pages).
//   node log/2026-12-10-4x4-check.mjs     prints facts and ALL OK
import { solvedCube, applyAlg, isSolved, changedStickers, keyOf, invertAlg } from '../js/cube-nxn.js';
import * as S3 from '../js/cube-sim.js';
import { CENTRE_MOVES, PAIR, FLIP, OLL_PARITY, PLL_PARITY, PLL_PARITY_AFTER, OLL_PARITY_PURE, WING_CYCLE, MEYER_LEFT_SAFE, MEYER_LEFT_BREAKS,
  MEYER_BOTTOM_SAFE, MEYER_BOTTOM_BREAKS, MEYER_INSERT_R, MEYER_INSERT_F, MEYER_INSERT_FR, MEYER_TO_ROUX } from '../data/four-by-four.js';
const fails = []; const ok = (n, c) => { if (!c) fails.push(n); };
let seed = 44; const rnd = () => ((seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff) / 2147483648);
const randAlg = (faces, n) => Array.from({ length: n }, () => faces[Math.floor(rnd() * faces.length)] + ['', "'", '2'][Math.floor(rnd() * 3)]).join(' ');
const FACE = { '0,1,0': 'U', '0,-1,0': 'D', '0,0,1': 'F', '0,0,-1': 'B', '1,0,0': 'R', '-1,0,0': 'L' };
const C = solvedCube(4);

// 1. N = 3 agrees with the 3x3 simulator
for (let i = 0; i < 300; i++) {
  const a = randAlg(['R', 'L', 'U', 'D', 'F', 'B', 'x', 'y', 'z'], 20);
  const n = new Map(applyAlg(solvedCube(3), a, 3).map((s) => [`${s.p.map((v) => v / 2).join()}|${s.n.join()}`, s.colour]));
  ok(`3x3 agrees ${a}`, S3.applyAlg(S3.solvedCube(), a).every((s) => n.get(`${s.p.join()}|${s.n.join()}`) === s.colour));
}
// 2. 4x4 basics
ok('96 stickers', C.length === 96);
for (const m of ['R', 'Rw', '2R', 'U', 'Uw', '2U', 'x', 'y', 'z', 'F', 'Fw', 'L', 'Lw', 'D', 'Dw', 'B', 'Bw']) ok(`${m} x4`, isSolved(applyAlg(C, `${m} ${m} ${m} ${m}`)));
const same = (a, b) => { const m = new Map(applyAlg(C, a).map((s) => [keyOf(s), s.colour])); return applyAlg(C, b).every((s) => m.get(keyOf(s)) === s.colour); };
ok('Rw = R 2R', same('Rw', 'R 2R')); ok("x = Rw Lw'", same('x', "Rw Lw'")); ok('Uw = U 2U', same('Uw', 'U 2U'));
{ const a = randAlg(['R', 'Rw', 'U', 'Uw', 'F', 'Fw', '2R', 'x', 'y'], 30); ok('alg then inverse', isSolved(applyAlg(applyAlg(C, a), invertAlg(a)))); }

// 3. centre moves: which centre pieces change (described as seen), and nothing on other centres
const isCentre = (s) => s.p.filter((v) => Math.abs(v) === 3).length === 1;
const cell = (s) => { const f = FACE[s.n.join()]; const [x, y, z] = s.p;
  if (f === 'U') return `U ${z < 0 ? 'back' : 'front'}-${x < 0 ? 'left' : 'right'}`;
  if (f === 'F') return `F ${y > 0 ? 'top' : 'bottom'}-${x < 0 ? 'left' : 'right'}`; return `${f} other`; };
const centreChange = (a) => applyAlg(C, a).filter(isCentre).filter((s) => s.colour !== FACE[s.n.join()]).map(cell).sort().join(', ');
const EXPECT = ["F top-right, U front-left", "F bottom-right, F top-right, U back-left, U front-left", "F bottom-right, F top-right, U back-right, U front-right"];
CENTRE_MOVES.forEach((m, i) => { const got = centreChange(m.alg); console.log(`centre move ${m.alg}: ${got}`); ok(`centre move ${m.alg}`, got === EXPECT[i]); });

// 3b. Meyer: the centre moves keep the left and right centres and the left block (the left layer below its top row)
for (const m of CENTRE_MOVES) { const st = applyAlg(C, m.alg);
  ok(`${m.alg} keeps the left block`, st.filter((x) => x.p[0] === -3 && x.p[1] < 3).every((x) => x.colour === FACE[x.n.join()]));
  ok(`${m.alg} keeps the left and right centres`, st.filter((x) => isCentre(x) && x.n[0] !== 0).every((x) => x.colour === FACE[x.n.join()])); }
ok('the Reduction pairing move breaks the left block (so Meyer needs another way)', !applyAlg(C, PAIR).filter((x) => x.p[0] === -3 && x.p[1] < 3).every((x) => x.colour === FACE[x.n.join()]));
// 4. edges: wings (edge halves) = stickers with two coordinates at ±3
const isWing = (s) => s.p.filter((v) => Math.abs(v) === 3).length === 2;
const slotOf = (s) => s.p.map((v) => (Math.abs(v) === 1 ? 'm' : v)).join();
const unpaired = (st) => { const g = new Map(); for (const s of st.filter(isWing)) { const k = slotOf(s) + '|' + s.n.join(); if (!g.has(k)) g.set(k, new Set()); g.get(k).add(s.colour); }
  return [...new Set([...g.entries()].filter(([, v]) => v.size > 1).map(([k]) => k.split('|')[0]))].sort().join(' '); };
const centresOk = (st) => st.filter(isCentre).every((s) => s.colour === FACE[s.n.join()]);
const FRONT_SLOTS = '-3,m,3 3,m,3';
ok('PAIR keeps centres', centresOk(applyAlg(C, PAIR)) && centresOk(applyAlg(C, invertAlg(PAIR))));
ok('PAIR case: only the two front side slots unpaired', unpaired(applyAlg(C, invertAlg(PAIR))) === FRONT_SLOTS);
ok('FLIP keeps every pair paired', unpaired(applyAlg(C, FLIP)) === '' && centresOk(applyAlg(C, FLIP)));
// the PAIR case looks like: top halves of the front-left and front-right slots are the same edge, same colours showing
const look = (st) => { const at = (p, n) => st.find((s) => s.p.join() === p.join() && s.n.join() === n.join()).colour;
  return { flU: at([-3, 1, 3], [0, 0, 1]) + at([-3, 1, 3], [-1, 0, 0]), frU: at([3, 1, 3], [0, 0, 1]) + at([3, 1, 3], [1, 0, 0]),
    flD: at([-3, -1, 3], [0, 0, 1]) + at([-3, -1, 3], [-1, 0, 0]), frD: at([3, -1, 3], [0, 0, 1]) + at([3, -1, 3], [1, 0, 0]) }; };
{ const l = look(applyAlg(C, invertAlg(PAIR))); console.log('pair case', l); ok('pair case: top halves look the same', l.flU === l.frU); }
// last two edges: every arrangement of the front-left / front-right halves (reachable keeping all else reduced) is solved by
// PAIR when the two top halves look the same, else by FLIP then PAIR
const GEN = { A: PAIR, F: FLIP, G: "L' U' L F' L F L'", D: "Dw R U R' F R' F' R Dw'", U: 'U' };
const moves = Object.fromEntries(Object.entries(GEN).flatMap(([k, a]) => [[k, a], [k + "'", invertAlg(a)]]));
const frontKey = (st) => Object.values(look(st)).join(';');
const seen = new Set([frontKey(C)]); let frontier = [C]; const cases = [];
for (let d = 0; d < 6; d++) { const nx = [];
  for (const st of frontier) for (const a of Object.values(moves)) { const t = applyAlg(st, a); if (!centresOk(t)) continue; const u = unpaired(t); if (u && u !== FRONT_SLOTS) continue;
    const k = frontKey(t); if (seen.has(k)) continue; seen.add(k); nx.push(t); if (u) cases.push(t); }
  frontier = nx; }
let byRule = 0;
for (const st of cases) { const l = look(st); const alg = l.flU === l.frU ? PAIR : `${FLIP} ${PAIR}`; if (unpaired(applyAlg(st, alg)) === '' && centresOk(applyAlg(st, alg))) byRule++; }
console.log(`last two edges: ${cases.length} cases, solved by the rule: ${byRule}`);
ok('last two edges: 16 cases, all by the rule', cases.length === 16 && byRule === 16);

// 5. parities (by colour; centres of one colour are alike)
const changedKinds = (a) => changedStickers(applyAlg(C, a));
{ const ch = changedKinds(OLL_PARITY);
  const top = (s) => s.p[1] === 3;
  ok('OLL parity: only top-layer pieces change, centres untouched', ch.every(top) && ch.every((s) => !isCentre(s)));
  const st = applyAlg(C, OLL_PARITY); const at = (p, n) => st.find((s) => s.p.join() === p.join() && s.n.join() === n.join()).colour;
  ok('OLL parity: the front top edge is flipped (both halves)', at([1, 3, 3], [0, 1, 0]) === 'F' && at([-1, 3, 3], [0, 1, 0]) === 'F');
  ok('OLL parity: the first two layers stay solved', st.filter((s) => s.p[1] < 3).every((s) => s.colour === FACE[s.n.join()]));
  // edge pairs on top whose top stickers are not white: exactly one (the front one), so an odd count of flipped edges becomes even
  const topEdgeTops = st.filter((s) => s.n[1] === 1 && s.p.filter((v) => Math.abs(v) === 3).length === 2);
  const flippedSlots = new Set(topEdgeTops.filter((s) => s.colour !== 'U').map(slotOf));
  ok('OLL parity: exactly one top edge pair flipped', flippedSlots.size === 1 && flippedSlots.has('m,3,3'));
  console.log('OLL parity changes', ch.length, 'stickers'); }
{ const ch = changedKinds(`${PLL_PARITY} ${PLL_PARITY_AFTER}`);
  console.log('PLL parity + U2 changes', ch.map(keyOf).join(' '));
  ok('PLL parity + U2: only the front-top and back-top edges swap', ch.length === 4 && ch.every((s) => s.p[1] === 3 && Math.abs(s.p[0]) === 1 && Math.abs(s.p[2]) === 3)); }

// 6. Meyer: which moves keep the 1x3x4 block, in the two positions the video uses
const inLeft = (s) => s.p[0] === -3 && s.p[1] < 3; // left layer, bottom three rows
const inRight = (s) => s.p[0] === 3 && s.p[1] < 3;
const inBottomBack = (s) => s.p[1] === -3 && s.p[2] < 3; // bottom layer, back three rows
const keeps = (st, f) => st.filter(f).every((s) => s.colour === FACE[s.n.join()]);
for (const m of MEYER_LEFT_SAFE) for (const suf of ['', "'", '2']) ok(`left block kept by ${m}${suf}`, keeps(applyAlg(C, m + suf), inLeft));
for (const m of MEYER_LEFT_BREAKS) ok(`left block moved by ${m}`, !keeps(applyAlg(C, m), inLeft));
for (const m of MEYER_BOTTOM_SAFE) for (const suf of ['', "'", '2']) ok(`bottom-back block kept by ${m}${suf}`, keeps(applyAlg(C, m + suf), inBottomBack));
for (const m of MEYER_BOTTOM_BREAKS) ok(`bottom-back block moved by ${m}`, !keeps(applyAlg(C, m), inBottomBack));
for (let i = 0; i < 300; i++) {
  ok('random safe moves keep the left block', keeps(applyAlg(C, randAlg(MEYER_LEFT_SAFE, 25)), inLeft));
  ok('random safe moves keep the bottom-back block', keeps(applyAlg(C, randAlg(MEYER_BOTTOM_SAFE, 25)), inBottomBack));
}
// the video's insertion sandwiches and the flip keep the bottom-back block (and leave every centre alone) even though R alone would not
for (const [name, a] of [['R U\' R\'', MEYER_INSERT_R], ["F' U' F", MEYER_INSERT_F], ["F R U' R' F'", MEYER_INSERT_FR], ['FLIP', FLIP]]) {
  const st = applyAlg(C, a);
  ok(`${name} keeps the bottom-back block`, keeps(st, inBottomBack));
  ok(`${name} leaves the centres alone`, centresOk(st));
  console.log(`${name}: bottom-back block kept, centres untouched`);
}
ok("R U' R' keeps the left block but moves the right block", keeps(applyAlg(C, MEYER_INSERT_R), inLeft) && !keeps(applyAlg(C, MEYER_INSERT_R), inRight));
// "rotate down, x and then y": the bottom-back block ends on the left
{ const members = new Set(C.filter(inBottomBack).map((s) => s.home)); const where = applyAlg(C, MEYER_TO_ROUX).filter((s) => members.has(s.home));
  ok('x y takes the bottom-back block to the left block', where.every(inLeft) && where.length === C.filter(inLeft).length); }
// both parity algorithms leave the left and right blocks (and every centre) alone, so they can be used at the Meyer 3x3 stage
for (const [name, a] of [['OLL parity', OLL_PARITY], ['PLL parity + U2', `${PLL_PARITY} ${PLL_PARITY_AFTER}`]]) {
  const st = applyAlg(C, a);
  ok(`${name} keeps the left block`, keeps(st, inLeft)); ok(`${name} keeps the right block`, keeps(st, inRight)); ok(`${name} keeps the centres`, centresOk(st));
  console.log(`${name}: left and right blocks and centres kept`); }

// 7. block-safe tools for Meyer / Roux last six edges (parity and the edge 3-cycle)
const blocks = (st) => st.filter((x) => Math.abs(x.p[0]) === 3 && x.p[1] < 3).every((x) => x.colour === FACE[x.n.join()]);
{ const st = applyAlg(C, OLL_PARITY_PURE); const ch = changedStickers(st);
  console.log('pure OLL parity changes', ch.map(keyOf).join(' '));
  ok('pure OLL parity: only the front top edge pair flips (4 stickers), both blocks and corners kept', ch.length === 4 && ch.every((s) => s.p[1] === 3 && s.p[2] === 3 && Math.abs(s.p[0]) === 1) && blocks(st)); }
{ const st = applyAlg(C, `${PLL_PARITY} ${PLL_PARITY_AFTER}`); ok('PLL parity + U2 keeps both blocks', blocks(st)); }
{ const st = applyAlg(C, WING_CYCLE); const ch = changedStickers(st);
  ok('wing cycle: three edge halves only, left block kept', ch.every(isWing) && new Set(ch.map(slotOf)).size === 3 && st.filter((x) => x.p[0] === -3 && x.p[1] < 3).every((x) => x.colour === FACE[x.n.join()])); }
console.log(fails.length ? `FAIL ${fails.length}\n${fails.slice(0, 10).join('\n')}` : 'ALL OK');
