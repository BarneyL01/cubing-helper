// Two sets, helper Q + U2 (Blind drills › Small solves / Tracing, corner method "Helper Q + U2"): memo from C, each pair with
// its commutator from data/q-u2-pairs.js (helper Q pairs: x' y', the base as seen, y x; U2 pairs as held); two stickers of one
// corner (a twisted corner after a cycle break) letter by letter the plain Orozco way; an odd last letter plain Orozco, then
// the Ra-perm. `moves` is the whole corner part as held. Checked by log/2026-11-29-q-u2.mjs (3,000 whole solves).
import { cornerMemoFrom } from './bld-memo.js';
import { expandBrackets, invertAlg } from './algs.js';
import { qU2Pairs } from '../data/q-u2-pairs.js?v=1';
import { orozcoCorners, OROZCO_TWIST, OROZCO_TWIST_REV, OROZCO_HELPER_RULES } from '../data/orozco-corners.js?v=1';
import { OROZCO_PARITY_RUF } from '../data/orozco-mnemonics.js?v=4';

const ROW = Object.fromEntries(qU2Pairs.map((r) => [r.pair, r]));
const OZ = Object.fromEntries(orozcoCorners.map((r) => [r.letter, r]));
const OZH = Object.fromEntries(OROZCO_HELPER_RULES.map((r) => [r.letter, r]));
const OZT = { twist: OROZCO_TWIST, 'twist-rev': OROZCO_TWIST_REV };
function plain(letter, first) {
  const h = OZH[letter];
  if (h) { const how = first ? h.odd : h.even; return { letter, how: `orozco-${how}`, notation: how === 'skip' ? '' : OZT[how], moves: how === 'skip' ? '' : expandBrackets(OZT[how]) }; }
  return first ? { letter, how: 'orozco-forwards', notation: OZ[letter].notation, moves: OZ[letter].moves }
    : { letter, how: 'orozco-backwards', notation: `${OZ[letter].notation} backwards`, moves: invertAlg(OZ[letter].moves) };
}

// { targets, steps: [{ kind: 'pair' | 'letters' | 'odd', letters, ... }], parity, parityAlg, moves }
export function qU2Plan(state) {
  const targets = cornerMemoFrom(state, 'C');
  const t = targets.map((x) => x.letter);
  const steps = [];
  for (let i = 0; i < t.length; i += 2) {
    if (i === t.length - 1) { steps.push({ kind: 'odd', letters: t[i], ...plain(t[i], true) }); break; }
    const r = ROW[t[i] + t[i + 1]];
    if (r) steps.push({ kind: 'pair', letters: r.pair, ...r });
    else { const a = plain(t[i], true), b = plain(t[i + 1], false); steps.push({ kind: 'letters', letters: t[i] + t[i + 1], parts: [a, b], moves: [a.moves, b.moves].filter(Boolean).join(' ') }); }
  }
  const parity = t.length % 2 === 1;
  return { targets, steps, parity, parityAlg: OROZCO_PARITY_RUF, moves: [...steps.map((s) => s.moves), parity ? OROZCO_PARITY_RUF : ''].filter(Boolean).join(' ') };
}
