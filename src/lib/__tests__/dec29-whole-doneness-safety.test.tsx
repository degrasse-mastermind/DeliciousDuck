// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DonenessGuide } from "@/components/tools/DonenessGuide";
import { readFileSync } from "node:fs";
vi.mock("@/hooks/use-calculator-complete", () => ({ useCalculatorComplete: vi.fn() }));
afterEach(cleanup);
describe("whole-duck removal safety", () => {
  it("keeps the three measured temperatures and a low-reading rule in every whole-bird combination, after changing cuts", () => {
    render(<DonenessGuide />);
    function choose(name: RegExp) { fireEvent.click(screen.getByRole("radio", {name})); }
    function checkWhole() {
      expect(screen.getByText(/thickest part of the breast.*innermost parts of the thigh and wing/i)).toBeTruthy();
      expect(screen.getByText(/all three.*at least 165°F.*before removing/i)).toBeTruthy();
      expect(screen.getByText(/if any reading is below 165°F, keep cooking/i)).toBeTruthy();
    }
    choose(/^Whole duck$/i);
    for (const method of [/^Roasted$/i, /^Grilled \/ smoked$/i]) {
      choose(method);
      for (const target of [/^Juicy breast, tender legs/i, /^Well done throughout$/i]) {
        choose(target); checkWhole();
      }
    }
    choose(/^Breast$/i);
    choose(/^Rosy \/ medium-rare/i);
    expect(screen.getByText(/USDA-endorsed safe temperature/i)).toBeTruthy();
    choose(/^Leg \/ thigh$/i);
    choose(/^Whole duck$/i);
    checkWhole();
  });
  it("states the same three-site pre-removal rule in the thermometer buyer guide", () => {
    const source=readFileSync("src/routes/gear.best-thermometer-for-duck.tsx","utf8");
    expect(source).toContain("all three readings must reach at least 165°F before removing the duck");
    expect(source).not.toMatch(/spot-check confirms the read before carving|final check before carving or slicing/);
    const decision=readFileSync("src/data/decision-guides.ts","utf8");
    expect(decision).not.toContain("final check before carving a whole bird");
    const route=readFileSync("src/routes/tools.duck-doneness-guide.tsx","utf8");
    expect(route).toContain("Never rely on carryover to reach the safe minimum");
  });
});
