import { describe, expect, it } from "vitest";
import { wholeDuckRoastPlan } from "../whole-duck-roast-plan";

describe("source-backed whole duck roast planning", () => {
  it("matches the 5 lb federal range and backs up from dinner", () => {
    expect(wholeDuckRoastPlan(5, "lb", "18:00")).toEqual({
      minTotal: 150, maxTotal: 175, rest: 20, prepStart: "14:25",
    });
    expect(wholeDuckRoastPlan(2.26796185, "kg", "18:00")).toEqual(wholeDuckRoastPlan(5, "lb", "18:00"));
  });
  it("labels a previous-day start without treating midnight as absent", () => {
    expect(wholeDuckRoastPlan(5, "lb", "00:30")?.prepStart).toBe("20:55 (previous day)");
    expect(wholeDuckRoastPlan(5, "lb", "03:35")?.prepStart).toBe("00:00");
    expect(wholeDuckRoastPlan(5, "lb", "24:00")?.prepStart).toBeNull();
  });
  it("does not calculate unsupported weights", () => {
    expect(wholeDuckRoastPlan(3.9, "lb", "18:00")).toBeNull();
    expect(wholeDuckRoastPlan(6.1, "lb", "18:00")).toBeNull();
    expect(wholeDuckRoastPlan(4, "lb", "18:00")?.minTotal).toBe(120);
    expect(wholeDuckRoastPlan(6, "lb", "18:00")?.maxTotal).toBe(210);
  });
});
