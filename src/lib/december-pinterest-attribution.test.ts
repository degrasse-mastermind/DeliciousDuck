import { describe, expect, it, beforeEach, afterEach, vi } from "vitest";
import { pinterestAttribution, trackPinterestLanding, trackCommercialClick } from "./analytics";
import { commercialLinkById } from "../data/commercial-links";
import { captureEvent } from "./posthog";

vi.mock("./posthog", () => ({ captureEvent: vi.fn() }));
const key = "dd_pinterest_attribution";
const legacy = "buyer-guide-sprint-20260924";
const december = "december_2026";
const pins = ["01_christmas_duck_buy", "02_holiday_duck_fat", "03_holiday_portions", "04_roasting_pan", "05_safe_thawing", "06_christmas_roast"];
const legacyPins = ["duck-online-compare-v01", "duck-fat-format-choice-v01"];
const storage = () => {
  const values = new Map<string, string>();
  return { getItem: (k: string) => values.get(k) ?? null, setItem: (k: string, v: string) => values.set(k, v), removeItem: (k: string) => values.delete(k) };
};
const gtag = vi.fn();
let browser: { location: { hostname: string; pathname: string; search: string }; sessionStorage: ReturnType<typeof storage>; localStorage: ReturnType<typeof storage>; gtag: typeof gtag };
function land(campaign: string, medium: string, pin: string, source = "pinterest") {
  browser.location.search = "?" + new URLSearchParams({utm_source:source,utm_medium:medium,utm_campaign:campaign,utm_content:pin,token:"never-store-this"});
  trackPinterestLanding();
}
beforeEach(() => {
  vi.clearAllMocks();
  browser = {location:{hostname:"deliciousduck.com",pathname:"/buy/where-to-buy-duck-online",search:""},sessionStorage:storage(),localStorage:storage(),gtag};
  vi.stubGlobal("window",browser);
});
afterEach(() => vi.unstubAllGlobals());
describe("December Pinterest attribution", () => {
  it.each(pins)("accepts December pin %s", pin => {
    land(december,"organic_social",pin);
    expect(pinterestAttribution()).toEqual({campaign:december,pin});
    expect(captureEvent).toHaveBeenCalledWith("pinterest_landing_view",{pinterest_campaign:december,pinterest_pin:pin,source_path:browser.location.pathname});
    expect(gtag).toHaveBeenCalledTimes(1);
    expect(browser.sessionStorage.getItem(key)).not.toContain("never-store-this");
  });
  it.each(legacyPins)("preserves September pin %s", pin => {
    land(legacy,"social",pin);
    expect(pinterestAttribution()).toEqual({campaign:legacy,pin});
  });
  it.each([[december,"social",pins[0],"pinterest"],[legacy,"organic_social",legacyPins[0],"pinterest"],[december,"organic_social",legacyPins[0],"pinterest"],[legacy,"social",pins[0],"pinterest"],["unknown","organic_social",pins[0],"pinterest"],[december,"organic_social","unknown","pinterest"],[december,"organic_social",pins[0],"email"],["__proto__","social",pins[0],"pinterest"]])("rejects mismatched input %s %s %s %s",(campaign,medium,pin,source)=>{
    land(campaign,medium,pin,source);
    expect(pinterestAttribution()).toBeNull();
    expect(gtag).not.toHaveBeenCalled();
    expect(captureEvent).not.toHaveBeenCalled();
  });
  it("retains attribution on internal navigation and dedupes repeated landing",()=>{
    land(december,"organic_social",pins[0]);
    land(december,"organic_social",pins[0]);
    browser.location.search="";
    browser.location.pathname="/gear/best-roasting-pan-for-duck";
    trackPinterestLanding();
    expect(pinterestAttribution()).toEqual({campaign:december,pin:pins[0]});
    expect(gtag).toHaveBeenCalledTimes(1);
    expect(captureEvent).toHaveBeenCalledTimes(1);
  });
  it("reads historical stored attribution and rejects invalid stored pairs",()=>{
    browser.sessionStorage.setItem(key,JSON.stringify({campaign:legacy,pin:legacyPins[0]}));
    expect(pinterestAttribution()).toEqual({campaign:legacy,pin:legacyPins[0]});
    for(const value of [null,{campaign:december,pin:legacyPins[0]},{campaign:"__proto__",pin:pins[0]}]){
      browser.sessionStorage.setItem(key,JSON.stringify(value));
      expect(pinterestAttribution()).toBeNull();
    }
    browser.sessionStorage.setItem(key,"invalid json");
    expect(pinterestAttribution()).toBeNull();
  });
  it.each(["localhost","preview.example.com"])("blocks nonproduction host %s",host=>{
    browser.location.hostname=host;
    land(december,"organic_social",pins[0]);
    expect(pinterestAttribution()).toBeNull();
    expect(gtag).not.toHaveBeenCalled();
    expect(captureEvent).not.toHaveBeenCalled();
  });
  it.each(["/internal","/internal/report","/api","/api/test"])("blocks private route %s",path=>{
    browser.location.pathname=path;
    land(december,"organic_social",pins[0]);
    expect(pinterestAttribution()).toBeNull();
    expect(gtag).not.toHaveBeenCalled();
    expect(captureEvent).not.toHaveBeenCalled();
  });
  it("blocks QA browser",()=>{
    browser.localStorage.setItem("dd_analytics_optout","1");
    land(december,"organic_social",pins[0]);
    expect(pinterestAttribution()).toBeNull();
    expect(gtag).not.toHaveBeenCalled();
    expect(captureEvent).not.toHaveBeenCalled();
  });
  it("attributes and dedupes both monetized and unpaid clicks after navigation",()=>{
    land(december,"organic_social",pins[0]);
    browser.location.search="";
    browser.location.pathname="/buy/duck-fat-buying-guide";
    const affiliate=commercialLinkById("us-wellness-duck-fat")!;
    const direct=commercialLinkById("culver-duck")!;
    expect(affiliate).toBeDefined();
    expect(direct).toBeDefined();
    for(const link of [affiliate,direct]){
      trackCommercialClick({link,placement:"december-attribution-regression"});
      trackCommercialClick({link,placement:"december-attribution-regression"});
    }
    expect(captureEvent).toHaveBeenCalledTimes(3);
    for(const event of ["affiliate_click","merchant_click"]){
      expect(captureEvent).toHaveBeenCalledWith(event,expect.objectContaining({pinterest_campaign:december,pinterest_pin:pins[0],source_path:browser.location.pathname}));
      expect(gtag).toHaveBeenCalledWith("event",event,expect.objectContaining({pinterest_campaign:december,pinterest_pin:pins[0]}));
    }
    expect(gtag).toHaveBeenCalledTimes(3);
  });
});
