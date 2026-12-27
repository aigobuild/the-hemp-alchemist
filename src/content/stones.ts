export type Stone = {
  slug: string;
  name: string;
  meaning: string;
  /** Bead colours for the CSS bead swatch */
  bead: { base: string; light: string; dark: string; glow: string; vein?: string };
};

/** The twelve stones in the collection — copy verbatim from the original site. */
export const stones: Stone[] = [
  {
    slug: "amethyst",
    name: "Amethyst",
    meaning: "Intuition, royalty, peace, and clarity.",
    bead: { base: "#6E4E96", light: "#C2A8E2", dark: "#3A2658", glow: "rgba(140, 100, 190, 0.55)" },
  },
  {
    slug: "black-onyx",
    name: "Black Onyx",
    meaning: "A powerful, protective, grounding stone.",
    bead: { base: "#26231F", light: "#8A837B", dark: "#0A0908", glow: "rgba(120, 110, 100, 0.35)" },
  },
  {
    slug: "citrine",
    name: "Citrine",
    meaning: "Joy, success, prosperity, and vibrant energy.",
    bead: { base: "#D7A03A", light: "#F9E2A2", dark: "#96661A", glow: "rgba(240, 190, 90, 0.55)" },
  },
  {
    slug: "clear-quartz",
    name: "Clear Quartz",
    meaning: "Amplifies energy, enhances mental clarity, and aids in manifestation.",
    bead: { base: "#D9D5CB", light: "#FFFFFF", dark: "#A39E93", glow: "rgba(255, 255, 255, 0.8)" },
  },
  {
    slug: "green-aventurine",
    name: "Green Aventurine",
    meaning:
      "The “Stone of Opportunity” — attracts luck, abundance, and success, especially in new ventures.",
    bead: { base: "#6F9C80", light: "#C4E4CE", dark: "#3E6450", glow: "rgba(140, 195, 160, 0.55)" },
  },
  {
    slug: "howlite",
    name: "Howlite",
    meaning: "Peace and patience; reduces stress and anger.",
    bead: { base: "#E3DDD0", light: "#FFFFFF", dark: "#B3AC9D", glow: "rgba(255, 255, 255, 0.7)", vein: "#8E887D" },
  },
  {
    slug: "lapis-lazuli",
    name: "Lapis Lazuli",
    meaning: "Wisdom, royalty, truth, and spiritual connection.",
    bead: { base: "#2F4F95", light: "#86A6E4", dark: "#182B5B", glow: "rgba(90, 130, 210, 0.55)", vein: "#D9C27A" },
  },
  {
    slug: "moonstone",
    name: "Moonstone",
    meaning: "Intuition, emotional balance, and feminine energy.",
    bead: { base: "#D6D1DF", light: "#FFFFFF", dark: "#A29BB7", glow: "rgba(190, 200, 255, 0.75)" },
  },
  {
    slug: "red-carnelian",
    name: "Red Carnelian",
    meaning: "Confidence, courage, vitality, motivation, and creativity.",
    bead: { base: "#B5402A", light: "#F38E6A", dark: "#78220F", glow: "rgba(230, 110, 80, 0.55)" },
  },
  {
    slug: "rose-quartz",
    name: "Rose Quartz",
    meaning: "Unconditional love, self-love, emotional healing, and compassion.",
    bead: { base: "#E7B5BB", light: "#FFE6E8", dark: "#C48791", glow: "rgba(255, 190, 200, 0.65)" },
  },
  {
    slug: "smoky-quartz",
    name: "Smoky Quartz",
    meaning:
      "Grounding and protection — anchors energy, neutralizes negativity, and promotes emotional stability.",
    bead: { base: "#6B5648", light: "#BBA392", dark: "#3A2B23", glow: "rgba(170, 140, 120, 0.5)" },
  },
  {
    slug: "tigers-eye",
    name: "Tiger's Eye",
    meaning: "Courage, protection, confidence, and prosperity.",
    bead: { base: "#A6722B", light: "#EDBE6C", dark: "#5B3810", glow: "rgba(225, 165, 80, 0.55)" },
  },
];
