import Link from "next/link";
import { BeadStrand } from "@/components/Beads";
import { ArrowRight, Sparkle } from "@/components/Icons";
import { Picture } from "@/components/Picture";
import { hero } from "@/content/site";
import { stones } from "@/content/stones";
import type { CSSProperties } from "react";

const bandOrder = [
  "tigers-eye",
  "smoky-quartz",
  "citrine",
  "clear-quartz",
  "amethyst",
  "howlite",
  "green-aventurine",
  "citrine",
  "moonstone",
  "lapis-lazuli",
  "black-onyx",
  "red-carnelian",
];
const bandStones = bandOrder.map((slug) => stones.find((s) => s.slug === slug)!);

export function Hero() {
  return (
    <section className="hero" id="top">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass/50 to-transparent"
        aria-hidden="true"
      />
      <div className="wrap relative pb-0 pt-12 text-center sm:pt-14 lg:pt-20">
        <p
          className="inline-flex flex-wrap items-center justify-center gap-2.5 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-brass-200 sm:gap-3 sm:text-[0.7rem] sm:tracking-[0.24em]"
          data-reveal
        >
          <Sparkle className="h-3.5 w-3.5 text-brass" />
          {hero.eyebrow}
          <Sparkle className="hidden h-3.5 w-3.5 text-brass sm:block" />
        </p>

        <h1
          className="hero-title mx-auto mt-6 max-w-[14ch] sm:mt-7"
          data-reveal
          style={{ "--reveal-delay": "90ms" } as CSSProperties}
        >
          Earth, knotted <span className="soft">with intention.</span>
        </h1>

        <p
          className="mx-auto mt-6 max-w-xl text-[1.02rem] leading-relaxed text-cream/75 sm:mt-7 sm:text-[1.14rem]"
          data-reveal
          style={{ "--reveal-delay": "180ms" } as CSSProperties}
        >
          {hero.body}
        </p>

        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:mt-9"
          data-reveal
          style={{ "--reveal-delay": "260ms" } as CSSProperties}
        >
          <Link href={hero.primaryCta.href} className="btn btn-cream">
            {hero.primaryCta.label}
            <ArrowRight className="btn-arrow" />
          </Link>
          <Link href={hero.secondaryCta.href} className="btn btn-outline-light">
            {hero.secondaryCta.label}
          </Link>
        </div>

        <BeadStrand
          stones={bandStones}
          dark
          className="mx-auto mt-11 max-w-[20rem] gap-1.5 sm:mt-12 sm:max-w-[26rem] sm:gap-2.5"
          beadClass="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6"
        />
      </div>

      {/* Framed hero photograph — overlaps into the cream section below */}
      <div className="wrap relative z-10 mt-10 sm:mt-12 lg:mt-14">
        <div
          className="relative -mb-24 overflow-hidden rounded-[1.5rem] bg-bark-700 shadow-[0_55px_90px_-30px_rgba(0,0,0,0.85)] ring-1 ring-cream/10 sm:-mb-32 sm:rounded-[2rem] lg:-mb-44"
          data-reveal
          style={{ "--reveal-delay": "320ms" } as CSSProperties}
        >
          <Picture
            name="hero-band"
            alt="Twelve hand-knotted hemp gemstone bracelets lined up on a black velvet display bar"
            sizes="(min-width: 1440px) 1280px, 94vw"
            priority
            className="aspect-[4/5] w-full sm:aspect-[16/10] lg:aspect-[16/9]"
            imgClassName="h-full w-full object-cover object-[50%_48%]"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bark/55 via-transparent to-transparent"
            aria-hidden="true"
          />
          <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-4 sm:inset-x-8 sm:bottom-6">
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.22em] text-cream/90 sm:text-[0.68rem]">
              Twelve stones · one strand at a time
            </p>
            <span className="badge badge-light hidden sm:inline-flex">Hand-knotted in Wilmington</span>
          </div>
        </div>
      </div>
    </section>
  );
}
