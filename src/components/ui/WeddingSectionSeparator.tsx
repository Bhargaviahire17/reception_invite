"use client";

import { motion, useReducedMotion } from "framer-motion";
import { scrollReveal } from "@/lib/motion";

const colors = {
  burgundy: "#642D3D",
  gold: "#C9A45C",
} as const;

function LotusMotif({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 40 32"
      fill="none"
      aria-hidden="true"
      {...scrollReveal(reducedMotion, { duration: 0.65, distance: 0, scale: 0.92 })}
      style={{ display: "block", width: 20, height: 16 }}
    >
      <path
        d="M20 26C14 22 13 16 20 7C27 16 26 22 20 26Z"
        stroke={colors.burgundy}
        strokeWidth="1.25"
      />
      <path
        d="M18 26C11 25 7 20 6 14C13 15 17 19 18 26Z"
        stroke={colors.burgundy}
        strokeWidth="1.15"
      />
      <path
        d="M22 26C29 25 33 20 34 14C27 15 23 19 22 26Z"
        stroke={colors.burgundy}
        strokeWidth="1.15"
      />
      <path d="M10 28H30" stroke={colors.burgundy} strokeWidth="1.15" />
      <circle cx="20" cy="27" r="1.5" fill={colors.burgundy} />
    </motion.svg>
  );
}

export default function WeddingSectionSeparator() {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <div
      aria-hidden="true"
      className="wedding-section-separator"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        background: colors.gold,
      }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 7,
          width: "min(76%, 520px)",
        }}
      >
        <motion.div
          style={{
            flex: 1,
            height: 1,
            background: "rgba(100, 45, 61, 0.58)",
            transformOrigin: "right center",
          }}
          initial={reducedMotion ? false : { opacity: 0, scaleX: 0.35 }}
          animate={reducedMotion ? { opacity: 1, scaleX: 1 } : undefined}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reducedMotion ? 0 : 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        />
        <LotusMotif reducedMotion={reducedMotion} />
        <motion.div
          style={{
            flex: 1,
            height: 1,
            background: "rgba(100, 45, 61, 0.58)",
            transformOrigin: "left center",
          }}
          initial={reducedMotion ? false : { opacity: 0, scaleX: 0.35 }}
          animate={reducedMotion ? { opacity: 1, scaleX: 1 } : undefined}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reducedMotion ? 0 : 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        />
      </div>
    </div>
  );
}
