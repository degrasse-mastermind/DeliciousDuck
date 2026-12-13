import { ToolAssumptions } from "@/components/tools/ToolAssumptions";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ConversionPaths } from "@/components/site/ConversionPaths";
import { PageHeader } from "@/components/site/PageHeader";
import { WholeDuckServingCalculator } from "@/components/tools/WholeDuckServingCalculator";
import { breadcrumbSchema, faqSchema, ldScript, pageMeta } from "@/lib/seo";
import { ThanksgivingHubLink } from "@/components/site/ThanksgivingPlan";
import { THANKSGIVING_INBOUND_PLACEMENTS } from "@/data/thanksgiving-hub";
import {
  DUCK_LEFTOVER_PERCENT,
  DUCK_PORTION_ASSUMPTIONS,
  DUCK_PORTION_GRAMS,
  DUCK_YIELD_PERCENT,
} from "@/lib/whole-duck-portions";

export const Route = createFileRoute("/tools/whole-duck-serving-calculator")({
  head: () => ({
    ...pageMeta({
      title: "Whole-Duck Serving Calculator: How Many Ducks? | DeliciousDuck",
      description:
        "Work out how many whole ducks to buy for your table. Enter guest count, appetite, and average bird weight to get raw shopping weight and cooked yield.",
      path: "/tools/whole-duck-serving-calculator",
    }),
    scripts: [
      ldScript(
        breadcrumbSchema([
          { name: "Home", item: "/" },
          { name: "Tools", item: "/tools" },
          {
            name: "Whole-Duck Serving Calculator",
            item: "/tools/whole-duck-serving-calculator",
          },
        ]),
      ),
      ldScript(faqSchema(FAQ)),
    ],
  }),
  component: CalculatorPage,
});

const FAQ = [
  {
    q: "How many people does one whole duck serve?",
    a: `A 2.2 kg (about 4.9 lb) whole duck yields roughly 880 g of edible cooked meat at a ${DUCK_YIELD_PERCENT}% yield: four standard ${DUCK_PORTION_GRAMS.standard} g portions, three hearty portions, or six light portions, before planning leftovers.`,
  },
  {
    q: `Why is the yield only about ${DUCK_YIELD_PERCENT}%?`,
    a: "Bone, rendered fat, and moisture loss account for most of the difference. Duck carries far more fat than chicken, and a good deal of it leaves the bird during cooking.",
  },
  {
    q: "Should I buy one large duck or two small ones?",
    a: "Two smaller birds cook faster and give more crisp skin per portion. One larger bird carves better as a centrepiece and leaves more carcass for stock.",
  },
];

function CalculatorPage() {
  return (
    <>
      <PageHeader
        eyebrow="Tool"
        title="Whole-Duck Serving Calculator"
        intro="Turn a guest count into a shopping list. Adjust appetite and bird weight, and the calculator returns how many whole ducks to buy plus the cooked meat you can expect."
        trail={[
          { name: "Tools", to: "/tools" },
          {
            name: "Whole-Duck Serving Calculator",
            to: "/tools/whole-duck-serving-calculator",
          },
        ]}
      />

      <section className="mx-auto max-w-6xl px-5 py-14 lg:px-8 lg:py-20">
        <WholeDuckServingCalculator />

        <ConversionPaths
          sourcePath="/tools/whole-duck-serving-calculator"
          heading="Find whole ducks in your size"
          eyebrow="Shop by weight"
        />

        <div className="mt-12">
          <ToolAssumptions
            items={[
              {
                label: "Edible cooked yield",
                value: `${DUCK_YIELD_PERCENT}% of raw whole-bird weight, accounting for bone, rendered fat, and moisture loss. Actual yield varies.`,
              },
              {
                label: "Cooked meat per person",
                value: `${DUCK_PORTION_ASSUMPTIONS}. These are appetite assumptions, not nutritional recommendations.`,
              },
              {
                label: "Bird weight",
                value: "Enter raw, whole, oven-ready weight before roasting or stuffing.",
              },
              {
                label: "Leftovers",
                value: `Off by default. Switching it on adds ${DUCK_LEFTOVER_PERCENT}% to the cooked-meat target.`,
              },
              {
                label: "Not modeled",
                value: "Side-dish quantities or differences in yield between individual birds.",
              },
            ]}
            note="These are portion-planning assumptions only, with no food-safety component. When in doubt, size up: cold roast duck is far better than a short plate."
          />
        </div>

        <div className="mt-20 grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="font-display text-3xl text-foreground">How the numbers work</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Multiply the cooked portion by guest count, then add the leftovers buffer if selected.
              Divide that target by the estimated cooked yield of one bird and round up to a whole
              duck.
            </p>
            <dl className="mt-8 divide-y divide-border border-y border-border">
              {FAQ.map((item) => (
                <div key={item.q} className="py-5">
                  <dt className="font-display text-lg text-foreground">{item.q}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>

          <aside className="rounded-sm bg-cream p-6 lg:p-8">
            <h2 className="font-display text-2xl text-foreground">Next steps</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link to="/cook" className="text-primary underline underline-offset-4">
                  Roasted whole duck recipe
                </Link>
                <span className="block text-muted-foreground">
                  Two-stage roasting for rendered fat and juicy breast.
                </span>
              </li>
              <li>
                <Link to="/buy" className="text-primary underline underline-offset-4">
                  Buying guides
                </Link>
                <span className="block text-muted-foreground">
                  Cuts, quantities, fresh versus frozen, and sourcing routes.
                </span>
              </li>
              <li>
                <Link to="/learn" className="text-primary underline underline-offset-4">
                  Technique guides
                </Link>
                <span className="block text-muted-foreground">
                  Get clean portions from every bird you buy.
                </span>
              </li>
            </ul>
          </aside>
        </div>

        <ThanksgivingHubLink
          placement={THANKSGIVING_INBOUND_PLACEMENTS.servingCalculator}
          className="mt-10"
        >
          Cooking this for Thanksgiving? The bird count above is the first line of a longer schedule
          — ordering, thawing, a single-oven order of play and carving — set out in our
        </ThanksgivingHubLink>
      </section>
    </>
  );
}
