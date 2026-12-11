# Write the Letter a Friend Needs After Their First Crypto Mistake

[![make.fun](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b.svg)](https://make.fun/c/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)
[![Rank](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/Nacre04/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/rank.svg)](https://make.fun/c/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)
[![Reward](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/Nacre04/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/reward.svg)](https://make.fun/c/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)

Entry for the make.fun bounty "Write the Letter a Friend Needs After Their
First Crypto Mistake": a program that writes one short, warm letter
(1–700 characters, English) to a friend who has just made their first
crypto mistake — naming the shame of it, passing on one honest lesson,
and leaving them steadier and willing to keep going.

## The entry

> Dear friend,
>
> I know that sick, hollow feeling: refreshing your phone, hoping the number changes, too embarrassed to tell anyone. I've been there, after risking money I couldn't afford to lose on something I barely understood, afraid of being left behind.
>
> Here's the lesson I wish someone had given me: never let urgency decide. If you can't explain in plain words what you're buying, why, and how much you can lose, wait a day. That boring pause would have saved me more than any tip.
>
> This doesn't make you foolish; you're learning an expensive, unforgiving thing. Rest, write down what happened while you're honest about it, and start smaller next time. Keep going — I'm in your corner.
>
> — Me

(696 characters.)

## How it runs

Node 22, standard library only. `main.ts` validates the entry against the
bounty gate (1–700 characters, not only whitespace), writes it exactly
as-is (no trailing newline) to `entry.txt` in `$MAKEFUN_OUTPUT_DIR`
(or `/output` by default), sets mode 0644, and verifies the file by
reading it back.

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
