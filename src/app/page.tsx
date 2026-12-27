import { ContactBlock } from "@/components/ContactBlock";
import { CraftSection } from "@/components/CraftSection";
import { FeaturedProduct } from "@/components/FeaturedProduct";
import { Hero } from "@/components/Hero";
import { HolidayFeature } from "@/components/HolidayFeature";
import { ShopGrid } from "@/components/ShopGrid";
import { StoneGrid } from "@/components/StoneGrid";
import { Ticker } from "@/components/Ticker";
import { featuredProduct } from "@/content/products";
import { site } from "@/content/site";
import { absoluteUrl } from "@/lib/urls";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.domain}/#organization`,
      name: site.name,
      url: site.domain,
      email: site.email,
      logo: absoluteUrl("/brand/icon-512.png"),
      sameAs: [site.instagram.url],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Wilmington",
        addressRegion: "NC",
        addressCountry: "US",
      },
    },
    {
      "@type": "Product",
      name: `${featuredProduct.name} Bracelet`,
      description: featuredProduct.description,
      image: absoluteUrl("/brand/og-image.jpg"),
      url: absoluteUrl("/bracelets/"),
      brand: { "@type": "Brand", name: site.name },
      material: ["Natural hemp cord", "Rose quartz", "Silver magnetic clasp"],
      offers: {
        "@type": "Offer",
        price: "30.00",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: featuredProduct.checkoutUrl,
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="relative bg-cream pt-36 sm:pt-44 lg:pt-56">
        <Ticker />
      </div>
      <HolidayFeature />
      <ShopGrid />
      <FeaturedProduct />
      <StoneGrid />
      <CraftSection />
      <ContactBlock />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
