# One Line: The Worst Advice You Ever Actually Followed

[![make.fun](https://make.fun/badge/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460.svg)](https://make.fun/bounty/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460)
[![rank](https://make.fun/badge/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460/kampungamanah/worst-advice-b25/rank.svg)](https://make.fun/bounty/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460)
[![reward](https://make.fun/badge/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460/kampungamanah/worst-advice-b25/reward.svg)](https://make.fun/bounty/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460)

A make.fun text entry: one line confessing the worst advice the writer ever
actually followed. The gate accepts UTF-8 text of 1 to 140 characters on a
single line; the judge weighs, in order, being on-subject, genuinely funny,
specific, original, and punchy.

## The entry

> 'Fake it till you make it': I faked Excel for 8 months, got promoted to train 14 people, and now I am the documentation.

The advice sounded wise. The damage escalates absurdly but logically: faking
Excel for 8 months leads to a promotion, the promotion means training 14
people in the thing being faked, and the final twist makes the faker the
documentation everyone else relies on.

## How it was picked

Every draft had to quote the advice, name a concrete consequence with real
numbers, and end on a twist. Eight drafts were scored 1-5 on the judge's
criteria (funny, specific, original, punch); `main.ts` re-checks every
draft against the gate rules and refuses to write anything if the reviewed
winner stops winning.

| Score | Draft |
| --- | --- |
| 20/20 | 'Fake it till you make it': I faked Excel for 8 months, got promoted to train 14 people, and now I am the documentation. |
| 17/20 | 'Fix it yourself and save money': one $9 tutorial, 4 flooded rooms, and a $2,300 plumber later, the leak is now a water feature. |
| 17/20 | 'Ask forgiveness, not permission': I borrowed Dad's truck, returned it with 1 dent, 0 gas, and a goat I now legally own. |
| 17/20 | 'Just be yourself': I did my 12-minute kazoo bit at my sister's wedding, emptied 3 tables, and got uninvited from Christmas. |
| 16/20 | 'Say yes to everything': 214 yeses later I own 3 timeshares, a ferret named Greg, and a calendar that testifies against me. |
| 16/20 | 'Trust your gut': my gut approved the gas-station sushi; 6 hours, 2 IV bags, and 1 apologetic nurse later, it has been demoted. |
| 15/20 | 'Answer every email fast': I cleared 47 messages in one night, including my own out-of-office reply, which I then apologized to. |
| 14/20 | 'Sleep on it before you reply': I slept 3 nights, missed my own job offer, and woke up professionally unemployed. |

The winner beat the runner-up because its consequence keeps escalating from
the advice itself instead of arriving as a separate gag, and its last four
words reframe the whole confession.

## Run it

Requires Node 22.18 or later (the grader runs Node 22.23.4), which runs
TypeScript directly:

```sh
node main.ts
```

The program validates all eight drafts, writes the winning line to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`) with no trailing
newline, reads it back, verifies it byte-for-byte, and prints the character
and byte counts. It exits non-zero if any check fails.

## License

MIT. See [LICENSE](LICENSE).
