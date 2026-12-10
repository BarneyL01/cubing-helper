// Yau, our own tables (data/four-by-four.js YAU_ANCHOR, YAU_INSERTS, YAU_LIFT; step 4 reuses MEYER_PAIRING), checked on the 4x4 simulator.
//   node log/2026-12-10-yau-tables.mjs     prints the checks, the whole-method numbers and ALL OK
// Hold: cross on the bottom (D layer), centres solved. Doubled coordinates (layers -3 -1 1 3), x right, y up, z front.
// 1. Step 4 (last cross edge, open slot at the front): every place of the left half -> its YAU_ANCHOR row brings it to the top of the
//    front-left slot (or to the top, then a top row), keeping the three cross edges and the centres.
// 2. Step 4: with the left half there, its partner at each of the other free places -> the Meyer row, PAIR or FLIP PAIR, then F puts the
//    edge in the cross; partner already below it -> F'. Whole step 4 on 2,000 random cubes.
// 3. Step 5 (3-2-3): every YAU_INSERTS row, from its place with the slice open, puts the partner in the top of the front-right slot and
//    changes only the front-right column (and the back-right column for the R' rows) and the top layer.
// 4. Step 5, the whole method (lift pairs, open, inserts with look-ahead over cube turns, close; then the Meyer pairing table for what is
//    left) on 2,000 random cubes, against the pairing table alone.
// 5. The Reduction page's last-two-edges rule also works with the cross on the bottom (all 16 arrangements in the two front slots).
// 6. The Yau page's row players start at their row's case.
// 7. Last two edges (J Perm's four algorithms, YAU_L2E): each keeps the cross and centres; for both row pairs (front+back,
//    front+right), all 16 arrangements of the four loose halves: the row's rule picks exactly the algorithm that pairs them. Then the
//    whole step from every placement of two loose edges (lift out of a middle slot with R U R', top turn, rule, algorithm).
import { readFileSync } from 'node:fs';
import * as Y from './yau-lib.mjs';
import * as D from '../data/four-by-four.js';
const { applyAlg, invertAlg, C, spots, place, fromPerm, homeOk, centresOk, unpairedLocs, homeP, isWing, twin, loc, spotOf, wingsOf, count, FACE } = Y;
const fails = []; const ok = (n, c) => { if (!c) fails.push(n); return c; };
const P = (s) => s.split(',').map(Number);
const CROSS3 = spots.filter((s) => P(s)[1] === -3 && P(s)[2] !== 3);
const D4 = spots.filter((s) => P(s)[1] === -3);
const keeps3 = (st) => centresOk(st) && CROSS3.every((w) => homeOk(st, w));
const keeps4 = (st) => centresOk(st) && D4.every((w) => homeOk(st, w));
const FLu = '-3,1,3', FLd = '-3,-1,3', FRu = '3,1,3', A = '-1,-3,3', B = '1,-3,3';
const top = (s) => P(s)[1] === 3;
const ROT = ['', 'y', 'y2', "y'"];
const anyRot = (st, f) => ROT.some((r) => f(applyAlg(st, r)));
let seed = 17; const rnd = () => ((seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff) / 2147483648);
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const mean = (a) => (a.reduce((x, y) => x + y, 0) / a.length).toFixed(1);

// ---- 1. anchor rows
const whiteUp = (st, w) => wingsOf(st).get(w).find((s) => s.colour === 'D').n.join() === '0,1,0';
function anchorRow(st) { // which YAU_ANCHOR row applies to the left half (A) where it is now
  const sp = spotOf(st, A), [x, y, z] = P(sp);
  if (y === 3) return whiteUp(st, A) ? 0 : 1;
  if (x === 3 && z === 3) return y === -1 ? 2 : 3;
  if (x === -3 && z === 3) return y === -1 ? 4 : -1; // top of the front-left slot = done
  if (x === 3 && z === -3) return 5;
  if (x === -3 && z === -3) return 6;
  if (y === -3 && z === 3) return sp === B ? 7 : 8;
  return -2;
}
function doAnchor(st) { // returns [state, moves]
  const out = [];
  for (let g = 0; g < 4; g++) {
    if (spotOf(st, A) === FLu) return [st, out.join(' ')];
    const r = anchorRow(st); const row = D.YAU_ANCHOR[r];
    let pre = '';
    if (r === 0 || r === 1) { // U until it is in the front top edge
      for (const k of ['', 'U', "U'", 'U2']) { const t = applyAlg(st, k); const sp = spotOf(t, A); if (P(sp)[2] === 3) { pre = k; break; } } }
    st = applyAlg(st, `${pre} ${row.moves}`); out.push(pre, row.moves);
    ok(`anchor row ${row.where} keeps the cross and centres`, keeps3(st));
    if (!row.then) ok(`anchor row ${row.where} ends in the top of the front-left slot`, spotOf(st, A) === FLu);
    else ok(`anchor row ${row.where} ends on top`, top(spotOf(st, A)));
  }
  return [st, out.join(' ')];
}
for (const sp of spots.filter((s) => !CROSS3.includes(s) && s !== FLu)) {
  const [st] = doAnchor(place(new Map([[sp, A]])));
  ok(`anchor from ${sp} reaches the front-left top`, spotOf(st, A) === FLu);
}
{ const st = place(new Map([[FLu, A]])); const w = wingsOf(st).get(A);
  ok('left half in the front-left top shows green (F) at the front and white (D) on the left',
    w.find((s) => s.n.join() === '0,0,1').colour === 'F' && w.find((s) => s.n.join() === '-1,0,0').colour === 'D'); }
console.log('step 4a: the left half reaches the top of the front-left slot from all 17 places');

// ---- 2. partner rows (Meyer table) + F
const ROW_OF = { FR: 0, UF: 1, UB: 2, UR: 3, UL: 4, DF: 5, BL: 6, BR: 7 };
const PAIR_SPOT = { FR: '3,1,3', UF: '1,3,3', UB: '-1,3,-3', UR: '3,3,1', UL: '-3,3,-1', DF: '1,-3,3', BL: '-3,1,-3', BR: '3,-1,-3' };
function doPartner(st) {
  const mate = spotOf(st, B);
  if (mate === FLd) return [applyAlg(st, D.YAU_CROSS_PAIRED), D.YAU_CROSS_PAIRED];
  const where = Y.nameOf(mate); const row = D.MEYER_PAIRING[ROW_OF[where]];
  const fin = mate === PAIR_SPOT[where] ? D.PAIR : `${D.FLIP} ${D.PAIR}`;
  const a = `${row.insert} ${fin} ${D.YAU_CROSS_FINISH}`;
  return [applyAlg(st, a), a];
}
let rows2 = 0;
for (const sp of spots.filter((s) => !CROSS3.includes(s) && s !== FLu)) {
  const [st] = doPartner(place(new Map([[FLu, A], [sp, B]])));
  if (ok(`partner at ${sp}: edge in the cross, cross and centres kept`, homeOk(st, A) && homeOk(st, B) && keeps3(st))) rows2++;
}
console.log(`step 4b: partner at each of the ${rows2} places -> the cross edge is solved`);
{ const moves = []; let good = 0; const N = 2000; const free = spots.filter((s) => !CROSS3.includes(s));
  for (let t = 0; t < N; t++) {
    const perm = shuffle(free); let st = fromPerm(new Map([...CROSS3.map((s) => [s, s]), ...free.map((s, i) => [s, perm[i]])]));
    let a1, a2; [st, a1] = doAnchor(st); [st, a2] = doPartner(st);
    if (ok(`step 4 cube ${t}`, homeOk(st, A) && homeOk(st, B) && keeps3(st))) { good++; moves.push(count(`${a1} ${a2}`)); } }
  moves.sort((a, b) => a - b);
  console.log(`step 4 whole: ${good}/${N} cubes; moves mean ${mean(moves)}, median ${moves[moves.length >> 1]}, max ${moves[moves.length - 1]}`); }

// ---- 3. insert rows (slice open)
const colOf = (s) => { const [x, y, z] = P(s); return Math.abs(y) === 1 ? `${x},${z}` : null; };
const INS_SPOT = ['1,3,3', '-1,3,3', '-1,3,-3', '1,3,-3', '3,3,1', '3,3,-1', '-3,3,-1', '-3,3,1', '3,1,3', '3,-1,3', '3,-1,-3', '3,1,-3'];
ok('12 insert rows', D.YAU_INSERTS.length === INS_SPOT.length);
D.YAU_INSERTS.forEach((row, i) => {
  const sp = INS_SPOT[i]; const st = applyAlg(place(new Map([[sp, sp]])), row.insert);
  ok(`insert ${row.where}: partner in the top of the front-right slot`, spotOf(st, sp) === FRu);
  const may = new Set(['3,3', ...(row.insert.startsWith("R'") ? ['3,-3'] : [])]);
  const t = applyAlg(place(new Map()), row.insert);
  ok(`insert ${row.where}: only the front-right column${may.size > 1 ? ', the back-right column' : ''} and the top change`,
    spots.every((s) => top(s) || may.has(colOf(s)) || Y.wingAt(t, s) === s) && centresOk(applyAlg(C, row.insert)));
});
console.log('step 5: 12 insert rows put the partner in the top of the front-right slot');

// ---- 4. step 5, whole method
const INS = new Map(D.YAU_INSERTS.map((r, i) => [INS_SPOT[i], r.insert]));
const col = (x, z) => (s) => s.p[0] === x && s.p[2] === z && Math.abs(s.p[1]) === 1;
const colFR = col(3, 3), colBR = col(3, -3);
const wingsIn = (st, c) => [...new Set(st.filter(c).map(homeP))];
const isPairCol = (w) => w.length === 2 && twin(w[0]) === twin(w[1]);
const midPairs = (st) => { const bad = new Set(unpairedLocs(st)); return new Set(st.filter((x) => isWing(x) && !bad.has(loc(x.p)) && Math.abs(x.p[1]) !== 3 || false).map(homeP)); };
const at = (st, sp) => homeP(st.find((s) => isWing(s) && s.p.join() === sp));
function threeTwoThree(st) {
  const alg = []; const per = [];
  for (let g = 0; g < 8 && unpairedLocs(st).length > 2; g++) {
    for (let rep = 0; rep < 4; rep++) { let done = false; // take middle-layer pairs out to the top
      for (const r of ROT) { const t = applyAlg(st, r); if (!isPairCol(wingsIn(t, colFR))) continue;
        for (const k of ['U', "U'", 'U2']) { const a = D.YAU_LIFT.replace('U', k); const u = applyAlg(t, a);
          if (!isPairCol(wingsIn(u, colFR))) { st = u; alg.push(r, a); done = true; break; } }
        if (done) break; }
      if (!done) break; }
    const keep = midPairs(st);
    // look ahead: try every order of turning the cube and take the chain that sets up the most edges (as a solver plans it)
    const step = (v0, pend) => { const out = [];
      for (const r of ROT) { const v = applyAlg(v0, r); const tgt = at(v, FLd);
        if (pend.has(tgt) || keep.has(tgt)) continue;
        const mate = v.find((x) => isWing(x) && homeP(x) !== tgt && twin(homeP(x)) === twin(tgt));
        const ins = INS.get(mate.p.join()); if (ins === undefined || pend.has(homeP(mate))) continue;
        const free = (c) => wingsIn(v, c).filter((x) => x !== homeP(mate)).every((x) => !pend.has(x) && !keep.has(x));
        if (ins && !free(colFR)) continue; if (ins.startsWith("R'") && !free(colBR)) continue;
        const after = applyAlg(v, ins);
        if (ins.startsWith("R'") && isPairCol(wingsIn(after, colBR))) continue; // never drop a finished pair into the back-right slot
        out.push({ st: after, moves: [r, ins], pend: new Set([...pend, tgt, homeP(mate)]) }); }
      return out; };
    const best = (v, pend, depth) => { let b = { n: 0, moves: [], st: v };
      if (depth === 0) return b;
      for (const o of step(v, pend)) { const r = best(o.st, o.pend, depth - 1); if (r.n + 1 > b.n) b = { n: r.n + 1, moves: [...o.moves, ...r.moves], st: r.st }; }
      return b; };
    const ch = best(applyAlg(st, D.YAU_OPEN), new Set(), 3);
    let t = ch.st; const a = [D.YAU_OPEN, ...ch.moves]; const n = ch.n;
    if (!n) break;
    const before = unpairedLocs(st).length;
    t = applyAlg(t, D.YAU_CLOSE); a.push(D.YAU_CLOSE);
    ok('a 3-2-3 group never breaks a pair and pairs at least as many as it set up', unpairedLocs(t).length <= before - Math.min(n, before));
    st = t; alg.push(...a); per.push(n);
  }
  return { st, alg: alg.join(' ').replace(/\s+/g, ' ').trim(), per };
}
function meyerMethod(st) { // the Meyer page's one-edge-at-a-time method (cross on the bottom instead of the block)
  const LIFT = { BL: "3Uw2 R U R' 3Uw2", BR: "3Uw R U R' 3Uw'", FR: "R U R'" }; const out = [];
  for (let guard = 0; guard < 60 && unpairedLocs(st).length; guard++) {
    const un = unpairedLocs(st).map((l) => Y.NAME[l]);
    const run = (a) => { const b = unpairedLocs(st).length; st = applyAlg(st, a); out.push(a); ok(`pairing table never breaks a pair (${a})`, unpairedLocs(st).length <= b); };
    if (!un.includes('FL')) { const tops = { UR: D.MEYER_ANCHOR.right, UL: D.MEYER_ANCHOR.left, UB: D.MEYER_ANCHOR.back };
      const hit = un.find((l) => tops[l]); if (hit) run(tops[hit]); else if (un.includes('UF')) run('U'); else run(LIFT[un[0]]); continue; }
    const anchor = at(st, FLu);
    const mate = st.find((s) => isWing(s) && homeP(s) !== anchor && twin(homeP(s)) === twin(anchor));
    const where = Y.nameOf(mate.p.join()); const row = D.MEYER_PAIRING[ROW_OF[where]];
    if (row.insert) { run(row.insert); continue; }
    run(mate.p[1] === 1 ? D.PAIR : `${D.FLIP} ${D.PAIR}`);
  }
  return { st, alg: out.join(' ') };
}
{ const N = 2000; let toL2E = 0, all = 0; const groups = {}; const mv323 = [], mvAll = [], mvBase = [], left = {}; const free = spots.filter((s) => !D4.includes(s));
  for (let t = 0; t < N; t++) {
    const perm = shuffle(free); const st0 = fromPerm(new Map([...D4.map((s) => [s, s]), ...free.map((s, i) => [s, perm[i]])]));
    const r = threeTwoThree(st0); const base = meyerMethod(st0); mvBase.push(count(base.alg)); ok(`pairing table alone pairs cube ${t}`, unpairedLocs(base.st).length === 0); const u = unpairedLocs(r.st).length; left[u] = (left[u] || 0) + 1;
    if (u <= 2) toL2E++;
    groups[r.per.join('-')] = (groups[r.per.join('-')] || 0) + 1;
    ok(`3-2-3 keeps the cross and centres (cube ${t})`, anyRot(r.st, keeps4));
    const m = meyerMethod(r.st);
    if (ok(`whole step 5, cube ${t}`, unpairedLocs(m.st).length === 0 && anyRot(m.st, keeps4))) all++;
    mv323.push(count(r.alg.replace(/\by2?'?(?=\s|$)/g, ''))); mvAll.push(count(`${r.alg} ${m.alg}`.replace(/\by2?'?(?=\s|$)/g, '')));
  }
  const top5 = Object.entries(groups).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k, v]) => `${k || 'none'}: ${v}`).join(', ');
  console.log(`step 5, 3-2-3 part on ${N} cubes: unpaired edges left ${JSON.stringify(left)}; ${toL2E} reach the last two edges (or finish); groups (edges set up per slice) ${top5}`);
  console.log(`  3-2-3 moves (no rotations) mean ${mean(mv323)}; with the pairing table for the rest: ${all}/${N} fully paired, moves mean ${mean(mvAll)}; the pairing table alone: mean ${mean(mvBase)}`);
  ok('3-2-3 reaches the last two edges on more than half the cubes', toL2E / N > 0.55);
  ok('3-2-3 + table uses fewer moves than the table alone', +mean(mvAll) < +mean(mvBase));
  ok('every cube ends fully paired', all === N);
   }

// ---- 5. Reduction last-two-edges rule with the cross on the bottom
{ const FL = [FLu, FLd], FR = [FRu, '3,-1,3']; const W = [...FL, ...FR]; let n = 0, good = 0;
  const perms = (a) => a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p]));
  for (const p of perms(W)) { const st = place(new Map(W.map((s, i) => [s, p[i]]))); if (unpairedLocs(st).length !== 2) continue; n++;
    if ([D.PAIR, `${D.FLIP} ${D.PAIR}`].some((a) => { const t = applyAlg(st, a); return unpairedLocs(t).length === 0 && keeps4(t); })) good++; }
  ok('last-two-edges rule with the cross', n > 0 && good === n);
  console.log(`last two edges in the front slots, cross on the bottom: pairing move or flip + pairing solves ${good} of ${n}`); }


// ---- 7. last two edges (J Perm)
const RULE = { // which halves belong to the same edge (twin = the edge a half belongs to); left/right as seen from the front
  'same-side': (st) => twin(Y.wingAt(st, '-1,3,3')) === twin(Y.wingAt(st, '-1,3,-3')),
  diagonal: (st) => twin(Y.wingAt(st, '-1,3,3')) === twin(Y.wingAt(st, '1,3,-3')),
  apart: (st) => twin(Y.wingAt(st, '-1,3,3')) === twin(Y.wingAt(st, '3,3,1')),
  corner: (st) => twin(Y.wingAt(st, '1,3,3')) === twin(Y.wingAt(st, '3,3,1')),
};
const L2E_PLACES = { 'Front and back': ['m,3,3', 'm,3,-3'], 'Front and right': ['m,3,3', '3,3,m'] };
const l2eFull = (r) => `${r.alg} ${r.after || ''}`.trim();
const perms = (a) => (a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map((q) => [x, ...q])));
const loose = (places) => { const sp = spots.filter((s) => places.includes(loc(P(s)))); const out = [];
  for (const q of perms(sp)) { const cur = new Map(spots.map((s) => [s, s])); sp.forEach((s, i) => cur.set(s, q[i])); const st = fromPerm(cur);
    if (unpairedLocs(st).length === 2) out.push(st); }
  return out; };
{ for (const r of D.YAU_L2E) { ok(`L2E ${r.alg}: keeps the cross and centres`, keeps4(applyAlg(C, l2eFull(r))));
    ok(`L2E ${r.alg}: unknown rule`, !!RULE[r.rule] && !!L2E_PLACES[r.where]); }
  let n = 0;
  for (const [where, places] of Object.entries(L2E_PLACES)) {
    const rows = D.YAU_L2E.filter((r) => r.where === where);
    for (const st of loose(places)) { n++;
      const picked = rows.filter((r) => RULE[r.rule](st));
      ok(`L2E ${where}: exactly one rule fits`, picked.length === 1);
      for (const r of rows) ok(`L2E ${where} ${r.rule}: pairs exactly when its rule fits`, (unpairedLocs(applyAlg(st, l2eFull(r))).length === 0) === RULE[r.rule](st)); } }
  // whole step: every placement of two loose edges among the 8 non-cross places, every arrangement
  const MID = ['3,m,3', '-3,m,3', '3,m,-3', '-3,m,-3'], TOPS = ['m,3,3', 'm,3,-3', '3,3,m', '-3,3,m'];
  const YK = { '3,m,3': '', '-3,m,3': "y'", '3,m,-3': 'y', '-3,m,-3': 'y2' }; // cube turn that brings that slot to the front right
  const U4 = ['', 'U', 'U2', "U'"]; let good = 0, total = 0; const lifts = [0, 0, 0]; const lens = [];
  const places8 = [...MID, ...TOPS];
  for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) for (let st of loose([places8[i], places8[j]])) {
    total++; let moves = ''; let nl = 0;
    for (let g = 0; g < 3; g++) { const mid = unpairedLocs(st).find((L) => MID.includes(L)); if (!mid) break;
      const k = YK[mid]; // turn the top so the back top edge is a paired one, then R U R' (drops it in, lifts the loose one to the front)
      const u = U4.find((uu) => { const t = applyAlg(st, `${k} ${uu} R U R' ${invertAlg(k)}`); return unpairedLocs(t).filter((L) => MID.includes(L)).length < unpairedLocs(st).filter((L) => MID.includes(L)).length; });
      const m = `${k} ${u} R U R' ${invertAlg(k)}`; st = applyAlg(st, m); moves += ' ' + m; nl++; }
    lifts[nl]++;
    const u = U4.find((uu) => { const t = applyAlg(st, uu); const L = unpairedLocs(t).sort().join('|');
      return Object.values(L2E_PLACES).some((pl) => [...pl].sort().join('|') === L); });
    if (u === undefined) { ok('L2E whole step: could not bring both loose edges to front+back or front+right', false); continue; }
    st = applyAlg(st, u);
    const where = Object.keys(L2E_PLACES).find((w) => [...L2E_PLACES[w]].sort().join('|') === unpairedLocs(st).sort().join('|'));
    const r = D.YAU_L2E.find((x) => x.where === where && RULE[x.rule](st));
    const end = applyAlg(st, l2eFull(r)); moves += ` ${u} ${l2eFull(r)}`;
    if (ok('L2E whole step: all paired, cross and centres kept', unpairedLocs(end).length === 0 && keeps4(end))) { good++; lens.push(count(moves.replace(/\b[xyz]\S*/g, ''))); } }
  ok('L2E whole step', good === total);
  console.log(`last two edges (J Perm): ${n} arrangements on top, each picked by exactly one rule; every placement of two loose edges: ${good} of ${total} paired (lifts 0/1/2 = ${lifts.join('/')}), mean ${mean(lens)} moves, max ${Math.max(...lens)}`); }

// ---- 6. page players: start at their row's case
{ let html = ''; try { html = readFileSync(new URL('../4x4/yau.html', import.meta.url), 'utf8'); } catch { /* page not written yet */ }
  const resolve = (s) => String(s || '').replace(/&#39;/g, "'").replace(/\{(\w+)\}/g, (_, k) => D[k]).replace(/inv\(([^)]*)\)/g, (_, a) => invertAlg(a)).trim();
  let n = 0;
  for (const tag of html.match(/<div class="nxn-player"[^>]*data-check="[^"]*"[^>]*>/g) || []) {
    n++; const get = (k) => (tag.match(new RegExp(`data-${k}="([^"]*)"`)) || [])[1] || '';
    const [kind, spot] = get('check').split(':'); const st = applyAlg(C, resolve(get('before')));
    const name = get('name');
    if (kind === 'anchor') ok(`player ${name}: left half at ${spot}`, spotOf(st, A) === spot && keeps3(st));
    else if (kind === 'partner') ok(`player ${name}: left half in the front-left top, partner at ${spot}`, spotOf(st, A) === FLu && spotOf(st, B) === spot && keeps3(st));
    else if (kind === 'insert') { const o = applyAlg(st, D.YAU_OPEN);       // after opening, the front-left edge: one half in the bottom of the front-left slot, the other at the row's place
      const ws = [...wingsOf(o)].filter(([h]) => twin(h) === '-3,m,3').map(([, s]) => s[0].p.join());
      ok(`player ${name}: after the opening slice the front-left edge's halves are at ${FLd} and ${spot}`, ws.includes(FLd) && ws.includes(spot)); }
    else if (kind === 'l2e') { const r = D.YAU_L2E[Number(spot)];
      ok(`player ${name}: starts at its last-two-edges case`, unpairedLocs(st).sort().join('|') === [...L2E_PLACES[r.where]].sort().join('|') && RULE[r.rule](st) && keeps4(st)); }
    else ok(`player ${name}: unknown check ${kind}`, false);
  }
  console.log(`${n} row players checked`); }
console.log(fails.length ? `${fails.length} FAILED\n${[...new Set(fails)].slice(0, 20).join('\n')}` : 'ALL OK');
process.exit(fails.length ? 1 : 0);
