// 4x4 blind engine (no DOM): letters on our 4x4 simulator (js/cube-nxn.js), the memo of a scrambled 4x4 (corners from C as
// Orozco does, wings from U with r2, x-centres from A with U2) and the moves for every letter, from data/four-bld.js.
// Used by the 4x4 blind page and checked by log/2026-12-25-4bld-check.mjs.
import { solvedCube, applyAlg, invertAlg, faceOf } from './cube-nxn.js';
import { WING_LETTERS, XCENTRE_LETTERS, R2, U2, CORNER_EDGE_FIX } from '../data/four-bld.js?v=4';
import { CORNER_STICKERS, cornerMemoFrom } from './bld-memo.js';
import { orozcoCornerPlan } from './orozco.js';
import { OROZCO_PARITY_RUF } from '../data/orozco-mnemonics.js';
import { COMMS4 } from '../data/four-bld-comms.js?v=1';

const AXIS = { R: [0, 1], L: [0, -1], U: [1, 1], D: [1, -1], F: [2, 1], B: [2, -1] };
const normalOf = (f) => { const n = [0, 0, 0]; const [a, s] = AXIS[f]; n[a] = s; return n; };
// "UBr" -> { p, n }: face U (y = 3), edge B (z = -3), side r (x = 1). "Ubl" -> face U, b (z = -1), l (x = -1).
export function stickerOf(name) {
  const p = [0, 0, 0];
  const [face, ...rest] = name;
  const [fa, fs] = AXIS[face]; p[fa] = 3 * fs;
  for (const c of rest) { const [a, s] = AXIS[c.toUpperCase()]; p[a] = (c === c.toUpperCase() ? 3 : 1) * s; }
  return { p, n: normalOf(face) };
}
export const WING = Object.fromEntries(Object.entries(WING_LETTERS).map(([l, nm]) => [l, stickerOf(nm)]));
export const XC = Object.fromEntries(Object.entries(XCENTRE_LETTERS).map(([l, nm]) => [l, stickerOf(nm)]));
const key = (p, n) => `${p.join()}|${n.join()}`;
export const LETTERS = Object.keys(WING_LETTERS);

// [A : B] and [A , B] written out, with 4x4 moves (2R, Rw, x ...)
export function expand(alg) {
  let s = String(alg).replace(/[()]/g, ' ').replace(/\s+/g, ' ').trim();
  const re = /\[([^[\]]*)\]/;
  while (re.test(s)) s = s.replace(re, (_, body) => {
    const colon = body.split(' : '), comma = body.split(' , ');
    if (colon.length === 2) { const [a, b] = colon.map((x) => x.trim()); return `${a} ${b} ${invertAlg(a)}`; }
    if (comma.length === 2) { const [a, b] = comma.map((x) => x.trim()); return `${a} ${b} ${invertAlg(a)} ${invertAlg(b)}`; }
    throw new Error(`can't read ${body}`);
  });
  return s.replace(/\s+/g, ' ').trim();
}

// "[A : B]" / "[A , B]" as readable groups: U2 [2R : [2F 2U 2F' , U']] -> U2 | 2R | 2F 2U 2F' | U' | 2F 2U' 2F' | U | 2R'
export function groupsOf(alg) {
  const s = String(alg).trim(); const out = []; let i = 0, plain = [];
  const flush = () => { if (plain.length) { out.push(plain.join(' ')); plain = []; } };
  const toks = s.match(/\[|\]|[^\s[\]]+/g) || [];
  // parse into a tree: items are move strings or { kind, a: items, b: items }
  function parseSeq(stop) { const items = []; while (i < toks.length && toks[i] !== stop && toks[i] !== ':' && toks[i] !== ',') { if (toks[i] === '[') { i++; const a = parseSeq(); const sep = toks[i]; i++; const b = parseSeq(']'); i++; items.push({ kind: sep, a, b }); } else items.push(toks[i++]); } return items; }
  const tree = parseSeq();
  const flat = (items) => items.map((x) => (typeof x === 'string' ? x : flat(x.kind === ':' ? [...x.a, ...x.b, invertAlg(flat(x.a))] : [...x.a, ...x.b, invertAlg(flat(x.a)), invertAlg(flat(x.b))]))).join(' ');
  function walk(items) { for (const x of items) { if (typeof x === 'string') { plain.push(x); continue; } flush();
    const A = flat(x.a), B = flat(x.b);
    if (x.kind === ':') { out.push(A); walk(x.b); flush(); out.push(invertAlg(A)); }
    else { out.push(A); out.push(B); out.push(invertAlg(A)); out.push(invertAlg(B)); } } }
  walk(tree); flush();
  return out.filter(Boolean);
}

// ---- one letter's moves
const R2ROW = Object.fromEntries(R2.rows.map((r) => [r.letter, r]));
const U2ROW = Object.fromEntries(U2.rows.map((r) => [r.letter, r]));
function letterMoves(row, core, ROWS, second) {
  const r = second && row.swap ? ROWS[row.swap] : row;
  if (r.whole) return { done: r.letter, how: r.letter === row.letter ? 'whole' : `whole (${r.letter}'s, 2nd letter)`, moves: expand(r.whole) };
  const setup = r.setup || '';
  return { done: r.letter, how: setup ? 'setup' : 'bare', setup, moves: [setup, core, setup ? invertAlg(setup) : ''].filter(Boolean).join(' ') };
}
export const wingMoves = (letter, second) => letterMoves(R2ROW[letter], R2.core, R2ROW, second);
export const xcentreMoves = (letter, second, jperm = false) => {
  const row = U2ROW[letter]; const r = second && row.swap ? U2ROW[row.swap] : row;
  if (jperm && r.jperm) return r.jpermWhole ? { done: r.letter, how: 'whole', moves: expand(r.jperm), groups: r.jpermGroups } : { done: r.letter, how: 'setup', setup: r.jperm, moves: `${r.jperm} U2 ${invertAlg(r.jperm)}` };
  return letterMoves(row, U2.core, U2ROW, second);
};

// ---- memo
const kindOf = (p) => { const o = p.filter((v) => Math.abs(v) === 3).length; return o === 3 ? 'corner' : o === 2 ? 'wing' : 'xcentre'; };
export const startCube = () => solvedCube(4);
export const scrambled = (scramble) => applyAlg(startCube(), scramble);

// wings: one letter per piece, no flips; trace from U, break into the first unsolved piece in letter order
export function wingMemo(state) {
  const at = new Map(state.map((s) => [key(s.p, s.n), s]));
  const homePosOf = (l) => at.get(key(WING[l].p, WING[l].n)).home.split('|')[0];
  const letterByPos = Object.fromEntries(LETTERS.map((l) => [WING[l].p.join(), l]));
  const next = (l) => letterByPos[homePosOf(l)];
  const buffer = R2.buffer;
  const unsolved = new Set(LETTERS.filter((l) => l !== buffer && next(l) !== l));
  const out = [];
  for (let l = next(buffer); l !== buffer; l = next(l)) { out.push({ letter: l }); unsolved.delete(l); }
  while (unsolved.size) {
    const start = [...unsolved].sort()[0]; unsolved.delete(start);
    out.push({ letter: start, cycleBreak: true });
    let l = start;
    do { l = next(l); out.push({ letter: l }); unsolved.delete(l); } while (l !== start);
  }
  return out;
}

// x-centres: same-colour pieces are interchangeable, so only colours matter. From the buffer A: the colour there goes to
// the first unsolved spot (letter order) on that colour's face. When the buffer holds its own colour (the U colour), it
// goes to the first unsolved spot on U if there is one, else a new cycle starts at the first unsolved spot anywhere.
export function xcentreMemo(state) {
  const at = new Map(state.map((s) => [key(s.p, s.n), s]));
  const col = Object.fromEntries(LETTERS.map((l) => [l, at.get(key(XC[l].p, XC[l].n)).colour]));
  const faceLetter = (l) => faceOf(XC[l].n);
  const buffer = U2.buffer, bufFace = faceLetter(buffer);
  const bad = (l) => col[l] !== faceLetter(l);
  const out = [];
  for (let guard = 0; guard < 100; guard++) {
    const c = col[buffer];
    let t, brk = false;
    if (c !== bufFace) t = LETTERS.find((l) => l !== buffer && faceLetter(l) === c && bad(l));
    else {
      t = LETTERS.find((l) => l !== buffer && faceLetter(l) === bufFace && bad(l));
      if (!t) { t = LETTERS.find((l) => l !== buffer && bad(l)); brk = true; }
    }
    if (!t) break;
    // why (for the page's step-by-step explanation): the colour that was in the buffer, and which rule picked the spot
    // skipped: the spots looked at before t on that face (already their face's colour), for the explanation
    const face = brk ? null : c;
    const skipped = face ? LETTERS.filter((l) => l !== buffer && faceLetter(l) === face && l < t) : [];
    out.push({ letter: t, colour: c, why: brk ? 'break' : c === bufFace ? 'top' : 'colour', skipped, gave: col[t], ...(brk ? { cycleBreak: true } : {}) });
    [col[buffer], col[t]] = [col[t], col[buffer]];
  }
  return out;
}

// corners: our 3x3 Orozco memo and moves on the corner stickers (a 4x4 corner is a 3x3 corner with coordinates x3)
function cornerState3(state) {
  return state.filter((s) => kindOf(s.p) === 'corner').map((s) => {
    const [hp, hn] = s.home.split('|');
    return { p: s.p.map((v) => v / 3), n: s.n, colour: s.colour, home: `${hp.split(',').map((v) => Number(v) / 3).join()}|${hn}` };
  });
}
export function cornerPlan(state) { return orozcoCornerPlan(cornerState3(state)); }
export const cornerMemo = (state) => cornerMemoFrom(cornerState3(state), 'C');

// ---- a whole solve: memo of each type and the moves in execution order (x-centres, wings, corners)
export function plan4(scramble, { jpermCentres = false } = {}) {
  const state = scrambled(scramble);
  const xc = xcentreMemo(state).map((t, i) => ({ ...t, ...xcentreMoves(t.letter, i % 2 === 1, jpermCentres) }));
  const wings = wingMemo(state).map((t, i) => ({ ...t, ...wingMoves(t.letter, i % 2 === 1) }));
  const cp = cornerPlan(state);
  const corners = cp.steps.map((s) => ({ letter: s.letter, cycleBreak: s.cycleBreak, how: s.how, moves: s.moves }));
  const parity = { xcentres: xc.length % 2 === 1, wings: wings.length % 2 === 1, corners: cp.parity };
  const parts = [
    ...xc.map((x) => x.moves), parity.xcentres ? U2.parity : '',
    ...wings.map((x) => x.moves), parity.wings ? R2.parity : '',
    ...corners.map((x) => x.moves), parity.corners ? `${OROZCO_PARITY_RUF} ${CORNER_EDGE_FIX}` : '',
  ].filter(Boolean);
  return { scramble, state, xc, wings, corners, parity, solution: parts.join(' ') };
}

export const solvedByColour = (stickers) => stickers.every((s) => s.colour === faceOf(s.n));

// ---- drills (2026-12-25): scrambles for the 4x4 blind drills page
const SCR_MOVES = ['R', 'L', 'U', 'D', 'F', 'B', 'Rw', 'Uw', 'Fw'].flatMap((m) => [m, `${m}'`, `${m}2`]);
const faceOfMove = (m) => m.replace(/w|'|2/g, '');
export function randomScramble4(n = 40, rnd = Math.random) {
  const out = [];
  while (out.length < n) { const m = SCR_MOVES[Math.floor(rnd() * SCR_MOVES.length)]; if (out.length && faceOfMove(out.at(-1)) === faceOfMove(m)) continue; out.push(m); }
  return out.join(' ');
}
// A scramble where only one kind of piece is out of place: the given letters, done backwards. type 'wings' | 'xcentres'.
// Returns { scramble, letters (the memo from our engine), moves (each letter's moves), parity } or null.
export function smallSolve({ type = 'wings', n = 4, rnd = Math.random } = {}) {
  const buffer = type === 'wings' ? R2.buffer : U2.buffer;
  const pool = LETTERS.filter((l) => l !== buffer);
  for (let tries = 0; tries < 200; tries++) {
    const ls = []; const p = pool.slice();
    while (ls.length < n) ls.push(p.splice(Math.floor(rnd() * p.length), 1)[0]);
    // 2026-12-25: pairs as short pure 3-cycles (data/four-bld-comms.js); an odd last letter as its r2 / U2 moves + parity
    const moves = [];
    for (let i = 0; i + 1 < n; i += 2) moves.push(COMMS4[type][ls[i] + ls[i + 1]]);
    if (n % 2 === 1) moves.push((type === 'wings' ? wingMoves(ls[n - 1], false) : xcentreMoves(ls[n - 1], false)).moves, type === 'wings' ? R2.parity : U2.parity);
    const scramble = cancel(invertAlg(moves.join(' ')));
    const state = scrambled(scramble);
    const memo = (type === 'wings' ? wingMemo(state) : xcentreMemo(state)).map((t) => t.letter);
    if (memo.length !== n) continue; // x-centres: same colours can make a shorter memo; try again
    const steps = memo.map((l, i) => ({ letter: l, ...(type === 'wings' ? wingMoves(l, i % 2 === 1) : xcentreMoves(l, i % 2 === 1)) }));
    return { scramble, type, letters: memo, steps, parity: n % 2 === 1 };
  }
  return null;
}

// merge neighbouring turns of the same layer(s): "U2 U2" -> nothing, "R R" -> "R2"
export function cancel(alg) {
  const out = [];
  const base = (t) => t.replace(/['2]$/, '').replace(/'$/, '');
  const amt = (t) => (t.endsWith("'") ? 3 : t.endsWith('2') ? 2 : 1);
  for (const t of alg.split(' ').filter(Boolean)) {
    const prev = out.at(-1);
    if (prev && base(prev) === base(t)) { const a = (amt(prev) + amt(t)) % 4; out.pop(); if (a) out.push(base(t) + ['', '', '2', "'"][a]); }
    else out.push(t);
  }
  return out.join(' ');
}

// which U2 setups the owner uses (page switch, shared with the drills): 'jperm' (default) or 'bs' (blind-solver)
export const CENTRE_SET_KEY = 'cubing-helper:4bld-centres';
export function centreSet() { try { return localStorage.getItem(CENTRE_SET_KEY) === 'bs' ? 'bs' : 'jperm'; } catch { return 'jperm'; } }
export function setCentreSet(v) { try { localStorage.setItem(CENTRE_SET_KEY, v); } catch { /* not saved */ } }
