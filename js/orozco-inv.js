// Helpers I, N, V (3x3/bld/orozco-inv.html) and the "I N V" mode of Pair drill. Data: data/pair-inv.js
// (log/2026-12-10-pair-inv.mjs): every pair with I, N or V as [setup : [turn : 8-move commutator]].
// invSteps() has no DOM code, so log/2026-12-10-inv-drill-check.mjs can check it in Node.
import { pairINV } from '../data/pair-inv.js?v=2';

export const INV = pairINV;
export const SETUP_FACES = { I: 'D and B', N: 'L and D', V: 'L and B' };
const CORNER = { I: 'D, F and I', N: 'B, N and Q', V: 'V, K and P' };
export const rowOf = (pair) => INV.find((x) => x.pair === pair) || null;

// The drill's steps for one pair, as plain text pieces: [{ title, text }] (text may hold <code> / <span class="mv-setup">).
const st = (m) => `<span class="mv-setup">${m}</span>`;
const where = (l, p) => (l === p ? `${l} stays where it is` : `${l} goes into the ${p} position`);
export function invSteps(x) {
  const both = [...'INV'].filter((h) => x.pair.includes(h));
  const s = [];
  s.push({ title: 'Helper', text: `Helper <strong>${x.helper}</strong>${both.length > 1 ? ` (both ${both.join(' and ')} are in the pair; helper ${x.helper} is shorter)` : ''}. Its setups use ${SETUP_FACES[x.helper]} turns only: they move neither the buffer nor ${x.helper}'s corner.` });
  s.push({ title: 'Setup', text: x.setup ? `${st(x.setup)}: ${where(x.first, x.afterSetup.first)}, ${where(x.second, x.afterSetup.second)}.` : 'No setup: the pair is one of the bases.' });
  const tw = [['the buffer', x.afterSetup.buffer, x.afterTurn.buffer], [x.first, x.afterSetup.first, x.afterTurn.first], [x.second, x.afterSetup.second, x.afterTurn.second]];
  s.push({ title: 'Turn', text: `${st(x.turn)} lines the three pieces up for the 8-move commutator: ${tw.map(([w, a, b]) => (a === b ? `${w} stays in the ${b} position` : `${w} into the ${b} position`)).join(', ')}.` });
  s.push({ title: 'Commutator', text: `<code>${x.base8}</code> cycles ${x.afterTurn.buffer} → ${x.afterTurn.first} → ${x.afterTurn.second}. Then undo ${st(x.turn)}${x.setup ? ` and the setup` : ''}.` });
  s.push({ title: 'Whole', text: `<code>[${x.setup ? `${st(x.setup)} : ` : ''}[${st(x.turn)} : ${x.base8}]${x.setup ? ']' : ''}</code> = <code>${x.moves}</code>: ${x.count} moves (the rule: ${x.shownCount}).` });
  return s;
}
export const STEP_COUNT = 5;

// ---------------------------------------------------------------- DOM
const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html !== undefined) n.innerHTML = html; return n; };
let TS = null;
const ts = async () => (TS ||= await import('./three-style-page.js?v=19'));
import { invertAlg, expandBrackets } from './algs.js';
const SPEFFZ = { A: 'UBL', B: 'UBR', C: 'UFR', D: 'UFL', E: 'LUB', F: 'LUF', G: 'LDF', H: 'LDB', I: 'FUL', J: 'FUR', K: 'FDR', L: 'FDL',
  M: 'RUF', N: 'RUB', O: 'RDB', P: 'RDF', Q: 'BUR', R: 'BUL', S: 'BDL', T: 'BDR', U: 'DFL', V: 'DFR', W: 'DBR', X: 'DBL' };
export const notationHtml = (x) => `[${x.setup ? `${st(x.setup)} : [` : ''}${st(x.turn)} : ${x.base8}]${x.setup ? ']' : ''}`;

// See-through cubes for one pair (start, after the setup, after the turn) and the 3D model that starts at the case.
export async function pairPictures(x, { model = true } = {}) {
  const T = await ts();
  const box = el('div', 'inv-pics');
  const figs = el('div', 'ts-figs');
  const fig = (cap, n) => { const f = el('figure', 'ts-fig'); f.append(n, el('figcaption', null, cap)); return f; };
  figs.append(fig(`The pair: buffer (blue) → ${x.first} → ${x.second}.`, T.pairCube('C', x.first, x.second)));
  const moved = (a, b) => [['C', a.buffer, b.buffer], [x.first, a.first, b.first], [x.second, a.second, b.second]].filter(([, p, q]) => p !== q);
  const start = { buffer: 'C', first: x.first, second: x.second };
  if (x.setup) figs.append(fig(`After the setup ${st(x.setup)}: ${moved(start, x.afterSetup).map(([w, , q]) => `${w === 'C' ? 'buffer' : w} in the ${q} position`).join(', ')}.`,
    T.pairCube(x.afterSetup.buffer, x.afterSetup.first, x.afterSetup.second, moved(start, x.afterSetup).map(([, p, q]) => [p, q]))));
  figs.append(fig(`After the turn ${st(x.turn)}: ${moved(x.afterSetup, x.afterTurn).map(([w, , q]) => `${w === 'C' ? 'the buffer' : w} in the ${q} position`).join(', ')}. The arrows are what <code>${x.base8}</code> does.`,
    T.pairCube(x.afterTurn.buffer, x.afterTurn.first, x.afterTurn.second, moved(x.afterSetup, x.afterTurn).map(([, p, q]) => [p, q]))));
  box.append(figs);
  if (model) {
    const host = el('div', 'ts-runner');
    box.append(el('p', 'bld-note', '3D model: it starts at the case this commutator solves (only the three corners are in colour). Press Next or Play.'), host);
    const parts = [];
    if (x.setup) parts.push({ name: 'Setup', moves: x.setup, text: `The setup: ${moved(start, x.afterSetup).map(([w, , q]) => `${w === 'C' ? 'buffer' : w} into the ${q} position`).join(', ')}.` });
    parts.push({ name: 'Turn', moves: x.turn, text: `${x.turn} lines the three pieces up for the 8-move commutator.` });
    parts.push({ name: 'Commutator', moves: expandBrackets(x.base8), text: `${x.base8} cycles ${x.afterTurn.buffer} → ${x.afterTurn.first} → ${x.afterTurn.second}.` });
    parts.push({ name: 'Undo turn', moves: invertAlg(x.turn), text: `${invertAlg(x.turn)} undoes the turn.` });
    if (x.setup) parts.push({ name: 'Undo setup', moves: invertAlg(x.setup), text: `${invertAlg(x.setup)} undoes the setup.` });
    T.watch(host, parts, x.moves, [SPEFFZ.C, SPEFFZ[x.first], SPEFFZ[x.second]], 'The case: buffer, ' + x.first + ' and ' + x.second + ' are out of place. Press Next or Play.', 'Solved: all three corners are home.');
  }
  return box;
}

function pairDetails(x) {
  const d = el('details', 'ts-pair inv-pair');
  d.id = `pair-${x.pair}`;
  d.append(el('summary', null, `<span class="ts-pair-name">${x.first} → ${x.second}</span> <code>${notationHtml(x)}</code> <span class="bld-muted">${x.count} moves (rule ${x.shownCount})</span>`));
  d.addEventListener('toggle', async () => { if (d.open && d.children.length === 1) { const b = el('div', 'ts-pair-body'); b.append(el('p', 'ts-moves', `<code>${x.moves}</code> · <a href="pair-lookup.html?pair=${x.pair}">Pair lookup</a> · <a href="../practice/pair-drill.html?mode=inv&amp;pair=${x.pair}">Drill this pair</a>`), await pairPictures(x)); d.append(b); } });
  return d;
}

export async function mountInvPage(ids) {
  const $ = (id) => document.getElementById(id);
  // worked example: B then I
  const ex = rowOf('BI');
  const exHost = $(ids.example);
  exHost.append(el('p', null, `<strong>B → I</strong> is <code>${notationHtml(ex)}</code> = <code>${ex.moves}</code> (${ex.count} moves; the rule needs ${ex.shownCount}).`),
    await pairPictures(ex));
  // per helper: no setup (the bases), then one setup move
  for (const h of 'INV') {
    const host = $(ids.helpers[h]);
    const rows = INV.filter((x) => x.helper === h);
    host.append(el('p', null, `${rows.length} pairs. ${h} is on the corner with ${CORNER[h]}; the setups are ${SETUP_FACES[h]} turns. No setup: ${rows.filter((x) => !x.setup).length}; one setup move: ${rows.filter((x) => x.setup).length}. Every one is shorter than the rule's commutator.`));
    for (const [title, f] of [['No setup (the bases)', (x) => !x.setup], ['One setup move', (x) => !!x.setup]]) {
      const list = rows.filter(f).sort((a, b) => a.pair.localeCompare(b.pair));
      const g = el('details', 'ts-core');
      g.open = title.startsWith('No');
      g.append(el('summary', null, `<span><strong>${title}</strong><span class="ts-sum-base bld-muted">${list.length} pairs: ${list.map((x) => x.pair).join(' ')}</span></span>`));
      for (const x of list) g.append(pairDetails(x));
      host.append(g);
    }
  }
  // exceptions
  const exc = ['IR', 'RI', 'LV', 'VL', 'RV', 'VR', 'VW', 'WV'].map(rowOf);
  $(ids.exceptions).innerHTML = `<div class="table-wrap"><table class="bld-table"><thead><tr><th>Pair</th><th>Helper ${'I / N / V'}</th><th>Moves</th><th>Exception's best</th></tr></thead><tbody>
    ${exc.map((x) => `<tr><th><a href="#pair-${x.pair}" data-open="${x.pair}">${x.first} → ${x.second}</a></th><td><code>${notationHtml(x)}</code></td><td>${x.count}</td><td>${x.shownCount}</td></tr>`).join('')}</tbody></table></div>`;
  document.addEventListener('click', (e) => { const a = e.target.closest('a[data-open]'); if (!a) return; const d = document.getElementById(`pair-${a.dataset.open}`); if (d) { d.closest('details.ts-core').open = true; d.open = true; } });
  if (location.hash.startsWith('#pair-')) { const d = document.getElementById(location.hash.slice(1)); if (d) { d.closest('details.ts-core').open = true; d.open = true; d.scrollIntoView(); } }
}

// ---------------------------------------------------------------- Pair drill, "I N V" mode
export const INV_STORE = 'cubing-helper:pair-drill-inv';
export function invPool(f) { return INV.filter((x) => f.helpers.includes(x.helper) && f.setups.includes(x.setupMoves) && (!f.exceptionsOnly || ['IR', 'RI', 'LV', 'VL', 'RV', 'VR', 'VW', 'WV'].includes(x.pair))); }
export function pickInv(pool, current, rnd = Math.random) { if (!pool.length) return null; const rest = pool.length > 1 ? pool.filter((x) => x.pair !== current) : pool; return rest[Math.floor(rnd() * rest.length)]; }

export function mountInvDrill(root) {
  let st0 = {};
  try { st0 = JSON.parse(localStorage.getItem(INV_STORE)) || {}; } catch { /* private mode */ }
  const s = { pair: st0.pair || null, shown: st0.shown || 0, filters: { helpers: ['I', 'N', 'V'], setups: [0, 1], exceptionsOnly: false, ...(st0.filters || {}) } };
  const q = new URLSearchParams(location.search).get('pair');
  if (q && rowOf(q.toUpperCase())) { s.pair = q.toUpperCase(); s.shown = 0; }
  const save = () => { try { localStorage.setItem(INV_STORE, JSON.stringify(s)); } catch { /* private mode */ } };
  root.innerHTML = `<p class="drill-how">Pairs with I, N or V, done with that letter as the helper (<a href="../bld/orozco-inv.html">Helpers I, N, V</a>). Work it out, then reveal one step at a time.</p>
    <div class="rec-controls pd-controls">
      <button type="button" class="rec-btn rec-btn-primary" data-act="next">Next step</button>
      <button type="button" class="rec-btn" data-act="all">Show all</button>
      <button type="button" class="rec-btn" data-act="pair">Next pair</button>
    </div>
    <div class="drill-stage" aria-live="polite"></div>
    <form class="rec-settings" onsubmit="return false">
      <fieldset><legend>Helper</legend>${[...'INV'].map((h) => `<label><input type="checkbox" name="inv-h" value="${h}" /> ${h}</label>`).join('')}</fieldset>
      <fieldset><legend>Setup</legend><label><input type="checkbox" name="inv-s" value="0" /> none (the bases)</label><label><input type="checkbox" name="inv-s" value="1" /> one move</label></fieldset>
      <fieldset><legend>Exceptions</legend><label><input type="checkbox" name="inv-x" /> Only the 8 exception pairs</label></fieldset>
      <p class="bld-note inv-count"></p>
    </form>`;
  const stage = root.querySelector('.drill-stage');
  const form = root.querySelector('form');
  for (const i of form.querySelectorAll('[name=inv-h]')) i.checked = s.filters.helpers.includes(i.value);
  for (const i of form.querySelectorAll('[name=inv-s]')) i.checked = s.filters.setups.includes(+i.value);
  form.querySelector('[name=inv-x]').checked = s.filters.exceptionsOnly;
  const pool = () => invPool(s.filters);
  const newPair = () => { const p = pickInv(pool(), s.pair); s.pair = p ? p.pair : null; s.shown = 0; save(); draw(); };
  let drawn = '';
  async function draw() {
    root.querySelector('.inv-count').textContent = `${pool().length} pairs match.`;
    const x = s.pair && rowOf(s.pair);
    if (!x) { stage.innerHTML = '<p class="bld-note">No pair matches these filters.</p>'; return; }
    const steps = invSteps(x);
    stage.innerHTML = `<p class="pl-pair">${x.first} → ${x.second}</p><ol class="ts-steps">${steps.slice(0, s.shown).map((t) => `<li><strong>${t.title}:</strong> ${t.text}</li>`).join('')}</ol>`;
    if (s.shown >= STEP_COUNT) { const key = `${x.pair}`; drawn = key; const pics = await pairPictures(x); if (drawn === key && s.shown >= STEP_COUNT && s.pair === x.pair) stage.append(pics); }
  }
  root.addEventListener('click', (e) => { const b = e.target.closest('button[data-act]'); if (!b) return;
    if (b.dataset.act === 'next') { if (s.shown < STEP_COUNT) s.shown++; else return newPair(); }
    if (b.dataset.act === 'all') s.shown = STEP_COUNT;
    if (b.dataset.act === 'pair') return newPair();
    save(); draw(); });
  form.addEventListener('change', () => {
    s.filters.helpers = [...form.querySelectorAll('[name=inv-h]:checked')].map((i) => i.value);
    s.filters.setups = [...form.querySelectorAll('[name=inv-s]:checked')].map((i) => +i.value);
    s.filters.exceptionsOnly = form.querySelector('[name=inv-x]').checked;
    if (!pool().some((x) => x.pair === s.pair)) return newPair();
    save(); draw(); });
  if (!s.pair || !rowOf(s.pair)) newPair(); else draw();
}
