"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Progressive scroll-reveal: elements with [data-reveal] fade & rise into place once.
 * Content stays fully visible when JavaScript or motion is unavailable.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!els.length) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }

    root.classList.add("js-reveal");
    // Anything already in view on load reveals right away (slight delay lets the first frame paint).
    const raf = requestAnimationFrame(() => {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              io.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -7% 0px", threshold: 0.08 },
      );
      els.forEach((el) => {
        if (!el.classList.contains("is-in")) io.observe(el);
      });
      cleanup = () => io.disconnect();
    });

    let cleanup: (() => void) | null = null;
    return () => {
      cancelAnimationFrame(raf);
      cleanup?.();
      root.classList.remove("js-reveal");
    };
  }, [pathname]);

  return null;
}
