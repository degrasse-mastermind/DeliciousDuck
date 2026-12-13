import { createFileRoute, Link } from "@tanstack/react-router";
import { ArticleShell, Callout, DataTable, FaqList, Section } from "@/components/site/ArticleShell";
import { ArticleBasis, ArticleByline } from "@/components/site/AcquisitionArticle";
import { DecisionNextSteps } from "@/components/site/DecisionGuide";
import { RelatedGuides } from "@/components/site/RelatedGuides";
import { SourceNotes } from "@/components/site/SourceNotes";
import { acquisitionPage } from "@/data/acquisition-cluster";
import { guideByPath } from "@/data/guides";
import { articleSchema, breadcrumbSchema, faqSchema, ldScript, pageMeta } from "@/lib/seo";
import { ConversionPaths } from "@/components/site/ConversionPaths";
import {
  DUCK_LEFTOVER_PERCENT,
  DUCK_PORTION_GRAMS,
  DUCK_YIELD_PERCENT,
  duckPortionTargets,
} from "@/lib/whole-duck-portions";

const GUIDE = guideByPath("/buy/how-much-duck-per-person")!;
const PAGE = acquisitionPage("/buy/how-much-duck-per-person")!;

export const Route = createFileRoute("/buy/how-much-duck-per-person")({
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
          { name: "Buy", item: "/buy" },
          { name: GUIDE.title, item: GUIDE.path },
        ]),
      ),
      ldScript(
        articleSchema({
          headline: GUIDE.title,
          description: GUIDE.description,
          path: GUIDE.path,
          updated: PAGE.updated,
        }),
      ),
      ldScript(faqSchema(FAQ)),
    ],
  }),
  component: Page,
});

const FAQ = [
  {
    q: "How many people does one whole duck feed?",
    a: `A 2.2 kg (about 4.9 lb) duck yields roughly 880 g of edible cooked meat at a ${DUCK_YIELD_PERCENT}% yield: four standard ${DUCK_PORTION_GRAMS.standard} g portions, three hearty portions, or six light portions, before planning leftovers.`,
  },
  {
    q: "Is one duck breast enough per person?",
    a: "Usually, for a plated main with sides. Breast sizes vary by supplier, and raw pack weight is not the same as cooked serving weight.",
  },
  {
    q: "Why is duck yield lower than chicken?",
    a: "Duck carries far more fat and a heavier frame relative to its muscle, and much of the fat renders out during cooking. That rendered fat is worth saving — it just is not meat on a plate.",
  },
  {
    q: "How many duck legs per person for confit?",
    a: "One leg per person as a main, or two if the legs are small and there is little else on the plate. Confit is rich, so appetites run smaller than people expect.",
  },
  {
    q: "Should I buy extra on purpose?",
    a: `If you want planned leftovers, turn on the calculator’s leftovers option. It adds ${DUCK_LEFTOVER_PERCENT}% to the cooked-meat target. Refrigerate cooked leftovers within two hours and use them within three to four days.`,
  },
];

function Page() {
  return (
    <ArticleShell
      eyebrow="Buy · Sourcing"
      title={GUIDE.title}
      intro={PAGE.answer}
      trail={[
        { name: "Buy", to: "/buy" },
        { name: GUIDE.title, to: GUIDE.path },
      ]}
      meta={`${GUIDE.minutes} min read`}
    >
      <ArticleByline page={PAGE} />

      <Section id="the-arithmetic" heading="The arithmetic, in one paragraph">
        <p>
          Pick a cooked portion, multiply by guests, then divide by yield. We estimate a{" "}
          {DUCK_YIELD_PERCENT}% edible cooked yield and use {DUCK_PORTION_GRAMS.light} g for a light
          serving, {DUCK_PORTION_GRAMS.standard} g for a standard main, and{" "}
          {DUCK_PORTION_GRAMS.hearty} g for a hearty serving. Four standard servings need 800 g
          cooked, or at least 2.0 kg of raw whole duck before adding leftovers.
        </p>
        <Callout label="Let the calculator do it">
          <p>
            The{" "}
            <Link
              to="/tools/whole-duck-serving-calculator"
              className="text-primary underline underline-offset-4"
            >
              whole-duck serving calculator
            </Link>{" "}
            runs exactly this arithmetic — guest count and appetite in, number of birds and raw
            weight out, with the same assumptions stated on the page.
          </p>
        </Callout>
      </Section>

      <Section id="whole-bird" heading="Whole duck: raw weight by guest count">
        <DataTable
          compact
          caption={`Minimum whole-duck weight at a ${DUCK_YIELD_PERCENT}% yield and a ${DUCK_PORTION_GRAMS.standard} g standard portion, with no planned leftovers`}
          columns={["Guests", "Cooked meat needed", "Minimum raw whole-duck weight"]}
          rows={[2, 4, 6, 8, 10].map((guests) => {
            const target = duckPortionTargets(guests, "standard");
            return [
              String(guests),
              target.cookedNeededG < 1000
                ? `${target.cookedNeededG} g`
                : `${(target.cookedNeededG / 1000).toFixed(1)} kg`,
              `${target.minimumRawKg.toFixed(1)} kg`,
            ];
          })}
        />
        <p>
          These are minimum combined weights, not bird counts. Check the actual size of the birds
          you can buy and round the count up. With leftovers off, four hearty diners need at least
          2.8 kg total, so a 2.5 kg bird isn't enough. Eight standard diners need at least 4.0 kg:
          two 1.9 kg birds fall short, so buy three that size or choose two that weigh at least 4.0
          kg combined.
        </p>
      </Section>

      <Section id="parts" heading="Breasts, legs and fat">
        <DataTable
          caption="Portion planning by cut"
          columns={["Cut", "Per person", "Note"]}
          rows={[
            [
              "Duck breast",
              "1 breast",
              "Plated main with sides; check the pack weight if it looks small",
            ],
            [
              "A large breast (over roughly 350 g)",
              "1 breast serves 1–2",
              "Slice thin and serve as part of a fuller plate",
            ],
            ["Leg quarters, confit", "1 leg", "Rich enough that a second is often untouched"],
            [
              "Leg meat, shredded into a sauce or filling",
              "roughly 1 leg per 2 people",
              "The meat goes further once it is off the bone",
            ],
            [
              "Rendered duck fat, for roasting potatoes",
              "a generous spoonful per person",
              "Buy or render more than you think; it keeps",
            ],
          ]}
        />
      </Section>

      <Section id="fat-and-frame" heading="The 60% you didn't buy for nothing">
        <p>
          The gap between raw weight and edible meat is not waste. It is bone for stock and fat you
          can render and keep — the reason a whole duck is better value than the yield figure alone
          suggests. Rendering the trim and skin gives you cooking fat that stores for weeks, and{" "}
          <Link
            to="/learn/how-to-render-duck-fat"
            className="text-primary underline underline-offset-4"
          >
            the rendering guide
          </Link>{" "}
          covers doing it properly. If you'd rather skip the step,{" "}
          <Link
            to="/buy/duck-fat-buying-guide"
            className="text-primary underline underline-offset-4"
          >
            the duck fat buying guide
          </Link>{" "}
          works through when buying it makes more sense.
        </p>
      </Section>

      <Section id="leftovers" heading="Plan the leftovers rather than fear them">
        <p>
          Want leftovers? The calculator adds {DUCK_LEFTOVER_PERCENT}% to the cooked-meat target
          when you switch them on. Follow USDA leftover guidance: get cooked poultry into the
          refrigerator within two hours of cooking, and use refrigerated leftovers within three to
          four days.
        </p>
        <p>
          For serving-day timing on a whole bird, the{" "}
          <Link
            to="/learn/whole-duck-cooking-time"
            className="text-primary underline underline-offset-4"
          >
            cooking-time guide
          </Link>{" "}
          works backward from when you want to eat.
        </p>
      </Section>

      <ArticleBasis page={PAGE} />

      <DecisionNextSteps
        heading="Next steps once you know your weight"
        intro="Run the numbers, then work out the best way to buy them."
        items={PAGE.funnel}
      />

      <ConversionPaths
        sourcePath="/buy/how-much-duck-per-person"
        eyebrow="Next step"
        heading="Turning that weight into an order"
      />

      <FaqList items={FAQ} />

      <SourceNotes ids={PAGE.sourceIds} />

      <RelatedGuides paths={GUIDE.related} />
    </ArticleShell>
  );
}
