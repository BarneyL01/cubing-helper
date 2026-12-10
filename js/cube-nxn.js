// An N×N×N cube simulator (used for the 4x4 pages), the same idea as js/cube-sim.js for the 3x3: a list of stickers, each
// with a position, an outward normal and the colour (home face) it carries; a move turns the stickers in its layers.
// Positions use doubled coordinates so every layer is an integer: on a 4x4 the layers are -3, -1, 1, 3.
// Notation (WCA for 4x4): R = the outer right layer; Rw = the two right layers (also written r on some sites, but NOT here);
// 2R = the inner right slice only (also written r on other sites; here the lowercase r means the same inner slice, so
// r = 2R); 3Rw = three layers; x y z = the whole cube. ' and 2 as usual. Checked by log/2026-12-10-4x4-check.mjs.
export const FACE_BY_NORMAL = { '0,1,0': 'U', '0,-1,0': 'D', '0,0,1': 'F', '0,0,-1': 'B', '1,0,0': 'R', '-1,0,0': 'L' };
export const faceOf = (n) => FACE_BY_NORMAL[n.join(',')];

export function solvedCube(N = 4) {
  const H = N - 1; // outer layer coordinate (doubled)
  const coords = Array.from({ length: N }, (_, i) => -H + 2 * i);
  const out = [];
  for (const x of coords) for (const y of coords) for (const z of coords) {
    const p = [x, y, z];
    p.forEach((v, axis) => {
      if (Math.abs(v) !== H) return;
      const n = [0, 0, 0]; n[axis] = Math.sign(v);
      out.push({ p: [...p], n, colour: faceOf(n), home: `${p.join()}|${n.join()}` });
    });
  }
  return out;
}

// one +90° right-hand turn of a vector about an axis
const quarter = ([x, y, z], axis) => (axis === 0 ? [x, -z, y] : axis === 1 ? [z, y, -x] : [-y, x, z]);
// face -> axis, sign of its outer layer, turn direction (quarter turns about +axis for a clockwise face turn)
const FACE = { R: [0, 1, -1], L: [0, -1, 1], U: [1, 1, -1], D: [1, -1, 1], F: [2, 1, -1], B: [2, -1, 1] };
const ROT = { x: [0, -1], y: [1, -1], z: [2, -1] };

// "Rw" -> { axis, layers: [3, 1], dir }; throws on anything else
export function parseMove(token, N = 4) {
  const H = N - 1;
  const m = token.match(/^(\d*)([RLUDFBrludfbxyz])(w?)(\d*)('?)$/);
  if (!m) throw new Error(`Unknown move: ${token}`);
  const [, pre, f, wide, count, prime] = m;
  const amount = (count ? Number(count) : 1) * (prime ? -1 : 1);
  if (ROT[f]) { const [axis, dir] = ROT[f]; return { axis, layers: null, turns: (((dir * amount) % 4) + 4) % 4 }; }
  const lower = f === f.toLowerCase();
  const [axis, sign, dir] = FACE[f.toUpperCase()];
  const depthOf = (k) => sign * (H - 2 * (k - 1)); // layer k from that face (1 = outer)
  let layers;
  if (wide) layers = Array.from({ length: pre ? Number(pre) : 2 }, (_, i) => depthOf(i + 1)); // Rw, 3Rw
  else if (lower) layers = [depthOf(2)]; // r = the inner slice next to R (= 2R)
  else layers = [depthOf(pre ? Number(pre) : 1)]; // R, 2R
  return { axis, layers, turns: (((dir * amount) % 4) + 4) % 4 };
}

export function applyAlg(stickers, alg, N = 4) {
  let s = stickers.map((x) => ({ ...x, p: [...x.p], n: [...x.n] }));
  const tokens = String(alg).replace(/[’‘`´]/g, "'").replace(/[()]/g, ' ').trim().split(/\s+/).filter(Boolean);
  for (const t of tokens) {
    const mv = parseMove(t, N);
    for (const st of s) {
      if (mv.layers && !mv.layers.includes(st.p[mv.axis])) continue;
      for (let i = 0; i < mv.turns; i++) { st.p = quarter(st.p, mv.axis); st.n = quarter(st.n, mv.axis); }
    }
  }
  return s;
}

export const invertAlg = (alg) => String(alg).replace(/[()]/g, ' ').trim().split(/\s+/).filter(Boolean).reverse()
  .map((t) => (t.endsWith("'") ? t.slice(0, -1) : t.endsWith('2') ? t : `${t}'`)).join(' ');

// colour on each face position: "U:x,y,z" -> colour
export const keyOf = (s) => `${s.p.join()}|${s.n.join()}`;
export const colourMap = (stickers) => new Map(stickers.map((s) => [keyOf(s), s.colour]));
export function isSolved(stickers) { return stickers.every((s) => s.colour === faceOf(s.n)); }
// the stickers whose colour differs from the solved cube (by place)
export function changedStickers(stickers, N = 4) {
  const ref = colourMap(solvedCube(N));
  return stickers.filter((s) => ref.get(keyOf(s)) !== s.colour);
}
