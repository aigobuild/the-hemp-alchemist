import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { ArrowUpRight, MailIcon } from "@/components/Icons";
import { PageHeader } from "@/components/PageHeader";
import { Picture } from "@/components/Picture";
import type { MerchItem } from "@/content/products";
import { merch } from "@/content/products";
import { pages, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Merch",
  description:
    "Wear the mark. Tees and tanks printed with the Hemp Alchemist emblem — classic, oversized and crop cuts. Email us for sizes and availability.",
  alternates: { canonical: "/merch/" },
};

const orderAll = `mailto:${site.email}?subject=${encodeURIComponent("Merch Order")}`;
const orderMailto = (item: MerchItem) =>
  `mailto:${site.email}?subject=${encodeURIComponent(
    `Merch Order — ${item.name} (${item.detail.split(" · ")[0]})`,
  )}`;

export default function MerchPage() {
  return (
    <>
      <PageHeader
        crumb="Merch"
        eyebrow={pages.merches.eyebrow}
        title={pages.merches.title}
        intro={pages.merches.intro}
      />

      <section className="section bg-cream">
        <div className="wrap">
          <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
            {merch.map((item, i) => (
              <a
                key={item.image}
                href={orderMailto(item)}
                className="group flex flex-col"
                data-reveal
                style={{ "--reveal-delay": `${i * 80}ms` } as CSSProperties}
              >
                <div className="relative overflow-hidden rounded-[1.6rem] bg-parchment shadow-[0_35px_65px_-45px_rgba(27,24,21,0.55)] ring-1 ring-ink/[0.06]">
                  <Picture
                    name={item.image}
                    alt={item.alt}
                    sizes="(min-width: 1024px) 24vw, (min-width: 640px) 47vw, 94vw"
                    className="aspect-[4/5] w-full"
                    imgClassName="h-full w-full object-cover object-center transition-transform duration-[1.5s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.045]"
                  />
                  <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-cream-50/90 text-ink shadow-md backdrop-blur transition-all duration-500 group-hover:rotate-45 group-hover:bg-ink group-hover:text-cream">
                    <ArrowUpRight width={15} height={15} />
                  </span>
                </div>
                <div className="mt-5 flex items-start justify-between gap-3 px-1">
                  <div>
                    <h2 className="font-display text-[1.55rem] leading-none text-ink">{item.name}</h2>
                    <p className="mt-2.5 text-[0.68rem] font-bold uppercase tracking-[0.17em] text-ink-muted">
                      {item.detail}
                    </p>
                  </div>
                </div>
                <span className="link-arrow mt-4 self-start !text-[0.64rem] !text-amethyst group-hover:!border-amethyst">
                  Email to order
                  <ArrowUpRight width={12} height={12} />
                </span>
              </a>
            ))}
          </div>

          <div
            className="on-dark relative mt-16 flex flex-col items-center overflow-hidden rounded-[2rem] bg-bark px-6 py-12 text-center text-cream sm:px-12 sm:py-16"
            data-reveal
          >
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full opacity-70 blur-3xl"
              style={{ background: "radial-gradient(circle, rgba(92,70,118,.7), transparent 65%)" }}
              aria-hidden="true"
            />
            <span className="eyebrow eyebrow-center on-dark relative">Sizes &amp; availability</span>
            <h2 className="relative mt-5 max-w-2xl text-[clamp(1.9rem,3.6vw,2.9rem)] text-cream">
              {pages.merches.note.split(" More")[0]}
            </h2>
            <p className="relative mt-3 text-cream/65">More designs to come.</p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-3.5">
              <a href={orderAll} className="btn btn-cream">
                <MailIcon />
                {pages.merches.cta}
              </a>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                DM on Instagram
              </a>
            </div>
            <p className="relative mt-6 text-[0.8rem] text-cream/50">
              …or write to{" "}
              <a
                href={`mailto:${site.email}`}
                className="text-cream/85 underline decoration-cream/30 underline-offset-4 transition-colors hover:text-cream"
              >
                {site.email}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
