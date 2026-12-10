import { AMAZON_PRODUCTS, type AmazonCategoryId } from "./amazon";

type VerifiedIdentity = {
  [K in keyof typeof AMAZON_PRODUCTS]: {
    status: "Verified";
    registryId: K;
    // Pin the identity reviewed. A registry substitution requires a fresh review.
    reviewedAsin: (typeof AMAZON_PRODUCTS)[K];
    evidenceFile: string;
    model: string;
    variant: string;
    manufacturerSource: string;
    reviewedOn: string;
  };
}[keyof typeof AMAZON_PRODUCTS];

type Identity =
  | VerifiedIdentity
  | {
      status: "Research candidate";
      model: string;
      variant: string;
      manufacturerSource: string;
      reviewedOn: string;
    }
  | { status: "Category only" };

const category: Identity = { status: "Category only" };

export const toolGroups = {
  knife: {
    title: "Sharp prep knife",
    collection: "Prepare",
    guide: "/gear/best-knife-for-scoring-duck",
    advice:
      "Start with a sharp knife you can steer with light pressure. A chef’s knife you already use can do the job.",
  },
  skillet: {
    title: "Heavy skillet",
    collection: "Render",
    guide: "/gear/best-pan-for-duck-breast",
    advice:
      "Use one skillet with enough flat space for the breasts to sit skin-side down without touching.",
  },
  roaster: {
    title: "Roasting pan and rack",
    collection: "Roast",
    guide: "/gear/best-roasting-pan-for-duck",
    advice:
      "Choose one setup that holds the bird above the drippings and gives you room to lift the pan level.",
  },
  pot: {
    title: "Lidded oven vessel",
    collection: "Roast",
    guide: "/gear/best-dutch-oven-for-duck-confit",
    advice:
      "Choose one oven-safe vessel that holds the legs snugly in one layer. A wide pot takes more fat to fill.",
  },
  instant: {
    title: "Instant-read thermometer",
    collection: "Prepare",
    guide: "/gear/best-thermometer-for-duck",
    advice:
      "Use a spot-check thermometer to take readings in several places. A folding probe stays out of the oven between checks.",
  },
  probe: {
    title: "Leave-in thermometer",
    collection: "Roast",
    guide: "/gear/best-thermometer-for-duck",
    advice:
      "A wired probe can follow one spot during roasting. An instant-read thermometer handles the final checks on its own.",
  },
  board: {
    title: "Carving board",
    collection: "Serve",
    advice:
      "Use a stable board with room for the cooked duck. A groove catches juices as you carve.",
  },
} as const;

export type ToolGroup = keyof typeof toolGroups;
type Equipment = { group: ToolGroup; name: string; note: string; identity: Identity };
const evidenceFile = "docs/thermometer-experiment-brief.md";

// Keys cover the existing equipment registry. The board extends the Serve collection.
export const catalog = {
  "amazon-utility-knife": {
    group: "knife",
    name: "Utility knife",
    note: "A short, slim blade gives fine control when scoring skin.",
    identity: category,
  },
  "amazon-boning-knife": {
    group: "knife",
    name: "Boning knife",
    note: "A narrow tip also works around joints if you break down whole birds.",
    identity: category,
  },
  "amazon-cast-iron-skillet": {
    group: "skillet",
    name: "Cast-iron skillet",
    note: "Holds heat well. Check usable floor space and whether the full pan feels manageable to lift.",
    identity: {
      status: "Verified",
      registryId: "amazon-lodge-l8sk3",
      reviewedAsin: "B00006JSUA",
      evidenceFile: "docs/equipment-planner.md",
      model: "Lodge L8SK3 (L8SK3PLT)",
      variant: "10.25-inch seasoned classic skillet",
      manufacturerSource:
        "https://www.lodgecastiron.com/products/round-cast-iron-classic-skillet?variant=51685752439156",
      reviewedOn: "2026-12-10",
    },
  },
  "amazon-carbon-steel-skillet": {
    group: "skillet",
    name: "Carbon-steel skillet",
    note: "A useful choice if you already care for seasoned cookware.",
    identity: category,
  },
  "amazon-stainless-clad-skillet": {
    group: "skillet",
    name: "Stainless-clad skillet",
    note: "The pale interior makes browned bits easy to see when building a pan sauce.",
    identity: category,
  },
  "amazon-roasting-pan-rack": {
    group: "roaster",
    name: "Deep roasting pan with rack",
    note: "Prefer a pan with easy-to-grip handles and enough depth to contain the rendered fat.",
    identity: category,
  },
  "amazon-sheet-pan-rack": {
    group: "roaster",
    name: "Rimmed sheet pan with oven-safe rack",
    note: "A shallow rim holds less rendered fat. The included Nordic Ware rack is rated to 400°F. For a hotter finish, choose a pan and rack rated for the full recipe.",
    identity: {
      status: "Verified",
      registryId: "amazon-nordic-ware-43172",
      reviewedAsin: "B07BZLZFRG",
      evidenceFile: "docs/equipment-planner.md",
      model: "Nordic Ware 43172 (43172AMZM)",
      variant: "Natural half sheet with nonstick grid, two pieces",
      manufacturerSource:
        "https://www.nordicware.com/products/naturals-half-sheet-with-oven-safe-nonstick-grid/",
      reviewedOn: "2026-12-04",
    },
  },
  "amazon-enameled-dutch-oven": {
    group: "pot",
    name: "Enameled Dutch oven",
    note: "A snug, covered pot works for slow cooking and can go from stove to oven within its rated limits.",
    identity: category,
  },
  "amazon-stainless-dutch-oven": {
    group: "pot",
    name: "Covered stainless-steel pan",
    note: "Check the pan, lid and handles are all rated for oven use.",
    identity: category,
  },
  "amazon-covered-ceramic-casserole": {
    group: "pot",
    name: "Covered ceramic casserole",
    note: "Useful for an oven-only method. Check the maker’s heat and temperature-change instructions.",
    identity: category,
  },
  "amazon-instant-read-thermometer": {
    group: "instant",
    name: "Folding instant-read thermometer",
    note: "For spot checks in a breast or different parts of a whole bird.",
    identity: {
      status: "Verified",
      registryId: "amazon-tp19h-thermometer",
      reviewedAsin: "B07XXSYLL8",
      model: "TempPro TP19H",
      variant: "TempSwift PLUS, orange",
      manufacturerSource: "https://temppro.com/products/tp19h-instant-read-meat-thermometer",
      reviewedOn: "2026-10-15",
      evidenceFile,
    },
  },
  "amazon-leave-in-probe-thermometer": {
    group: "probe",
    name: "Single wired probe thermometer",
    note: "Tracks one location during a roast. Keep the display outside the oven.",
    identity: {
      status: "Verified",
      registryId: "amazon-tp16-thermometer",
      reviewedAsin: "B017613C3C",
      model: "TempPro TP16",
      variant: "TempTrack CORE, single wired probe",
      manufacturerSource: "https://temppro.com/products/tp16-leave-in-meat-thermometer",
      reviewedOn: "2026-10-15",
      evidenceFile,
    },
  },
  "carving-board": {
    group: "board",
    name: "Grooved carving board",
    note: "Look for a stable base and enough room to rest, turn and portion the bird.",
    identity: {
      status: "Research candidate",
      model: "OXO Good Grips 11272900",
      variant: "Carving and Cutting Board, 21.1 × 14.5 inches",
      manufacturerSource:
        "https://www.oxo.com/shop/kitchenware/cooking-baking/cutting-boards/carving-cutting-board.html",
      reviewedOn: "2026-12-04",
    },
  },
} satisfies Record<AmazonCategoryId | "carving-board", Equipment>;

export const equipment: readonly Equipment[] = Object.values(catalog);

type Plan = { name: string; required: readonly ToolGroup[]; optional: readonly ToolGroup[] };
export const plans = {
  breast: {
    name: "Pan-seared breast",
    required: ["knife", "skillet", "instant", "board"],
    optional: [],
  },
  whole: {
    name: "Whole roast duck",
    required: ["roaster", "instant", "knife", "board"],
    optional: ["probe"],
  },
  legs: { name: "Duck leg confit", required: ["pot", "instant"], optional: ["skillet"] },
} as const satisfies Record<string, Plan>;
export type Dish = keyof typeof plans;
