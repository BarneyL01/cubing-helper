# 2026-11-29: unrestricted commutators for the hard pairs; combined parity + twist (measured only, site unchanged)

1. Hard pairs = pairs among A I N U V W (level 2 after helper Q) plus the 8 exceptions: 36 pairs, 8.8% of solve pairs
   (4,000 random solves). Mean moves now (rule / helper Q option / exception best) 13.4; using our 3-Style table
   (`data/three-style-ours.js`, R cores, setups of R U D F ≤ 3, buffer may move) wherever shorter: 11.9 (32 of the 36
   pairs shorter, e.g. IU/UI 12→9, IV VI LV VL NU UN IW WI 14→11); using the "buffer may move" line where shorter: 12.3.
2. Combined parity + twist (odd count, last letter N or Q: Orozco twist + Ra): found by searching every PLL with every
   setup of up to 3 moves for the exact same effect; rotation-free versions:
   - last letter N: `F' U R' U R' U' R D' R' D R' U D' R2 U' R2 D R2 U' F` (20; V-perm with setup F'; now 34)
   - last letter Q: `R' F' U' R2 F R U R U' R' F' R U2 R' U2 R U2 F R` (19; Rb-perm with setup R' F'; now 33)
   Checked in whole Orozco solves (M2 edges + Orozco corners, last step replaced): 300 / 300 (N) and 310 / 310 (Q) solved.
