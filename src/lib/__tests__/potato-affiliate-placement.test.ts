import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { COMMERCIAL_PLACEMENTS, commercialLinkById, relForLink } from "@/data/commercial-links";
import { withAffiliateTracking } from "@/lib/affiliate-tracking";

it("scopes the duck fat link to the potatoes recipe and gives it unique network attribution", () => {
  const path = "/recipes/duck-fat-roasted-potatoes";
  const placement = "potato_recipe_bulk_duck_fat";
  expect(COMMERCIAL_PLACEMENTS.filter((p) => p.placement === placement)).toEqual([
    { path, placement, linkIds: ["us-wellness-duck-fat"] },
  ]);
  const link = commercialLinkById("us-wellness-duck-fat")!;
  const url = new URL(withAffiliateTracking(link.url, { placement, sourcePath: path }));
  expect(url.pathname).toBe("/xJoWgR");
  expect(url.searchParams.get("subId1")).toBe("recipes-duck-fat-roasted-potatoes-potato-recipe-bulk-duck-fat");
  expect(url.searchParams.get("sharedid")).toBe(url.searchParams.get("subId1"));
  expect(relForLink(link)).toContain("sponsored");
});

it("keeps the disclosure before the link at the ingredients decision, only for this recipe", () => {
  const route = readFileSync("src/routes/recipes.$slug.tsx", "utf8");
  const start = route.indexOf('slug === "duck-fat-roasted-potatoes" && (', route.indexOf('id="ingredients"'));
  const disclosure = route.indexOf("<DisclosureBanner compact />", start);
  const link = route.indexOf('placement="potato_recipe_bulk_duck_fat"', start);
  expect(start).toBeGreaterThan(0);
  expect(disclosure).toBeGreaterThan(start);
  expect(link).toBeGreaterThan(disclosure);
  expect(link).toBeLessThan(route.indexOf("</Section>", start));
});
