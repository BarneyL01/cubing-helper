// A still 3D-looking picture of an N×N cube (top, front and right faces seen from above the front-right corner), drawn as SVG
// from js/cube-nxn.js stickers, the same look as js/cube-3d.js. marks: a Set of sticker keys ("x,y,z|nx,ny,nz") to outline;
// dim: a Set of keys to grey out (to focus on some pieces).
import { keyOf } from './cube-nxn.js';

export const COLOURS = { U: '#ffffff', D: '#ffd500', F: '#009b48', B: '#0046ad', R: '#b71234', L: '#ff5800' }; // white top, green front
const BODY = '#111827';
const SHADE = { U: 1, F: 0.86, R: 0.72 };
const COS = Math.cos(Math.PI / 6), SIN = Math.sin(Math.PI / 6);
const project = ([x, y, z]) => [(x - z) * COS, (x + z) * SIN - y];
const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16); return `rgb(${[(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v * k)).join(',')})`; };
const FACES = [
  { key: 'U', normal: [0, 1, 0], a: [1, 0, 0], b: [0, 0, 1] },
  { key: 'F', normal: [0, 0, 1], a: [1, 0, 0], b: [0, 1, 0] },
  { key: 'R', normal: [1, 0, 0], a: [0, 0, 1], b: [0, 1, 0] },
];
const f2 = (v) => v.toFixed(2);

export function cubeSvg(stickers, { N = 4, palette = COLOURS, label = 'Cube', marks = new Set(), dim = null } = {}) {
  const H = N; // doubled half-width: the cube spans -N..N in doubled units
  const polys = [];
  for (const f of FACES) {
    // the face's body
    const c = f.normal.map((v) => v * H);
    const corner = (da, db) => c.map((v, i) => v + f.a[i] * da + f.b[i] * db);
    polys.push(`<polygon points="${[corner(-H, -H), corner(H, -H), corner(H, H), corner(-H, H)].map(project).map((q) => q.map(f2).join(',')).join(' ')}" fill="${BODY}" stroke="${BODY}" stroke-width="0.4" stroke-linejoin="round"/>`);
  }
  const outlines = [];
  for (const s of stickers) {
    const f = FACES.find((x) => x.normal.join() === s.n.join());
    if (!f) continue;
    const c = s.p.map((v, i) => (s.n[i] ? s.n[i] * H : v));
    const r = 0.86;
    const corner = (da, db) => c.map((v, i) => v + f.a[i] * da + f.b[i] * db);
    const pts = [corner(-r, -r), corner(r, -r), corner(r, r), corner(-r, r)].map(project).map((q) => q.map(f2).join(',')).join(' ');
    const k = keyOf(s);
    const fill = dim && dim.has(k) ? shade('#9ca3af', SHADE[f.key]) : shade(palette[s.colour], SHADE[f.key]);
    polys.push(`<polygon points="${pts}" fill="${fill}" stroke="rgba(0,0,0,.3)" stroke-width="0.08" stroke-linejoin="round"/>`);
    if (marks.has(k)) outlines.push(`<polygon points="${pts}" fill="none" stroke="#ff1fa6" stroke-width="0.45" stroke-linejoin="round"/><polygon points="${pts}" fill="none" stroke="#111827" stroke-width="0.1" stroke-linejoin="round"/>`);
  }
  const w = H * COS * 2 + 1.2, top = -H - H * SIN - 0.6;
  return `<svg class="nxn-cube" viewBox="${f2(-w / 2 - 0.3)} ${f2(top)} ${f2(w + 0.6)} ${f2(2 * H + 2 * H * SIN + 1.2)}" role="img" aria-label="${label}">${polys.join('')}${outlines.join('')}</svg>`;
}
