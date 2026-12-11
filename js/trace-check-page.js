// Trace check page (3x3/practice/trace-check.html): check my trace, coverage and parity worksheet,
// Find the mistake drill, and the error log. Logic is in js/trace-check.js and js/trace-log.js (no DOM there).
import { randomScramble } from './bld-memo.js';
import { colourNet } from './bld-net.js?v=5';
import { rotatableCube } from './cube-rotatable.js?v=5';
import {
  checkTrace, scrambleFacts, coverage, parseLetters, asPairs, findMistakeItem, CODES, CODE_NAMES, CORNERS, EDGES,
} from './trace-check.js?v=1';
import * as TL from './trace-log.js?v=2';

const $ = (id) => document.getElementById(id);
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };
const btn = (cls, text) => { const b = el('button', `btn ${cls || ''}`.trim(), text); b.type = 'button'; return b; };

const SCHEMES = {
  wca: { U: '#ffffff', D: '#ffd500', F: '#009b48', B: '#0046ad', R: '#b71234', L: '#ff5800' },
  yellow: { U: '#ffd500', D: '#ffffff', F: '#009b48', B: '#0046ad', R: '#ff5800', L: '#b71234' },
};
const SCHEME_KEY = 'cubing-helper:bld-scheme';
const KEY = 'cubing-helper:trace-check';
let scheme = 'wca';
try { if (SCHEMES[localStorage.getItem(SCHEME_KEY)]) scheme = localStorage.getItem(SCHEME_KEY); } catch { /* default */ }
let st = { pic: 'net', mode: 'live', fields: { edges: '', corners: '', twists: '', flips: '' }, parity: null, ticked: { corners: [], edges: [] }, weight: false };
try { st = { ...st, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* default */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* not saved */ } };
let log = TL.loadLog(localStorage);
const saveTheLog = () => { if (!TL.saveLog(localStorage, log)) $('log-msg').textContent = 'The log could not be saved on this device (storage is off or full). Export it to keep it.'; };
let facts = null;

// ---------- picture: flat net or a 3D cube you can turn (one switch for the scramble and Find the mistake)
let mainCube = null, backCube = null, drillCube = null, drillCubeFor = null;
// two views side by side (2026-12-11, owner): the cube you can turn (front, top, right to start) and a fixed view from the
// opposite corner (back, bottom, left), so every face shows without turning
const BACK_VIEW = [-1, -1, -1];
const threeD = () => st.pic === '3d';
function drawPic() {
  document.querySelectorAll('[data-pic]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pic === st.pic)));
  $('net').hidden = threeD(); $('cube3d').hidden = !threeD();
  if (!facts) return;
  if (threeD()) {
    if (!mainCube) {
      mainCube = rotatableCube(facts.state, { palette: SCHEMES[scheme], label: 'Scrambled cube, front, top and right; drag to turn it' });
      backCube = rotatableCube(facts.state, { palette: SCHEMES[scheme], label: 'The same cube from the back: back, bottom and left' });
      backCube.setView(BACK_VIEW);
      const fig = (cube, text, cls) => { const f = document.createElement('figure'); f.className = `tc-view ${cls}`; f.append(cube.element.querySelector('.cube-rot-stage'));
        const c = document.createElement('figcaption'); c.textContent = text; f.append(c); return f; };
      const two = document.createElement('div'); two.className = 'tc-two-views';
      two.append(fig(mainCube, 'Turn this one (drag or the buttons)', 'tc-view-main'), fig(backCube, 'Back, bottom, left (fixed)', 'tc-view-back'));
      $('cube3d').replaceChildren(two, mainCube.element.querySelector('.cube-rot-buttons'));
    } else { mainCube.update(facts.state); backCube.update(facts.state); backCube.setView(BACK_VIEW); }
  } else $('net').innerHTML = colourNet(facts.state, SCHEMES[scheme]);
}
document.querySelectorAll('[data-pic]').forEach((b) => b.addEventListener('click', () => { st.pic = b.dataset.pic; save(); drawPic(); drawDrill(); }));

const FACE_TURNS = /^([RLUDFB](2'?|'2?)?\s*)*$/;
const clean = (s) => s.trim().split(/\s+/).filter(Boolean).join(' ');
const FIELDS = ['edges', 'corners', 'twists', 'flips'];

// ---------- scramble
function useScramble(scramble, keepPrevious = true) {
  if (keepPrevious && typeof st.scramble === 'string' && scramble !== st.scramble) st.previous = st.scramble;
  st.scramble = scramble;
  facts = scrambleFacts(scramble);
  $('scramble').textContent = scramble || '(solved cube)';
  drawPic();
  mainCube?.reset();
  $('previous-scramble').hidden = typeof st.previous !== 'string';
  const url = new URL(location.href);
  url.searchParams.set('scramble', scramble);
  history.replaceState(null, '', url);
  $('result').replaceChildren();
  save();
  drawWorksheet();
  queueMicrotask(() => drawTimer()); // after the module has run (drawTimer's state is declared further down)
}
function newTrace() {
  st.fields = { edges: '', corners: '', twists: '', flips: '' }; st.parity = null;
  FIELDS.forEach((f) => { $(`f-${f}`).value = ''; });
  drawEchoes(); drawParity();
}
$('new-scramble').addEventListener('click', () => { newTrace(); useScramble(randomScramble()); });
$('previous-scramble').addEventListener('click', () => { const back = st.previous; st.previous = st.scramble; newTrace(); useScramble(back, false); });
$('own-toggle').addEventListener('click', () => {
  const open = $('own-form').hidden;
  $('own-form').hidden = !open;
  $('own-toggle').setAttribute('aria-expanded', String(open));
  if (open) $('own-input').focus();
});
$('own-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const moves = $('own-input').value.replace(/[’‘`´]/g, "'").trim().split(/\s+/).filter(Boolean);
  const bad = moves.filter((m) => !/^[RLUDFB](2'?|'2?)?$/.test(m));
  $('own-error').hidden = !bad.length && moves.length > 0;
  if (!moves.length) { $('own-error').textContent = 'Type a scramble first.'; return; }
  if (bad.length) { $('own-error').textContent = `Not a face turn: ${bad.join(' ')}`; return; }
  newTrace(); useScramble(moves.join(' '));
});
$('scheme').value = scheme;
$('scheme').addEventListener('change', () => {
  scheme = $('scheme').value;
  try { localStorage.setItem(SCHEME_KEY, scheme); } catch { /* not saved */ }
  mainCube = null; drillCube = null; // the 3D cubes take the colours when they are made
  drawPic();
  drawDrill();
});

// ---------- fields
function drawEchoes() {
  for (const f of FIELDS) {
    const ls = parseLetters(st.fields[f]);
    const bad = ls.filter((l) => l > 'X');
    $(`e-${f}`).textContent = ls.length ? `${asPairs(ls)} (${ls.length})${bad.length ? ` · not a Speffz letter: ${bad.join(' ')}` : ''}` : '';
  }
}
for (const f of FIELDS) {
  $(`f-${f}`).value = st.fields[f] || '';
  $(`f-${f}`).addEventListener('input', () => { st.fields[f] = $(`f-${f}`).value; save(); drawEchoes(); drawWorksheet(); });
}
function drawParity() {
  $('parity-yes').setAttribute('aria-pressed', String(st.parity === true));
  $('parity-no').setAttribute('aria-pressed', String(st.parity === false));
}
$('parity-yes').addEventListener('click', () => { st.parity = st.parity === true ? null : true; save(); drawParity(); });
$('parity-no').addEventListener('click', () => { st.parity = st.parity === false ? null : false; save(); drawParity(); });
$('clear-trace').addEventListener('click', () => { newTrace(); save(); drawWorksheet(); $('result').replaceChildren(); });

// ---------- worksheet
const live = () => st.mode === 'live';
function tilesInto(box, name, cv) {
  box.replaceChildren();
  for (const t of cv.tiles) {
    const tile = el(live() || t.isBuffer ? 'div' : 'button', `tc-tile${t.covered ? ' is-covered' : ''}${t.isBuffer ? ' is-buffer' : ''}${t.solved ? ' is-solved' : ''}`);
    if (tile.tagName === 'BUTTON') {
      tile.type = 'button';
      tile.setAttribute('aria-pressed', String(t.ticked));
      tile.addEventListener('click', () => {
        const set = new Set(st.ticked[name]);
        set.has(t.piece) ? set.delete(t.piece) : set.add(t.piece);
        st.ticked[name] = [...set]; save(); drawWorksheet();
      });
    }
    tile.append(el('strong', null, t.label), el('span', 'tc-tile-rest', t.letters.slice(1).join(' ')));
    tile.append(el('span', 'tc-tile-tag', t.isBuffer ? 'buffer' : t.solved ? 'solved' : t.covered ? '✓' : ''));
    box.append(tile);
  }
}
function drawWorksheet() {
  const f = live() ? facts : null;
  const parts = [['corners', 'twists', 'Corners', CORNERS], ['edges', 'flips', 'Edges', EDGES]];
  for (const [name, inName, title, K] of parts) {
    const letters = parseLetters(st.fields[name]), listed = parseLetters(st.fields[inName]);
    const cv = coverage(name, letters, listed, f, new Set(live() ? [] : st.ticked[name]));
    $(`ws-${name}-line`).innerHTML = `<strong>${title}</strong>: covered ${cv.covered} of ${cv.total}. ${cv.notCovered.length ? `Not covered: <strong>${cv.notCovered.join(', ')}</strong>.` : 'All covered.'}`;
    tilesInto($(`ws-${name}`), name, cv);
    let count = `${title} targets so far ${letters.length}.`;
    if (f) {
      const inPlace = new Set(f[name].inPlace.map((x) => x.piece));
      const listedOk = new Set(listed.filter((l) => K.piece[l] && inPlace.has(K.piece[l])).map((l) => K.piece[l])).size;
      const exp = f[name].expected - 2 * listedOk;
      count += ` Expected ${exp}${listedOk ? ` (${f[name].expected} − 2 × ${listedOk} listed)` : ''}.`;
    }
    $(`ws-${name}-count`).textContent = count;
  }
  const n = parseLetters(st.fields.edges).length;
  $('ws-parity').innerHTML = n ? `Edge targets ${n}: ${n % 2 ? 'odd, parity <strong>Yes</strong>' : 'even, parity <strong>No</strong>'}` : 'Edge targets 0: type the edge letters to see parity.';
  $('ws-blank-note').hidden = live();
}
function drawMode() {
  document.querySelectorAll('input[name="tc-mode"]').forEach((r) => { r.checked = r.value === st.mode; });
  $('tc-scramble-panel').hidden = !live();
  $('tc-check-part').hidden = !live();
  drawWorksheet();
}
document.querySelectorAll('input[name="tc-mode"]').forEach((r) => r.addEventListener('change', () => { st.mode = r.value; save(); drawMode(); }));

// ---------- check
const LIST_FIELD = { edges: 'edges', corners: 'corners', flips: 'flips', twists: 'twists' };
function continuationLine(m) {
  if (!m.continuation) return null;
  const keep = m.keep || [], rest = m.continuation.map((x) => x.letter);
  const p = el('p', 'tc-cont');
  p.append(el('span', 'bld-muted', 'The right trace from here: '));
  const all = [...keep, ...rest];
  const shown = el('span', 'tc-cont-letters');
  all.forEach((l, i) => {
    if (i && i % 2 === 0) shown.append(' ');
    const s = el('span', i >= keep.length ? 'tc-new' : '', l);
    if (i >= keep.length && m.continuation[i - keep.length].cycleBreak) s.classList.add('tc-break');
    shown.append(s);
  });
  p.append(all.length ? shown : el('span', null, 'no more letters'));
  return p;
}
function drawResult(r) {
  const box = $('result');
  box.replaceChildren();
  if (r.ok) { box.append(el('p', 'tc-ok', 'Correct. Your trace solves the cube, and parity is right.')); return; }
  const m = r.first;
  box.append(el('p', 'tc-bad', m.message), el('p', 'bld-muted', CODE_NAMES[m.code]));
  const c = continuationLine(m);
  if (c) box.append(c);
  if (LIST_FIELD[m.list] && (m.list === 'edges' || m.list === 'corners') && m.keep) {
    const retry = btn('', 'Retry from this step');
    retry.addEventListener('click', () => {
      const f = m.list;
      st.fields[f] = asPairs(m.keep) + (m.keep.length ? ' ' : '');
      $(`f-${f}`).value = st.fields[f]; save(); drawEchoes(); drawWorksheet();
      $(`f-${f}`).focus();
      box.replaceChildren(el('p', 'bld-muted', `Kept the ${m.keep.length} right letters before step ${m.step}. Carry on from there.`));
    });
    box.append(retry);
  }
  const rest = r.mistakes.slice(1);
  if (rest.length) box.append(el('p', 'bld-note', `Also: ${rest.map((x) => x.message).join(' · ')}`));
}
// ---------- timer: Start, then it runs until a check is correct; that check is logged with the time and the number of checks
export const fmtTime = (ms) => { const t = Math.floor(ms / 100); const m = Math.floor(t / 600), s = Math.floor((t % 600) / 10); return `${m}:${String(s).padStart(2, '0')}.${t % 10}`; };
let timerRaf = 0;
const running = () => !!(st.timer && st.timer.scramble === st.scramble);
function drawTimer() {
  cancelAnimationFrame(timerRaf);
  if (st.timer && st.timer.scramble !== st.scramble) { st.timer = null; save(); } // a new scramble cancels it
  $('timer-btn').textContent = running() ? 'Cancel timer' : 'Start timer';
  $('tc-timer').classList.toggle('is-running', running());
  if (running()) {
    const tick = () => { $('timer-time').textContent = fmtTime(Date.now() - st.timer.start); timerRaf = requestAnimationFrame(tick); };
    tick();
    $('timer-note').textContent = st.timer.tries ? `${st.timer.tries} ${st.timer.tries === 1 ? 'check' : 'checks'} so far. It stops when a check is correct.` : 'Running. It stops on your first correct check.';
  } else if (st.lastTime && st.lastTime.scramble === st.scramble) {
    $('timer-time').textContent = fmtTime(st.lastTime.ms);
    $('timer-note').textContent = `Correct in ${fmtTime(st.lastTime.ms)}, ${st.lastTime.tries} ${st.lastTime.tries === 1 ? 'check' : 'checks'}.`;
  } else { $('timer-time').textContent = '0:00.0'; $('timer-note').textContent = 'Times your trace. It stops on your first correct check.'; }
}
$('timer-btn').addEventListener('click', () => {
  if (running()) { st.timer = null; st.lastTime = null; } else { st.timer = { start: Date.now(), tries: 0, scramble: st.scramble }; st.lastTime = null; }
  save(); drawTimer();
});

let lastLogged = '';
$('check-btn').addEventListener('click', () => {
  if (st.parity === null) { $('result').replaceChildren(el('p', 'tc-bad', 'Set Parity to Yes or No first: that is part of the check.')); return; }
  const trace = { ...st.fields, parity: st.parity };
  const r = checkTrace(st.scramble, trace, facts);
  drawResult(r);
  let timed = null;
  if (running()) {
    st.timer.tries++;
    if (r.ok) {
      timed = { ms: Date.now() - st.timer.start, tries: st.timer.tries, scramble: st.scramble };
      st.timer = null; st.lastTime = timed;
      $('timer-time').textContent = fmtTime(timed.ms);
      $('timer-note').textContent = `Correct in ${fmtTime(timed.ms)}, ${timed.tries} ${timed.tries === 1 ? 'check' : 'checks'}. Logged below.`;
      $('result').prepend(el('p', 'tc-ok', `Time: ${fmtTime(timed.ms)} (${timed.tries} ${timed.tries === 1 ? 'check' : 'checks'}).`));
      lastLogged = ''; // always log the timed result
    }
    save(); drawTimer();
  }
  const sig = JSON.stringify([st.scramble, trace]);
  if (sig !== lastLogged) {
    lastLogged = sig;
    const attempt = TL.attemptOn(log, st.scramble);
    const before = log.entries.some((e) => e.source === 'check' && e.scramble === st.scramble && e.type === 'none');
    log = TL.addEntry(log, { source: 'check', scramble: st.scramble, type: r.first ? r.first.code : 'none', list: r.first?.list, step: r.first?.step, ms: timed?.ms, tries: timed?.tries, attempt });
    saveTheLog(); drawStats();
    $('result').prepend(el('p', 'tc-line tc-attempt', before ? `Check ${attempt} on this scramble (already right before; the first correct check counts).`
      : r.ok ? `Right on check ${attempt} of this scramble${attempt === 1 ? ': first try.' : '.'}` : `Check ${attempt} on this scramble: not right yet.`));
  }
});

// ---------- Find the mistake
let drill = st.drill || null;
function topDrillType() { const t = TL.stats(log).top; return CODES.includes(t) ? t : null; }
function newDrill() {
  const top = st.weight ? topDrillType() : null;
  const type = top && Math.random() < 0.5 ? top : null;
  const item = findMistakeItem({ type, scrambleFn: (r) => randomScramble(25, r) });
  drill = item ? { scramble: item.scramble, trace: item.trace, planted: item.planted, message: item.result.first.message, keep: item.result.first.keep || null, continuation: item.result.first.continuation || null, tap: null, answer: null } : null;
  st.drill = drill; save(); drawDrill();
}
function drawDrill() {
  const box = $('drill-box');
  box.replaceChildren();
  if (!drill) { box.append(el('p', 'bld-muted', 'Press New trace.')); return; }
  const f = scrambleFacts(drill.scramble);
  box.append(el('p', 'drill-label', 'Scramble'), el('code', 'tc-drill-scramble', drill.scramble));
  if (threeD()) {
    // one cube kept across redraws, so tapping a letter does not reset how you turned it
    if (!drillCube) drillCube = rotatableCube(f.state, { palette: SCHEMES[scheme], label: 'Scrambled cube; drag to turn it' });
    else if (drillCubeFor !== drill.scramble) { drillCube.update(f.state); drillCube.reset(); }
    drillCubeFor = drill.scramble;
    const holder = el('div', 'tc-drill-cube'); holder.append(drillCube.element); box.append(holder);
  } else { const net = el('div', 'tc-drill-net'); net.innerHTML = colourNet(f.state, SCHEMES[scheme]); box.append(net); }
  const done = drill.answer !== null;
  const chip = (label, at, extra = '') => {
    const b = el('button', `tc-chip${extra}`, label); b.type = 'button';
    const sel = drill.tap && drill.tap.list === at.list && drill.tap.step === at.step;
    if (sel) b.classList.add('is-picked');
    if (done && drill.planted.list === at.list && drill.planted.step === at.step) b.classList.add('is-answer');
    b.disabled = done;
    b.addEventListener('click', () => { drill.tap = at; save(); drawDrill(); });
    return b;
  };
  for (const [list, title] of [['edges', 'Edges (from U)'], ['corners', 'Corners (from C)']]) {
    const row = el('div', 'tc-chip-row');
    row.append(el('span', 'tc-chip-title', title));
    const ls = drill.trace[list].split('');
    ls.forEach((l, i) => row.append(chip(l, { list, step: i + 1 }, i % 2 === 1 ? ' tc-chip-2nd' : '')));
    row.append(chip('end', { list, step: ls.length + 1 }, ' tc-chip-end'));
    box.append(row);
  }
  const lineRow = el('div', 'tc-chip-row');
  lineRow.append(chip(`Twisted: ${drill.trace.twists ? drill.trace.twists.split('').join(' ') : 'none'}`, { list: 'twists', step: null }, ' tc-chip-wide'));
  lineRow.append(chip(`Flipped: ${drill.trace.flips ? drill.trace.flips.split('').join(' ') : 'none'}`, { list: 'flips', step: null }, ' tc-chip-wide'));
  lineRow.append(chip(`Parity: ${drill.trace.parity ? 'Yes' : 'No'}`, { list: 'parity', step: null }, ' tc-chip-wide'));
  box.append(lineRow);
  box.append(el('p', 'bld-note', '“end” = the letters stop too early. Tap a letter, “end”, or one of the three lines.'));
  if (drill.tap && !done) {
    box.append(el('p', 'drill-label', 'What kind of mistake?'));
    const types = el('div', 'tc-type-list');
    for (const c of CODES) {
      const b = btn('', CODE_NAMES[c]);
      b.addEventListener('click', () => {
        drill.answer = c;
        const right = c === drill.planted.type && drill.tap.list === drill.planted.list && drill.tap.step === drill.planted.step;
        drill.right = right;
        log = TL.addEntry(log, { source: 'drill', type: drill.planted.type, right, answered: c, list: drill.planted.list, step: drill.planted.step, scramble: drill.scramble });
        saveTheLog(); drawStats(); save(); drawDrill();
      });
      types.append(b);
    }
    box.append(types);
  }
  if (done) {
    const placeRight = drill.tap.list === drill.planted.list && drill.tap.step === drill.planted.step;
    box.append(el('p', drill.right ? 'tc-ok' : 'tc-bad', drill.right ? 'Right.' : `Not quite: ${placeRight ? 'right place' : 'wrong place'}, ${drill.answer === drill.planted.type ? 'right kind' : 'wrong kind'}.`));
    box.append(el('p', null, drill.message), el('p', 'bld-muted', `Kind: ${CODE_NAMES[drill.planted.type]}`));
    const c = continuationLine({ keep: drill.keep, continuation: drill.continuation });
    if (c) box.append(c);
    const next = btn('primary', 'Next trace');
    next.addEventListener('click', newDrill);
    box.append(next);
  }
}
$('drill-weight').checked = !!st.weight;
$('drill-weight').addEventListener('change', () => { st.weight = $('drill-weight').checked; save(); });
$('drill-new').addEventListener('click', newDrill);

// ---------- error log
function drawStats() {
  const s = TL.stats(log);
  const box = $('stats');
  box.replaceChildren();
  box.append(el('p', 'tc-line', `Trace accuracy: ${s.accuracy.right} of the last ${s.accuracy.of} checks correct.`));
  const ps = s.perScramble;
  if (ps.scrambles) {
    box.append(el('p', 'tc-line', `Per scramble (last ${ps.scrambles}): right on the first check ${ps.firstTry}, right on a later check ${ps.later}, not right yet ${ps.notYet}.${ps.mean !== null ? ` Checks until right: ${ps.mean.toFixed(1)} on average.` : ''}`));
    const t = el('table', 'bld-table tc-count-table');
    t.createCaption().textContent = `Checks until right (last ${ps.scrambles} scrambles)`;
    const h = t.createTHead().insertRow(); ['Checks', 'Scrambles'].forEach((x) => h.append(el('th', null, x)));
    const b = t.createTBody();
    for (const [k, v] of [['1 (first try)', ps.dist[1]], ['2', ps.dist[2]], ['3', ps.dist[3]], ['4 or more', ps.dist['4+']], ['Not right yet', ps.notYet]]) { const r = b.insertRow(); r.append(el('td', null, k), el('td', null, String(v))); }
    const w = el('div', 'table-wrap'); w.append(t); box.append(w);
  }
  if (s.timed.count) {
    box.append(el('p', 'tc-line', `Timed traces: ${s.timed.count}. Best ${fmtTime(s.timed.best)}; middle of the last ${s.timed.recent.length}: ${fmtTime(s.timed.median)}; right on the first check: ${s.timed.firstTry} of ${s.timed.recent.length}.`));
    const t = el('table', 'bld-table tc-count-table');
    t.createCaption().textContent = 'Last timed traces (newest first)';
    const h = t.createTHead().insertRow(); ['When', 'Time', 'Checks'].forEach((x) => h.append(el('th', null, x)));
    const b = t.createTBody();
    for (const e of s.timed.recent) { const r = b.insertRow(); r.append(el('td', null, e.at.slice(5, 16).replace('T', ' ')), el('td', null, fmtTime(e.ms)), el('td', null, String(e.tries))); }
    const w = el('div', 'table-wrap'); w.append(t); box.append(w);
  }
  const m = s.mastery;
  box.append(el('p', `tc-line ${m.met ? 'tc-ok' : ''}`, `Mastery (${m.right} of the last ${m.of}): ${m.met ? 'met' : `not yet (now ${m.rightNow} of ${m.have})`}.`));
  if (s.byType.length) {
    const t = el('table', 'bld-table tc-count-table');
    t.createCaption().textContent = `Mistakes in the last ${s.recent} entries (checks and real solves)`;
    const h = t.createTHead().insertRow(); ['Kind', 'Count'].forEach((x) => h.append(el('th', null, x)));
    const b = t.createTBody();
    s.byType.forEach(([type, n], i) => {
      const r = b.insertRow(); if (i === 0) r.className = 'tc-top';
      r.append(el('td', null, CODE_NAMES[type] || TL.REAL_SUBTYPES[type] || type), el('td', null, String(n)));
    });
    const w = el('div', 'table-wrap'); w.append(t); box.append(w);
  } else box.append(el('p', 'bld-muted', 'No mistakes logged in the last 30 entries.'));
  box.append(el('p', 'tc-line', `Find the mistake: ${s.drill.right} of the last ${s.drill.of} right (not counted in the accuracy above).`));
  const recent = log.entries.slice(-8).reverse();
  if (recent.length) {
    const d = el('details', 'tc-recent');
    d.append(el('summary', null, 'Last 8 entries'));
    const ul = el('ul', 'bld-list');
    for (const e of recent) {
      const when = e.at.slice(0, 16).replace('T', ' ');
      const what = e.source === 'drill' ? `drill, ${CODE_NAMES[e.type]}: ${e.right ? 'right' : 'wrong'}`
        : e.source === 'real' ? `real solve, ${e.stage}: ${CODE_NAMES[e.type] || TL.REAL_SUBTYPES[e.type] || e.type}${e.note ? ` (${e.note})` : ''}`
          : `check${e.attempt ? ` ${e.attempt}` : ''}: ${CODE_NAMES[e.type]}${e.step ? `, step ${e.step}` : ''}`;
      ul.append(el('li', null, `${when} · ${what}`));
    }
    d.append(ul); box.append(d);
  }
}
function fillMastery() {
  const m = log.mastery || TL.DEFAULT_MASTERY;
  const right = $('m-right'), of = $('m-of');
  of.replaceChildren(...[5, 10, 15, 20].map((n) => new Option(String(n), String(n))));
  of.value = String(m.of);
  right.replaceChildren(...Array.from({ length: m.of }, (_, i) => new Option(String(i + 1), String(i + 1))));
  right.value = String(Math.min(m.right, m.of));
}
$('m-of').addEventListener('change', () => { const of = Number($('m-of').value); log = { ...log, mastery: { of, right: Math.min(log.mastery.right, of) } }; saveTheLog(); fillMastery(); drawStats(); });
$('m-right').addEventListener('change', () => { log = { ...log, mastery: { ...log.mastery, right: Number($('m-right').value) } }; saveTheLog(); drawStats(); });

// Log a mistake: stage, kind, (note), save
function logFlow() {
  const box = $('log-flow');
  box.hidden = false;
  box.replaceChildren(el('p', 'drill-label', '1. Where did it go wrong?'));
  const stages = el('div', 'tc-type-list');
  for (const [k, label] of Object.entries(TL.STAGES)) {
    const b = btn('', label);
    b.addEventListener('click', () => pickKind(k));
    stages.append(b);
  }
  const cancel = btn('', 'Cancel'); cancel.addEventListener('click', () => { box.hidden = true; });
  box.append(stages, cancel);
}
function pickKind(stage) {
  const box = $('log-flow');
  box.replaceChildren(el('p', 'drill-label', `2. ${TL.STAGES[stage]}: what kind?`));
  const kinds = stage === 'memo' ? Object.fromEntries(CODES.map((c) => [c, CODE_NAMES[c]])) : TL.REAL_SUBTYPES;
  const list = el('div', 'tc-type-list');
  for (const [k, label] of Object.entries(kinds)) {
    const b = btn('', label);
    b.addEventListener('click', () => finish(stage, k));
    list.append(b);
  }
  const back = btn('', '← Back'); back.addEventListener('click', logFlow);
  box.append(list, back);
}
function finish(stage, type) {
  const box = $('log-flow');
  box.replaceChildren(el('p', 'drill-label', `3. ${CODE_NAMES[type] || TL.REAL_SUBTYPES[type]}. A note? (optional)`));
  const input = el('input', 'tc-note'); input.type = 'text'; input.maxLength = 120; input.placeholder = 'e.g. mixed up the TH and HT words';
  const saveB = btn('primary', 'Save');
  saveB.addEventListener('click', () => {
    log = TL.addEntry(log, { source: 'real', stage, type, note: input.value.trim() });
    saveTheLog(); drawStats();
    box.replaceChildren(el('p', 'tc-ok', 'Logged.'));
    setTimeout(() => { box.hidden = true; }, 1500);
  });
  box.append(input, saveB);
}
$('log-real').addEventListener('click', logFlow);
$('log-export').addEventListener('click', () => {
  const blob = new Blob([TL.exportLog(log)], { type: 'application/json' });
  const a = el('a'); a.href = URL.createObjectURL(blob); a.download = `trace-log-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
$('log-import').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  const r = TL.importLog(await file.text());
  $('log-error').hidden = r.ok;
  if (!r.ok) { $('log-error').textContent = `Not imported: ${r.error} The log was not changed.`; return; }
  log = r.log; saveTheLog(); fillMastery(); drawStats();
  $('log-msg').textContent = `Imported ${log.entries.length} entries.`;
});
$('log-clear').addEventListener('click', () => {
  if (!confirm('Clear the whole mistake log on this device? Export it first if you want a copy.')) return;
  log = { ...TL.emptyLog(), mastery: log.mastery }; saveTheLog(); drawStats();
  $('log-msg').textContent = 'Log cleared.';
});

// ---------- start: a scramble in the link wins, then the saved one, then a new one
const given = new URL(location.href).searchParams.get('scramble');
if (given !== null && FACE_TURNS.test(given.trim()) && clean(given) !== st.scramble) { newTrace(); useScramble(clean(given)); }
else if (typeof st.scramble === 'string' && FACE_TURNS.test(st.scramble)) useScramble(st.scramble, false);
else useScramble(randomScramble(), false);
drawEchoes(); drawParity(); drawMode(); drawDrill(); fillMastery(); drawStats();
