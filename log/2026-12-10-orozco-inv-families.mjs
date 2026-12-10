// "Orozco I / N / V" (2026-12-10, owner: 3 bases per helper like Orozco, not 12): for each helper, every family
// [turn : [X Y^k X' , Z]] (and with halves swapped) whose three bases (k = 1, ', 2) cycle buffer -> p_k -> helper, and how
// many of the helper's 18 partner letters reach a p_k with a setup of the helper's two free faces (I: D B, N: L D, V: L B).
//   node log/2026-12-10-orozco-inv-families.mjs
import { permOf, spotOf, letterAt, expandBrackets, cancelMoves } from './three-style-lib.mjs';
const C = spotOf('C');
const PW = ['', "'", '2'], F = ['R', 'L', 'U', 'D', 'F', 'B'];
const MV = F.flatMap((f) => PW.map((p) => f + p));
const inv = (m) => (m.endsWith("'") ? m[0] : m.endsWith('2') ? m : m + "'");
const len = (s) => (s ? s.split(' ').length : 0);
const CORN = { A: 'AER', B: 'BNQ', C: 'CJM', D: 'DFI', U: 'UGL', V: 'VKP', W: 'WOT', X: 'XHS' };
const cOf = (l) => Object.keys(CORN).find((k) => CORN[k].includes(l));
const cyc = (alg) => { const p = permOf(expandBrackets(alg)); if (p.filter((v, i) => v !== i).length !== 9 || p[C] === C) return null;
  const a = p[C], b = p[a]; return p[b] === C && letterAt.has(a) && letterAt.has(b) ? letterAt.get(a) + letterAt.get(b) : null; };
const HELP = { I: ['D', 'B'], N: ['L', 'D'], V: ['L', 'B'] };
const setups = (fs, max) => { const t = fs.flatMap((f) => PW.map((p) => f + p)); const out = [['', 0]]; let layer = [''];
  for (let d = 1; d <= max; d++) { layer = layer.flatMap((x) => t.filter((y) => !x || x.split(' ').at(-1)[0] !== y[0]).map((y) => (x ? `${x} ${y}` : y))); out.push(...layer.map((s) => [s, d])); } return out; };
const famBases = (m, X, Yf, Z, swap) => ['', "'", '2'].map((k) => { const a = `${X} ${Yf}${k} ${inv(X)}`; const b8 = swap ? `[${Z} , ${a}]` : `[${a} , ${Z}]`; return `[${m} : ${b8}]`; });
for (const h of 'INV') {
  const S = setups(HELP[h], 3).filter(([s]) => permOf(s)[C] === C && [...CORN[cOf(h)]].every((l) => permOf(s)[spotOf(l)] === spotOf(l)));
  const partners = Object.keys(letterAt.size ? Object.fromEntries([...letterAt].map(([i, l]) => [l, 1])) : {}).filter((l) => cOf(l) !== 'C' && cOf(l) !== cOf(h));
  const res = [];
  for (const m of MV) for (const X of MV) for (const Yf of F) for (const Z of MV) for (const swap of [false, true]) {
    if (X[0] === Yf || Z[0] === X[0]) continue;
    const bases = famBases(m, X, Yf, Z, swap);
    const ks = bases.map((b) => { const k = cyc(b); return k && (k[1] === h || k[0] === h) ? k : null; });
    if (ks.some((k) => !k)) continue;
    // all three must have the helper in the same slot (1st or 2nd) and be 9 moves after cancelling
    if (new Set(ks.map((k) => k.indexOf(h))).size !== 1) continue;
    if (bases.some((b) => len(cancelMoves(expandBrackets(b))) > 9)) continue;
    const slot = ks[0].indexOf(h); const pos = ks.map((k) => k[1 - slot]);
    let cover = 0, tot = 0, hist = [0, 0, 0, 0];
    for (const l of partners) { let best = null; for (const [s, n] of S) { if (pos.includes(letterAt.get(permOf(s)[spotOf(l)]))) { best = n; break; } }
      if (best !== null) { cover++; tot += best; hist[best]++; } }
    res.push({ fam: `[${m} : ${swap ? `[${Z} , ${X} ${Yf}^k ${inv(X)}]` : `[${X} ${Yf}^k ${inv(X)} , ${Z}]`}]`, pos: pos.join(''), slot, cover, mean: cover ? tot / cover : 9, hist, lb: /[LB]/.test(m + X + Yf + Z) });
  }
  const seen = new Set(); const uniq = res.filter((r) => { const k = r.pos.split('').sort().join('') + r.slot + r.fam; if (seen.has(k)) return false; seen.add(k); return true; });
  uniq.sort((a, b) => b.cover - a.cover || a.mean - b.mean);
  console.log(`helper ${h} (setups ${HELP[h].join(' ')}; ${partners.length} partner letters; ${uniq.length} families):`);
  for (const r of uniq.slice(0, 8)) console.log(`  ${r.fam}  positions ${r.pos} (${r.slot ? 'buffer -> position -> ' + h : 'buffer -> ' + h + ' -> position'})  covers ${r.cover}/18, setups 0/1/2/3 = ${r.hist.join('/')}, mean ${r.mean.toFixed(2)}${r.lb ? '' : '  (no L/B in base)'}`);
}
