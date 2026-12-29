/**
 * DEL-12 — commercial internal-link conversion paths.
 *
 * The placement map for *internal* conversion links: cornerstone technique,
 * temperature and troubleshooting pages pointing at the single best matching
 * commercial guide, and commercial guides pointing back at the editorial pages
 * that explain why an item matters.
 *
 * Hard rules (do not relax):
 * - Destinations are INTERNAL routes that already exist in `src/routes`. No
 *   merchant URLs, tracking parameters, prices, ratings, availability claims,
 *   testimonials, or testing/endorsement claims live here.
 * - Every row carries a stable, descriptive `placement` id so the click event
 *   joins cleanly with the existing `commercial_page_view` / `affiliate_click`
 *   reporting on the destination route.
 * - Anchor text is specific and honest: it names the page it goes to and never
 *   asserts a "best" claim beyond the destination guide's own title.
 */

import { RECIPE_CONTENT } from "@/data/recipe-content";
import { duckFatDecisionPlacementIds } from "@/data/duck-fat-decision";
import { homepagePlacementIds } from "@/data/homepage-intent";
import { homeAnnouncementPlacementIds } from "@/data/homepage-announcement";
import { thanksgivingHubPlacementIds } from "@/data/thanksgiving-hub";
import { airFryerPlacementIds } from "@/data/air-fryer-inbound";
import { normalisePath, destinationSlug } from "@/lib/duck-breast-cluster";

export const CONVERSION_INTENTS = [
  "equipment",
  "temperature_verification",
  "sourcing",
  "technique_validation",
  /** Owned audience: an internal step toward the first-party Field Guide signup. */
  "audience_signup",
] as const;

export type ConversionIntent = (typeof CONVERSION_INTENTS)[number];

export type ConversionDirection = "cornerstone_to_commercial" | "commercial_to_editorial" | "editorial_to_editorial";

export interface ConversionPath {
  /** Stable, descriptive placement id. Also the analytics `placement`. */
  placement: string;
  /** Route the module renders on. */
  sourcePath: string;
  /** Internal destination route. */
  destination: string;
  intent: ConversionIntent;
  direction: ConversionDirection;
  /** Specific anchor text. Never "click here", never a new superlative. */
  anchor: string;
  /** Why this step helps the reader, in editorial terms. */
  reason: string;
}

/**
 * The placement map. One purposeful step per source page, at most two, so no
 * page turns into a wall of repeated boxes.
 */
export const CONVERSION_PATHS: ConversionPath[] = [
  {
    placement: "taste_guide_to_breast_sourcing",
    sourcePath: "/learn/what-does-duck-taste-like",
    destination: "/buy/where-to-buy-duck-breast-online",
    intent: "sourcing",
    direction: "cornerstone_to_commercial",
    anchor: "Where to buy duck breast online",
    reason:
      "A single skin-on breast is the cheapest way to find out whether you like duck, and most readers cannot buy one locally.",
  },
  {
    placement: "health_guide_to_duck_fat_buying",
    sourcePath: "/learn/is-duck-healthy",
    destination: "/buy/duck-fat-buying-guide",
    intent: "sourcing",
    direction: "cornerstone_to_commercial",
    anchor: "How to choose duck fat worth buying",
    reason:
      "Readers who care about the fat profile usually want a jar of rendered fat before they want a whole bird.",
  },
  {
    placement: "game_plan_to_duck_fat_buying",
    sourcePath: "/tools/duck-game-plan",
    destination: "/buy/duck-fat-buying-guide",
    intent: "sourcing",
    direction: "cornerstone_to_commercial",
    anchor: "How to choose duck fat worth buying",
    reason:
      "The plan calls rendered fat part of the yield on every cut — worth having a jar ready before the fat comes off the pan.",
  },
  {
    placement: "game_plan_to_thermometer_guide",
    sourcePath: "/tools/duck-game-plan",
    destination: "/gear/best-thermometer-for-duck",
    intent: "temperature_verification",
    direction: "cornerstone_to_commercial",
    anchor: "How to choose a thermometer for duck",
    reason:
      "The plan calls doneness by temperature, not colour — a fast, reliable read is what makes that call possible.",
  },
  /* --- cornerstone -> commercial ---------------------------------- */
  {
    placement: "score_breast_to_knife_guide",
    sourcePath: "/learn/how-to-score-duck-breast",
    destination: "/gear/best-knife-for-scoring-duck",
    intent: "equipment",
    direction: "cornerstone_to_commercial",
    anchor: "What to look for in a knife for scoring duck",
    reason:
      "Tip control through a cold fat cap is a blade-geometry problem before it is a technique problem.",
  },
  {
    placement: "whole_duck_timing_to_sourcing_guide",
    sourcePath: "/learn/whole-duck-cooking-time",
    destination: "/buy/where-to-buy-duck-online",
    intent: "sourcing",
    direction: "cornerstone_to_commercial",
    anchor: "Find a whole duck of the right weight",
    reason: "If you still need the bird, compare sellers and leave enough time for delivery and refrigerator thawing.",
  },
  {
    placement: "whole_duck_timing_to_roasting_pan_guide",
    sourcePath: "/learn/whole-duck-cooking-time",
    destination: "/gear/best-roasting-pan-for-duck",
    intent: "equipment",
    direction: "cornerstone_to_commercial",
    anchor: "Check your roasting pan and rack",
    reason: "Use a deep pan and a stable rack you already own if they fit the bird and oven.",
  },
  {
    placement: "whole_duck_timing_to_thermometer_guide",
    sourcePath: "/learn/whole-duck-cooking-time",
    destination: "/gear/best-thermometer-for-duck",
    intent: "temperature_verification",
    direction: "cornerstone_to_commercial",
    anchor: "How to choose a thermometer for whole duck",
    reason:
      "Every range on this page is a planning estimate; confirm at least 165°F (73.9°C) in the thigh, wing and breast before taking the bird out.",
  },
  {
    placement: "thaw_duck_to_sourcing_guide",
    sourcePath: "/learn/how-to-thaw-duck",
    destination: "/buy/where-to-buy-duck-online",
    intent: "sourcing",
    direction: "cornerstone_to_commercial",
    anchor: "Where to buy duck online, and what to check on arrival",
    reason:
      "Thaw planning starts with how the bird was shipped and what state it was in when it reached your fridge.",
  },
  /* --- high-intent feeders -> /buy/where-to-buy-duck-online -------- */
  {
    placement: "whole_roast_duck_to_sourcing_guide",
    sourcePath: "/cook/whole-roast-duck",
    destination: "/buy/where-to-buy-duck-online",
    intent: "sourcing",
    direction: "cornerstone_to_commercial",
    anchor: "Compare online duck sellers",
    reason:
      "A whole bird of the right weight is the one decision you make before the oven goes on.",
  },
  {
    placement: "whole_roast_duck_to_roasting_pan_guide",
    sourcePath: "/cook/whole-roast-duck",
    destination: "/gear/best-roasting-pan-for-duck",
    intent: "equipment",
    direction: "cornerstone_to_commercial",
    anchor: "Check your pan fits the bird",
    reason: "Rendered fat needs somewhere to go, and a crowded pan steams the skin.",
  },
  {
    placement: "choose_duck_to_sourcing_guide",
    sourcePath: "/buy/how-to-choose-duck",
    destination: "/buy/where-to-buy-duck-online",
    intent: "sourcing",
    direction: "cornerstone_to_commercial",
    anchor: "Compare online duck sellers",
    reason: "Once you know what to look for, this is where to find it listed by the cut.",
  },
  {
    placement: "what_cut_to_sourcing_guide",
    sourcePath: "/buy/what-cut-of-duck-to-buy",
    destination: "/buy/where-to-buy-duck-online",
    intent: "sourcing",
    direction: "cornerstone_to_commercial",
    anchor: "Find the right duck for this recipe",
    reason: "Which sellers list the cut you settled on, and which only sell the whole bird.",
  },
  {
    placement: "how_much_duck_to_sourcing_guide",
    sourcePath: "/buy/how-much-duck-per-person",
    destination: "/buy/where-to-buy-duck-online",
    intent: "sourcing",
    direction: "cornerstone_to_commercial",
    anchor: "Compare online duck sellers",
    reason: "Sold weights come in steps, so check what sizes each seller actually ships.",
  },
  {
    placement: "fresh_vs_frozen_to_sourcing_guide",
    sourcePath: "/buy/fresh-vs-frozen-duck",
    destination: "/buy/where-to-buy-duck-online",
    intent: "sourcing",
    direction: "cornerstone_to_commercial",
    anchor: "Compare online duck sellers",
    reason: "Almost everything shipped arrives frozen; here is who ships what, and how.",
  },
  {
    placement: "thanksgiving_to_sourcing_guide",
    sourcePath: "/learn/duck-vs-turkey-thanksgiving",
    destination: "/buy/where-to-buy-duck-online",
    intent: "sourcing",
    direction: "cornerstone_to_commercial",
    anchor: "Compare online duck sellers",
    reason: "Holiday duck is a planning step, not a last-minute one — order early enough to thaw.",
  },

  /* --- breast and skin technique ----------------------------------- */
  {
    placement: "cook_breast_to_sourcing_guide",
    sourcePath: "/cook/how-to-cook-duck-breast",
    destination: "/buy/where-to-buy-duck-online",
    intent: "sourcing",
    direction: "cornerstone_to_commercial",
    anchor: "Find the right duck for this recipe",
    reason: "Breast with the fat cap intact and the cut named makes scoring depth predictable.",
  },
  {
    placement: "crisp_skin_to_pan_guide",
    sourcePath: "/learn/why-duck-skin-isnt-crispy",
    destination: "/gear/best-pan-for-duck-breast",
    intent: "equipment",
    direction: "cornerstone_to_commercial",
    anchor: "When the pan is the actual problem",
    reason: "Work through the technique fixes first; a few of these are genuinely equipment.",
  },

  /* --- temperature and doneness ----------------------------------- */
  {
    placement: "breast_doneness_to_thermometer_guide",
    sourcePath: "/learn/duck-breast-temperature-doneness",
    destination: "/gear/best-thermometer-for-duck",
    intent: "temperature_verification",
    direction: "cornerstone_to_commercial",
    anchor: "How to choose a thermometer for duck",
    reason: "The pull window here is narrow enough that a slow reading costs you doneness.",
  },
  {
    placement: "doneness_guide_to_thermometer_guide",
    sourcePath: "/tools/duck-doneness-guide",
    destination: "/gear/best-thermometer-for-duck",
    intent: "temperature_verification",
    direction: "cornerstone_to_commercial",
    anchor: "How to choose a thermometer for duck",
    reason: "Every number on this page assumes a probe you can trust to read quickly.",
  },

  /* --- leg, confit and duck fat ----------------------------------- */
  {
    placement: "confit_to_sourcing_guide",
    sourcePath: "/cook/duck-leg-confit",
    destination: "/buy/where-to-buy-duck-online",
    intent: "sourcing",
    direction: "cornerstone_to_commercial",
    anchor: "Find the right duck for this recipe",
    reason: "Confit wants legs sold as legs, not jointed from a whole bird you also have to roast.",
  },
  {
    placement: "confit_to_duck_fat_guide",
    sourcePath: "/cook/duck-leg-confit",
    destination: "/buy/duck-fat-buying-guide",
    intent: "sourcing",
    direction: "cornerstone_to_commercial",
    anchor: "Need rendered duck fat?",
    reason: "Submerging legs takes more fat than one bird gives you, so plan the format first.",
  },
  {
    placement: "render_fat_to_duck_fat_guide",
    sourcePath: "/learn/how-to-render-duck-fat",
    destination: "/buy/duck-fat-buying-guide",
    intent: "sourcing",
    direction: "cornerstone_to_commercial",
    anchor: "See the duck-fat buying guide",
    reason: "If rendering your own is not worth the hour today, this covers formats and labels.",
  },
  {
    placement: "use_duck_fat_to_duck_fat_guide",
    sourcePath: "/cook/ways-to-use-duck-fat",
    destination: "/buy/duck-fat-buying-guide",
    intent: "sourcing",
    direction: "cornerstone_to_commercial",
    anchor: "Need rendered duck fat?",
    reason: "Roast potatoes and confit run through a jar faster than most cooks expect.",
  },
  {
    placement: "fat_vs_butter_to_duck_fat_guide",
    sourcePath: "/ingredients/duck-fat-vs-butter-oil",
    destination: "/buy/duck-fat-buying-guide",
    intent: "sourcing",
    direction: "cornerstone_to_commercial",
    anchor: "See the duck-fat buying guide",
    reason: "Formats, label terms, and how long an opened jar realistically keeps.",
  },
  {
    placement: "fat_substitution_to_duck_fat_guide",
    sourcePath: "/tools/duck-fat-substitution-calculator",
    destination: "/buy/duck-fat-buying-guide",
    intent: "sourcing",
    direction: "cornerstone_to_commercial",
    anchor: "Need rendered duck fat?",
    reason: "Buy the size that matches the amount you just worked out, not the cheapest per gram.",
  },
  {
    placement: "fat_substitution_to_potatoes_recipe",
    sourcePath: "/tools/duck-fat-substitution-calculator",
    destination: "/recipes/duck-fat-roasted-potatoes",
    intent: "technique_validation",
    direction: "commercial_to_editorial",
    anchor: "See the swap in a real recipe: duck fat roasted potatoes",
    reason:
      "The clearest test of whether duck fat earns its place, and how much a tray actually takes.",
  },
  {
    placement: "duck_fat_guide_to_potatoes_recipe",
    sourcePath: "/buy/duck-fat-buying-guide",
    destination: "/recipes/duck-fat-roasted-potatoes",
    intent: "technique_validation",
    direction: "commercial_to_editorial",
    anchor: "The use case that decides the size: duck fat roasted potatoes",
    reason:
      "One tray takes about 90 g, which makes sizing a jar or tub a concrete decision rather than a guess.",
  },
  {
    placement: "render_fat_to_potatoes_recipe",
    sourcePath: "/learn/how-to-render-duck-fat",
    destination: "/recipes/duck-fat-roasted-potatoes",
    intent: "technique_validation",
    direction: "commercial_to_editorial",
    anchor: "Put the jar to work: duck fat roasted potatoes",
    reason: "The first thing worth cooking with fat you have just rendered and strained.",
  },

  {
    placement: "serving_calculator_to_sourcing_guide",
    sourcePath: "/tools/whole-duck-serving-calculator",
    destination: "/buy/where-to-buy-duck-online",
    intent: "sourcing",
    direction: "cornerstone_to_commercial",
    anchor: "Where to buy a duck of the weight you just worked out",
    reason:
      "Sold weights come in steps, so it helps to know which suppliers carry which sizes before you order.",
  },

  {
    placement: "serving_calculator_to_cooking_time_planner",
    sourcePath: "/tools/whole-duck-serving-calculator",
    destination: "/tools/duck-cooking-time-planner",
    intent: "technique_validation",
    direction: "editorial_to_editorial",
    anchor: "Plan the roasting time for your bird",
    reason: "Enter the actual weight of one fully thawed, unstuffed 4–6 lb duck at 350°F. Weight is not carried over. Do not enter the combined weight of multiple birds; the planner does not model a crowded oven.",
  },

  /* --- timing planner -> roast readiness --------------------------- */
  {
    placement: "whole_duck_planner_to_sourcing_guide",
    sourcePath: "/tools/duck-cooking-time-planner",
    destination: "/buy/where-to-buy-duck-online",
    intent: "sourcing",
    direction: "cornerstone_to_commercial",
    anchor: "Find a whole duck of the right weight",
    reason: "If you haven't bought the bird, check the seller's available weights and allow time to thaw it in the refrigerator.",
  },
  {
    placement: "whole_duck_planner_to_roasting_pan_guide",
    sourcePath: "/tools/duck-cooking-time-planner",
    destination: "/gear/best-roasting-pan-for-duck",
    intent: "equipment",
    direction: "cornerstone_to_commercial",
    anchor: "Check your roasting pan and rack",
    reason: "Use what you already own if the bird and rack fit comfortably and the pan has room for rendered fat.",
  },
  {
    placement: "whole_duck_planner_to_thermometer_guide",
    sourcePath: "/tools/duck-cooking-time-planner",
    destination: "/gear/best-thermometer-for-duck",
    intent: "temperature_verification",
    direction: "cornerstone_to_commercial",
    anchor: "Choose a thermometer for the safety checks",
    reason: "Use a reliable food thermometer to confirm at least 165°F (74°C) in the thigh, wing and breast before removing the bird.",
  },

  /* --- commercial -> editorial ------------------------------------ */
  {
    placement: "thermometer_guide_to_whole_duck_timing",
    sourcePath: "/gear/best-thermometer-for-duck",
    destination: "/learn/whole-duck-cooking-time",
    intent: "technique_validation",
    direction: "commercial_to_editorial",
    anchor: "Whole-duck timing ranges and where to probe",
    reason: "See what a probe is for on a whole bird before deciding which one you need.",
  },
  {
    placement: "thermometer_guide_to_breast_doneness",
    sourcePath: "/gear/best-thermometer-for-duck",
    destination: "/learn/duck-breast-temperature-doneness",
    intent: "temperature_verification",
    direction: "commercial_to_editorial",
    anchor: "Duck breast pull temperatures and carryover",
    reason: "The few-degree window this equipment exists to hit, explained first.",
  },
  {
    placement: "knife_guide_to_scoring_technique",
    sourcePath: "/gear/best-knife-for-scoring-duck",
    destination: "/learn/how-to-score-duck-breast",
    intent: "technique_validation",
    direction: "commercial_to_editorial",
    anchor: "How to score a duck breast, step by step",
    reason: "The cut this blade has to make, so you can judge the shape you need.",
  },
  {
    placement: "sourcing_guide_to_thawing",
    sourcePath: "/buy/where-to-buy-duck-online",
    destination: "/learn/how-to-thaw-duck",
    intent: "technique_validation",
    direction: "commercial_to_editorial",
    anchor: "How to thaw duck safely, with timings by weight",
    reason: "Most mail-order duck arrives frozen, so plan the thaw before you plan the dinner.",
  },

  /* --- breast sourcing guide -> "Cook what you buy" ----------------
     One tracked module on that page, one row per intended destination:
     recipe, technique, temperature, pan, thermometer. Thawing stays an
     ordinary prose citation in the arrival section, not a sixth CTA. ------- */
  {
    placement: "breast_sourcing_to_pan_seared_recipe",
    sourcePath: "/buy/where-to-buy-duck-breast-online",
    destination: "/recipes/pan-seared-duck-breast",
    intent: "technique_validation",
    direction: "commercial_to_editorial",
    anchor: "Pan-seared duck breast, from a cold pan",
    reason: "The cook the skin-on format exists for — read it before you pick a pack.",
  },
  {
    placement: "breast_sourcing_to_breast_method",
    sourcePath: "/buy/where-to-buy-duck-breast-online",
    destination: "/cook/how-to-cook-duck-breast",
    intent: "technique_validation",
    direction: "commercial_to_editorial",
    anchor: "How to cook duck breast, step by step",
    reason: "Scoring, rendering and resting, so the format you order matches the method.",
  },
  {
    placement: "breast_sourcing_to_doneness",
    sourcePath: "/buy/where-to-buy-duck-breast-online",
    destination: "/learn/duck-breast-temperature-doneness",
    intent: "temperature_verification",
    direction: "commercial_to_editorial",
    anchor: "Duck breast pull temperatures and carryover",
    reason: "A thicker breast buys margin — this is the window you are aiming for.",
  },
  {
    placement: "breast_sourcing_to_pan_guide",
    sourcePath: "/buy/where-to-buy-duck-breast-online",
    destination: "/gear/best-pan-for-duck-breast",
    intent: "equipment",
    direction: "commercial_to_editorial",
    anchor: "What to look for in a pan for duck breast",
    reason: "Pack size and pan size have to agree, or the skin steams instead of crisping.",
  },
  {
    placement: "breast_sourcing_to_thermometer_guide",
    sourcePath: "/buy/where-to-buy-duck-breast-online",
    destination: "/gear/best-thermometer-for-duck",
    intent: "equipment",
    direction: "commercial_to_editorial",
    anchor: "How to choose a thermometer for duck",
    reason: "Breast lives in a few-degree window, so the reading is what ends the cook.",
  },

  /* --- breast cornerstones -> breast sourcing guide ---------------- */
  {
    placement: "cook_breast_to_breast_sourcing",
    sourcePath: "/cook/how-to-cook-duck-breast",
    destination: "/buy/where-to-buy-duck-breast-online",
    intent: "sourcing",
    direction: "cornerstone_to_commercial",
    anchor: "Where to buy duck breast online",
    reason: "Skin-on, weight per breast, pack count — the three things worth checking first.",
  },
  {
    placement: "breast_doneness_to_breast_sourcing",
    sourcePath: "/learn/duck-breast-temperature-doneness",
    destination: "/buy/where-to-buy-duck-breast-online",
    intent: "sourcing",
    direction: "cornerstone_to_commercial",
    anchor: "Where to buy duck breast online",
    reason: "A thicker breast is more forgiving of the window — so the format you buy matters.",
  },
  {
    placement: "duck_fat_guide_to_rendering",
    sourcePath: "/buy/duck-fat-buying-guide",
    destination: "/learn/how-to-render-duck-fat",
    intent: "technique_validation",
    direction: "commercial_to_editorial",
    anchor: "How to render duck fat yourself",
    reason: "Worth knowing what an hour of low heat gets you before you buy a tub.",
  },
  {
    placement: "duck_fat_guide_to_uses",
    sourcePath: "/buy/duck-fat-buying-guide",
    destination: "/cook/ways-to-use-duck-fat",
    intent: "technique_validation",
    direction: "commercial_to_editorial",
    anchor: "What to actually do with a jar of duck fat",
    reason: "Match the size you buy to how you plan to cook with it.",
  },
  {
    placement: "pan_guide_to_crisp_skin_troubleshooting",
    sourcePath: "/gear/best-pan-for-duck-breast",
    destination: "/learn/why-duck-skin-isnt-crispy",
    intent: "technique_validation",
    direction: "commercial_to_editorial",
    anchor: "Why duck skin isn't crispy, and what still fixes it",
    reason: "Check whether the pan is genuinely your limiting factor before buying one.",
  },

  /* --- confit vessel cluster --------------------------------------- */
  {
    placement: "gear_index_to_confit_vessel_guide",
    sourcePath: "/gear",
    destination: "/gear/best-dutch-oven-for-duck-confit",
    intent: "equipment",
    direction: "cornerstone_to_commercial",
    anchor: "Cooking confit? Start with vessel fit",
    reason:
      "The legs have to sit in one snug layer under fat, which rules more pots in and out than any brand does.",
  },
  {
    placement: "confit_to_vessel_guide",
    sourcePath: "/cook/duck-leg-confit",
    destination: "/gear/best-dutch-oven-for-duck-confit",
    intent: "equipment",
    direction: "cornerstone_to_commercial",
    anchor: "Will your pot fit the legs in one layer?",
    reason:
      "A snug vessel keeps the legs submerged in less fat; an oversized one quietly doubles what you need.",
  },
  {
    placement: "duck_fat_guide_to_confit_vessel_guide",
    sourcePath: "/buy/duck-fat-buying-guide",
    destination: "/gear/best-dutch-oven-for-duck-confit",
    intent: "equipment",
    direction: "cornerstone_to_commercial",
    anchor: "How your pot changes how much fat you buy",
    reason: "Vessel width sets the volume, so measure before you order a second tub.",
  },
  {
    placement: "render_fat_to_confit_vessel_guide",
    sourcePath: "/learn/how-to-render-duck-fat",
    destination: "/gear/best-dutch-oven-for-duck-confit",
    intent: "equipment",
    direction: "cornerstone_to_commercial",
    anchor: "Choosing a pot for confit",
    reason:
      "Rendered fat goes furthest in a snug, lidded, nonreactive vessel — here is how to judge yours.",
  },
  {
    placement: "confit_vessel_guide_to_confit_method",
    sourcePath: "/gear/best-dutch-oven-for-duck-confit",
    destination: "/cook/duck-leg-confit",
    intent: "technique_validation",
    direction: "commercial_to_editorial",
    anchor: "The confit method, cure to storage",
    reason: "What the vessel has to do, before you decide whether yours already does it.",
  },
  {
    placement: "confit_vessel_guide_to_duck_fat_guide",
    sourcePath: "/gear/best-dutch-oven-for-duck-confit",
    destination: "/buy/duck-fat-buying-guide",
    intent: "sourcing",
    direction: "commercial_to_editorial",
    anchor: "How much rendered fat to buy, and in what format",
    reason: "Once you know your vessel, you can size the fat rather than guess at it.",
  },
];

/**
 * Existing inline editorial links, instrumented separately from the compact
 * conversion modules. Distinct placements distinguish a prose link from a
 * later decision module without changing historical module IDs.
 */
export const INLINE_CONVERSION_PATHS = {
  thaw_to_cook_thermometer_options: {
    sourcePath: "/learn/how-to-thaw-duck",
    destination: "/gear/best-thermometer-for-duck",
    intent: "temperature_verification",
  },
  whole_duck_timing_inline_planner: {
    sourcePath: "/learn/whole-duck-cooking-time",
    destination: "/tools/duck-cooking-time-planner",
    intent: "technique_validation",
  },
  whole_duck_timing_inline_serving: {
    sourcePath: "/learn/whole-duck-cooking-time",
    destination: "/tools/whole-duck-serving-calculator",
    intent: "technique_validation",
  },
  whole_duck_timing_inline_roast_method: {
    sourcePath: "/learn/whole-duck-cooking-time",
    destination: "/cook/whole-roast-duck",
    intent: "technique_validation",
  },
  whole_roast_inline_serving: {
    sourcePath: "/cook/whole-roast-duck",
    destination: "/tools/whole-duck-serving-calculator",
    intent: "technique_validation",
  },
  whole_roast_inline_sourcing: {
    sourcePath: "/cook/whole-roast-duck",
    destination: "/buy/where-to-buy-duck-online",
    intent: "sourcing",
  },
  whole_roast_inline_timing: {
    sourcePath: "/cook/whole-roast-duck",
    destination: "/learn/whole-duck-cooking-time",
    intent: "technique_validation",
  },
  whole_roast_inline_roasting_pan: {
    sourcePath: "/cook/whole-roast-duck",
    destination: "/gear/best-roasting-pan-for-duck",
    intent: "equipment",
  },
  whole_roast_inline_planner: {
    sourcePath: "/cook/whole-roast-duck",
    destination: "/tools/duck-cooking-time-planner",
    intent: "technique_validation",
  },
  whole_roast_inline_probe_field_note: {
    sourcePath: "/cook/whole-roast-duck",
    destination: "/gear/field-notes/wireless-probe-for-whole-duck",
    intent: "temperature_verification",
  },
  whole_roast_decision_thermometer: {
    sourcePath: "/cook/whole-roast-duck",
    destination: "/gear/best-thermometer-for-duck",
    intent: "temperature_verification",
  },
  whole_roast_decision_sourcing: {
    sourcePath: "/cook/whole-roast-duck",
    destination: "/buy/where-to-buy-duck-online",
    intent: "sourcing",
  },
} as const satisfies Record<string, Pick<ConversionPath, "sourcePath" | "destination" | "intent">>;

export type InlineConversionPlacement = keyof typeof INLINE_CONVERSION_PATHS;

/** Slug-safe token: lowercase, `_`-separated, no punctuation. */
function idToken(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

/**
 * Placement id for one rendered recipe conversion link. Deterministic and
 * unique per recipe slug + intent + destination, so every link on a recipe page
 * is separately comparable in reporting.
 */
export function recipePlacementId(
  slug: string,
  intent: "equipment" | "sourcing",
  destination: string,
): string {
  return `recipe_${idToken(slug)}_${intent}_${idToken(destinationSlug(destination))}`;
}

/** Recipe slugs that render the contextual equipment/sourcing pathway. */
export const RECIPE_CONVERSION_SLUGS = [
  "pan-seared-duck-breast",
  "duck-a-lorange",
  "roasted-whole-duck",
  "duck-leg-confit",
  "air-fryer-duck-breast",
] as const;

export function conversionPathsForSource(path: string): ConversionPath[] {
  const normalised = normalisePath(path);
  return CONVERSION_PATHS.filter((p) => p.sourcePath === normalised);
}

export function conversionPathByPlacement(placement: string): ConversionPath | undefined {
  return CONVERSION_PATHS.find((p) => p.placement === placement);
}

/**
 * The exact placement ids a recipe page renders, in render order, derived from
 * the same recipe data the module renders from (de-duplicated by destination,
 * matching the component).
 */
export function recipeConversionPlacements(
  slug: string,
  equipment: { to?: string | undefined }[],
  sourcing: { to: string }[],
): { placement: string; destination: string; intent: "equipment" | "sourcing" }[] {
  const rows = [
    ...equipment
      .filter((item) => Boolean(item.to))
      .map((item) => ({ destination: item.to as string, intent: "equipment" as const })),
    ...sourcing.map((item) => ({ destination: item.to, intent: "sourcing" as const })),
  ].filter(
    (row, index, all) => all.findIndex((other) => other.destination === row.destination) === index,
  );
  return rows.map((row) => ({
    ...row,
    placement: recipePlacementId(slug, row.intent, row.destination),
  }));
}

/**
 * Every placement id the site can emit, including the recipe placements and the
 * duck-fat render/buy/substitute module.
 */
export function allConversionPlacementIds(): string[] {
  return [
    ...CONVERSION_PATHS.map((p) => p.placement),
    ...Object.keys(INLINE_CONVERSION_PATHS),
    ...RECIPE_CONVERSION_SLUGS.flatMap((slug) => {
      const content = RECIPE_CONTENT[slug];
      if (!content) return [];
      return recipeConversionPlacements(slug, content.equipment, content.sourcing).map(
        (row) => row.placement,
      );
    }),
    ...duckFatDecisionPlacementIds(),
    ...homepagePlacementIds(),
    ...homeAnnouncementPlacementIds(),
    ...thanksgivingHubPlacementIds(),
    ...airFryerPlacementIds(),
  ];
}

/* ------------------------------------------------------------------ *
 * Event builder
 * ------------------------------------------------------------------ */

export const CONVERSION_PATH_CLICK_EVENT = "internal_conversion_click";

export interface ConversionPathClickEvent {
  readonly name: typeof CONVERSION_PATH_CLICK_EVENT;
  readonly params: {
    readonly destination_slug: string;
    readonly destination_path: string;
    readonly intent: ConversionIntent;
    readonly placement: string;
    readonly source_path: string;
  };
}

/**
 * Pure builder for an internal conversion-path click. Five stable, PII-free
 * parameters: never an address, token, query string, or full URL.
 */
export function buildConversionPathClickEvent(input: {
  destination: string;
  intent: ConversionIntent;
  placement: string;
  sourcePath?: string | undefined;
}): ConversionPathClickEvent {
  return {
    name: CONVERSION_PATH_CLICK_EVENT,
    params: {
      destination_slug: destinationSlug(input.destination),
      destination_path: normalisePath(input.destination),
      intent: input.intent,
      placement: input.placement,
      source_path: normalisePath(input.sourcePath ?? ""),
    },
  };
}
