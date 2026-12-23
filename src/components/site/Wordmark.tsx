export function Wordmark({
  tone = "ink",
  compact = false,
}: {
  tone?: "ink" | "light";
  compact?: boolean;
}) {
  const main = tone === "light" ? "text-forest-foreground" : "text-foreground";
  return (
    <span className={`flex items-center gap-2 ${compact ? "max-[419px]:gap-1.5" : ""}`}>
      <img
        src="/favicon.png"
        alt=""
        width={28}
        height={28}
        className={`size-7 shrink-0 ${compact ? "max-[419px]:size-6" : ""}`}
        aria-hidden="true"
      />
      <span className={`whitespace-nowrap font-display text-2xl leading-none tracking-tight lg:text-[1.75rem] ${compact ? "max-[419px]:text-lg" : ""} ${main}`}>
        Delicious<span className="text-accent">Duck</span>
      </span>
    </span>
  );
}
