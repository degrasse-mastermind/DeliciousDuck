import type { AmazonProductId } from "@/data/amazon";

type FieldNote = {
  slug: string;
  title: string;
  intro: string;
  answer: string;
  sections: readonly { heading: string; text: string }[];
  checks: readonly string[];
  related: readonly { href: string; label: string }[];
  sources: readonly { href: string; label: string }[];
  option: { id: AmazonProductId | "us-wellness-duck-fat"; note: string; label: string };
};

const DUCK_SAFETY = {
  href: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/poultry/duck-and-goose-farm-table",
  label: "Food Safety and Inspection Service: Duck and Goose from Farm to Table",
};
const LEFTOVERS = {
  href: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/leftovers-and-food-safety",
  label: "Food Safety and Inspection Service: Leftovers and Food Safety",
};

export const GEAR_FIELD_NOTES = [
  {
    slug: "duck-fat-separator",
    title: "How to Separate Duck Fat from Pan Juices",
    intro: "A fat separator, a spoon, or overnight chilling? Choose based on whether the gravy needs to be on the table now.",
    answer: "For gravy tonight, use a heat-rated separator with a low spout. If you have time to chill the drippings safely, you can lift the solid fat off later. Neither method replaces straining.",
    sections: [
      { heading: "To make gravy now", text: "Let the drippings settle in a heat-safe vessel on a stable worktop. Pour carefully, leaving burnt debris behind. In a low-spout separator, the darker juices sit below the fat and flow out first. Stop as the boundary approaches the spout rather than trying to recover the very last drop. Save the fat separately if it smells clean and was handled safely." },
      { heading: "When a spoon or the fridge is enough", text: "For a few spoonfuls, skim into a separate heat-safe bowl. For next-day use, refrigerate promptly in a shallow container and lift off the set fat. Don't leave a deep container of drippings on the counter waiting for a clean split. Look for strained fat if the next job is crisp potatoes and for meat juices if the next job is gravy." },
      { heading: "What four cups actually buys you", text: "The capacity is for combined drippings, not just the fat you plan to save. If roasting for a crowd, work in batches rather than filling right to the rim. A built-in strainer catches larger solids; use a finer strainer for the reserved fat if you see small bits." },
    ],
    checks: ["Check the vessel is rated for your drippings’ temperature.", "Look for a low outlet and enough capacity to pour without overfilling.", "Discard anything improperly stored; appearance and smell don't establish safety."],
    related: [{ href: "/learn/how-to-render-duck-fat", label: "Render, strain and store duck fat" }, { href: "/cook/whole-roast-duck", label: "Our whole-roast method" }],
    sources: [{ href: "https://www.oxo.com/more-oxo/4-cup-fat-separator.html", label: "OXO: Good Grips 4-Cup Fat Separator" }, LEFTOVERS],
    option: { id: "amazon-oxo-fat-separator", note: "The OXO 4-cup model is a low-spout example with a removable strainer and stopper. If you only roast occasionally, try the spoon or chilling method first.", label: "Check the OXO 4-cup separator on Amazon" },
  },
  {
    slug: "wireless-probe-for-whole-duck",
    title: "Is a Wireless Probe Worth It for Whole Duck?",
    intro: "Choose wireless for one fewer wire, not for permission to skip the final thermometer checks.",
    answer: "Keep a working wired probe if it already gives you an easy-to-read trend. Wireless can help on a crowded counter or grill setup, but you still need separate checks at the breast, inner thigh and inner wing.",
    sections: [
      { heading: "Use the leave-in probe for a trend", text: "A leave-in probe helps you see the rise without opening the oven repeatedly. It only measures one spot. When the roast is close, verify the thickest breast and the innermost thigh and wing separately with an instant-read thermometer, avoiding bone. The official U.S. whole-duck minimum is 165°F in all three locations." },
      { heading: "Check insertion, heat limits and signal", text: "Glance at the maker's insertion-depth mark and check whether the probe fits your actual bird without the tip touching bone. Compare the probe's ambient limit with the hottest part of your planned cook. Check reception with your normal oven and kitchen layout before relying on remote alerts; advertised range is not a guarantee through an oven door." },
      { heading: "Three options, three jobs", text: "An instant-read thermometer alone works if you don't mind opening the door for periodic checks. A wired leave-in adds a trend without a phone app. A wireless model trades away the cable but adds a charged probe, a receiver or phone, and a signal check. Keep the instant-read in the drawer regardless." },
    ],
    checks: ["Check insertion depth and rated ambient heat.", "Plan for a separate instant-read check at three sites.", "Use a backup if alerts drop or readings look implausible."],
    related: [{ href: "/gear/best-thermometer-for-duck", label: "Wired and instant-read thermometer options" }, { href: "/cook/whole-roast-duck", label: "Whole roast duck" }],
    sources: [{ href: "https://www.meater.com/products/meater-plus", label: "MEATER Plus: product details and limits" }, DUCK_SAFETY],
    option: { id: "amazon-meater-plus", note: "MEATER Plus is a cordless example, not a reason to replace a wired setup you already trust. Confirm the listing is Plus, not SE or Pro.", label: "Check MEATER Plus on Amazon" },
  },
  {
    slug: "five-quart-air-fryer-for-duck",
    title: "Will a 5-Quart Air Fryer Fit Two Duck Breasts?",
    intro: "Basket volume doesn't tell you whether two pieces fit in a single layer. Measure the floor, not the box.",
    answer: "Think of five quarts as volume, not cooking area. Check the usable crisper-plate dimensions against the footprint of your duck breasts. If they touch each other or the sides, cook in batches or use a skillet.",
    sections: [
      { heading: "Make a cold fit template", text: "Draw your basket's usable footprint on paper outside the appliance. Use the tray or packaging dimensions as a conservative estimate of the portions and leave a gap on all sides. The curved corners and any raised center can cut into the space that looks usable. Never leave the paper template in the fryer." },
      { heading: "What changes with a second batch", text: "Measure temperature in each breast, not just the biggest-looking one, and don't assume the second batch follows the first batch’s timing. Keep the fryer within its manual's fill and cleaning limits. Follow the manufacturer’s instructions for handling collected fat; don't tip out a hot loaded basket." },
      { heading: "Where the skillet still wins", text: "If you want to watch and adjust the fat render continuously or make a pan sauce from the fond, use a skillet. A basket is more attractive when cooking a small portion and the cleanup tradeoff matters. Neither appliance size nor a browned skin is proof of doneness." },
    ],
    checks: ["Measure the crisper plate with the appliance cold.", "Plan one layer and a thermometer check for each portion.", "Compare your existing basket or skillet before replacing it."],
    related: [{ href: "/recipes/air-fryer-duck-breast", label: "Air-fryer duck breast recipe" }, { href: "/recipes/pan-seared-duck-breast", label: "Pan-seared duck breast" }],
    sources: [{ href: "https://www.sharkninja.com/ninja-air-fryer-pro-4-in-1/AF141.html", label: "SharkNinja: Ninja 5-qt Air Fryer Pro, AF141" }, DUCK_SAFETY],
    option: { id: "amazon-ninja-af141", note: "Ninja’s AF141 is a 5-quart example. The manufacturer’s capacity alone doesn’t establish that it fits your two duck breasts; confirm basket measurements before buying.", label: "Check the Ninja AF141 on Amazon" },
  },
  {
    slug: "roasting-pan-fit",
    title: "What Size Roasting Pan Actually Fits a Duck?",
    intro: "Measure the bird, pan and oven as a set. The number printed on a roaster is only one of the measurements.",
    answer: "Look for clearance around the bird on its rack, space below for rendered fat, and enough room for both handles in your oven. Don't use a shallow pan just because its length looks right.",
    sections: [
      { heading: "Measure inside and outside", text: "Inside dimensions tell you whether the selected rack and bird fit. Outside dimensions, including handles, tell you whether the pan clears the oven. If a product listing isn't clear which measurement is which, do not treat its headline length as the bird’s usable footprint." },
      { heading: "Try it cold", text: "Slide the empty pan and rack into the cold oven on the shelf you will actually use. Check your grip with mitts and see if the handles clear the door as you remove it. Leave space above the bird as well as at the sides. Check that the rack sits securely in the pan before loading it." },
      { heading: "Depth and ratings are separate", text: "Choose enough depth to collect rendered fat without it coming near the rim. Check the temperature limits for the pan and the rack separately and use the lower limit. A grid marketed as a cooling rack is not necessarily suitable for an oven, and a coating can have a different limit from the metal beneath it." },
    ],
    checks: ["Measure the clear oven opening and shelf depth.", "Check interior pan width, rack footprint and usable depth.", "Verify the exact pan and rack model, rating and set contents."],
    related: [{ href: "/gear/best-roasting-pan-for-duck", label: "Compare roasting-pan setups" }, { href: "/recipes/roasted-whole-duck", label: "Whole-duck recipe" }],
    sources: [{ href: "https://www.cuisinart.com/chefs-classic-stainless-16-roasting-pan-with-rack/7117-16URP1.html", label: "Cuisinart: Chef’s Classic 16-inch roaster with rack, 7117-16URP1" }],
    option: { id: "amazon-cuisinart-roaster", note: "Cuisinart’s 16-inch Chef’s Classic set is a stainless option. Check the 7117-16URP1 variant, fit, exact ratings and rack inclusion on the current listing.", label: "Check the Cuisinart roaster set on Amazon" },
  },
  {
    slug: "small-jar-vs-bulk-duck-fat",
    title: "Small Jar or Bulk Duck Fat: How Much Should You Buy?",
    intro: "A small jar for a couple of trays, a larger tub for frequent roasting or confit. Compare usable fat, not how cheap the container looks.",
    answer: "Start with a small jar if potatoes are the only plan. Bulk makes sense if you can name the next few uses or have measured a confit pot. A quart is not automatically enough to submerge four legs.",
    sections: [
      { heading: "Estimate by weight for potatoes", text: "Our potatoes specify about 90 g per tray; use the gram figure for planning rather than relying on scoop size. An 11-ounce (312 g) jar gives about three such trays by simple division, before losses. The US Wellness quart is listed at about 1.75 lb, or 794 g; that is roughly eight full 90 g trays before losses, not a requirement to use it all." },
      { heading: "Measure the vessel for confit", text: "Confit is a coverage problem. A wide vessel needs more fat to cover the same four legs than a snug one. Decide whether you have a narrower oven-safe pot or enough reserved fat before buying a second container. Follow the recipe for a permitted neutral-oil top-up rather than guessing from the jar count." },
      { heading: "Compare delivered cost", text: "Compare the total including any minimum order or shipping with the amount you expect to use. A store-bought small jar can be the cheaper choice for occasional cooking even when the price per ounce is higher. Follow the maker’s storage instructions and any applicable food-safety guidance." },
    ],
    checks: ["Get the net weight, not just the jar’s volume.", "Read minimum order and shipping terms before comparing totals.", "Buy bulk only when you have a plan to use or store it."],
    related: [{ href: "/recipes/duck-fat-roasted-potatoes", label: "Duck fat roasted potatoes" }, { href: "/buy/duck-fat-buying-guide", label: "Compare duck fat formats and sellers" }],
    sources: [{ href: "https://epicprovisions.com/products/duck-fat-animal-oil-single-jar", label: "EPIC: the small-jar reference option" }, { href: "https://grasslandbeef.com/products/duck-fat", label: "US Wellness Meats: quart product details" }],
    option: { id: "us-wellness-duck-fat", note: "For a bulk purchase, US Wellness sells the quart. Look for the EPIC jar locally if you only need a small amount.", label: "Check the US Wellness duck fat quart" },
  },
  {
    slug: "poultry-shears-for-duck",
    title: "When Poultry Shears Help With a Whole Duck",
    intro: "Buy shears to flatten whole birds, not to score a breast or carve a cooked roast.",
    answer: "Shears earn their keep if you regularly remove a poultry backbone. A sharp knife is the more useful tool for scoring skin or following joints during carving.",
    sections: [
      { heading: "Know which job you're buying for", text: "Spatchcocking flattens a bird after the backbone is removed. Poultry shears give you a more controlled grip for that specific job than kitchen scissors made for herbs and packaging. A utility knife is still the better tool for shallow scoring; a carving or boning knife handles cooked joints and breast slices." },
      { heading: "Check the hinge and cleanup", text: "Look for a handle you can grip without overextending your fingers, a lock for storage, and a design you can clean around the hinge. A spring-loaded pair can make repeated opening easier. Check the manual before disassembling or putting the shears in the dishwasher." },
      { heading: "A lower-effort option", text: "If this is your first flattened duck, ask the butcher to do the preparation or buy the bird already prepared. When working with raw poultry, keep tools and boards separate from ready-to-eat food, wash hands and surfaces, and clean the hinge thoroughly. Never force shears through dense bone." },
    ],
    checks: ["Confirm they are poultry shears, not ordinary kitchen scissors.", "Check hand fit, lock and cleaning instructions.", "Use a different tool for scoring and carving."],
    related: [{ href: "/learn/how-to-score-duck-breast", label: "Scoring duck skin with a knife" }, { href: "/learn/how-to-carve-a-duck", label: "Carving a roasted duck" }],
    sources: [{ href: "https://www.oxo.com/shop/kitchenware/tools-gadgets/meat-seafood-tools/poultry-shears.html", label: "OXO: Good Grips Poultry Shears" }, DUCK_SAFETY],
    option: { id: "amazon-oxo-poultry-shears", note: "OXO’s spring-loaded poultry shears are an example for prep, not an upgrade you need for a whole roast or two breasts.", label: "Check OXO poultry shears on Amazon" },
  },
  {
    slug: "weighing-salt-for-duck",
    title: "How to Weigh Salt for Duck Without Guessing",
    intro: "A gram scale is useful when you resize a batch or change salt brands. The recipe still decides the amount.",
    answer: "Use the trusted recipe’s weight or stated percentage and weigh in grams. Don't swap brands teaspoon for teaspoon and assume you used the same amount.",
    sections: [
      { heading: "Set up one clean measurement", text: "Place a dry bowl on the scale, switch to grams, and tare until it reads zero. Add salt slowly; for a small quantity, avoid pouring straight from a large container. Keep the scale and salt bowl separate from the board holding raw poultry. If the scale jumps or will not settle on very small quantities, use a more suitable scale." },
      { heading: "Do not invent a ratio", text: "If a recipe explicitly gives a percentage, multiply the stated base weight by the percentage as a decimal. For example, if the recipe calls for 1% of a 500 g base, the math is 5 g. That example illustrates the calculation, not a universal dry brine or cure. Use the recipe’s stated base, whether it is meat, water, or something else." },
      { heading: "What to look for before buying", text: "A gram display, tare button and readable numbers do most of the work. Check that the capacity includes your bowl as well as its contents, and that a wide bowl does not hide the display. Very small measurements can call for a finer-resolution scale; a one-gram display does not guarantee perfect accuracy." },
    ],
    checks: ["Confirm the recipe measures by weight.", "Use grams and tare the clean container.", "Never extrapolate an ordinary seasoning ratio into a preservation cure."],
    related: [{ href: "/ingredients/dry-brine-duck", label: "Duck dry-brine guide" }, { href: "/tools/recipe-scaler", label: "Recipe scaler" }],
    sources: [{ href: "https://escali.com/", label: "Escali: manufacturer product catalog" }, DUCK_SAFETY],
    option: { id: "amazon-escali-primo", note: "The Escali Primo P115C is a standard kitchen-scale option. Keep a scale you already have if it tares reliably and reads in grams.", label: "Check the Escali Primo on Amazon" },
  },
  {
    slug: "dutch-oven-size-for-confit",
    title: "What Size Dutch Oven Fits Four Duck Legs?",
    intro: "A 6-quart label doesn't tell you whether the legs fit in one layer or how much fat it will take to cover them.",
    answer: "Use the smallest oven-safe, lidded vessel that holds the legs comfortably in a single layer and leaves room above the fat. Check the floor shape and width before choosing a Dutch oven.",
    sections: [
      { heading: "Measure usable floor, not opening width", text: "Rounded sides can make a pot wide at the rim but narrow at the bottom. Use a clean paper outline of the legs as a fit estimate when looking at dimensions. Compare a round Dutch oven with a snug covered baking dish you already own. Do not buy the larger pot just because the capacity number sounds more flexible." },
      { heading: "Why the width affects what you spend", text: "An oversized floor leaves more empty space around the legs, which you have to fill with fat before the legs are submerged. Extra volume above the food is useful only if it provides safe headroom and room to handle the pot. Check the fit first, shop for fat second." },
      { heading: "Check handling, not just enamel", text: "Dry-lift a similar pot by both handles to judge its weight before imagining it full. Check lid and knob ratings and whether the handles are comfortable with mitts. For the actual cook, follow a trusted confit recipe and refrigerate leftovers promptly; covering them in fat does not turn home confit into a shelf-stable preserve." },
    ],
    checks: ["Measure interior bottom width and depth.", "Plan one layer of legs with safe headroom.", "Use your existing lidded pot if it passes the fit check."],
    related: [{ href: "/gear/best-dutch-oven-for-duck-confit", label: "Compare vessels for duck confit" }, { href: "/recipes/duck-leg-confit", label: "Duck leg confit recipe" }],
    sources: [{ href: "https://www.lodgecastiron.com/products/6-quart-enamel-dutch-oven", label: "Lodge: Essential Enamel 6-quart Dutch oven" }, LEFTOVERS],
    option: { id: "amazon-lodge-enamel-six", note: "Lodge’s enameled 6-quart model is a reference point for size and weight. A smaller pot may be a better fit for your batch.", label: "Check the Lodge 6-quart Dutch oven on Amazon" },
  },
  {
    slug: "strainer-for-duck-stock",
    title: "How to Choose a Strainer for Duck Stock",
    intro: "A fine mesh catches solids. It won't undo a hard boil or remove every drop of fat.",
    answer: "Use a stable fine-mesh strainer for everyday stock. Start with coarse solids, then strain the smaller particles; add a clean food-safe liner only if the final dish needs a clearer result.",
    sections: [
      { heading: "Separate the three jobs", text: "A coarse strainer catches bones and vegetables. Fine mesh catches smaller pieces. A fat separator or chilling handles the fat layer. If the stock is already cloudy from aggressive boiling or stirring, buying a finer strainer is not a guaranteed fix; start the next batch with gentler handling." },
      { heading: "Strain without lifting the whole stockpot", text: "Set a stable strainer over a heat-safe bowl, with enough room below the mesh. Remove the large solids carefully, then ladle stock through in batches if the pot is heavy. Stop and clear clogged mesh rather than pushing soft solids through it. Choose a handle and support that sit securely on your own bowl." },
      { heading: "A liner is optional", text: "For a clearer broth, a clean food-safe cloth liner can catch particles that pass through mesh alone. It runs more slowly and can clog. For soup, sauces and braises, plain mesh is usually enough. Cool and refrigerate stock promptly using shallow containers; do not wait for a whole stockpot to reach room temperature." },
    ],
    checks: ["Check how securely the strainer rests over your bowl.", "Use manageable batches with heat-safe tools.", "Refrigerate stock promptly in shallow containers."],
    related: [{ href: "/learn/how-to-carve-a-duck", label: "Carve the duck and save the carcass" }, { href: "/learn/how-to-render-duck-fat", label: "Strain rendered duck fat separately" }],
    sources: [{ href: "https://www.cuisinart.com/manuals/colanders-strainers-steamers/", label: "Cuisinart: three mesh strainers, CTG-00-3MS" }, LEFTOVERS],
    option: { id: "amazon-cuisinart-mesh-set", note: "The Cuisinart set gives you three mesh sizes to fit different bowls. If your current fine-mesh strainer sits securely, there is no reason to buy a set.", label: "Check the Cuisinart mesh set on Amazon" },
  },
  {
    slug: "sous-vide-vs-pan-seared-duck-breast",
    title: "Sous Vide or Pan-Seared Duck Breast: Is It Worth the Setup?",
    intro: "A water bath can control the heating environment. It does not render and crisp duck skin the way a skillet does.",
    answer: "For a first duck breast, choose the skillet. Consider sous vide only if you already value the water bath for other foods and have a validated poultry process. This comparison is not a low-temperature duck recipe.",
    sections: [
      { heading: "What the water bath changes", text: "A circulator controls the water around a sealed bag, which is different from measuring the center of the food. A bagged breast still needs a separate finish for crisp skin. Factor in bagging, managing the water bath, drying the surface and cleanup when comparing the methods." },
      { heading: "Why a skillet remains the default", text: "With a skillet, you can watch the fat render and adjust the heat as the skin changes. You also get browned residue for sauce. If you only cook a breast occasionally and own a suitable pan and thermometer, buying a circulator won't fix the most common crispy-skin problems." },
      { heading: "Keep the safety question separate", text: "Do not treat a bath setpoint, the bag’s appearance, or a short sear as proof of a safe internal temperature. The official U.S. safe minimum for duck is 165°F. Use a thermometer and a validated process; this page doesn't offer time-temperature alternatives, a cook-and-chill schedule, or a holding recipe." },
    ],
    checks: ["Decide whether you want the device for more than duck.", "Keep an instant-read thermometer and a pan for the finish.", "Do not use a model-specific accessory or app setting as a food-safety substitute."],
    related: [{ href: "/cook/how-to-cook-duck-breast", label: "Start with the cold-pan duck breast method" }, { href: "/learn/why-duck-skin-isnt-crispy", label: "Troubleshoot the skin before buying more gear" }],
    sources: [{ href: "https://anovaculinary.com/products/anova-precision-cooker-3", label: "Anova: Precision Cooker 3.0 specifications" }, DUCK_SAFETY],
    option: { id: "amazon-anova-precision-three", note: "Anova’s Precision Cooker 3.0 is an example for cooks who want an immersion circulator for several uses. For duck alone, stick with a skillet and thermometer.", label: "Check the Anova Precision Cooker 3.0 on Amazon" },
  },
] satisfies readonly FieldNote[];

export const fieldNotePath = (slug: string) => `/gear/field-notes/${slug}` as const;
export const fieldNotePlacement = (slug: string) => `field_notes_${slug.replaceAll("-", "_")}`;
export const fieldNoteBySlug = (slug: string) => GEAR_FIELD_NOTES.find((note) => note.slug === slug);
