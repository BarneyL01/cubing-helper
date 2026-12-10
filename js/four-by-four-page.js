// The 4x4 pages: every picture is drawn from the 4x4 simulator. <div class="nxn-pic" data-alg="..." data-marks="changed">:
// the cube after `data-alg` from solved (white top, green front); data-marks="changed" outlines the stickers that moved.
// data-algs on 4x4 pages come from data/four-by-four.js where named with data-from="PAIR" etc.
import { solvedCube, applyAlg, changedStickers, keyOf, invertAlg } from './cube-nxn.js?v=1';
import { cubeSvg } from './cube-nxn-draw.js?v=1';
import * as D from '../data/four-by-four.js?v=3';
import { mountPlayers } from './nxn-player.js?v=3';

const resolve = (s) => s.replace(/\{(\w+)\}/g, (_, k) => D[k]).replace(/inv\(([^)]*)\)/g, (_, a) => invertAlg(a));
for (const el of document.querySelectorAll('.nxn-pic')) {
  const alg = resolve(el.dataset.alg || '');
  const st = applyAlg(solvedCube(4), alg);
  const ch = changedStickers(st);
  const kind = (x) => x.p.filter((v) => Math.abs(v) === 3).length; // 1 centre, 2 edge half, 3 corner
  const pick = { changed: () => ch, centres: () => ch.filter((x) => kind(x) === 1), front: () => ch.filter((x) => kind(x) === 2 && x.p[2] === 3 && Math.abs(x.p[0]) === 3 && Math.abs(x.p[1]) === 1) }[el.dataset.marks];
  const marks = new Set(pick ? pick().map(keyOf) : []);
  el.innerHTML = cubeSvg(st, { marks, label: el.dataset.label || 'A 4x4 cube' });
}
for (const el of document.querySelectorAll('code[data-from]')) el.textContent = D[el.dataset.from];
// a playable 3D cube under each algorithm (js/nxn-player.js)
mountPlayers();
