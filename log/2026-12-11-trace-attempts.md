# 2026-12-11 Trace check: attempts per scramble

Owner: track first submission correct vs later submissions, and how many attempts until right.
- Each check entry now carries `attempt` (its number on that scramble; identical re-submissions are still not logged twice).
- After a check: "Right on check N of this scramble" / "Check N on this scramble: not right yet".
- Mistakes view: per scramble over the last 20 scrambles checked: right on the first check, right later, not right yet, mean checks
  until right, and a table by checks needed (1, 2, 3, 4+, not right yet). Works on old log entries too (grouped by scramble).
- `scrambleStats` / `attemptOn` in `js/trace-log.js`; `log/trace-checker.mjs` checks them (ALL OK). Browser at 390 px: no errors.
