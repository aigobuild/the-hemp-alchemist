import { emblem } from "@/generated/emblem";

/**
 * Circular stamp: rotating lettering around the traced emblem.
 * `id` must be unique per page because SVG textPath references it.
 */
export function Seal({
  id = "seal",
  text = "HANDMADE · SMALL BATCH · WILMINGTON NC · ",
  className = "",
}: {
  id?: string;
  text?: string;
  className?: string;
}) {
  const pathId = `${id}-ring`;
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1" />
      <circle cx="100" cy="100" r="93" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="0.6" />
      <circle cx="100" cy="100" r="64" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="0.8" />
      <defs>
        <path id={pathId} d="M 100,100 m -76,0 a 76,76 0 1,1 152,0 a 76,76 0 1,1 -152,0" />
      </defs>
      <g className="spin-slow" style={{ transformOrigin: "100px 100px" }}>
        <text className="seal-text">
          <textPath href={`#${pathId}`} startOffset="0">
            {text}
          </textPath>
        </text>
      </g>
      <svg x="79" y="56" width="42" height="73.4" viewBox={emblem.viewBox} fill="currentColor">
        <path fillRule="evenodd" d={emblem.d} />
      </svg>
    </svg>
  );
}
