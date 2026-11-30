// Trace checker for the Trace check page (3x3/practice/trace-check.html). No DOM.
// The owner's letters are walked on the scrambled cube as swaps with the buffer (edges from U, the M2 buffer;
// corners from C, the Orozco / four-helper buffer), so any valid trace passes, whatever its cycle breaks.
// Pieces can also be listed as twisted / flipped in place instead of traced. Parity is read from the site's own
// memo (bldPlan). Checked by log/trace-checker.mjs.
import { scrambledState, bldPlan, cornerMemoFrom, edgeMemoFrom, EDGE_STICKERS, CORNER_STICKERS, stickerKey } from './bld-memo.js';

export const BUFFERS = { edges: 'U', corners: 'C' };
export const CODES = ['wrong-piece', 'wrong-sticker', 'bad-break', 'missed-piece', 'extra-letters', 'missed-twist', 'missed-flip', 'false-parity', 'missed-parity'];
export const CODE_NAMES = {
  'wrong-piece': 'Wrong piece',
  'wrong-sticker': 'Right piece, wrong sticker',
  'bad-break': 'Cycle break on a solved piece',
  'missed-piece': 'Piece not covered',
  'extra-letters': 'Extra letters',
  'missed-twist': 'Twist missed or wrong',
  'missed-flip': 'Flip missed or wrong',
  'false-parity': 'Parity said Yes, is No',
  'missed-parity': 'Parity said No, is Yes',
  none: 'No mistake',
};
const LIST_NAME = { edges: 'Edges', corners: 'Corners', flips: 'Flipped edges', twists: 'Twisted corners', parity: 'Parity' };

// ---- the two piece types: letters, pieces, and each sticker's place in its piece (corners clockwise)
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
function kind(stickers, ref) {
  const letters = Object.keys(stickers).sort();
  const piece = Object.fromEntries(letters.map((l) => [l, stickers[l].p.join()]));
  const pieces = [...new Set(letters.map((l) => piece[l]))];
  const lettersOf = Object.fromEntries(pieces.map((p) => [p, letters.filter((l) => piece[l] === p)]));
  // next sticker of the same piece: the other one for edges; for corners the next one clockwise seen from outside
  const next = {};
  for (const l of letters) {
    const others = lettersOf[piece[l]].filter((x) => x !== l);
    next[l] = others.length === 1 ? others[0]
      : others.find((x) => dot(cross(stickers[l].n, stickers[x].n), stickers[l].p) < 0);
  }
  const cyc = (l, k) => { for (let i = 0; i < k; i++) l = next[l]; return l; };
  const size = lettersOf[pieces[0]].length;
  // label = first letter of the piece in letter order (corners: A B D G H K O C …)
  const label = Object.fromEntries(pieces.map((p) => [p, lettersOf[p][0]]));
  return { stickers, ref, letters, piece, pieces, lettersOf, cyc, size, label, buffer: piece[ref] };
}
export const EDGES = kind(EDGE_STICKERS, BUFFERS.edges);
export const CORNERS = kind(CORNER_STICKERS, BUFFERS.corners);
const KIND = { edges: EDGES, corners: CORNERS };
// the U or D sticker of each corner (A B C D on U, U V W X on D)
const UD_LETTER = Object.fromEntries(CORNERS.pieces.map((p) => [p, CORNERS.lettersOf[p].find((l) => /[ABCDUVWX]/.test(l))]));

// spot letter -> letter whose sticker sits there now
function spotsOf(state, K) {
  const at = new Map(state.map((s) => [stickerKey(s.p, s.n), s]));
  const letterAt = new Map(K.letters.map((l) => [stickerKey(K.stickers[l].p, K.stickers[l].n), l]));
  return Object.fromEntries(K.letters.map((l) => [l, letterAt.get(at.get(stickerKey(K.stickers[l].p, K.stickers[l].n)).home)]));
}
const solvedPiece = (K, sp, p) => K.lettersOf[p].every((l) => sp[l] === l);
const inPlace = (K, sp, p) => K.lettersOf[p].every((l) => K.piece[sp[l]] === p);
const closed = (K, sp) => K.piece[sp[K.ref]] === K.buffer;
function swap(K, sp, l) {
  for (let k = 0; k < K.size; k++) {
    const a = K.cyc(K.ref, k), b = K.cyc(l, k);
    [sp[a], sp[b]] = [sp[b], sp[a]];
  }
}
const unsolvedPieces = (K, sp) => K.pieces.filter((p) => p !== K.buffer && !solvedPiece(K, sp, p));

// The site's rule from a given point: follow the buffer; when the cycle closes, break into the first unsolved piece
// in letter order, on its first letter. skip = pieces left out (listed as twisted / flipped in place).
function continueFrom(K, sp0, skip = new Set()) {
  const sp = { ...sp0 }, out = [];
  for (let guard = 0; guard < 60; guard++) {
    let l;
    if (!closed(K, sp)) l = sp[K.ref];
    else {
      const p = K.pieces.find((x) => x !== K.buffer && !skip.has(x) && !solvedPiece(K, sp, x));
      if (!p) break;
      l = K.lettersOf[p][0];
      out.push({ letter: l, cycleBreak: true });
      swap(K, sp, l);
      continue;
    }
    out.push({ letter: l });
    swap(K, sp, l);
  }
  return out;
}

// pieces in place but not solved at the start: { piece, label, letter (where the U/D sticker or any for edges) }
function inPlacePieces(K, sp) {
  return K.pieces.filter((p) => p !== K.buffer && inPlace(K, sp, p) && !solvedPiece(K, sp, p)).map((p) => ({
    piece: p, label: K.label[p],
    letter: K === CORNERS ? K.lettersOf[p].find((l) => sp[l] === UD_LETTER[p]) : null,
  }));
}

export const parseLetters = (s) => String(s || '').toUpperCase().replace(/[^A-Z]/g, '').split('');
export const asPairs = (ls) => (ls.length ? ls.join('').match(/.{1,2}/g).join(' ') : '');

// Facts about a scramble the worksheet and the checker both use.
export function scrambleFacts(scramble) {
  const state = scrambledState(scramble);
  const plan = bldPlan(scramble);
  const out = { scramble, state, parity: plan.parity, edgeTargets: plan.edges.length };
  for (const name of ['edges', 'corners']) {
    const K = KIND[name], sp = spotsOf(state, K);
    const memo = name === 'edges' ? edgeMemoFrom(state, K.ref) : cornerMemoFrom(state, K.ref);
    // targets = unsolved pieces (the buffer always counts) − 1 + cycle breaks; the breaks are the piece cycles
    // without the buffer, worked out from the permutation of the pieces
    const unsolved = unsolvedPieces(K, sp);
    const pieceAt = Object.fromEntries(K.pieces.map((p) => [p, K.piece[sp[K.lettersOf[p][0]]]])); // piece now at p
    const seen = new Set([K.buffer]);
    let x = pieceAt[K.buffer];
    while (!seen.has(x)) { seen.add(x); x = pieceAt[x]; }
    let breaks = 0;
    for (const p of unsolved) {
      if (seen.has(p)) continue;
      breaks++;
      for (let y = p; !seen.has(y); y = pieceAt[y]) seen.add(y);
    }
    out[name] = {
      spots: sp, memo: memo.map((t) => t.letter), memoBreaks: memo.filter((t) => t.cycleBreak).length,
      unsolved, solved: K.pieces.filter((p) => p !== K.buffer && solvedPiece(K, sp, p)),
      inPlace: inPlacePieces(K, sp), breaks, expected: unsolved.length + 1 - 1 + breaks,
    };
  }
  return out;
}

function mistake(code, list, step, message, extra = {}) {
  return { code, list, step, message: step && typeof step === 'number' && !extra.plain ? `${LIST_NAME[list]} step ${step}: ${message}` : message, ...extra };
}

// Walk one list. listed = pieces the owner listed as in place (twisted / flipped); returns { mistake, sp, done }.
function walk(K, name, sp0, letters, listed) {
  const sp = { ...sp0 };
  const doneNow = () => K.pieces.every((p) => p === K.buffer || solvedPiece(K, sp, p) || (listed.has(p) && inPlace(K, sp, p)));
  for (let i = 0; i < letters.length; i++) {
    const l = letters[i], step = i + 1;
    const keep = letters.slice(0, i);
    const cont = () => continueFrom(K, sp, listed);
    if (!K.piece[l]) return { mistake: mistake('wrong-piece', name, step, `${l} is not a Speffz letter (A to X).`, { keep, continuation: cont() }) };
    if (doneNow()) return { mistake: mistake('extra-letters', name, step, `every piece is already solved, so the letters stop here. ${letters.slice(i).join(' ')} ${letters.length - i === 1 ? 'is' : 'are'} extra.`, { keep, continuation: [] }) };
    if (closed(K, sp)) {
      if (K.piece[l] === K.buffer) return { mistake: mistake('bad-break', name, step, `cycle closed. Break into an unsolved piece, not the buffer's piece. You typed ${l}.`, { keep, continuation: cont() }) };
      if (solvedPiece(K, sp, K.piece[l])) return { mistake: mistake('bad-break', name, step, `cycle closed. Break into an unsolved piece. ${l} is already solved.`, { keep, continuation: cont() }) };
    } else {
      const want = sp[K.ref];
      if (l !== want) {
        const code = K.piece[l] === K.piece[want] ? 'wrong-sticker' : 'wrong-piece';
        const msg = code === 'wrong-sticker' ? `right piece, other sticker. Expected ${want}. You typed ${l}.`
          : `expected ${want} (the piece in the buffer belongs at ${want}). You typed ${l}.`;
        return { mistake: mistake(code, name, step, msg, { keep, expected: want, typed: l, continuation: cont() }) };
      }
    }
    swap(K, sp, l);
  }
  // left over: the buffer still holds another piece, or pieces out of their place (in-place ones are checked
  // against the twist / flip list next)
  const outOf = K.pieces.filter((p) => p !== K.buffer && !inPlace(K, sp, p));
  if (!closed(K, sp) || outOf.length) {
    const labels = outOf.map((p) => K.label[p]);
    return { mistake: mistake('missed-piece', name, letters.length + 1, `${LIST_NAME[name]}: the letters stop too early${letters.length ? ` (after step ${letters.length})` : ''}. Not covered: ${labels.join(', ')}.`, { plain: true, keep: letters.slice(), continuation: continueFrom(K, sp, listed), pieces: labels }) };
  }
  return { sp };
}

// pieces in place but not solved after the walk, against the owner's list
function checkInPlace(K, name, sp, typed) {
  const code = name === 'twists' ? 'missed-twist' : 'missed-flip';
  const word = name === 'twists' ? 'twisted' : 'flipped';
  const truth = inPlacePieces(K, sp);
  const byPiece = new Map();
  for (const l of typed) {
    if (!K.piece[l]) return mistake(code, name, null, `${LIST_NAME[name]}: ${l} is not a Speffz letter.`);
    if (byPiece.has(K.piece[l])) return mistake(code, name, null, `${LIST_NAME[name]}: ${byPiece.get(K.piece[l])} and ${l} are the same piece. List each piece once.`);
    byPiece.set(K.piece[l], l);
  }
  for (const [p, l] of byPiece) {
    const t = truth.find((x) => x.piece === p);
    if (!t) return mistake(code, name, null, `${LIST_NAME[name]}: you listed ${l}, but that piece is not ${word} in place${p === K.buffer ? ' (it is the buffer\'s piece)' : ' after your letters'}.`);
    if (t.letter && t.letter !== l) return mistake(code, name, null, `${LIST_NAME[name]}: the ${t.label} corner's white/yellow sticker is on ${t.letter}, so list ${t.letter}. You typed ${l}.`);
  }
  const missing = truth.filter((t) => !byPiece.has(t.piece));
  if (missing.length) return mistake(code, name, null, `${LIST_NAME[name]}: ${word} in place and not in your letters or list: ${missing.map((t) => t.letter || t.label).join(', ')}.`, { pieces: missing.map((t) => t.label) });
  return null;
}

// trace = { edges, corners, flips, twists (strings), parity: true | false }
// Returns { ok, first, mistakes (first per part), facts, parsed }.
export function checkTrace(scramble, trace, facts = scrambleFacts(scramble)) {
  const parsed = { edges: parseLetters(trace.edges), corners: parseLetters(trace.corners), flips: parseLetters(trace.flips), twists: parseLetters(trace.twists) };
  const mistakes = [];
  const listedPieces = (K, ls) => new Set(ls.filter((l) => K.piece[l]).map((l) => K.piece[l]));
  for (const [name, inName] of [['edges', 'flips'], ['corners', 'twists']]) {
    const K = KIND[name];
    const r = walk(K, name, facts[name].spots, parsed[name], listedPieces(K, parsed[inName]));
    if (r.mistake) { mistakes.push(r.mistake); continue; }
    const m = checkInPlace(K, inName, r.sp, parsed[inName]);
    if (m) mistakes.push(m);
  }
  if (trace.parity !== true && trace.parity !== false) mistakes.push(mistake('missed-parity', 'parity', null, 'Set Parity to Yes or No first.', { unset: true }));
  else if (trace.parity !== facts.parity) {
    const n = facts.edgeTargets;
    mistakes.push(mistake(facts.parity ? 'missed-parity' : 'false-parity', 'parity', null, `Edge targets: ${n}, ${n % 2 ? 'odd' : 'even'}, so parity is ${facts.parity ? 'Yes' : 'No'}.`));
  }
  return { ok: !mistakes.length, first: mistakes[0] || null, mistakes, facts, parsed };
}

// ---- worksheet: what the typed letters cover so far (live) or by letters only (blank)
export function coverage(name, typedLetters, typedInPlace, facts = null, ticked = new Set()) {
  const K = KIND[name];
  const tiles = K.pieces.map((p) => {
    const isBuffer = p === K.buffer;
    const solved = !!facts && facts[name].solved.includes(p);
    const byLetter = typedLetters.some((l) => K.piece[l] === p) || typedInPlace.some((l) => K.piece[l] === p);
    return { piece: p, label: K.label[p], letters: K.lettersOf[p], isBuffer, solved, covered: isBuffer || solved || byLetter || ticked.has(p), ticked: ticked.has(p) };
  });
  const notCovered = tiles.filter((t) => !t.covered).map((t) => t.label);
  return { tiles, covered: tiles.filter((t) => t.covered).length, total: tiles.length, notCovered };
}

// ---- Find the mistake: a trace with exactly one planted mistake, verified by checkTrace
const pick = (xs, rnd) => xs[Math.floor(rnd() * xs.length)];

// A correct trace for a scramble; useLists = pieces in place go in the twist / flip lists instead of the letters.
export function correctTrace(facts, useLists) {
  const t = { parity: facts.parity };
  for (const [name, inName] of [['edges', 'flips'], ['corners', 'twists']]) {
    const K = KIND[name], f = facts[name];
    if (useLists && f.inPlace.length) {
      t[name] = continueFrom(K, f.spots, new Set(f.inPlace.map((x) => x.piece))).map((x) => x.letter).join('');
      t[inName] = f.inPlace.map((x) => x.letter || K.lettersOf[x.piece][0]).join('');
    } else { t[name] = f.memo.join(''); t[inName] = ''; }
  }
  return t;
}

// walk a correct list and report each step: { letter, cycleBreak, solvedNow (pieces solved before this step) }
function stepsOf(K, sp0, letters) {
  const sp = { ...sp0 };
  return letters.map((l) => {
    const info = { letter: l, closed: closed(K, sp), want: sp[K.ref], solvedNow: K.pieces.filter((p) => p !== K.buffer && solvedPiece(K, sp, p)) };
    swap(K, sp, l);
    return info;
  });
}

function plant(type, facts, rnd) {
  const useLists = type === 'missed-twist' || type === 'missed-flip' ? true : rnd() < 0.3;
  const t = correctTrace(facts, useLists);
  const lists = ['edges', 'corners'].filter((n) => t[n].length);
  if (type === 'false-parity' || type === 'missed-parity') {
    if ((type === 'missed-parity') !== facts.parity) return null;
    return { trace: { ...t, parity: !facts.parity }, at: { list: 'parity', step: null } };
  }
  if (type === 'missed-twist' || type === 'missed-flip') {
    const inName = type === 'missed-twist' ? 'twists' : 'flips';
    const name = inName === 'twists' ? 'corners' : 'edges';
    if (!t[inName].length) return null;
    const ls = t[inName].split('');
    const i = Math.floor(rnd() * ls.length);
    if (name === 'corners' && rnd() < 0.5) {
      // wrong direction: another letter of the same corner
      const K = CORNERS;
      ls[i] = pick(K.lettersOf[K.piece[ls[i]]].filter((x) => x !== ls[i]), rnd);
    } else ls.splice(i, 1);
    return { trace: { ...t, [inName]: ls.join('') }, at: { list: inName, step: null } };
  }
  if (!lists.length) return null;
  const name = pick(lists, rnd), K = KIND[name];
  const ls = t[name].split('');
  const steps = stepsOf(K, facts[name].spots, ls);
  if (type === 'missed-piece') { ls.pop(); return { trace: { ...t, [name]: ls.join('') }, at: { list: name, step: ls.length + 1 } }; }
  if (type === 'extra-letters') { ls.push(pick(K.letters, rnd)); return { trace: { ...t, [name]: ls.join('') }, at: { list: name, step: ls.length } }; }
  if (type === 'bad-break') {
    const idx = steps.map((s, i) => (s.closed ? i : -1)).filter((i) => i >= 0);
    if (!idx.length) return null;
    const i = pick(idx, rnd);
    const solved = [...steps[i].solvedNow, K.buffer];
    ls[i] = pick(K.lettersOf[pick(solved, rnd)], rnd);
    return { trace: { ...t, [name]: ls.join('') }, at: { list: name, step: i + 1 } };
  }
  const idx = steps.map((s, i) => (s.closed ? -1 : i)).filter((i) => i >= 0);
  if (!idx.length) return null;
  const i = pick(idx, rnd), want = steps[i].want;
  if (type === 'wrong-sticker') ls[i] = pick(K.lettersOf[K.piece[want]].filter((x) => x !== want), rnd);
  else ls[i] = pick(K.letters.filter((x) => K.piece[x] !== K.piece[want]), rnd);
  return { trace: { ...t, [name]: ls.join('') }, at: { list: name, step: i + 1 } };
}

// { scramble, trace, planted: { type, list, step }, result } or null after too many tries
export function findMistakeItem({ type = null, rnd = Math.random, scrambleFn, tries = 200 } = {}) {
  for (let n = 0; n < tries; n++) {
    const ty = type || pick(CODES, rnd);
    const scramble = scrambleFn(rnd);
    const facts = scrambleFacts(scramble);
    const p = plant(ty, facts, rnd);
    if (!p) continue;
    const result = checkTrace(scramble, p.trace, facts);
    if (result.mistakes.length !== 1 || result.first.code !== ty || result.first.list !== p.at.list || result.first.step !== p.at.step) continue;
    return { scramble, trace: p.trace, planted: { type: ty, ...p.at }, result };
  }
  return null;
}
