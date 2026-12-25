import { describe, it, expect } from "vitest";
import { RECIPE_CONTENT } from "@/data/recipe-content";
import { SOURCES } from "@/data/sources";
import { recipeSchema, faqSchema } from "@/lib/seo";
import { readFileSync } from "node:fs";

const smoked = RECIPE_CONTENT["smoked-duck-with-plum-sauce"]!;
const peking = RECIPE_CONTENT["peking-duck-at-home"]!;
const wholeGate = /innermost thigh and wing and the thickest part of the breast/;
const belowGate = /continue cooking if any reading is below 165°F/i;

function instructions(content: typeof smoked) {
  return recipeSchema({
    name: content.slug, description: content.intro, category: "Duck",
    prepTime: "PT30M", cookTime: "PT120M", totalTime: "PT150M", recipeYield: "4",
    instructions: content.steps.map(s => ({name:s.title,text:s.body})),
  }).recipeInstructions!;
}

describe("smoked and Peking duck measured finish, not a color or time gate", () => {
  it("requires measured safe temperatures for both smoked whole bird and breasts before rest", () => {
    const gate = smoked.steps.find(s => /check.*temperatures/i.test(s.title))!;
    expect(gate?.body).toMatch(wholeGate);
    expect(gate.body).toMatch(/each bone-in breast separately/i);
    expect(gate.body).toMatch(belowGate);
    expect(gate.body).toMatch(/before resting or slicing/i);
    expect(smoked.steps.findIndex(s=>s === gate)).toBeLessThan(smoked.steps.findIndex(s=>/rest and slice/i.test(s.title)));
    expect(smoked.confidence.targetResult).toMatch(/165°F/);
    expect(JSON.stringify(smoked)).not.toMatch(/130–140°F|135–145°F|smoking to a lower breast temperature/i);
    expect(smoked.sourceIds.some(id => SOURCES[id]?.url === "https://ask.fsis.usda.gov/article/Do-you-need-a-thermometer-when-smoking-meat")).toBe(true);
  });
  it("requires all three Peking duck readings before removal and rest, not just tender legs", () => {
    const gate = peking.steps.find(s=>/check.*rest/i.test(s.title))!;
    expect(gate.body).toMatch(wholeGate);
    expect(gate.body).toMatch(belowGate);
    expect(gate.body).toMatch(/before removing the duck/i);
    expect(peking.confidence.targetResult).toMatch(/thigh, wing and breast at least 165°F/i);
    expect(faqSchema(peking.faq).mainEntity.find(x=>/pink meat/i.test(x.name))?.acceptedAnswer.text).toMatch(wholeGate);
  });
  it("never uses a smoking fat tray as a reason to pour water or carry hot grease", () => {
    expect(JSON.stringify(peking)).not.toMatch(/add a cup of water|pouring the fat out|pour the fat off|drain the tray twice/i);
    const smoke = peking.quackFix.find(x=>/smoke/i.test(x.symptom))!;
    expect(smoke.fixNow).toMatch(/turn off the oven/i);
    expect(smoke.fixNow).toMatch(/never add water/i);
    expect(smoke.fixNow).toMatch(/keep the oven door closed/i);
    expect(smoke.fixNow).toMatch(/911/);
    expect(peking.sourceIds.some(id=>SOURCES[id]?.url.includes("usfa.fema.gov"))).toBe(true);
  });
  it.each([smoked,peking])("$slug requires the same gate in machine-readable steps", content => {
    const schema = instructions(content);
    const gate = schema.find(s=>s.text.match(wholeGate));
    expect(gate?.text).toMatch(belowGate);
    expect(gate?.text).toMatch(/165°F/);
    const route = readFileSync("src/routes/recipes.$slug.tsx", "utf8");
    expect(route).toContain("instructions: content.steps.map((s) => ({ name: s.title, text: s.body }))");
    expect(route).toContain("<StepList steps={content.steps} />");
  });
});
