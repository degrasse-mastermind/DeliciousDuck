import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { COMMERCIAL_PLACEMENTS, commercialLinkById, isAffiliateActive } from "@/data/commercial-links";
import { withAffiliateTracking } from "@/lib/affiliate-tracking";

const expected = [
  ["/learn/duck-breast-temperature-doneness", "reader_doneness_probe", "amazon-tp19h-thermometer"],
  ["/cook/whole-roast-duck", "reader_roast_leave_in_probe", "amazon-tp16-thermometer"],
  ["/learn/how-to-carve-a-duck", "reader_carve_boning_knife", "amazon-boning-knife"],
  ["/learn/how-to-score-duck-breast", "reader_score_utility_knife", "amazon-utility-knife"],
  ["/cook/how-to-cook-duck-breast", "reader_breast_cast_iron", "amazon-cast-iron-skillet"],
  ["/cook/best-sauces-for-duck-breast", "reader_sauce_stainless_pan", "amazon-stainless-clad-skillet"],
  ["/cook/duck-leg-confit", "reader_confit_rendered_fat", "us-wellness-duck-fat"],
  ["/recipes/roasted-whole-duck", "reader_roast_recipe_pan_rack", "amazon-roasting-pan-rack"],
  ["/recipes/duck-leg-confit", "reader_confit_recipe_dutch_oven", "amazon-enameled-dutch-oven"],
  ["/recipes/duck-a-lorange", "reader_orange_recipe_saucepan", "amazon-heavy-saucepan"],
] as const;

describe("ten reader purchase decisions", () => {
  it("maps ten distinct pages and destinations to approved, separately tracked placements", () => {
    expect(COMMERCIAL_PLACEMENTS.filter((p) => p.placement.startsWith("reader_"))).toHaveLength(10);
    const hrefs = new Set<string>();
    for (const [path, placement, id] of expected) {
      expect(COMMERCIAL_PLACEMENTS.filter((p) => p.placement === placement)).toEqual([
        { path, placement, linkIds: [id] },
      ]);
      const link = commercialLinkById(id)!;
      expect(isAffiliateActive(link)).toBe(true);
      hrefs.add(link.url);
      const tracked = new URL(withAffiliateTracking(link.url, { sourcePath: path, placement }));
      if (id.startsWith("amazon")) expect(tracked.searchParams.getAll("tag")).toEqual(["deliciousduck-20"]);
      else expect(tracked.searchParams.get("subId1")).toContain("reader-confit-rendered-fat");
    }
    expect(hrefs.size).toBe(10);
  });
  it("uses the disclosure before the link and refuses unknown paths and inactive links", () => {
    const component = readFileSync("src/components/site/ReaderPurchaseOption.tsx", "utf8");
    expect(component).toContain("p.path === pathname");
    expect(component).toContain("!isAffiliateActive(link)");
    expect(component.indexOf("<DisclosureBanner compact />")).toBeLessThan(component.indexOf("<CommercialLink"));
  });
});
