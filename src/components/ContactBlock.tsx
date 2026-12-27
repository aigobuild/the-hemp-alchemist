import type { CSSProperties } from "react";
import { Emblem } from "@/components/Emblem";
import { InstagramIcon, MailIcon } from "@/components/Icons";
import { contact, site } from "@/content/site";

/** Contact section with the traced business-card lockup. */
export function ContactBlock({ id = "contact" }: { id?: string }) {
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Hello from thehempalchemist.com")}`;
  return (
    <section id={id} className="section relative scroll-mt-20 overflow-hidden bg-cream">
      <div
        className="pointer-events-none absolute right-0 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 translate-x-1/3 rounded-full opacity-70 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(201,168,106,0.28), transparent 65%)" }}
        aria-hidden="true"
      />
      <div className="wrap relative grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6" data-reveal>
          <span className="eyebrow">{contact.eyebrow}</span>
          <h2 className="mt-5 text-[clamp(2.6rem,5.4vw,4.6rem)] text-ink">{contact.title}</h2>
          <p className="mt-6 max-w-lg text-[1.08rem] leading-relaxed text-ink-soft/85">{contact.body}</p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <a href={mailto} className="btn btn-ink">
              <MailIcon />
              {contact.primaryCta}
            </a>
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <InstagramIcon />
              {contact.secondaryCta}
            </a>
          </div>
          <p className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-1 text-[0.82rem] text-ink-muted">
            <span className="tracking-[0.06em]">{site.email}</span>
            <span className="hidden h-1 w-1 rounded-full bg-ink/25 sm:inline-block" aria-hidden="true" />
            <span className="tracking-[0.06em]">Instagram {site.instagram.handle}</span>
          </p>
        </div>

        <div className="lg:col-span-5 lg:col-start-8" data-reveal style={{ "--reveal-delay": "140ms" } as CSSProperties}>
          <a
            href={mailto}
            className="group relative mx-auto block max-w-[27rem]"
            aria-label={`Email The Hemp Alchemist at ${site.email}`}
          >
            <div
              className="absolute inset-0 translate-x-3.5 translate-y-3.5 rotate-[3.4deg] rounded-[1.2rem] bg-bark shadow-[0_30px_50px_-25px_rgba(27,24,21,0.65)] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-2 group-hover:translate-y-2 group-hover:rotate-[2deg]"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 -translate-x-2.5 translate-y-1 -rotate-[4.2deg] rounded-[1.2rem] border border-brass/60"
              aria-hidden="true"
            />
            <div className="relative flex flex-col items-center justify-center rounded-[1.2rem] bg-[#f7f1e3] px-8 pb-12 pt-12 text-center shadow-[0_34px_70px_-34px_rgba(27,24,21,0.55)] ring-1 ring-ink/10 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-2 group-hover:-rotate-[1.4deg]">
              <Emblem className="h-28 w-auto text-ink" />
              <p className="mt-5 font-display text-[1.55rem] uppercase leading-[1.06] tracking-[0.15em] text-ink">
                The Hemp
                <br />
                Alchemist
              </p>
              <span className="mt-5 h-px w-10 bg-ink/25" aria-hidden="true" />
              <p className="mt-4 text-[0.86rem] tracking-[0.04em] text-ink-soft/80">{site.email}</p>

              <span className="pointer-events-none absolute -right-3 -top-3 grid h-11 w-11 place-items-center rounded-full bg-brass-200 text-ink shadow-lg transition-transform duration-500 group-hover:rotate-45">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
