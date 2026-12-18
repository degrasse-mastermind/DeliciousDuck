import { expect, it } from "vitest";
import { sitemapPaths } from "@/lib/sitemap";
import { COMMERCIAL_PLACEMENTS, commercialLinkById, isAffiliateActive } from "@/data/commercial-links";

const slugs = [
  "duck-fat-separator", "wireless-probe-for-whole-duck", "five-quart-air-fryer-for-duck",
  "roasting-pan-fit", "small-jar-vs-bulk-duck-fat", "poultry-shears-for-duck",
  "weighing-salt-for-duck", "dutch-oven-size-for-confit", "strainer-for-duck-stock",
  "sous-vide-vs-pan-seared-duck-breast",
];

it("publishes ten canonical gear notes, each with exactly one approved commercial destination", () => {
  const paths = sitemapPaths();
  for (const slug of slugs) {
    const path = `/gear/field-notes/${slug}`;
    expect(paths.filter((p) => p === path)).toHaveLength(1);
    const placements = COMMERCIAL_PLACEMENTS.filter((p) => p.path === path);
    expect(placements).toHaveLength(1);
    expect(placements[0]?.linkIds).toHaveLength(1);
    const link = commercialLinkById(placements[0]!.linkIds[0]!);
    expect(link && isAffiliateActive(link)).toBe(true);
    if (slug === "small-jar-vs-bulk-duck-fat") expect(link?.id).toBe("us-wellness-duck-fat");
    else expect(new URL(link!.url).searchParams.getAll("tag")).toEqual(["deliciousduck-20"]);
  }
});
