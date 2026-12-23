import { createFileRoute } from "@tanstack/react-router";
import { ArticleShell, DataTable, FaqList, Section } from "@/components/site/ArticleShell";
import { ConversionPaths, InlineConversionLink } from "@/components/site/ConversionPaths";
import { ModuleImpression } from "@/components/site/ModuleImpression";
import { MODULE_PLACEMENTS } from "@/lib/impression-events";
import { RelatedGuides } from "@/components/site/RelatedGuides";
import { guideByPath } from "@/data/guides";
import { articleSchema, breadcrumbSchema, faqSchema, ldScript, pageMeta } from "@/lib/seo";

import { wholeDuckRoastPlan } from "@/lib/whole-duck-roast-plan";

const GUIDE = guideByPath("/learn/whole-duck-cooking-time")!;

export const Route = createFileRoute("/learn/whole-duck-cooking-time")({
  head: () => ({
    ...pageMeta({
      title: GUIDE.seoTitle,
      description: GUIDE.description,
      path: GUIDE.path,
      ogType: "article",
    }),
    scripts: [
      ldScript(
        breadcrumbSchema([
          { name: "Home", item: "/" },
          { name: "Learn", item: "/learn" },
          { name: GUIDE.title, item: GUIDE.path },
        ]),
      ),
      ldScript(
        articleSchema({
          headline: GUIDE.title,
          description: GUIDE.description,
          path: GUIDE.path,
        }),
      ),
      ldScript(faqSchema(FAQ)),
    ],
  }),
  component: WholeDuckCookingTimePage,
});

const FAQ = [
    {
      q: "Why did my duck take an hour longer than the chart said?",
      a: "Ovens and birds vary. Verify your oven temperature, use a fully thawed bird, leave the cavity empty, and keep roasting until all three thermometer readings reach at least 165°F (74°C).",
    },
    {
      q: "Is it safe to go by the clock alone if I trust my oven?",
      a: "No. Verify doneness with a food thermometer regardless of elapsed time, since bird size, shape and oven behavior all vary.",
    },
    {
      q: "Should I baste to speed things up?",
      a: "Basting doesn't meaningfully change cooking time and opening the oven repeatedly extends it slightly by dropping the internal temperature each time.",
    },
  ];

function WholeDuckCookingTimePage() {
  return (
    <ArticleShell
      eyebrow="Learn · Whole duck"
      title={GUIDE.title}
      intro="Minutes-per-pound tells you when to start checking. It never tells you when the duck is done — only a thermometer does that."
      trail={[
        { name: "Learn", to: "/learn" },
        { name: GUIDE.title, to: GUIDE.path },
      ]}
      meta={`${GUIDE.minutes} min read`}
    >
      <Section id="planning-vs-verdict" heading="Planning device, not a verdict">
        <p>
          Weight-based cooking times exist so you can plan a meal backward from a serving time —
          they tell you roughly when to preheat, when to start checking, and when guests should
          arrive. They are built from averages across ovens, bird conformation and starting
          temperature, none of which match your kitchen exactly. Internal temperature, read with a
          thermometer, is the only number that tells you the bird is actually done. Treat every
          time below as the planning half of the job and the thermometer as the verdict.
        </p>
        <p>
          Use{" "}
          <InlineConversionLink placement="whole_duck_timing_inline_planner">
            the duck cooking-time planner
          </InlineConversionLink>{" "}
          to generate a starting estimate for a bird within the 4–6 lb range, and{" "}
          <InlineConversionLink placement="whole_duck_timing_inline_serving">
            the serving calculator
          </InlineConversionLink>{" "}
          to work out how large a bird you need in the first place.
        </p>
      </Section>

      <Section id="planning-ranges" heading="Whole duck roasting times at 350°F">
        <p>
          The{" "}
          <a href="https://www.foodsafety.gov/food-safety-charts/meat-poultry-charts#poultry" className="text-primary underline underline-offset-4">
            federal roasting chart
          </a>{" "}
          gives 30–35 minutes per pound at 350°F (177°C) for fully thawed, unstuffed
          whole ducks weighing 4–6 lb. These are oven times before resting, not
          doneness checks. They do not apply to a different oven temperature,
          a two-stage roast, or a bird outside the weight range.
        </p>
        <DataTable
          compact
          caption="Estimated oven time at 350°F (177°C), before resting"
          columns={["Duck weight", "Estimated oven time"]}
          rows={[4, 5, 6].map((weight) => {
            const { minTotal, maxTotal } = wholeDuckRoastPlan(weight, "lb", "")!;
            return [`${weight} lb`, `${minTotal}–${maxTotal} min`];
          })}
        />
        <p>
          Before removing the bird, check the innermost thigh and wing and the
          thickest part of the breast, avoiding bone. All three must reach at least
          165°F (74°C). If any spot is below that, keep roasting and recheck.
        </p>
        <ModuleImpression
          placement={MODULE_PLACEMENTS.wholeDuckTimingReadiness}
          moduleType="decision_fork"
          destinationType="internal"
        >
          <ConversionPaths
            sourcePath="/learn/whole-duck-cooking-time"
            id="roast-readiness"
            eyebrow="Before you roast"
            heading="Whole-duck readiness checklist"
            intro="Check the bird, pan and thermometer before you start. Use equipment you already own if it meets the requirements."
          />
        </ModuleImpression>
        <p>
          See the{" "}
          <InlineConversionLink placement="whole_duck_timing_inline_roast_method">
            whole roast duck guide
          </InlineConversionLink>{" "}
          for preparation and thermometer placement.
        </p>
      </Section>

      <Section id="calibration" heading="Oven calibration and convection variance">
        <p>
          An oven thermometer can help you verify the oven setting. Convection and
          differences between ovens can change the timing, so do not treat the
          upper end of the range as a deadline.
        </p>
      </Section>

      <Section id="starting-temp" heading="Start with a fully thawed duck">
        <p>
          The planning range assumes a fully thawed bird. Thaw it safely in the
          refrigerator rather than using a counter rest to speed it up.
        </p>
      </Section>

      <Section id="stuffing" heading="Cook stuffing separately">
        <p>
          Roast the duck unstuffed, as the federal duck-specific chart recommends.
          Bake stuffing in a separate dish and check its center reaches 165°F (74°C).
          Do not add a fixed number of minutes to these estimates for a filled cavity.
        </p>
      </Section>

      <Section id="resting" heading="Rest time and carryover">
        <p>
          Let a whole duck rest 15–20 minutes, loosely tented with foil, before carving. Internal
          temperature continues to climb by a few degrees during this window as heat equalises
          from the outside in, and the resting period also lets juices redistribute so slices don't
          run dry the moment you cut into them. Carve straight from a hot bird and you'll lose more
          moisture to the board than the extra few minutes of patience ever cost you.
        </p>
      </Section>

      <FaqList items={FAQ} />

      <RelatedGuides paths={GUIDE.related} />
    </ArticleShell>
  );
}
