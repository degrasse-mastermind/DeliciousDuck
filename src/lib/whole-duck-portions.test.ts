import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { acquisitionPage } from "../data/acquisition-cluster";
import { guideByPath } from "../data/guides";
import { duckPortionTargets, wholeDuckServings } from "./whole-duck-portions";

const guidePath = "/buy/how-much-duck-per-person";
const source = (file: string) => readFileSync(new URL(file, import.meta.url), "utf8");

describe("whole-duck buying advice", () => {
  it("describes the calculator's 200 g standard portion in the guide metadata", () => {
    expect(acquisitionPage(guidePath)?.answer).toContain("200 g");
    expect(guideByPath(guidePath)?.answer).toContain("200 g");
  });

  it("does not teach the obsolete 180 g and 240 g portions on either page", () => {
    for (const file of [
      "../routes/buy.how-much-duck-per-person.tsx",
      "../routes/tools.whole-duck-serving-calculator.tsx",
    ]) {
      expect(source(file)).not.toMatch(/\b(?:180|240) g\b/);
    }
  });
});

describe("whole-duck portion calculations", () => {
  it.each([
    [4, "hearty", 2.5, 1120, 2.8, 2],
    [8, "standard", 1.9, 1600, 4.0, 3],
    [6, "standard", 3.0, 1200, 3.0, 1],
  ] as const)(
    "agrees on the target for %i %s diners with %f kg birds",
    (guests, appetite, duckWeight, cookedNeededG, minimumRawKg, ducks) => {
      expect(duckPortionTargets(guests, appetite)).toMatchObject({ cookedNeededG, minimumRawKg });
      expect(wholeDuckServings(guests, appetite, false, duckWeight)).toMatchObject({
        cookedNeededG,
        ducks,
      });
    },
  );

  it("only adds the 35% leftovers buffer when selected", () => {
    expect(wholeDuckServings(4, "standard", false, 2.2)).toMatchObject({
      cookedNeededG: 800,
      ducks: 1,
    });
    expect(wholeDuckServings(4, "standard", true, 2.2)).toMatchObject({
      cookedNeededG: 1080,
      ducks: 2,
    });
  });
});
