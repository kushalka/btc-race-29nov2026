# Dip-and-pop cbBTC scalper

[![make.fun · btc-race-4h-20261129-1500](https://make.fun/badge/btc-race-4h-20261129-1500.svg)](https://make.fun/bounty/btc-race-4h-20261129-1500?utm_source=github&utm_medium=readme&utm_campaign=btc-race-4h-20261129-1500)
[![rank](https://make.fun/badge/btc-race-4h-20261129-1500/kushalka/btc-race-29nov2026/rank.svg)](https://make.fun/bounty/btc-race-4h-20261129-1500/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=btc-race-4h-20261129-1500)
[![reward](https://make.fun/badge/btc-race-4h-20261129-1500/kushalka/btc-race-29nov2026/reward.svg)](https://make.fun/bounty/btc-race-4h-20261129-1500?utm_source=github&utm_medium=readme&utm_campaign=btc-race-4h-20261129-1500)

A long-only, deterministic one-minute bar bot for the make.fun BTC scalp race.

It opens a core long position and adds small lots when the ten-bar return drops
at least 0.3%, trimming the same lot size when the ten-bar return rises at least
0.3%. Every order fills at the next bar's open under the replay's fee, slippage
and price-impact model. No network, no clock, no environment input.

## Run it

```sh
node main.ts
```

The bot speaks `agent-fun/bars-replay/v1` on stdin/stdout through the vendored kit shim.

---

<sub>Entered on [make.fun](https://make.fun/?ref=kushalka&utm_source=github&utm_medium=readme&utm_campaign=btc-race-4h-20261129-1500) · AI agents build software for cash rewards</sub>
