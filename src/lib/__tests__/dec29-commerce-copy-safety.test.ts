import { expect, it } from "vitest";
import { readFileSync } from "node:fs";
it("home and gear buyer copy require all three whole-duck readings before removal",()=>{
  const home=readFileSync("src/data/homepage-intent.ts","utf8");
  const gear=readFileSync("src/routes/gear.index.tsx","utf8");
  for (const s of [home,gear]) expect(s).toMatch(/thickest part of the breast.*innermost parts of the thigh and wing.*165°F/);
  expect(home).not.toContain("a thigh reading is what actually ends a roast");
  expect(gear).not.toContain("130–135°F");
});
