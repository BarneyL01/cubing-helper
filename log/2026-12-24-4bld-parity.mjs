// 4x4 blind sketch (2026-12-24): facts worked out with our own simulator (js/cube-nxn.js), no outside source.
// For each single move: the permutation parity of corners (8), wings (24) and x-centres (24); and the claim used on the
// 4x4 blind page: corner parity and wing parity are independent (a 2R turn changes wings only), so a 4x4 blind solve can
// have corner parity without wing parity and the other way round. Also: piece counts.
//   node log/2026-12-24-4bld-parity.mjs     prints ALL OK
import { solvedCube, applyAlg, faceOf } from '../js/cube-nxn.js';
import { orozcoCorners, OROZCO_TWIST } from '../data/orozco-corners.js';
import { OROZCO_PARITY_RUF } from '../data/orozco-mnemonics.js';
import { pairRule } from '../data/pair-rule.js';
import { expandBrackets } from '../js/algs.js';
const fails = []; const ok = (n, c) => { if (!c) fails.push(n); };
const kindOf = (p) => { const outer = p.filter((v) => Math.abs(v) === 3).length; return outer === 3 ? 'corner' : outer === 2 ? 'wing' : 'xcentre'; };
// piece = the set of stickers at one position; identify each piece by its home position
const start = solvedCube(4).map((s) => ({ ...s, id: s.p.join() }));
const POS = {}; for (const s of start) { const k = kindOf(s.p); (POS[k] ??= new Set()).add(s.p.join()); }
for (const k in POS) POS[k] = [...POS[k]];
ok('8 corners, 24 wings, 24 x-centres', POS.corner.length === 8 && POS.wing.length === 24 && POS.xcentre.length === 24);
const parity = (perm) => { const seen = new Set(); let odd = 0; for (const a of Object.keys(perm)) { if (seen.has(a)) continue; let len = 0, x = a; while (!seen.has(x)) { seen.add(x); x = perm[x]; len++; } if (len % 2 === 0) odd ^= 1; } return odd; };
function parities(alg) { const s = applyAlg(start, alg); const out = {};
  for (const k of ['corner', 'wing', 'xcentre']) { const perm = {}; for (const st of s) if (kindOf(st.p) === k) perm[st.id] = st.p.join(); out[k] = parity(perm); }
  return out; }
const rows = [];
for (const m of ['R', 'U', 'F', 'Rw', 'Uw', '2R', '2U', 'R2', '2R2', 'x', 'y']) { const p = parities(m); rows.push(`${m}: corners ${p.corner ? 'odd' : 'even'}, wings ${p.wing ? 'odd' : 'even'}, x-centres ${p.xcentre ? 'odd' : 'even'}`); }
console.log(rows.join('\n'));
const r = parities('R'), s2 = parities('2R');
ok('R: corners odd, wings even', r.corner === 1 && r.wing === 0);
ok('2R: corners even, wings odd', s2.corner === 0 && s2.wing === 1);
console.log(fails.length ? `FAIL\n${fails.join('\n')}` : 'ALL OK');
// wings can't be flipped in place: over 2,000 random 40-move scrambles, no wing ever sits in its home position with its stickers swapped
{ let seed = 5; const rnd = () => ((seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff) / 2147483648);
  const MOVES = ['R', 'L', 'U', 'D', 'F', 'B', 'Rw', 'Lw', 'Uw', 'Dw', 'Fw', 'Bw', '2R', '2U', '2F'].flatMap((m) => [m, m + "'", m + '2']);
  let flipped = 0, home = 0;
  for (let i = 0; i < 2000; i++) { const alg = Array.from({ length: 40 }, () => MOVES[Math.floor(rnd() * MOVES.length)]).join(' ');
    const s = applyAlg(start, alg);
    for (const st of s) if (kindOf(st.p) === 'wing' && st.id === st.p.join()) { home++; if (st.home !== `${st.p.join()}|${st.n.join()}`) flipped++; } }
  console.log(`wing stickers back in their home position: ${home}; of those on the wrong face (flipped): ${flipped}`);
  if (flipped) console.log('FAIL wings flipped'); }

// your 3x3 corner algorithms on a 4x4: every Orozco letter, the twist and all 378 picking-table commutators (rotation included)
// leave every wing and x-centre in place; the Ra parity algorithm does not (it moves wings)
{ const off = (alg) => { const o = { wing: 0, xcentre: 0 }; for (const st of applyAlg(solvedCube(4), alg)) { const k = kindOf(st.p); if (k !== 'corner' && st.colour !== faceOf(st.n)) o[k]++; } return o; };
  const clean = (alg) => { const o = off(alg); return o.wing === 0 && o.xcentre === 0; };
  ok('Orozco letters keep wings and centres', orozcoCorners.every((r) => clean(r.moves)));
  ok('Orozco twist keeps wings and centres', clean(expandBrackets(OROZCO_TWIST)));
  ok('picking table keeps wings and centres', pairRule.every((r) => clean(r.rotation ? `${r.rotation} ${r.movesSeen} ${r.rotationBack}` : r.moves)));
  const ra = off(OROZCO_PARITY_RUF); ok('Ra parity moves wings', ra.wing > 0);
  console.log(`Ra on a 4x4: ${ra.wing} wing stickers and ${ra.xcentre} x-centre stickers out of place`);
  console.log(fails.length ? `FAIL\n${fails.join('\n')}` : 'ALL OK (corners)'); }
