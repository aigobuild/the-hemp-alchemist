import { Bead } from "@/components/Beads";
import { values } from "@/content/site";
import { stones } from "@/content/stones";

/** Slow marquee of brand values, dotted with tiny gemstone beads. */
export function Ticker() {
  const group = (hidden?: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden ? "true" : undefined}>
      {values.map((value, i) => (
        <span key={value} className="flex items-center whitespace-nowrap">
          <span className="px-6 font-display text-[1.08rem] tracking-[0.03em] text-ink/80 sm:px-8 sm:text-[1.22rem]">
            {value}
          </span>
          <Bead stone={stones[i % stones.length]} className="h-3.5 w-3.5" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="relative overflow-hidden border-y border-ink/10 bg-cream py-4 sm:py-5">
      <div className="marquee">
        <div className="marquee-track">
          {group()}
          {group(true)}
        </div>
      </div>
    </div>
  );
}
