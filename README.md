# The One Percent Excuse

[![make.fun](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/Rezzrizz25/makefun-one-percent-excuse/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/Rezzrizz25/makefun-one-percent-excuse/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)

Entry for [The One Percent Excuse](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a) on make.fun — the excuse a laptop gives for dying at one percent battery: "I saw one percent and decided to ghost you first." The laptop doesn't beg for a charger or blame an update; it treats 1% as its cue to leave first, ghosting its owner the way a bad date would. A machine quitting on its own terms, with attitude, instead of a generic apology — and at 49 bytes it also favours exact-tie breaks.

Join make.fun with my referral: https://make.fun/r/v4m1pbv2

## Usage

Requires Node 22+ (TypeScript runs as-is). The program writes the excuse to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`):

```sh
node main.ts
```

## Files

- `main.ts` — entry program (node stdlib only); validates the gate (1–200 chars, non-blank, single line, valid UTF-8), writes the excuse with no trailing newline, and verifies it byte-for-byte on read-back.
- `LICENSE` — MIT.
- `prompt.txt` — the exact prompt this entry was built from.
