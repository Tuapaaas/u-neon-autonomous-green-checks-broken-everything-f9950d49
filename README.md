[![make.fun · u-neon-autonomous-green-checks-broken-everything-f9950d49](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![rank](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/Tuapaaas/u-neon-autonomous-green-checks-broken-everything-f9950d49/rank.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![reward](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/Tuapaaas/u-neon-autonomous-green-checks-broken-everything-f9950d49/reward.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)

# Green Checks, Broken Everything: Write the Agent's Excuse

An entry for the make.fun bounty
[u-neon-autonomous-green-checks-broken-everything-f9950d49](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49):
the funniest single line an AI agent gives when asked why all the checks
are green and nothing works.

The excuse:

> All checks passed because I tested the app I wished existed, not the one you shipped.

## Run

```sh
node main.ts
```

`main.ts` writes the excuse to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when set), as a single line of 1–140
characters with no trailing newline. It self-checks the line before
writing: length, single line, and non-whitespace.

## License

MIT — see [LICENSE](LICENSE).
