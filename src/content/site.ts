/**
 * All editable site copy & business links for The Hemp Alchemist live in src/content.
 * Wording is preserved from the original thehempalchemist.com site.
 */

export const site = {
  name: "The Hemp Alchemist",
  domain: "https://www.thehempalchemist.com",
  tagline: "Earth, knotted with intention.",
  description:
    "Handmade hemp-woven gemstone jewelry. Natural hemp cord, genuine stone beads, knotted one strand at a time. Handmade in Wilmington, North Carolina.",
  email: "melissa@thehempalchemist.com",
  instagram: {
    handle: "@the_hemp_alchemist",
    url: "https://www.instagram.com/the_hemp_alchemist/",
  },
  location: "Wilmington, North Carolina",
  copyright: "© 2026 The Hemp Alchemist. All rights reserved.",
  announcement: {
    text: "Limited Holiday Edition",
    note: "hand-knotted for the season",
    href: "/bracelets#holiday",
  },
} as const;

export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "Bracelets", href: "/bracelets" },
  { label: "Necklaces", href: "/necklaces" },
  { label: "Anklets", href: "/anklets" },
  { label: "Hemp Soap", href: "/soap" },
  { label: "Spell Jars", href: "/spell-jars" },
  { label: "Merch", href: "/merch" },
];

export const secondaryNav: NavItem[] = [
  { label: "The Stones", href: "/#stones" },
  { label: "The Craft", href: "/#craft" },
  { label: "Contact", href: "/#contact" },
];

export const hero = {
  eyebrow: "Handmade in Wilmington, North Carolina",
  title: "Earth, knotted with intention.",
  body: "Handmade hemp-woven gemstone jewelry — natural cord and genuine stone, one strand at a time.",
  primaryCta: { label: "Shop the collection", href: "/bracelets" },
  secondaryCta: { label: "Explore the stones", href: "/#stones" },
} as const;

export const values = [
  "Hand-braided, bead by bead",
  "Genuine gemstone beads",
  "Natural hemp cord",
  "Small-batch, made to wear",
  "No machine work",
  "Handmade in Wilmington, NC",
];

export const holiday = {
  eyebrow: "Limited Holiday Edition",
  title: "Knotted for the season.",
  body: "Natural and black hemp cord, threaded with red carnelian and green aventurine — a limited run of holiday bracelets, made one at a time while they last.",
  cta: { label: "Shop holiday bracelets", href: "/bracelets" },
  note: "Limited run · while they last",
} as const;

export const shop = {
  eyebrow: "Shop",
  title: "Made by hand, for every day.",
  body: "From the first bracelet to the newest small-batch ideas taking shape — every piece starts with hemp cord and genuine stone.",
} as const;

export const stonesIntro = {
  eyebrow: "The Stones",
  title: "Twelve stones, each with a story.",
  body: "Each stone is thoughtfully selected for its color and the tradition it carries. Here are the stones you'll find in the collection:",
} as const;

export const featured = {
  eyebrow: "Available now",
  title: "Natural Hemp & Rose Quartz",
  description:
    "Natural hemp cord hand-braided with soft pink rose quartz beads, finished with a silver magnetic clasp.",
  price: "$30",
  shipping: "+ shipping",
  checkoutNote: "Secure checkout by Square",
  cta: "Buy Now",
  details: [
    { label: "Cord", value: "Natural hemp" },
    { label: "Stone", value: "Rose quartz" },
    { label: "Clasp", value: "Silver magnetic" },
    { label: "Made", value: "Hand-braided" },
  ],
} as const;

export const craft = {
  eyebrow: "The Craft",
  title: "Two humble materials.",
  paragraphs: [
    "The Hemp Alchemist began with two humble materials: hemp cord and stone. Hemp is one of the oldest fibers humans have ever worked — strong, honest, and better with wear. Gemstones are older still. Bringing them together is a slow craft: each bracelet is braided entirely by hand, bead by bead, with no machine work, and no two exactly alike.",
    "Every piece is made in small batches and built to be worn — in the garden, in the salt air, in daily life. Handmade in Wilmington, North Carolina.",
  ],
  quote: "Handmade in Wilmington, North Carolina.",
  pillars: [
    { title: "Braided by hand", body: "Square knot by square knot — no machine work, ever." },
    { title: "Small batches", body: "Made a few at a time, so no two pieces are exactly alike." },
    { title: "Genuine stone", body: "Real gemstone beads, chosen for color and character." },
  ],
} as const;

export const contact = {
  eyebrow: "Contact",
  title: "Find Your Stone",
  body: "Interested in a piece, a custom stone, a shirt, or a wholesale order? Reach out — we'd love to hear from you.",
  primaryCta: "Email Us",
  secondaryCta: "Message on Instagram",
} as const;

export const pages = {
  bracelets: {
    eyebrow: "The Collection",
    title: "Bracelets",
    intro:
      "Every piece begins as a length of raw hemp cord and a handful of genuine gemstone beads. Square knot by square knot, the two are braided into something meant to be worn every day.",
    subtitle: "Hand-braided hemp with genuine stone beads — wear one alone or stack a few.",
  },
  merches: {
    eyebrow: "Merch",
    title: "Wear the mark.",
    intro:
      "Our first run of tees and tanks carries the Hemp Alchemist emblem — soft, everyday pieces in classic, oversized, and crop cuts.",
    note: "Email us for sizes and availability. More designs to come.",
    cta: "Order Merch",
  },
  comingSoon: {
    eyebrow: "Coming soon",
    lead: "Want to know when they're ready?",
    cta: "Get Notified",
    note: "One short email when it's ready — no spam, ever.",
    meanwhile: "Meanwhile, shop the Rose Quartz bracelet",
  },
} as const;

export const navCta = { label: "Shop Bracelets", href: "/bracelets" } as const;
