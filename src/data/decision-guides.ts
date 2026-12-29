/**
 * Reusable editorial framework for high-intent commercial decision guides.
 *
 * One entry per decision page. The shape is deliberately narrow so future
 * buying guides scale consistently and so the honesty rules are structural
 * rather than something an author has to remember:
 *
 * - `methodology` states what the assessment is actually based on.
 * - `evidenceBasis` states positively what the assessment rests on.
 * - There is no field for a price, rating, review count, ranking score,
 *   discount, commission, stock level, or certification. Do not add one.
 * - Merchant destinations never appear here. Pages render them through the
 *   commercial-link registry (`src/data/commercial-links.ts`) only.
 */

/** "If this is you, choose that" — the scannable answer above the detail. */
export interface QuickPick {
  /** The reader's situation, in their words. */
  situation: string;
  /** The category (never a product model) that fits it. */
  choice: string;
  /** One sentence of mechanism, not marketing. */
  why: string;
}

/** A scannable decision matrix: options across, criteria down. */
export interface DecisionMatrix {
  caption: string;
  /** Column header for the criteria column. */
  criterionLabel: string;
  /** Option column headers, in a stable, non-ranked order. */
  options: string[];
  rows: {
    criterion: string;
    /** One cell per option, same order and length as `options`. */
    values: string[];
  }[];
}

/** "Best for" guidance without an implied ranking. */
export interface BestForEntry {
  option: string;
  forWhom: string;
  notFor: string;
}

export interface DecisionGuideMeta {
  /** Route path this framework belongs to. Must be a published page. */
  path: string;
  /** Plain-language standard the page holds itself to. */
  evaluationStandard: string;
  /** What the assessment is based on. Evidence types only, no claims. */
  methodology: string[];
  /** Positive statement of what the assessment rests on. */
  evidenceBasis: string;
  /** YYYY-MM-DD the editorial content was last reviewed. */
  updated: string;
  /** Byline shown on the page. Matches the Organization author in schema. */
  byline: string;
  /** Who reviewed it, in the site's existing transparency language. */
  quickPicks: QuickPick[];
  bestFor: BestForEntry[];
  matrix: DecisionMatrix;
}

const SOURCING: DecisionGuideMeta = {
  path: "/buy/where-to-buy-duck-online",
  evaluationStandard:
    "We compare sourcing routes, not sellers, on the handful of factors that change what lands in your kitchen: which cuts you can actually get, whether the breed is named, how the bird travels, and what the order commits you to.",
  methodology: [
    "Publicly published catalogue and shipping information from the sellers named on this page, read on the date below.",
    "Duck cooking requirements from our own technique pages — cut-to-method fit and thaw time by weight — plus USDA labelling and handling guidance.",
    "Cold-chain handling and inspection practice that applies to any frozen meat shipment.",
  ],
  evidenceBasis:
    "Published catalogue and shipping information from the sellers named here, read on the date above and weighed against the cut-to-method and thaw-time requirements in our own technique pages. Prices, stock levels, and delivery windows come from the seller's own listing.",
  updated: "2026-08-13",
  byline: "DeliciousDuck Editorial",
  quickPicks: [
    {
      situation: "You want duck breast this week and don't care about breed",
      choice: "Local butcher or specialty grocer",
      why: "No shipping window to plan around, and you can see the fat cap before you pay for it.",
    },
    {
      situation: "You need a specific cut — breast portions, leg quarters, or rendered fat",
      choice: "Mail order from a specialty distributor",
      why: "Named cuts are the thing general retailers stock least consistently.",
    },
    {
      situation: "You care most about how the bird was raised",
      choice: "Farm or farm-direct retailer",
      why: "A producer selling its own birds can answer breed, feed, and processing questions directly.",
    },
    {
      situation: "You're cooking a whole duck for a fixed date",
      choice: "Any route, ordered early enough to thaw",
      why: "A whole bird can need a full day or more in the refrigerator, so the delivery date is not the cooking date.",
    },
  ],
  bestFor: [
    {
      option: "Local butcher",
      forWhom: "Cooks who want to inspect the bird, ask questions in person, and skip shipping entirely.",
      notFor: "Anyone hunting a specific cut a butcher doesn't routinely order.",
    },
    {
      option: "Specialty grocer",
      forWhom: "Convenience buyers who mostly cook breast and want a predictable, repeatable purchase.",
      notFor: "Cooks who need rendered fat, leg quarters, or breed information on the label.",
    },
    {
      option: "Farm / farm-direct",
      forWhom: "Buyers whose first question is about the production method rather than the cut list.",
      notFor: "Anyone who needs a wide cut selection available on demand year-round.",
    },
    {
      option: "Mail-order specialty distributor",
      forWhom: "Cooks shopping by technique who want several duck cuts plus fat in one shipment.",
      notFor: "Last-minute cooking, or small orders where cold-chain shipping dominates the cost.",
    },
  ],
  matrix: {
    caption: "Four sourcing routes compared on the factors that change your cooking",
    criterionLabel: "What you're deciding on",
    options: ["Local butcher", "Specialty grocer", "Farm / farm-direct", "Mail order"],
    rows: [
      {
        criterion: "Cut range",
        values: [
          "Whatever the counter ordered; special requests possible with notice",
          "Usually whole birds and breast only",
          "Narrow, and tied to what the farm processes",
          "Widest — whole, breast, legs, and rendered fat",
        ],
      },
      {
        criterion: "Breed named",
        values: [
          "Ask; the butcher usually knows",
          "Often not stated on the package",
          "Yes, and the farm can explain it",
          "Frequently stated on the product page",
        ],
      },
      {
        criterion: "Fresh or frozen",
        values: ["Often fresh", "Fresh or frozen", "Usually frozen", "Almost always frozen"],
      },
      {
        criterion: "Thaw planning needed",
        values: ["Rarely", "Sometimes", "Yes", "Yes — build in a day or more"],
      },
      {
        criterion: "Shipping and minimums",
        values: [
          "None",
          "None",
          "Cold-chain shipping, often with a minimum",
          "Cold-chain shipping with an order minimum; read checkout, not the product page",
        ],
      },
      {
        criterion: "Traceability",
        values: [
          "As good as the butcher's own supply chain",
          "Usually generic label language",
          "Strongest — one producer, one answer",
          "Varies; look for producer and processing detail, not adjectives",
        ],
      },
      {
        criterion: "Best-fit recipe",
        values: [
          "Pan-seared breast on short notice",
          "A first duck breast, cooked midweek",
          "Whole roast where provenance matters to you",
          "Confit, breast portions, or a multi-cut cooking plan",
        ],
      },
    ],
  },
};

const THERMOMETER: DecisionGuideMeta = {
  path: "/gear/best-thermometer-for-duck",
  evaluationStandard:
    "We compare thermometer types against the three duck cooks that actually stress them — a breast that passes its window in seconds, a whole bird that runs for hours, and a low, slow confit — and describe the specifications that decide each case.",
  methodology: [
    "Published manufacturer specifications and model listings for the TP19H and TP16, alongside category requirements: stated read time, probe dimensions, temperature range, stated accuracy, and water-resistance rating.",
    "The temperature targets and probe placement on our own duck doneness and cooking-time pages.",
    "Standard verification practice any cook can run at home: an ice-bath check and a boiling-water check.",
  ],
  evidenceBasis:
    "Published manufacturer specifications and model listings reviewed October 15, 2026, alongside category requirements — stated read time, probe dimensions, temperature range, stated accuracy, and water resistance — read against the temperature targets on our doneness and cooking-time pages.",
  updated: "2026-10-26",
  byline: "DeliciousDuck Editorial",
  quickPicks: [
    {
      situation: "You mostly cook duck breast",
      choice: "TempPro TP19H instant-read",
      why: "The doneness window on a breast is measured in seconds, and a thin tip doesn't drain the muscle you just cooked.",
    },
    {
      situation: "You roast whole ducks",
      choice: "TempPro TP16 wired probe with an alarm",
      why: "It watches a two-hour cook without you opening the oven, which is what actually costs you heat.",
    },
    {
      situation: "You cook confit or other long, low cooks",
      choice: "Leave-in probe, or a thermometer rated for the oil temperature you hold",
      why: "You're holding a stable low temperature for hours, so continuous monitoring beats repeated spot-checks.",
    },
    {
      situation: "You want one tool for everything",
      choice: "Instant-read, plus an oven thermometer if you suspect your oven lies",
      why: "An instant-read covers every cut; an ambient reading explains cooking times that don't match the recipe.",
    },
  ],
  bestFor: [
    {
      option: "Fast instant-read",
      forWhom: "Breast-first cooks, and anyone who wants one thermometer for all proteins.",
      notFor: "Long unattended roasts — you have to be standing there to use it.",
    },
    {
      option: "Leave-in probe with alarm",
      forWhom: "Whole-duck roasters and confit cooks who want to stop opening the oven door.",
      notFor: "Duck breast, where the probe is usually too thick for a thin cut.",
    },
    {
      option: "Oven / ambient thermometer",
      forWhom: "Anyone whose roasts consistently take longer or shorter than the recipe says.",
      notFor: "Reading the meat — it tells you about the oven, not the duck.",
    },
    {
      option: "Infrared surface thermometer",
      forWhom: "Checking pan surface temperature before the breast goes in.",
      notFor: "Doneness of any kind. It reads a surface, never an internal temperature.",
    },
  ],
  matrix: {
    caption: "Thermometer types compared on what matters when cooking duck",
    criterionLabel: "Specification",
    options: ["Instant-read", "Leave-in probe", "Oven / ambient", "Infrared surface"],
    rows: [
      {
        criterion: "What it answers",
        values: [
          "Internal temperature, right now",
          "Internal temperature, continuously",
          "The oven's real air temperature",
          "Surface temperature of a pan or skin",
        ],
      },
      {
        criterion: "Speed",
        values: [
          "Look for a stated read time in low single-digit seconds",
          "Continuous, so speed is not the constraint",
          "Slow by design — it tracks a settled environment",
          "Effectively instant",
        ],
      },
      {
        criterion: "Probe geometry",
        values: [
          "Thin tip; the thinner the better on a breast",
          "Thicker, cabled or wireless; built to stay put",
          "No probe — it hangs or stands in the oven",
          "No probe at all",
        ],
      },
      {
        criterion: "Accuracy check",
        values: [
          "Ice-bath and boiling-water checks; some models allow user calibration",
          "Same checks; verify each probe separately",
          "Compare against a known-good probe",
          "Hard to verify at home; treat readings as approximate",
        ],
      },
      {
        criterion: "Temperature range to look for",
        values: [
          "Covers fridge-cold through hot-pan territory",
          "Check the probe and cable ratings separately from the display",
          "Covers the full oven range you actually use",
          "Check the stated range covers searing temperatures",
        ],
      },
      {
        criterion: "Waterproofing and cleaning",
        values: [
          "Check the stated rating before rinsing under a tap",
          "Cables are usually the weak point; wipe rather than submerge",
          "Wipe only",
          "Wipe only",
        ],
      },
      {
        criterion: "Duck cook it suits",
        values: [
          "Breast; three-site temperature check before removing a whole bird from heat",
          "Whole roast; confit",
          "Diagnosing whole-roast timing",
          "Pre-heating a pan for the sear",
        ],
      },
    ],
  },
};

const PAN: DecisionGuideMeta = {
  path: "/gear/best-pan-for-duck-breast",
  evaluationStandard:
    "We compare pan materials against the actual sequence a duck breast demands — a long cold-start render, a hot finish, a mid-cook pour-off of hot fat, and often a pan sauce built on the fond — and name the trade-off each material makes.",
  methodology: [
    "Material heat behaviour: thermal mass, conductivity, and how quickly a pan responds when you change the burner.",
    "The requirements of our own duck breast method, crispy-skin troubleshooting, and pan-sauce pages.",
    "Manufacturer-published practicalities: oven-safe temperature, induction compatibility, and care instructions for each material class.",
  ],
  evidenceBasis:
    "Material heat behaviour and manufacturer-published care and oven-safe limits, weighed against what a long render, a hot finish, and a pan sauce each ask of a pan. The comparison is by material category rather than by product.",
  updated: "2026-08-13",
  byline: "DeliciousDuck Editorial",
  quickPicks: [
    {
      situation: "You want the most even, most reliable crisp",
      choice: "Cast iron",
      why: "Its thermal mass barely notices a cold breast landing on it, so the render never stalls.",
    },
    {
      situation: "You want the best all-round compromise",
      choice: "Carbon steel",
      why: "It responds in seconds when the render runs hot, holds fond, and is light enough to pour off fat safely.",
    },
    {
      situation: "A wine, citrus, or fruit pan sauce is part of the plan",
      choice: "Stainless clad",
      why: "It is acid-safe, so you can deglaze in the same pan you seared in without stripping seasoning.",
    },
    {
      situation: "All you own is non-stick",
      choice: "Borrow or buy one of the three above",
      why: "The coating fights both the sustained heat and the fond that the method depends on.",
    },
  ],
  bestFor: [
    {
      option: "Cast iron",
      forWhom: "Cooks who prioritise even, maximum crisp and don't mind a heavy pan.",
      notFor: "Acidic pan sauces, fast heat corrections, or anyone who dislikes lifting weight one-handed.",
    },
    {
      option: "Carbon steel",
      forWhom: "Cooks who want responsiveness and fond in a pan light enough to pour from.",
      notFor: "Anyone unwilling to dry and re-oil it after washing.",
    },
    {
      option: "Stainless clad",
      forWhom: "Sauce-builders and low-maintenance cooks who want dishwasher tolerance.",
      notFor: "Cooks chasing the absolute maximum crisp from a thin, cheap pan.",
    },
    {
      option: "Non-stick",
      forWhom: "Not this method. Keep it for eggs.",
      notFor: "Duck breast — no sustained high heat, and no fond for a sauce.",
    },
  ],
  matrix: {
    caption: "Pan materials compared across the duck breast sequence",
    criterionLabel: "What you're deciding on",
    options: ["Cast iron", "Carbon steel", "Stainless clad", "Non-stick"],
    rows: [
      {
        criterion: "Heat behaviour",
        values: [
          "High mass, very stable, slow to respond",
          "Moderate mass, fast response",
          "Even through the clad core, moderate response",
          "Varies, and not rated for sustained high heat",
        ],
      },
      {
        criterion: "Fat rendering",
        values: [
          "Steadiest render once heated",
          "Strong render with easy mid-cook correction",
          "Good render; watch for hot spots on thin pans",
          "Poor fit — heat ceiling limits the sear",
        ],
      },
      {
        criterion: "Fond for a pan sauce",
        values: ["Yes, but seasoning reacts with acid", "Yes; limit long acidic reductions", "Yes, and acid-safe", "By design, no"],
      },
      {
        criterion: "Size and wall height",
        values: [
          "10–11 in / 25–28 cm skillet fits two breasts; low walls",
          "Similar; sloped-side versions pour best",
          "Available in both skillet and sauté shapes",
          "Common in the right size, wrong material",
        ],
      },
      {
        criterion: "Pouring off hot fat",
        values: [
          "Awkward — heavy, usually no spout",
          "Easiest of the four",
          "Easy; many have a rolled or flared rim",
          "Easy, but you shouldn't be here",
        ],
      },
      {
        criterion: "Weight and oven transfer",
        values: [
          "Heaviest; check you can lift it one-handed hot",
          "Light and oven-friendly",
          "Moderate; confirm the handle's oven rating",
          "Handles are often not oven-rated",
        ],
      },
      {
        criterion: "Induction compatible",
        values: ["Yes", "Yes", "Only if the base is magnetic — check the spec", "Depends on the base"],
      },
      {
        criterion: "Maintenance",
        values: [
          "Dry and re-oil after washing",
          "Dry and re-oil after washing",
          "Dishwasher tolerant",
          "Gentle washing; the coating wears out",
        ],
      },
    ],
  },
};

const DUCK_FAT: DecisionGuideMeta = {
  path: "/buy/duck-fat-buying-guide",
  evaluationStandard:
    "We compare the formats rendered duck fat is sold in, plus rendering your own, on ingredient purity, how much you get, how you store it once opened, and the heat you intend to use it at.",
  methodology: [
    "Label and ingredient-list conventions on retail rendered duck fat: what a single-ingredient label tells you versus a seasoned or blended one.",
    "Our own rendering, storage, and confit pages for keeping windows and quantities.",
    "General fat-handling practice — clean rendering, straining out juices, and judging fat by colour and smell before use.",
  ],
  evidenceBasis:
    "Retail label and ingredient-list conventions on rendered duck fat, read against the storage windows and quantities on our rendering and confit pages. The comparison is by format rather than by brand.",
  updated: "2026-08-13",
  byline: "DeliciousDuck Editorial",
  quickPicks: [
    {
      situation: "You want duck fat for roast potatoes a few times a year",
      choice: "A small jar of plain rendered fat",
      why: "Small formats let you finish the jar inside a sensible keeping window instead of nursing an old one.",
    },
    {
      situation: "You're making confit",
      choice: "A large tub, or render your own from trim",
      why: "Confit needs enough fat to submerge the legs, which is far more than a small jar holds.",
    },
    {
      situation: "You already roast whole ducks",
      choice: "Render your own",
      why: "The trim and pan drippings you are currently throwing away are the same ingredient you'd be buying.",
    },
    {
      situation: "You want one flavour you can control",
      choice: "Plain rendered fat, single ingredient",
      why: "Seasoned or blended fat makes a flavour decision for you in every dish you use it in.",
    },
  ],
  bestFor: [
    {
      option: "Small glass jar",
      forWhom: "Occasional use where finishing it within the keeping window matters.",
      notFor: "Confit or anything needing volume.",
    },
    {
      option: "Large tub or tin",
      forWhom: "Confit, frequent roasting, or a household that cooks with duck fat weekly.",
      notFor: "Anyone who will open it once and forget it at the back of the fridge.",
    },
    {
      option: "Seasoned or blended fat",
      forWhom: "Cooks who want one specific flavoured application and nothing else.",
      notFor: "General-purpose cooking, where the added flavour follows you everywhere.",
    },
    {
      option: "Rendered at home",
      forWhom: "Anyone already cooking whole ducks or breasts with trim to spare.",
      notFor: "Someone who needs a large volume today and has no duck on hand.",
    },
  ],
  matrix: {
    caption: "Duck fat formats compared",
    criterionLabel: "What you're deciding on",
    options: ["Small jar", "Large tub / tin", "Seasoned or blended", "Rendered at home"],
    rows: [
      {
        criterion: "Ingredient purity",
        values: [
          "Read the list — plain fat should be one ingredient",
          "Same check applies; volume doesn't change the label",
          "Contains added aromatics, salt, or other fats by design",
          "Exactly what you put in, and nothing else",
        ],
      },
      {
        criterion: "Volume vs. use",
        values: [
          "Enough for pan cooking and roast vegetables",
          "The only practical format for confit",
          "Whatever the jar holds; flavour limits the uses",
          "As much as your trim and drippings yield",
        ],
      },
      {
        criterion: "Storage after opening",
        values: [
          "Refrigerate; keep it clean and covered",
          "Refrigerate, or portion and freeze what you won't use soon",
          "Refrigerate; treat as a shorter-life product than plain fat",
          "Strain well, refrigerate or freeze in portions",
        ],
      },
      {
        criterion: "Heat suitability",
        values: [
          "Fine for roasting and pan cooking",
          "Same, in larger quantities",
          "Added solids can scorch before the fat would",
          "Depends on how well you strained the meat juices out",
        ],
      },
      {
        criterion: "Intended use",
        values: [
          "Potatoes, root vegetables, eggs, searing",
          "Confit, batch roasting",
          "One dish you want that flavour in",
          "Anything, including topping up a confit batch",
        ],
      },
      {
        criterion: "Effort",
        values: ["None", "None", "None", "A low, slow render plus straining and storage"],
      },
    ],
  },
};

const CONFIT_VESSEL: DecisionGuideMeta = {
  path: "/gear/best-dutch-oven-for-duck-confit",
  evaluationStandard:
    "We compare vessel categories on the one thing confit actually cares about: whether your legs sit in a snug single layer, stay submerged, and hold a low oven steadily under a lid. Fit comes first, material second, and brand not at all.",
  methodology: [
    "What the confit method itself demands: legs in one layer, fat covering them for the whole cook, a lid, and a low, stable oven.",
    "Material heat behaviour — thermal mass, how evenly a vessel holds a low temperature, and whether the interior is nonreactive.",
    "Manufacturer-published practicalities for each material class: oven-safe limits, lid fit, stovetop and induction compatibility, and care instructions.",
    "Food-safety temperature and storage requirements from our own confit and storage pages.",
  ],
  evidenceBasis:
    "The requirements of the confit method itself, material heat behaviour, and manufacturer-published oven-safe limits and care instructions — compared at the level of vessel category rather than by product or brand.",
  updated: "2026-08-18",
  byline: "DeliciousDuck Editorial",
  quickPicks: [
    {
      situation: "You already own a lidded, oven-safe pot your legs fit in one layer",
      choice: "Use what you own",
      why: "If the legs sit snugly with room for fat over the top and the interior is nonreactive, the vessel question is already answered.",
    },
    {
      situation: "You want one vessel that also handles braises and bread",
      choice: "Enameled cast-iron Dutch oven",
      why: "High thermal mass rides out oven swings, and the enamel interior is nonreactive for the salt and aromatics in a cure.",
    },
    {
      situation: "You want something you can lift safely when it's full of hot fat",
      choice: "Stainless Dutch oven or deep covered sauté pan",
      why: "Much lighter for the same capacity, which matters more than it sounds when you're moving hot fat.",
    },
    {
      situation: "You only ever confit in the oven and want to store it in the same dish",
      choice: "Covered ceramic casserole",
      why: "Oven-only by design, but a snug ceramic dish keeps legs under fat and goes straight to the fridge.",
    },
  ],
  bestFor: [
    {
      option: "Enameled cast-iron Dutch oven",
      forWhom: "Cooks who want one heavy, lidded, nonreactive vessel for confit, braises, and stews.",
      notFor: "Anyone who struggles to lift a heavy pot full of hot fat, or who wants the cheapest route.",
    },
    {
      option: "Stainless Dutch oven / deep covered sauté pan",
      forWhom: "Cooks who value weight, a fast stovetop response for the initial warm-up, and easy cleaning.",
      notFor: "Cooks who want maximum temperature stability from thermal mass alone.",
    },
    {
      option: "Covered ceramic casserole",
      forWhom: "Oven-only confit in a snug dish that doubles as storage.",
      notFor: "Any stovetop step, and any use beyond the maker's stated oven-safe limit.",
    },
    {
      option: "An oversized stockpot",
      forWhom: "Not this cook. Keep it for stock.",
      notFor: "Confit — the extra width costs you fat and gives you nothing back.",
    },
  ],
  matrix: {
    caption: "Confit vessel categories compared on fit, heat behaviour, and handling",
    criterionLabel: "What you're deciding on",
    options: [
      "Enameled cast iron",
      "Stainless / deep sauté",
      "Covered ceramic",
      "Oversized stockpot",
    ],
    rows: [
      {
        criterion: "Heat behaviour",
        values: [
          "High thermal mass; holds a low oven very steadily",
          "Lower mass, quicker to respond; steady enough in a low oven",
          "Holds heat well once up; slow to change",
          "Whatever the pot does — but the legs are the problem, not the metal",
        ],
      },
      {
        criterion: "Fit for the legs",
        values: [
          "Wide range of shapes; choose the one your legs fill in one layer",
          "Sauté shapes are often the snuggest single-layer fit",
          "Rectangular and oval dishes can fit legs tightly",
          "Too wide — legs spread out or end up stacked",
        ],
      },
      {
        criterion: "Depth for the fat",
        values: [
          "Deep enough to cover legs with headroom",
          "Deep versions fine; shallow pans leave too little headroom",
          "Check depth carefully — many dishes are shallow",
          "Deep, but you'll fill the extra depth with fat you didn't need",
        ],
      },
      {
        criterion: "Nonreactive interior",
        values: ["Yes, enamel", "Yes, stainless", "Yes, glazed ceramic", "Depends on the material"],
      },
      {
        criterion: "Lid",
        values: [
          "Heavy, well-seated lid included",
          "Usually included; check it seats properly",
          "Often included; foil is a workable stand-in",
          "Usually included",
        ],
      },
      {
        criterion: "Weight when full",
        values: [
          "Heaviest — plan how you'll move it",
          "Lightest of the three real options",
          "Moderate, and often awkward to grip",
          "Heavy and unwieldy for the amount of food inside",
        ],
      },
      {
        criterion: "Stovetop compatibility",
        values: [
          "Yes, including induction on most",
          "Yes; check the base for induction",
          "No — oven only",
          "Yes",
        ],
      },
      {
        criterion: "Cleaning",
        values: [
          "Soak and wash by hand; enamel chips if knocked",
          "Easiest; usually dishwasher tolerant",
          "Hand wash; glaze scratches",
          "Easy, and unnecessary",
        ],
      },
      {
        criterion: "Best use",
        values: [
          "Confit plus braises and stews all year",
          "Confit where handling and cleaning matter most",
          "Oven-only confit you store in the same dish",
          "Stock, not confit",
        ],
      },
    ],
  },
};

const BREAST_SOURCING: DecisionGuideMeta = {
  path: "/buy/where-to-buy-duck-breast-online",
  evaluationStandard:
    "We judge a duck-breast purchase on the four things that change your cook: the format (skin on or off, boneless or not), the size of an individual breast, how many pieces the pack commits you to, and the state it arrives in. Seller choice follows from those, not the other way round.",
  methodology: [
    "Publicly published catalogue and shipping information from the sellers named on this page, read on the date below.",
    "Our own duck-breast technique pages — cold-pan rendering, pull temperatures, and pan fit — and what each asks of the cut.",
    "USDA labelling, handling, thawing, and storage guidance for raw poultry, applied to a mail-order shipment.",
  ],
  evidenceBasis:
    "Published catalogue information from the sellers named here, read on the date above, weighed against the breast-cooking requirements in our own technique pages. Weights, pack counts, prices, and delivery windows come from the seller's own listing.",
  updated: "2026-08-19",
  byline: "DeliciousDuck Editorial",
  quickPicks: [
    {
      situation: "It's your first time pan-searing duck breast",
      choice: "Boneless, skin-on breast — two pieces, at the smaller end of the range",
      why: "The skin is the whole point of the method, and a smaller breast reaches its pull temperature before the fat cap runs out of patience.",
    },
    {
      situation: "You want a larger, steak-like breast to slice for a plate",
      choice: "A magret-style breast, where the listing names the duck type",
      why: "Moulard breast is conventionally sold larger and thicker, which buys you more margin between crisp skin and an overcooked centre.",
    },
    {
      situation: "You're cooking dinner for two",
      choice: "A two-pack of individually sized breasts",
      why: "One breast per person is the normal plating unit, and two pieces fit a single 10–12 inch pan without crowding.",
    },
    {
      situation: "You're buying for several guests",
      choice: "A multi-pack from one producer — or whole birds instead",
      why: "Consistent piece sizes cook to the same schedule, and past four or five breasts a whole-bird order often makes more sense.",
    },
    {
      situation: "Availability or budget decides it",
      choice: "Frozen portioned breast, including store pickup",
      why: "Frozen at the processor and kept frozen is a sound cold chain; pickup removes courier risk from the equation entirely.",
    },
  ],
  bestFor: [
    {
      option: "Boneless skin-on breast (Pekin-type)",
      forWhom: "The default for pan searing: a manageable piece, an intact fat cap, and no bone to work around.",
      notFor: "Anyone who wanted a thick centre-cut steak to slice across for a crowd.",
    },
    {
      option: "Magret-style larger breast",
      forWhom: "Cooks who slice breast for a plate and want a wider temperature window while the skin renders.",
      notFor: "A first attempt, or a pan too small to hold it flat.",
    },
    {
      option: "Skinless breast",
      forWhom: "Grilling, stir-fries, salads, and anything where the skin was never going to be crisped.",
      notFor: "The cold-pan method — with no fat cap there is nothing to render.",
    },
    {
      option: "Frozen portioned multi-pack",
      forWhom: "Buying in twos over several weeks, or feeding a table with pieces that cook to one schedule.",
      notFor: "Cooking tonight; refrigerator thawing is the safe route and it takes time.",
    },
  ],
  matrix: {
    caption: "Four duck-breast formats compared on what each one asks of your cook",
    criterionLabel: "What you're deciding on",
    options: [
      "Boneless skin-on (Pekin-type)",
      "Magret-style larger breast",
      "Skinless breast",
      "Frozen portioned multi-pack",
    ],
    rows: [
      {
        criterion: "Crisp-skin potential",
        values: [
          "The whole reason to buy this format — score it and render from cold",
          "Same method, more fat to render, so allow longer",
          "None; there is no fat cap to work with",
          "As good as the format inside the pack — check whether it says skin-on",
        ],
      },
      {
        criterion: "Portion planning",
        values: [
          "One breast per person",
          "Often carved across for two smaller plates",
          "One per person, but expect a leaner plate",
          "Read the pack count; pieces are usually sized alike",
        ],
      },
      {
        criterion: "Method fit",
        values: [
          "Cold-pan sear, then rest",
          "Cold-pan sear with a longer render, or sear then finish in the oven",
          "Fast, hot cooking — grill, griddle, or slice raw for stir-fry",
          "Any of the above, once fully thawed",
        ],
      },
      {
        criterion: "What to check on the listing",
        values: [
          "\"Boneless, skin-on\" stated plainly, plus the weight per breast",
          "Whether the duck type is named, and the weight per breast",
          "That skinless is deliberate, not a photograph you inferred it from",
          "Pack count, weight per piece, and whether it ships frozen",
        ],
      },
      {
        criterion: "Where it goes wrong",
        values: [
          "Starting the pan hot, so the skin seizes over unrendered fat",
          "Treating it like a small breast and pulling it too early",
          "Expecting crisp skin from a cut that has none",
          "Cooking from a partial thaw, so the centre lags the surface",
        ],
      },
    ],
  },
};

export const DECISION_GUIDES: DecisionGuideMeta[] = [
  SOURCING,
  BREAST_SOURCING,
  THERMOMETER,
  PAN,
  DUCK_FAT,
  CONFIT_VESSEL,
];

export function decisionGuide(path: string): DecisionGuideMeta | undefined {
  return DECISION_GUIDES.find((g) => g.path === path);
}
