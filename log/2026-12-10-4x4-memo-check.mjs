// Checks data/four-by-four-memo.js: for every entry, the parts joined give exactly `full`, the cipher words decode to `full`,
// and (for entries named after a constant) `full` is that constant. Cipher letters from docs/mnemonics.md only.
// Run: node log/2026-12-10-4x4-memo-check.mjs (copies js/ and data/ to a temp folder with {"type":"module"}).
import { mkdtempSync, cpSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const dir = mkdtempSync(join(tmpdir(), 'memo-'));
cpSync('data', join(dir, 'data'), { recursive: true });
cpSync('js', join(dir, 'js'), { recursive: true });
writeFileSync(join(dir, 'package.json'), '{"type":"module"}');
const fix = (p) => p.replace(/\?v=\d+/g, '');
for (const f of ['data/four-by-four-memo.js', 'data/four-by-four.js']) {
  const fs = await import('node:fs');
  fs.writeFileSync(join(dir, f), fix(fs.readFileSync(join(dir, f), 'utf8')));
}
const { MEMO } = await import(join(dir, 'data/four-by-four-memo.js'));
const D = await import(join(dir, 'data/four-by-four.js'));
const { solvedCube, applyAlg, keyOf } = await import(join(dir, 'js/cube-nxn.js'));

const NAMED = { Fipgar: 'FPGR', RVP: 'RVP', RUP: 'RUP' };
const PRIME = { P: "R'", V: "U'", G: "F'", J: "L'", C: "B'", Q: "D'", K: "M'" };
const PLAIN = new Set(['R', 'U', 'F', 'L', 'B', 'D', 'M']);
function decode(words) {
  const out = [];
  for (let tok of words.split(/[\s·]+/).filter(Boolean)) {
    if (tok === 'x' || tok === 'y' || tok === 'z') { out.push(tok); continue; }
    tok = NAMED[tok] || tok;
    const re = /(\d?)([A-Z])(w?)(2?)/g;
    let m, used = 0;
    while ((m = re.exec(tok))) {
      if (m.index !== used) throw new Error(`bad token ${tok}`);
      used = re.lastIndex;
      const [, pre, L, w, two] = m;
      let face, prime = '';
      if (PRIME[L]) { face = PRIME[L][0]; prime = "'"; } else if (PLAIN.has(L)) face = L; else throw new Error(`letter ${L} not in the cipher`);
      out.push(pre + face + w + (two ? '2' : prime));
    }
    if (used !== tok.length) throw new Error(`bad token ${tok}`);
  }
  return out.join(' ');
}
const norm = (a) => a.trim().split(/\s+/).join(' ');
let bad = 0;
const fail = (m) => { bad++; console.log('FAIL', m); };
for (const [k, m] of Object.entries(MEMO)) {
  const full = norm(m.full);
  if (norm(m.parts.map((p) => p[0]).join(' ')) !== full) fail(`${k}: parts give ${m.parts.map((p) => p[0]).join(' ')}`);
  let dec;
  try { dec = decode(m.words); } catch (e) { fail(`${k}: ${e.message}`); continue; }
  if (dec !== full) fail(`${k}: words decode to ${dec}, not ${full}`);
  if (k in D && k !== 'PLL_PARITY' && norm(D[k]) !== full) fail(`${k}: full differs from the constant`);
  // the same as a cube: applying the decoded words equals applying the algorithm
  const a = applyAlg(solvedCube(4), dec).map(keyOf).join(), b = applyAlg(solvedCube(4), full).map(keyOf).join();
  if (a !== b) fail(`${k}: decoded words act differently`);
  for (const o of m.also || []) {
    // same-looking cube: compare the sorted sticker keys (position + colour), since a 4x4's centre pieces of one colour
    // look the same and may swap among themselves (the wide-turn version does that)
    const look = (x) => applyAlg(solvedCube(4), x).map((t) => keyOf(t) + t.colour).sort().join();
    const c = look(o.alg) === look(full) ? b : '';
    if (c !== b) fail(`${k}: also "${o.alg}" acts differently`); else console.log('   also ok:', o.alg);
  }
  console.log('ok', k, '=', full);
}
if (norm(MEMO.PLL_PARITY.full) !== norm(`${D.PLL_PARITY} ${D.PLL_PARITY_AFTER}`)) fail('PLL_PARITY full');
const ins = norm(MEMO.MEYER_INSERTS.full).split(' ');
for (const r of D.MEYER_PAIRING.slice(1, 5)) if (!MEMO.MEYER_INSERTS.parts.some((p) => p[0] === r.insert)) fail(`insert ${r.insert} missing`);
console.log(bad ? `${bad} FAILED` : 'ALL OK');
process.exit(bad ? 1 : 0);
