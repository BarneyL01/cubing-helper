# 2026-12-10: Letters drill on a scrambled cube

Owner: struggles to recognise letters on a scrambled cube (mixes up E and F). Asked: answer = the sticker's own letter (from its
colours), no extra weighting of hard letters.

- Blind drills › Letters: new setting "Cube: Solved / Scrambled" (saved as `letterCube`). Scrambled: a 25-move random scramble;
  Sticker → letter outlines a sticker and asks whose sticker it is; Letter → sticker shows a letter and the answer outlines where
  its sticker is now. Works with the flat net and the 3D cube (turned to the sticker), and with timer mode. The answer names the
  sticker's colour, the piece's colours, its letters and the spot it sits in (Speffz letters only).
- `js/letter-scrambled.js` (no DOM); `log/2026-12-10-scrambled-letters-check.mjs`: 5,000 items, the outlined sticker is the asked
  letter's own sticker, drawn in its face colour, `spot` names its position, never at home: ALL OK.
- Outline on the flat net: `rect.net-outline` added to css/drills.css (v=10 on every page); blind-drills imports bld-net.js v=5.
- Browser check at 390 px: net and 3D outlines, labels, both directions, setting kept after reload, no errors.
