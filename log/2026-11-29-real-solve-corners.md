# 2026-11-29: Small solves "Corners like a real solve"; parity "Sometimes" fixed

Owner: uses Small solves mostly for all corners scrambled with occasional parity and twists; 8-corner scrambles felt long.

Measured (3,000 random scrambles): all 8 corners unsolved in 71% of real solves (7: 24%, 6: 4.5%, 5: 0.6%), 8.1 corner
letters on average, parity 51%, a corner twisted in place 49% — so 8 corners is normal. But the drill's "Parity: Sometimes"
with 8 corners gave parity 88% (every try picked at random and the shortest kept; scrambles with the odd swap are
shorter). Fix in `js/bld-drill.js` (v=5): "sometimes" is decided first, half and half (now 51% with 8 corners, twists 44%).
`log/2026-10-23-bld-drill-check.mjs` ALL OK.

New tick box "Corners like a real solve" (pieces mode; saved as `realCorners`): each new scramble picks the corner count
from the real distribution, parity half the time (with the two parity edges swapped), twists as they come; the Corners /
Edges / Parity settings are greyed out while it is on.
