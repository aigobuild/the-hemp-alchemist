import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";
import { categoryBySlug } from "@/content/categories";

const category = categoryBySlug("anklets");

export const metadata: Metadata = {
  title: "Anklets",
  description:
    "Light hemp anklets strung with genuine stone beads, made for bare feet and warm days, are on the way. Get notified when they're ready.",
  alternates: { canonical: "/anklets/" },
};

export default function AnkletsPage() {
  return <ComingSoon category={category} showStones />;
}
