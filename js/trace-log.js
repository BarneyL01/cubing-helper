// Error log for the Trace check page: one entry per check, per real-solve mistake and per drill answer.
// Kept on this device only (localStorage), with JSON export and import. No DOM; checked by log/trace-checker.mjs.
// Entry: { at (ISO date), source: 'check' | 'real' | 'drill', type (a mistake code or 'none'; real-solve recall /
// execution subtypes too), list, step, scramble, stage (real), note (real), right (drill), answered (drill),
// attempt (check: its number on that scramble, since 2026-12-11), ms / tries (timed checks) }.
export const LOG_KEY = 'cubing-helper:trace-log';
export const SOURCES = ['check', 'real', 'drill'];
export const STAGES = { memo: 'Memo (wrong target)', recall: 'Recall (memo right, wrong pair retrieved)', execution: 'Execution (wrong setup or algorithm)' };
export const REAL_SUBTYPES = { 'confused-pair': 'Confused pair', 'wrong-setup': 'Wrong setup', 'wrong-algorithm': 'Wrong algorithm', 'forgot-undo': 'Forgot undo' };
export const DEFAULT_MASTERY = { right: 9, of: 10 };
const MAX_ENTRIES = 2000;

export const emptyLog = () => ({ version: 1, mastery: { ...DEFAULT_MASTERY }, entries: [] });

export function addEntry(log, e) {
  const entry = { at: e.at || new Date().toISOString(), source: e.source, type: e.type || 'none' };
  for (const k of ['list', 'step', 'scramble', 'stage', 'note', 'right', 'answered', 'ms', 'tries', 'attempt']) if (e[k] !== undefined && e[k] !== null && e[k] !== '') entry[k] = e[k];
  return { ...log, entries: [...log.entries, entry].slice(-MAX_ENTRIES) };
}

// the check number this would be on a scramble: checks already logged for it + 1
export const attemptOn = (log, scramble) => log.entries.filter((e) => e.source === 'check' && e.scramble === scramble).length + 1;

// per scramble (2026-12-11, owner): checks until the first correct one. Checks are grouped by scramble in the order each scramble
// was first checked; the last `n` scrambles count. firstTry = right on the first check, later = right on check 2 or more,
// notYet = no correct check (yet). dist = scrambles by checks needed (1, 2, 3, 4+).
export function scrambleStats(log, n = 20) {
  const groups = new Map();
  for (const e of log.entries) if (e.source === 'check' && e.scramble) { if (!groups.has(e.scramble)) groups.set(e.scramble, []); groups.get(e.scramble).push(e); }
  const list = [...groups.values()].slice(-n).map((g) => { const i = g.findIndex((e) => e.type === 'none'); return i < 0 ? null : i + 1; });
  const right = list.filter((x) => x !== null);
  return { scrambles: list.length, firstTry: right.filter((x) => x === 1).length, later: right.filter((x) => x > 1).length, notYet: list.length - right.length,
    mean: right.length ? right.reduce((a, b) => a + b, 0) / right.length : null,
    dist: { 1: right.filter((x) => x === 1).length, 2: right.filter((x) => x === 2).length, 3: right.filter((x) => x === 3).length, '4+': right.filter((x) => x >= 4).length } };
}

// counts by type in the last 30 entries of real traces (checks + real solves), accuracy over the last N checks,
// mastery against the target, drills on their own
export function stats(log) {
  const real = log.entries.filter((e) => e.source === 'check' || e.source === 'real').slice(-30);
  const counts = {};
  for (const e of real) if (e.type !== 'none') counts[e.type] = (counts[e.type] || 0) + 1;
  const byType = Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const m = log.mastery || DEFAULT_MASTERY;
  const checks = log.entries.filter((e) => e.source === 'check');
  const last10 = checks.slice(-10);
  const lastM = checks.slice(-m.of);
  const rightM = lastM.filter((e) => e.type === 'none').length;
  const drills = log.entries.filter((e) => e.source === 'drill').slice(-30);
  // timed traces (2026-12-10): the check that stopped the timer carries ms and tries (checks it took)
  const timed = checks.filter((e) => e.type === 'none' && Number.isFinite(e.ms));
  const last = timed.slice(-10), ms = last.map((e) => e.ms).sort((a, b) => a - b);
  const median = ms.length ? (ms.length % 2 ? ms[(ms.length - 1) / 2] : (ms[ms.length / 2 - 1] + ms[ms.length / 2]) / 2) : null;
  return {
    recent: real.length, byType, top: byType.length ? byType[0][0] : null,
    accuracy: { right: last10.filter((e) => e.type === 'none').length, of: last10.length },
    mastery: { ...m, rightNow: rightM, have: lastM.length, met: lastM.length >= m.of && rightM >= m.right },
    drill: { right: drills.filter((e) => e.right).length, of: drills.length },
    perScramble: scrambleStats(log),
    timed: { count: timed.length, recent: last.slice().reverse(), best: timed.length ? Math.min(...timed.map((e) => e.ms)) : null, median, firstTry: last.filter((e) => e.tries === 1).length },
  };
}

export const exportLog = (log) => JSON.stringify(log, null, 1);

const validEntry = (e) => e && typeof e === 'object' && SOURCES.includes(e.source) && typeof e.type === 'string' && typeof e.at === 'string';
// { ok, log } or { ok: false, error }: nothing is changed on an error
export function importLog(text) {
  let d;
  try { d = JSON.parse(text); } catch { return { ok: false, error: 'This file is not JSON.' }; }
  if (!d || typeof d !== 'object' || !Array.isArray(d.entries)) return { ok: false, error: 'This file has no list of entries.' };
  const bad = d.entries.findIndex((e) => !validEntry(e));
  if (bad >= 0) return { ok: false, error: `Entry ${bad + 1} is not a log entry.` };
  const m = d.mastery;
  const mastery = m && Number.isInteger(m.right) && Number.isInteger(m.of) && m.of >= 1 && m.right >= 1 && m.right <= m.of ? { right: m.right, of: m.of } : { ...DEFAULT_MASTERY };
  return { ok: true, log: { version: 1, mastery, entries: d.entries.slice(-MAX_ENTRIES) } };
}

export function loadLog(storage) {
  try { const r = importLog(storage.getItem(LOG_KEY) || ''); return r.ok ? r.log : emptyLog(); } catch { return emptyLog(); }
}
export function saveLog(storage, log) {
  try { storage.setItem(LOG_KEY, JSON.stringify(log)); return true; } catch { return false; }
}
