// The Cycle breaks page (3x3/bld/cycle-breaks.html): the rule every memo on the site uses, with a worked example made from
// a scramble by the site's own memo code (js/bld-memo.js). breakSteps() has no DOM, so log/2026-12-24-cycle-breaks-check.mjs
// can check it in Node: corners from C (Orozco and the helpers), edges from U (M2).
import { scrambledState, randomScramble, cornerMemoFrom, edgeMemoFrom, CORNER_STICKERS, EDGE_STICKERS, stickerKey } from './bld-memo.js';

export const KINDS = {
  corners: { stickers: CORNER_STICKERS, buffer: 'C', memo: cornerMemoFrom, name: 'Corners', from: 'C (Orozco and its helpers)' },
  edges: { stickers: EDGE_STICKERS, buffer: 'U', memo: edgeMemoFrom, name: 'Edges', from: 'U (M2)' },
};
const NOTES = { B: 'helpers B and Q', D: 'helpers D and F', K: 'helpers K, P and V' };

// pieces in break order: each a list of its letters, first letter first; the buffer's piece left out
export function breakOrder(kind) {
  const { stickers, buffer } = KINDS[kind];
  const by = new Map();
  for (const l of Object.keys(stickers).sort()) { const p = stickers[l].p.join(); if (!by.has(p)) by.set(p, []); by.get(p).push(l); }
  return [...by.entries()].map(([pos, letters]) => ({ pos, letters, note: kind === 'corners' ? NOTES[letters[0]] || '' : '' }))
    .filter((x) => !x.letters.includes(buffer));
}

// next(l): the letter whose home sticker sits at l's spot (as js/bld-memo.js traces)
function tracer(state, kind) {
  const { stickers } = KINDS[kind];
  const at = new Map(state.map((s) => [stickerKey(s.p, s.n), s]));
  const letterAt = new Map(Object.entries(stickers).map(([l, s]) => [stickerKey(s.p, s.n), l]));
  const next = (l) => letterAt.get(at.get(stickerKey(stickers[l].p, stickers[l].n)).home);
  return { next, pieceOf: (l) => stickers[l].p.join() };
}

// The memo with every break explained: { memo: [letters], breaks: [{ index, before, answer, checks: [{ letters, state }], cycle, back }] }
// state: 'solved' | 'twisted' (in place, turned) | 'traced' | 'break'
export function breakSteps(state, kind) {
  const t = KINDS[kind].memo(state, KINDS[kind].buffer);
  const { next, pieceOf } = tracer(state, kind);
  const order = breakOrder(kind);
  const solved = (o) => o.letters.every((l) => next(l) === l);
  const inPlace = (o) => o.letters.every((l) => pieceOf(next(l)) === o.pos);
  const breaks = [];
  t.forEach((x, i) => {
    if (!x.cycleBreak) return;
    const traced = new Set(t.slice(0, i).map((y) => pieceOf(y.letter)));
    const checks = [];
    for (const o of order) {
      const st = traced.has(o.pos) ? 'traced' : solved(o) ? 'solved' : 'break';
      checks.push({ letters: o.letters, note: o.note, state: st, twisted: st === 'break' && inPlace(o) });
      if (st === 'break') break;
    }
    let j = i + 1;
    while (j < t.length && !t[j].cycleBreak) j++;
    const cycle = t.slice(i, j).map((y) => y.letter);
    breaks.push({ index: i, before: t.slice(0, i).map((y) => y.letter), answer: x.letter, checks, cycle, back: cycle.at(-1) });
  });
  return { memo: t.map((y) => y.letter), breaks };
}

// a random scramble whose corner memo and edge memo both have a break that is not at the very start
export function exampleScramble(rnd = Math.random) {
  for (let i = 0; i < 2000; i++) {
    const s = randomScramble(20, rnd); const st = scrambledState(s);
    const c = breakSteps(st, 'corners'), e = breakSteps(st, 'edges');
    if (c.breaks.some((b) => b.index > 0) && e.breaks.some((b) => b.index > 0) && c.breaks.length <= 2 && e.breaks.length <= 2) return s;
  }
  return "R U R' U'";
}

// ---------------------------------------------------------------- DOM
const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html !== undefined) n.innerHTML = html; return n; };
const SCHEME = { U: '#ffffff', D: '#ffd500', F: '#009b48', B: '#0046ad', R: '#b71234', L: '#ff5800' };

export function mountOrder(slot) {
  for (const kind of ['corners', 'edges']) {
    const k = KINDS[kind], order = breakOrder(kind);
    slot.append(el('div', 'table-wrap', `<table class="bld-table"><caption>${k.name}, traced from ${k.from}: ${order.map((o) => o.letters[0]).join(' ')}</caption>
      <thead><tr><th>Check</th><th>Piece's letters</th><th>Note</th></tr></thead><tbody>
      ${order.map((o) => `<tr><th>${o.letters[0]}</th><td>${o.letters.join(' ')}</td><td>${o.note}</td></tr>`).join('')}</tbody></table>`));
  }
}

const pairs = (ls) => (ls.length ? ls.join('').match(/.{1,2}/g).join(' ') : '(nothing yet)');
const STATE_TEXT = { solved: 'solved: skip', traced: 'already traced: skip', break: 'not solved: <strong>break here</strong>' };

function memoLine(memo, breaks) {
  const at = new Set(breaks.map((b) => b.index));
  return memo.map((l, i) => `<span class="memo-letter${at.has(i) ? ' cycle-break' : ''}">${l}</span>${i % 2 === 1 ? ' ' : ''}`).join('');
}

export async function mountExample(slot) {
  const { colourNet } = await import('./bld-net.js?v=4');
  const KEY = 'cubing-helper:cycle-breaks';
  let scramble = null;
  try { scramble = localStorage.getItem(KEY); } catch { /* not saved */ }
  if (!scramble) scramble = "R U D2 R B' F' D U2 F B2 D2 B2 L D' U' B D2 B2 L D'"; // seeded, from the checker
  const scr = el('p', 'scramble-text'), net = el('div', 'cb-net'), out = el('div');
  const again = el('button', 'rec-btn', 'New example'); again.type = 'button';
  const controls = el('div', 'rec-controls'); controls.append(again);
  slot.append(el('p', 'drill-label', 'Scramble (white top, green front):'), scr, net, controls, out);
  const draw = () => {
    const state = scrambledState(scramble);
    scr.innerHTML = `<code>${scramble}</code>`;
    net.innerHTML = colourNet(state, SCHEME);
    out.replaceChildren();
    for (const kind of ['corners', 'edges']) {
      const k = KINDS[kind], r = breakSteps(state, kind);
      const box = el('div', 'ts-guide');
      box.append(el('h3', null, `${k.name} (from ${k.buffer})`));
      box.append(el('p', null, `Memo: <span class="memo-letters">${memoLine(r.memo, r.breaks)}</span> <span class="bld-muted">(break letters underlined)</span>`));
      if (!r.breaks.length) box.append(el('p', 'bld-note', 'No cycle break: one trace from the buffer covers every piece.'));
      for (const b of r.breaks) {
        const head = b.index === 0 ? `<strong>Start.</strong> The buffer piece is already in its place (solved or turned), so the trace stops at once.`
          : `<strong>After ${pairs(b.before)}</strong> the trace reaches the buffer's piece (${k.buffer}'s piece): the cycle is closed. Don't write that letter.`;
        const checks = b.checks.map((c) => `<li><strong>${c.letters[0]}</strong> (${c.letters.join(' ')}): ${STATE_TEXT[c.state]}${c.twisted ? ' (it is in its place but turned)' : ''}${c.note ? ` <span class="bld-muted">${c.note}</span>` : ''}</li>`).join('');
        box.append(el('div', 'cb-break', `<p>${head}</p><ol class="bld-list">${checks}</ol>
          <p>Write <strong>${b.answer}</strong>, trace on: <strong>${b.cycle.join(' ')}</strong>. The trace is back at the ${b.answer} piece on <strong>${b.back}</strong>${b.back === b.answer ? '' : ` (another letter of the same piece)`}, so ${b.back} is the last letter of this cycle.</p>`));
      }
      box.append(el('p', null, `${r.memo.length} letters: ${r.memo.length % 2 ? '<strong>odd</strong>' : 'even'}.${kind === 'edges' ? ' Odd edges = parity.' : ''}`));
      out.append(box);
    }
  };
  again.addEventListener('click', () => { scramble = exampleScramble(); try { localStorage.setItem(KEY, scramble); } catch { /* not saved */ } draw(); });
  draw();
}
