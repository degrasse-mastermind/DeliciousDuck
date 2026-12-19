export type RoastWeightUnit = "kg" | "lb";
const KG_PER_LB = 0.45359237;
const REST = 20;
const PREP_AND_CARVING = 20;

/** FoodSafety.gov: fully thawed, unstuffed whole duck, 4–6 lb, at 350°F. */
export function wholeDuckRoastPlan(weight: number, unit: RoastWeightUnit, serveTime: string) {
  const rawLb = unit === "kg" ? weight / KG_PER_LB : weight;
  // The tolerance is smaller than 0.001 lb; it preserves rounded metric boundary equivalents.
  if (!Number.isFinite(rawLb) || rawLb < 3.9996 || rawLb > 6.0004) return null;
  const lb = Math.min(6, Math.max(4, Math.round(rawLb * 1000) / 1000));
  const minTotal = Math.floor(30 * lb + 1e-8);
  const maxTotal = Math.ceil(35 * lb - 1e-8);
  const match = /^(\d{2}):(\d{2})$/.exec(serveTime);
  let prepStart: string | null = null;
  if (match && Number(match[1]) < 24 && Number(match[2]) < 60) {
    const minutes = Number(match[1]) * 60 + Number(match[2]) - maxTotal - REST - PREP_AND_CARVING;
    const local = (minutes + 1440) % 1440;
    const time = [Math.floor(local / 60), local % 60].map((v) => String(v).padStart(2, "0")).join(":");
    prepStart = minutes < 0 ? `${time} (previous day)` : time;
  }
  return { minTotal, maxTotal, rest: REST, prepStart };
}
