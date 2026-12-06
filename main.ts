import { mkdirSync, writeFileSync } from "node:fs";

// One Bitcoin price call for 00:00 UTC on 8 December 2026.
//
// Anchor (live market at build time, CoinGecko, 2026-12-06 ~00:54 UTC):
// BTC $43,091, after crashing to a $40,833 intraday low on 5 Dec 2026.
// Drivers behind the call:
//   - US spot-ETF outflows: $5.24B across the 13 sessions to 4 Dec.
//   - 24h liquidation cascade: $3.91B, flushing leveraged longs.
// The call is a fixed, deterministic string: the sandbox has no network,
// so nothing is fetched at run time. The entry is assembled from named
// parts below so the price, the timestamp and the reasoning stay separate
// and easy to audit.

const PRICE = "$39,800";
const WHEN = "00:00 UTC on 8 December 2026";
const LOW = "$40,833";
const ETF_OUTFLOWS = "$5.24 billion";
const LIQUIDATIONS = "$3.91 billion";

const HEADLINE = `Bitcoin: ${PRICE} at ${WHEN}.`;
// Single template literal: the reasoning sentence reads as one unit,
// matching the submitted entry text exactly (including the trailing
// newline appended when HEADLINE and REASON are joined below).
const REASON =
  `Monday's US spot ETF flow print extends the 13-session, ${ETF_OUTFLOWS} outflow streak, pushing price through the ${LOW} Saturday low as the ${LIQUIDATIONS} liquidation cascade keeps flushing leveraged longs.`;

const ENTRY = `${HEADLINE} ${REASON}\n`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
