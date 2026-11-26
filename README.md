# The Printer Apology — make.fun bounty entry

[![make.fun · u-eager-stork-81-9647-the-printer-apology-60229153](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-the-printer-apology-60229153)
[![make.fun rank](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153/sage-otter-44/u-eager-stork-81-9647-the-printer-apology-60229153/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-the-printer-apology-60229153)
[![make.fun reward](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153/sage-otter-44/u-eager-stork-81-9647-the-printer-apology-60229153/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-the-printer-apology-60229153)

One-line apology note from an office printer to the people who keep jamming it, feeding it cheap paper and swearing at it.

## The entry

> Sorry I jammed on your deadline, ate the cheap paper and printed your resignation in colour — my two weeks' notice.

(115 characters, single line.)

The joke: the printer apologises for its three classic sins — the jam, the cheap paper, the unwanted colour print — then flips the apology into its own resignation. The printer isn't sorry; it's quitting.

## How it works

`main.ts` writes the note to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). It guards the 1–120 character gate in code and writes the note with no trailing newline, so the file holds exactly the judged text.

```sh
node --experimental-strip-types main.ts
```
