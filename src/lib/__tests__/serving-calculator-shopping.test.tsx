// @vitest-environment happy-dom
import { Suspense, type ComponentType, type ReactNode } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { trackConversionPathClick } from "@/lib/analytics";

vi.mock("@tanstack/react-router", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@tanstack/react-router")>()),
  createFileRoute: () => (options: object) => ({ options }),
  useRouterState: () => "/tools/whole-duck-serving-calculator",
  Link: ({ to, children, ...rest }: { to: string; children?: ReactNode }) => (
    <a href={to} {...rest}>{children}</a>
  ),
}));
vi.mock("@/lib/analytics", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/analytics")>()),
  trackConversionPathClick: vi.fn(),
}));

const { Route } = await import("@/routes/tools.whole-duck-serving-calculator");
const Page = Route.options.component as ComponentType & { preload?: () => Promise<unknown> };
await Page.preload?.();
afterEach(cleanup);

it("shows one tracked sourcing path directly after the result and before assumptions", async () => {
  render(<Suspense fallback={null}><Page /></Suspense>);
  const result = await screen.findByText("Your result");
  const links = [...document.querySelectorAll<HTMLAnchorElement>(
    'a[data-placement="serving_calculator_to_sourcing_guide"]',
  )];
  expect(links).toHaveLength(1);
  const link = links[0]!;
  const assumptions = screen.getByText("Edible cooked yield", { exact: true });
  expect(result.compareDocumentPosition(link) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(link.compareDocumentPosition(assumptions) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(link.getAttribute("href")).toBe("/buy/where-to-buy-duck-online");
  link.addEventListener("click", (event) => event.preventDefault());
  fireEvent.click(link);
  expect(trackConversionPathClick).toHaveBeenCalledExactlyOnceWith({
    destination: "/buy/where-to-buy-duck-online",
    intent: "sourcing",
    placement: "serving_calculator_to_sourcing_guide",
  });
});
