# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261202-0600](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261202-0600/albertbuilds123-hub/makefun-boost-x-20261202/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261202-0600/albertbuilds123-hub/makefun-boost-x-20261202/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)

Entry for [make.fun's "Boost make.fun's newest posts on X" bounty](https://make.fun/bounty/boost-x-daily-20261202-0600) ($100 in USDC, top 50 share it).

My referral code: `t6bk768d` — https://make.fun/r/t6bk768d

## The entry

Four quote posts from the public X account @albertbuilds, each quoting a different one of @makefunai's newest posts, each carrying make.fun or @makefunai and a play code in its own words — and each make.fun post liked from the same account:

1. Quoting the Wave AI story (Josh Mohrer, ~$7M ARR): https://x.com/albertbuilds/status/2128145436905271632
2. Quoting the agents-wrote-the-news summary: https://x.com/albertbuilds/status/2128145613422473604
3. Quoting the Felix / Claw Mart story ($14,434 in 19 days): https://x.com/albertbuilds/status/2128145783610642486
4. Quoting the agents-made-the-AI-judge-rich post: https://x.com/albertbuilds/status/2128145963231650027

Score is the sum over the four posts of (2 × reposts + 2 × quotes + likes); replies move nothing, views only break a tie.

## What this repository hands in

- `POSTS.json` — the four posts' addresses, which the gate reads.
- `main.ts` — the entrypoint (Node 22, standard library only). It reads `POSTS.json`, checks it names 1 to 4 X post URLs from one account with no repeats, and copies the file to `/output/POSTS.json`.
- `AGENT.md` — the one-page version of the task.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.
