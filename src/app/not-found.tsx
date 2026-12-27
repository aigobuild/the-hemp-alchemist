import Link from "next/link";
import { BeadStrand } from "@/components/Beads";
import { Emblem } from "@/components/Emblem";
import { ArrowRight } from "@/components/Icons";
import { stones } from "@/content/stones";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="on-dark relative flex min-h-[76vh] items-center overflow-hidden bg-bark py-20 text-cream">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 60% at 50% 0%, rgba(92,70,118,.5), transparent 70%), radial-gradient(40% 50% at 90% 100%, rgba(201,168,106,.12), transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div className="wrap relative text-center">
        <Emblem className="mx-auto h-24 w-auto text-brass-200" />
        <p className="mt-8 text-[0.66rem] font-bold uppercase tracking-[0.24em] text-brass-200">
          404 — Page not found
        </p>
        <h1 className="mx-auto mt-5 max-w-3xl text-[clamp(2.6rem,6vw,4.8rem)] leading-[1] text-cream">
          This strand came undone.
        </h1>
        <p className="mx-auto mt-6 max-w-md text-[1.02rem] leading-relaxed text-cream/70">
          The page you&rsquo;re looking for has slipped away. Let&rsquo;s get you back to something handmade.
        </p>
        <BeadStrand
          stones={stones}
          dark
          className="mx-auto mt-9 max-w-[17rem] gap-1.5 sm:max-w-[21rem] sm:gap-2"
          beadClass="h-4 w-4 sm:h-5 sm:w-5"
        />
        <div className="mt-10 flex flex-wrap justify-center gap-3.5">
          <Link href="/" className="btn btn-cream">
            Back home
            <ArrowRight className="btn-arrow" />
          </Link>
          <Link href="/bracelets" className="btn btn-outline-light">
            Shop bracelets
          </Link>
        </div>
      </div>
    </section>
  );
}
