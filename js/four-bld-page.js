// The 4x4 blind page (4x4/blind.html): letter nets, the U2 and r2 tables and a worked example, all from data/four-bld.js
// and js/four-bld.js (checked by log/2026-12-25-4bld-check.mjs).
import { WING_LETTERS, WING_LETTERS_OFFICIAL, XCENTRE_LETTERS, R2, U2, CORNER_EDGE_FIX } from '../data/four-bld.js?v=1';
import { WING, XC, LETTERS, plan4, scrambled, expand, solvedByColour } from './four-bld.js?v=2';
import { applyAlg, faceOf } from './cube-nxn.js?v=1';
import { OROZCO_PARITY_RUF } from '../data/orozco-mnemonics.js';
import { mountPlayers } from './nxn-player.js?v=6';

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

export function mountXcTable(slot) {
  const rows = U2.rows.map((r) => {
    if (r.buffer) return `<tr><th>${r.letter}</th><td>${XCENTRE_LETTERS[r.letter]}</td><td colspan="2"><strong>buffer</strong></td></tr>`;
    if (r.whole) return `<tr><th>${r.letter}</th><td>${XCENTRE_LETTERS[r.letter]}</td><td>${code(r.whole)} <span class="bld-muted">(whole, U2 inside)</span><br>2nd letter: do ${r.swap}'s instead</td><td class="bld-muted">${code(r.jperm)}</td></tr>`;
    return `<tr><th>${r.letter}</th><td>${XCENTRE_LETTERS[r.letter]}</td><td>${r.setup ? st(r.setup) : '<strong>bare U2</strong> (helper)'}</td><td class="bld-muted">${r.jperm && r.jperm !== r.setup ? st(r.jperm) : r.jperm ? 'same' : ''}</td></tr>`;
  }).join('');
  slot.append(el('div', 'table-wrap', `<table class="bld-table"><thead><tr><th>Letter</th><th>Spot</th><th>Setup (then U2, then undo)</th><th>J Perm's</th></tr></thead><tbody>${rows}</tbody></table>`));
}

export function mountWingTable(slot) {
  const rows = R2.rows.map((r) => {
    if (r.buffer) return `<tr><th>${r.letter}</th><td>${WING_LETTERS[r.letter]}</td><td colspan="2"><strong>buffer</strong></td></tr>`;
    const how = r.whole ? `${code(r.whole)} <span class="bld-muted">(whole, 2R2 inside)</span><br>2nd letter: do ${r.swap}'s instead` : r.setup ? st(r.setup) : '<strong>bare 2R2</strong> (helper)';
    const note = r.m2 ? 'same as M2' : r.note || '';
    return `<tr><th>${r.letter}</th><td>${WING_LETTERS[r.letter]}</td><td>${how}</td><td class="bld-muted">${note}</td></tr>`;
  }).join('');
  slot.append(el('div', 'table-wrap', `<table class="bld-table"><thead><tr><th>Letter</th><th>Spot</th><th>Setup (then 2R2, then undo)</th><th>Note</th></tr></thead><tbody>${rows}</tbody></table>`));
}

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
    const p = plan4(scramble);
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
}

export function mountAll(ids) {
  const $ = (id) => document.getElementById(id);
  mountLetters($(ids.letters));
  mountXcTable($(ids.xc));
  mountWingTable($(ids.wings));
  mountParity($(ids.parity));
  mountExample($(ids.example));
  mountPlayers();
}
export { expand, faceOf };
