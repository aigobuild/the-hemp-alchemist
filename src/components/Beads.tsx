import type { CSSProperties } from "react";
import type { Stone } from "@/content/stones";

export function beadStyle(stone: Stone): CSSProperties {
  return {
    "--b": stone.bead.base,
    "--l": stone.bead.light,
    "--d": stone.bead.dark,
    "--g": stone.bead.glow,
  } as CSSProperties;
}

/** A single glossy gemstone bead rendered in pure CSS, coloured per stone. */
export function Bead({
  stone,
  className = "",
  style,
}: {
  stone: Stone;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      aria-hidden="true"
      className={`bead ${className}`}
      style={{ ...beadStyle(stone), ...style }}
    />
  );
}

/** Twelve beads threaded on a cord — the brand's signature divider. */
export function BeadStrand({
  stones,
  className = "",
  beadClass = "h-7 w-7 sm:h-8 sm:w-8",
  gap = "gap-1.5 sm:gap-2.5",
  dark = false,
}: {
  stones: Stone[];
  className?: string;
  beadClass?: string;
  gap?: string;
  dark?: boolean;
}) {
  return (
    <div className={`strand ${dark ? "on-dark" : ""} ${gap} ${className}`} aria-hidden="true">
      {stones.map((s) => (
        <Bead key={s.slug} stone={s} className={beadClass} />
      ))}
    </div>
  );
}
