import Link from "next/link";
import type { CSSProperties } from "react";
import { Bead } from "@/components/Beads";
import { ArrowRight } from "@/components/Icons";
import { Picture } from "@/components/Picture";
import { stones } from "@/content/stones";
import { holiday } from "@/content/site";

const carnelian = stones.find((s) => s.slug === "red-carnelian")!;
const aventurine = stones.find((s) => s.slug === "green-aventurine")!;
const tiger = stones.find((s) => s.slug === "tigers-eye")!;

/** Limited Holiday Edition feature — used on the home page and on /bracelets. */
export function HolidayFeature({ id = "holiday" }: { id?: string }) {
  return (
    <section id={id} className="section relative scroll-mt-20 overflow-hidden bg-cream">
      <div className="wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="relative lg:col-span-6" data-reveal>
          <div
            className="absolute -inset-4 rounded-[2.2rem] border border-brass/50 sm:-inset-6"
            aria-hidden="true"
          />
          <div className="relative overflow-hidden rounded-[1.9rem] bg-parchment shadow-[0_44px_80px_-44px_rgba(27,24,21,0.6)]">
            <Picture
              name="holiday-edition"
              alt="Limited holiday edition hemp bracelets in natural and black cord with red carnelian and green aventurine beads on a wooden tray"
              sizes="(min-width: 1024px) 46vw, 92vw"
              className="aspect-[4/5] w-full sm:aspect-[5/4] lg:aspect-[4/5]"
              imgClassName="h-full w-full object-cover object-center transition-transform duration-[1.6s] ease-[cubic-bezier(.22,1,.36,1)] hover:scale-[1.045]"
            />
            <div className="pointer-events-none absolute inset-0 rounded-[1.9rem] ring-1 ring-inset ring-ink/10" aria-hidden="true" />
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8" data-reveal style={{ "--reveal-delay": "140ms" } as CSSProperties}>
          <div className="flex items-center gap-2" aria-hidden="true">
            <Bead stone={carnelian} className="h-5 w-5" />
            <Bead stone={aventurine} className="h-5 w-5" />
            <Bead stone={carnelian} className="h-5 w-5" />
            <Bead stone={tiger} className="h-5 w-5" />
          </div>
          <span className="eyebrow mt-6">{holiday.eyebrow}</span>
          <h2 className="mt-5 text-[clamp(2.3rem,4.8vw,3.9rem)] text-ink">{holiday.title}</h2>
          <p className="mt-6 text-[1.05rem] leading-relaxed text-ink-soft/85">{holiday.body}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href={holiday.cta.href} className="btn btn-ink">
              {holiday.cta.label}
              <ArrowRight className="btn-arrow" />
            </Link>
            <span className="text-[0.66rem] font-bold uppercase tracking-[0.2em] text-ink-muted">
              {holiday.note}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
