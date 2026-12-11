// The Pair lookup page (3x3/bld/pair-lookup.html): pick two corner letters, get the one commutator to use with the
// picking rule (helpers B, D, F, K, and Q for pairs with Q or two of R S T; data/pair-rule.js). F, K and Q pairs are shown as seen after the rotation.
// Optional line underneath: a shorter commutator if the buffer may move (the Buffer moves idea, from the same data).
import { RULE, LETTERS, sameCorner, use, el, st, alg, mainLine, groupRow, ruleSteps, ruleFacts, baseNameOf } from './which-group.js?v=5';
import { readingTable } from './buffer-moves.js?v=7';
import { PAIR_RULE_LEVEL2 } from '../data/pair-rule.js?v=3';
import { pairQ } from '../data/pair-q.js?v=2';
const Q_OPTION = Object.fromEntries(pairQ.map((x) => [x.pair, x]));
import { pairINV } from '../data/pair-inv.js?v=5';
const INV_OPTION = Object.fromEntries(pairINV.map((x) => [x.pair, x]));

const KEY = 'cubing-helper:pair-lookup';
// show the pictures straight away (the pair row builds them when it opens)
const openRows = (box) => { [box, ...box.querySelectorAll('details.ts-pair')].forEach((r) => { if (r.matches?.('details.ts-pair')) r.open = true; }); return box; };

export function mountPairLookup(slot) {
  let saved = { a: 'G', b: 'O' };
  try { saved = { ...saved, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* keep the default */ }
  const q = new URLSearchParams(location.search).get('pair');
  if (q && /^[A-X]{2}$/i.test(q)) { saved.a = q[0].toUpperCase(); saved.b = q[1].toUpperCase(); }
  const pick = (v) => { const s = el('select', 'wr-select'); for (const l of LETTERS) { const o = el('option', null, l); o.value = l; s.append(o); } s.value = LETTERS.includes(v) ? v : 'G'; return s; };
  const a = pick(saved.a), b = pick(saved.b);
  const swap = el('button', 'rec-btn', 'Swap'); swap.type = 'button';
  const form = el('div', 'wr-form');
  const la = el('label', null, '1st letter '), lb = el('label', null, '2nd letter ');
  la.append(a); lb.append(b);
  form.append(la, lb, swap);
  const out = el('div');
  const show = () => {
    try { localStorage.setItem(KEY, JSON.stringify({ a: a.value, b: b.value })); } catch { /* not saved */ }
    out.replaceChildren();
    if (sameCorner(a.value, b.value)) { out.append(el('p', 'bld-note', a.value === b.value ? 'Pick two different letters.' : `${a.value} and ${b.value} are stickers of one corner, so they are never one commutator. Do them as a twist (see the helper pages).`)); return; }
    const e = use(RULE[a.value + b.value]);
    // headline: the pair, its kind, and where the setup puts each letter (positions named by their own letters)
    const head = el('div', 'pl-head');
    head.append(el('p', 'pl-pair', `${e.first} → ${e.second}`),
      el('p', 'pl-meta', `<strong>Helper ${e.helper}</strong> · level ${e.level}${e.rotation ? ` · rotate ${st(e.rotation)} first` : ' · no rotation'} · ${e.count} moves${e.exception ? ' · exception pair' : ''}`));
    out.append(head);
    const where = (to) => (to === e.helper ? `<strong>${to}</strong> <span class="bld-muted">helper ${e.helper}'s place</span>` : `<strong>${to}</strong> <span class="bld-muted">base position</span>`);
    const rows = [[`${e.first}`, '1st', e.first, e.spots.first], [`${e.second}`, '2nd', e.second, e.spots.second]];
    if (e.spots.buffer !== 'C') rows.unshift(['buffer', '', 'C', e.spots.buffer]);
    const tbl = el('div', 'table-wrap pl-where');
    tbl.innerHTML = `<table class="bld-table"><thead><tr><th>Letter</th><th>Starts at</th><th>After the setup</th></tr></thead><tbody>
      ${rows.map(([who, nth, from, to]) => `<tr><th>${who}${nth ? ` <span class="bld-muted">${nth}</span>` : ''}</th><td>${from}</td><td>${from === to ? `${where(to)} <span class="bld-muted">(no move)</span>` : where(to)}</td></tr>`).join('')}
    </tbody></table>`;
    out.append(tbl);
    const base = baseNameOf(e);
    if (base) out.append(el('p', 'pl-base', `<strong>Base:</strong> ${base}`));
    const box = el('div', 'wr-result');
    box.append(el('p', 'wr-alg', mainLine(e)));
    if (e.rotation) box.append(el('p', 'bld-note', `As held, without the rotation: <code>${alg(e.notation)}</code>`));
    box.append(ruleSteps(RULE[e.pair]));
    box.append(openRows(groupRow(RULE[e.pair], { id: false })));
    out.append(box);
    // I / N / V option: every pair with I, N or V, that letter as the helper (9-move bases: one turn + an 8-move commutator)
    const v = INV_OPTION[e.pair];
    if (v) {
      const vb = el('div', 'wr-result');
      const d = v.shownCount - v.count;
      vb.append(el('p', 'pl-tag', `<strong>Option: helper ${v.helper}</strong> (${v.extra ? 'extra' : `the ${v.helper} set`}): ${d > 0 ? `${d} ${d === 1 ? 'move' : 'moves'} less (${v.count} instead of ${v.shownCount})` : `${v.count} moves (the rule: ${v.shownCount})`}. No rotation.`));
      vb.append(el('p', 'wr-alg', `<code>${alg(v.notation)}</code>`));
      const m = v.core.match(/^\[(\S+) : (.+)\]$/);
      vb.append(el('p', 'bld-note', `How to read it: ${v.setup ? `the setup ${st(v.setup)} (it keeps the buffer and the ${v.helper} corner still), then ` : ''}${st(m[1])}, then the 8-move commutator <code>${alg(m[2])}</code>, then undo ${st(m[1])}${v.setup ? ' and the setup' : ''}. ${st(m[1])} moves the buffer for the commutator and puts it back. Moves once the turns cancel: <code>${v.moves}</code>`));
      if (v.fallback) vb.append(el('p', 'bld-note', `Simpler, letter by letter: ${({ B: 'plain Orozco', D: '<a href="orozco-d.html">Orozco with helper D</a>', K: '<a href="orozco-k.html">Orozco with helper K</a> (y′ first, y after)' })[v.fallback.helper]} (${v.first} ${v.fallback.first}, ${v.second} ${v.fallback.second}), ${v.fallback.count} moves. <a href="orozco-inv.html#fallback">Why</a>`));
      vb.append(openRows(groupRow({ ...RULE[e.pair], ...v, notationSeen: v.notation, coreSeen: v.core, setupSeen: v.setup, movesSeen: v.moves, rotation: '', rotationBack: '', seenPos: null, spotsSeen: null, exception: false, level: e.level, bufferMove: null }, { id: false })));
      out.append(vb);
    }
    // second option: helper Q (x' y'), where it is shorter than the rule's commutator
    const q = Q_OPTION[e.pair];
    if (q) {
      const qb = el('div', 'wr-result');
      qb.append(el('p', 'pl-tag', `<strong>Option 2, helper Q:</strong> ${q.saves} ${q.saves === 1 ? 'move' : 'moves'} less (${q.count} instead of ${q.shownCount}). Rotate ${st(q.rotation)} first, ${st(q.rotationBack)} after.`));
      qb.append(el('p', 'wr-alg', mainLine(q)));
      qb.append(el('p', 'bld-note', `As held, without the rotation: <code>${alg(q.notation)}</code>. Setup puts ${e.first} in the ${q.spots.first} position and ${e.second} in the ${q.spots.second} position. <a href="orozco-q.html">Helper Q page</a>`));
      qb.append(groupRow({ ...RULE[e.pair], ...q, exception: false, level: e.level, bufferMove: null }, { id: false }));
      out.append(qb);
    }
    const m = RULE[e.pair].bufferMove;
    const saves = m ? e.count - m.count : 0;
    if (m && saves > 0) {
      const bm = el('div', 'wr-result');
      bm.append(el('p', 'pl-tag', `<strong>Shorter if the buffer may move:</strong> ${saves} ${saves === 1 ? 'move' : 'moves'} less (${m.count} instead of ${e.count}), helper ${m.helper}${m.rotation ? `, rotate ${st(m.rotation)}` : ''}.`));
      bm.append(el('p', 'wr-alg', `<strong>${e.first} → ${e.second}</strong> ${mainLine(m)}`));
      if (m.rotation) bm.append(el('p', 'bld-note', `As held: <code>${alg(m.notation)}</code>`));
      bm.append(readingTable({ reading: m.rotation ? m.readingSeen : m.reading, readingFrom: m.rotation ? m.seenPos.buffer : 'C', readingNote: m.rotation ? ` (where the buffer is after ${m.rotation})` : '', helper: m.helper, baseLabel: `${m.helper === 'B' ? 'Orozco' : `helper ${m.helper}'s`} base` }));
      bm.append(groupRow({ ...RULE[e.pair], ...m, exception: false, level: e.level, bufferMove: null }, { id: false }));
      out.append(bm);
    }
  };
  a.addEventListener('change', show); b.addEventListener('change', show);
  swap.addEventListener('click', () => { [a.value, b.value] = [b.value, a.value]; show(); });
  slot.append(form, out);
  show();
}

// ---- How to remember: levels, one-turn letters, level 2 first turns (all worked out from the data) -------------------------
export function mountMemory(slot) {
  const { helperLetters, one, oneLetters, twoLetters } = ruleFacts();
  const lv = el('div', 'ts-guide');
  lv.innerHTML = `<h3>1. Which level?</h3>
    <div class="table-wrap"><table class="bld-table"><thead><tr><th>The pair has</th><th>Level</th><th>What to do</th></tr></thead><tbody>
      <tr><td><strong>${helperLetters.join(' ')}</strong></td><td>0</td><td>that helper, other letter's usual setup (Q: always helper Q)</td></tr>
      <tr><td>two of <strong>R S T</strong></td><td>1</td><td>a back-face turn puts one in Q's place (helper Q, x' y'), no setup</td></tr>
      <tr><td><strong>${oneLetters.join(' ')}</strong></td><td>1</td><td>turn it into a helper's place, then set up the other letter</td></tr>
      <tr><td>only <strong>${twoLetters.slice().sort().join(' ')}</strong></td><td>2</td><td>one more turn first (make S, X, H or L), then level 1</td></tr>
    </tbody></table></div>
    <p class="bld-note">When both letters qualify, the lookup shows the shorter way; a pair and its reverse always use the same setup.</p>`;
  const byHelper = (h) => oneLetters.filter((l) => one[l].helper === h);
  const lv1 = el('div', 'ts-guide');
  lv1.innerHTML = `<h3>2. Level 1: which helper, which turn?</h3>
    <div class="table-wrap"><table class="bld-table"><thead><tr><th>Helper</th><th>Letter</th><th>Turn (as seen)</th><th>As held</th></tr></thead><tbody>
      ${helperLetters.flatMap((h) => byHelper(h).map((l) => `<tr><th>${h}${one[l].rotation ? ` <span class="bld-muted">${one[l].rotation}</span>` : ''}</th><td><strong>${l}</strong></td><td>${st(one[l].turnSeen)}</td><td>${one[l].turn === one[l].turnSeen ? '' : st(one[l].turn)}</td></tr>`)).join('')}
    </tbody></table></div>
    <p class="bld-note">E, O and X also reach other helpers, G also reaches helper F; the rule keeps one helper for each so there is nothing to choose: E, O, X to B, G to K.</p>`;
  const groups = [...new Set(PAIR_RULE_LEVEL2.map((l) => `${l.becomes} ${l.secondTurnSeen} ${l.helper}`))];
  const lv2 = el('div', 'ts-guide');
  lv2.innerHTML = `<h3>3. Level 2: the first turn</h3>
    <p>Find the first letter in the order <strong>${PAIR_RULE_LEVEL2.map((l) => l.letter).join(' ')}</strong>. Its first turn makes it S, X, H or L; the second turn is the one-turn letter's usual turn.</p>
    <div class="table-wrap"><table class="bld-table"><thead><tr><th>Becomes</th><th>Letters (first turn as seen)</th><th>Then</th></tr></thead><tbody>
      ${groups.map((g) => { const [becomes, second, helper] = g.split(' '); const ls = PAIR_RULE_LEVEL2.filter((l) => l.becomes === becomes && l.secondTurnSeen === second && l.helper === helper); return `<tr><th>${becomes}</th><td>${ls.map((l) => `<strong>${l.letter}</strong> ${st(l.firstTurnSeen)}`).join(', ')}</td><td>${st(second)}, helper ${helper}${ls[0].rotation ? ` (${ls[0].rotation})` : ''}</td></tr>`; }).join('')}
    </tbody></table></div>
    <p class="bld-note">More on the face test and the rings: <a href="which-group.html#level2">Which group?</a></p>`;
  slot.append(lv, lv1, lv2);
}
