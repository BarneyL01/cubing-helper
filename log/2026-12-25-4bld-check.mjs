// 4x4 blind (U2 x-centres, r2 wings, Orozco corners): checks data/four-bld.js and js/four-bld.js in our own 4x4 simulator.
// 1. Letters: 24 wing and 24 x-centre stickers, all different spots; wing letters one per wing piece; A = UBr is solved by a
//    bare 2R2 with the buffer U; C (Ufr) by a bare U2 with the buffer A.
// 2. Every ordered pair of different non-buffer letters (with I/S and B/D traded when 2nd): wings: the pair's moves cycle
//    exactly buffer -> 1st -> 2nd and move nothing else (corners and x-centres back in place by colour; every other wing
//    home); x-centres: exactly buffer -> 1st -> 2nd as colours, nothing else visible. The same for J Perm's centre setups.
// 3. Parity: wing parity after one odd letter leaves only wings buffer/A swapped -> fixed; Ra + edge fix = only corners C,B swap.
// 4. 2,000 seeded random scrambles: memo -> execute (x-centres, wings, corners, parities) -> solved by colour.
//   node log/2026-12-25-4bld-check.mjs        prints ALL OK
import { solvedCube, applyAlg, faceOf, invertAlg } from '../js/cube-nxn.js';
import { WING, XC, LETTERS, wingMoves, xcentreMoves, plan4, solvedByColour, expand, scrambled, wingMemo, xcentreMemo, groupsOf } from '../js/four-bld.js';
import { R2, U2, CORNER_EDGE_FIX } from '../data/four-bld.js';
import { OROZCO_PARITY_RUF } from '../data/orozco-mnemonics.js';
const fails = []; const ok = (n, c) => { if (!c) fails.push(n); };
const key = (p, n) => `${p.join()}|${n.join()}`;
const kindOf = (p) => { const o = p.filter((v) => Math.abs(v) === 3).length; return o === 3 ? 'corner' : o === 2 ? 'wing' : 'xcentre'; };
ok('24 distinct wing spots', new Set(LETTERS.map((l) => key(WING[l].p, WING[l].n))).size === 24 && new Set(LETTERS.map((l) => WING[l].p.join())).size === 24);
ok('24 distinct x-centre spots', new Set(LETTERS.map((l) => key(XC[l].p, XC[l].n))).size === 24);
ok('wing spots are wings, x-centre spots are x-centres', LETTERS.every((l) => kindOf(WING[l].p) === 'wing' && kindOf(XC[l].p) === 'xcentre'));
const S0 = solvedCube(4);
const homeAt = (state, st) => state.find((s) => key(s.p, s.n) === key(st.p, st.n)).home;
// what a sequence does: { wing: map letter-spot -> letter whose sticker sits there, others off }
function effect(moves) {
  const s = applyAlg(S0, moves);
  const wingsMoved = LETTERS.filter((l) => homeAt(s, WING[l]) !== key(WING[l].p, WING[l].n));
  const otherOff = s.filter((x) => kindOf(x.p) !== 'wing' && x.colour !== faceOf(x.n)).length;
  // wing pieces out of place that are not among the lettered moves (each moved wing piece shows up once per sticker)
  const movedPos = new Set(wingsMoved.map((l) => WING[l].p.join()));
  const wingOtherOff = s.filter((x) => kindOf(x.p) === 'wing' && x.home.split('|')[0] !== x.p.join() && !movedPos.has(x.p.join())).length;
  return { s, wingsMoved, otherOff, wingOtherOff };
}
const letterOfHome = (h) => LETTERS.find((l) => key(WING[l].p, WING[l].n) === h);
// bare cores
{ const e = effect(R2.core); ok('2R2 swaps the wings U and A', e.wingsMoved.includes('U') && e.wingsMoved.includes('A')); }
// wing pairs
let wp = 0;
for (const a of LETTERS) for (const b of LETTERS) {
  if (a === b || a === 'U' || b === 'U') continue;
  const moves = `${wingMoves(a, false).moves} ${wingMoves(b, true).moves}`;
  const e = effect(moves);
  // buffer U's spot now holds the a-piece? A 3-cycle buffer -> a -> b: the piece at the buffer goes to a, a's to b, b's to the buffer
  const at = (l) => letterOfHome(homeAt(e.s, WING[l]));
  const good = e.wingsMoved.length === 3 && at(a) === 'U' && at(b) === a && at('U') === b && e.otherOff === 0 && e.wingOtherOff === 0;
  ok(`wing pair ${a}${b}`, good); if (good) wp++;
}
// x-centre pairs (colours): a 3-cycle buffer -> 1st -> 2nd of colours on a cube where every x-centre spot has its own id
function xEffect(moves) {
  const s = applyAlg(S0, moves);
  const id = (st) => homeAt(s, st);
  const off = s.filter((x) => kindOf(x.p) !== 'xcentre' && x.colour !== faceOf(x.n)).length;
  return { id, off, s };
}
let xp = 0, xpj = 0;
for (const jperm of [false, true]) for (const a of LETTERS) for (const b of LETTERS) {
  if (a === b || a === 'A' || b === 'A') continue;
  const moves = `${xcentreMoves(a, false, jperm).moves} ${xcentreMoves(b, true, jperm).moves}`;
  const e = xEffect(moves);
  const colourAt = (l) => e.s.find((x) => key(x.p, x.n) === key(XC[l].p, XC[l].n)).colour;
  const faceOfL = (l) => faceOf(XC[l].n);
  // as colours: buffer's colour now at a, a's at b, b's at buffer; every other x-centre shows its face colour
  const want = { [a]: faceOfL('A'), [b]: faceOfL(a), A: faceOfL(b) };
  const others = LETTERS.filter((l) => !(l in want)).every((l) => colourAt(l) === faceOfL(l));
  const good = Object.entries(want).every(([l, c]) => colourAt(l) === c) && others && e.off === 0;
  ok(`x-centre pair ${a}${b}${jperm ? ' (J Perm)' : ''}`, good); if (good) (jperm ? xpj++ : xp++);
}
// wing parity: any single letter, then the parity algorithm: everything back (pieces by colour, wings home)
{ let good = 0; for (const a of LETTERS) { if (a === 'U') continue; const e = effect(`${wingMoves(a, false).moves} ${R2.parity}`);
    const at = (l) => letterOfHome(homeAt(e.s, WING[l]));
    if (e.wingsMoved.length === 2 && at(a) === 'U' && at('U') === a && e.otherOff === 0 && e.wingOtherOff === 0) good++; else fails.push(`wing parity after ${a}`); }
  console.log(`wing parity after one letter: only U and that letter swapped, ${good}/23`); }
{ const e = effect(`${OROZCO_PARITY_RUF} ${CORNER_EDGE_FIX}`); const corners = e.s.filter((x) => kindOf(x.p) === 'corner' && x.colour !== faceOf(x.n)).length;
  ok('Ra + edge fix: only corners move (wings home, x-centres by colour)', e.wingsMoved.length === 0 && e.wingOtherOff === 0 && e.s.filter((x) => kindOf(x.p) === 'xcentre' && x.colour !== faceOf(x.n)).length === 0 && corners > 0); }
// the page's per-letter players (2026-12-25): start = the letter's moves undone; there the buffer's piece is in the letter's spot and
// the letter's piece in the buffer, or (I, S, B, D) the letter's piece in its partner's spot and the partner's piece in the buffer;
// the grouped moves equal the letter's moves
{ let good = 0;
  // three sets: r2 wings, U2 x-centres (blind-solver), U2 x-centres (J Perm: jperm setups / jpermGroups)
  const jp = (r) => (r.jperm ? (r.jpermWhole ? { ...r, whole: r.jperm, groups: r.jpermGroups, setup: undefined } : { ...r, setup: r.jperm }) : r);
  for (const [D, T, rows] of [[R2, WING, R2.rows], [U2, XC, U2.rows], [U2, XC, U2.rows.map(jp)]]) for (const r of rows) { if (r.buffer) continue;
    const parts = r.whole ? (r.groups || groupsOf(r.whole)) : r.setup ? [r.setup, D.core, invertAlg(r.setup)] : [D.core];
    const flat = parts.join(' ');
    const same = (x, y) => applyAlg(S0, x).map((q) => key(q.p, q.n) + q.home).sort().join() === applyAlg(S0, y).map((q) => key(q.p, q.n) + q.home).sort().join();
    if (!same(expand(flat), r.whole ? expand(r.whole) : flat)) { fails.push(`player ${r.letter}: groups differ`); continue; }
    const s = applyAlg(S0, invertAlg(flat)); const homePos = (l) => s.find((x) => key(x.p, x.n) === key(T[l].p, T[l].n)).home.split('|')[0];
    const P = (l) => T[l].p.join();
    const okStart = r.swap ? homePos(r.letter) === P(D.buffer) && homePos(r.swap) === P(r.letter) && homePos(D.buffer) === P(r.swap)
      : homePos(r.letter) === P(D.buffer) && homePos(D.buffer) === P(r.letter);
    if (okStart) good++; else fails.push(`player ${D.core} ${r.letter}: start`); }
  console.log(`letter players: start as described ${good}/69`); }
// U V W X: J Perm's long version (shown as a note) does the same as blind-solver's letter, by colour (x-centres) and exactly elsewhere
for (const r of U2.rows.filter((x) => x.jpermAlt)) { const a = applyAlg(S0, expand(r.jpermAlt)), b = applyAlg(S0, `${r.setup} U2 ${invertAlg(r.setup)}`);
  const sig = (st) => st.map((q) => `${key(q.p, q.n)}=${kindOf(q.p) === 'xcentre' ? q.colour : q.home}`).sort().join();
  ok(`J Perm's ${r.letter} = blind-solver's ${r.letter}`, sig(a) === sig(b)); }
// whole solves
let seed = 99; const rnd = () => ((seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff) / 2147483648);
const MOVES = ['R', 'L', 'U', 'D', 'F', 'B', 'Rw', 'Uw', 'Fw', '2R', '2U', '2F'].flatMap((m) => [m, m + "'", m + '2']);
const scr = () => Array.from({ length: 40 }, () => MOVES[Math.floor(rnd() * MOVES.length)]).join(' ');
let solved = 0; const N = 2000; const counts = { xc: 0, w: 0, c: 0, px: 0, pw: 0, pc: 0 };
for (let i = 0; i < N; i++) { const s = scr(); const p = plan4(s); const end = applyAlg(p.state, p.solution);
  if (solvedByColour(end)) solved++; else if (fails.length < 40) fails.push(`whole solve ${s}`);
  counts.xc += p.xc.length; counts.w += p.wings.length; counts.c += p.corners.length; counts.px += p.parity.xcentres; counts.pw += p.parity.wings; counts.pc += p.parity.corners; }
// J Perm centre setups in whole solves
let solvedJ = 0; seed = 7; for (let i = 0; i < 300; i++) { const s = scr(); const p = plan4(s, { jpermCentres: true }); if (solvedByColour(applyAlg(p.state, p.solution))) solvedJ++; }
ok(`J Perm centres whole solves 300/300 (${solvedJ})`, solvedJ === 300);
console.log(`wing pairs ${wp}/506, x-centre pairs ${xp}/506 (J Perm ${xpj}/506); whole solves ${solved}/${N}`);
console.log(`mean letters: x-centres ${(counts.xc / N).toFixed(1)}, wings ${(counts.w / N).toFixed(1)}, corners ${(counts.c / N).toFixed(1)}; parity x ${(100 * counts.px / N).toFixed(0)}% wings ${(100 * counts.pw / N).toFixed(0)}% corners ${(100 * counts.pc / N).toFixed(0)}%`);
console.log(fails.length ? `FAIL (${fails.length})\n${fails.slice(0, 15).join('\n')}` : 'ALL OK');
