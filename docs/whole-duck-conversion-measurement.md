# Whole-duck conversion measurement (review candidate, not deployed)

## What to measure

Use the same completed reporting days and timezone in each source. Record the
approved deployment timestamp before collecting a post-release cohort. Exclude
QA, preview and internal traffic. Baseline: December 20–22, 2026 GA4 page views
26 timing guide + 4 planner + 11 whole-roast guide; no dedicated buying clicks
from those three routes in the retrieved rows. Not a revenue baseline.

| Surface | Visible module placement | Tracked click placement(s) |
| --- | --- | --- |
| Cooking time under chart/safety check | whole_duck_timing_readiness_module | whole_duck_timing_to_sourcing_guide, whole_duck_timing_to_roasting_pan_guide, whole_duck_timing_to_thermometer_guide |
| Planner, supported weights only | whole_duck_planner_readiness_module | whole_duck_planner_to_sourcing_guide, whole_duck_planner_to_roasting_pan_guide, whole_duck_planner_to_thermometer_guide |
| Serving result handoff | whole_duck_serving_next_step_module | serving_calculator_to_sourcing_guide, serving_calculator_to_cooking_time_planner |
| Whole-roast sourcing/equipment band | whole_roast_buying_module | whole_roast_duck_to_sourcing_guide, whole_roast_duck_to_roasting_pan_guide |
| Whole-roast probe | whole_roast_probe_module | reader_roast_leave_in_probe (affiliate_click, not internal_conversion_click) |
| Whole-roast decision band | whole_roast_decision_module | whole_roast_decision_thermometer, whole_roast_decision_sourcing |

The timing/roast inline placements are enumerated in INLINE_CONVERSION_PATHS
(source, destination, intent). Existing module and affiliate IDs remain stable;
the timing thermometer and serving sourcing modules have moved closer to the
result, so record that release boundary rather than silently treating the
historical placement as physically unchanged.

In GA4 and PostHog, view separately:

1. Page views or landing sessions by source page.
2. `conversion_module_view` by source_path and placement (session-deduped
   visible modules, not render counts). For module CTR use sessions with a
   matching visible module and at least one mapped click / exposed sessions,
   not sum of repeated clicks / exposure events. Standalone prose clicks do not belong in
   the module numerator; use the module-specific placements in the table.
3. `internal_conversion_click` by source_path, placement, destination_path.
   Planner `calculator_complete` is GA4 engagement, not sales, and excludes
   initial mount. A valid default result can still expose a readiness module.
4. `commercial_page_view` and `affiliate_click` on the destination guide or
   direct roast probe; group by source_path, placement, commercial_link_id,
   merchant_id. `merchant_click` is non-monetized, and distinct from affiliate.
   Do not add GA4 and PostHog counts together. Use a session-ordered funnel in
   one platform for feeder → guide → outbound click, where supported.
5. Merchant-verified confirmed orders and net confirmed commission, including
   cancellations/returns and reporting lag. Do not infer sales from click counts.

## Offline placement/merchant reconciliation

Run from repository root:

```sh
bun run scripts/whole-duck-attribution.ts > whole-duck-outbound-map.json
bun run scripts/whole-duck-attribution.ts confirmed-merchant-aggregates.json
```

The map uses active registry links and the same network token builder as the
live merchant hrefs; includes the existing early pan callout explicitly.
The recipe and probe field note are downstream, not part of the three edited
source pages. Direct sellers (including Culver Duck under the current
registry) are not commission candidates. US Wellness duck-fat links are not
whole-duck purchases. Multiple Amazon products may share a placement token;
it does not identify which product was purchased.

Only if the merchant report actually exposes its sub-ID, export aggregate
confirmed orders and net confirmed commission for one fixed period and currency.
Normalize into one row per merchant/network/token/currency; use minor currency
units (e.g., cents for USD). Amazon: ascsubtag if the report makes it available;
Impact: subId1 or sharedid (the same token, never count both). Do not substitute
a store-wide Associates tag for a placement token. Example **synthetic** schema:

```json
[
  {
    "merchantId": "amazon",
    "network": "amazon",
    "token": "cook-whole-roast-duck-reader-roast-leave-in-probe",
    "currency": "USD",
    "confirmedOrders": 1,
    "netCommissionMinor": 250
  }
]
```

No raw order IDs, emails, addresses or full URLs. Use null for missing tokens;
unknown/missing tokens remain unattributed, collisions ambiguous. Duplicate
aggregates are rejected. Never split currency totals, assume a missing row is
zero revenue, or claim the merchant matched before running a real report.
Matched rows identify the **outbound source page + placement**, not an upstream
search click or readiness module. No customer-level joining, new cookies, UTM
rewrites, new affiliate tags or production data changes are needed.

## Release acceptance

- Check visible safety text before buying guidance, supported 4–6 lb/350°F
  scope at 30–35 min/lb, all three 165°F checks before removal, and no estimated
  result/readiness panel for unsupported weight. The portion calculator sends
  readers to plan an individual bird, never a combined multi-bird weight.
  That handoff uses only the static `?confirmWeight=true` mode; no weight or
  guest information is passed in the URL. The planner starts blank in that
  mode (including on reload) and shows no estimate or readiness module until
  a supported weight is entered. Its tracked destination remains path-only;
  ordinary planner visits retain their original default.
- Preview/mock QA only. Verify link hrefs, undisclosed affiliate links are absent,
  existing proximate disclosures and destination network parameters remain
  unchanged. Do not click live affiliate links or purchase for testing.
- Verify a single event per deliberate internal click, deduped repeat clicks,
  module visibility (not mounting), no query strings or input data in new click
  events, existing QA exclusions, September/December Pinterest attribution and
  Ken's thermometer experiment. No analytics provider writes.
- Run the full quality gate. Affiliate-network reports and production event
  ingestion remain separate post-approval verification tasks.
