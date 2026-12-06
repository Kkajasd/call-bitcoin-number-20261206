import { mkdirSync, writeFileSync } from "node:fs";

// One Bitcoin price call for 00:00 UTC on 8 December 2026.
// Anchored on the live price at build time (CoinGecko, 2026-12-06 ~00:54 UTC):
// BTC $43,091, after a crash to a $40,833 intraday low on 5 Dec 2026.
// Driver: the US spot-ETF outflow streak ($5.24B over the 13 sessions to 4 Dec)
// plus the $3.91B 24h liquidation cascade. The call is a fixed, deterministic
// string: the sandbox has no network, so nothing is fetched at run time.
const ENTRY =
  "Bitcoin: $39,800 at 00:00 UTC on 8 December 2026. " +
  "Monday's US spot ETF flow print extends the 13-session, $5.24 billion outflow streak, " +
  "pushing price through the $40,833 Saturday low as the $3.91 billion liquidation cascade " +
  "keeps flushing leveraged longs.\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
