import { ToolAssumptions } from "@/components/tools/ToolAssumptions";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { PageHeader } from "@/components/site/PageHeader";
import { SafetyNote } from "@/components/site/SafetyNote";
import { RelatedGuides } from "@/components/site/RelatedGuides";
import { SourceNotes } from "@/components/site/SourceNotes";
import { FaqList } from "@/components/site/ArticleShell";
import { ConversionPaths } from "@/components/site/ConversionPaths";
import { ModuleImpression } from "@/components/site/ModuleImpression";
import { MODULE_PLACEMENTS } from "@/lib/impression-events";
import { CookingTimePlanner } from "@/components/tools/CookingTimePlanner";
import { breadcrumbSchema, faqSchema, ldScript, pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/tools/duck-cooking-time-planner")({
  // Static mode marker only; no guest count, weight, or other user inputs.
  validateSearch: z.object({ confirmWeight: z.literal(true).optional().catch(undefined) }),
  head: () => ({
    ...pageMeta({
      title: "Duck Cooking-Time Planner | DeliciousDuck",
      description:
        "Plan a 350°F roast for a fully thawed, unstuffed 4–6 lb whole duck, with a suggested prep-start time.",
      path: "/tools/duck-cooking-time-planner",
    }),
    scripts: [
      ldScript(
        breadcrumbSchema([
          { name: "Home", item: "/" },
          { name: "Tools", item: "/tools" },
          { name: "Duck Cooking-Time Planner", item: "/tools/duck-cooking-time-planner" },
        ]),
      ),
      ldScript(faqSchema(FAQ)),
    ],
  }),
  component: Page,
});

const FAQ = [
  {
    q: "Why is the result a range instead of one number?",
    a: "Oven calibration, bird shape, and how tightly it's trussed all shift real cooking time. A range keeps expectations honest instead of implying false precision.",
  },
  {
    q: "Does the planner replace a thermometer?",
    a: "No. It only tells you roughly when to start checking. Doneness is always confirmed with a food thermometer, not a clock.",
  },
  {
    q: "Can I use the planner for a stuffed duck?",
    a: "No. This estimate applies only to fully thawed, unstuffed whole ducks. Cook stuffing separately or follow a tested stuffed-poultry recipe and check the stuffing with a food thermometer.",
  },
];

function Page() {
  const { confirmWeight } = Route.useSearch();
  return (
    <>
      <PageHeader
        eyebrow="Tool"
        title="Duck Cooking-Time Planner"
        intro="Plan your start time for a fully thawed, unstuffed 4–6 lb whole duck roasted at 350°F."
        trail={[
          { name: "Tools", to: "/tools" },
          { name: "Duck Cooking-Time Planner", to: "/tools/duck-cooking-time-planner" },
        ]}
      />

      <section className="mx-auto max-w-6xl px-5 py-14 lg:px-8 lg:py-20">
        <CookingTimePlanner
          key={confirmWeight ? "confirm-weight" : "standalone"}
          requireWeightConfirmation={confirmWeight === true}
          afterResult={
            <ModuleImpression
              placement={MODULE_PLACEMENTS.wholeDuckPlannerReadiness}
              moduleType="decision_fork"
              destinationType="internal"
            >
              <ConversionPaths
                sourcePath="/tools/duck-cooking-time-planner"
                id="planner-readiness"
                compact
                eyebrow="Make the plan practical"
                heading="What you need for this roast"
                intro="The window above is only for one fully thawed, unstuffed 4–6 lb duck at 350°F. Check what you already have and fill only the gaps."
              />
            </ModuleImpression>
          }
        />

        <div className="mt-12">
          <ToolAssumptions
            items={[
            { label: "Base timings", value: "FoodSafety.gov lists 30–35 minutes per pound at 350°F for a 4–6 lb unstuffed whole duck." },
            { label: "Resting", value: "A 20-minute rest is built into the schedule and assumed to be uncovered or loosely tented." },
            { label: "Not modelled", value: "Oven calibration drift, convection versus conventional, bird shape, rack position, tray crowding, or altitude." },
            ]}
            note="This is a planning estimate, not a doneness test. Confirm the minimum internal temperature with a food thermometer."
          />
        </div>

        <div className="mt-16 rounded-sm border-l-2 border-primary bg-cream p-5">
          <SafetyNote heading="This is a planning range, not a doneness check">
            <p>
              Use the range above only to schedule your evening. The bird is done when a
              thermometer confirms it — not when the clock says so.
            </p>
          </SafetyNote>
        </div>

        <div className="mt-16 max-w-3xl">
          <h2 className="font-display text-3xl text-foreground">How the numbers work</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            The <a href="https://www.foodsafety.gov/food-safety-charts/meat-poultry-charts#poultry" className="text-primary underline underline-offset-4">FoodSafety.gov roasting chart</a>
            {" "}gives 30–35 minutes per pound for a 4–6 lb unstuffed whole duck at 350°F.
            The planner does not extrapolate to other weights, oven settings or filled cavities.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            The suggested prep-start time works backward from your target serving time, adding the
            top of the cooking range, a 20-minute rest, and a margin for carving and plating.
            Real ovens vary, so treat the first check-in point as the start of a window, not the
            finish line.
          </p>
        </div>

        <FaqList items={FAQ} />
        <SourceNotes ids={["usdaPoultryTemp", "usdaPoultryPrep"]} />
        <RelatedGuides
          paths={[
            "/cook/whole-roast-duck",
            "/learn/whole-duck-cooking-time",
            "/tools/whole-duck-serving-calculator",
          ]}
        />
      </section>
    </>
  );
}
