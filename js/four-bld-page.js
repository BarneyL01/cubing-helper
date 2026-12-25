// The 4x4 blind page (4x4/blind.html): letter nets, the U2 and r2 tables and a worked example, all from data/four-bld.js
// and js/four-bld.js (checked by log/2026-12-25-4bld-check.mjs).
import { WING_LETTERS, WING_LETTERS_OFFICIAL, XCENTRE_LETTERS, R2, U2, CORNER_EDGE_FIX } from '../data/four-bld.js?v=5';
import { WING, XC, LETTERS, plan4, scrambled, expand, solvedByColour, groupsOf, centreSet, setCentreSet, smallSolve, xcentreMemo as xcentreMemoSteps } from './four-bld.js?v=5';
import { applyAlg, faceOf, invertAlg } from './cube-nxn.js?v=1';
import { OROZCO_PARITY_RUF } from '../data/orozco-mnemonics.js';
import { mountPlayers } from './nxn-player.js?v=8';

const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html !== undefined) n.innerHTML = html; return n; };
const st = (m) => (m ? `<span class="mv-setup">${m}</span>` : '');
const code = (m) => `<code>${m}</code>`;
const COLOURS = { U: '#ffffff', D: '#ffd500', F: '#009b48', B: '#0046ad', R: '#b71234', L: '#ff5800' };

// ---- a 4x4 net: U on top, L F R B in a row, D below (front edge at the top of D), as on the 3x3 nets
const FACE_AXES = { // [position on the net, right vector, down vector]
  U: [[1, 0], [1, 0, 0], [0, 0, 1]], L: [[0, 1], [0, 0, 1], [0, -1, 0]], F: [[1, 1], [1, 0, 0], [0, -1, 0]],
  R: [[2, 1], [0, 0, -1], [0, -1, 0]], B: [[3, 1], [-1, 0, 0], [0, -1, 0]], D: [[1, 2], [1, 0, 0], [0, 0, -1]],
};
const NORMAL = { U: [0, 1, 0], D: [0, -1, 0], F: [0, 0, 1], B: [0, 0, -1], R: [1, 0, 0], L: [-1, 0, 0] };
function cellPos(face, r, c) { const [, rt, dn] = FACE_AXES[face]; return [0, 1, 2].map((i) => NORMAL[face][i] * 3 + rt[i] * (-3 + 2 * c) + dn[i] * (-3 + 2 * r)); }
// opts: labels (key -> letter), colours (key -> face letter), mark (Set of keys), only (kind filter)
export function net4(opts = {}) {
  const S = 9, parts = [];
  for (const face of Object.keys(FACE_AXES)) {
    const [[fx, fy]] = FACE_AXES[face];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const p = cellPos(face, r, c), k = `${p.join()}|${NORMAL[face].join()}`;
      const x = fx * 4 * S + c * S, y = fy * 4 * S + r * S;
      const fill = opts.colours ? COLOURS[opts.colours.get(k)] : (opts.labels && opts.labels[k] ? 'var(--surface-2, #eef1f6)' : 'var(--surface, #fff)');
      parts.push(`<rect x="${x + 0.4}" y="${y + 0.4}" width="${S - 0.8}" height="${S - 0.8}" rx="1" fill="${fill}" stroke="${opts.mark && opts.mark.has(k) ? '#e11d74' : '#9aa3af'}" stroke-width="${opts.mark && opts.mark.has(k) ? 1.4 : 0.4}"/>`);
      if (opts.labels && opts.labels[k]) parts.push(`<text x="${x + S / 2}" y="${y + S / 2 + 2.6}" text-anchor="middle" font-size="7" font-weight="700" fill="#111">${opts.labels[k]}</text>`);
    }
  }
  return `<svg class="fb-net" viewBox="0 0 ${16 * S} ${12 * S}" role="img" aria-label="${opts.aria || '4x4 net'}">${parts.join('')}</svg>`;
}
const keyOf = (s) => `${s.p.join()}|${s.n.join()}`;
const labelsOf = (T) => Object.fromEntries(LETTERS.map((l) => [keyOf(T[l]), l]));

export function mountLetters(slot) {
  const wrap = el('div', 'fb-nets');
  wrap.append(el('figure', null, `${net4({ labels: labelsOf(WING), mark: new Set([keyOf(WING[R2.buffer]), keyOf(WING[R2.helper])]), aria: 'Wing letters' })}<figcaption><strong>Wings</strong> (r2 lettering: A = UBr). Pink: the buffer U and the helper A.</figcaption>`));
  wrap.append(el('figure', null, `${net4({ labels: labelsOf(XC), mark: new Set([keyOf(XC[U2.buffer]), keyOf(XC[U2.helper])]), aria: 'X-centre letters' })}<figcaption><strong>X-centres</strong> (Speffz). Pink: the buffer A and the helper C.</figcaption>`));
  slot.append(wrap);
  const rows = LETTERS.map((l) => `<tr><th>${l}</th><td>${WING_LETTERS[l]}</td><td class="bld-muted">${WING_LETTERS_OFFICIAL[l]}</td><td>${XCENTRE_LETTERS[l]}</td></tr>`).join('');
  const d = el('details', 'ts-core');
  d.append(el('summary', null, 'Every letter as a piece name'));
  d.append(el('div', 'table-wrap', `<table class="bld-table"><thead><tr><th>Letter</th><th>Wing (this page)</th><th>Wing, official Speffz</th><th>X-centre</th></tr></thead><tbody>${rows}</tbody></table>`));
  slot.append(d);
}

// one opening row per letter: the moves (grouped) and a 3D player that starts from the letter's case
const grp = (groups) => groups.map((g) => `<span class="fb-grp">${g}</span>`).join('<span class="fb-dot">·</span>');
function letterRows(slot, kind, set = 'jperm') {
  const isW = kind === 'wings';
  const D = isW ? R2 : U2, T = isW ? WING : XC, NAMES = isW ? WING_LETTERS : XCENTRE_LETTERS, core = D.core;
  const pos = (l) => T[l].p.join('_');
  // x-centres: J Perm's set (jperm setups / whole algorithms) or blind-solver's (the rows as written)
  const jp = (r) => (r.jpermAlt ? { ...r, other: r.jpermAlt, otherWhole: true, otherName: "J Perm's" } : r.jperm ? (r.jpermWhole ? { ...r, whole: r.jperm, groups: r.jpermGroups, setup: undefined, other: r.whole || r.setup, otherWhole: !!r.whole }
    : { ...r, setup: r.jperm, other: r.setup, otherWhole: false }) : r);
  const bsAlt = (r) => (r.jperm || r.jpermAlt ? { ...r, other: r.jperm || r.jpermAlt, otherWhole: !!r.jpermWhole || !!r.jpermAlt, otherName: "J Perm's" } : r);
  const rows = isW ? D.rows : set === 'jperm' ? D.rows.map(jp) : D.rows.map(bsAlt);
  slot.replaceChildren();
  for (const r of rows) {
    const d = el('details', 'ts-core fb-row');
    const short = r.buffer ? '<strong>buffer</strong>' : r.whole ? 'own algorithm' : r.setup ? st(r.setup) : `<strong>bare ${core}</strong> (helper)`;
    d.append(el('summary', null, `<span><strong class="fb-l">${r.letter}</strong> <span class="bld-muted">${NAMES[r.letter]}</span> · ${short}${r.swap ? ` <span class="bld-muted">(2nd: ${r.swap}'s)</span>` : ''}</span>`));
    if (r.buffer) { d.append(el('p', 'bld-note', `${r.letter} is the buffer: it is never a target.`)); slot.append(d); continue; }
    const groups = r.whole ? (r.groups || groupsOf(r.whole)) : null;
    const parts = r.whole ? groups : r.setup ? [r.setup, core, invertAlg(r.setup)] : [core];
    const names = r.whole ? groups : r.setup ? ['Setup', core, 'Undo the setup'] : [core];
    const all = parts.join(' ');
    const body = el('div', 'fb-body');
    body.append(el('p', 'fb-alg', `<strong>Moves:</strong> ${grp(parts)}`));
    if (r.whole) body.append(el('p', 'bld-note', `${isW ? '2R2' : 'U2'} is inside it. As the 2nd letter of a pair, do ${r.swap}'s algorithm instead.`));
    if (!isW && r.other && r.other !== r.setup) body.append(el('p', 'bld-note', `${r.otherName || "blind-solver's"}: ${r.otherWhole ? code(r.other) : `${st(r.other)} then U2, undo`} (does the same).`));
    if (isW && (r.note || r.m2)) body.append(el('p', 'bld-note', r.m2 ? 'Same setup as M2 on the 3x3.' : r.note));
    const pl = el('div', 'nxn-player');
    Object.assign(pl.dataset, { name: names.join('|'), alg: parts.join('|'), before: `inv(${all})`, only: `at:${pos(D.buffer)}/${pos(r.letter)}${r.swap ? `/${pos(r.swap)}` : ''}`, pink: `at:${pos(D.buffer)}`,
      start: r.swap
        ? `Pink: the buffer's own ${isW ? 'wing' : 'x-centre'}, now in ${r.letter}'s spot. ${r.letter}'s piece is in ${r.swap}'s spot and ${r.swap}'s piece is in the buffer: this algorithm moves ${r.swap}'s spot too, which is why ${r.letter} and ${r.swap} trade places as the 2nd letter.`
        : `Pink: the buffer's own ${isW ? 'wing' : 'x-centre'}. It is in ${r.letter}'s spot, and ${r.letter}'s piece (in its colour) is in the buffer. Every other piece is grey.`,
      done: `${r.letter}'s piece is home and the pink piece is back in the buffer${r.swap ? `, ${r.swap}'s too` : ''}. (Other pieces moved by ${core} come back with the next letter.)` });
    body.append(pl);
    d.append(body);
    d.addEventListener('toggle', () => { if (d.open && !d.dataset.mounted) { d.dataset.mounted = '1'; mountPlayers(d); } });
    slot.append(d);
  }
}
export function mountXcTable(slot, onChange) {
  const sw = el('div', 'pd-modes'); sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', 'Which setups');
  const rows = el('div');
  const note = el('p', 'bld-note');
  const draw = () => {
    const set = centreSet();
    sw.replaceChildren(...[['jperm', "J Perm's"], ['bs', "blind-solver's"]].map(([v, t]) => { const b = el('button', 'rec-btn', t); b.type = 'button'; b.setAttribute('aria-pressed', String(set === v));
      b.addEventListener('click', () => { setCentreSet(v); draw(); onChange && onChange(); }); return b; }));
    note.innerHTML = set === 'jperm' ? "J Perm's (2018 tutorial): side letters use <code>y'</code> with 2R / 2U / 2D instead of 2F moves; the bottom letters U V W X use blind-solver's short setups (J Perm's 12-move versions are shown as a note)."
      : "blind-solver's (2026 app): no cube rotations; side letters use 2F instead of <code>y'</code>; the bottom letters are 5 or 6 moves.";
    letterRows(rows, 'xcentres', set);
  };
  slot.append(el('p', null, '<strong>Setups:</strong> both sets do exactly the same thing letter by letter (checked); use either. The drills use the one picked here.'), sw, note, rows);
  draw();
}
export const mountWingTable = (slot) => letterRows(slot, 'wings');

export function mountParity(slot) {
  slot.append(el('div', 'table-wrap', `<table class="bld-table"><thead><tr><th>Odd number of</th><th>Do</th><th>When</th></tr></thead><tbody>
    <tr><th>X-centre letters</th><td>${code(U2.parity)}</td><td>After the last x-centre letter</td></tr>
    <tr><th>Wing letters</th><td>${code(R2.parity)}<br><span class="bld-muted">Without the rotation: ${code(R2.parityNoRotation)}</span></td><td>Straight after the last wing letter (no extra 2R2)</td></tr>
    <tr><th>Corner letters</th><td>Your Ra-perm ${code(OROZCO_PARITY_RUF)}, then ${code(CORNER_EDGE_FIX)}</td><td>After the last corner letter (the last letter done the plain Orozco way, as on a 3x3)</td></tr>
  </tbody></table>`));
}

// ---- worked example
const pairs = (ls) => { if (!ls.length) return '(none)'; const items = ls.map((t) => (t.cycleBreak ? `<u>${t.letter}</u>` : t.letter)); const g = []; for (let i = 0; i < items.length; i += 2) g.push(items.slice(i, i + 2).join('')); return g.join(' '); };
export function mountExample(slot) {
  const KEY = 'cubing-helper:4bld-example';
  const MOVES = ['R', 'L', 'U', 'D', 'F', 'B', 'Rw', 'Uw', 'Fw'].flatMap((m) => [m, m + "'", m + '2']);
  const fresh = () => { const out = []; while (out.length < 40) { const m = MOVES[Math.floor(Math.random() * MOVES.length)]; if (out.length && out.at(-1)[0] === m[0] && out.at(-1).slice(0, 2).replace(/['2]/g, '') === m.replace(/['2]/g, '')) continue; out.push(m); } return out.join(' '); };
  let scramble = "Rw U2 F' L2 Uw R' B2 D Fw2 U' R2 L' Uw2 F B' D2 Rw' U F2 L Uw' R B2 D' Fw U2 L2 R' Uw F' D B Rw2 U' L F2 Uw2 B' R2 D'";
  try { scramble = localStorage.getItem(KEY) || scramble; } catch { /* default */ }
  const out = el('div');
  const again = el('button', 'rec-btn', 'New example'); again.type = 'button';
  slot.append(out, el('div', 'rec-controls'));
  slot.lastChild.append(again);
  const draw = () => {
    const p = plan4(scramble, { jpermCentres: centreSet() === 'jperm' });
    const state = scrambled(scramble);
    const colours = new Map(state.map((s) => [keyOf(s), s.colour]));
    const ok = solvedByColour(applyAlg(state, p.solution));
    const part = (title, list, par, parText) => {
      const d = el('details', 'ts-core');
      d.append(el('summary', null, `<span><strong>${title}</strong>: ${list.length} letters${par ? ` · odd: ${parText}` : ''}<span class="ts-sum-base bld-muted">moves</span></span>`));
      d.append(el('ol', 'bld-list', list.map((t, i) => `<li><strong>${t.letter}</strong>${t.cycleBreak ? ' (new cycle)' : ''}${t.done && t.done !== t.letter ? ` → do ${t.done}'s` : ''}${i % 2 === 1 ? ' · 2nd' : ''}: <code>${t.moves}</code></li>`).join('')));
      return d;
    };
    out.replaceChildren(
      el('p', 'drill-label', 'Scramble (white top, green front; colours only):'), el('p', 'scramble-text', code(scramble)),
      el('div', 'fb-nets', `<figure>${net4({ colours, aria: 'Scrambled 4x4' })}</figure>`),
      el('div', 'table-wrap', `<table class="bld-table"><thead><tr><th>Memo order</th><th>Letters (new cycles underlined)</th></tr></thead><tbody>
        <tr><th>1. Corners (from C)</th><td class="fb-memo">${pairs(p.corners)}</td></tr>
        <tr><th>2. Wings (from U)</th><td class="fb-memo">${pairs(p.wings)}</td></tr>
        <tr><th>3. X-centres (from A)</th><td class="fb-memo">${pairs(p.xc)}</td></tr></tbody></table>`),
      el('p', null, '<strong>Do them in the other order:</strong> x-centres, wings, corners.'),
      part('X-centres', p.xc, p.parity.xcentres, 'then U2'),
      part('Wings', p.wings, p.parity.wings, 'then the wing parity'),
      part('Corners', p.corners, p.parity.corners, 'then Ra-perm + edge fix'),
      el('p', 'bld-note', ok ? 'Checked just now in the simulator: every move above, in that order, solves this scramble.' : 'The simulator says these moves do not solve this scramble: please report it.'),
    );
  };
  again.addEventListener('click', () => { scramble = fresh(); try { localStorage.setItem(KEY, scramble); } catch { /* not saved */ } draw(); });
  draw();
  return { draw };
}

export function mountAll(ids) {
  const $ = (id) => document.getElementById(id);
  mountLetters($(ids.letters));
  let ex = null;
  if (ids.xcMemo) mountCentreMemo($(ids.xcMemo));
  mountXcTable($(ids.xc), () => ex && ex.draw());
  mountWingTable($(ids.wings));
  mountParity($(ids.parity));
  ex = mountExample($(ids.example));
  for (const host of document.querySelectorAll('.nxn-players')) mountPlayers(host);
}
// ---- how to memo x-centres: the rule and a worked example, step by step (from js/four-bld.js xcentreMemo)
const COLOUR_NAME = { U: 'white', D: 'yellow', F: 'green', B: 'blue', R: 'red', L: 'orange' };
const FACE_NAME = { U: 'top', D: 'bottom', F: 'front', B: 'back', R: 'right', L: 'left' };
const FACE_SPOTS = { U: 'A B C D', L: 'E F G H', F: 'I J K L', R: 'M N O P', B: 'Q R S T', D: 'U V W X' };
export function mountCentreMemo(slot) {
  slot.append(el('ul', 'bld-list', `
    <li><strong>Four of each colour, all the same.</strong> Any green x-centre can go in any of the four green spots (I J K L). So you never
      ask "where does <em>this</em> piece go", only "which green spot is still not green".</li>
    <li><strong>A spot is solved</strong> when it shows its face's colour. Solved spots are never memoed.</li>
    <li><strong>One step:</strong> look at the colour in the buffer A. Go to that colour's face and take the first spot in letter order
      that is not already that colour. Write its letter. In your head, that spot now has the right colour and the buffer has what was
      there.</li>
    <li><strong>The buffer shows white</strong> (its own colour): if one of B, C, D is not white, take the first of those. If the whole
      top is white, start a new cycle: the first spot anywhere (letter order) that is not its face's colour.</li>
    <li><strong>Stop</strong> when every spot shows its own colour. You will usually have 14 to 20 letters (fewer if you hold the cube the
      way that shows the most solved centres).</li>
    <li>Colours here: white top, green front, red right (U white, F green, R red, B blue, L orange, D yellow).</li>`));
  // worked example: a small x-centre scramble (fixed), net in colour + letter net, then every step
  const r = smallSolve({ type: 'xcentres', n: 6, rnd: (() => { let s = 41; return () => ((s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff) / 2147483648); })() });
  if (!r) return;
  const state = scrambled(r.scramble);
  const colours = new Map(state.map((x) => [keyOf(x), x.colour]));
  const steps = xcentreMemoSteps(state);
  slot.append(el('h3', null, 'Worked example'));
  slot.append(el('p', null, `Only x-centres are mixed (scramble <code>${r.scramble}</code>). Left: the cube. Right: the letters.`));
  slot.append(el('div', 'fb-nets', `<figure>${net4({ colours, aria: 'Scrambled x-centres' })}</figure><figure>${net4({ labels: labelsOf(XC), mark: new Set([keyOf(XC.A)]), aria: 'X-centre letters' })}</figure>`));
  slot.append(el('ol', 'bld-list', steps.map((t) => {
    const cn = COLOUR_NAME[t.colour];
    if (t.why === 'break') return `<li>The buffer shows white and the whole top is white: <strong>new cycle</strong>. The first spot anywhere that is not its face's colour is <strong>${t.letter}</strong>. Write <strong>${t.letter}</strong>.</li>`;
    const where = t.why === 'top' ? `white: one of B, C, D is not white` : `${cn}: the ${FACE_NAME[t.colour]} face (${FACE_SPOTS[t.colour]})`;
    const sk = t.skipped.length ? ` ${t.skipped.join(', ')} ${t.skipped.length === 1 ? 'is' : 'are'} already ${cn}, so the` : ' The';
    return `<li>Buffer shows <strong>${where}</strong>.${sk} first spot not ${cn} is <strong>${t.letter}</strong>. Write <strong>${t.letter}</strong>; the buffer now has ${t.letter}'s old colour (${COLOUR_NAME[t.gave]}).</li>`;
  }).join('') + `<li>Every spot shows its own colour: done. Memo: <strong>${steps.map((t) => t.letter).join('').match(/.{1,2}/g).join(' ')}</strong> (${steps.length} letters${steps.length % 2 ? ', odd: one more U2 at the end' : ''}).</li>`));
}
export { expand, faceOf };
