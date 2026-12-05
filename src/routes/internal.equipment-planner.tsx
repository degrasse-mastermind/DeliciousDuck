import { createFileRoute } from "@tanstack/react-router";
import { EquipmentPlanner } from "@/components/tools/EquipmentPlanner";

export const Route = createFileRoute("/internal/equipment-planner")({
  head: () => ({
    meta: [
      { title: "Equipment Planner (internal) | DeliciousDuck" },
      { name: "robots", content: "noindex, nofollow, noarchive" },
    ],
  }),
  component: EquipmentPlanner,
});
