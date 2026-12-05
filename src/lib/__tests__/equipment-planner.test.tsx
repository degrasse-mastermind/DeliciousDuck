// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { EquipmentPlanner } from "@/components/tools/EquipmentPlanner";
import { AMAZON_CATEGORIES, AMAZON_PRODUCTS } from "@/data/amazon";
import { catalog, equipment, plans, toolGroups } from "@/data/equipment-planner";
import { shouldBlockInternalRequest } from "@/lib/internal-route-policy";

afterEach(cleanup);

describe("internal equipment planner", () => {
  it("covers every registered category and documents each exact identity independently", () => {
    for (const id of Object.keys(AMAZON_CATEGORIES)) expect(catalog).toHaveProperty(id);
    for (const entry of equipment) {
      const identity = entry.identity;
      if (identity.status === "Verified") {
        expect(identity.reviewedAsin).toMatch(/^[A-Z0-9]{10}$/);
        expect(AMAZON_PRODUCTS[identity.registryId]).toBe(identity.reviewedAsin);
        expect(identity.evidenceFile).toBeTruthy();
      } else {
        expect(identity).not.toHaveProperty("registryId");
        expect(identity).not.toHaveProperty("reviewedAsin");
      }
      if (identity.status !== "Category only") {
        expect(identity.model && identity.variant && identity.reviewedOn).toBeTruthy();
        expect(new URL(identity.manufacturerSource).protocol).toBe("https:");
      }
    }
  });

  it("keeps every catalog option reachable and distinguishes optional gear", () => {
    const used = new Set(
      Object.values(plans).flatMap((plan) => [...plan.required, ...plan.optional]),
    );
    expect([...used].sort()).toEqual(Object.keys(toolGroups).sort());
    for (const plan of Object.values(plans)) {
      const groups = [...plan.required, ...plan.optional];
      expect(new Set(groups).size).toBe(groups.length);
      for (const group of groups)
        expect(equipment.some((entry) => entry.group === group)).toBe(true);
    }
  });

  it("counts jobs once, remembers shared equipment across dishes and starts fresh on remount", () => {
    const page = render(<EquipmentPlanner />);
    const check = (name: RegExp) => fireEvent.click(screen.getByRole("checkbox", { name }));
    check(/skillet/i);
    check(/instant-read/i);
    expect(screen.getByRole("status").textContent).toBe("2 of 4 essentials to check");
    fireEvent.click(screen.getByRole("radio", { name: "Duck leg confit" }));
    expect(screen.getByRole("status").textContent).toBe("1 of 2 essentials to check");
    check(/lidded oven vessel/i);
    expect(screen.getByRole("status").textContent).toMatch(/every essential/);
    check(/skillet/i);
    expect(screen.getByRole("status").textContent).toMatch(/every essential/);
    fireEvent.click(screen.getByRole("radio", { name: "Whole roast duck" }));
    check(/leave-in/i);
    expect(screen.getByRole("status").textContent).toBe("3 of 4 essentials to check");
    page.unmount();
    render(<EquipmentPlanner />);
    expect(screen.getByRole("status").textContent).toBe("4 of 4 essentials to check");
  });

  it("pairs the verified Nordic Ware set with its rack limit in the roasting options", () => {
    render(<EquipmentPlanner />);
    fireEvent.click(screen.getByRole("radio", { name: "Whole roast duck" }));
    const option = screen
      .getByText("Rimmed sheet pan with oven-safe rack", { selector: "section strong" })
      .closest("li")!;
    expect(option.textContent).toContain("43172AMZM");
    expect(option.textContent).toContain("400°F");
  });

  it("shows candidate identities only in the editorial ledger and never emits an Amazon link", () => {
    const { container } = render(<EquipmentPlanner />);
    const ledger = screen.getByText(/Editorial catalog review/).closest("details")!;
    for (const plan of Object.values(plans)) {
      fireEvent.click(screen.getByRole("radio", { name: plan.name }));
      for (const { identity } of equipment) {
        if (identity.status === "Research candidate") {
          expect(within(ledger).getByText(identity.model, { exact: false })).toBeTruthy();
          for (const section of container.querySelectorAll("section")) {
            expect(section.textContent).not.toContain(identity.model);
          }
        }
      }
      for (const link of container.querySelectorAll("a")) {
        expect(link.getAttribute("href")).not.toMatch(/amazon|[?&]tag=/i);
      }
    }
    expect(
      shouldBlockInternalRequest({ pathname: "/internal/equipment-planner", isProduction: true }),
    ).toBe(true);
  });
});
