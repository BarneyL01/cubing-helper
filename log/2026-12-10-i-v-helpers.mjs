// I and V as extra helpers (exploration, 2026-12-10): pure commutators with the buffer up to 12 moves (one part a single turn or a 3-move
// conjugate), the 9-move ones (after cancelling) that contain I or V, their families, and the pair rule with I / V groups added.
//   node log/2026-12-10-i-v-helpers.mjs
import { permOf, spotOf, letterAt } from './three-style-lib.mjs';
const F = ['R', 'L', 'U', 'D', 'F', 'B'], PW = ['', "'", '2'];
const MV = F.flatMap((f) => PW.map((p) => f + p));
const inv = (m) => (m.endsWith("'") ? m[0] : m.endsWith('2') ? m : m + "'");
const invS = (s) => s.split(' ').reverse().map(inv).join(' ');
const parts = [...MV.map((m) => [m]), ...MV.flatMap((x) => MV.filter((y) => y[0] !== x[0]).map((y) => [x, y, inv(x)]))];
const C = spotOf('C'); const corner = new Set([...'ABCDEFGHIJKLMNOPQRSTUVWX'].map(spotOf));
const id = permOf('');
const found = new Map(); // key cycle "C>X>Y" -> shortest commutator
for (const a of parts) for (const b of parts) {
  if (a.length === 1 && b.length === 1) continue;
  const alg = [...a, ...b, ...invS(a.join(' ')).split(' '), ...invS(b.join(' ')).split(' ')].join(' ');
  const n = alg.split(' ').length; if (n > 12) continue;
  const p = permOf(alg); const moved = p.map((v, i) => (v !== i ? i : -1)).filter((i) => i >= 0);
  if (moved.length !== 9 || moved.some((i) => !corner.has(i)) || p[C] === C) continue;
  const x = p[C], y = p[x]; if (p[y] !== C) continue;
  const k = letterAt.get(x) + letterAt.get(y);
  const cur = found.get(k); if (!cur || cur.n > n) found.set(k, { n, alg: `[${a.join(' ')} , ${b.join(' ')}]` });
}
const withL = (l) => [...found].filter(([k]) => k.includes(l));
for (const l of 'INV') { const f = withL(l); console.log(l, f.length, 'no-setup pairs; lengths', [...new Set(f.map(([, v]) => v.n))].sort().join('/'), f.slice(0, 12).map(([k, v]) => `${k}=${v.alg}(${v.n})`).join(' ')); }
console.log('8-move', [...found].filter(([, v]) => v.n === 8).length, '12-move', [...found].filter(([, v]) => v.n === 12).length);
const { cancelMoves, expandBrackets } = await import('./three-style-lib.mjs');
const { pairRule, PAIR_RULE_STATS } = await import('../data/pair-rule.js');
const rows = new Map((Array.isArray(pairRule) ? pairRule : Object.values(pairRule)).map((r) => [r.pair, r]));
const EXC = new Map(PAIR_RULE_STATS.exceptions.map((e) => [e.pair, e.bestCount]));
// best cancelled length per pair over all bases found (no setup), recomputed with cancellation
const best = new Map();
for (const a of parts) for (const b of parts) { const n = a.length + b.length; if (n > 6 || (a.length === 1 && b.length === 1)) continue;
  const alg = [...a, ...b, ...invS(a.join(' ')).split(' '), ...invS(b.join(' ')).split(' ')].join(' ');
  const p = permOf(alg); const moved = p.map((v, i) => (v !== i ? i : -1)).filter((i) => i >= 0);
  if (moved.length !== 9 || moved.some((i) => !corner.has(i)) || p[C] === C) continue; const x = p[C], y = p[x]; if (p[y] !== C) continue;
  const k = letterAt.get(x) + letterAt.get(y); const c = cancelMoves(alg).split(' ').length; const cur = best.get(k);
  if (!cur || cur.c > c) best.set(k, { c, alg: `[${a.join(' ')} , ${b.join(' ')}]` }); }
for (const l of 'IV') { let tot = 0, win = 0, sav = 0, l2 = 0, l2w = 0, ex = 0, exw = 0; const lens = {};
  for (const [pr, r] of rows) { if (!pr.includes(l)) continue; tot++; const now = EXC.get(pr) ?? r.count; const b = best.get(pr);
    if (r.level === 2) l2++; if (EXC.has(pr)) ex++;
    if (b) { lens[b.c] = (lens[b.c] || 0) + 1; if (b.c < now) { win++; sav += now - b.c; if (r.level === 2) l2w++; if (EXC.has(pr)) exw++; } } }
  console.log(`${l}: ${tot} pairs; no-setup commutator for ${Object.values(lens).reduce((a, b) => a + b, 0)} (cancelled lengths ${JSON.stringify(lens)}); shorter than now for ${win} (saves ${sav} moves total); level-2 ${l2w}/${l2}; exceptions ${exw}/${ex}`); }
const ex = PAIR_RULE_STATS.exceptions.map((e) => `${e.pair} now ${e.bestCount} -> ${best.get(e.pair) ? best.get(e.pair).c + ' ' + best.get(e.pair).alg : 'none'}`); console.log(ex.join('\n'));
console.log('--- families (9 moves after cancelling), by letter');
for (const l of 'IV') { const fam = new Map();
  for (const [k, v] of best) { if (!k.includes(l) || v.c !== 9) continue; const m = v.alg.match(/^\[(.+) , (.+)\]$/); let [a, b] = [m[1], m[2]]; let rev = false;
    const isConj = (s) => s.split(' ').length === 3;
    // family key: the part with a varying middle turn written with ^k
    const key = (s) => s.replace(/^(\S+) ([A-Z])\S* (\S+)$/, '$1 $2^k $3');
    const fk = `${a} , ${key(b)}`; const fk2 = `${key(a)} , ${b}`;
    const kk = fam.has(fk2) ? fk2 : fk; if (!fam.has(kk)) fam.set(kk, []); fam.get(kk).push(k); }
  for (const [f, ks] of [...fam].sort((x, y) => y[1].length - x[1].length)) console.log(l, `[${f}]`, ks.join(' ')); }
console.log('--- I and V as helpers: 9-move bases + setups that keep the buffer and the helper corner still');
const CORN = { A: 'AER', B: 'BNQ', C: 'CJM', D: 'DFI', U: 'UGL', V: 'VKP', W: 'WOT', X: 'XHS' };
const cOf = (l) => Object.keys(CORN).find((k) => CORN[k].includes(l));
const FACES = { UFR: 'RUF', UFL: 'LUF', DFR: 'RDF' };
for (const [h, hc, setF] of [['I', 'UFL', ['D', 'B']], ['V', 'DFR', ['L', 'B']]]) for (const noLB of [false, true]) {
  const bases = [...best].filter(([k, v]) => k.includes(h) && v.c === 9 && (!noLB || !/[LB]/.test(v.alg)));
  const setups = ['']; for (const a of setF.flatMap((f) => PW.map((p) => f + p))) { setups.push(a); for (const b of setF.flatMap((f) => PW.map((p) => f + p))) if (b[0] !== a[0]) setups.push(a + ' ' + b); }
  let cov = 0, sav = 0, l2w = 0, l2 = 0, exw = 0, tot = 0;
  for (const [pr, r] of rows) { if (!pr.includes(h)) continue; tot++; if (r.level === 2) l2++; const now = EXC.get(pr) ?? r.count; let bestc = 99;
    for (const s of setups) { const S = permOf(s); const ta = letterAt.get(S[spotOf(pr[0])]), tb = letterAt.get(S[spotOf(pr[1])]);
      const b = bases.find(([k]) => k === ta + tb); if (b) bestc = Math.min(bestc, 9 + 2 * (s ? s.split(' ').length : 0)); }
    if (bestc < 99) cov++; if (bestc < now) { sav += now - bestc; if (r.level === 2) l2w++; if (EXC.has(pr)) exw++; } }
  console.log(`${h} helper${noLB ? ' (bases without L/B)' : ''}: ${bases.length} bases; covers ${cov}/${tot} ${h}-pairs; shorter for level-2 ${l2w}/${l2}, exceptions ${exw}; saves ${sav} moves over the ${tot} pairs`); }
console.log('--- whole rule: pairs with B D F K Q as now; else pairs with I or V use the I / V group');
const grp = {};
for (const [h, setF] of [['I', ['D', 'B']], ['V', ['L', 'B']]]) { const bases = [...best].filter(([k, v]) => k.includes(h) && v.c === 9);
  const setups = ['']; for (const a of setF.flatMap((f) => PW.map((p) => f + p))) { setups.push(a); for (const b of setF.flatMap((f) => PW.map((p) => f + p))) if (b[0] !== a[0]) setups.push(a + ' ' + b); }
  for (const [pr] of rows) { if (!pr.includes(h)) continue; let bc = null;
    for (const s of setups) { const S = permOf(s); const k = letterAt.get(S[spotOf(pr[0])]) + letterAt.get(S[spotOf(pr[1])]); if (bases.some(([kk]) => kk === k)) { const n = s ? s.split(' ').length : 0; if (!bc || n < bc.n) bc = { n, s, base: best.get(k).alg }; } }
    const cur = grp[pr]; if (bc && (!cur || bc.n < cur.n)) grp[pr] = { ...bc, h }; } }
let lv = { 0: 0, 1: 0, 2: 0, IV: 0 }, exL = 0, m0 = 0, m1 = 0; const setl = { 0: 0, 1: 0, 2: 0 };
for (const [pr, r] of rows) { const now = EXC.get(pr) ?? r.count; m0 += now;
  if (r.level === 0) { lv[0]++; m1 += now; continue; }
  if (grp[pr]) { lv.IV++; setl[grp[pr].n]++; m1 += 9 + 2 * grp[pr].n; continue; }
  lv[r.level]++; if (EXC.has(pr)) exL++; m1 += now; }
console.log('levels now', JSON.stringify(PAIR_RULE_STATS.levels.map((l) => l.pairs)), 'exceptions 8');
console.log('levels new', JSON.stringify(lv), 'I/V setups 0/1/2 =', JSON.stringify(setl), 'exceptions left', exL, `mean moves per pair ${(m0 / 378).toFixed(2)} -> ${(m1 / 378).toFixed(2)}`);
const left2 = [...rows].filter(([pr, r]) => r.level === 2 && !grp[pr]).map(([pr]) => pr); console.log('level 2 left:', left2.join(' '));
