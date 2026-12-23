import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  allConversionPlacementIds,
  buildConversionPathClickEvent,
  conversionPathsForSource,
  INLINE_CONVERSION_PATHS,
} from "@/data/conversion-paths";
import { commercialLinkById } from "@/data/commercial-links";
import { withAffiliateTracking } from "@/lib/affiliate-tracking";
import { MODULE_PLACEMENTS } from "@/lib/impression-events";
import { reconcileWholeDuckReport, wholeDuckAttributionMap } from "@/lib/whole-duck-attribution";

const timing = "/learn/whole-duck-cooking-time";
const planner = "/tools/duck-cooking-time-planner";
const serving = "/tools/whole-duck-serving-calculator";
const buyingGuides = [
  "/buy/where-to-buy-duck-online",
  "/gear/best-roasting-pan-for-duck",
  "/gear/best-thermometer-for-duck",
];

describe("whole-duck conversion paths", () => {
  it.each([timing, planner])("offers exactly three optional buying guides on %s", (path) => {
    expect(conversionPathsForSource(path).map((p) => p.destination)).toEqual(buyingGuides);
  });

  it("keeps historical placement IDs and the individual-bird serving handoff", () => {
    expect(conversionPathsForSource(timing).map((p) => p.placement))
      .toContain("whole_duck_timing_to_thermometer_guide");
    const fromServing = conversionPathsForSource(serving);
    expect(fromServing.map((p) => p.placement)).toContain("serving_calculator_to_sourcing_guide");
    expect(fromServing.find((p) => p.destination === planner)?.reason).toContain("Do not enter the combined weight");
  });

  it("only emits the existing path-only event for each registered prose/decision click", () => {
    for (const [placement, path] of Object.entries(INLINE_CONVERSION_PATHS)) {
      expect(allConversionPlacementIds()).toContain(placement);
      expect(path.destination).toMatch(/^\/[a-z0-9/-]+$/);
      const event = buildConversionPathClickEvent({
        ...path, placement, sourcePath: path.sourcePath + "?private=value#fragment",
      });
      expect(event.name).toBe("internal_conversion_click");
      expect(event.params.source_path).toBe(path.sourcePath);
      expect(event.params.destination_path).toBe(path.destination);
      expect(JSON.stringify(event)).not.toMatch(/private=value|#fragment|https?:/);
      const source = readFileSync("src/routes/" + path.sourcePath.slice(1).replaceAll("/", ".") + ".tsx", "utf8");
      expect(source).toContain(placement);
    }
  });

  it("places the timing checklist after the table and the safety check, before the next topic", () => {
    const code = readFileSync("src/routes/learn.whole-duck-cooking-time.tsx", "utf8");
    expect(code.indexOf("<DataTable")).toBeLessThan(code.indexOf("All three must reach at least"));
    expect(code.indexOf("All three must reach at least")).toBeLessThan(code.indexOf("wholeDuckTimingReadiness"));
    expect(code.indexOf("wholeDuckTimingReadiness")).toBeLessThan(code.indexOf('id="calibration"'));
    expect(code.match(/sourcePath="\/learn\/whole-duck-cooking-time"/g)).toHaveLength(1);
  });

  it("uses six distinct existing-visibility module IDs without duplicate registrations", () => {
    const ids = [
      MODULE_PLACEMENTS.wholeDuckTimingReadiness,
      MODULE_PLACEMENTS.wholeDuckPlannerReadiness,
      MODULE_PLACEMENTS.wholeDuckServingNextStep,
      MODULE_PLACEMENTS.wholeRoastBuying,
      MODULE_PLACEMENTS.wholeRoastDecision,
      MODULE_PLACEMENTS.wholeRoastProbe,
    ];
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(allConversionPlacementIds()).size).toBe(allConversionPlacementIds().length);
  });
});

describe("offline revenue reconciliation", () => {
  const map = wholeDuckAttributionMap();
  const probe = map.find((p) => p.placement === "reader_roast_leave_in_probe")!;
  const sample = {
    merchantId: "amazon", network: "amazon", token: probe.token, currency: "USD",
    confirmedOrders: 1, netCommissionMinor: 250,
  };

  it("uses the real outbound placement tokens and leaves affiliate tags intact", () => {
    for (const row of map) {
      for (const id of row.linkIds) {
        const link = commercialLinkById(id)!;
        const tracked = new URL(withAffiliateTracking(link.url, { sourcePath: row.sourcePath, placement: row.placement }));
        if (row.network === "amazon") {
          expect(tracked.searchParams.getAll("tag")).toEqual(["deliciousduck-20"]);
          expect(tracked.searchParams.get("ascsubtag")).toBe(row.token);
        } else if (row.network === "impact") {
          expect(tracked.searchParams.get("subId1")).toBe(row.token);
          expect(tracked.searchParams.get("sharedid")).toBe(row.token);
        }
      }
    }
    expect(map.some((p) => p.placement === "roasting_pan_early_option")).toBe(true);
    expect(map.some((p) => p.merchantId === "culver-duck")).toBe(false);
    expect(map.find((p) => p.placement === "roasting_setup_options")?.linkIds).toHaveLength(2);
  });

  it("matches exact attributable aggregates, with no upstream revenue claim", () => {
    expect(reconcileWholeDuckReport([sample], map)).toEqual([{ ...sample, status: "matched", outbound: probe }]);
    expect(reconcileWholeDuckReport([], map)).toEqual([]);
  });

  it("preserves missing/unknown/wrong-merchant tokens as unattributed, including adjustments", () => {
    const missing = { ...sample, token: null, netCommissionMinor: -250 };
    const unknown = { ...sample, token: "unknown" };
    const wrong = { ...sample, merchantId: "other" };
    expect(reconcileWholeDuckReport([missing, unknown, wrong], map))
      .toEqual([missing, unknown, wrong].map((row) => ({ ...row, status: "unattributed" })));
  });

  it("rejects duplicate aggregates and raw customer fields; never guesses a collision", () => {
    expect(() => reconcileWholeDuckReport([sample, sample], map)).toThrow();
    expect(() => reconcileWholeDuckReport([{ ...sample, email: "user@example.test" }], map)).toThrow();
    expect(reconcileWholeDuckReport([sample], [...map, { ...probe, sourcePath: "/different-page" }]))
      .toEqual([{ ...sample, status: "ambiguous" }]);
  });
});
