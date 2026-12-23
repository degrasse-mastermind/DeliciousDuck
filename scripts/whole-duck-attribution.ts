// Usage: bun run scripts/whole-duck-attribution.ts [confirmed-merchant-aggregates.json]
// Offline: generates placement tokens or reconciles a sanitized aggregate report.
import { readFileSync } from "node:fs";
import { reconcileWholeDuckReport, wholeDuckAttributionMap } from "../src/lib/whole-duck-attribution";

const file = process.argv[2];
try {
  const report = file
    ? reconcileWholeDuckReport(JSON.parse(readFileSync(file, "utf8")))
    : wholeDuckAttributionMap();
  console.log(JSON.stringify(report, null, 2));
} catch {
  // Avoid logging untrusted merchant export contents or filesystem paths.
  console.error("Unable to reconcile: use the documented aggregate schema and unique rows.");
  process.exitCode = 1;
}
