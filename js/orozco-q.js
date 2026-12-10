// Orozco with helper Q for a scrambled cube (Blind drills: Small solves / Tracing). Memo from C; rotate x' y' once; 1st of
// each pair forwards (buffer -> X -> Q), 2nd backwards, all written as seen after x' y'; Q skip; B / N Orozco's twist (seen
// form); rotate back y x; an odd number of letters: the last letter the plain Orozco way (helper B), then the Ra-perm.
// Same output shape as js/orozco.js; `notation` is as seen after x' y', `moves` as held (the same turns, checked by
// log/2026-11-28-orozco-q.mjs, whose last check runs this module on 500 whole solves).
import { expandBrackets } from './algs.js';
import { cornerMemoFrom } from './bld-memo.js';
import { orozcoQ, OROZCO_Q_TWIST, OROZCO_Q_TWIST_REV, OROZCO_Q_TWIST_VIEW, OROZCO_Q_HELPER_RULES, OROZCO_Q_ROTATION } from '../data/orozco-q.js?v=1';
import { orozcoCorners, OROZCO_TWIST, OROZCO_TWIST_REV, OROZCO_HELPER_RULES } from '../data/orozco-corners.js?v=1';
import { OROZCO_PARITY_RUF } from '../data/orozco-mnemonics.js?v=4';

const ROW = Object.fromEntries(orozcoQ.map((r) => [r.letter, r]));
const HELPER = Object.fromEntries(OROZCO_Q_HELPER_RULES.map((r) => [r.letter, r]));
const TW = { twist: OROZCO_Q_TWIST, 'twist-rev': OROZCO_Q_TWIST_REV };
const TWV = { twist: OROZCO_Q_TWIST_VIEW[0], 'twist-rev': OROZCO_Q_TWIST_VIEW[1] };
const OZ = Object.fromEntries(orozcoCorners.map((r) => [r.letter, r]));
const OZH = Object.fromEntries(OROZCO_HELPER_RULES.map((r) => [r.letter, r]));
const OZT = { twist: OROZCO_TWIST, 'twist-rev': OROZCO_TWIST_REV };
const seen = (setup, core) => (setup ? `[${setup} : ${core}]` : core);
export const [Q_ROT, Q_BACK] = OROZCO_Q_ROTATION;

// { targets, steps: [{ letter, cycleBreak, first, how, notation, moves }], parity, parityAlg, rotation, rotationBack }
export function orozcoQPlan(state) {
  const targets = cornerMemoFrom(state, 'C');
  const odd = targets.length % 2 === 1;
  const steps = targets.map((t, i) => {
    const first = i % 2 === 0;
    if (odd && i === targets.length - 1) { // after rotating back: plain Orozco, then the Ra-perm
      const h = OZH[t.letter];
      if (h) return { ...t, first, how: `orozco-${h.odd}`, notation: h.odd === 'skip' ? '' : OZT[h.odd], moves: h.odd === 'skip' ? '' : expandBrackets(OZT[h.odd]) };
      return { ...t, first, how: 'orozco-forwards', notation: OZ[t.letter].notation, moves: OZ[t.letter].moves };
    }
    const h = HELPER[t.letter];
    if (h) {
      const how = first ? h.odd : h.even;
      return { ...t, first, how, notation: how === 'skip' ? '' : TWV[how], moves: how === 'skip' ? '' : expandBrackets(TW[how]) };
    }
    const r = ROW[t.letter];
    return first
      ? { ...t, first, how: 'forwards', notation: seen(r.zSetup, r.zForwards), moves: r.fMoves }
      : { ...t, first, how: 'backwards', notation: seen(r.zSetup, r.zBackwards), moves: r.bMoves };
  });
  return { targets, steps, parity: odd, parityAlg: OROZCO_PARITY_RUF, rotation: Q_ROT, rotationBack: Q_BACK };
}
