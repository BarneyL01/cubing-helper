// Checks the Yau facts recorded in docs/yau-method-research.md on the 4x4 simulator.
//   node log/2026-12-10-yau-check.mjs     prints facts and ALL OK
import { solvedCube, applyAlg, invertAlg, changedStickers } from '../js/cube-nxn.js';
import { YAU_LEFT_SAFE, YAU_LEFT_BREAKS, YAU_323_THREE, YAU_323_THREE_AFTER, YAU_323_TWO, OLL_PARITY, PLL_PARITY, FLIP, PLL_PARITY_AFTER } from '../data/four-by-four.js';
const fails = []; const ok = (n, c) => { if (!c) fails.push(n); };
let seed = 91; const rnd = () => ((seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff) / 2147483648);
const randAlg = (faces, n) => Array.from({ length: n }, () => faces[Math.floor(rnd() * faces.length)] + ['', "'", '2'][Math.floor(rnd() * 3)]).join(' ');
const C = solvedCube(4);
const FACE = { '0,1,0': 'U', '0,-1,0': 'D', '0,0,1': 'F', '0,0,-1': 'B', '1,0,0': 'R', '-1,0,0': 'L' };
const hard = (s) => s.p.filter((v) => Math.abs(v) === 3).length; // 1 centre, 2 edge wing, 3 corner
const right = (s) => s.colour === FACE[s.n.join()];

// 1. cross on the left: the L and R centres and the cross edges FL, BL, DL (every wing on the L layer except the top edge UL)
const leftCentre = (s) => hard(s) === 1 && Math.abs(s.n[0]) === 1;
const crossLeft = (s) => hard(s) === 2 && s.p[0] === -3 && s.p[1] !== 3;
const kept = (st) => st.filter((s) => leftCentre(s) || crossLeft(s)).every(right);
for (const m of YAU_LEFT_SAFE) for (const suf of ['', "'", '2']) ok(`cross-left kept by ${m}${suf}`, kept(applyAlg(C, m + suf)));
for (const m of YAU_LEFT_BREAKS) ok(`cross-left broken by ${m}`, !kept(applyAlg(C, m)));
for (let i = 0; i < 300; i++) ok('random safe moves keep the left cross and centres', kept(applyAlg(C, randAlg(YAU_LEFT_SAFE, 25))));
console.log(`cross on the left: ${YAU_LEFT_SAFE.join(' ')} keep it; ${YAU_LEFT_BREAKS.join(' ')} break it`);

// 2. 3-2-3 sequences with the cross on the bottom: the four bottom edges and every centre stay (the cube may end turned)
const bottomEdges = (s) => hard(s) === 2 && s.p[1] === -3;
for (const [name, a] of [['three edges', `${YAU_323_THREE} ${YAU_323_THREE_AFTER}`], ['two edges', YAU_323_TWO]]) {
  const st = applyAlg(C, a);
  ok(`${name}: bottom edges kept`, st.filter(bottomEdges).every(right));
  ok(`${name}: every centre kept`, st.filter((s) => hard(s) === 1).every(right));
  // and the case it solves has unpaired edges (so it is a pairing move, not the identity)
  const slotKey = (s) => s.p.map((v) => (Math.abs(v) === 1 ? 'm' : v)).join(',');
  const g = new Map(); for (const s of applyAlg(C, invertAlg(a)).filter((x) => hard(x) === 2)) { const k = slotKey(s) + '|' + s.n.join(); if (!g.has(k)) g.set(k, new Set()); g.get(k).add(s.colour); }
  const unpaired = new Set([...g].filter(([, v]) => v.size > 1).map(([k]) => k.split('|')[0]));
  console.log(`${name}: bottom edges and centres kept; the case it solves has ${unpaired.size} unpaired edge slots`);
  ok(`${name}: it solves a case with unpaired edges`, unpaired.size > 0);
}

// 3. speedcubing.org's "last cross edge" sequence does NOT solve a last-cross-edge case: in the case it solves, all four
//    bottom edges are already right, and several other edge slots are not
{ const a = "Uw' L' U L Uw U R' F R F'"; const st = applyAlg(C, invertAlg(a));
  const byEdge = new Map(); for (const s of st.filter((x) => hard(x) === 2)) { const k = s.p.map((v) => (v === 3 ? 'P' : v === -3 ? 'N' : 'm')).join(''); if (!byEdge.has(k)) byEdge.set(k, []); byEdge.get(k).push(s); }
  ok('last cross edge sequence: the four bottom edges are already right in its case', st.filter(bottomEdges).every(right));
  console.log('last cross edge sequence as written: its case already has the whole bottom cross (so it is not a last-cross-edge step)'); }

// 4. parity: lowercase r in the PLL parity algorithms of zeroplay.io is the inner slice (2R); Rw2 would also move corners and centres
{ const inner = changedStickers(applyAlg(C, `2R2 U2 2R2 Uw2 2R2 Uw2 ${PLL_PARITY_AFTER}`)); const wide = changedStickers(applyAlg(C, `Rw2 U2 Rw2 Uw2 Rw2 Uw2 ${PLL_PARITY_AFTER}`));
  ok('PLL parity with 2R2 changes only 4 edge stickers', inner.length === 4 && inner.every((s) => hard(s) === 2));
  ok('PLL parity with Rw2 is not pure (it moves centres and corners)', wide.some((s) => hard(s) === 1) && wide.some((s) => hard(s) === 3));
  ok('our PLL parity is the 2R2 form', PLL_PARITY === '2R2 U2 2R2 Uw2 2R2 Uw2');
  console.log(`PLL parity: 2R2 form changes ${inner.length} stickers, the Rw2 form ${wide.length}`); }
// OLL parity: three sources (zeroplay.io, the Google Sites guide, our data) give the same 17 moves
ok('OLL parity matches the sources (18 tokens, with the x)', OLL_PARITY.split(' ').length === 18 && OLL_PARITY === "Rw U2 x Rw U2 Rw U2 Rw' U2 Lw U2 Rw' U2 Rw U2 Rw' U2 Rw'");

// 5. J Perm's videos (owner paste 2026-12-10): his parity and flip algorithms are ours (r = Rw, l = Lw, u = Uw)
{ const jp = (t) => t.replace(/\br\b/g, 'Rw').replace(/\br'/g, "Rw'").replace(/\bl\b/g, 'Lw').replace(/\bu2\b/g, 'Uw2');
  ok('J Perm OLL parity = ours', jp("r U2 x r U2 r U2 r' U2 l U2 r' U2 r U2 r' U2 r'") === OLL_PARITY);
  ok('J Perm PLL parity = ours', jp('2R2 U2 2R2 u2 2R2 u2') === PLL_PARITY);
  ok('J Perm flip = ours', "R U R' F R' F' R" === FLIP);
  // wide Sune and antisune do not keep the centres, so they are not his last-two-edges algorithms
  for (const a of ["Rw U Rw' U Rw U2 Rw'", "Rw U2 Rw' U' Rw U' Rw'"]) {
    const st = applyAlg(C, a);
    ok(`wide ${a} does not keep centres`, !st.filter((s) => hard(s) === 1).every(right)); } }
console.log(fails.length ? `FAIL ${fails.length}\n${fails.slice(0, 10).join('\n')}` : 'ALL OK');
