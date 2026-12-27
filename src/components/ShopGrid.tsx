import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, Sparkle } from "@/components/Icons";
import { SpellJarIllustration, SoapIllustration } from "@/components/Illustrations";
import { Picture } from "@/components/Picture";
import { categories, type CategorySlug } from "@/content/categories";
import { shop, site } from "@/content/site";

const by = (slug: CategorySlug) => categories.find((c) => c.slug === slug)!;

export function ShopGrid() {
  const bracelets = by("bracelets");
  const necklaces = by("necklaces");
  const anklets = by("anklets");
  const soap = by("soap");
  const jars = by("spell-jars");
  const merch = by("merch");

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Custom / wholesale inquiry")}`;

  return (
    <section id="shop" className="section relative scroll-mt-20 bg-cream-50">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between" data-reveal>
          <div>
            <span className="eyebrow">{shop.eyebrow}</span>
            <h2 className="mt-5 max-w-xl text-[clamp(2.3rem,4.8vw,3.9rem)] text-ink">{shop.title}</h2>
          </div>
          <p className="max-w-sm text-[1rem] leading-relaxed text-ink-soft/80">{shop.body}</p>
        </div>

        <div className="mt-11 grid grid-cols-2 gap-4 sm:gap-5 lg:auto-rows-[minmax(15.5rem,auto)] lg:grid-cols-12">
          {/* ---------- Bracelets — hero tile ---------- */}
          <Link
            href="/bracelets"
            className="tile group col-span-2 min-h-[24rem] lg:col-span-6 lg:row-span-2 lg:min-h-0"
            data-reveal
          >
            <div className="tile-media min-h-[16rem] lg:min-h-[18rem]">
              <Picture
                name={bracelets.image!}
                alt={bracelets.imageAlt!}
                sizes="(min-width: 1024px) 50vw, 94vw"
                className="absolute inset-0 h-full w-full"
                imgClassName="h-full w-full object-cover object-[50%_40%] transition-transform duration-[1.4s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
              />
              <span className="badge badge-live absolute left-5 top-5">Available now</span>
            </div>
            <div className="tile-label !px-6 !pb-6 !pt-5 sm:!px-8 sm:!pb-7 sm:!pt-6">
              <div>
                <h3 className="font-display text-[2rem] leading-none text-ink sm:text-[2.35rem]">{bracelets.name}</h3>
                <p className="mt-2 text-[0.88rem] text-ink-muted sm:text-[0.95rem]">{bracelets.tagline}</p>
              </div>
              <span className="tile-arrow !h-12 !w-12">
                <ArrowUpRight />
              </span>
            </div>
          </Link>

          {/* ---------- Necklaces ---------- */}
          <CategoryTile category={necklaces} delay={60} index={1} />

          {/* ---------- Anklets ---------- */}
          <CategoryTile category={anklets} delay={120} index={2} />

          {/* ---------- Merch ---------- */}
          <CategoryTile category={merch} delay={60} index={3} />

          {/* ---------- Hemp Soap (illustrated) ---------- */}
          <Link
            href="/soap"
            className="tile group col-span-1 min-h-[19rem] lg:col-span-3 lg:min-h-0"
            data-reveal
            style={{ "--reveal-delay": "120ms" } as CSSProperties}
          >
            <div className="tile-media grid min-h-[11rem] place-items-center bg-gradient-to-br from-parchment via-[#efe7d5] to-cream">
              <SoapIllustration className="h-[88%] w-auto max-h-[15rem] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-rotate-2 group-hover:scale-[1.06]" />
              <span className="badge badge-soon absolute left-3.5 top-3.5">Coming soon</span>
            </div>
            <div className="tile-label">
              <div>
                <h3 className="font-display text-[1.3rem] leading-none text-ink sm:text-[1.45rem]">{soap.name}</h3>
                <p className="mt-2 hidden text-[0.82rem] text-ink-muted sm:block">{soap.tagline}</p>
              </div>
              <span className="tile-arrow !h-9 !w-9 sm:!h-10 sm:!w-10">
                <ArrowUpRight width={14} height={14} />
              </span>
            </div>
          </Link>

          {/* ---------- Spell Jars — wide illustrated tile ---------- */}
          <Link
            href="/spell-jars"
            className="tile group col-span-2 min-h-[18rem] lg:col-span-6 lg:min-h-0"
            data-reveal
          >
            <div className="flex flex-1 items-stretch">
              <div className="relative w-[44%] overflow-hidden bg-gradient-to-br from-parchment via-[#efe7d5] to-cream sm:w-1/2">
                <SpellJarIllustration className="absolute inset-0 m-auto h-[94%] w-auto max-w-none py-3 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-rotate-1 group-hover:scale-[1.06]" />
              </div>
              <div className="flex flex-1 flex-col items-start justify-center px-5 py-7 sm:px-9">
                <span className="badge badge-soon">Coming soon</span>
                <h3 className="mt-4 font-display text-[1.85rem] leading-none text-ink sm:text-[2.3rem]">
                  {jars.name}
                </h3>
                <p className="mt-2.5 text-[0.86rem] text-ink-muted sm:text-[0.95rem]">{jars.tagline}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-ink">
                  <span className="link-arrow">
                    {jars.cta}
                    <ArrowRight className="!h-3.5 !w-3.5" />
                  </span>
                </span>
              </div>
            </div>
          </Link>

          {/* ---------- Custom / wholesale card ---------- */}
          <div
            className="tile on-dark group col-span-2 min-h-[15.5rem] justify-between overflow-hidden !bg-bark p-7 text-cream sm:p-9 lg:col-span-6 lg:min-h-0"
            data-reveal
          >
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 rounded-full opacity-60 blur-3xl"
              style={{ background: "radial-gradient(circle, rgba(92,70,118,.75), transparent 65%)" }}
              aria-hidden="true"
            />
            <Sparkle className="pointer-events-none absolute -bottom-10 -right-6 h-56 w-56 text-cream/[0.05]" />
            <div className="relative">
              <span className="eyebrow on-dark">Custom &amp; wholesale</span>
              <h3 className="mt-4 max-w-sm font-display text-[1.9rem] leading-[1.05] text-cream sm:text-[2.35rem]">
                Have a stone in mind?
              </h3>
              <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-cream/60">
                Custom stones, wholesale orders and one-of-a-kind requests are always welcome.
              </p>
            </div>
            <a href={mailto} className="link-arrow relative mt-7 self-start !text-brass-200 hover:!text-cream">
              Start a conversation
              <ArrowRight className="!h-3.5 !w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function CategoryTile({
  category,
  delay,
  index,
}: {
  category: ReturnType<typeof by>;
  delay: number;
  index: number;
}) {
  return (
    <Link
      href={`/${category.slug}`}
      className="tile group col-span-1 min-h-[19rem] lg:col-span-3 lg:min-h-0"
      data-reveal
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      <div className="tile-media min-h-[11rem]">
        <Picture
          name={category.image!}
          alt={category.imageAlt!}
          sizes="(min-width: 1024px) 24vw, 46vw"
          className="absolute inset-0 h-full w-full"
          imgClassName={`h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06] ${
            index === 3 ? "object-[50%_32%]" : "object-center"
          }`}
        />
        {category.status === "soon" ? (
          <span className="badge badge-soon absolute left-3.5 top-3.5">Coming soon</span>
        ) : (
          <span className="badge badge-live absolute left-3.5 top-3.5">Shop now</span>
        )}
      </div>
      <div className="tile-label">
        <div>
          <h3 className="font-display text-[1.3rem] leading-none text-ink sm:text-[1.45rem]">{category.name}</h3>
          <p className="mt-2 hidden text-[0.82rem] text-ink-muted sm:block">{category.tagline}</p>
        </div>
        <span className="tile-arrow !h-9 !w-9 sm:!h-10 sm:!w-10">
          <ArrowUpRight width={14} height={14} />
        </span>
      </div>
    </Link>
  );
}
