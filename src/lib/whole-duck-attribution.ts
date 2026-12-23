/** Offline-only lookup and reconciliation helpers. No network calls or browser data. */
import {
  COMMERCIAL_PLACEMENTS,
  commercialLinkById,
  isAffiliateActive,
  type CommercialPlacement,
} from "@/data/commercial-links";
import { isAmazonUrl, isImpactUrl, trackingToken } from "@/lib/affiliate-tracking";
import { INLINE_CONVERSION_PATHS } from "@/data/conversion-paths";
import { z } from "zod";

const OUTBOUND_PATHS = new Set([
  "/cook/whole-roast-duck",
  "/gear/best-roasting-pan-for-duck",
  "/gear/best-thermometer-for-duck",
  "/buy/where-to-buy-duck-online",
  INLINE_CONVERSION_PATHS.whole_roast_inline_probe_field_note.destination,
  "/recipes/roasted-whole-duck",
]);

// This earlier callout is rendered by CommercialCallout on the pan guide,
// outside the legacy placement registry. Preserve its original token.
const EXISTING_EXTRA_PLACEMENTS: CommercialPlacement[] = [{
  path: "/gear/best-roasting-pan-for-duck",
  placement: "roasting_pan_early_option",
  linkIds: ["amazon-roasting-pan-rack"],
}];

export interface AttributionPlacement {
  sourcePath: string;
  placement: string;
  merchantId: string;
  network: "amazon" | "impact" | "unsupported";
  token: string | null;
  linkIds: string[];
}

/** Group products sharing a merchant placement: network sub-IDs identify the
 * outbound placement, not the individual product purchased or feeder page. */
export function wholeDuckAttributionMap(): AttributionPlacement[] {
  const rows = new Map<string, AttributionPlacement>();
  for (const { path, placement, linkIds } of [...COMMERCIAL_PLACEMENTS, ...EXISTING_EXTRA_PLACEMENTS]) {
    if (!OUTBOUND_PATHS.has(path)) continue;
    for (const id of linkIds) {
      const link = commercialLinkById(id);
      if (!link || !isAffiliateActive(link) || !link.merchantId) continue;
      const url = new URL(link.url);
      const network = isAmazonUrl(url) ? "amazon" : isImpactUrl(url) ? "impact" : "unsupported";
      const token = network === "unsupported" ? null : trackingToken(path, placement);
      const key = JSON.stringify([path, placement, link.merchantId, network]);
      const row: AttributionPlacement = rows.get(key) ?? {
        sourcePath: path, placement, merchantId: link.merchantId, network, token, linkIds: [],
      };
      if (!row.linkIds.includes(id)) row.linkIds.push(id);
      rows.set(key, row);
    }
  }
  return [...rows.values()];
}

// Input is an aggregate from a merchant report, not order/customer details.
// Require one row per merchant/network/token/currency in the chosen window.
// Null means the merchant did not provide an attributable sub-ID.
const confirmedRow = z.object({
  merchantId: z.string().regex(/^[a-z0-9_-]{1,80}$/),
  network: z.enum(["amazon", "impact", "unsupported"]),
  token: z.string().regex(/^[a-z0-9-]{1,80}$/).nullable(),
  currency: z.string().regex(/^[A-Z]{3}$/),
  confirmedOrders: z.number().int().nonnegative().safe(),
  netCommissionMinor: z.number().int().safe(),
}).strict();
const confirmedReport = z.array(confirmedRow);
export type ConfirmedMerchantRow = z.infer<typeof confirmedRow>;

/** Exact matches only. Never allocate unattributed orders or split a token
 * between multiple placements. A collision remains explicitly ambiguous. */
export function reconcileWholeDuckReport(input: unknown, map = wholeDuckAttributionMap()) {
  const rows = confirmedReport.parse(input);
  const seen = new Set<string>();
  return rows.map((row) => {
    const key = JSON.stringify([row.merchantId, row.network, row.token, row.currency]);
    if (seen.has(key)) throw new Error("Duplicate merchant aggregate; combine rows before reconciliation.");
    seen.add(key);
    const candidates = row.token === null ? [] : map.filter((placement) =>
      placement.merchantId === row.merchantId && placement.network === row.network &&
      placement.token === row.token,
    );
    if (candidates.length === 1) {
      return { ...row, status: "matched" as const, outbound: candidates[0]! };
    }
    return { ...row, status: candidates.length > 1 ? "ambiguous" as const : "unattributed" as const };
  });
}
