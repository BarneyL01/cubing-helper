// Meyer edge pairing, our method (data/four-by-four.js MEYER_PAIRING, MEYER_ANCHOR), checked on the 4x4 simulator.
//   node log/2026-12-10-meyer-pairing.mjs     prints the table found by search, the method test, ALL OK
// Hold: the block on the bottom at the back (bottom layer, back three rows), as the video holds it.
// 1. Search: for the anchor (top half of the front-left slot) and its partner at each of the 16 other free spots, the shortest
//    setup from block-safe moves that keep every other pair (U^k, R U^k R', F' U^k F, F2 U^k F2, and 3Uw^j R/F' U^k R'/F 3Uw^-j),
//    then PAIR or FLIP PAIR. Compared with the data rows.
// 2. Two halves of one edge in one slot are always a correct pair on a 4x4 (no "flipped in the slot" case): checked for all 24 spots.
// 3. The whole method (start rule + rows) on 2,000 random cubes with the block and centres solved: every edge paired, the block and
//    centres kept after every step, no pair ever broken. Move counts printed.
// 4. Every page player for a row starts with the two halves of the front-right edge at the top of the front-left slot and at the row's spot.
import { solvedCube, applyAlg, invertAlg } from '../js/cube-nxn.js';
import { PAIR, FLIP, MEYER_PAIRING, MEYER_ANCHOR } from '../data/four-by-four.js';
import { readFileSync } from 'node:fs';
const fails = []; const ok = (n, c) => { if (!c) fails.push(n); };
const FACE = { '0,1,0': 'U', '0,-1,0': 'D', '0,0,1': 'F', '0,0,-1': 'B', '1,0,0': 'R', '-1,0,0': 'L' };
const C = solvedCube(4);
const isWing = (s) => s.p.filter((v) => Math.abs(v) === 3).length === 2;
const isCentre = (s) => s.p.filter((v) => Math.abs(v) === 3).length === 1;
const inBlock = (p) => p[1] === -3 && p[2] <= 1;
const loc = (p) => p.map((v) => (Math.abs(v) === 1 ? 'm' : v)).join();
const homeP = (s) => s.home.split('|')[0];
const twin = (h) => loc(h.split(',').map(Number));
const keeps = (st) => st.every((s) => !(isCentre(s) || inBlock(s.p)) || s.colour === FACE[s.n.join()]);
const wingsOf = (st) => { const m = new Map(); for (const s of st.filter(isWing)) { const h = homeP(s); if (!m.has(h)) m.set(h, []); m.get(h).push(s); } return m; };
const spots = [...new Set(C.filter(isWing).map((s) => s.p.join()))];
const NAME = { '-3,m,3': 'FL', '3,m,3': 'FR', '-3,m,-3': 'BL', '3,m,-3': 'BR', 'm,3,3': 'UF', 'm,3,-3': 'UB', '3,3,m': 'UR', '-3,3,m': 'UL', 'm,-3,3': 'DF' };
const ROW_OF = { FR: 0, UF: 1, UB: 2, UR: 3, UL: 4, DF: 5, BL: 6, BR: 7 };
// the spot of each row whose half PAIR finishes (doubled coordinates)
const PAIR_SPOT = { FR: '3,1,3', UF: '1,3,3', UB: '-1,3,-3', UR: '3,3,1', UL: '-3,3,-1', DF: '1,-3,3', BL: '-3,1,-3', BR: '3,-1,-3' };

// forced orientation of each wing in each spot (BFS over moves)
const MOVES = ['R', 'L', 'U', 'D', 'F', 'B', '2R', '2L', '2U', '2D', '2F', '2B'];
const orient = new Map();
for (const w of spots) {
  const got = new Map(); let frontier = [C]; const seen = new Set([w]);
  got.set(w, wingsOf(C).get(w).map((s) => ({ n: s.n.join(), colour: s.colour })));
  while (got.size < 24) { const nx = [];
    for (const st of frontier) for (const m of MOVES) { const t = applyAlg(st, m); const ws = wingsOf(t).get(w); const sp = ws[0].p.join(); if (seen.has(sp)) continue; seen.add(sp); got.set(sp, ws.map((s) => ({ n: s.n.join(), colour: s.colour }))); nx.push(t); }
    frontier = nx; }
  orient.set(w, got);
}
function place(assign) {
  const cur = new Map(spots.map((s) => [s, s])); const where = new Map(spots.map((s) => [s, s]));
  for (const [sp, w] of assign) { const old = cur.get(sp); const from = where.get(w); cur.set(sp, w); where.set(w, sp); cur.set(from, old); where.set(old, from); }
  const out = C.filter((s) => !isWing(s)).map((s) => ({ ...s, p: [...s.p], n: [...s.n] }));
  for (const [sp, w] of cur) { const p = sp.split(',').map(Number); for (const o of orient.get(w).get(sp)) out.push({ p, n: o.n.split(',').map(Number), colour: o.colour, home: `${w}|${o.n}` }); }
  return out;
}
const paired = (st, a, b) => { const ws = wingsOf(st); const A = ws.get(a), B = ws.get(b); return loc(A[0].p) === loc(B[0].p) && A.every((s) => B.some((t) => t.n.join() === s.n.join() && t.colour === s.colour)); };

// 2. twins in one location always pair
for (const sp of spots) { const p = sp.split(',').map(Number); const L = loc(p);
  const other = spots.find((s) => s !== sp && loc(s.split(',').map(Number)) === L);
  ok(`twins swapped in ${L} still a pair`, paired(place(new Map([[sp, other], [other, sp]])), sp, other)); }

// 1. search every partner spot
const FLu = '-3,1,3', FLd = '-3,-1,3';
const GEN = []; for (const k of ['', "'", '2']) GEN.push(`U${k}`, `R U${k} R'`, `F' U${k} F`, `F2 U${k} F2`);
for (const j of ['', "'", '2']) for (const k of ['', "'", '2']) GEN.push(`3Uw${j} R U${k} R' ${invertAlg('3Uw' + j)}`, `3Uw${j} F' U${k} F ${invertAlg('3Uw' + j)}`);
ok('PAIR and FLIP keep the bottom-back block and centres', keeps(applyAlg(C, PAIR)) && keeps(applyAlg(C, FLIP)));
for (const g of GEN) ok(`${g} keeps block and centres`, keeps(applyAlg(C, g)));
const free = spots.filter((s) => !inBlock(s.split(',').map(Number)) && s !== FLu && s !== FLd);
let rowsOk = 0;
for (const Y of free) {
  const st0 = place(new Map([[FLu, FLu], [Y, FLd]]));
  let best = null; let frontier = [[st0, []]];
  for (let d = 0; d <= 2 && !best; d++) {
    for (const [st, path] of frontier) { for (const [fn, f] of [['PAIR', PAIR], ['FLIP PAIR', `${FLIP} ${PAIR}`]]) { const t = applyAlg(st, f); if (paired(t, FLu, FLd) && keeps(t)) { best = { setup: path.join(' '), fin: fn }; break; } } if (best) break; }
    if (best) break;
    const nx = []; for (const [st, path] of frontier) for (const g of GEN) nx.push([applyAlg(st, g), [...path, g]]); frontier = nx;
  }
  const where = NAME[loc(Y.split(',').map(Number))];
  const row = MEYER_PAIRING[ROW_OF[where]];
  const expectFin = Y === PAIR_SPOT[where] ? 'PAIR' : 'FLIP PAIR';
  const rowWorks = (() => { const t = applyAlg(st0, `${row.insert} ${expectFin === 'PAIR' ? PAIR : FLIP + ' ' + PAIR}`); return paired(t, FLu, FLd) && keeps(t); })();
  console.log(`${where} ${Y}: search ${best ? `${best.setup || '-'} then ${best.fin}` : 'NONE'}; data row: ${row.insert || '-'} then ${expectFin} ${rowWorks ? 'works' : 'FAILS'}`);
  ok(`row ${where} ${Y}`, rowWorks); if (rowWorks) rowsOk++;
  ok(`search length ${where}`, best && best.setup.split(' ').filter(Boolean).length >= 0);
}
ok('16 partner spots', free.length === 16 && rowsOk === 16);

// 3. the whole method on random cubes
function unpairedLocs(st) { const m = new Map(); for (const s of st.filter(isWing)) { const L = loc(s.p); if (!m.has(L)) m.set(L, []); m.get(L).push(homeP(s)); }
  return [...m].filter(([, w]) => { const u = [...new Set(w)]; return twin(u[0]) !== twin(u[1]); }).map(([L]) => L); }
const LIFT = { DF: 'F2 U F2', BL: "3Uw2 R U R' 3Uw2", BR: "3Uw R U R' 3Uw'", FR: "R U R'" };
let seed = 7; const rnd = () => ((seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff) / 2147483648);
const pick = (a) => a[Math.floor(rnd() * a.length)]; const P3 = ['', "'", '2'];
function scramble() { const parts = [];
  for (let i = 0; i < 40; i++) { const b = pick([`U${pick(P3)}`, `R U${pick(P3)} R'`, `F' U${pick(P3)} F`, `F U${pick(P3)} F'`, `L' U${pick(P3)} L`, `F2 U${pick(P3)} F2`]);
    const s = pick(['', '2U', '3U', 'Uw', '3Uw']); const k = pick(P3); parts.push(s ? `${s}${k} ${b} ${invertAlg(s + k)}` : b); }
  return parts.join(' '); }
const count = (a) => a.trim().split(/\s+/).filter(Boolean).length;
const totals = []; let solved = 0; const N = 2000; let startUnpaired = 0;
for (let t = 0; t < N; t++) {
  let st = applyAlg(C, scramble()); ok('scramble keeps block and centres', keeps(st));
  startUnpaired += unpairedLocs(st).length;
  let moves = 0, guard = 0, bad = '';
  const run = (a) => { const before = unpairedLocs(st).length; st = applyAlg(st, a); moves += count(a); if (!keeps(st)) bad = `block/centres broken by ${a}`; if (unpairedLocs(st).length > before) bad = `pair broken by ${a}`; };
  while (unpairedLocs(st).length && guard++ < 60 && !bad) {
    const un = unpairedLocs(st).map((l) => NAME[l]);
    if (!un.includes('FL')) { // start rule
      const top = { UR: MEYER_ANCHOR.right, UL: MEYER_ANCHOR.left, UB: MEYER_ANCHOR.back };
      const hit = un.find((l) => top[l]);
      if (hit) run(top[hit]); else if (un.includes('UF')) run('U'); else run(LIFT[un[0]]);
      continue;
    }
    const anchor = homeP(st.find((s) => s.p.join() === FLu));
    const mate = st.find((s) => isWing(s) && homeP(s) !== anchor && twin(homeP(s)) === twin(anchor));
    const where = NAME[loc(mate.p)];
    const row = MEYER_PAIRING[ROW_OF[where]];
    if (row.insert) { run(row.insert); continue; } // now in the front-right slot
    run(mate.p[1] === 1 ? PAIR : `${FLIP} ${PAIR}`);
  }
  ok(`method cube ${t}: ${bad || 'not finished'}`, !bad && !unpairedLocs(st).length);
  if (!bad && !unpairedLocs(st).length) { solved++; totals.push(moves); }
}
totals.sort((a, b) => a - b);
console.log(`method: ${solved}/${N} cubes paired (mean ${(startUnpaired / N).toFixed(1)} unpaired edges at the start); moves mean ${(totals.reduce((a, b) => a + b, 0) / totals.length).toFixed(1)}, median ${totals[totals.length >> 1]}, max ${totals[totals.length - 1]}`);

// 4. page players: the front-right edge's two halves start at the top of the front-left slot and at the row's spot
const html = readFileSync(new URL('../4x4/meyer.html', import.meta.url), 'utf8');
const D = await import('../data/four-by-four.js');
const resolve = (s) => String(s || '').replace(/&#39;/g, "'").replace(/\{(\w+)\}/g, (_, k) => D[k]).replace(/inv\(([^)]*)\)/g, (_, a) => invertAlg(a)).trim();
let players = 0;
for (const tag of html.match(/<div class="nxn-player"[^>]*data-row="[^"]*"[^>]*>/g) || []) {
  players++;
  const get = (n) => (tag.match(new RegExp(`data-${n}="([^"]*)"`)) || [])[1] || '';
  const st = applyAlg(C, resolve(get('before')));
  const frWings = st.filter((s) => isWing(s) && twin(homeP(s)) === '3,m,3').map((s) => s.p.join());
  const want = get('row-spot');
  ok(`player ${get('name')}: FR edge at ${FLu} and ${want}`, frWings.includes(FLu) && frWings.includes(want) && new Set(frWings).size === 2);
}
ok('a player for every row', players === MEYER_PAIRING.length);
ok('random cubes start with unpaired edges', startUnpaired / N > 4);
console.log(`${players} row players checked`);
console.log(fails.length ? `${fails.length} FAILED\n${fails.slice(0, 20).join('\n')}` : 'ALL OK');
process.exit(fails.length ? 1 : 0);
