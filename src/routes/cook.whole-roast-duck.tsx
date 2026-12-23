import { ReaderPurchaseOption } from "@/components/site/ReaderPurchaseOption";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArticleShell,
  Callout,
  FaqList,
  Section,
  StepList,
} from "@/components/site/ArticleShell";
import { DuckConfidenceCard } from "@/components/site/DuckConfidenceCard";
import { QuackFix } from "@/components/site/QuackFix";
import { RelatedGuides } from "@/components/site/RelatedGuides";
import { SafetyNote } from "@/components/site/SafetyNote";
import { SourceNotes } from "@/components/site/SourceNotes";
import { UseTheWholeDuck } from "@/components/site/UseTheWholeDuck";
import { guideByPath } from "@/data/guides";
import { articleSchema, breadcrumbSchema, faqSchema, ldScript, pageMeta } from "@/lib/seo";
import { NewsletterSignup } from "@/components/site/NewsletterSignup";
import { DecisionNextSteps } from "@/components/site/DecisionGuide";
import { ConversionPaths, InlineConversionLink } from "@/components/site/ConversionPaths";
import { ModuleImpression } from "@/components/site/ModuleImpression";
import { MODULE_PLACEMENTS } from "@/lib/impression-events";
import { ThanksgivingHubLink } from "@/components/site/ThanksgivingPlan";
import { THANKSGIVING_INBOUND_PLACEMENTS } from "@/data/thanksgiving-hub";

const GUIDE = guideByPath("/cook/whole-roast-duck")!;

export const Route = createFileRoute("/cook/whole-roast-duck")({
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
          { name: "Cook", item: "/cook" },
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
  component: WholeRoastDuckPage,
});

const FAQ = [
    {
      q: "Do I need to flip the duck while it roasts?",
      a: "No. Breast-side up on a rack is standard; the rack keeps the underside from sitting in fat, so flipping isn't necessary.",
    },
    {
      q: "Can I stuff the cavity?",
      a: "Roast the duck unstuffed. Cook stuffing separately to 165°F (74°C) in the center. The timing guide is for unstuffed birds only.",
    },
    {
      q: "Why is my duck taking longer than the planning range?",
      a: "Ovens and birds vary, and a two-stage roast will not follow the steady-oven estimate. Keep roasting until all three thermometer readings reach at least 165°F (74°C).",
    },
  ];

function WholeRoastDuckPage() {
  return (
    <ArticleShell
      eyebrow="Cook · Whole duck"
      title={GUIDE.title}
      intro="A whole duck rewards patience more than skill. Most of the workflow below is about managing fat: rendering it out of the skin, keeping it off the oven floor, and not throwing it away when you're done."
      trail={[
        { name: "Cook", to: "/cook" },
        { name: GUIDE.title, to: GUIDE.path },
      ]}
      meta={`${GUIDE.minutes} min read`}
      sidebar={
        <DuckConfidenceCard
          data={{
            cut: "Whole duck, 1.8–3.2 kg (4–7 lb)",
            difficulty: "Intermediate",
            biggestRisk: "Flabby skin from a wet bird, or dry breast from overshooting the thigh target",
            essentialTechnique: "Uncovered fridge dry, then low-render before a hot finish",
            targetResult: "165°F (73.9°C) minimum in the thigh, wing and breast; shatter-crisp skin",
            essentialTool: "Instant-read thermometer and a roasting rack",
            saveAfterwards: "Rendered fat and the carcass for stock",
          }}
        />
      }
    >
      <Section id="choosing" heading="Choosing and inspecting the bird">
        <p>
          Most whole ducks sold for roasting are Pekin (also labelled Long Island or White
          Pekin), running 1.8–3.2 kg (4–7 lb) with a thin, even fat cover under pale skin. Check
          the packaging date, look for skin that is dry rather than slick or grey, and press the
          breast gently — it should spring back rather than feel waterlogged. Liquid in the tray doesn't tell
          you whether the duck was handled safely. For shipped duck, check the temperature on
          arrival with a food thermometer. If it's above 40°F (4.4°C), don't eat or taste it;
          contact the seller.
        </p>
        <p>
          Buy by weight, not by "serves four" labelling. A whole duck yields far less cooked meat
          per kilogram than chicken — plan portions with{" "}
          <InlineConversionLink placement="whole_roast_inline_serving">
            the serving calculator
          </InlineConversionLink>{" "}
          before you shop, since the honest yield surprises most first-timers.
        </p>
      </Section>

      <Section id="sourcing" heading="Where the bird comes from">
        <p>
          If you do not have a local source, the{" "}
          <InlineConversionLink placement="whole_roast_inline_sourcing">
            guide to buying duck online
          </InlineConversionLink>{" "}
          covers shipping, sizes and what to inspect on arrival, and{" "}
          <InlineConversionLink placement="whole_roast_inline_timing">
            whole duck cooking time
          </InlineConversionLink>{" "}
          maps the weight you end up with to a realistic oven window.
        </p>
      </Section>

      <Section id="prep" heading="Drying, trimming and scoring">
        <p>
          Unwrap the duck as soon as you get it home, pat it dry, and set it uncovered on a rack
          over a tray in the fridge for at least 8 hours and ideally overnight (up to 24 hours).
          This single step does more for crisp skin than any oven trick — it pulls surface
          moisture out so the skin starts dry instead of steaming in the first twenty minutes of
          roasting.
        </p>
        <p>
          Before it goes in the oven, cut away the loose flaps of neck skin and the thick pads of
          fat just inside the cavity opening — render these separately in a small pan rather than
          leaving them to smoke onto the bird. Then either prick or score the fat cap: pricking
          uses a skewer or fork tip at a shallow angle over the thighs, back and lower breast,
          just deep enough to open the fat without reaching the meat; scoring uses a paring knife
          in a light crosshatch over the breast skin only. Either works — pricking gives more
          escape routes for fat over a large area, scoring gives a more deliberate pattern on the
          breast. Don't do both hard, and never cut into the meat itself; that lets juices out
          instead of fat.
        </p>
        <p>
          A light truss — tying the legs together and tucking the wingtips under the body — keeps
          the bird compact and the breast from splaying, which helps even cooking. It doesn't need
          to be tight or elaborate.
        </p>
      </Section>

      <Section id="setup" heading="Rack, tray and oven strategy">
        <p>
          Set the duck breast-side up on a roasting rack over a tray deep enough to catch the fat
          it will render — a whole duck can release 1–2 cups (240–475 ml) of fat over a roast,
          and an overflowing tray is a real fire risk in a hot oven. Vessel sizing, rack choice,
          and how to handle a hot pan of fat are covered in the{" "}
          <InlineConversionLink placement="whole_roast_inline_roasting_pan">
            roasting pan guide
          </InlineConversionLink>
          .
        </p>
        <p>
          For a simple roast, use a steady 350°F (177°C). The{" "}
          <InlineConversionLink placement="whole_roast_inline_planner">
            cooking-time planner
          </InlineConversionLink>{" "}
          estimates oven time for fully thawed, unstuffed, 4–6 lb ducks at that
          temperature. For the two-stage method below, start at 325°F (163°C) to
          render the fat, then raise the heat to crisp the skin. The 350°F timing
          chart does not apply to the two-stage method.
        </p>
        <p className="text-sm text-muted-foreground">
          Drain the tray of rendered fat once or twice through the roast — carefully, with the
          bird held back with tongs or a second pair of hands — so it doesn't smoke or spatter
          once it gets hot enough to shimmer.
        </p>
        <ModuleImpression
          placement={MODULE_PLACEMENTS.wholeRoastProbe}
          moduleType="commerce_cards"
          destinationType="merchant"
          intent="temperature_verification"
        >
          <ReaderPurchaseOption
            placement="reader_roast_leave_in_probe"
            note="A wired probe can track the roast while the oven is shut. Before serving, check the breast, thigh and wing separately with a thermometer; one leave-in reading is not enough."
            label="Check the TP16 oven probe on Amazon"
          />
        </ModuleImpression>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Choosing between a cable and a cordless probe?{" "}
          <InlineConversionLink placement="whole_roast_inline_probe_field_note">
            Read the wireless vs. wired decision before buying.
          </InlineConversionLink>
        </p>
      </Section>

      <StepList
        steps={[
          {
            title: "Dry, trim and season",
            body: "Pat the bird dry, trim excess neck and cavity fat, prick or score the fat cap, and season the cavity and skin generously with salt.",
          },
          {
            title: "Rack over a deep tray",
            body: "Place breast-side up on a rack set inside a roasting tray deep enough to catch rendering fat.",
          },
          {
            title: "Low render",
            body: "Roast at 325°F (163°C) until the fat cap visibly softens and starts rendering.",
            watchFor: "A tray filling faster than expected — drain it rather than letting it approach the rim.",
          },
          {
            title: "Hot finish",
            body: "Raise the oven to 425–450°F (218–232°C) to brown and crisp the skin. Use the thermometer checks below rather than a fixed finish time.",
          },
          {
            title: "Check temperature in three places",
            body: "Probe the innermost thigh and wing and the thickest part of the breast, avoiding bone. All three must reach at least 165°F (73.9°C) before you take the bird out of the oven.",
          },
          {
            title: "Rest",
            body: "Rest the whole bird 15–20 minutes, loosely tented, before carving. Internal temperature will continue to climb slightly during this time.",
          },
          {
            title: "Carve and save",
            body: "Carve legs and breasts, pour off and strain the rendered fat once cool enough to handle, and keep the carcass for stock.",
          },
        ]}
      />

      <SafetyNote>
        <p>
          A whole duck's legs and thighs are dense, well-worked muscle and can become more tender
          above the safety minimum. Don't estimate doneness by juice colour or time alone: confirm
          at least 165°F (73.9°C) in the innermost thigh and wing and the thickest part of the
          breast, avoiding bone.
        </p>
      </SafetyNote>

      <QuackFix
        title="Quack Fix: whole duck"
        intro="Four problems that show up on almost every first attempt, and what to do about each."
        items={[
          {
            symptom: "Skin is soft or flabby, not crisp",
            cause: "The bird went into the oven with wet skin, or the fat cap never fully rendered before the hot finish.",
            fixNow: "Run the tray under the broiler for a few minutes, watching closely, to finish crisping.",
            prevent: "Dry uncovered in the fridge overnight and don't skip the low-render stage.",
          },
          {
            symptom: "Breast meat is dry by the time legs are done",
            cause: "A single flat internal temperature target ignores that breast and thigh cook at different rates.",
            fixNow: "Nothing recovers dry breast meat; slice thin and serve with a sauce to compensate.",
            prevent: "If the breast is heating faster than the legs, tent it with foil partway through. Keep roasting until the thigh, wing and breast all reach the safe minimum.",
          },
          {
            symptom: "Legs are still pink or tough at the thigh joint near the bone",
            cause: "The joint area cooks slower than the surrounding flesh and the probe missed the true thickest point.",
            fixNow: "If any of the three spots is below 165°F (73.9°C), continue roasting and recheck until all three meet the minimum.",
            prevent: "Probe close to but not touching the bone, and check both legs — they don't always finish evenly.",
          },
          {
            symptom: "Oven is smoking",
            cause: "Rendered fat has overflowed the tray or is scorching on a hot pan surface.",
            fixNow: "Lower the oven temperature no further than 325°F (163°C), carefully drain the tray, and ventilate the kitchen.",
            prevent: "Use a tray with real depth and drain it once mid-roast rather than letting fat accumulate.",
          },
        ]}
      />

      <UseTheWholeDuck
        items={[
          {
            part: "Rendered fat",
            use: "Strain into a clean jar once cooled to warm; it keeps refrigerated for weeks and is the base for roast potatoes, confit and much more.",
            to: "/learn/how-to-render-duck-fat",
            linkLabel: "How to render and store duck fat",
          },
          {
            part: "Carcass and trim",
            use: "Simmer with aromatics for a rich stock — don't discard it after carving.",
            to: "/learn/how-to-carve-a-duck",
            linkLabel: "Carve for clean portions first",
          },
        ]}
      />

      <ThanksgivingHubLink
        placement={THANKSGIVING_INBOUND_PLACEMENTS.wholeRoastMethod}
        className="mt-10"
      >
        Roasting this for a holiday puts the same method inside a much tighter calendar — order
        date, thaw days, one oven and a table waiting. The dated version is our
      </ThanksgivingHubLink>

      <ModuleImpression
        placement={MODULE_PLACEMENTS.wholeRoastBuying}
        moduleType="decision_fork"
        destinationType="internal"
      >
        <ConversionPaths
          sourcePath="/cook/whole-roast-duck"
          eyebrow="Before you order"
          heading="Buying the bird for this roast"
          intro="A whole duck of the right weight, and a pan that gives the fat somewhere to go."
        />
      </ModuleImpression>

      <FaqList items={FAQ} />

      <div className="mt-14">
        <NewsletterSignup id="field-guide" interest="whole-duck" />
      </div>

      <ModuleImpression
        placement={MODULE_PLACEMENTS.wholeRoastDecision}
        moduleType="decision_fork"
        destinationType="internal"
      >
        <DecisionNextSteps
          intro="A whole-duck roast puts different demands on your kitchen than a breast does."
          items={[
            { to: "/gear/best-thermometer-for-duck", placement: "whole_roast_decision_thermometer", label: "Best thermometer for duck", why: "A long roast rewards continuous monitoring over opening the oven every twenty minutes." },
            { to: "/buy/where-to-buy-duck-online", placement: "whole_roast_decision_sourcing", label: "Where to buy duck online", why: "Whole birds vary by breed, and breed changes fat yield and timing." },
          ]}
        />
      </ModuleImpression>

      <RelatedGuides paths={GUIDE.related} />
    </ArticleShell>
  );
}
