import type { Metadata } from "next";
import { ContactBlock } from "@/components/ContactBlock";
import { FeaturedProduct } from "@/components/FeaturedProduct";
import { HolidayFeature } from "@/components/HolidayFeature";
import { PageHeader } from "@/components/PageHeader";
import { StoneGrid } from "@/components/StoneGrid";
import { pages } from "@/content/site";

export const metadata: Metadata = {
  title: "Bracelets",
  description:
    "Hand-braided hemp with genuine stone beads — wear one alone or stack a few. Shop the Natural Hemp & Rose Quartz bracelet, $30 + shipping.",
  alternates: { canonical: "/bracelets/" },
};

export default function BraceletsPage() {
  return (
    <>
      <PageHeader
        crumb="Bracelets"
        eyebrow={pages.bracelets.eyebrow}
        title={pages.bracelets.title}
        intro={pages.bracelets.intro}
      >
        <p
          className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-3 text-[0.82rem] text-cream/70"
          data-reveal
        >
          <span className="badge badge-live">Available now</span>
          <span className="max-w-xl">{pages.bracelets.subtitle}</span>
        </p>
      </PageHeader>

      <FeaturedProduct gallery />
      <HolidayFeature id="holiday" />
      <StoneGrid />
      <ContactBlock />
    </>
  );
}
