// Blind drills › U2 pairs: small corner solves made only of "U2 family" pairs ([R D^k R' , U2] with a setup that carries the
// buffer into the base; data/u2-pairs.js from log/2026-11-29-u2-pairs.mjs). Scrambles from js/three-style-trainer.js (the
// chosen pairs on different corners, undone with the 3-Style page's or Dylan's commutator, checked on the simulated cube:
// the memo from C is exactly the pairs and the U2 commutators solve it). u2Pool / u2Scramble are DOM-free, checked by
// log/2026-11-29-u2-drill-check.mjs.
import { u2Pairs } from '../data/u2-pairs.js?v=1';
import { trainerScramble } from './three-style-trainer.js?v=1';
import { threeStyleOurs } from '../data/three-style-ours.js';
import { threeStyleCorners } from '../data/three-style-corners.js';
import { scrambledState } from './bld-memo.js';
import { rotatableCube } from './cube-rotatable.js?v=5';
import { colourCore } from './three-style-families.js?v=12';

export const u2Pool = (setups) => u2Pairs.filter((e) => setups.includes(Math.min(3, e.setupMoves)));
export const u2Scramble = (setups, n, rnd = Math.random) => trainerScramble(u2Pool(setups), n, [threeStyleOurs, threeStyleCorners], rnd);

const el = (tag, cls, html) => { const x = document.createElement(tag); if (cls) x.className = cls; if (html !== undefined) x.innerHTML = html; return x; };
const fmt = (n) => { const m = n.match(/^\[([^:]+) : (\[.*\])\]$/); return m ? `[<span class="mv-setup">${m[1]}</span> : ${colourCore(m[2])}]` : colourCore(n); };

export function mountU2Drill(slot, { colours }) {
  const KEY = 'cubing-helper:u2-drill';
  let st = { setups: [1, 2], n: 2, scramble: null, pairs: [], shown: false };
  try { st = { ...st, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* keep the default */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* not saved */ } };
  const ROW = Object.fromEntries(u2Pairs.map((e) => [e.pair, e]));

  slot.append(el('div', 'ts-guide', `<p><strong>The idea:</strong> the U2 base <code>${colourCore("[R D2 R' , U2]")}</code> (and <code>${colourCore("[R D R' , U2]")}</code>,
    <code>${colourCore("[R D' R' , U2]")}</code>) never touches the buffer. The setup (orange) carries the <strong>buffer</strong> into one of the base's
    three spots, usually with an R, U or F turn, and the two letters into the other two. Do the setup, the base, then undo the setup.</p>
    <p class="bld-note">${u2Pairs.length} pairs are shorter this way than what you use now (rule or helper Q). Setup moves: ${[1, 2, 3].map((k) => `${k}: ${u2Pairs.filter((e) => Math.min(3, e.setupMoves) === k).length}`).join(' · ')}. Start with one-move setups. Why it works, and every pair: <a href="../bld/u2-family.html">U2 family</a>.</p>`));
  const form = el('div', 'rec-settings');
  form.innerHTML = `<fieldset><legend>Setup length</legend>
      <label><input type="checkbox" value="1" /> 1 move</label><label><input type="checkbox" value="2" /> 2 moves</label><label><input type="checkbox" value="3" /> 3 moves</label></fieldset>
    <label>Pairs <select><option>1</option><option>2</option><option>3</option></select></label>`;
  const boxes = [...form.querySelectorAll('input')], sel = form.querySelector('select');
  const err = el('p', 'drill-error');
  const scr = el('p', 'scramble-text'), pic = el('div', 'drill-cube');
  const controls = el('div', 'rec-controls');
  const fresh = el('button', 'rec-btn rec-btn-primary', 'New scramble'); fresh.type = 'button';
  const show = el('button', 'rec-btn', 'Show the answer'); show.type = 'button';
  controls.append(fresh, show);
  const ans = el('div');
  slot.append(form, err, controls, el('p', 'drill-label', 'Scramble (corners only; white top, green front):'), scr, pic, ans);
  let cube = null;

  function make() {
    err.textContent = '';
    const r = u2Scramble(st.setups, st.n);
    if (!r) { err.textContent = 'No scramble with those settings: tick more setup lengths or choose fewer pairs.'; return; }
    st.scramble = r.scramble; st.pairs = r.pairs.map((e) => e.pair); st.shown = false; save();
  }
  function draw() {
    boxes.forEach((b) => { b.checked = st.setups.includes(Number(b.value)); });
    sel.value = String(st.n);
    if (!st.scramble) make();
    if (!st.scramble) return;
    scr.innerHTML = `<code>${st.scramble}</code>`;
    const state = scrambledState(st.scramble);
    if (!cube) { cube = rotatableCube(state, { palette: colours, label: 'Scrambled cube; drag to turn it' }); pic.appendChild(cube.element); } else cube.update(state);
    show.textContent = st.shown ? 'Hide the answer' : 'Show the answer';
    ans.hidden = !st.shown;
    ans.innerHTML = `<p>Memo from C: <strong>${st.pairs.join(' ')}</strong></p>` + st.pairs.map((p) => { const e = ROW[p]; return `<div class="wr-result">
      <p class="wr-alg"><strong>${e.first} → ${e.second}</strong> <code>${fmt(e.notation)}</code> · ${e.count} moves <span class="bld-muted">(now ${e.now}, ${e.nowFrom})</span></p>
      <p class="bld-note">Setup <span class="mv-setup">${e.setup}</span> carries the buffer into the ${e.spots.buffer} position, ${e.first} into ${e.spots.first} and ${e.second} into ${e.spots.second}; the base cycles ${e.spots.buffer} → ${e.spots.first} → ${e.spots.second}. <a href="../bld/pair-lookup.html?pair=${p}">Pair lookup</a></p></div>`; }).join('');
  }
  boxes.forEach((b) => b.addEventListener('change', () => { st.setups = boxes.filter((x) => x.checked).map((x) => Number(x.value)); if (!st.setups.length) st.setups = [1]; st.scramble = null; draw(); }));
  sel.addEventListener('change', () => { st.n = Number(sel.value); st.scramble = null; draw(); });
  fresh.addEventListener('click', () => { st.scramble = null; draw(); cube?.reset?.(); });
  show.addEventListener('click', () => { st.shown = !st.shown; save(); draw(); });
  return { show: draw };
}
