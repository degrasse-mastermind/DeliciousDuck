# Equipment Planner prototype

Run the site with `bun run dev` and open `/internal/equipment-planner`. The internal-route policy blocks production access. The planner keeps ownership choices in React state for the current visit. Its dish checklist groups alternatives by job, so owning a suitable skillet covers the job across dishes.

## Maintaining the catalog

Edit `src/data/equipment-planner.ts`. Each option belongs to a tool group with one collection (Prepare, Render, Roast or Serve). The catalog covers the existing Amazon equipment categories and a carving board. Criteria in the existing gear guides support the category choices. Manufacturer links document candidate identity. Expand **Editorial catalog review** to inspect individual variants, status and evidence dates.

| Identity status    | Evidence needed                                                                       | Planner behavior                                                             |
| ------------------ | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Category only      | An equipment job and an editorial reason for including it                             | Shows the type and selection criteria                                        |
| Research candidate | A named model and variant, dated manufacturer evidence                                | Shows the category to the cook. Exact identity stays in editorial review     |
| Verified           | The exact US ASIN, model and variant match dated evidence and a registered product ID | Can show the model in the checklist. All prototype purchase actions stay off |

The two thermometer records use the October 15 identity checks in [the experiment evidence](./thermometer-experiment-brief.md). Manufacturer pages were available December 4. Direct Amazon pages could not be reconfirmed then. A catalog status describes identity only. It does not assert hands-on testing, stock, price, affiliate eligibility or approval to publish.

For a promotion, compare the selected US child listing against the manufacturer model and variant, including package contents. Record the evidence and date, then bind the verified record to its exact existing or separately reviewed product-registry entry. An unclear bundle or different size stays in research. Keep category searches out of model-level recommendations.

For a future commercial release, recheck the live listing and obtain editorial approval for that placement. Use the existing disclosure, commercial-link component, attribution and privacy gates. Never reuse thermometer experiment placements for the planner. No new analytics or outbound Amazon destination is part of this prototype.

## Nordic Ware half sheet and grid · December 4, 2026

**Research candidate.** The manufacturer and Amazon US search agree on the two-piece natural aluminum half sheet with an oven-safe nonstick grid. The selected Amazon product detail page still needs inspection.

| Evidence                                                                                                                                          | Observation                                                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Nordic Ware product specifications and care instructions](https://www.nordicware.com/products/naturals-half-sheet-with-oven-safe-nonstick-grid/) | SKU `43172` includes the half sheet and grid. The rack is rated to 400°F. Exclude this set from any method that takes the rack above that temperature.                                                         |
| [Nordic Ware model and UPC table](https://www.nordicware.com/materials/)                                                                          | Both `43172` and `43172AMZM` map to UPC `011172431721`. The similarly named Prism set has a different UPC.                                                                                                     |
| Amazon.com US search for `B07BZLZFRG`                                                                                                             | The product result named model `43172AMZM`, natural finish, half sheet and oven-safe nonstick grid, two pieces. Its destination contained `/dp/B07BZLZFRG`. A separate sponsored result was the quarter sheet. |

The [untagged US product detail page](https://www.amazon.com/dp/B07BZLZFRG) presented a verification checkbox. Confirm the selected detail page shows the same ASIN and model with the half sheet and grid together before promoting this record. The ASIN is recorded here for research only.
