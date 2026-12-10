// Shared helpers for the Yau searches and checks (4x4 simulator, cross on the bottom).
import { solvedCube, applyAlg, invertAlg } from '../js/cube-nxn.js';
export { applyAlg, invertAlg };
export const FACE = { '0,1,0': 'U', '0,-1,0': 'D', '0,0,1': 'F', '0,0,-1': 'B', '1,0,0': 'R', '-1,0,0': 'L' };
export const C = solvedCube(4);
export const isWing = (s) => s.p.filter((v) => Math.abs(v) === 3).length === 2;
export const isCentre = (s) => s.p.filter((v) => Math.abs(v) === 3).length === 1;
export const loc = (p) => p.map((v) => (Math.abs(v) === 1 ? 'm' : v)).join();
export const homeP = (s) => s.home.split('|')[0];
export const twin = (h) => loc(h.split(',').map(Number));
export const right = (s) => s.colour === FACE[s.n.join()];
export const wingsOf = (st) => { const m = new Map(); for (const s of st.filter(isWing)) { const h = homeP(s); if (!m.has(h)) m.set(h, []); m.get(h).push(s); } return m; };
export const spots = [...new Set(C.filter(isWing).map((s) => s.p.join()))];
export const NAME = { '-3,m,3': 'FL', '3,m,3': 'FR', '-3,m,-3': 'BL', '3,m,-3': 'BR', 'm,3,3': 'UF', 'm,3,-3': 'UB', '3,3,m': 'UR', '-3,3,m': 'UL',
  'm,-3,3': 'DF', 'm,-3,-3': 'DB', '3,-3,m': 'DR', '-3,-3,m': 'DL' };
export const nameOf = (sp) => NAME[loc(sp.split(',').map(Number))];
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
// a cube with every centre and corner solved and the wings placed as given: Map(spot -> wing home spot) (others follow by swapping)
export function place(assign) {
  const cur = new Map(spots.map((s) => [s, s])); const where = new Map(spots.map((s) => [s, s]));
  for (const [sp, w] of assign) { const old = cur.get(sp); const from = where.get(w); cur.set(sp, w); where.set(w, sp); cur.set(from, old); where.set(old, from); }
  return fromPerm(cur);
}
export function fromPerm(cur) { // cur: Map(spot -> wing home spot), a full permutation
  const out = C.filter((s) => !isWing(s)).map((s) => ({ ...s, p: [...s.p], n: [...s.n] }));
  for (const [sp, w] of cur) { const p = sp.split(',').map(Number); for (const o of orient.get(w).get(sp)) out.push({ p, n: o.n.split(',').map(Number), colour: o.colour, home: `${w}|${o.n}` }); }
  return out;
}
export const wingAt = (st, sp) => homeP(st.find((s) => isWing(s) && s.p.join() === sp));
export const spotOf = (st, w) => wingsOf(st).get(w)[0].p.join();
export const homeOk = (st, w) => spotOf(st, w) === w;
// unpaired edge locations (12 edge places; a place is paired when its two wings are twins)
export function unpairedLocs(st) { const m = new Map(); for (const s of st.filter(isWing)) { const L = loc(s.p); if (!m.has(L)) m.set(L, new Set()); m.get(L).add(homeP(s)); }
  return [...m].filter(([, w]) => { const u = [...w]; return twin(u[0]) !== twin(u[1]); }).map(([L]) => L); }
export const centresOk = (st) => st.filter(isCentre).every(right);
export const count = (a) => String(a).trim().split(/\s+/).filter(Boolean).length;
export function rng(seed) { return () => ((seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff) / 2147483648); }
