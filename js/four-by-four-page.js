// The 4x4 pages: every picture is drawn from the 4x4 simulator. <div class="nxn-pic" data-alg="..." data-marks="changed">:
// the cube after `data-alg` from solved (white top, green front); data-marks="changed" outlines the stickers that moved.
// data-algs on 4x4 pages come from data/four-by-four.js where named with data-from="PAIR" etc.
import { solvedCube, applyAlg, changedStickers, keyOf, invertAlg } from './cube-nxn.js?v=1';
import { cubeSvg } from './cube-nxn-draw.js?v=1';
import * as D from '../data/four-by-four.js?v=5';
import { mountPlayers } from './nxn-player.js?v=5';
import { MEMO } from '../data/four-by-four-memo.js?v=4';

const resolve = (s) => s.replace(/\{(\w+)\}/g, (_, k) => D[k]).replace(/inv\(([^)]*)\)/g, (_, a) => invertAlg(a));
for (const el of document.querySelectorAll('.nxn-pic')) {
  const alg = resolve(el.dataset.alg || '');
  const st = applyAlg(solvedCube(4), alg);
  const ch = changedStickers(st);
  const kind = (x) => x.p.filter((v) => Math.abs(v) === 3).length; // 1 centre, 2 edge half, 3 corner
  const pick = { changed: () => ch, centres: () => ch.filter((x) => kind(x) === 1), front: () => ch.filter((x) => kind(x) === 2 && x.p[2] === 3 && Math.abs(x.p[0]) === 3 && Math.abs(x.p[1]) === 1) }[el.dataset.marks];
  const marks = new Set(pick ? pick().map(keyOf) : []);
  el.innerHTML = cubeSvg(st, { marks, label: el.dataset.label || 'A 4x4 cube' });
}
for (const el of document.querySelectorAll('code[data-from]')) el.textContent = D[el.dataset.from];
for (const el of document.querySelectorAll('code[data-list]')) el.textContent = D[el.dataset.list].join(' ');
// Yau tables (data/four-by-four.js): 4a left half, 4b partner (the Meyer rows), 3-2-3 inserts
const fill = (id, rows) => { const el = document.getElementById(id); if (el) el.innerHTML = rows.join(''); };
const code = (a) => (a ? `<code>${a}</code>` : '(nothing)');
fill('yau-anchor', D.YAU_ANCHOR.map((r) => `<tr><th>${r.where}</th><td>${r.note ? `${r.note}, then ` : ''}${code(r.moves)}${r.then ? ', then top' : ''}</td></tr>`));
fill('yau-partner', [...D.MEYER_PAIRING.map((r) => `<tr><th>${r.where}</th><td>${r.insert ? `${code(r.insert)}, ` : ''}pairing move, <code>${D.YAU_CROSS_FINISH}</code></td><td>${r.pairHalf}</td></tr>`),
  `<tr><th>Front-left slot, bottom half</th><td>${code(D.YAU_CROSS_PAIRED)} (already a pair)</td><td>—</td></tr>`]);
fill('yau-l2e', (D.YAU_L2E || []).map((r) => `<tr><th>${r.where}</th><td>${r.look}.<br>${code(r.alg)}${r.after ? `, then <code>${r.after}</code>` : ''}</td></tr>`));
fill('yau-inserts', D.YAU_INSERTS.map((r) => `<tr><th>${r.where}</th><td>${code(r.insert)}</td></tr>`));
// "How to remember" blocks (data/four-by-four-memo.js): the pattern, the parts as a table, the cipher words
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
for (const el of document.querySelectorAll('.nxn-memo[data-memo]')) {
  const m = MEMO[el.dataset.memo];
  if (!m) continue;
  const rows = m.parts.map(([alg, what]) => `<tr><td class="nw"><code>${esc(alg)}</code></td><td>${esc(what)}</td></tr>`).join('');
  el.innerHTML = `<p class="nxn-memo-title"><strong>How to remember${el.dataset.title ? ': ' + esc(el.dataset.title) : ''}</strong></p>
    <p>${esc(m.pattern)}</p>
    <div class="table-wrap"><table class="bld-table"><thead><tr><th>Part</th><th>Remember</th></tr></thead><tbody>${rows}</tbody></table></div>
    ${m.hint ? `<p>${esc(m.hint)}</p>` : ''}
    ${(m.also || []).map((o) => `<p><strong>Written another way:</strong> <code>${esc(o.alg)}</code><br>${esc(o.note)}</p>`).join('')}
    <p class="nxn-memo-words">Words: <code>${esc(m.words)}</code></p>`;
}
// a playable 3D cube under each algorithm (js/nxn-player.js)
mountPlayers();
