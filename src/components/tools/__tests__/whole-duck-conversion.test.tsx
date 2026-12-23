// @vitest-environment happy-dom
import type { ReactNode } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const track = vi.hoisted(() => vi.fn());
vi.mock("@/lib/analytics", () => ({
  trackConversionPathClick: track,
  trackCalculatorComplete: vi.fn(),
}));
vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children, search, ...props }: {
    to: string;
    children: ReactNode;
    search?: Record<string, boolean>;
    onClick?: () => void;
    className?: string;
  }) => <a href={to + (search ? "?" + new URLSearchParams(
    Object.entries(search).map(([key, value]) => [key, String(value)]),
  ).toString() : "")} {...props} onClick={(event) => {
    event.preventDefault();
    props.onClick?.();
  }}>{children}</a>,
}));

import { CookingTimePlanner } from "@/components/tools/CookingTimePlanner";
import { WholeDuckServingCalculator } from "@/components/tools/WholeDuckServingCalculator";
import { wholeDuckAppetiteAssumptions } from "@/lib/whole-duck-serving-appetites";
import { ConversionPaths, InlineConversionLink } from "@/components/site/ConversionPaths";

beforeEach(() => track.mockClear());
afterEach(cleanup);

describe("whole-duck preparation handoff", () => {
  it("renders real internal navigation and preserves source-specific placement metadata", () => {
    render(<ConversionPaths sourcePath="/learn/whole-duck-cooking-time" />);
    const links = screen.getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "/buy/where-to-buy-duck-online",
      "/gear/best-roasting-pan-for-duck",
      "/gear/best-thermometer-for-duck",
    ]);
    fireEvent.click(links[1]!);
    expect(track).toHaveBeenCalledExactlyOnceWith({
      destination: "/gear/best-roasting-pan-for-duck",
      intent: "equipment",
      placement: "whole_duck_timing_to_roasting_pan_guide",
    });
  });

  it("tracks a registered inline action, not a merchant click", () => {
    render(<InlineConversionLink placement="whole_roast_inline_planner">Use the planner</InlineConversionLink>);
    const link = screen.getByRole("link", { name: "Use the planner" });
    expect(link.getAttribute("href")).toBe("/tools/duck-cooking-time-planner");
    fireEvent.click(link);
    expect(track).toHaveBeenCalledExactlyOnceWith({
      destination: "/tools/duck-cooking-time-planner",
      intent: "technique_validation",
      placement: "whole_roast_inline_planner",
    });
  });

  it("renders guidance after a valid result but not for an unsupported weight", () => {
    render(<CookingTimePlanner afterResult={<ConversionPaths
      sourcePath="/tools/duck-cooking-time-planner" heading="What you need for this roast"
    />} />);
    expect(screen.getByText("2 h 30 min – 2 h 55 min")).toBeTruthy();
    expect(screen.getByText(/Confirm at least 165°F/)).toBeTruthy();
    expect(screen.getByRole("heading", { name: "What you need for this roast" })).toBeTruthy();
    expect(screen.getAllByRole("link")).toHaveLength(3);
    fireEvent.change(screen.getByLabelText("Whole-duck weight"), { target: { value: "7" } });
    expect(screen.queryByRole("heading", { name: "What you need for this roast" })).toBeNull();
    expect(screen.getByText(/No time is estimated for other weights/)).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Whole-duck weight"), { target: { value: "4" } });
    expect(screen.getByText("2 h – 2 h 20 min")).toBeTruthy();
    expect(screen.getByRole("heading", { name: "What you need for this roast" })).toBeTruthy();
    expect(track).not.toHaveBeenCalled();
  });
});

describe("whole-duck mobile QA regressions", () => {
  it("links to explicit weight-confirmation mode without sending inputs or changing the conversion event", () => {
    render(<ConversionPaths sourcePath="/tools/whole-duck-serving-calculator" />);
    const links = screen.getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "/buy/where-to-buy-duck-online",
      "/tools/duck-cooking-time-planner?confirmWeight=true",
    ]);
    fireEvent.click(links[1]!);
    expect(track).toHaveBeenCalledExactlyOnceWith({
      destination: "/tools/duck-cooking-time-planner",
      intent: "technique_validation",
      placement: "serving_calculator_to_cooking_time_planner",
    });
  });

  it("requires an actual individual weight on handoff, including after a unit change", () => {
    render(
      <CookingTimePlanner
        requireWeightConfirmation
        afterResult={<ConversionPaths sourcePath="/tools/duck-cooking-time-planner" />}
      />,
    );
    const weight = screen.getByLabelText("Whole-duck weight") as HTMLInputElement;
    expect(weight.value).toBe("");
    expect(screen.getByText(/Your serving estimate is not carried over/)).toBeTruthy();
    expect(screen.queryByText("2 h 30 min – 2 h 55 min")).toBeNull();
    expect(screen.queryByRole("navigation")).toBeNull();
    fireEvent.change(weight, { target: { value: "3.5" } });
    expect(screen.getByText(/No time is estimated for other weights/)).toBeTruthy();
    expect(screen.queryByRole("navigation")).toBeNull();
    fireEvent.change(weight, { target: { value: "" } });
    fireEvent.click(screen.getByRole("button", { name: "lb" }));
    expect(weight.value).toBe("");
    expect(screen.queryByRole("navigation")).toBeNull();
    fireEvent.change(weight, { target: { value: "5" } });
    expect(screen.getByText("2 h 30 min – 2 h 55 min")).toBeTruthy();
    expect(screen.getByText(/Confirm at least 165°F/)).toBeTruthy();
    expect(screen.getByRole("navigation")).toBeTruthy();
    fireEvent.change(weight, { target: { value: "7" } });
    expect(screen.queryByRole("navigation")).toBeNull();
    expect(screen.queryByText("2 h 30 min – 2 h 55 min")).toBeNull();
  });

  it("uses compact spacing only when requested", () => {
    const { rerender } = render(<ConversionPaths sourcePath="/tools/duck-cooking-time-planner" />);
    expect(screen.getByRole("navigation").classList.contains("mt-12")).toBe(true);
    rerender(<ConversionPaths sourcePath="/tools/duck-cooking-time-planner" compact />);
    expect(screen.getByRole("navigation").classList.contains("mt-0")).toBe(true);
    expect(screen.getByRole("navigation").classList.contains("mt-12")).toBe(false);
  });

  it("uses the approved calculator appetite values in its assumptions", () => {
    render(<WholeDuckServingCalculator />);
    expect(wholeDuckAppetiteAssumptions()).toContain("Light 140 g, standard 200 g, hearty 280 g.");
    expect(screen.getByText("200 g")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "Light" }));
    expect(screen.getByText("140 g")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "Hearty" }));
    expect(screen.getByText("280 g")).toBeTruthy();
  });
});
