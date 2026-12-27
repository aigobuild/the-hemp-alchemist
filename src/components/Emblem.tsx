import { emblem } from "@/generated/emblem";

/** The Hemp Alchemist emblem — traced from the printed booth card. Inherits currentColor. */
export function Emblem({
  className,
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox={emblem.viewBox}
      className={className}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <path fillRule="evenodd" d={emblem.d} />
    </svg>
  );
}
