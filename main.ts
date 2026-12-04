// Bitcoin price forecast for the close of 6 December 2026.
// make.fun competition: u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe
// The program writes one short forecast text to /output/entry.txt.
// The text must be 1-280 UTF-8 characters, non-blank, per the competition gate.

import { mkdirSync, writeFileSync } from "node:fs";

// --- The call -------------------------------------------------------------
// Target close for 6 Dec 2026, in US dollars.
const TARGET_PRICE_USD = 54800;

// --- The market facts behind the call (as of the morning of 4 Dec 2026) ---
// Thursday 3 Dec: Bitcoin flushed from ~$59,400 to an intraday low near
// $50,730 on US quantum-encryption warnings, its worst day since the 2022
// bankruptcies, with about $2.7B of long positions liquidated in 12 hours.
const FLUSH_LOW_USD = 50730;
const FLUSH_HIGH_USD = 59400;
const LIQUIDATED_LONGS_BILLIONS = 2.7;

// By the morning of 4 Dec the price had bounced back to ~$53,000 and, more
// importantly, reclaimed its realised price (~$52,860, the average cost of
// all coins in circulation) after briefly dipping under it for the first
// time since March 2023.
const REALISED_PRICE_USD = 52860;

// The first real resistance above sits at $55,000-$55,700, and the next at
// $57,300. A 50% retracement of the $59,400 -> $50,730 drop lands at about
// $55,090, right inside that first resistance band.
const RESISTANCE_LOW_USD = 55000;
const RESISTANCE_HIGH_USD = 55700;
const RETRACEMENT_PCT = 50;

// --- Build the forecast text ---------------------------------------------
// The chain: capitulation flush -> reclaim of realised price -> bounce
// stalls just under the first resistance band, which is also where the
// 50% retracement of the flush sits. $54,800 is just under that band:
// close enough to the retracement to be a real bounce, far enough under
// resistance to respect it. A daily close back below the realised price
// breaks the thesis, so that is the invalidation line.
function buildEntry(): string {
  const retracement =
    FLUSH_LOW_USD + ((FLUSH_HIGH_USD - FLUSH_LOW_USD) * RETRACEMENT_PCT) / 100;

  const parts = [
    `Bitcoin closes 6 Dec 2026 at $${TARGET_PRICE_USD.toLocaleString("en-US")}.`,
    `The quantum-fear flush bottomed at $${FLUSH_LOW_USD.toLocaleString("en-US")}, liquidating $${LIQUIDATED_LONGS_BILLIONS}B of longs, and price reclaimed its $${REALISED_PRICE_USD.toLocaleString("en-US")} realised price;`,
    `the bounce stalls under $${RESISTANCE_LOW_USD.toLocaleString("en-US")}-$${RESISTANCE_HIGH_USD.toLocaleString("en-US")} resistance, near a ${RETRACEMENT_PCT}% retracement of the flush.`,
    `Invalidated below $${REALISED_PRICE_USD.toLocaleString("en-US")}.`,
  ];

  // The 50% retracement level itself (~$55,065) is kept out of the text to
  // stay inside the 280-character gate; it is what pins the target just
  // under the resistance band.
  console.error(`50% retracement of the flush: $${Math.round(retracement).toLocaleString("en-US")}`);

  return parts.join(" ");
}

// --- Gate check + write ----------------------------------------------------
function main(): void {
  const entry = buildEntry();

  if (entry.length < 1 || entry.length > 280) {
    throw new Error(
      `Entry is ${entry.length} characters; the gate requires 1-280.`,
    );
  }
  if (entry.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
  console.log(`Wrote ${entry.length} characters to /output/entry.txt:`);
  console.log(entry);
}

main();
