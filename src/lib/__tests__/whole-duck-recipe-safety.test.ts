import { describe, expect, it } from "vitest";
import { RECIPE_CONTENT } from "@/data/recipe-content";
import { SOURCES } from "@/data/sources";

const slugs = ["roasted-whole-duck", "duck-a-lorange"] as const;

describe("two-stage recipes follow whole-poultry roasting guidance", () => {
  it.each(slugs)("%s uses at least 325°F for rendering in all surfaced instructions", slug => {
    const recipe = RECIPE_CONTENT[slug]!;
    const stage = recipe.steps.find(s => s.title.startsWith("Stage one"))!;
    expect(stage.body).toContain("325°F (163°C)");
    expect(JSON.stringify(recipe)).not.toMatch(/300[–-]325°F/);
    expect(recipe.sourceIds.some(id => SOURCES[id]?.url === "https://www.foodsafety.gov/food-safety-charts/meat-poultry-charts")).toBe(true);
  });

  it.each(slugs)("%s requires all three readings before resting, not carryover", slug => {
    const recipe = RECIPE_CONTENT[slug]!;
    const brown = recipe.steps.find(s => s.title.startsWith("Stage two"))!;
    expect(brown.body).toMatch(/innermost thigh and wing and the thickest part of the breast/);
    expect(brown.body).toMatch(/before taking the bird out/i);
    expect(brown.body).toMatch(/(?:Keep|Continue) cooking if any reading is below 165°F/i);
    expect(recipe.confidence.targetResult).toMatch(/thigh, wing and breast at least 165°F/i);
    expect(recipe.temperatures.rows.flat().join(" ")).not.toMatch(/135–145°F/);
  });

  it.each(slugs)("%s distinguishes steady 350°F planner from its two-stage recipe", slug => {
    const recipe = RECIPE_CONTENT[slug]!;
    const planning = recipe.before.find(s => /timing/.test(s.heading))!;
    expect(planning.body).toContain("350°F");
    expect(planning.body).toMatch(/does not apply to this two-stage method/);
  });

  it("roasted whole duck does not give conflicting glaze timings", () => {
    const recipe = RECIPE_CONTENT["roasted-whole-duck"]!;
    expect(recipe.ingredientGroups.find(g => g.heading.includes("glaze"))?.heading).toContain("last 10–15 minutes");
    expect(recipe.steps.find(s => s.title.startsWith("Stage two"))?.body).toContain("last 10–15 minutes");
  });
});
