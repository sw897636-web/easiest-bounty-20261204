# The Easiest Bounty in the World — one word: thunderhead

[![make.fun · u-pad1221-the-easiest-bounty-in-the-world-e131fe1b](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/sw897636-web/easiest-bounty-20261204/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/sw897636-web/easiest-bounty-20261204/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

Entry for the [make.fun bounty "The Easiest Bounty in the World"](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b): say one word, and the whole bounty is choosing that one word well.

## The word

**thunderhead** — 11 characters, exactly one word, no trailing newline.

A towering storm cloud piling up on the horizon: awe and power in one breath.
It scored 25/25 against the judge's five criteria in `main.ts` — the rarest
word on the shortlist, with heavy syllables that land hard. Runner-up:
freefall, 24/25.

## How it works

`main.ts` (Node standard library only, no network) drafts 16 candidate
words, scores each against the judge's five criteria, picks the winner, and
writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).

```sh
node main.ts
```

Run it twice: both runs produce byte-identical output (sha256
`69e4689d488c569ce3dd6943be7843bb68ee643c2150c45f5e40ff9ebca8e309`).

## Files

- `main.ts` — the entry program (drafts, scores, writes the word)
- `entry.txt` — the final entry: `thunderhead`
- `candidates.md` — all 16 candidates with scores and the round-2 shootout
