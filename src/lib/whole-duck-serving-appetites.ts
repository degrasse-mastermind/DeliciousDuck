/** Shared portion assumptions for the calculator and its explanatory copy. */
export const WHOLE_DUCK_APPETITES = {
  light: {
    label: "Light",
    cookedPerPerson: 140,
    note: "Duck as one course among several, or served with plenty of sides.",
  },
  standard: {
    label: "Standard",
    cookedPerPerson: 200,
    note: "Duck as the main event with two or three sides.",
  },
  hearty: {
    label: "Hearty",
    cookedPerPerson: 280,
    note: "Big appetites, or duck served without substantial sides.",
  },
} as const;

export type WholeDuckAppetite = keyof typeof WHOLE_DUCK_APPETITES;

export function wholeDuckAppetiteAssumptions(): string {
  const { light, standard, hearty } = WHOLE_DUCK_APPETITES;
  return `Light ${light.cookedPerPerson} g, standard ${standard.cookedPerPerson} g, hearty ${hearty.cookedPerPerson} g. These are appetite assumptions, not nutritional recommendations.`;
}
