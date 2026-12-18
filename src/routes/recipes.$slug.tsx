import { ReaderPurchaseOption } from "@/components/site/ReaderPurchaseOption";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArticleShell,
  Callout,
  DataTable,
  FaqList,
  Section,
  StepList,
} from "@/components/site/ArticleShell";
import { DisclosureBanner, ShopThisGuide } from "@/components/site/Commerce";
import { AirFryerMethodCompare } from "@/components/site/AirFryerMethodCompare";
import { NewsletterSignup } from "@/components/site/NewsletterSignup";
import { ModuleImpression } from "@/components/site/ModuleImpression";
import { MODULE_PLACEMENTS } from "@/lib/impression-events";
import {
  AIR_FRYER_INBOUND_PLACEMENTS,
  AIR_FRYER_NEWSLETTER_PLACEMENT,
} from "@/data/air-fryer-inbound";
import { AirFryerRecipeLink } from "@/components/site/AirFryerRecipeLink";
import { RecipeConversionPaths } from "@/components/site/ConversionPaths";
import { CommercialLink } from "@/components/site/CommercialLink";
import { DuckFatDecision } from "@/components/site/DuckFatDecision";
import { Photograph } from "@/components/site/Photograph";
import { PHOTO_SIZES } from "@/lib/photo-sources";
import { DuckConfidenceCard } from "@/components/site/DuckConfidenceCard";
import { QuackFix } from "@/components/site/QuackFix";
import { AnswerFirst } from "@/components/site/AnswerFirst";
import { RecipeTrustBox } from "@/components/site/RecipeTrustBox";
import { RelatedGuides } from "@/components/site/RelatedGuides";
import { SafetyNote } from "@/components/site/SafetyNote";
import { SourceNotes } from "@/components/site/SourceNotes";
import { UseTheWholeDuck } from "@/components/site/UseTheWholeDuck";
import {
  recipeContentBySlug,
  recipeBySlug,
  recipeNeedsDuckFat,
  recipePath,
} from "@/data/recipe-content";
import { RECIPE_CONVERSION_SLUGS } from "@/data/conversion-paths";
import { formatMinutes, isoDuration, totalTimeMinutes } from "@/data/recipes";
import { DuckBreastJourney } from "@/components/site/DuckBreastJourney";
import {
  breadcrumbSchema,
  faqSchema,
  ldScript,
  pageMeta,
  recipeSchema,
} from "@/lib/seo";
import { ThanksgivingHubLink } from "@/components/site/ThanksgivingPlan";
import { THANKSGIVING_INBOUND_PLACEMENTS } from "@/data/thanksgiving-hub";

export const Route = createFileRoute("/recipes/$slug")({
  loader: ({ params }) => {
    const recipe = recipeBySlug(params.slug);
    const content = recipeContentBySlug(params.slug);
    if (!recipe || !content) throw notFound();
    return { slug: params.slug };
  },
  head: ({ params }) => {
    const recipe = recipeBySlug(params.slug);
    const content = recipeContentBySlug(params.slug);
    if (!recipe || !content) {
      return { meta: [{ title: "Recipe not found" }, { name: "robots", content: "noindex" }] };
    }
    const path = recipePath(recipe.slug);
    const title = `${recipe.name} Recipe: Step by Step | DeliciousDuck`;
    return {
      ...pageMeta({
        title,
        description: recipe.description,
        path,
        ogType: "article",
        image: recipe.image,
      }),
      scripts: [
        ldScript(
          breadcrumbSchema([
            { name: "Home", item: "/" },
            { name: "Recipes", item: "/recipes" },
            { name: recipe.name, item: path },
          ]),
        ),
        ldScript(
          recipeSchema({
            name: recipe.name,
            description: recipe.description,
            image: recipe.image,
            category: recipe.category,
            ...(recipe.cuisine ? { cuisine: recipe.cuisine } : {}),
            prepTime: isoDuration(recipe.prepTimeMinutes),
            cookTime: isoDuration(recipe.cookTimeMinutes),
            totalTime: isoDuration(totalTimeMinutes(recipe)),
            recipeYield: recipe.recipeYield,
            url: path,
            keywords: `${recipe.name}, ${recipe.category}, ${recipe.keyTechnique}`,
            ingredients: content.ingredientGroups.flatMap((g) => g.items),
            instructions: content.steps.map((s) => ({ name: s.title, text: s.body })),
          }),
        ),
        ldScript(faqSchema(content.faq)),
      ],
    };
  },
  component: RecipePage,
  notFoundComponent: RecipeNotFound,
});

function RecipeNotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-24 lg:px-8">
      <h1 className="font-display text-4xl text-foreground">Recipe not found</h1>
      <p className="mt-4 text-base text-muted-foreground">
        That recipe isn&apos;t published yet.{" "}
        <Link to="/recipes" className="text-primary underline underline-offset-4">
          Browse all duck recipes
        </Link>
        .
      </p>
    </div>
  );
}

function RecipePage() {
  const { slug } = Route.useLoaderData();
  const recipe = recipeBySlug(slug)!;
  const content = recipeContentBySlug(slug)!;
  // Duck fat sellers only appear where the ingredients genuinely call for it.
  const needsDuckFat = recipeNeedsDuckFat(slug);
  const path = recipePath(slug);
  const showConversionModule = (RECIPE_CONVERSION_SLUGS as readonly string[]).includes(slug);
  /**
   * When set, every commercial destination is linked exactly once, in the
   * conversion module below the cooking answer: the equipment list stays plain
   * and the sourcing modules are omitted.
   */
  const linksInModuleOnly = Boolean(content.linksInModuleOnly);


  return (
    <ArticleShell
      eyebrow={`Recipe · ${recipe.category}`}
      title={recipe.name}
      intro={content.intro}
      trail={[
        { name: "Recipes", to: "/recipes" },
        { name: recipe.name, to: path },
      ]}
      stats={[
        { label: "Prep", value: formatMinutes(recipe.prepTimeMinutes) },
        { label: "Cook", value: formatMinutes(recipe.cookTimeMinutes) },
        { label: "Total", value: formatMinutes(totalTimeMinutes(recipe)) },
        { label: "Serves", value: recipe.recipeYield.replace(" servings", "") },
        { label: "Level", value: recipe.difficulty },
      ]}
      sidebar={
        <DuckConfidenceCard
          data={{ ...content.confidence, difficulty: recipe.difficulty }}
        />
      }
    >
      <figure className="m-0">
        {/* Recipes are photography-led by site rule: the dish photograph is the
            first culinary visual, never a drawing. It is also the page's largest
            paint, so it loads eagerly with responsive WebP sources. */}
        <Photograph
          src={recipe.image}
          alt={recipe.imageAlt ?? `${recipe.name}, finished and sliced`}
          sizes={PHOTO_SIZES.hero}
          ratio="3/2"
          priority
        />
        {content.imageCaption ? (
          <figcaption className="mt-2 text-xs leading-relaxed text-muted-foreground">
            {content.imageCaption.text}
            {content.imageCaption.to && (
              <>
                {" "}
                <Link
                  to={content.imageCaption.to}
                  className="text-primary underline underline-offset-4"
                >
                  {content.imageCaption.linkLabel ?? "Read the pairing guide"}
                </Link>
                .
              </>
            )}
          </figcaption>
        ) : (
          /* Every hero photo gets a caption: it names what the reader is looking
             at rather than leaving the largest image on the page unlabelled. */
          <figcaption className="mt-2 text-xs leading-relaxed text-muted-foreground">
            {recipe.imageAlt ?? `${recipe.name}, finished and ready to serve`}
          </figcaption>
        )}
      </figure>

      {/* Summarises the method already set out below, for readers (and answer
          engines) that want the short version before the full recipe. */}
      {content.answerFirst ? <AnswerFirst answer={content.answerFirst} /> : null}

      <RecipeTrustBox
        recipe={recipe}
        {...(content.guidanceNote ? { guidanceNote: content.guidanceNote } : {})}
      />

      <Section id="ingredients" heading="Ingredients">
        {content.ingredientGroups.map((group) => (
          <div key={group.heading}>
            <h3 className="font-display text-lg text-foreground">{group.heading}</h3>
            <ul className="mt-3 space-y-2 border-l-2 border-primary/20 pl-5">
              {group.items.map((item) => (
                <li key={item} className="text-base leading-[1.7] text-foreground/85">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="text-sm text-muted-foreground">
          Cooking for a different number?{" "}
          <Link to="/tools/recipe-scaler" className="text-primary underline underline-offset-4">
            Scale the quantities
          </Link>{" "}
          rather than guessing — fat and salt do not scale linearly with guest count.
        </p>
        {slug === "duck-fat-roasted-potatoes" && (
          <aside aria-label="Buying duck fat" className="rounded-sm border border-border bg-cream p-4">
            <p className="text-sm leading-relaxed text-foreground">
              Making one tray? A small jar is enough. If you roast with duck fat regularly or also
              make confit, the US Wellness Meats quart is a bulk option.
            </p>
            <div className="mt-3">
              <DisclosureBanner compact />
            </div>
            <CommercialLink
              id="us-wellness-duck-fat"
              placement="potato_recipe_bulk_duck_fat"
              label="Shop the duck fat quart"
              className="mt-3"
            />
          </aside>
        )}
      </Section>

      <Section id="equipment" heading="Equipment that matters">
        <ul className="space-y-4">
          {content.equipment.map((item) => (
            <li key={item.label} className="border-t border-border pt-4">
              <h3 className="font-display text-lg text-foreground">{item.label}</h3>
              <p className="mt-1 text-base leading-[1.7] text-foreground/85">{item.why}</p>
              {item.to && !linksInModuleOnly && (
                <Link
                  to={item.to}
                  className="mt-2 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-primary underline-offset-4 hover:underline"
                >
                  {item.linkLabel ?? "Read the buying guide"}
                </Link>
              )}
            </li>
          ))}
        </ul>
        {slug === "roasted-whole-duck" && (
          <ReaderPurchaseOption
            placement="reader_roast_recipe_pan_rack"
            note="Use a deep roasting pan and rack you already own if they fit. If buying, check the inside dimensions, pan depth and both pieces’ oven ratings for the recipe’s hottest step."
            label="Browse roasting pans with racks on Amazon"
          />
        )}
        {slug === "duck-leg-confit" && (
          <ReaderPurchaseOption
            placement="reader_confit_recipe_dutch_oven"
            note="Your existing deep oven-safe pot may be fine. If buying a Dutch oven for confit, choose one that fits the legs snugly in one layer; an oversized pot takes more fat."
            label="Browse enameled Dutch ovens on Amazon"
          />
        )}
        {slug === "duck-a-lorange" && (
          <ReaderPurchaseOption
            placement="reader_orange_recipe_saucepan"
            note="A heavy-bottomed saucepan gives you more margin when the caramel starts to darken. Use the one you own; if replacing it, look for a light stainless interior so you can see the color change."
            label="Browse heavy-bottomed saucepans on Amazon"
          />
        )}
      </Section>

      {showConversionModule && !linksInModuleOnly && (
        // One impression for the whole recipe equipment/sourcing module — the
        // honest denominator for the per-link internal_conversion_click events
        // inside it, never one impression per child link.
        <ModuleImpression
          placement={MODULE_PLACEMENTS.recipeEquipment}
          moduleType="recipe_equipment"
          destinationType="internal"
        >
          <RecipeConversionPaths
            slug={slug}
            equipment={content.equipment}
            sourcing={content.sourcing}
          />
        </ModuleImpression>
      )}


      <Section id="before-you-start" heading="Before you start">
        {content.before.map((block) => (
          <div key={block.heading}>
            <h3 className="font-display text-lg text-foreground">{block.heading}</h3>
            <p className="mt-1.5 text-base leading-[1.75] text-foreground/85">{block.body}</p>
          </div>
        ))}
      </Section>

      <Section id="method" heading="Method, step by step">
        <StepList steps={content.steps} />
      </Section>

      <Section id="temperatures" heading="Temperatures and timings">
        <DataTable
          caption={content.temperatures.caption}
          columns={content.temperatures.columns}
          rows={content.temperatures.rows}
        />
        <Callout label={content.verifyNote?.label ?? "Verify, don't trust"} tone="gold">
          <p>
            {content.verifyNote?.body ??
              "Every number here is a starting range, not a guarantee. Bird size, oven calibration and starting temperature all move the finish line — a thermometer is the only thing that tells you where you actually are."}
          </p>
        </Callout>
      </Section>

      {content.sourceIds.length > 0 && (
        <div className="mt-16">
          <SafetyNote />
        </div>
      )}

      <QuackFix
        items={content.quackFix}
        intro="The four ways this recipe usually goes wrong, what to do about it mid-cook, and how to stop it happening again."
      />

      {slug === "air-fryer-duck-breast" && (
        <>
          <AirFryerMethodCompare />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Deciding whether to cook both breasts in one batch?{" "}
            <Link to="/gear/field-notes/$slug" params={{ slug: "five-quart-air-fryer-for-duck" }} className="text-primary underline underline-offset-4">
              Check the basket fit before you start.
            </Link>
          </p>
          <div className="mt-16">
            <NewsletterSignup id={AIR_FRYER_NEWSLETTER_PLACEMENT} interest="duck-breast" />
          </div>
        </>
      )}


      {slug === "pan-seared-duck-breast" && (
        <DuckBreastJourney
          id="cluster-from-the-recipe"
          title="The pages behind this recipe"
          intro="Everything that explains, troubleshoots, or equips this cook — in the order it usually matters."
          placement="recipe_pathway"
          variant="grouped"
          excludePath="/recipes/pan-seared-duck-breast"
        />
      )}

      <UseTheWholeDuck
        items={content.leftovers}
        {...(content.leftoversHeading ? { heading: content.leftoversHeading } : {})}
        {...(content.leftoversIntro ? { intro: content.leftoversIntro } : {})}
      />

      {!linksInModuleOnly && (
        <ShopThisGuide items={content.sourcing} intro="Where to source what this recipe needs." />
      )}

      {!linksInModuleOnly && (
        <Callout label="Where to buy what this recipe needs">
          <p>
            Which sellers currently stock which cut changes week to week, so we send you to the
            sourcing guide rather than a single shop. It compares the duck sellers whose catalogues
            list cuts by name, and says plainly which links earn us anything.{" "}
            <Link
              to="/buy/where-to-buy-duck-online"
              className="text-primary underline underline-offset-4"
            >
              Where to buy duck online
            </Link>
            .
            {needsDuckFat ? (
              <>
                {" "}
                This recipe also calls for rendered duck fat, which is a separate shopping problem —{" "}
                <Link
                  to="/buy/duck-fat-buying-guide"
                  className="text-primary underline underline-offset-4"
                >
                  the duck fat buying guide
                </Link>{" "}
                covers formats, quantities, and where to buy it.
              </>
            ) : null}
          </p>
        </Callout>
      )}

      {slug === "roasted-whole-duck" && (
        <ThanksgivingHubLink
          placement={THANKSGIVING_INBOUND_PLACEMENTS.roastedWholeDuckRecipe}
          className="mt-10"
        >
          Cooking this bird for Thanksgiving? The recipe is the easy part; the calendar is not.
          Order date, thaw days, a single-oven order of play and a printable checklist live in our
        </ThanksgivingHubLink>
      )}

      {slug === "duck-fat-roasted-potatoes" && (
        <ThanksgivingHubLink
          placement={THANKSGIVING_INBOUND_PLACEMENTS.duckFatPotatoes}
          className="mt-10"
        >
          On a holiday table these are best roasted earlier in the day and re-crisped while the bird
          rests, which is exactly how they are scheduled in our
        </ThanksgivingHubLink>
      )}

      <DuckFatDecision sourcePath={path} />

      {slug === "pan-seared-duck-breast" && (
        <AirFryerRecipeLink
          placement={AIR_FRYER_INBOUND_PLACEMENTS.panSearedRecipe}
          className="mt-10"
        >
          Want the same result without an open pan spitting fat across the hob? The tradeoffs are
          real, and they are laid out in
        </AirFryerRecipeLink>
      )}

      <FaqList items={content.faq} />

      {showConversionModule && linksInModuleOnly && (
        <RecipeConversionPaths
          slug={slug}
          equipment={content.equipment}
          sourcing={content.sourcing}
        />
      )}

      <RelatedGuides
        paths={content.related}
        intro="The technique guides and calculators behind this recipe."
      />


      <SourceNotes ids={content.sourceIds} />
    </ArticleShell>
  );
}
