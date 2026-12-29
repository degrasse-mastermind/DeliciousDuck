import {readFileSync} from "node:fs";
import {describe,it,expect} from "vitest";
import {allConversionPlacementIds, buildConversionPathClickEvent, INLINE_CONVERSION_PATHS, conversionPathsForSource} from "@/data/conversion-paths";
const sourcePath="/learn/how-to-thaw-duck";
const destination="/gear/best-thermometer-for-duck";
const placement="thaw_to_cook_thermometer_options";
const guide = readFileSync("src/routes/learn.how-to-thaw-duck.tsx","utf8");
describe("thaw-to-cook thermometer handoff",()=>{
 it("registers one unique, internal, path-only click without changing existing sourcing",()=>{
  const row = INLINE_CONVERSION_PATHS[placement];
  expect(row).toEqual({sourcePath,destination,intent:"temperature_verification"});
  expect(allConversionPlacementIds().filter(x=>x===placement)).toHaveLength(1);
  expect(conversionPathsForSource(sourcePath).filter(p=>p.placement==="thaw_duck_to_sourcing_guide")).toHaveLength(1);
  expect(buildConversionPathClickEvent({...row,placement,sourcePath:sourcePath+"?private=1#x"})).toEqual({
    name:"internal_conversion_click",
    params:{source_path:sourcePath,destination_path:destination,destination_slug:"best-thermometer-for-duck",intent:"temperature_verification",placement}
  });
 });
 it("offers a single anchored internal link only after the urgent thaw instructions, with no new merchant links",()=>{
  expect(guide.match(/data-placement=\{THAW_PROBE_PLACEMENT\}/g)).toHaveLength(1);
  expect(guide).toContain('hash="thermometer_options"');
  expect(guide.indexOf('label="Ready to cook?"')).toBeGreaterThan(guide.indexOf('id="how-long-keeps"'));
  expect(guide).toContain("Use the reliable food thermometer you already have.");
  expect(guide).toContain("Do not delay cooking after cold-water or microwave thawing to shop for equipment.");
  expect(guide).toContain("must be cooked immediately afterward");
  expect(guide).toContain("immediately afterward — never let microwave-thawed poultry sit");
  expect(guide).not.toMatch(/amazon\.com|affiliate_click|trackCommercialClick/);
  const target=readFileSync("src/routes/gear.best-thermometer-for-duck.tsx","utf8");
  const anchor=target.slice(target.indexOf('id="thermometer_options"'));
  expect(anchor.indexOf("<DisclosureBanner />")).toBeLessThan(anchor.indexOf("<CommercialCallout"));
  expect(anchor).toContain('placement="thermometer_options"');
  expect(anchor).toContain('"amazon-tp19h-thermometer"');
 });
});
