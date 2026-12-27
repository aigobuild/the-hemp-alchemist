import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";
import { categoryBySlug } from "@/content/categories";

const category = categoryBySlug("necklaces");

export const metadata: Metadata = {
  title: "Necklaces",
  description:
    "Hand-braided hemp necklaces carrying genuine gemstones are on the way. Get notified when they're ready.",
  alternates: { canonical: "/necklaces/" },
};

export default function NecklacesPage() {
  return <ComingSoon category={category} showStones />;
}
