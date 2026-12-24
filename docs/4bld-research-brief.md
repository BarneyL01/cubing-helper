# 4x4 blind: research brief for a web-enabled agent

Written 2026-12-24. Hand this whole file to an agent that can read web pages. The build environment cannot reach
speedsolving.com and some tutorial sites, so this research has to happen elsewhere. The answers come back to this repo
as `docs/4bld-research.md` (format at the end). Every algorithm will be re-checked in our own 4x4 simulator before it
goes on the site, so copy algorithms exactly as the source writes them and say which notation the source uses.

## Who it is for
- One person, phone reader. Already solves 3x3 blind: **M2 edges** (buffer DF) and **Orozco corners** (buffer UFR, memo
  from sticker C, helper UBR = B, plus other helpers), **Speffz letters**, letter-pair words.
- Dislikes M as a main move (M′, M2 fine), L as a main move, B (setups at most). Prefers short repeated patterns.
- Wants a beginner-to-intermediate 4x4 blind method that reuses what they know.

## Already known here (do not research)
- Piece counts: 8 corners, 24 wings, 24 x-centres (4 of each colour, interchangeable).
- Wings cannot be flipped in place. Corner parity and wing parity are independent (2R changes wing parity only; R changes
  corner parity only). X-centre permutation parity always equals corner parity.
- Every Orozco corner algorithm (and all 378 of our corner commutators) works unchanged on a 4x4: wings and centres are
  untouched. The 3x3 Ra-perm parity fix moves wings on a 4x4, so 4x4 parity needs its own handling.

## Questions (answer each with source URLs)

1. **Method choices.** What do current tutorials teach beginners for 4BLD (2023-2026)? Typical: U2 method for centres,
   r2 method for wings, Old Pochmann or Orozco / 3-style for corners. Which is most common, and what is the usual path to
   commutators (3-style wings and centres)?
2. **Lettering.** How is Speffz applied to wings and x-centres? For each of the 24 wing stickers and 24 x-centre stickers,
   which letter goes where (give a table: face, position on the face, letter). Note any common variants (e.g. which wing
   of a pair is A).
3. **r2 method (wings).** Buffer position, target position (the "helper"), the setup move for every one of the 24 letters
   (a table), the special cases (like M2's C/W/I/S letters that change on the 2nd letter of a pair), the buffer's own
   letters, and how wing parity is fixed. Does r2 disturb x-centres, and how is that dealt with?
4. **U2 method (centres).** Buffer, target, setup for every letter (table), special cases, and why same-colour centres
   make memo easier (rules people use to pick among interchangeable centres; how they handle "solved" centres).
5. **Parity.** What do you do when wings are odd, corners are odd, or both? Give the algorithms. Which order: wing parity
   before or after corners? Which buffer swaps does each fix?
6. **Order of a solve.** Memo order and execution order (centres, wings, corners or another), and why (e.g. r2 / U2
   messing up the other piece types).
7. **Memo.** How people memo three piece types (letter pairs, images, audio for corners?). Typical letter counts per
   type for a random scramble.
8. **Commutators (next step).** The standard idea for 3-style wings and x-centres (buffer choices, a few example
   commutators written in full, with source). Keep this short: 5-10 examples per type, with the source.
9. **Notation.** For every source, say how it writes inner slices and wide moves (r vs Rw vs 2R). This site writes
   Rw for two layers and 2R for the inner slice only; never r.

## Sources to try (any order)
- Speedsolving wiki: 4BLD, r2 method, U2 method, Speffz, Big cube blindfolded pages.
- Tutorials with text or transcripts: J Perm, Noah's CP Blog (noahaschmidt), Daniel Sheppard, Graham Siggins (4BLD),
  bestsiteever.net, blddb.net, CubeSkills, any reputable tutorial PDFs.
- YouTube transcripts are fine if the text can be read; give the video title, channel and timestamp.

## What to return: `docs/4bld-research.md`
- One section per question above, in the same order.
- Tables for letters and setups (one row per letter).
- Every algorithm in a code span, exactly as written in the source, with the source's notation named, plus your
  conversion to Rw / 2R notation beside it.
- A source line (URL, title, date read) under every table and claim. Mark anything you could not confirm from two
  sources as "one source".
- A short "Conflicts" list where sources disagree.
- Do not add the reader's personal details or names to any request or file.
