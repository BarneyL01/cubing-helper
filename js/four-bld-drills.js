// 4x4 blind drills (4x4/blind-drills.html): Letters (which letter is the outlined sticker), Small solves (only wings or only
// x-centres out of place), Whole memo (a full 4x4 scramble). Scrambles and answers come from js/four-bld.js and are checked by
// log/2026-12-25-4bld-drills-check.mjs. State in localStorage cubing-helper:4bld-drills.
import { WING_LETTERS, XCENTRE_LETTERS, R2, U2 } from '../data/four-bld.js?v=5';
import { WING, XC, LETTERS, plan4, scrambled, smallSolve, randomScramble4, centreSet, startCube } from './four-bld.js?v=5';
import { net4 } from './four-bld-page.js?v=6';
import { rotatableCube } from './cube-rotatable.js?v=6';
import { turnOf } from './nxn-player.js?v=8';
const PAL = { U: '#ffffff', D: '#ffd500', F: '#009b48', B: '#0046ad', R: '#b71234', L: '#ff5800', X: '#6b7280' };
const units = (state) => state.map((x) => ({ ...x, p: x.p.map((v) => v / 2) }));
// 3D picture (2026-12-25, owner): two cubes side by side as on Trace check: one to turn (front, top, right to start) and a fixed
// view from the back, bottom and left
function twoCubes(state) {
  const opts = { palette: PAL, size: 4, turnOf };
  const main = rotatableCube(units(state), { ...opts, label: 'Scrambled 4x4, front, top and right; drag to turn it' });
  const back = rotatableCube(units(state), { ...opts, label: 'The same 4x4 from the back: back, bottom and left' });
  back.setView([-1, -1, -1]);
  const fig = (cube, text) => { const f = document.createElement('figure'); f.append(cube.element.querySelector('.cube-rot-stage')); const c = document.createElement('figcaption'); c.textContent = text; f.append(c); return f; };
  const wrap = document.createElement('div'); const two = document.createElement('div'); two.className = 'fb-two';
  two.append(fig(main, 'Turn this one'), fig(back, 'Back, bottom, left'));
  two.lastChild.classList.add('fb-back');
  wrap.append(two, main.element.querySelector('.cube-rot-buttons'));
  return wrap;
}

const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html !== undefined) n.innerHTML = html; return n; };
const KEY = 'cubing-helper:4bld-drills';
const keyOf = (s) => `${s.p.join()}|${s.n.join()}`;
const labels = (T) => Object.fromEntries(LETTERS.map((l) => [keyOf(T[l]), l]));
const grouped = (ls) => { const g = []; for (let i = 0; i < ls.length; i += 2) g.push(ls.slice(i, i + 2).join('')); return g.join(' ') || '(none)'; };
const coloursOf = (state) => new Map(state.map((s) => [keyOf(s), s.colour]));
const NAME = { wings: 'Wings', xcentres: 'X-centres' };

export function mountDrills(root) {
  let st = { pic: 'net', letterPic: '3d', mode: 'letters', letterType: 'both', letter: null, letterKind: 'wings', small: { type: 'wings', n: 4 }, smallCur: null, whole: null, shown: false };
  try { st = { ...st, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* default */ }
  const q = new URLSearchParams(location.search).get('mode');
  if (['letters', 'small', 'whole'].includes(q)) st.mode = q;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* not saved */ } };

  const modes = el('div', 'pd-modes'); modes.setAttribute('role', 'group'); modes.setAttribute('aria-label', 'Drill');
  const btn = (txt, cls = 'rec-btn') => { const b = el('button', cls, txt); b.type = 'button'; return b; };
  const mb = { letters: btn('Letters'), small: btn('Small solves'), whole: btn('Whole memo') };
  Object.values(mb).forEach((b) => modes.append(b));
  const settings = el('div', 'rec-settings');
  const stage = el('div', 'drill-stage'); stage.setAttribute('aria-live', 'polite');
  const controls = el('div', 'rec-controls');
  const show = btn('Show the answer', 'rec-btn rec-btn-primary'), next = btn('Next');
  controls.append(show, next);
  const answer = el('div');
  root.append(modes, settings, stage, controls, answer);

  // net or 3D for a scrambled state
  function picture(state) {
    const box = el('div');
    const sw = el('div', 'pd-modes'); sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', 'Picture');
    for (const [v, t] of [['net', 'Flat net'], ['3d', '3D cube']]) { const b = btn(t); b.setAttribute('aria-pressed', String(st.pic === v)); b.addEventListener('click', () => { st.pic = v; save(); draw(); }); sw.append(b); }
    box.append(sw);
    if (st.pic === '3d') box.append(twoCubes(state)); else box.append(el('div', 'fb-nets', `<figure>${net4({ colours: coloursOf(state), aria: 'Scrambled 4x4' })}</figure>`));
    return box;
  }

  // ---- letters
  function newLetter() {
    const kinds = st.letterType === 'both' ? ['wings', 'xcentres'] : [st.letterType];
    const kind = kinds[Math.floor(Math.random() * kinds.length)];
    let l; do { l = LETTERS[Math.floor(Math.random() * 24)]; } while (`${kind}${l}` === `${st.letterKind}${st.letter}`);
    st.letter = l; st.letterKind = kind; st.shown = false; save();
  }
  function drawLetters() {
    settings.innerHTML = `<fieldset><legend>Stickers</legend>${[['both', 'Both'], ['wings', 'Wings'], ['xcentres', 'X-centres']].map(([v, t]) => `<label><input type="radio" name="fb-lt" value="${v}" ${st.letterType === v ? 'checked' : ''}/> ${t}</label>`).join(' ')}</fieldset>`;
    settings.querySelectorAll('input').forEach((i) => i.addEventListener('change', () => { st.letterType = i.value; newLetter(); draw(); }));
    if (!st.letter) newLetter();
    const T = st.letterKind === 'wings' ? WING : XC;
    stage.innerHTML = `<p class="drill-label">Which letter is the outlined ${st.letterKind === 'wings' ? 'wing' : 'x-centre'} sticker?</p>`;
    // 3D (default since 2026-12-25, owner) or the flat net
    const sw = el('div', 'pd-modes'); sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', 'Picture');
    for (const [v, t] of [['3d', '3D cube'], ['net', 'Flat net']]) { const b = btn(t); b.setAttribute('aria-pressed', String(st.letterPic === v)); b.addEventListener('click', () => { st.letterPic = v; save(); draw(); }); sw.append(b); }
    stage.append(sw);
    const sk = T[st.letter]; const uKey = `${sk.p.map((v) => v / 2).join()}|${sk.n.join()}`;
    if (st.letterPic === '3d') {
      const cube = rotatableCube(units(startCube()), { palette: PAL, size: 4, turnOf, label: 'Solved 4x4 with one sticker outlined; drag to turn it' });
      cube.setView(sk.p); // the outlined sticker's piece faces you
      cube.setMarks({ [uKey]: '#ff1fa6' }, st.shown ? { [uKey]: st.letter } : {});
      stage.append(cube.element);
    } else stage.append(el('div', 'fb-nets', `<figure>${net4({ mark: new Set([keyOf(sk)]), aria: 'Solved 4x4 with one sticker outlined' })}</figure>`));
    const name = st.letterKind === 'wings' ? WING_LETTERS[st.letter] : XCENTRE_LETTERS[st.letter];
    answer.innerHTML = `<p class="drill-big">${st.letter}</p><p>${name}${st.letterKind === 'wings' && st.letter === R2.buffer ? ' (the wing buffer)' : ''}${st.letterKind === 'xcentres' && st.letter === U2.buffer ? ' (the x-centre buffer)' : ''}</p>
      <div class="fb-nets"><figure>${net4({ labels: labels(T), mark: new Set([keyOf(T[st.letter])]), aria: 'All letters' })}</figure></div>`;
  }

  // ---- small solves
  function newSmall() { const r = smallSolve({ type: st.small.type, n: st.small.n }); st.smallCur = r && { scramble: r.scramble, type: r.type, n: st.small.n }; st.shown = false; save(); }
  function drawSmall() {
    const max = 12;
    settings.innerHTML = `<fieldset><legend>Pieces</legend>${[['wings', 'Wings (r2)'], ['xcentres', 'X-centres (U2)']].map(([v, t]) => `<label><input type="radio" name="fb-st" value="${v}" ${st.small.type === v ? 'checked' : ''}/> ${t}</label>`).join(' ')}</fieldset>
      <label>Letters <select id="fb-n">${Array.from({ length: max - 1 }, (_, i) => i + 2).map((n) => `<option ${n === st.small.n ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <p class="bld-note">An odd number of letters means parity: ${st.small.type === 'wings' ? 'the wing parity algorithm' : 'one more U2'} at the end.${st.small.type === 'xcentres' ? ` Answers use ${centreSet() === 'jperm' ? "J Perm's" : "blind-solver's"} setups (switch on the <a href="blind.html#xcentres">4x4 blind page</a>).` : ''}</p>`;
    settings.querySelectorAll('input[name="fb-st"]').forEach((i) => i.addEventListener('change', () => { st.small.type = i.value; newSmall(); draw(); }));
    settings.querySelector('#fb-n').addEventListener('change', (e) => { st.small.n = Number(e.target.value); newSmall(); draw(); });
    if (!st.smallCur || st.smallCur.type !== st.small.type || st.smallCur.n !== st.small.n) newSmall();
    const cur = st.smallCur;
    const state = scrambled(cur.scramble);
    stage.innerHTML = `<p class="drill-label">Scramble (white top, green front). Only ${cur.type === 'wings' ? 'wings' : 'x-centres'} are out of place: memo them, then solve.</p>
      <p class="scramble-text"><code>${cur.scramble}</code></p>`;
    stage.append(picture(state));
    const p = plan4(cur.scramble, { jpermCentres: centreSet() === 'jperm' });
    const list = cur.type === 'wings' ? p.wings : p.xc;
    const par = cur.type === 'wings' ? p.parity.wings : p.parity.xcentres;
    answer.innerHTML = `<p class="drill-big" style="font-size:1.6rem">${grouped(list.map((t) => t.letter))}</p>
      <ol class="bld-list">${list.map((t, i) => `<li><strong>${t.letter}</strong>${i % 2 ? ' (2nd)' : ''}${t.done !== t.letter ? ` → do ${t.done}'s` : ''}: <code>${t.moves}</code></li>`).join('')}</ol>
      ${par ? `<p>Odd: then ${cur.type === 'wings' ? `the wing parity <code>${R2.parity}</code>` : '<code>U2</code>'}.</p>` : ''}`;
  }

  // ---- whole memo
  function newWhole() { st.whole = randomScramble4(40); st.shown = false; save(); }
  function drawWhole() {
    settings.innerHTML = '<p class="bld-note">Memo corners (from C), then wings (from U), then x-centres (from A). The cube is taken as it is (no choosing the best hold), so the x-centres have a few more letters than in a real solve.</p>';
    if (!st.whole) newWhole();
    const state = scrambled(st.whole);
    stage.innerHTML = `<p class="scramble-text"><code>${st.whole}</code></p>`;
    stage.append(picture(state));
    const p = plan4(st.whole, { jpermCentres: centreSet() === 'jperm' });
    const row = (t, list, par) => `<tr><th>${t}</th><td class="fb-memo">${grouped(list.map((x) => x.letter))}</td><td>${list.length}${par ? ' (odd)' : ''}</td></tr>`;
    answer.innerHTML = `<div class="table-wrap"><table class="bld-table"><thead><tr><th>Part</th><th>Memo</th><th>Letters</th></tr></thead><tbody>
      ${row('Corners', p.corners, p.parity.corners)}${row('Wings', p.wings, p.parity.wings)}${row('X-centres', p.xc, p.parity.xcentres)}</tbody></table></div>
      <p class="bld-note">Every letter's moves: <a href="blind.html#example">the worked example</a> works the same way.</p>`;
  }

  function draw() {
    for (const [m, b] of Object.entries(mb)) b.setAttribute('aria-pressed', String(st.mode === m));
    ({ letters: drawLetters, small: drawSmall, whole: drawWhole })[st.mode]();
    answer.hidden = !st.shown;
    show.textContent = st.shown ? 'Hide the answer' : 'Show the answer';
    next.textContent = st.mode === 'letters' ? 'Next letter' : 'New scramble';
  }
  for (const [m, b] of Object.entries(mb)) b.addEventListener('click', () => { st.mode = m; st.shown = false; save(); draw(); });
  show.addEventListener('click', () => { st.shown = !st.shown; save(); draw(); });
  next.addEventListener('click', () => { ({ letters: newLetter, small: newSmall, whole: newWhole })[st.mode](); draw(); });
  draw();
}
export { NAME };
