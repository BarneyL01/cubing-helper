// Checks js/cycle-breaks-page.js (the Cycle breaks page) against the site's memo (js/bld-memo.js) on 3,000 seeded scrambles:
// the memo is the site's; every break letter is the first letter of the first piece in break order that is neither solved
// nor already traced; each new cycle ends on another letter of the break piece (or the same letter for a piece only in place
// and turned it can't, so: ends on that piece); letters = unsolved pieces (buffer left out) + breaks, except when the buffer piece
// is in place but turned. Prints the example scramble the page starts with.
//   node log/2026-12-24-cycle-breaks-check.mjs
import { breakSteps, breakOrder, KINDS, exampleScramble } from '../js/cycle-breaks-page.js';
import { scrambledState, randomScramble, CORNER_STICKERS, EDGE_STICKERS, stickerKey } from '../js/bld-memo.js';
let seed = 7; const rnd = () => ((seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff) / 2147483648);
const fails = []; const ok = (n, c) => { if (!c) fails.push(n); };
ok('corner order A B D G H K O', breakOrder('corners').map((o) => o.letters[0]).join('') === 'ABDGHKO');
ok('edge order A B C D F G H J N O S', breakOrder('edges').map((o) => o.letters[0]).join('') === 'ABCDFGHJNOS');
const counts = { breaks: 0, bufferTurned: 0, rule: 0 };
for (let i = 0; i < 3000; i++) {
  const s = randomScramble(25, rnd), st = scrambledState(s);
  for (const kind of ['corners', 'edges']) {
    const k = KINDS[kind], r = breakSteps(st, kind);
    ok(`${s} ${kind}: memo is the site's`, r.memo.join('') === k.memo(st, k.buffer).map((x) => x.letter).join(''));
    const stickers = kind === 'corners' ? CORNER_STICKERS : EDGE_STICKERS;
    const at = new Map(st.map((x) => [stickerKey(x.p, x.n), x])); const la = new Map(Object.entries(stickers).map(([l, x]) => [stickerKey(x.p, x.n), l]));
    const next = (l) => la.get(at.get(stickerKey(stickers[l].p, stickers[l].n)).home); const piece = (l) => stickers[l].p.join();
    for (const b of r.breaks) {
      counts.breaks++;
      const traced = new Set(r.memo.slice(0, b.index).map(piece));
      const first = breakOrder(kind).find((o) => !traced.has(o.pos) && !o.letters.every((l) => next(l) === l));
      ok(`${s} ${kind}: break ${b.answer} is the first unsolved, untraced piece`, first && first.letters[0] === b.answer && b.checks.at(-1).letters[0] === b.answer);
      ok(`${s} ${kind}: cycle from ${b.answer} ends on its piece`, piece(b.back) === piece(b.answer) && b.cycle.length >= 2);
    }
    const buf = breakOrder(kind); const bufPiece = piece(k.buffer);
    const bufLetters = Object.keys(stickers).filter((l) => piece(l) === bufPiece);
    const bufTurned = bufLetters.every((l) => piece(next(l)) === bufPiece) && !bufLetters.every((l) => next(l) === l);
    const unsolved = buf.filter((o) => !o.letters.every((l) => next(l) === l)).length;
    if (bufTurned) counts.bufferTurned++;
    else { counts.rule++; ok(`${s} ${kind}: letters = unsolved + breaks`, r.memo.length === unsolved + r.breaks.length); }
  }
}
seed = 2024; const ex = exampleScramble(rnd);
console.log(`breaks checked ${counts.breaks}; count rule checked ${counts.rule}; buffer piece turned in place ${counts.bufferTurned}`);
console.log('example scramble:', ex);
console.log(fails.length ? `FAIL (${fails.length})\n${fails.slice(0, 10).join('\n')}` : 'ALL OK');
