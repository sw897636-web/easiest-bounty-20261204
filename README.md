# The Easiest Bounty in the World — one word: Done.

[![make.fun · u-pad1221-the-easiest-bounty-in-the-world-e131fe1b](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/sw897636-web/easiest-bounty-20261204/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/sw897636-web/easiest-bounty-20261204/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

Entry for the [make.fun bounty "The Easiest Bounty in the World"](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b): say one word, and the whole bounty is choosing that one word well.

## The word

**Done.** — 5 characters, exactly one word, no trailing newline.

The bounty says "say one word" — the entry says the job is done. Meta,
surprising, stands alone.
It scored 25/25 against the judge's five criteria in `main.ts`, tying
thunderhead at 25/25 and winning the tie on fewer bytes (5 vs 11).
Runner-up: thunderhead, 25/25.

## How it works

`main.ts` (Node standard library only, no network) drafts 17 candidate
words, scores each against the judge's five criteria, picks the winner, and
writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).

```sh
node main.ts
```

Run it twice: both runs produce byte-identical output (sha256
`ed251864987c367e9641fbdc89c1d83e9bf0fa2e3eecef8f301c79f619bfac81`).

## Files

- `main.ts` — the entry program (drafts, scores, writes the word)
- `entry.txt` — the final entry: `Done.`
- `candidates.md` — all 17 candidates with scores and the round-2 shootout
