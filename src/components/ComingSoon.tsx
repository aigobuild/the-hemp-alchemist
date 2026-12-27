import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, MailIcon } from "@/components/Icons";
import { SpellJarIllustration, SoapIllustration } from "@/components/Illustrations";
import { Picture } from "@/components/Picture";
import { StoneGrid } from "@/components/StoneGrid";
import type { Category } from "@/content/categories";
import { pages, site } from "@/content/site";

/** "Coming soon" page for categories that aren't in stock yet. */
export function ComingSoon({
  category,
  showStones = false,
}: {
  category: Category;
  showStones?: boolean;
}) {
  const subject = category.notifySubject ?? `${category.name} — keep me posted`;
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

  return (
    <>
      <section className="relative overflow-hidden bg-cream">
        <div
          className="pointer-events-none absolute -left-40 top-10 h-[30rem] w-[30rem] rounded-full opacity-70 blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(201,168,106,0.25), transparent 65%)" }}
          aria-hidden="true"
        />
        <div className="wrap relative grid items-center gap-14 pb-16 pt-9 sm:pt-11 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-12">
          <div className="lg:col-span-6">
            <nav aria-label="Breadcrumb" className="text-[0.64rem] font-bold uppercase tracking-[0.2em] text-ink-muted">
              <Link href="/" className="transition-colors hover:text-ink">
                Home
              </Link>
              <span className="mx-2.5 text-ink/25" aria-hidden="true">
                /
              </span>
              <span className="text-amethyst">{category.name}</span>
            </nav>

            <div className="mt-9" data-reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-cream-50 px-4 py-2 text-[0.64rem] font-bold uppercase tracking-[0.2em] text-ink">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brass opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brass-600" />
                </span>
                {pages.comingSoon.eyebrow}
              </span>
              <h1 className="mt-6 text-[clamp(3rem,7.4vw,5.6rem)] leading-[0.94] text-ink">{category.name}</h1>
              <p className="mt-6 max-w-xl font-display text-[1.4rem] leading-[1.3] text-ink/85 sm:text-[1.68rem]">
                {category.blurb}
              </p>
            </div>

            <div
              className="mt-9 max-w-xl rounded-[1.5rem] border border-ink/10 bg-cream-50 p-6 shadow-[0_30px_60px_-45px_rgba(27,24,21,0.5)] sm:p-7"
              data-reveal
              style={{ "--reveal-delay": "120ms" } as CSSProperties}
            >
              <p className="font-display text-[1.4rem] leading-tight text-ink">{pages.comingSoon.lead}</p>
              <p className="mt-1.5 text-[0.9rem] text-ink-muted">{pages.comingSoon.note}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={mailto} className="btn btn-ink">
                  <MailIcon />
                  {pages.comingSoon.cta}
                </a>
                <Link href="/bracelets" className="btn btn-outline">
                  Shop bracelets
                  <ArrowRight className="btn-arrow" />
                </Link>
              </div>
              <p className="mt-4 text-[0.82rem] text-ink-muted">
                Prefer social? Message us on{" "}
                <a
                  href={site.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:text-amethyst"
                >
                  Instagram {site.instagram.handle}
                </a>
                .
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8" data-reveal style={{ "--reveal-delay": "160ms" } as CSSProperties}>
            <div className="relative mx-auto max-w-[30rem]">
              <div className="absolute -inset-4 rounded-[2.4rem] border border-brass/55 sm:-inset-5" aria-hidden="true" />
              {category.image ? (
                <div className="arch relative overflow-hidden bg-parchment shadow-[0_50px_90px_-45px_rgba(27,24,21,0.6)] ring-1 ring-ink/10">
                  <Picture
                    name={category.image}
                    alt={category.imageAlt ?? category.name}
                    sizes="(min-width: 1024px) 40vw, 92vw"
                    className="aspect-[4/5] w-full"
                    imgClassName="h-full w-full object-cover object-center transition-transform duration-[1.6s] ease-[cubic-bezier(.22,1,.36,1)] hover:scale-[1.05]"
                  />
                </div>
              ) : (
                <div className="arch grid aspect-[4/5] w-full place-items-center overflow-hidden bg-gradient-to-br from-parchment via-[#efe7d5] to-cream shadow-[0_50px_90px_-45px_rgba(27,24,21,0.55)] ring-1 ring-ink/10">
                  {category.illustration === "soap" ? (
                    <SoapIllustration className="h-[80%] w-auto transition-transform duration-700 hover:-rotate-1 hover:scale-[1.04]" />
                  ) : (
                    <SpellJarIllustration className="h-[80%] w-auto transition-transform duration-700 hover:-rotate-1 hover:scale-[1.04]" />
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {showStones && <StoneGrid id="stones" />}
    </>
  );
}
