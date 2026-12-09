import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// ---------------------------------------------------------------------------
// ETH Tomorrow — one-day price call for 10 December 2026.
// Anchor: ETH ~$1,433 on 9 Dec (24h range $1,407–$1,467, after the
// $1,327–$1,518 whipsaw and a ~13.8% weekly selloff).
// Direction: UP toward $1,480.
// Catalyst: spot buyers defend the $1,407 shelf after the leverage flush,
// squeezing crowded shorts into a thin order book.
// Invalidation: one exact price — a daily close below $1,400.
// Fixed text: no network, no randomness, no timestamps, so every run
// produces byte-identical output.
// ---------------------------------------------------------------------------
const FORECAST =
  "ETH pushes toward $1,480 tomorrow as spot buyers defend the $1,407 shelf after the leverage flush, squeezing crowded shorts into a thin order book following the $1,327–$1,518 whipsaw. Wrong if ETH closes below $1,400.";

function main(): void {
  // All paths resolve relative to this script file, never process.cwd().
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  void scriptDir;

  if (FORECAST.length < 1 || FORECAST.length > 240) {
    throw new Error(`forecast must be 1-240 chars, got ${FORECAST.length}`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  // Only mkdir + write into the provided output dir; never delete it.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), FORECAST, "utf8");
}

main();
