"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Emblem } from "@/components/Emblem";
import { primaryNav, secondaryNav, navCta, site } from "@/content/site";

const clean = (p: string) => p.replace(/\/+$/, "") || "/";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu when the route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock scroll + Escape to close while the mobile menu is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const here = clean(pathname);

  return (
    <>
      <Link
        href={site.announcement.href}
        className="announce group relative z-[61] block text-center transition-colors hover:bg-bark-700"
      >
        <span className="wrap flex items-center justify-center gap-2.5 py-2.5 sm:gap-3.5">
          <span className="hidden text-brass-200 sm:inline" aria-hidden="true">
            ✦
          </span>
          <span>
            {site.announcement.text}
            <span className="hidden text-cream/65 sm:inline"> — {site.announcement.note}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-brass-200 underline-offset-4 group-hover:underline">
            Shop the edit
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="hidden text-brass-200 sm:inline" aria-hidden="true">
            ✦
          </span>
        </span>
      </Link>

      <header className="site-header" data-scrolled={scrolled}>
        <div className="wrap flex h-[4.35rem] items-center justify-between gap-4 lg:h-[4.9rem]">
          <Link href="/" className="group flex shrink-0 items-center gap-2.5" aria-label="The Hemp Alchemist — home">
            <Emblem className="h-9 w-auto text-ink transition-transform duration-500 group-hover:-rotate-3 lg:h-10" />
            <span className="brand-type">
              <span>The Hemp</span>
              <span>Alchemist</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-7">
            {primaryNav.map((item) => {
              const active = here === item.href || here.startsWith(item.href + "/");
              return (
                <Link key={item.href} href={item.href} className="nav-link" aria-current={active ? "page" : undefined}>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-4 lg:flex xl:gap-5">
            <Link href={secondaryNav[0].href} className="nav-link hidden xl:inline-block">
              {secondaryNav[0].label}
            </Link>
            <Link href={navCta.href} className="btn btn-ink !px-5 !py-3.5 !text-[0.68rem]">
              {navCta.label}
              <svg className="btn-arrow" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2.5 rounded-full border border-ink/20 px-4 py-2.5 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-cream lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span className="flex w-4 flex-col gap-[4px]" aria-hidden="true">
              <span className="h-px w-full bg-current" />
              <span className="h-px w-2/3 bg-current" />
              <span className="h-px w-full bg-current" />
            </span>
            Menu
          </button>
        </div>
      </header>

      {/* Mobile / tablet menu */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className={`fixed inset-0 z-[90] flex flex-col bg-bark text-cream transition-all duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="wrap flex h-[4.35rem] items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <Emblem className="h-9 w-auto text-cream" />
            <span className="brand-type !text-cream">
              <span>The Hemp</span>
              <span>Alchemist</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-4 py-2.5 text-[0.68rem] font-bold uppercase tracking-[0.18em] transition-colors hover:bg-cream hover:text-ink"
            aria-label="Close menu"
          >
            Close
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <nav aria-label="Mobile" className="wrap flex flex-1 flex-col justify-center overflow-y-auto py-6">
          <ul className="divide-y divide-cream/10 border-y border-cream/10">
            {primaryNav.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-3.5 font-display text-[1.9rem] leading-none tracking-tight text-cream transition-colors hover:text-brass-200 sm:text-4xl"
                >
                  <span className="font-sans text-[0.62rem] font-bold tracking-[0.2em] text-brass-200/80">
                    0{i + 1}
                  </span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            {secondaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-[0.72rem] font-bold uppercase tracking-[0.2em] text-cream/75 transition-colors hover:text-cream"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={navCta.href} onClick={() => setOpen(false)} className="btn btn-cream">
              {navCta.label}
            </Link>
            <a href={`mailto:${site.email}`} className="btn btn-outline-light">
              Email us
            </a>
          </div>
        </nav>

        <div className="wrap pb-7 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-cream/45">
          Handmade in {site.location}
        </div>
      </div>
    </>
  );
}
