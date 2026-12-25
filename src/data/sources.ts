/**
 * Reference notes used on content pages.
 *
 * Every factual claim that needs authority points at one of these entries.
 * Keep `checked` accurate: it is displayed to readers as "reference checked".
 */
export interface SourceRef {
  id: string;
  label: string;
  publisher: string;
  url: string;
  note?: string;
  checked: string;
}

export const SOURCES: Record<string, SourceRef> = {
  tempproTp19h: {
    id: "tempproTp19h",
    label: "TP19H / TempSwift PLUS specifications",
    publisher: "TempPro",
    url: "https://temppro.com/products/tp19h-instant-read-meat-thermometer",
    note: "Manufacturer specifications; not a hands-on test. Read-speed claims omitted because documentation differs.",
    checked: "2026-10-15",
  },
  tempproTp16: {
    id: "tempproTp16",
    label: "TP16 / TempTrack CORE specifications",
    publisher: "TempPro",
    url: "https://temppro.com/products/tp16-leave-in-meat-thermometer",
    note: "Single wired probe and adjustable alarm; the display stays outside the oven.",
    checked: "2026-10-15",
  },
  usdaDuckMeasuredTemperature: {
    id: "usdaDuckMeasuredTemperature",
    label: "Recommended cooking times for duck and goose",
    publisher: "USDA Food Safety and Inspection Service",
    url: "https://ask.fsis.usda.gov/article/What-are-recommended-cooking-times-for-duck-and-goose",
    note: "Measure at least 165°F; check the innermost thigh and wing and thickest breast, avoiding bone.",
    checked: "2026-10-15",
  },
  usdaFoodThermometers: {
    id: "usdaFoodThermometers",
    label: "Food Thermometers",
    publisher: "USDA Food Safety and Inspection Service",
    url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/food-thermometers",
    note: "Use a food thermometer and proper placement; color is not a reliable safety check.",
    checked: "2026-10-15",
  },
  fdcDuckMeat: {
    id: "fdcDuckMeat",
    label: "Duck, domesticated, meat only / meat and skin, cooked, roasted",
    publisher: "USDA FoodData Central (SR Legacy)",
    url: "https://fdc.nal.usda.gov/food-search?query=duck%20domesticated%20roasted",
    note: "Per 100 g roasted: meat only about 201 kcal, 23.5 g protein, 11.2 g fat; meat with skin about 337 kcal, 19 g protein, 28.4 g fat.",
    checked: "2026-08",
  },
  fdcDuckFat: {
    id: "fdcDuckFat",
    label: "Fat, duck",
    publisher: "USDA FoodData Central (SR Legacy)",
    url: "https://fdc.nal.usda.gov/food-search?query=duck%20fat",
    note: "Duck fat is roughly one third saturated and about half monounsaturated by weight.",
    checked: "2026-08",
  },
  fdcChickenCompare: {
    id: "fdcChickenCompare",
    label: "Chicken, broilers or fryers, roasted — breast and thigh",
    publisher: "USDA FoodData Central (SR Legacy)",
    url: "https://fdc.nal.usda.gov/food-search?query=chicken%20roasted%20breast%20meat%20only",
    note: "Used only for the duck-versus-chicken comparison figures per 100 g cooked.",
    checked: "2026-08",
  },

  usdaSmokingThermometers: {
    id: "usdaSmokingThermometers",
    label: "Do you need a thermometer when smoking meat?",
    publisher: "USDA Food Safety and Inspection Service",
    url: "https://ask.fsis.usda.gov/article/Do-you-need-a-thermometer-when-smoking-meat",
    note: "Monitor food and smoker temperatures separately; the recommended smoker chamber range is 225–300°F.",
    checked: "2026-12-24",
  },
  usfaOvenFire: {
    id: "usfaOvenFire",
    label: "Fire is Everyone's Fight: Cooking fire safety",
    publisher: "U.S. Fire Administration",
    url: "https://www.usfa.fema.gov/ax/materials_fief/downloads/fief-community-outreach-guide.pdf#page=20",
    note: "For an oven fire, switch off the oven if safe, keep the door shut, and call emergency services. Never add water to a grease fire or move a burning pan.",
    checked: "2026-12-24",
  },
  federalPoultryRoastingChart: {
    id: "federalPoultryRoastingChart",
    label: "Meat and Poultry Roasting Charts",
    publisher: "FoodSafety.gov",
    url: "https://www.foodsafety.gov/food-safety-charts/meat-poultry-charts",
    note: "Roast poultry at 325°F or higher; whole-duck timing is given for unstuffed 4–6 lb birds at 350°F. Check the three internal temperature locations for at least 165°F.",
    checked: "2026-12-23",
  },
  usdaPoultryTemp: {
    id: "usdaPoultryTemp",
    label: "Safe Minimum Internal Temperature Chart",
    publisher: "USDA Food Safety and Inspection Service",
    url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart",
    note: "All poultry, including duck and duck pieces, is listed at a 165°F (73.9°C) safe minimum internal temperature.",
    checked: "2026-08",
  },
  usdaPoultryPrep: {
    id: "usdaPoultryPrep",
    label: "Duck and Goose from Farm to Table",
    publisher: "USDA Food Safety and Inspection Service",
    url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/poultry/duck-and-goose-farm-table",
    note: "Handling, labelling, storage and cooking guidance specific to duck and goose.",
    checked: "2026-08",
  },
  usdaThawing: {
    id: "usdaThawing",
    label: "The Big Thaw — Safe Defrosting Methods",
    publisher: "USDA Food Safety and Inspection Service",
    url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/big-thaw-safe-defrosting-methods",
    note: "Refrigerator, cold-water and microwave thawing are the three methods considered safe; room-temperature thawing is not.",
    checked: "2026-08",
  },
  usdaDangerZone: {
    id: "usdaDangerZone",
    label: "Danger Zone (40°F – 140°F)",
    publisher: "USDA Food Safety and Inspection Service",
    url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/danger-zone-40f-140f",
    note: "Perishable food should not sit between 40°F and 140°F for more than two hours.",
    checked: "2026-08",
  },
  usdaLeftovers: {
    id: "usdaLeftovers",
    label: "Leftovers and Food Safety",
    publisher: "USDA Food Safety and Inspection Service",
    url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/leftovers-and-food-safety",
    note: "Cooked poultry keeps 3–4 days refrigerated; reheat to 165°F.",
    checked: "2026-08",
  },
  fdaColdStorage: {
    id: "fdaColdStorage",
    label: "Refrigerator & Freezer Storage Chart",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/media/74435/download",
    note: "Cold-storage windows for raw and cooked poultry.",
    checked: "2026-08",
  },
  usdaTurkeyRoasting: {
    id: "usdaTurkeyRoasting",
    label: "Let's Talk Turkey — A Consumer Guide to Safely Roasting a Turkey",
    publisher: "USDA Food Safety and Inspection Service",
    url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/poultry/lets-talk-turkey-roasting",
    note: "USDA's consumer guide for turkey: the 1 lb per person planning allowance, refrigerator thawing at roughly 24 hours per 4 to 5 lb, the 165°F minimum internal temperature, and a 20-minute stand before carving. Use it for turkey-specific figures rather than any of our own.",
    checked: "2026-08",
  },

  usdaStuffing: {
    id: "usdaStuffing",
    label: "Stuffing and Food Safety",
    publisher: "USDA Food Safety and Inspection Service",
    url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/poultry/stuffing-and-food-safety",
    note: "USDA recommends cooking stuffing separately for optimal safety and uniform doneness; if poultry is stuffed, the center of the stuffing must reach 165°F measured with a food thermometer.",
    checked: "2026-08",
  },

  fwTurkeyAlternatives: {
    id: "fwTurkeyAlternatives",
    label: "Chefs on cooking something other than turkey",
    publisher: "Food & Wine",
    url: "https://www.foodandwine.com/cooking-techniques/turkey-shortage-recipe-ideas",
    note: "Culinary reading, not safety guidance: chefs discussing duck as a festive centrepiece, and the menu logic that suits it — citrus, vinegar-dressed vegetables, savoury condiments, and rendered duck fat used elsewhere in the meal.",
    checked: "2026-08",
  },

  epicuriousCrispRoastDuck: {
    id: "epicuriousCrispRoastDuck",
    label: "Crisp Roast Duck",
    publisher: "Epicurious",
    url: "https://www.epicurious.com/recipes/food/views/crisp-roast-duck-235744",
    note: "Culinary reading, not safety guidance: a whole-duck roast written for cooks already comfortable roasting poultry, with the fat-rendering and skin management that a holiday duck asks for.",
    checked: "2026-08",
  },

  fsisWildGame: {
    id: "fsisWildGame",
    label: "Wild Game from Field to Table",
    publisher: "USDA Food Safety and Inspection Service",
    url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/meat/wild-game-farm-table",
    note: "Handling guidance for wild-harvested birds, including field dressing and chilling.",
    checked: "2026-08",
  },
};

export const sourceList = (ids: string[]): SourceRef[] =>
  ids.map((id) => SOURCES[id]).filter((s): s is SourceRef => Boolean(s));

/** The single wording we use everywhere the safety number appears. */
export const USDA_SAFETY_LINE =
  "USDA guidance is that duck — whole birds and pieces alike — should reach a minimum internal temperature of 165°F (73.9°C), measured with a food thermometer.";
