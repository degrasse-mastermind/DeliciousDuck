import { useState, type ReactNode } from "react";
import { useCalculatorComplete } from "@/hooks/use-calculator-complete";

import { wholeDuckRoastPlan, type RoastWeightUnit as Unit } from "@/lib/whole-duck-roast-plan";
function fmtMinutes(total: number) {
  const h = Math.floor(total / 60);
  const m = Math.round(total % 60);
  if (h === 0) return `${m} min`;
  return `${h} h ${m ? `${m} min` : ""}`.trim();
}

export function CookingTimePlanner({
  afterResult,
  requireWeightConfirmation = false,
}: {
  afterResult?: ReactNode;
  requireWeightConfirmation?: boolean;
}) {
  const [unit, setUnit] = useState<Unit>(requireWeightConfirmation ? "kg" : "lb");
  const [weightInput, setWeightInput] = useState(requireWeightConfirmation ? "" : "5");
  const [startTime, setStartTime] = useState("18:00");

  const parsedWeight = Number(weightInput);
  const validWeight = Number.isFinite(parsedWeight) && parsedWeight > 0;
  const result = validWeight ? wholeDuckRoastPlan(parsedWeight, unit, startTime) : null;
  const prepStart = result?.prepStart;

  useCalculatorComplete({
    calculatorName: "Duck cooking time planner",
    toolSlug: "duck-cooking-time-planner",
    ready: Boolean(result),
    result: {
      preset: "standard",
      unit,
      stuffed: false,
      min_total_minutes: result ? Math.round(result.minTotal) : undefined,
      max_total_minutes: result ? Math.round(result.maxTotal) : undefined,
    },
  });

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <form
        className="space-y-7 rounded-sm border border-border bg-card p-6 lg:p-8"
        onSubmit={(e) => e.preventDefault()}
      >
        <div>
          <label
            htmlFor="weight"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground"
          >
            Whole-duck weight
          </label>
          {requireWeightConfirmation && (
            <p id="weight-confirmation" className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Enter the actual weight of one duck. Your serving estimate is not carried over.
              Do not enter the combined weight of multiple birds.
            </p>
          )}
          <div className="mt-2 flex gap-2">
            <input
              id="weight"
              aria-describedby={requireWeightConfirmation ? "weight-confirmation" : undefined}
              type="number"
              min={0.1}
              step="any"
              inputMode="decimal"
              value={weightInput}
              onChange={(e) => setWeightInput(e.target.value)}
              className="h-12 w-full rounded-sm border border-input bg-background px-3 text-base"
            />
            <div className="flex overflow-hidden rounded-sm border border-input">
              {(["kg", "lb"] as Unit[]).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => {
                    if (u === unit) return;
                    if (validWeight) {
                      const converted = u === "kg" ? parsedWeight * 0.45359237 : parsedWeight / 0.45359237;
                      setWeightInput(String(Number(converted.toFixed(5))));
                    }
                    setUnit(u);
                  }}
                  aria-pressed={unit === u}
                  className={`px-3 text-sm font-medium ${
                    unit === u
                      ? "bg-secondary text-primary"
                      : "bg-background text-muted-foreground"
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>
          {!validWeight && (!requireWeightConfirmation || weightInput !== "") && (
            <p className="mt-2 text-xs text-destructive">Enter a weight greater than zero.</p>
          )}
        </div>

        <p className="rounded-sm border border-border p-3 text-sm text-muted-foreground">
          For a fully thawed, unstuffed 4–6 lb whole duck roasting at 350°F (177°C).
        </p>

        <div>
          <label
            htmlFor="serve-time"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground"
          >
            Target serving time
          </label>
          <input
            id="serve-time"
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            className="mt-2 h-12 w-full rounded-sm border border-input bg-background px-3 text-base"
          />
        </div>
      </form>

      <div className="rounded-sm bg-forest p-6 text-forest-foreground lg:p-8" aria-live="polite">
        <span className="eyebrow text-accent">Planning range</span>
        {result ? (
          <>
            <p className="mt-4 font-display text-4xl leading-tight lg:text-5xl">
              {fmtMinutes(result.minTotal)} – {fmtMinutes(result.maxTotal)}
            </p>
            <p className="mt-3 text-sm text-forest-foreground/80">
              Estimated oven time at 350°F (177°C), before resting.
            </p>
            <dl className="mt-7 space-y-3 border-t border-forest-foreground/15 pt-5 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-forest-foreground/70">Rest before carving</dt>
                <dd>{result.rest} min</dd>
              </div>
              {prepStart && (
                <div className="flex justify-between gap-4">
                  <dt className="text-forest-foreground/70">Suggested prep-start time</dt>
                  <dd>{prepStart}</dd>
                </div>
              )}
            </dl>
            <p className="mt-6 text-xs leading-relaxed text-forest-foreground/60">
              Use a food thermometer. Confirm at least 165°F (74°C) at the innermost thigh and
              wing and the thickest part of the breast before removing the duck.
            </p>
          </>
        ) : (
          <p className="mt-4 text-sm text-forest-foreground/80">
            {requireWeightConfirmation && weightInput === "" && (
              <>Enter the actual weight of one bird to see its estimated oven time.{" "}</>
            )}
            This chart covers whole ducks from 4 to 6 lb (about 1.81 to 2.72 kg). No time is estimated for other weights.
          </p>
        )}
      </div>
      {result && afterResult && <div className="lg:col-span-2">{afterResult}</div>}
    </div>
  );
}
