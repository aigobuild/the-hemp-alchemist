import type { CSSProperties } from "react";
import { Picture } from "@/components/Picture";
import { Seal } from "@/components/Seal";
import { craft } from "@/content/site";

/** "The Craft" — story section on dark bark with the arched stones photograph and rotating seal. */
export function CraftSection({ id = "craft" }: { id?: string }) {
  return (
    <section id={id} className="on-dark section relative scroll-mt-20 overflow-hidden bg-bark text-cream">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 60% at 88% 6%, rgba(92,70,118,.42), transparent 70%), radial-gradient(40% 50% at 0% 95%, rgba(201,168,106,.09), transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div className="wrap relative grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="relative lg:col-span-5" data-reveal>
          <div className="arch relative overflow-hidden bg-bark-700 shadow-[0_55px_90px_-40px_rgba(0,0,0,0.95)] ring-1 ring-cream/10">
            <Picture
              name="stones-tray"
              alt="Raw citrine, smoky quartz and rose quartz with polished aventurine and onyx arranged on a brass stand"
              sizes="(min-width: 1024px) 40vw, 92vw"
              className="aspect-[4/5] w-full"
              imgClassName="h-full w-full object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.22,1,.36,1)] hover:scale-[1.05]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bark/30 via-transparent to-transparent" aria-hidden="true" />
          </div>
          <div className="absolute -bottom-9 right-1 grid h-28 w-28 place-items-center rounded-full bg-bark text-brass-200 shadow-[0_24px_44px_-16px_rgba(0,0,0,0.9)] ring-1 ring-cream/15 sm:-right-7 sm:h-36 sm:w-36">
            <Seal id="seal-craft" className="h-[86%] w-[86%]" />
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7" data-reveal style={{ "--reveal-delay": "130ms" } as CSSProperties}>
          <span className="eyebrow on-dark">{craft.eyebrow}</span>
          <h2 className="mt-5 text-[clamp(2.4rem,4.8vw,4rem)] text-cream">{craft.title}</h2>
          <p className="dropcap mt-7 text-[1.04rem] leading-[1.85] text-cream/78">{craft.paragraphs[0]}</p>
          <p className="mt-5 text-[1.04rem] leading-[1.85] text-cream/78">{craft.paragraphs[1]}</p>

          <blockquote className="mt-8 border-l-2 border-brass/70 pl-5 font-display text-[1.45rem] leading-snug text-cream sm:text-[1.7rem]">
            “{craft.quote}”
          </blockquote>

          <ul className="mt-10 grid gap-6 border-t border-cream/10 pt-8 sm:grid-cols-3">
            {craft.pillars.map((pillar, i) => (
              <li key={pillar.title}>
                <span className="font-sans text-[0.62rem] font-bold tracking-[0.2em] text-brass-200">
                  0{i + 1}
                </span>
                <h3 className="mt-2 font-display text-[1.2rem] text-cream">{pillar.title}</h3>
                <p className="mt-1.5 text-[0.87rem] leading-relaxed text-cream/55">{pillar.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
