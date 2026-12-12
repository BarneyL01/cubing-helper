# 2026-12-12: picking table with all seven helpers

Owner: "Rebuild the which group and pair lookup to include all the helpers" → shown options (A: add P/V on top, 38.9 / 38.5 with
I-N sets; B: re-pick everything); owner chose **B, without the I and N sets, picking all the shorter setups**.

- `log/2026-11-18-pair-rule.mjs` rebuilt in place: helpers B D F K Q P V; per pair the shortest commutator with ≤1 pre-turn (D/L/B),
  two turns only when none (AI AN IN + reverses). Ties: rotation rank (B D P V < F K < Q), setup length, order B D P V K F Q.
  Levels 0/1/2 = 190/182/6 pairs (53/45/2% of a solve's pairs); setups 0-3 = 38/170/150/20; no exceptions; 37.6 corner moves a
  solve (old rule 40.0); rotations 1.19 a solve; pairs per helper B 80, D 44, P 66, V 46, F 44, K 60, Q 38. 3,000 whole solves ALL OK.
- Which group?: new rule text, the whole table (#grid), 19 bases, direction table (P, V write the interchange first like D F Q;
  confirmed for all 378 by the decide checker), level 2 = 6 pairs, worked example AN, exceptions section removed, fallback simplified.
- Pair lookup: only the table's commutator (I/N/V option, Q Option 2 and buffer-move line removed); How to remember rewritten.
- Pair drill: P, V helper filters; exceptions filter hidden; old saved filters with B D F K → all seven. Blind drills "Picking table".
- Checkers updated and passing: which-group-check (example AN, no 4-move setups), pair-drill-check (188 default pool),
  pair-decide-check (V base inside U′), four-helper-drill-check (level 2 pool 6, x pool 0).
- Browser at 390 px: Which group?, Pair lookup (AN, TV, GA), Pair drill, Blind drills, Study plan, Helper P: no errors, no sideways scroll.
