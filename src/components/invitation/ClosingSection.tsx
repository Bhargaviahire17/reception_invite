"use client";

import { motion, useReducedMotion } from "framer-motion";
import { scrollReveal } from "@/lib/motion";
import type { InvitationData } from "@/types/invitation";

interface ClosingSectionProps {
  data: Pick<InvitationData, "groom" | "bride">;
}

export default function ClosingSection({ data }: ClosingSectionProps) {
  const reducedMotion = useReducedMotion() ?? false;

  const groomFirst = data.groom.name.split(" ")[0];
  const brideFirst = data.bride.name.split(" ")[0];

  const fadeUp = (delay: number) =>
    scrollReveal(reducedMotion, { delay, duration: 0.8, distance: 14 });

  return (
    <section
      id="closing"
      style={{
        width: "100%",
        backgroundImage: "url('/images/backgrounds/Burgundy.png')",
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
        padding: "5rem 1.5rem",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: 480, margin: "0 auto" }}>

        {/* Opening line */}
        <motion.p
          {...fadeUp(0)}
          style={{
            fontFamily: "var(--font-poppins), 'Poppins', sans-serif",
            fontSize: "clamp(0.8rem, 1.5vw, 0.65rem)",
            letterSpacing: "0.35em",
            color: "rgba(198,164,106,0.6)",
            fontWeight: 500,
            textTransform: "uppercase",
            marginBottom: "2rem",
          }}
        >
          We look forward to your presence
        </motion.p>

        {/* Milind */}
        <motion.h2
          {...fadeUp(0.1)}
          style={{
            fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(2.8rem, 9vw, 4.5rem)",
            fontStyle: "italic",
            fontWeight: 600,
            color: "#C6A46A",
            lineHeight: 1.05,
            marginBottom: "0.1rem",
          }}
        >
          {groomFirst}
        </motion.h2>

        {/* Ampersand */}
        <motion.span
          {...fadeUp(0.18)}
          style={{
            display: "block",
            fontFamily: "Times New Roman",
            fontSize: "clamp(1.4rem, 4vw, 2.2rem)",
            fontStyle: "italic",
            fontWeight: 300,
            color: "#C6A46A",
            lineHeight: 1.1,
            marginBottom: "0.1rem",
          }}
        >
          &amp;
        </motion.span>

        {/* Anuja */}
        <motion.h2
          {...fadeUp(0.26)}
          style={{
            fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(2.8rem, 9vw, 4.5rem)",
            fontStyle: "italic",
            fontWeight: 600,
            color: "#C6A46A",
            lineHeight: 1.05,
            marginBottom: "2rem",
          }}
        >
          {brideFirst}
        </motion.h2>

        {/* Closing message */}
        <motion.p
          {...fadeUp(0.34)}
          style={{
            fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(0.12rem, 2.2vw, 1.05rem)",
            color: "rgba(232,210,181,0.65)",
            lineHeight: 1.85,
          }}
        >
          Your blessings and presence will make our celebration truly special.
        </motion.p>

      </div>
    </section>
  );
}
