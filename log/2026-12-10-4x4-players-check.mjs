// Checks the 4x4 move players (js/nxn-player.js) on 4x4/index.html and 4x4/meyer.html:
// 1. every player that starts from a case (data-before) ends solved after its moves;
// 2. the 3D cube's turn (turnOf: axis, layers, angle) moves every sticker where the simulator puts it, for every move
//    the players use, so the animation's last frame matches the next still picture.
// Run: node log/2026-12-10-4x4-players-check.mjs (copies js/ and data/ to a temp folder as ES modules).
import { readFileSync, mkdtempSync, cpSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const tmp = mkdtempSync(join(tmpdir(), 'nxn-'));
cpSync(join(root, 'js'), join(tmp, 'js'), { recursive: true });
cpSync(join(root, 'data'), join(tmp, 'data'), { recursive: true });
writeFileSync(join(tmp, 'package.json'), '{"type":"module"}');
// strip ?v= from imports so Node can load them
const strip = (f) => writeFileSync(f, readFileSync(f, 'utf8').replace(/\.js\?v=\d+/g, '.js'));
for (const f of ['js/nxn-player.js', 'js/move-runner.js', 'js/cube-rotatable.js']) strip(join(tmp, f));
const sim = await import(join(tmp, 'js/cube-nxn.js'));
const D = await import(join(tmp, 'data/four-by-four.js'));
const { solvedCube, applyAlg, invertAlg, isSolved, keyOf } = sim;
// same as resolveAlg / turnOf in js/nxn-player.js (that module imports the DOM-based runner, so they are re-read from its text)
const src = readFileSync(join(root, 'js/nxn-player.js'), 'utf8');
const resolveAlg = (s) => String(s || '').replace(/\{(\w+)\}/g, (_, k) => D[k]).replace(/inv\(([^)]*)\)/g, (_, a) => invertAlg(a)).trim();
if (!src.includes("(turns === 3 ? -1 : turns) * (Math.PI / 2)") || !src.includes('layers.map((v) => v / 2)')) throw new Error('turnOf changed: update this check');
const turnOf = (move) => { const { axis, layers, turns } = sim.parseMove(move, 4); return { axis, layers: layers && layers.map((v) => v / 2), angle: (turns === 3 ? -1 : turns) * (Math.PI / 2) }; };

let fails = 0;
const ok = (cond, msg) => { if (!cond) { fails++; console.log('FAIL', msg); } };
const attr = (tag, name) => { const m = tag.match(new RegExp(`data-${name}="([^"]*)"`)); return m ? m[1].replace(/&#39;/g, "'") : ''; };
const moves = new Set();
let players = 0;
for (const page of ['4x4/index.html', '4x4/meyer.html', '4x4/yau.html']) {
  const html = readFileSync(join(root, page), 'utf8');
  for (const tag of html.match(/<div class="nxn-player"[^>]*>/g) || []) {
    players++;
    const algs = attr(tag, 'alg').split('|').map(resolveAlg);
    algs.forEach((a) => { ok(a && !a.includes('undefined'), `${page}: empty or unknown alg in ${tag}`); a.split(/\s+/).forEach((m) => moves.add(m)); });
    const before = resolveAlg(attr(tag, 'before'));
    const end = applyAlg(applyAlg(solvedCube(4), before), algs.join(' '));
    if (before) ok(isSolved(end), `${page}: ${attr(tag, 'name')} does not end solved`);
    else ok(!isSolved(end), `${page}: ${attr(tag, 'name')} from solved changes nothing`);
    // 3. data-only="block-bottom-back": the block is in place at the start and the end (and after every move if the text says
    //    it never moved);
    //    "block-left" (To Roux): the block starts at the bottom back (doubled coords y = -3, z <= 1) and ends on the left
    const only = attr(tag, 'only');
    const homeP = (st) => st.home.split('|')[0].split(',').map(Number);
    if (only.includes('block-bottom-back')) {
      let st = applyAlg(solvedCube(4), before);
      const inBlock = (x) => { const h = homeP(x); return h[1] === -3 && h[2] <= 1; };
      const placed = (state) => state.filter(inBlock).every((x) => x.home === keyOf(x));
      ok(placed(st), `${page}: ${attr(tag, 'name')} block not in place at the start`);
      // R moves the block inside a sandwich; the text says "never moved" only where no single move touches it
      const never = /block[^.;]*never moved/.test(attr(tag, 'done'));
      for (const m of algs.join(' ').split(/\s+/)) { st = applyAlg(st, m); if (never) ok(placed(st), `${page}: ${attr(tag, 'name')} says never moved, but ${m} moves the block`); }
      ok(placed(st), `${page}: ${attr(tag, 'name')} block not back in place at the end`);
    }
    if (only.includes('block-left')) {
      const st = applyAlg(solvedCube(4), before);
      const block = st.filter((x) => { const h = homeP(x); return h[0] === -3 && h[1] <= 1; });
      ok(block.every((x) => x.p[1] === -3 && x.p[2] <= 1), `${page}: ${attr(tag, 'name')} block not at the bottom back at the start`);
    }
    if (!before) ok(false, `${page}: ${attr(tag, 'name')} starts from solved (owner: start at the case)`);
  }
}
// rotate cubie-unit positions as the 3D cube draws them
const rot = (v, axis, t) => { const c = Math.round(Math.cos(t)), s = Math.round(Math.sin(t)); const [x, y, z] = v;
  return axis === 0 ? [x, c * y - s * z, s * y + c * z] : axis === 1 ? [c * x + s * z, y, -s * x + c * z] : [c * x - s * y, s * x + c * y, z]; };
const scramble = applyAlg(solvedCube(4), "R Uw 2F' L2 Dw B 3Rw' U2 2L F");
for (const m of moves) {
  const t = turnOf(m);
  ok(Math.abs(t.angle) <= Math.PI, `${m}: turns more than a half turn (${t.angle})`);
  const drawn = new Map(scramble.map((s) => { const p = s.p.map((v) => v / 2);
    const moved = !t.layers || t.layers.includes(p[t.axis]);
    const q = moved ? rot(p, t.axis, t.angle) : p, n = moved ? rot(s.n, t.axis, t.angle) : s.n;
    return [`${q.map((v) => v * 2).join()}|${n.join()}`, s.colour]; }));
  const real = applyAlg(scramble, m);
  ok(real.every((s) => drawn.get(keyOf(s)) === s.colour), `${m}: 3D turn and simulator disagree`);
}
console.log(`${players} players, ${moves.size} different moves checked`);
console.log(fails ? `${fails} FAILED` : 'ALL OK');
process.exit(fails ? 1 : 0);
