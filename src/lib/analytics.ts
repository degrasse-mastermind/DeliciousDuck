/**
 * Thin, browser-safe wrapper around the global gtag.js tag installed once in
 * `src/routes/__root.tsx` (GA4, G-E15CFY209D).
 *
 * Every helper here no-ops when there is no browser or no `window.gtag`
 * (SSR, prerender, ad-blockers), so call sites never need to guard.
 * Event names are stable snake_case and defined in one place.
 */

import {
  buildClusterClickEvent,
  CLUSTER_CLICK_EVENT,
  type ClusterGroup,
} from "./duck-breast-cluster";
import { buildCommercialClickEvent, COMMERCIAL_EVENTS } from "./commercial-events";
import {
  buildConversionPathClickEvent,
  CONVERSION_PATH_CLICK_EVENT,
  type ConversionIntent,
} from "@/data/conversion-paths";
import {
  buildCommercialPageViewEvent,
  buildLeadMagnetDownloadEvent,
  buildOutboundSocialClickEvent,
  ENGAGEMENT_EVENTS,
} from "./engagement-events";
import type { CommercialLinkEntry } from "@/data/commercial-links";
import {
  buildImpressionEvent,
  impressionDedupeKey,
  IMPRESSION_EVENTS,
  markImpressionOnce,
  type DestinationType,
  type ImpressionEventInput,
  type ImpressionEventName,
  type ModuleType,
  type NewsletterErrorType,
} from "./impression-events";
import {
  buildGamePlanEvent,
  GAME_PLAN_EVENTS,
  type GamePlanPlacement,
  type GamePlanEventInput,
  type GamePlanEventName,
  type GamePlanExportAction,
  type GamePlanResultType,
  type GamePlanStep,
} from "./game-plan-events";
import type {
  GamePlanConcern,
  GamePlanCut,
  GamePlanMethod,
  GamePlanPartySize,
  GamePlanSelection,
} from "@/data/duck-game-plan";
import {
  buildPartnerInquiryClickEvent,
  PARTNER_EVENTS,
  type PartnerPlacement,
} from "./partner-events";
import { captureEvent } from "./posthog";
import { analyticsEnabled, syncGaRoutePolicy } from "./analytics-gate";

type GtagParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/** Single source of truth for the GA4 property. */
export const GA_MEASUREMENT_ID = "G-E15CFY209D";

export const ANALYTICS_EVENTS = {
  affiliateClick: COMMERCIAL_EVENTS.affiliateClick,
  merchantClick: COMMERCIAL_EVENTS.merchantClick,
  newsletterIntent: "newsletter_intent",
  newsletterSignup: "newsletter_signup",
  newsletterPostsignupClick: "newsletter_postsignup_click",
  newsletterInterestSelected: "newsletter_interest_selected",
  emailLandingView: "email_landing_view",
  pinterestLandingView: "pinterest_landing_view",
  duckDropCtaClick: "duck_drop_cta_click",
  calculatorComplete: "calculator_complete",
  starterGuideView: "starter_guide_view",
  starterGuidePrint: "starter_guide_print",
  planPrint: "plan_print",

  duckBreastClusterClick: CLUSTER_CLICK_EVENT,
  internalConversionClick: CONVERSION_PATH_CLICK_EVENT,
  commercialPageView: ENGAGEMENT_EVENTS.commercialPageView,
  leadMagnetDownload: ENGAGEMENT_EVENTS.leadMagnetDownload,
  outboundSocialClick: ENGAGEMENT_EVENTS.outboundSocialClick,

  newsletterOfferView: IMPRESSION_EVENTS.newsletterOfferView,
  newsletterFormStart: IMPRESSION_EVENTS.newsletterFormStart,
  newsletterFormError: IMPRESSION_EVENTS.newsletterFormError,
  conversionModuleView: IMPRESSION_EVENTS.conversionModuleView,

  gamePlanStart: GAME_PLAN_EVENTS.start,
  gamePlanStepComplete: GAME_PLAN_EVENTS.stepComplete,
  gamePlanSignup: GAME_PLAN_EVENTS.signup,
  gamePlanResultView: GAME_PLAN_EVENTS.resultView,
  gamePlanInternalClick: GAME_PLAN_EVENTS.internalClick,
  gamePlanEntryClick: GAME_PLAN_EVENTS.entryClick,
  gamePlanExport: GAME_PLAN_EVENTS.export,
  partnerInquiryClick: PARTNER_EVENTS.inquiryClick,
} as const;

/** Current path, safe on the server. */
export function currentPagePath(): string | undefined {
  if (typeof window === "undefined") return undefined;
  return window.location.pathname;
}

/**
 * Path-only, defensive normalization for analytics payloads.
 *
 * Strips any query string or hash that ever reached us, so mailbox tokens and
 * other query parameters can never leave the page inside an event property.
 */
export function normalizedPath(raw = currentPagePath()): string | undefined {
  if (!raw) return undefined;
  const path = (raw.split("#")[0] ?? "").split("?")[0] ?? "";
  if (!path) return "/";
  return path.startsWith("/") ? path : `/${path}`;
}

/** Drop undefined values so GA never receives empty parameters. */
function clean(params: GtagParams): GtagParams {
  const out: GtagParams = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") out[key] = value;
  }
  return out;
}

/**
 * Make sure a `gtag` queue exists before we push.
 *
 * gtag.js loads async, so a fast click can happen before the library is ready.
 * The standard snippet's stub pushes into `window.dataLayer`, which gtag.js
 * replays once it loads — so recreating the stub here means no event is lost
 * even if the inline snippet has not run yet.
 */
function ensureGtag(): ((...args: unknown[]) => void) | undefined {
  if (typeof window === "undefined") return undefined;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtagStub(...args: unknown[]) {
      // gtag.js slices whatever array-like it finds in the queue, so an args
      // array is replayed the same way the official snippet's `arguments` is —
      // and unlike `arguments`, it survives rest-parameter transpilation.
      window.dataLayer!.push(args as unknown as IArguments);
    };
  }
  return window.gtag;
}

/** Opt into GA4 DebugView with `?ga_debug=1` — no PII, no persistence. */
function debugFlag(): GtagParams {
  if (typeof window === "undefined") return {};
  return window.location.search.includes("ga_debug=1") ? { debug_mode: true } : {};
}

export function trackEvent(name: string, params: GtagParams = {}): void {
  // Canonical public hosts only, and never on /internal/* or /api/*.
  if (!analyticsEnabled()) return;
  const gtag = ensureGtag();
  if (!gtag) return;
  gtag("event", name, {
    send_to: GA_MEASUREMENT_ID,
    // sendBeacon survives the page being backgrounded or unloaded by an
    // outbound click, which is exactly when affiliate events fire.
    transport_type: "beacon",
    ...debugFlag(),
    ...clean(params),
  });
}

/** SPA route change page view — gtag.js only auto-tracks the first load. */
export function trackPageView(path: string, title?: string): void {
  // Keep the documented GA kill switch aligned with the route before anything
  // else: on a blocked path this also stops gtag's automatic history pageview.
  syncGaRoutePolicy(GA_MEASUREMENT_ID, path);
  if (!analyticsEnabled(path)) return;
  const gtag = ensureGtag();
  if (!gtag) return;
  gtag("event", "page_view", {
    send_to: GA_MEASUREMENT_ID,
    page_path: path,
    // Path only, never `location.href`: token pages carry an opaque mailbox
    // token in the query string, and GA must never receive it.
    page_location:
      typeof window !== "undefined"
        ? `${window.location.origin}${window.location.pathname}`
        : undefined,
    page_title: title,
    ...debugFlag(),
  });
}

export function contentSlugFromPath(path = currentPagePath()): string | undefined {
  if (!path) return undefined;
  const parts = path.split("/").filter(Boolean);
  return parts.length ? parts[parts.length - 1] : "home";
}

/**
 * Dedupe window for outbound commercial clicks.
 *
 * A double-click, a keyboard activation that also fires a click, or a React
 * StrictMode re-invocation would otherwise inflate click counts. Same merchant,
 * placement, path and destination within this window counts once.
 */
const CLICK_DEDUPE_MS = 1500;
const recentClicks = new Map<string, number>();

function shouldSendClick(key: string): boolean {
  const now = Date.now();
  for (const [k, at] of recentClicks) {
    if (now - at > CLICK_DEDUPE_MS) recentClicks.delete(k);
  }
  const last = recentClicks.get(key);
  if (last !== undefined && now - last <= CLICK_DEDUPE_MS) return false;
  recentClicks.set(key, now);
  return true;
}

/* ------------------------------------------------------------------ *
 * Email attribution (campaign-level only, never per-subscriber)
 * ------------------------------------------------------------------ */

const EMAIL_ATTRIBUTION_KEY = "dd_email_attribution";
const PINTEREST_ATTRIBUTION_KEY = "dd_pinterest_attribution";
const PINTEREST_CAMPAIGNS = {
  "buyer-guide-sprint-20260924": {
    medium: "social",
    pins: ["duck-online-compare-v01", "duck-fat-format-choice-v01"],
  },
  december_2026: {
    medium: "organic_social",
    pins: [
      "01_christmas_duck_buy",
      "02_holiday_duck_fat",
      "03_holiday_portions",
      "04_roasting_pan",
      "05_safe_thawing",
      "06_christmas_roast",
    ],
  },
} as const;

type PinterestCampaign = keyof typeof PINTEREST_CAMPAIGNS;

function validPinterestAttribution(campaign: unknown, pin: unknown): PinterestAttribution | null {
  if (typeof campaign !== "string" || typeof pin !== "string") return null;
  if (!Object.prototype.hasOwnProperty.call(PINTEREST_CAMPAIGNS, campaign)) return null;
  const key = campaign as PinterestCampaign;
  if (!(PINTEREST_CAMPAIGNS[key].pins as readonly string[]).includes(pin)) return null;
  return { campaign: key, pin };
}

export interface EmailAttribution {
  campaign?: string | undefined;
  content?: string | undefined;
}

/**
 * Reads the current session's email attribution, if any.
 * Session-scoped and campaign-level: source, campaign and slot names only.
 * Never an address, hash, or subscriber identifier.
 */
export function emailAttribution(): EmailAttribution | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(EMAIL_ATTRIBUTION_KEY);
    return raw ? (JSON.parse(raw) as EmailAttribution) : null;
  } catch {
    return null;
  }
}

export function isEmailAttributedSession(): boolean {
  return emailAttribution() !== null;
}

/**
 * Records an email-sourced landing and fires `email_landing_view` once per
 * session. Called on route changes; reads only UTM parameters we set ourselves.
 */
export function trackEmailLanding(): void {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const medium = params.get("utm_medium");
  const campaign = params.get("utm_campaign") ?? undefined;
  const content = params.get("utm_content") ?? undefined;
  if (medium !== "email") return;

  const existing = emailAttribution();
  try {
    window.sessionStorage.setItem(EMAIL_ATTRIBUTION_KEY, JSON.stringify({ campaign, content }));
  } catch {
    /* storage unavailable — attribution is best-effort only */
  }
  // One landing event per session; later clicks carry email_attributed instead.
  if (existing) return;
  trackEvent(ANALYTICS_EVENTS.emailLandingView, {
    email_campaign: campaign,
    email_slot: content,
    page_path: currentPagePath(),
    content_slug: contentSlugFromPath(),
  });
}

export interface PinterestAttribution {
  campaign: PinterestCampaign;
  pin: string;
}

/**
 * Reads the allowlisted Pinterest campaign attribution for this browser session.
 * Only the known campaign and Pin IDs are retained; raw query strings never leave
 * the landing URL or enter storage.
 */
export function pinterestAttribution(): PinterestAttribution | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(PINTEREST_ATTRIBUTION_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Partial<PinterestAttribution>;
    return validPinterestAttribution(value?.campaign, value?.pin);
  } catch {
    return null;
  }
}

/**
 * Captures approved Pinterest campaign/pin pairs, deduped against the current session attribution.
 * This allows subsequent affiliate and merchant clicks to be attributed without
 * forwarding arbitrary query parameters or storing visitor identifiers.
 */
export function trackPinterestLanding(): void {
  if (!analyticsEnabled()) return;
  const params = new URLSearchParams(window.location.search);
  // Conflicting repeated fields make the campaign ambiguous. Identical repeats are safe.
  const fields = ["utm_source", "utm_medium", "utm_campaign", "utm_content"].map((key) => {
    const [first, ...rest] = params.getAll(key);
    return rest.every((value) => value === first) ? first : undefined;
  });
  const [source, medium, campaign, pin] = fields;
  if (source !== "pinterest") return;
  const attribution = validPinterestAttribution(campaign, pin);
  if (!attribution || medium !== PINTEREST_CAMPAIGNS[attribution.campaign].medium) return;
  const existing = pinterestAttribution();
  try {
    window.sessionStorage.setItem(PINTEREST_ATTRIBUTION_KEY, JSON.stringify(attribution));
  } catch {
    /* storage unavailable — attribution is best-effort only */
  }
  if (existing?.campaign === attribution.campaign && existing.pin === attribution.pin) return;

  const paramsForEvent = {
    pinterest_campaign: attribution.campaign,
    pinterest_pin: attribution.pin,
    source_path: currentPagePath(),
  };
  trackEvent(ANALYTICS_EVENTS.pinterestLandingView, paramsForEvent);
  captureEvent(ANALYTICS_EVENTS.pinterestLandingView, paramsForEvent);
}

/**
 * Internal CTA click on a page reached from the newsletter. Fired only for
 * email-attributed sessions, so it measures the issue's on-site follow-through.
 */
export function trackDuckDropCtaClick(params: {
  linkUrl: string;
  linkText?: string;
  placement?: string;
}): void {
  const attribution = emailAttribution();
  if (!attribution) return;
  const path = currentPagePath();
  if (!shouldSendClick(`duckdrop|${params.linkUrl}|${path}`)) return;
  trackEvent(ANALYTICS_EVENTS.duckDropCtaClick, {
    link_url: params.linkUrl,
    link_text: params.linkText,
    placement: params.placement,
    email_campaign: attribution.campaign,
    email_slot: attribution.content,
    page_path: path,
    content_slug: contentSlugFromPath(path),
  });
}

/*
 * `trackNewsletterInterestSelected` was removed with the in-session preference
 * editor. The `newsletter_interest_selected` event name is kept in
 * ANALYTICS_EVENTS for a future emailed preference page.
 */

/** Hostname as a coarse merchant label — never a partnership claim. */
/**
 * Interaction with a signup surface. Intent, NOT a subscription conversion.
 *
 * No email address or any other PII is ever passed here — the parameters are a
 * placement label, a source label, the controlled interest enum, and the path.
 */
export function trackNewsletterIntent(params: {
  placement?: string;
  source?: string;
  interest?: string;
  listOpen: boolean;
}): void {
  const path = currentPagePath();
  if (!shouldSendClick(`intent|${params.placement}|${params.source}|${path}`)) return;
  trackEvent(ANALYTICS_EVENTS.newsletterIntent, {
    placement: params.placement,
    source: params.source,
    interest: params.interest,
    list_open: params.listOpen,
    page_path: path,
    source_path: path,
    content_slug: contentSlugFromPath(path),
  });
}

/**
 * Successful subscription only — fired after durable persistence resolves.
 *
 * One successful form submission emits exactly one GA4 `newsletter_signup` and
 * exactly one PostHog `newsletter_signup` (the short dedupe window below also
 * guards a double-invocation). Neither carries the email address, subscriber or
 * contact IDs, tokens, full URLs, or query strings.
 *
 * The PostHog payload is a strict allowlist: `placement`, `source`, `interest`,
 * and `source_path` as a normalized path only.
 *
 * Accepted semantics: a duplicate submission of an address already on the list
 * can still produce a signup conversion. The client deliberately cannot learn
 * stored membership state — the server returns one constant shape for every
 * accepted signup — so slightly over-counting conversions is the price of not
 * exposing an address-membership oracle. This is intentional.
 */
export function trackNewsletterSignup(params: {
  placement?: string;
  source?: string;
  interest?: string;
}): void {
  const path = currentPagePath();
  if (!shouldSendClick(`signup|${params.placement}|${path}`)) return;
  trackEvent(ANALYTICS_EVENTS.newsletterSignup, {
    placement: params.placement,
    source: params.source,
    interest: params.interest,
    page_path: path,
    source_path: path,
    content_slug: contentSlugFromPath(path),
  });

  // PostHog mirror — allowlisted properties only, path never a full URL.
  captureEvent(ANALYTICS_EVENTS.newsletterSignup, {
    placement: params.placement,
    source: params.source,
    interest: params.interest,
    source_path: normalizedPath(path),
  });
}

/** Click inside the post-signup "Start here while you wait" module. No PII. */
export function trackNewsletterPostsignupClick(params: {
  placement?: string;
  interest?: string;
  linkUrl: string;
  linkText?: string;
}): void {
  const path = currentPagePath();
  if (!shouldSendClick(`postsignup|${params.linkUrl}|${path}`)) return;
  trackEvent(ANALYTICS_EVENTS.newsletterPostsignupClick, {
    placement: params.placement,
    interest: params.interest,
    link_url: params.linkUrl,
    link_text: params.linkText,
    page_path: path,
    source_path: path,
    content_slug: contentSlugFromPath(path),
  });
}

export function trackCalculatorComplete(params: {
  calculatorName: string;
  toolSlug: string;
  result?: GtagParams;
}): void {
  const path = currentPagePath();
  trackEvent(ANALYTICS_EVENTS.calculatorComplete, {
    calculator_name: params.calculatorName,
    tool_slug: params.toolSlug,
    page_path: path,
    ...clean(params.result ?? {}),
  });
}

/** Genuine page view of the first-party Starter Guide. No PII. */
export function trackStarterGuideView(params: { path: string }): void {
  trackEvent(ANALYTICS_EVENTS.starterGuideView, {
    page_path: params.path,
    content_slug: contentSlugFromPath(params.path),
  });
}

/** User invoked the print action on the Starter Guide quick reference. No PII. */
export function trackStarterGuidePrint(params: { path: string }): void {
  trackEvent(ANALYTICS_EVENTS.starterGuidePrint, {
    page_path: params.path,
    content_slug: contentSlugFromPath(params.path),
  });
}

/**
 * User printed a page's planning checklist. Same shape as the Starter Guide
 * print event plus the stable placement of the control. No PII.
 */
export function trackPlanPrint(params: { placement: string; path: string }): void {
  trackEvent(ANALYTICS_EVENTS.planPrint, {
    page_path: params.path,
    content_slug: contentSlugFromPath(params.path),
    placement: params.placement,
  });
}

/* ------------------------------------------------------------------ *
 * Duck-breast cluster wayfinding
 * ------------------------------------------------------------------ */

/**
 * Internal cluster navigation click. One stable event, four parameters, built
 * by the pure builder in `@/lib/duck-breast-cluster` so the shape is testable
 * without a browser. Never an address, token, query string, or full URL, and
 * completely separate from `affiliate_click`, which is unchanged.
 */
export function trackDuckBreastClusterClick(params: {
  destinationPath: string;
  destinationGroup: ClusterGroup;
  placement: string;
}): void {
  const event = buildClusterClickEvent({
    destinationPath: params.destinationPath,
    destinationGroup: params.destinationGroup,
    sourcePath: currentPagePath(),
    placement: params.placement,
  });
  const key = [
    "cluster",
    event.params.destination_slug,
    event.params.placement,
    event.params.source_path,
  ].join("|");
  if (!shouldSendClick(key)) return;
  trackEvent(event.name, { ...event.params });
}

/* ------------------------------------------------------------------ *
 * Internal commercial conversion paths (DEL-12)
 * ------------------------------------------------------------------ */

/**
 * Internal conversion-path click: a cornerstone page sending a reader to the
 * matching commercial guide, or a commercial guide sending them back to the
 * technique page that explains why an item matters.
 *
 * The `placement` comes from the DEL-12 placement map in
 * `@/data/conversion-paths`, so this event joins the existing
 * `commercial_page_view` recorded on the destination route. Payload is built by
 * a pure builder and carries no address, token, query string, or full URL, and
 * `affiliate_click` semantics are untouched. Never blocks navigation.
 */
export function trackConversionPathClick(params: {
  destination: string;
  intent: ConversionIntent;
  placement: string;
}): void {
  try {
    const event = buildConversionPathClickEvent({
      destination: params.destination,
      intent: params.intent,
      placement: params.placement,
      sourcePath: currentPagePath(),
    });
    const key = [
      "conversion_path",
      event.params.destination_slug,
      event.params.placement,
      event.params.source_path,
    ].join("|");
    if (!shouldSendClick(key)) return;
    trackEvent(event.name, { ...event.params });
    captureEvent(event.name, { ...event.params });
  } catch {
    // Analytics is best-effort. Never let it break an internal navigation.
  }
}

/* ------------------------------------------------------------------ *
 * Outbound commerce (commercial-link registry)
 * ------------------------------------------------------------------ */

/**
 * Fire an outbound-commerce event for a registry link.
 *
 * `affiliate_click` is used only for genuinely monetized destinations;
 * everything else reports `merchant_click`. Tracking never blocks navigation:
 * any failure is swallowed so the click proceeds.
 */
export function trackCommercialClick(input: {
  link: CommercialLinkEntry;
  placement: string;
}): void {
  try {
    const event = buildCommercialClickEvent({
      link: input.link,
      placement: input.placement,
      sourcePath: currentPagePath(),
    });
    const attribution = pinterestAttribution();
    const attributionParams = attribution
      ? {
          pinterest_campaign: attribution.campaign,
          pinterest_pin: attribution.pin,
        }
      : {};
    const key = [
      "commercial",
      event.params.commercial_link_id,
      event.params.placement,
      event.params.source_path,
    ].join("|");
    if (!shouldSendClick(key)) return;
    trackEvent(event.name, { ...event.params, ...attributionParams });
    captureEvent(event.name, { ...event.params, ...attributionParams });
  } catch {
    // Analytics is best-effort. Never let it break an outbound click.
  }
}

/* ------------------------------------------------------------------ *
 * Engagement events (DEL-8): commercial page views, lead-magnet
 * downloads, outbound social clicks.
 *
 * Payloads come from the pure builders in `@/lib/engagement-events`, which
 * emit a fixed, allowlisted parameter set. No caller-supplied parameter bag is
 * ever spread in, so these events cannot carry an email address, subscriber id,
 * mailbox token, full URL, or query string.
 * ------------------------------------------------------------------ */

/**
 * One `commercial_page_view` per navigation that enters a commercial route.
 *
 * Semantics are per-navigation occurrence, not lifetime-unique paths: we only
 * remember the path of the last route this helper saw. A repeated call for the
 * same path (effect replay, StrictMode double-invoke, re-render, same-path
 * no-op navigation) is suppressed, while a genuine return visit
 * (A -> B -> A, or A -> non-commercial -> A) emits again.
 *
 * Non-commercial routes emit nothing at all (the builder returns `null`) but
 * still update the last-seen path, so leaving and coming back counts.
 */
let lastSeenPagePath: string | null = null;

export function resetCommercialPageViewDedupe(): void {
  lastSeenPagePath = null;
}

export function trackCommercialPageView(params: { path?: string | undefined } = {}): void {
  try {
    const path = params.path ?? currentPagePath();
    const event = buildCommercialPageViewEvent({ path });
    const seenKey = event ? event.params.page_path : (path ?? "");
    if (lastSeenPagePath === seenKey) return;
    lastSeenPagePath = seenKey;
    if (!event) return;
    trackEvent(event.name, { ...event.params });
    captureEvent(event.name, { ...event.params });
  } catch {
    // Analytics is best-effort and must never affect rendering.
  }
}

/**
 * The visitor actually clicked a lead-magnet download link (the Duck
 * the Fundamentals playbook PDF). Never fired on render or on signup success —
 * only on the click itself.
 */
export function trackLeadMagnetDownload(params: {
  assetId: string;
  assetPath: string;
  placement: string;
}): void {
  try {
    const event = buildLeadMagnetDownloadEvent({
      assetId: params.assetId,
      assetPath: params.assetPath,
      placement: params.placement,
      sourcePath: currentPagePath(),
    });
    const key = [
      "lead_magnet",
      event.params.asset_id,
      event.params.placement,
      event.params.source_path,
    ].join("|");
    if (!shouldSendClick(key)) return;
    trackEvent(event.name, { ...event.params });
    captureEvent(event.name, { ...event.params });
  } catch {
    // Never block the download.
  }
}

/** Outbound click on a real public social profile link. Host only, no PII. */
export function trackOutboundSocialClick(params: {
  platform: string;
  url: string;
  placement: string;
}): void {
  try {
    const event = buildOutboundSocialClickEvent({
      platform: params.platform,
      url: params.url,
      placement: params.placement,
      sourcePath: currentPagePath(),
    });
    const key = [
      "social",
      event.params.platform,
      event.params.placement,
      event.params.source_path,
    ].join("|");
    if (!shouldSendClick(key)) return;
    trackEvent(event.name, { ...event.params });
  } catch {
    // Never block the outbound click.
  }
}

/* ------------------------------------------------------------------ *
 * Impression + newsletter-funnel events (measurement closure sprint)
 * ------------------------------------------------------------------ */

/**
 * Emit one of the four allowlisted impression/funnel events, once per browser
 * session per event + placement + normalized path.
 *
 * The payload is produced entirely by `buildImpressionEvent`, so a caller
 * cannot smuggle an email address, typed value, raw server message, query
 * string, hash, or arbitrary attribute into GA4 or PostHog: unlisted keys are
 * dropped and `error_type` must be one of the five documented categories.
 */
function emitImpressionEvent(
  name: ImpressionEventName,
  input: Omit<ImpressionEventInput, "sourcePath">,
): void {
  try {
    const path = normalizedPath();
    const event = buildImpressionEvent(name, { ...input, sourcePath: path });
    if (!markImpressionOnce(impressionDedupeKey(name, input.placement, path))) return;
    trackEvent(event.name, { ...event.params });
    captureEvent(event.name, { ...event.params });
  } catch {
    // Analytics is best-effort and must never break a render or a submit.
  }
}

/** A newsletter module became meaningfully visible. Not a mount, not a click. */
export function trackNewsletterOfferView(params: { placement: string }): void {
  emitImpressionEvent(IMPRESSION_EVENTS.newsletterOfferView, {
    placement: params.placement,
  });
}

/** First meaningful interaction with the email field or the submit flow. */
export function trackNewsletterFormStart(params: { placement: string }): void {
  emitImpressionEvent(IMPRESSION_EVENTS.newsletterFormStart, {
    placement: params.placement,
  });
}

/**
 * A signup attempt failed. `errorType` is a closed category — never the typed
 * address, the raw message, the response body, or a stack trace.
 */
export function trackNewsletterFormError(params: {
  placement: string;
  errorType: NewsletterErrorType;
}): void {
  emitImpressionEvent(IMPRESSION_EVENTS.newsletterFormError, {
    placement: params.placement,
    errorType: params.errorType,
  });
}

/**
 * The submission was accepted and a confirmation email was requested. Fires in
 * place of a "you're subscribed" claim, because under double opt-in nobody is
 * subscribed until the mailbox confirms. Carries no address.
 */
export function trackNewsletterConfirmRequired(params: { placement: string }): void {
  emitImpressionEvent(IMPRESSION_EVENTS.newsletterConfirmRequired, {
    placement: params.placement,
  });
}

/**
 * The emailed confirmation link was used. This is the event to mark as the
 * acquisition conversion in GA4 — it is the first point at which a real,
 * deliverable subscriber exists.
 */
export function trackNewsletterConfirmed(params: { placement: string }): void {
  emitImpressionEvent(IMPRESSION_EVENTS.newsletterConfirmed, {
    placement: params.placement,
  });
}

/**
 * One impression per high-value conversion module. The honest denominator for
 * the click events already measured inside those modules; it never replaces or
 * reclassifies `internal_conversion_click`, `affiliate_click`, or
 * `merchant_click`.
 */
export function trackConversionModuleView(params: {
  placement: string;
  moduleType: ModuleType;
  destinationType: DestinationType;
  intent?: string | undefined;
}): void {
  emitImpressionEvent(IMPRESSION_EVENTS.conversionModuleView, {
    placement: params.placement,
    moduleType: params.moduleType,
    destinationType: params.destinationType,
    intent: params.intent,
  });
}

/**
 * The secondary premium-waitlist CTA under a generated Duck Game Plan was
 * clicked. Not session-deduped: for a demand-validation test every deliberate
 * click is a signal. The payload still goes through `buildImpressionEvent`, so
 * it carries only the allowlisted placement/path properties — never an address.
 */
export function trackPremiumWaitlistCtaClick(params: { placement: string }): void {
  try {
    const event = buildImpressionEvent(IMPRESSION_EVENTS.premiumWaitlistCtaClick, {
      placement: params.placement,
      sourcePath: normalizedPath(),
    });
    trackEvent(event.name, { ...event.params });
    captureEvent(event.name, { ...event.params });
  } catch {
    // Analytics is best-effort and must never break an interaction.
  }
}


/* ------------------------------------------------------------------ *
 * Duck Game Plan (acquisition funnel)
 *
 * Seven events (start, step complete, signup, result view, internal click,
 * entry click and export), each with a closed property allowlist built by

 * `@/lib/game-plan-events`. Payloads carry only finite enum members
 * (cut, method, concern, party-size bucket, result type), a validated
 * `recommendation_id`, a placement label, and normalized same-origin paths.
 * The visitor's email address is never passed to any of these helpers.
 * ------------------------------------------------------------------ */

function emitGamePlanEvent(
  name: GamePlanEventName,
  input: Omit<GamePlanEventInput, "sourcePath">,
): void {
  try {
    const event = buildGamePlanEvent(name, { ...input, sourcePath: normalizedPath() });
    trackEvent(event.name, { ...event.params });
    captureEvent(event.name, { ...event.params });
  } catch {
    // Analytics is best-effort and must never break the planner.
  }
}

/** The visitor began the planner: first answer selected, once per flow. */
export function trackGamePlanStart(params: { placement: GamePlanPlacement }): void {
  emitGamePlanEvent(GAME_PLAN_EVENTS.start, { placement: params.placement });
}

/** One completed question. `step` is one of the five documented step names. */
export function trackGamePlanStepComplete(params: {
  placement: GamePlanPlacement;
  step: GamePlanStep;
  cut?: GamePlanCut | undefined;
  method?: GamePlanMethod | undefined;
  concern?: GamePlanConcern | undefined;
  partySize?: GamePlanPartySize | undefined;
}): void {
  emitGamePlanEvent(GAME_PLAN_EVENTS.stepComplete, params);
}

/** Successful signup from inside the planner. Never carries the address. */
export function trackGamePlanSignup(params: {
  placement: GamePlanPlacement;
  selection: GamePlanSelection;
  recommendationId: string;
  resultType: GamePlanResultType;
}): void {
  emitGamePlanEvent(GAME_PLAN_EVENTS.signup, {
    placement: params.placement,
    cut: params.selection.cut,
    method: params.selection.method,
    concern: params.selection.concern,
    partySize: params.selection.partySize,
    recommendationId: params.recommendationId,
    resultType: params.resultType,
  });
}

/** The personalized plan was rendered. Deduped by the caller per plan. */
export function trackGamePlanResultView(params: {
  placement: GamePlanPlacement;
  selection: GamePlanSelection;
  recommendationId: string;
  resultType: GamePlanResultType;
}): void {
  emitGamePlanEvent(GAME_PLAN_EVENTS.resultView, {
    placement: params.placement,
    cut: params.selection.cut,
    method: params.selection.method,
    concern: params.selection.concern,
    partySize: params.selection.partySize,
    recommendationId: params.recommendationId,
    resultType: params.resultType,
  });
}

/** Click on a link inside a rendered plan. Path only, never a full URL. */
export function trackGamePlanInternalClick(params: {
  placement: GamePlanPlacement;
  destinationPath: string;
  recommendationId: string;
  resultType: GamePlanResultType;
}): void {
  const key = ["game_plan_click", params.destinationPath, params.placement].join("|");
  if (!shouldSendClick(key)) return;
  emitGamePlanEvent(GAME_PLAN_EVENTS.internalClick, params);
}

/**
 * Click on an entry CTA into the planner, before any question is answered.
 *
 * Separate from `trackGamePlanInternalClick` on purpose: an entry click has no
 * recommendation, so it carries only placement, source path and destination
 * path. No synthetic recommendation id ever reaches result-level reporting.
 */
export function trackGamePlanEntryClick(params: {
  placement: GamePlanPlacement;
  destinationPath: string;
}): void {
  const key = ["game_plan_entry", params.destinationPath, params.placement].join("|");
  if (!shouldSendClick(key)) return;
  emitGamePlanEvent(GAME_PLAN_EVENTS.entryClick, params);
}

/**
 * The plan left the browser: printed, viewed as plain text, or downloaded.
 * Finite action enum only; no filename, URL, or plan prose is ever passed.
 */
export function trackGamePlanExport(params: {
  placement: GamePlanPlacement;
  action: GamePlanExportAction;
  recommendationId: string;
  resultType: GamePlanResultType;
}): void {
  emitGamePlanEvent(GAME_PLAN_EVENTS.export, {
    placement: params.placement,
    action: params.action,
    recommendationId: params.recommendationId,
    resultType: params.resultType,
  });
}

/* ------------------------------------------------------------------ *
 * Partnerships (B2B)
 * ------------------------------------------------------------------ */

/**
 * Click on a partnership inquiry CTA on `/partners`.
 *
 * Exactly one property — a placement label from a closed allowlist. No brand
 * name, email address, message body, URL, or query string is ever sent, and an
 * unrecognised placement emits nothing at all.
 */
export function trackPartnerInquiryClick(params: { placement: PartnerPlacement }): void {
  const event = buildPartnerInquiryClickEvent({ placement: params.placement });
  if (!event) return;
  if (!shouldSendClick(`partner|${event.params.placement}`)) return;
  trackEvent(event.name, { ...event.params });
  captureEvent(event.name, { ...event.params });
}
