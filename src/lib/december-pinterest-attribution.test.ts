import { describe, expect, it, beforeEach, afterEach, vi } from "vitest";
import {
  pinterestAttribution,
  trackPinterestLanding,
  trackCommercialClick,
  trackDuckBreastClusterClick,
} from "./analytics";
import { commercialLinkById } from "../data/commercial-links";
import type { CaptureResult, PostHogConfig } from "posthog-js";
import { captureEvent, initPostHog, resetPostHogStateForTests } from "./posthog";

const { capture, init } = vi.hoisted(() => ({
  capture: vi.fn(),
  init: vi.fn<(key: string, config: Partial<PostHogConfig>) => void>(),
}));
vi.mock("posthog-js", () => ({ default: { capture, init } }));
const key = "dd_pinterest_attribution";
const legacy = "buyer-guide-sprint-20260924";
const december = "december_2026";
const pins = [
  "01_christmas_duck_buy",
  "02_holiday_duck_fat",
  "03_holiday_portions",
  "04_roasting_pan",
  "05_safe_thawing",
  "06_christmas_roast",
] as const;
const legacyPins = ["duck-online-compare-v01", "duck-fat-format-choice-v01"] as const;
const storage = () => {
  const values = new Map<string, string>();
  return {
    getItem: (k: string) => values.get(k) ?? null,
    setItem: (k: string, v: string) => values.set(k, v),
    removeItem: (k: string) => values.delete(k),
  };
};
const gtag = vi.fn();
let browser: {
  location: { origin: string; hostname: string; pathname: string; search: string };
  sessionStorage: ReturnType<typeof storage>;
  localStorage: ReturnType<typeof storage>;
  gtag: typeof gtag;
};
function land(campaign: string, medium: string, pin: string, source = "pinterest") {
  browser.location.search =
    "?" +
    new URLSearchParams({
      utm_source: source,
      utm_medium: medium,
      utm_campaign: campaign,
      utm_content: pin,
      token: "never-store-this",
    });
  trackPinterestLanding();
}
beforeEach(() => {
  vi.clearAllMocks();
  resetPostHogStateForTests();
  vi.stubGlobal(
    "fetch",
    vi.fn(() => {
      throw new Error("External requests are blocked");
    }),
  );
  vi.stubGlobal("XMLHttpRequest", undefined);
  vi.stubGlobal("navigator", { sendBeacon: vi.fn(() => false) });
  browser = {
    location: {
      origin: "https://deliciousduck.com",
      hostname: "deliciousduck.com",
      pathname: "/buy/where-to-buy-duck-online",
      search: "",
    },
    sessionStorage: storage(),
    localStorage: storage(),
    gtag,
  };
  vi.stubGlobal("window", browser);
  initPostHog();
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});
describe("December Pinterest attribution", () => {
  it.each(pins)("accepts December pin %s", (pin) => {
    land(december, "organic_social", pin);
    expect(pinterestAttribution()).toEqual({ campaign: december, pin });
    expect(capture).toHaveBeenCalledWith("pinterest_landing_view", {
      pinterest_campaign: december,
      pinterest_pin: pin,
      source_path: browser.location.pathname,
    });
    expect(gtag).toHaveBeenCalledTimes(1);
    expect(browser.sessionStorage.getItem(key)).not.toContain("never-store-this");
  });
  it.each(legacyPins)("preserves September pin %s", (pin) => {
    land(legacy, "social", pin);
    expect(pinterestAttribution()).toEqual({ campaign: legacy, pin });
  });
  it.each([
    [december, "social", pins[0], "pinterest"],
    [legacy, "organic_social", legacyPins[0], "pinterest"],
    [december, "organic_social", legacyPins[0], "pinterest"],
    [legacy, "social", pins[0], "pinterest"],
    ["unknown", "organic_social", pins[0], "pinterest"],
    [december, "organic_social", "unknown", "pinterest"],
    [december, "organic_social", pins[0], "email"],
    ["__proto__", "social", pins[0], "pinterest"],
  ])("rejects mismatched input %s %s %s %s", (campaign, medium, pin, source) => {
    land(campaign, medium, pin, source);
    expect(pinterestAttribution()).toBeNull();
    expect(gtag).not.toHaveBeenCalled();
    expect(capture).not.toHaveBeenCalled();
  });
  it("retains attribution on internal navigation and dedupes repeated landing", () => {
    land(december, "organic_social", pins[0]);
    land(december, "organic_social", pins[0]);
    browser.location.search = "";
    browser.location.pathname = "/gear/best-roasting-pan-for-duck";
    trackPinterestLanding();
    expect(pinterestAttribution()).toEqual({ campaign: december, pin: pins[0] });
    expect(gtag).toHaveBeenCalledTimes(1);
    expect(capture).toHaveBeenCalledTimes(1);
  });
  it("reads historical stored attribution and rejects invalid stored pairs", () => {
    browser.sessionStorage.setItem(key, JSON.stringify({ campaign: legacy, pin: legacyPins[0] }));
    expect(pinterestAttribution()).toEqual({ campaign: legacy, pin: legacyPins[0] });
    for (const value of [
      null,
      { campaign: december, pin: legacyPins[0] },
      { campaign: "__proto__", pin: pins[0] },
    ]) {
      browser.sessionStorage.setItem(key, JSON.stringify(value));
      expect(pinterestAttribution()).toBeNull();
    }
    browser.sessionStorage.setItem(key, "invalid json");
    expect(pinterestAttribution()).toBeNull();
  });
  it.each(["localhost", "preview.example.com"])("blocks nonproduction host %s", (host) => {
    browser.location.hostname = host;
    land(december, "organic_social", pins[0]);
    expect(pinterestAttribution()).toBeNull();
    expect(gtag).not.toHaveBeenCalled();
    expect(capture).not.toHaveBeenCalled();
  });
  it.each(["/internal", "/internal/report", "/api", "/api/test"])(
    "blocks private route %s",
    (path) => {
      browser.location.pathname = path;
      land(december, "organic_social", pins[0]);
      expect(pinterestAttribution()).toBeNull();
      expect(gtag).not.toHaveBeenCalled();
      expect(capture).not.toHaveBeenCalled();
    },
  );
  it("blocks QA browser", () => {
    browser.localStorage.setItem("dd_analytics_optout", "1");
    land(december, "organic_social", pins[0]);
    expect(pinterestAttribution()).toBeNull();
    expect(gtag).not.toHaveBeenCalled();
    expect(capture).not.toHaveBeenCalled();
  });
  it("attributes and dedupes both monetized and unpaid clicks after navigation", () => {
    land(december, "organic_social", pins[0]);
    browser.location.search = "";
    browser.location.pathname = "/buy/duck-fat-buying-guide";
    const affiliate = commercialLinkById("us-wellness-duck-fat")!;
    const direct = commercialLinkById("culver-duck")!;
    expect(affiliate).toBeDefined();
    expect(direct).toBeDefined();
    for (const link of [affiliate, direct]) {
      trackCommercialClick({ link, placement: "december-attribution-regression" });
      trackCommercialClick({ link, placement: "december-attribution-regression" });
    }
    expect(capture).toHaveBeenCalledTimes(3);
    for (const event of ["affiliate_click", "merchant_click"]) {
      expect(capture).toHaveBeenCalledWith(
        event,
        expect.objectContaining({
          pinterest_campaign: december,
          pinterest_pin: pins[0],
          source_path: browser.location.pathname,
        }),
      );
      expect(gtag).toHaveBeenCalledWith(
        "event",
        event,
        expect.objectContaining({ pinterest_campaign: december, pinterest_pin: pins[0] }),
      );
    }
    expect(gtag).toHaveBeenCalledTimes(3);
  });
});

const gaEnvelope = { send_to: "G-E15CFY209D", transport_type: "beacon" };
// December paths from the scheduled Pin destinations. September paths are fixtures.
const campaignPins = [
  ...(
    [
      [pins[0], "/buy/where-to-buy-duck-online"],
      [pins[1], "/buy/duck-fat-buying-guide"],
      [pins[2], "/buy/how-much-duck-per-person"],
      [pins[3], "/gear/best-roasting-pan-for-duck"],
      [pins[4], "/learn/how-to-thaw-duck"],
      [pins[5], "/cook/whole-roast-duck"],
    ] as const
  ).map(([pin, path]) => ({ pin, path, campaign: december, medium: "organic_social" })),
  { pin: legacyPins[0], path: "/buy/where-to-buy-duck-online", campaign: legacy, medium: "social" },
  { pin: legacyPins[1], path: "/buy/duck-fat-buying-guide", campaign: legacy, medium: "social" },
];

describe("Pinterest release payloads", () => {
  it.each(campaignPins)(
    "sends exact landing and both commercial events for $pin",
    ({ pin, path, campaign, medium }) => {
      browser.location.pathname = path;
      const attribution = { pinterest_campaign: campaign, pinterest_pin: pin };
      const landing = { ...attribution, source_path: browser.location.pathname };
      land(campaign, medium, pin);
      expect(gtag.mock.calls).toEqual([
        ["event", "pinterest_landing_view", { ...gaEnvelope, ...landing }],
      ]);
      expect(capture.mock.calls).toEqual([["pinterest_landing_view", landing]]);
      expect(JSON.parse(browser.sessionStorage.getItem(key)!)).toEqual({ campaign, pin });

      browser.location.search = "?t=mailbox-test-token";
      browser.location.pathname = "/buy/duck-fat-buying-guide";
      const common = { ...attribution, source_path: browser.location.pathname, placement: pin };
      const affiliate = {
        ...common,
        commercial_link_id: "us-wellness-duck-fat",
        merchant: "US Wellness Meats",
        merchant_id: "us-wellness-meats",
        category: "duck_fat",
        relationship: "affiliate_active",
        destination_host: "grasslandbeefllc.sjv.io",
        affiliate: true,
      };
      const direct = {
        ...common,
        commercial_link_id: "culver-duck",
        merchant: "Culver Duck",
        merchant_id: "culver-duck",
        category: "duck_source",
        relationship: "direct",
        destination_host: "culverduck.com",
        affiliate: false,
      };
      trackCommercialClick({ link: commercialLinkById("us-wellness-duck-fat")!, placement: pin });
      trackCommercialClick({ link: commercialLinkById("culver-duck")!, placement: pin });
      expect(gtag.mock.calls.slice(1)).toEqual([
        ["event", "affiliate_click", { ...gaEnvelope, ...affiliate }],
        ["event", "merchant_click", { ...gaEnvelope, ...direct }],
      ]);
      expect(capture.mock.calls.slice(1)).toEqual([
        ["affiliate_click", affiliate],
        ["merchant_click", direct],
      ]);
    },
  );

  it("filters unapproved PostHog fields and removes tokens from SDK URL properties", () => {
    captureEvent("pinterest_landing_view", {
      pinterest_campaign: december,
      pinterest_pin: "",
      source_path: undefined,
      token: "mailbox-test-token",
      email: "visitor@example.test",
    });
    expect(capture.mock.calls).toEqual([
      ["pinterest_landing_view", { pinterest_campaign: december }],
    ]);

    const beforeSend = init.mock.calls[0]?.[1].before_send;
    expect(typeof beforeSend).toBe("function");
    if (typeof beforeSend !== "function") throw new Error("Missing PostHog before_send hook");
    const event: CaptureResult = {
      uuid: "local-test-event",
      event: "pinterest_landing_view",
      properties: {
        $current_url: "/newsletter/unsubscribe?t=mailbox-test-token#private",
        $referrer: "https://www.pinterest.com/pin/123?token=referrer-test-token",
        $initial_referrer: "https://www.pinterest.com/pin/456#initial-test-token",
        $previous_url: "http://[bad-url]?t=previous-test-token",
        $session_entry_url: "https://deliciousduck.com/newsletter/unsubscribe?t=session-test-token",
        $session_entry_referrer: "https://www.pinterest.com/pin/789?t=session-referrer-test-token",
        $initial_current_url:
          "https://deliciousduck.com/newsletter/unsubscribe?t=initial-url-test-token",
        pinterest_campaign: december,
      },
      $set_once: {
        $initial_current_url: "https://deliciousduck.com/newsletter/unsubscribe?t=first-test-token",
        $referrer: "https://www.pinterest.com/pin/789?t=first-referrer-test-token",
        $pathname: "/newsletter/unsubscribe",
      },
    };
    const sanitized = beforeSend(event);
    expect(sanitized?.properties).toEqual({
      $current_url: "https://deliciousduck.com/newsletter/unsubscribe",
      $referrer: "https://www.pinterest.com/pin/123",
      $initial_referrer: "https://www.pinterest.com/pin/456",
      $session_entry_url: "https://deliciousduck.com/newsletter/unsubscribe",
      $session_entry_referrer: "https://www.pinterest.com/pin/789",
      $initial_current_url: "https://deliciousduck.com/newsletter/unsubscribe",
      pinterest_campaign: december,
    });
    expect(sanitized?.$set_once).toEqual({
      $initial_current_url: "https://deliciousduck.com/newsletter/unsubscribe",
      $referrer: "https://www.pinterest.com/pin/789",
      $pathname: "/newsletter/unsubscribe",
    });
  });

  it.each(["getItem", "setItem"] as const)(
    "keeps analytics best-effort when session storage %s throws",
    (method) => {
      vi.spyOn(browser.sessionStorage, method).mockImplementation(() => {
        throw new Error("Storage unavailable");
      });
      expect(() => land(december, "organic_social", pins[0])).not.toThrow();
      expect(pinterestAttribution()).toBeNull();
      expect(gtag).toHaveBeenCalledTimes(1);
      expect(capture).toHaveBeenCalledTimes(1);
    },
  );

  it("updates last-touch attribution across valid campaigns and back", () => {
    for (const { campaign, medium, pin } of [
      { campaign: december, medium: "organic_social", pin: pins[0] },
      { campaign: legacy, medium: "social", pin: legacyPins[0] },
      { campaign: december, medium: "organic_social", pin: pins[1] },
      { campaign: december, medium: "organic_social", pin: pins[0] },
    ]) {
      land(campaign, medium, pin);
      expect(pinterestAttribution()).toEqual({ campaign, pin });
    }
    expect(gtag).toHaveBeenCalledTimes(4);
    expect(capture).toHaveBeenCalledTimes(4);
  });

  it.each(["utm_source", "utm_medium", "utm_campaign", "utm_content"])(
    "ignores conflicting duplicate %s without overwriting stored attribution",
    (parameter) => {
      land(legacy, "social", legacyPins[0]);
      browser.location.search = `?utm_source=pinterest&utm_medium=organic_social&utm_campaign=${december}&utm_content=${pins[0]}&${parameter}=conflict`;
      trackPinterestLanding();
      expect(pinterestAttribution()).toEqual({ campaign: legacy, pin: legacyPins[0] });
      expect(gtag).toHaveBeenCalledTimes(1);
      expect(capture).toHaveBeenCalledTimes(1);
    },
  );

  it("does not carry Pinterest attribution into a fresh session", () => {
    land(december, "organic_social", pins[0]);
    browser.sessionStorage = storage();
    browser.location.search = "";
    trackPinterestLanding();
    expect(pinterestAttribution()).toBeNull();
    trackCommercialClick({ link: commercialLinkById("culver-duck")!, placement: "fresh-session" });
    for (const payload of [gtag.mock.calls[1]?.[2], capture.mock.calls[1]?.[1]]) {
      expect(payload).toBeDefined();
      expect(payload).not.toHaveProperty("pinterest_campaign");
      expect(payload).not.toHaveProperty("pinterest_pin");
    }
  });

  it("suppresses duplicates through 1500 ms and sends again at 1501 ms", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-04T12:00:00Z"));
    const start = Date.now();
    const click = () =>
      trackCommercialClick({
        link: commercialLinkById("culver-duck")!,
        placement: "clock-boundary",
      });
    for (const [elapsed, count] of [
      [0, 1],
      [0, 1],
      [1499, 1],
      [1500, 1],
      [1501, 2],
    ] as const) {
      vi.setSystemTime(start + elapsed);
      click();
      expect(gtag).toHaveBeenCalledTimes(count);
      expect(capture).toHaveBeenCalledTimes(count);
    }
  });
});

it("accepts identical repeats of campaign parameters", () => {
  land(december, "organic_social", pins[0]);
  const originalQuery = browser.location.search.slice(1);
  browser.sessionStorage = storage();
  browser.location.search += "&" + originalQuery;
  trackPinterestLanding();
  expect(pinterestAttribution()).toEqual({ campaign: december, pin: pins[0] });
  expect(gtag).toHaveBeenCalledTimes(2);
  expect(capture).toHaveBeenCalledTimes(2);
});

it("preserves the GA4-only doneness thermometer callout event in a Pinterest session", () => {
  land(december, "organic_social", pins[0]);
  browser.location.pathname = "/learn/duck-breast-temperature-doneness";
  browser.location.search = "";
  const click = {
    destinationPath: "/gear/best-thermometer-for-duck",
    destinationGroup: "buying" as const,
    placement: "doneness_thermometer_card",
  };
  trackDuckBreastClusterClick(click);
  trackDuckBreastClusterClick(click);
  expect(gtag.mock.calls.slice(1)).toEqual([
    [
      "event",
      "duck_breast_cluster_click",
      {
        ...gaEnvelope,
        destination_slug: "best-thermometer-for-duck",
        destination_group: "buying",
        source_path: "/learn/duck-breast-temperature-doneness",
        placement: "doneness_thermometer_card",
      },
    ],
  ]);
  expect(capture).toHaveBeenCalledTimes(1);
});
