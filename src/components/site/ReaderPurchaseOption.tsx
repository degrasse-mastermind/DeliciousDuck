import { useLocation } from "@tanstack/react-router";
import { CommercialLink } from "@/components/site/CommercialLink";
import { DisclosureBanner } from "@/components/site/Commerce";
import { COMMERCIAL_PLACEMENTS, commercialLinkById, isAffiliateActive } from "@/data/commercial-links";

/** One optional, disclosed shopping action at a specific editorial decision. */
export function ReaderPurchaseOption({
  placement,
  note,
  label,
}: {
  placement: string;
  note: string;
  label: string;
}) {
  const pathname = useLocation({ select: (location) => location.pathname });
  const row = COMMERCIAL_PLACEMENTS.find(
    (p) => p.placement === placement && p.path === pathname && p.linkIds.length === 1,
  );
  const id = row?.linkIds[0];
  const link = id ? commercialLinkById(id) : undefined;
  if (!link || !isAffiliateActive(link)) return null;

  return (
    <aside
      id={placement.replaceAll("_", "-")}
      data-affiliate-placement={placement}
      aria-label="Optional shopping link"
      className="mt-5 max-w-prose rounded-sm border border-border bg-cream p-4"
    >
      <p className="text-sm leading-relaxed text-foreground">{note}</p>
      <div className="mt-3">
        <DisclosureBanner compact />
      </div>
      <CommercialLink id={link.id} placement={placement} label={label} className="mt-3" />
    </aside>
  );
}
