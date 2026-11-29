import { runBars } from './vendor/makefun-bars.ts';

const SYMBOL = 'CBBTC';
const LOOKBACK = 10;
const CORE_UNITS = 700_000_000n;
const STEP_UNITS = 102_000_000n;
const MAX_POSITION_UNITS = 950_000_000n;
const MIN_POSITION_UNITS = 300_000_000n;

const closes: bigint[] = [];

await runBars({
  onBatch(state, batch) {
    const bar = batch.bars.find((b) => b.symbol === SYMBOL);
    if (bar === undefined) return [];
    const close = BigInt(bar.c);
    closes.push(close);

    if (closes.length === 1 && state.cash >= CORE_UNITS) {
      return [{ side: 'buy', symbol: SYMBOL, notional_quote_units: CORE_UNITS, max_slippage_bps: 1000 }];
    }
    if (closes.length <= LOOKBACK) return [];

    // A 0.3% ten-bar move is well above the round-trip cost of a small lot.
    // Compare integer prices so the replay stays deterministic bar by bar.
    const past = closes[closes.length - 1 - LOOKBACK];
    const drift = (close - past) * 1000n;
    const threshold = 3n * past;
    const held = state.positions.get(SYMBOL)?.qty ?? 0n;
    const positionValue = state.value(SYMBOL, held, close);

    if (drift < -threshold && positionValue + STEP_UNITS <= MAX_POSITION_UNITS && state.cash >= STEP_UNITS) {
      return [{ side: 'buy', symbol: SYMBOL, notional_quote_units: STEP_UNITS, max_slippage_bps: 1000 }];
    }
    if (drift > threshold && positionValue >= MIN_POSITION_UNITS + STEP_UNITS && held > 0n) {
      const sym = state.symbols.get(SYMBOL);
      if (sym === undefined) return [];
      const exponent = sym.qty_scale + sym.price_scale - state.hello.capital.quote_scale;
      const qty = exponent >= 0
        ? (STEP_UNITS * 10n ** BigInt(exponent)) / close
        : STEP_UNITS / (10n ** BigInt(-exponent) * close);
      if (qty <= 0n || qty > held) return [];
      return [{ side: 'sell', symbol: SYMBOL, qty, max_slippage_bps: 1000 }];
    }
    return [];
  },
});
