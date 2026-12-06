export const COLORS = {
  olive: "#858575",
  sand: "#E5CBB9",
  rose: "#B98583",
  plum: "#68434D",
  taupe: "#B59A83",
  antiqueGold: "#C6A46A",
  warmIvory: "#F7EFE4",
} as const;

export const ANIMATION_VARIANTS = {
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.8, ease: "easeOut" } },
  },
  fadeUp: {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  },
  staggerContainer: {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  },
} as const;
