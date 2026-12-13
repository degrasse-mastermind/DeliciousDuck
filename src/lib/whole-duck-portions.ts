export const DUCK_PORTION_GRAMS = { light: 140, standard: 200, hearty: 280 } as const;
export type DuckAppetite = keyof typeof DUCK_PORTION_GRAMS;

export const DUCK_EDIBLE_YIELD = 0.4;
export const DUCK_LEFTOVER_BUFFER = 0.35;
export const DUCK_YIELD_PERCENT = Math.round(DUCK_EDIBLE_YIELD * 100);
export const DUCK_LEFTOVER_PERCENT = Math.round(DUCK_LEFTOVER_BUFFER * 100);

export const DUCK_PORTION_ASSUMPTIONS = `Light ${DUCK_PORTION_GRAMS.light} g, standard ${DUCK_PORTION_GRAMS.standard} g, hearty ${DUCK_PORTION_GRAMS.hearty} g`;

export function duckPortionTargets(guests: number, appetite: DuckAppetite, leftovers = false) {
  const perPerson = DUCK_PORTION_GRAMS[appetite] * (leftovers ? 1 + DUCK_LEFTOVER_BUFFER : 1);
  const cookedNeededG = guests * perPerson;
  return { perPerson, cookedNeededG, minimumRawKg: cookedNeededG / (1000 * DUCK_EDIBLE_YIELD) };
}

export function wholeDuckServings(
  guests: number,
  appetite: DuckAppetite,
  leftovers: boolean,
  duckWeightKg: number,
) {
  const safeGuests = Math.max(1, Math.min(60, Math.round(guests) || 1));
  const safeWeight = Math.max(1, Math.min(4, duckWeightKg || 1));
  const { perPerson, cookedNeededG } = duckPortionTargets(safeGuests, appetite, leftovers);
  const cookedPerDuckG = safeWeight * 1000 * DUCK_EDIBLE_YIELD;
  const ducksExact = cookedNeededG / cookedPerDuckG;
  const ducks = Math.max(1, Math.ceil(ducksExact));

  return {
    ducks,
    ducksExact,
    cookedNeededG: Math.round(cookedNeededG),
    cookedPerDuckG: Math.round(cookedPerDuckG),
    rawWeightKg: ducks * safeWeight,
    surplusG: Math.round(ducks * cookedPerDuckG - cookedNeededG),
    perPerson: Math.round(perPerson),
  };
}
