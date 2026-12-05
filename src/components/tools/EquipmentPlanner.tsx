import { useState } from "react";
import breastImage from "@/assets/sketch/duck-breast-pan-700.webp";
import roastImage from "@/assets/sketch/whole-roast-duck-700.webp";
import confitImage from "@/assets/sketch/confit-700.webp";
import { equipment, plans, toolGroups, type Dish, type ToolGroup } from "@/data/equipment-planner";

const illustrations = { breast: breastImage, whole: roastImage, legs: confitImage };

export function EquipmentPlanner() {
  const [dish, setDish] = useState<Dish>("breast");
  const [owned, setOwned] = useState<ReadonlySet<ToolGroup>>(new Set());
  const plan = plans[dish];
  const missing = plan.required.filter((group) => !owned.has(group));

  function toggle(group: ToolGroup) {
    setOwned((previous) => {
      const next = new Set(previous);
      if (next.has(group)) next.delete(group);
      else next.add(group);
      return next;
    });
  }

  function toolRow(group: ToolGroup, optional = false) {
    const tool = toolGroups[group];
    const choices = equipment.filter((entry) => entry.group === group);
    return (
      <li key={group} className="border-b border-border py-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          {tool.collection}
        </p>
        <h3 className="mt-1 font-display text-2xl">{tool.title}</h3>
        <p className="mt-2 max-w-prose">
          {optional && group === "skillet"
            ? "If you want to crisp the legs before serving, use a heavy pan you already own."
            : tool.advice}
        </p>
        <label className="my-2 inline-flex min-h-11 cursor-pointer items-center gap-3 text-sm font-semibold">
          <input
            className="size-5 accent-primary"
            type="checkbox"
            checked={owned.has(group)}
            onChange={() => toggle(group)}
            aria-label={`I have a suitable ${tool.title.toLowerCase()}`}
          />
          I have this covered
        </label>
        {!owned.has(group) && (
          <details className="text-sm">
            <summary className="cursor-pointer py-2 font-semibold text-primary">
              {choices.length > 1 ? "Compare suitable options" : "What to look for"}
            </summary>
            <ul className="space-y-3 py-2">
              {choices.map((item) => (
                <li key={item.name}>
                  <strong>{item.name}</strong>
                  <p>{item.note}</p>
                  {item.identity.status === "Verified" && (
                    <p className="mt-1">
                      Documented model: {item.identity.model} · {item.identity.variant}
                    </p>
                  )}
                </li>
              ))}
            </ul>
            {"guide" in tool && (
              <a className="inline-block py-2 underline" href={tool.guide}>
                Read the equipment guide
              </a>
            )}
          </details>
        )}
      </li>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8">
      <div className="grid gap-5 rounded-2xl bg-muted p-6 sm:grid-cols-[1fr_12rem] sm:items-center">
        <div>
          <h1 className="font-display text-4xl sm:text-5xl">Equipment Planner</h1>
          <p className="mt-3 max-w-prose">
            Choose your duck dish and check off the gear in your kitchen. One suitable option covers
            each job.
          </p>
        </div>
        <img
          className="hidden aspect-[4/3] w-full rounded-xl object-cover sm:block"
          alt=""
          src={illustrations[dish]}
          width="320"
          height="240"
        />
      </div>
      <fieldset className="mt-8">
        <legend className="mb-3 font-display text-2xl">What are you cooking?</legend>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(plans) as Dish[]).map((id) => (
            <label
              key={id}
              className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-border px-4 has-[:checked]:border-primary has-[:checked]:bg-muted"
            >
              <input
                type="radio"
                name="dish"
                checked={dish === id}
                onChange={() => setDish(id)}
                className="accent-primary"
              />
              {plans[id].name}
            </label>
          ))}
        </div>
      </fieldset>
      <section className="mt-9">
        <h2 className="font-display text-3xl">Your kitchen checklist</h2>
        <p className="mt-2 text-primary" role="status">
          {missing.length
            ? `${missing.length} of ${plan.required.length} essentials to check`
            : "You have every essential for this dish."}
        </p>
        <ul>{plan.required.map((group) => toolRow(group))}</ul>
      </section>
      {plan.optional.length > 0 && (
        <section className="mt-8">
          <h2 className="font-display text-2xl">Optional for this dish</h2>
          <ul>{plan.optional.map((group) => toolRow(group, true))}</ul>
        </section>
      )}
      <details className="mt-10 rounded-xl border border-border p-4">
        <summary className="cursor-pointer font-semibold">
          Editorial catalog review ({equipment.length})
        </summary>
        <p className="mt-3 text-sm">
          Prototype only. All buying links are off. Verified identities carry the date of their
          evidence. Research candidates still need an exact Amazon listing check.
        </p>
        <ul>
          {equipment.map(({ name, group, identity }) => (
            <li key={name} className="border-b border-border py-3 text-sm last:border-0">
              <strong>{name}</strong> · {toolGroups[group].collection} · {identity.status}
              {identity.status !== "Category only" && (
                <p>
                  {identity.model} · {identity.variant} · {identity.reviewedOn} ·{" "}
                  <a href={identity.manufacturerSource} className="underline">
                    Manufacturer evidence
                  </a>
                </p>
              )}
              {identity.status === "Verified" && (
                <p>
                  ASIN {identity.reviewedAsin} · {identity.evidenceFile}
                </p>
              )}
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
