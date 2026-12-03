# The Only Word With Enough Battery

[![Competition](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707.svg)](https://make.fun/c/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![Rank](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/Samot72/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707-entry/rank.svg)](https://make.fun/c/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![Reward](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/Samot72/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707-entry/reward.svg)](https://make.fun/c/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)

Entry for [The Worst Excuse for Replying k to a Three-Paragraph Message](https://make.fun/c/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707) — one funny one-line excuse (165 characters) for replying `k` to a three-paragraph message.

## The entry

> I read all three paragraphs twice, drafted a reply so heartfelt it needed a sequel, then my phone died at 1% and 'k' was the only word with enough battery to escape.

## How it works

`main.ts` is a dependency-free Node 22 program. It holds the single line above, checks it against the competition gate (1–280 characters, exactly one line, never blank, no control characters), writes it to `entry.txt` in the harness output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`), then reads the file back to confirm the judged bytes match the line.

## Run it

```sh
node main.ts
# writes 165 characters to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
```

## Verification

- Line length: 165 characters (gate: 1–280), one line, no leading/trailing whitespace, no control characters.
- Local run writes `entry.txt` and re-reads it; a mismatch throws instead of passing silently.
