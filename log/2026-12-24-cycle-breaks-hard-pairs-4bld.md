# 2026-12-24: cycle breaks page, hard-pair drill, 4x4 blind sketch

Owner: "What do I do with blind cycle breaks again? ... Build a page that explains. Also add practice drill that just drills hard
blind corners like those including A, N, V, I, U. I didn't end up learning V helper properly ... Also start sketching together pages
for 4x4 blind. If you don't have enough info, write instructions for another web enabled agent to research."

- Cycle breaks: `3x3/bld/cycle-breaks.html`, `js/cycle-breaks-page.js`; checker 3,000 scrambles, 9,136 breaks, count rule on 5,606
  memos (buffer piece turned in place: 394, rule not claimed there). Example scramble seeded from the checker.
- Hard pairs: Pair drill letter filter + "Without helper V" (`PAIR_RULE_NO_V`, generator `log/2026-11-18-pair-rule.mjs`, 3,000 whole
  solves without V ALL OK). Hard-letter pool 160 pairs. Pair drill checker covers the 46 no-V rows too (424 rows).
- 4x4 blind: `4x4/blind.html`, `log/2026-12-24-4bld-parity.mjs`, `docs/4bld-research-brief.md`.
- Browser at 390 px: cycle breaks, pair drill (hard + no V, decide), pair lookup SV, 4x4 blind, which group, home: no errors.
