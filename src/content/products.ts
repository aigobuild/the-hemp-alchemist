export type Product = {
  slug: string;
  name: string;
  stone: string;
  price: string;
  shipping: string;
  checkoutUrl: string;
  description: string;
  checkoutNote: string;
  images: { name: string; alt: string }[];
};

export const products: Product[] = [
  {
    slug: "rose-quartz-bracelet",
    name: "Natural Hemp & Rose Quartz",
    stone: "Rose Quartz",
    price: "$30",
    shipping: "+ shipping",
    checkoutUrl: "https://square.link/u/y1qjnee4",
    description:
      "Natural hemp cord hand-braided with soft pink rose quartz beads, finished with a silver magnetic clasp.",
    checkoutNote: "Secure checkout by Square",
    images: [
      {
        name: "product-rose-quartz",
        alt: "Natural hemp and rose quartz bracelet with a silver magnetic clasp resting on linen",
      },
      {
        name: "bracelets-hand-white",
        alt: "A white display hand holding an amethyst sphere and wearing stacked hemp bracelets, with the red carnelian bracelet draped over its fingers",
      },
      {
        name: "bracelets-hand-black",
        alt: "Hemp gemstone bracelets wrapped around a black display hand",
      },
    ],
  },
];

export const featuredProduct = products[0];

export type MerchItem = {
  name: string;
  detail: string;
  image: string;
  alt: string;
};

export const merch: MerchItem[] = [
  {
    name: "Classic Tee",
    detail: "White · soft cotton, everyday cut",
    image: "merch-tee-white",
    alt: "Classic white tee on a wooden hanger printed with The Hemp Alchemist emblem",
  },
  {
    name: "Classic Tee",
    detail: "Sand · soft cotton, everyday cut",
    image: "merch-tee-sand",
    alt: "Sand-colored classic tee on a wooden hanger printed with The Hemp Alchemist emblem",
  },
  {
    name: "Oversized Tee",
    detail: "White · relaxed, boxy fit",
    image: "merch-oversized-white",
    alt: "Oversized white tee on a wooden hanger printed with The Hemp Alchemist emblem",
  },
  {
    name: "Crop Tank",
    detail: "White · fitted crop cut",
    image: "merch-tank-white",
    alt: "White crop tank top on a wooden hanger printed with The Hemp Alchemist emblem",
  },
];
