import Link from "next/link";
import { Emblem } from "@/components/Emblem";
import { categories } from "@/content/categories";
import { primaryNav, secondaryNav, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-bark text-cream">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 70% at 15% 0%, rgba(92,70,118,.35), transparent 70%), radial-gradient(40% 60% at 95% 100%, rgba(201,168,106,.10), transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div className="wrap relative">
        <div className="grid gap-12 border-b border-cream/10 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3.5" aria-label="The Hemp Alchemist — home">
              <Emblem className="h-12 w-auto text-cream" />
              <span className="brand-type !text-[1rem] !leading-[1.05] !text-cream">
                <span>The Hemp</span>
                <span>Alchemist</span>
              </span>
            </Link>
            <p className="mt-6 max-w-sm font-display text-[1.65rem] leading-[1.15] text-cream/90">
              Earth, knotted with intention.
            </p>
            <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-cream/55">
              Handmade hemp-woven gemstone jewelry, braided one strand at a time in {site.location}.
            </p>
          </div>

          <nav aria-label="Shop" className="lg:col-span-3">
            <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-brass-200">Shop</h3>
            <ul className="mt-5 space-y-3">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/${c.slug}`}
                    className="inline-flex items-center gap-2 text-[0.95rem] text-cream/70 transition-colors hover:text-cream"
                  >
                    {c.name}
                    {c.status === "soon" && (
                      <span className="rounded-full border border-cream/15 px-2 py-0.5 text-[0.55rem] font-bold uppercase tracking-[0.16em] text-cream/45">
                        Soon
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Explore" className="lg:col-span-2">
            <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-brass-200">Explore</h3>
            <ul className="mt-5 space-y-3">
              {secondaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[0.95rem] text-cream/70 transition-colors hover:text-cream"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Connect" className="lg:col-span-2">
            <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-brass-200">Connect</h3>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={site.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.95rem] text-cream/70 transition-colors hover:text-cream"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="break-all text-[0.95rem] text-cream/70 transition-colors hover:text-cream"
                >
                  Email us
                </a>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="text-[0.95rem] text-cream/70 transition-colors hover:text-cream"
                >
                  Custom &amp; wholesale
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-4 py-7 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>{site.copyright}</p>
          <p className="flex items-center gap-2.5">
            <span className="hidden h-1 w-1 rounded-full bg-brass-200 sm:inline-block" aria-hidden="true" />
            Handmade in {site.location}
          </p>
          <a href="#top" className="inline-flex items-center gap-2 transition-colors hover:text-cream">
            Back to top
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 19V5M6 11l6-6 6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
