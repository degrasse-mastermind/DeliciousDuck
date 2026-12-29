import { ToolAssumptions } from "@/components/tools/ToolAssumptions";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { RelatedGuides } from "@/components/site/RelatedGuides";
import { SourceNotes } from "@/components/site/SourceNotes";
import { FaqList } from "@/components/site/ArticleShell";
import { DonenessGuide } from "@/components/tools/DonenessGuide";
import { breadcrumbSchema, faqSchema, ldScript, pageMeta } from "@/lib/seo";
import { DuckBreastJourney } from "@/components/site/DuckBreastJourney";
import { ConversionPaths } from "@/components/site/ConversionPaths";

export const Route = createFileRoute("/tools/duck-doneness-guide")({
  head: () => ({
    ...pageMeta({
      title: "Interactive Duck Doneness Guide | DeliciousDuck",
      description:
        "Probe placement, pull temperature, carryover and rest by cut and method — with USDA safety guidance kept clearly separate from culinary convention.",
      path: "/tools/duck-doneness-guide",
    }),
    scripts: [
      ldScript(
        breadcrumbSchema([
          { name: "Home", item: "/" },
          { name: "Tools", item: "/tools" },
          { name: "Interactive Duck Doneness Guide", item: "/tools/duck-doneness-guide" },
        ]),
      ),
      ldScript(faqSchema(FAQ)),
    ],
  }),
  component: Page,
});

const FAQ = [
  {
    q: "Why is duck breast sometimes served below the official safe minimum?",
    a: "The official safe minimum for all poultry is 165°F (73.9°C). A widely used culinary convention cooks duck breast rosier than that for texture. That convention is a choice, not a safety endorsement.",

  },
  {
    q: "What is carryover cooking?",
    a: "Meat keeps cooking after it leaves the heat as residual warmth moves toward the centre. A well-rendered duck breast can rise 5–10°F (3–5°C) during rest.",
  },
  {
    q: "Do legs need a thermometer if I'm going by texture?",
    a: "A thermometer still helps confirm you're in a safe and tender range, but legs are unusually forgiving — texture is a reliable secondary check.",
  },
];

function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Tool"
        title="Interactive Duck Doneness Guide"
        intro="Choose your cut, method, and desired outcome to see probe placement, pull temperature, carryover, and rest — with USDA guidance always shown separately."
        trail={[
          { name: "Tools", to: "/tools" },
          { name: "Interactive Duck Doneness Guide", to: "/tools/duck-doneness-guide" },
        ]}
      />

      <section className="mx-auto max-w-6xl px-5 py-14 lg:px-8 lg:py-20">
        <DonenessGuide />

        <div className="mt-12">
          <ToolAssumptions
            items={[
            { label: "Pull temperatures", value: "For a whole duck, remove only after all three measured sites reach 165°F. Temperature may continue rising during rest. Never rely on carryover to reach the safe minimum." },
            { label: "Where to measure", value: "For a whole duck, check the thickest breast and innermost thigh and wing, avoiding bone. For pieces, check the thickest part of each piece away from bone with a calibrated thermometer." },
            { label: "Culinary versus USDA targets", value: "Medium-rare breast targets are a culinary convention below the USDA 165°F (73.9°C) poultry minimum, and are flagged as such in the results." },
            { label: "Not modelled", value: "Thermometer calibration error, individual health risk factors, sous-vide time-at-temperature pasteurisation, or ground/mechanically tenderised duck." },
            ]}
            note="Anyone at higher risk from foodborne illness — pregnancy, young children, older adults, weakened immunity — should use the well-done target and follow local food-safety guidance over any culinary convention."
          />
        </div>

        <div className="mt-16 max-w-3xl">
          <h2 className="font-display text-3xl text-foreground">How to read the result</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Every combination returns four things: where to place the probe, a pull temperature,
            how much the meat will keep cooking after it comes off heat, and how long to rest it.
            Where the pull temperature sits below the USDA minimum, that is flagged explicitly as a
            culinary convention rather than a safety recommendation — the two are never blended
            into one number.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Texture cues are included alongside temperature because a single point reading can miss
            uneven cooking, especially on the grill or in a hot pan where surface heat is uneven.
          </p>
        </div>

        <DuckBreastJourney
          id="cluster-from-the-tool"
          title="Take the number back to the pan"
          intro="The tool gives you a target. These pages cover everything around hitting it."
          placement="doneness_tool_pathway"
          excludePath="/tools/duck-doneness-guide"
        />

        <ConversionPaths
          sourcePath="/tools/duck-doneness-guide"
          eyebrow="Verify the finish"
          heading="Reading these numbers reliably"
        />

        <FaqList items={FAQ} />
        <SourceNotes ids={["usdaPoultryTemp", "usdaPoultryPrep"]} />
        <RelatedGuides
          paths={[
            "/learn/duck-breast-temperature-doneness",
            "/cook/how-to-cook-duck-breast",
            "/cook/duck-leg-confit",
          ]}
        />
      </section>
    </>
  );
}
