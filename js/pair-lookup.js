// The Pair lookup page (3x3/bld/pair-lookup.html): pick two corner letters, get the one commutator to use: the shortest
// with any of the seven helpers B D F K Q P V (data/pair-rule.js, 2026-12-12). F, K and Q pairs are shown as seen after the rotation.
import { RULE, LETTERS, sameCorner, use, el, st, alg, mainLine, groupRow, ruleSteps, ruleFacts, baseNameOf, HELPER_PAGE, helperName } from './which-group.js?v=7';
import { PAIR_RULE_LEVEL2, PAIR_RULE_NO_V } from '../data/pair-rule.js?v=5';
const NO_V = Object.fromEntries(PAIR_RULE_NO_V.map((r) => [r.pair, r]));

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
      el('p', 'pl-meta', `<strong>Helper ${e.helper}</strong> · level ${e.level}${e.rotation ? ` · rotate ${st(e.rotation)} first` : ' · no rotation'} · ${e.count} moves`));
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
    const nv = NO_V[e.pair];
    if (nv) {
      const vb = el('div', 'wr-result');
      const d = nv.count - e.count;
      vb.append(el('p', 'pl-tag', `<strong>Without helper V:</strong> helper ${nv.helper}, level ${nv.level}${nv.rotation ? `, rotate ${st(nv.rotation)}` : ''}, ${nv.count} moves (${d > 0 ? `${d} more than V` : d < 0 ? `${-d} fewer than V, with ${nv.level === 2 ? 'two turns' : 'its setup'}` : 'same as V'}).`));
      vb.append(el('p', 'wr-alg', mainLine(nv)));
      vb.append(ruleSteps(nv));
      vb.append(groupRow(nv, { id: false }));
      out.append(vb);
    }
    out.append(el('p', 'bld-note', `Setups for helper ${e.helper}: <a href="${HELPER_PAGE[e.helper]}">${helperName(e.helper)} page</a>. Every pair at a glance: <a href="which-group.html#grid">the whole table</a>.`));
  };
  a.addEventListener('change', show); b.addEventListener('change', show);
  swap.addEventListener('click', () => { [a.value, b.value] = [b.value, a.value]; show(); });
  slot.append(form, out);
  show();
}

// ---- How to remember: levels, one-turn letters, level 2 first turns (all worked out from the data) -------------------------
export function mountMemory(slot) {
  const { helperLetters, one, oneLetters } = ruleFacts();
  const lv = el('div', 'ts-guide');
  lv.innerHTML = `<h3>1. Which level?</h3>
    <p>Every pair takes its shortest commutator, so the helper comes from the pair, not from one letter. These are the ways a pair can reach a helper:</p>
    <div class="table-wrap"><table class="bld-table"><thead><tr><th>The pair has</th><th>Level</th><th>What to do</th></tr></thead><tbody>
      <tr><td><strong>${helperLetters.join(' ')}</strong></td><td>0</td><td>usually that helper, other letter's usual setup</td></tr>
      <tr><td><strong>${oneLetters.join(' ')}</strong></td><td>1</td><td>one turn puts it in a helper's place, then set up the other letter</td></tr>
      <tr><td>only <strong>A I N</strong></td><td>2</td><td>two turns first (${PAIR_RULE_LEVEL2.filter((l) => l.pair[0] < l.pair[1]).map((l) => l.pair).join(', ')} and reverses)</td></tr>
    </tbody></table></div>
    <p class="bld-note">A pair and its reverse always use the same helper and setup. Which helper for every pair: <a href="which-group.html#grid">the whole table</a>.</p>`;
  const lv1 = el('div', 'ts-guide');
  lv1.innerHTML = `<h3>2. Level 1: the turn for each letter and helper</h3>
    <div class="table-wrap"><table class="bld-table"><thead><tr><th>Letter</th><th>Helper · turn (as seen) · pairs</th></tr></thead><tbody>
      ${Object.keys(one).sort().map((l) => `<tr><th>${l}</th><td>${one[l].map((o) => `<strong>${o.helper}</strong>${o.rotation ? ` <span class="bld-muted">${o.rotation}</span>` : ''} ${st(o.turnSeen)} (${o.pairs})`).join(', ')}</td></tr>`).join('')}
    </tbody></table></div>
    <p class="bld-note">The number is how many of the 378 pairs use that turn. A letter with more than one helper uses the one that is shorter for its pair.</p>`;
  slot.append(lv, lv1);
}
