import { RIPPLE_DOTS, RIPPLE_VIEWBOX } from "@/lib/ripple-dots";

/**
 * The Edbard Ripple, drawn from the brand-kit geometry. Each dot is its own
 * circle (`data-ring` 0 is the blue learner centre, 1 to 3 go outward).
 * Dots use currentColor; the centre uses `centre`.
 */
export function Ripple({
  className,
  centre = "var(--brand)",
  title,
}: {
  className?: string;
  centre?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox={`0 0 ${RIPPLE_VIEWBOX} ${RIPPLE_VIEWBOX}`}
      className={className}
      style={{ overflow: "visible" }}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {RIPPLE_DOTS.map((d, i) => (
        <circle
          key={i}
          data-i={i}
          data-ring={d.ring}
          cx={d.x}
          cy={d.y}
          r={d.r}
          fill={d.ring === 0 ? centre : "currentColor"}
        />
      ))}
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-[0.3em] font-bold tracking-[-0.03em] ${className ?? ""}`}
    >
      <Ripple className="size-[1.05em]" />
      <span>edbard</span>
    </span>
  );
}
