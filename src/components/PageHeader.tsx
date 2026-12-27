import Link from "next/link";
import type { ReactNode } from "react";
import { Emblem } from "@/components/Emblem";

/** Compact dark page header with breadcrumb, used on /bracelets and /merch. */
export function PageHeader({
  crumb,
  eyebrow,
  title,
  intro,
  children,
}: {
  crumb: string;
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-bark text-cream">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 80% at 82% -10%, rgba(92,70,118,.5), transparent 70%), radial-gradient(42% 60% at 0% 110%, rgba(201,168,106,.10), transparent 70%)",
        }}
        aria-hidden="true"
      />
      <Emblem className="pointer-events-none absolute -right-10 top-1/2 hidden h-[30rem] w-auto -translate-y-1/2 text-cream/[0.045] lg:block" />

      <div className="wrap relative pb-16 pt-9 sm:pb-20 sm:pt-11 lg:pb-24 lg:pt-12">
        <nav aria-label="Breadcrumb" className="text-[0.64rem] font-bold uppercase tracking-[0.2em] text-cream/45">
          <Link href="/" className="transition-colors hover:text-cream">
            Home
          </Link>
          <span className="mx-2.5 text-cream/25" aria-hidden="true">
            /
          </span>
          <span className="text-brass-200">{crumb}</span>
        </nav>

        <div className="mt-10 grid gap-7 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7" data-reveal>
            <span className="eyebrow on-dark">{eyebrow}</span>
            <h1 className="mt-5 text-[clamp(3rem,8vw,6rem)] leading-[0.95] text-cream">{title}</h1>
          </div>
          {intro && (
            <div className="lg:col-span-5 lg:pb-1.5" data-reveal>
              <p className="max-w-xl text-[1.04rem] leading-relaxed text-cream/75">{intro}</p>
            </div>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
