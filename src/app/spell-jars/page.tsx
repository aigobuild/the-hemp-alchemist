import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";
import { categoryBySlug } from "@/content/categories";

const category = categoryBySlug("spell-jars");

export const metadata: Metadata = {
  title: "Spell Jars",
  description:
    "Little glass jars of herbs, crystals, and intention, sealed by hand, are in the works. Get notified when they're ready.",
  alternates: { canonical: "/spell-jars/" },
};

export default function SpellJarsPage() {
  return <ComingSoon category={category} />;
}
