import type { CSSProperties } from "react";
import { Bead, BeadStrand } from "@/components/Beads";
import { stones } from "@/content/stones";
import { stonesIntro } from "@/content/site";

/** "The Stones" — the twelve-stone index with bead swatches. */
export function StoneGrid({ id = "stones" }: { id?: string }) {
  return (
    <section id={id} className="section relative scroll-mt-20 bg-cream-50">
      <div className="wrap">
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <BeadStrand
            stones={stones}
            className="mb-8 gap-1 sm:mb-9 sm:gap-2.5"
            beadClass="h-5 w-5 sm:h-7 sm:w-7 lg:h-8 lg:w-8"
          />
          <span className="eyebrow eyebrow-center">{stonesIntro.eyebrow}</span>
          <h2 className="mt-5 text-[clamp(2.2rem,4.6vw,3.6rem)] text-ink">{stonesIntro.title}</h2>
          <p className="mt-5 text-[1.02rem] leading-relaxed text-ink-soft/80">{stonesIntro.body}</p>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5 xl:grid-cols-4">
          {stones.map((stone, i) => (
            <li
              key={stone.slug}
              data-reveal
              style={{ "--reveal-delay": `${(i % 4) * 70}ms` } as CSSProperties}
              className="group relative flex gap-4 rounded-2xl border border-ink/[0.07] bg-white/60 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-ink/15 hover:bg-white hover:shadow-[0_24px_48px_-30px_rgba(27,24,21,0.45)] sm:p-6"
            >
              <span className="absolute right-5 top-4 font-sans text-[0.62rem] font-bold tracking-[0.18em] text-ink/25">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Bead
                stone={stone}
                className="mt-0.5 h-12 w-12 shrink-0 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110 sm:h-14 sm:w-14"
              />
              <div className="pr-4">
                <h3 className="font-display text-[1.3rem] leading-tight text-ink">{stone.name}</h3>
                <p className="mt-1.5 text-[0.9rem] leading-relaxed text-ink-soft/80">{stone.meaning}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
