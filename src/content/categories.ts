export type CategorySlug =
  | "bracelets"
  | "necklaces"
  | "anklets"
  | "soap"
  | "spell-jars"
  | "merch";

export type Category = {
  slug: CategorySlug;
  name: string;
  tagline: string;
  blurb?: string;
  status: "available" | "soon";
  cta: string;
  /** image manifest name (when a photograph exists) */
  image?: string;
  imageAlt?: string;
  /** illustrated tile (no photo yet) */
  illustration?: "soap" | "spell-jar";
  /** email subject used by the Get Notified link */
  notifySubject?: string;
};

export const categories: Category[] = [
  {
    slug: "bracelets",
    name: "Bracelets",
    tagline: "Hand-braided hemp & genuine stone",
    blurb: "Hand-braided hemp with genuine stone beads — wear one alone or stack a few.",
    status: "available",
    cta: "Shop now",
    image: "cat-bracelets",
    imageAlt: "Hand-knotted hemp bracelets with colorful gemstone beads layered on a black display hand",
  },
  {
    slug: "necklaces",
    name: "Necklaces",
    tagline: "Hand-braided hemp & genuine stone",
    blurb: "Hand-braided hemp necklaces carrying genuine gemstones are on the way.",
    status: "soon",
    cta: "Learn more",
    image: "cat-necklaces",
    imageAlt: "Layered hemp necklaces with gemstone beads draped on a white display bust",
    notifySubject: "Necklaces — keep me posted",
  },
  {
    slug: "anklets",
    name: "Anklets",
    tagline: "Light hemp strands with stone beads",
    blurb:
      "Light hemp anklets strung with genuine stone beads, made for bare feet and warm days, are on the way.",
    status: "soon",
    cta: "Learn more",
    image: "cat-anklets",
    imageAlt:
      "Stacked hemp anklets with rose quartz, smoky quartz, clear quartz and amethyst beads on a display foot",
    notifySubject: "Anklets — keep me posted",
  },
  {
    slug: "soap",
    name: "Hemp Soap",
    tagline: "Small-batch hemp soap",
    blurb: "Small-batch hemp soap, simple and honest, is in the works.",
    status: "soon",
    cta: "Learn more",
    illustration: "soap",
    notifySubject: "Hemp Soap — keep me posted",
  },
  {
    slug: "spell-jars",
    name: "Spell Jars",
    tagline: "Herbs, crystals & intention",
    blurb: "Little glass jars of herbs, crystals, and intention, sealed by hand, are in the works.",
    status: "soon",
    cta: "Learn more",
    illustration: "spell-jar",
    notifySubject: "Spell Jars — keep me posted",
  },
  {
    slug: "merch",
    name: "Merch",
    tagline: "Tees & tanks with the Hemp Alchemist mark",
    status: "available",
    cta: "Shop now",
    image: "merch-tank-white",
    imageAlt: "White crop tank top printed with The Hemp Alchemist emblem on a wooden hanger",
  },
];

export const categoryBySlug = (slug: CategorySlug) =>
  categories.find((c) => c.slug === slug) as Category;
