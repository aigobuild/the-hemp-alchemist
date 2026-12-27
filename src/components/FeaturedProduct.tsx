import Link from "next/link";
import type { CSSProperties } from "react";
import { Bead } from "@/components/Beads";
import { ArrowRight, ArrowUpRight, LockIcon } from "@/components/Icons";
import { Picture } from "@/components/Picture";
import { Seal } from "@/components/Seal";
import { featuredProduct as product } from "@/content/products";
import { featured } from "@/content/site";
import { stones } from "@/content/stones";

const rose = stones.find((s) => s.slug === "rose-quartz")!;

/**
 * Featured product — Rose Quartz bracelet.
 * `gallery` adds the two hand-model photos underneath (used on /bracelets).
 */
export function FeaturedProduct({ gallery = false }: { gallery?: boolean }) {
  return (
    <section id="featured" className="section relative scroll-mt-20 overflow-hidden bg-parchment/70">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-[1.9rem] bg-cream-50 shadow-[0_55px_100px_-60px_rgba(27,24,21,0.65)] ring-1 ring-ink/[0.06] sm:rounded-[2.6rem]">
          <div className="grid lg:grid-cols-2">
            {/* Photograph */}
            <div
              className="relative min-h-[21rem] overflow-hidden bg-parchment sm:min-h-[27rem] lg:min-h-[42rem]"
              data-reveal
            >
              <Picture
                name={product.images[0].name}
                alt={product.images[0].alt}
                sizes="(min-width: 1024px) 47vw, 96vw"
                className="absolute inset-0 h-full w-full"
                imgClassName="h-full w-full object-cover object-center transition-transform duration-[1.8s] ease-[cubic-bezier(.22,1,.36,1)] hover:scale-[1.035]"
              />
              <span className="badge badge-live absolute left-5 top-5 sm:left-7 sm:top-7">Available now</span>
              <Seal
                id="seal-featured"
                className="absolute right-4 top-4 h-[5.6rem] w-[5.6rem] text-ink sm:right-6 sm:top-6 sm:h-28 sm:w-28"
              />
            </div>

            {/* Details */}
            <div
              className="flex flex-col justify-center px-6 py-11 sm:px-10 lg:px-14 lg:py-16 xl:px-16"
              data-reveal
              style={{ "--reveal-delay": "120ms" } as CSSProperties}
            >
              <span className="eyebrow">{featured.eyebrow}</span>

              <div className="mt-6 flex items-center gap-3">
                <Bead stone={rose} className="h-6 w-6" />
                <span className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-ink-muted">
                  {product.stone}
                </span>
              </div>
              <h2 className="mt-3 text-[clamp(2.05rem,3.5vw,3.1rem)] text-ink">{product.name}</h2>
              <p className="mt-5 max-w-md text-[1.02rem] leading-relaxed text-ink-soft/85">
                {product.description}
              </p>

              <dl className="mt-8 grid max-w-md grid-cols-2 gap-x-6 gap-y-5 border-y border-ink/10 py-6">
                {featured.details.map((d) => (
                  <div key={d.label}>
                    <dt className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-ink-muted">
                      {d.label}
                    </dt>
                    <dd className="mt-1 font-display text-[1.16rem] text-ink">{d.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
                <p className="flex items-baseline gap-2">
                  <span className="font-display text-[2.7rem] leading-none text-ink">{product.price}</span>
                  <span className="text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    {product.shipping}
                  </span>
                </p>
                <a
                  href={product.checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ink"
                >
                  {featured.cta}
                  <ArrowUpRight className="btn-arrow" />
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.78rem] text-ink-muted">
                <span className="inline-flex items-center gap-2">
                  <LockIcon />
                  {product.checkoutNote}
                </span>
                <Link
                  href="/#stones"
                  className="link-arrow !text-[0.64rem] !text-ink transition-colors hover:!text-amethyst"
                >
                  About rose quartz
                  <ArrowRight className="!h-3 !w-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {gallery && (
          <div className="mt-5 grid gap-4 sm:mt-6 sm:grid-cols-2 sm:gap-5">
            {product.images.slice(1).map((img, i) => (
              <figure
                key={img.name}
                className="group relative overflow-hidden rounded-[1.6rem] bg-parchment shadow-[0_40px_70px_-50px_rgba(27,24,21,0.6)] ring-1 ring-ink/[0.06]"
                data-reveal
                style={{ "--reveal-delay": `${i * 90}ms` } as CSSProperties}
              >
                <Picture
                  name={img.name}
                  alt={img.alt}
                  sizes="(min-width: 640px) 48vw, 96vw"
                  className="aspect-[4/5] w-full sm:aspect-[5/4]"
                  imgClassName="h-full w-full object-cover object-[50%_45%] transition-transform duration-[1.5s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
                />
                <figcaption className="absolute bottom-4 left-4 rounded-full bg-bark/70 px-4 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-cream backdrop-blur-sm">
                  {i === 0 ? "Stacked with intention" : "Wear one alone, or a few"}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
