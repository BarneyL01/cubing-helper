// Checks js/trace-check.js (Trace check page) and js/trace-log.js.
//   node log/trace-checker.mjs        prints counts and ALL OK
// 1. For 3,000 random scrambles: the site's memo (edges from U, corners from C) passes with no mistake; so does the
//    version with pieces in place listed as twisted / flipped; the walk's own continuation from the start equals the
//    site's memo; the worksheet's expected target count = the memo's letter count; parity line = bldPlan's parity.
// 2. For each mistake type, one planted error is flagged with that exact type at that step (and nothing else).
// 3. 3,000 Find-the-mistake drills, all verified against the checker; counts per type.
// 4. The error log: stats, export / import, a corrupt import changes nothing.
import { randomScramble, bldPlan } from '../js/bld-memo.js';
import { checkTrace, scrambleFacts, correctTrace, findMistakeItem, CODES, coverage, parseLetters } from '../js/trace-check.js';
import * as TL from '../js/trace-log.js';

let seed = 3011;
const rnd = () => ((seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff) / 2147483648);
const fails = [];
const ok = (name, cond) => { if (!cond) fails.push(name); };
const N = 3000;

let passMemo = 0, passLists = 0, withInPlace = 0, solvedBufferStart = 0, fewCorners = 0;
const planted = Object.fromEntries(CODES.map((c) => [c, { tried: 0, flagged: 0 }]));
for (let i = 0; i < N; i++) {
  const sc = randomScramble(i % 10 === 0 ? 6 + (i % 7) : 25, rnd); // some short scrambles: few unsolved pieces, solved buffers
  const f = scrambleFacts(sc);
  const plan = bldPlan(sc);
  if (f.corners.unsolved.length < 7) fewCorners++;
  if (f.corners.spots.C === 'C' || f.edges.spots.U === 'U') solvedBufferStart++;
  // 1a. site memo
  const t = correctTrace(f, false);
  ok(`memo letters ${sc}`, t.edges === plan.edges.map((e) => e.letter).join(''));
  const r = checkTrace(sc, t, f);
  ok(`memo passes ${sc}: ${r.first?.message}`, r.ok);
  if (r.ok) passMemo++;
  // 1b. lists version
  const t2 = correctTrace(f, true);
  if (f.corners.inPlace.length || f.edges.inPlace.length) withInPlace++;
  const r2 = checkTrace(sc, t2, f);
  ok(`lists pass ${sc}: ${r2.first?.message}`, r2.ok);
  if (r2.ok) passLists++;
  // 1c. counts and parity
  ok(`expected corners ${sc}`, f.corners.expected === f.corners.memo.length);
  ok(`expected edges ${sc}`, f.edges.expected === f.edges.memo.length);
  ok(`breaks ${sc}`, f.corners.breaks === f.corners.memoBreaks && f.edges.breaks === f.edges.memoBreaks);
  ok(`parity ${sc}`, f.parity === (f.edges.memo.length % 2 === 1) && f.parity === plan.parity);
  // worksheet: all covered after the whole memo
  const cv = coverage('corners', parseLetters(t.corners), [], f), ce = coverage('edges', parseLetters(t.edges), [], f);
  ok(`coverage ${sc}`, cv.notCovered.length === 0 && ce.notCovered.length === 0 && cv.total === 8 && ce.total === 12);
  // 2. one planted error of each type
  for (const type of CODES) {
    const d = findMistakeItem({ type, rnd, scrambleFn: () => sc, tries: 6 });
    if (!d) continue;
    planted[type].tried++;
    const rr = checkTrace(d.scramble, d.trace);
    if (rr.mistakes.length === 1 && rr.first.code === type && rr.first.list === d.planted.list && rr.first.step === d.planted.step) planted[type].flagged++;
    else fails.push(`planted ${type} ${sc}`);
  }
}
// own scramble with a solved buffer and few corners
{ const r = checkTrace("R U R' U'", correctTrace(scrambleFacts("R U R' U'"), false)); ok('sassy passes', r.ok); }
{ const r = checkTrace('', { edges: '', corners: '', flips: '', twists: '', parity: false }); ok('solved cube passes', r.ok); }
{ const r = checkTrace('', { edges: '', corners: '', flips: '', twists: '', parity: true }); ok('solved cube false parity', r.first?.code === 'false-parity'); }

// 3. drills
const drill = Object.fromEntries(CODES.map((c) => [c, 0]));
let made = 0;
for (let i = 0; i < N; i++) {
  const d = findMistakeItem({ rnd, scrambleFn: (r) => randomScramble(25, r) });
  if (!d) { fails.push('drill not made'); continue; }
  const rr = checkTrace(d.scramble, d.trace);
  ok(`drill ${d.planted.type}`, rr.mistakes.length === 1 && rr.first.code === d.planted.type && rr.first.list === d.planted.list && rr.first.step === d.planted.step);
  drill[d.planted.type]++; made++;
}

// 4. log
let log = TL.emptyLog();
for (let i = 0; i < 12; i++) log = TL.addEntry(log, { source: 'check', scramble: 'R', type: i < 9 ? 'none' : 'wrong-piece', step: 3, list: 'edges' });
log = TL.addEntry(log, { source: 'drill', type: 'bad-break', right: true });
log = TL.addEntry(log, { source: 'real', stage: 'recall', type: 'confused-pair' });
const st = TL.stats(log);
ok(`accuracy ${st.accuracy.right}/${st.accuracy.of}`, st.accuracy.right === 7 && st.accuracy.of === 10);
ok('mastery not met', st.mastery.met === false);
ok(`top type ${st.top}`, st.top === 'wrong-piece');
ok('drill kept apart', st.drill.of === 1 && st.drill.right === 1);
// per scramble: checks until the first correct one
{ let l2 = TL.emptyLog(); const add = (scr, ok) => { l2 = TL.addEntry(l2, { source: 'check', scramble: scr, type: ok ? 'none' : 'wrong-piece', attempt: TL.attemptOn(l2, scr) }); };
  add('A', true); add('B', false); add('B', true); add('C', false); add('C', false); add('C', false); add('C', true); add('D', false); add('A', true);
  const p = TL.scrambleStats(l2);
  ok(`per scramble ${JSON.stringify(p)}`, p.scrambles === 4 && p.firstTry === 1 && p.later === 2 && p.notYet === 1 && p.dist[2] === 1 && p.dist['4+'] === 1 && Math.abs(p.mean - 7 / 3) < 1e-9);
  ok('attempt numbers', l2.entries.filter((e) => e.scramble === 'C').map((e) => e.attempt).join() === '1,2,3,4' && l2.entries.at(-1).attempt === 2);
  ok('stats carries perScramble', TL.stats(l2).perScramble.scrambles === 4); }
const json = TL.exportLog(log);
const back = TL.importLog(json);
ok('import restores', back.ok && JSON.stringify(back.log) === JSON.stringify(log));
ok('corrupt import refused', !TL.importLog('{"entries": 5}').ok && !TL.importLog('not json').ok && !TL.importLog('{"version":1,"entries":[{"source":"x"}]}').ok);

console.log(`scrambles ${N}: site memo passes ${passMemo}, twist/flip-list version passes ${passLists} (${withInPlace} with pieces in place), solved buffer at start ${solvedBufferStart}, fewer than 7 unsolved corners ${fewCorners}`);
console.log('planted errors (flagged / tried):', CODES.map((c) => `${c} ${planted[c].flagged}/${planted[c].tried}`).join(', '));
console.log(`drills ${made}:`, CODES.map((c) => `${c} ${drill[c]}`).join(', '));
console.log(fails.length ? `FAIL ${fails.length}\n${fails.slice(0, 15).join('\n')}` : 'ALL OK');
