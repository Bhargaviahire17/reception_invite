"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import type { InvitationData } from "@/types/invitation";
import { entrance } from "@/lib/motion";

interface OpeningScreenProps {
  data: Pick<InvitationData, "groom" | "bride" | "reception">;
}

export default function OpeningScreen({ data }: OpeningScreenProps) {
  const reducedMotion = useReducedMotion() ?? false;
  const groomName = data.groom.name.split(" ")[0];
  const brideName = data.bride.name.split(" ")[0];

  const fadeUp = (delay: number) =>
    entrance(
      reducedMotion,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0 },
      { duration: 0.68, delay },
    );

  const scaleIn = (delay: number) =>
    entrance(
      reducedMotion,
      { opacity: 0, scale: 0.94 },
      { opacity: 1, scale: 1 },
      { duration: 0.8, delay },
    );

  return (
    <section
      aria-label="Opening invitation screen"
      className="opening-screen relative flex min-h-svh flex-col items-center justify-center overflow-hidden"
      style={{
        backgroundImage: "url('/images/backgrounds/Burgundy.png')",
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Gold border frame */}
      <div
        className="opening-desktop-frame opening-desktop-frame-outer pointer-events-none absolute inset-3 z-10"
        style={{
          border: "1px solid rgba(216,175,85,0.35)",
          boxShadow: "inset 0 0 0 4px rgba(216,175,85,0.1)",
        }}
      />
      <div
        className="opening-desktop-frame opening-desktop-frame-inner pointer-events-none absolute inset-5 z-10"
        style={{ border: "1px solid rgba(216,175,85,0.18)" }}
      />

      {/* Corner ornaments */}
      {(["tl", "tr", "bl", "br"] as const).map((pos) => (
        <motion.svg
          key={pos}
          width="60" height="60"
          viewBox="0 0 60 60"
          fill="none"
          aria-hidden="true"
          className="opening-corner-ornament pointer-events-none absolute z-10 hidden"
          {...entrance(
            reducedMotion,
            { opacity: 0 },
            { opacity: 1 },
            { duration: 0.7, delay: 0.35 },
          )}
          style={{
            top: pos.startsWith("t") ? 8 : undefined,
            bottom: pos.startsWith("b") ? 8 : undefined,
            left: pos.endsWith("l") ? 8 : undefined,
            right: pos.endsWith("r") ? 8 : undefined,
            transform: `rotate(${pos === "tr" ? 90 : pos === "br" ? 180 : pos === "bl" ? 270 : 0}deg)`,
          }}
        >
          <path d="M 4 4 L 24 4" stroke="#D9AF55" strokeWidth="1.5" strokeOpacity="0.7" />
          <path d="M 4 4 L 4 24" stroke="#D9AF55" strokeWidth="1.5" strokeOpacity="0.7" />
          <path d="M 4 4 Q 14 4 14 14 Q 14 24 4 24" stroke="#D9AF55" strokeWidth="0.8" strokeOpacity="0.4" fill="none" />
          <circle cx="4" cy="4" r="2.5" fill="#D9AF55" fillOpacity="0.6" />
          <circle cx="24" cy="4" r="1.5" fill="#D9AF55" fillOpacity="0.4" />
          <circle cx="4" cy="24" r="1.5" fill="#D9AF55" fillOpacity="0.4" />
        </motion.svg>
      ))}

      {/* ── Main content ── */}
      <div className="opening-content relative z-20 flex flex-col items-center px-6 py-12 text-center lg:px-20">

        {/* Ganesha illustration */}
        <motion.div {...scaleIn(0.05)} className="mb-4">
          <Image
            src="/images/ganesha.png"
            alt="Lord Ganesha"
            width={150}
            height={150}
            unoptimized
            style={{
              display: "block",
              marginInline: "auto",
              objectFit: "contain",
              objectPosition: "center",
              width: "clamp(110px, 15vw, 145px)",
              height: "auto",
            }}
            priority
          />
        </motion.div>

        {/* Invitation message */}
        <motion.p
          {...fadeUp(0.24)}
          className="mb-1 max-w-sm text-lg leading-relaxed sm:max-w-md sm:text-base"
          style={{
            fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
            color: "#DCC18F",
            letterSpacing: "0.03em",
            fontSize: "clamp(0.95rem, 2.4vw, 1.1rem)",
          }}
        >
          We warmly invite you to be part of this special occasion with your presence and blessings.
          <br/>
          <em>Wedding Reception of</em>
        </motion.p>

        {/* Couple names */}
        <div
          className="flex flex-col items-center"
          style={{ marginTop: "0.5rem", marginBottom: "0.25rem" }}
        >
          <motion.span
            {...fadeUp(0.48)}
            style={{
              fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(4rem, 11vw, 6.5rem)",
              color: "#E8C477",
              fontStyle: "italic",
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: "0.02em",
            }}
          >
            {groomName}
          </motion.span>

          <motion.span
            {...fadeUp(0.62)}
            style={{
              fontFamily: "Times New Roman",
              fontSize: "clamp(1.6rem, 4.5vw, 2.4rem)",
              color: "#D9AF55",
              fontStyle: "italic",
              fontWeight: 300,
              lineHeight: 1,
              display: "block",
              margin: "0.1em 0",
            }}
          >
            &amp;
          </motion.span>

          <motion.span
            {...fadeUp(0.76)}
            style={{
              fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(4rem, 11vw, 6.5rem)",
              color: "#E8C477",
              fontStyle: "italic",
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: "0.02em",
            }}
          >
            {brideName}
          </motion.span>
        </div>

        {/* Wedding Reception label */}
        <motion.div
          {...fadeUp(0.92)}
          className="flex flex-col items-center mt-2"
          style={{ marginBottom: "1.25rem" }}
        >
          <motion.div
            {...entrance(
              reducedMotion,
              { opacity: 0, scaleX: 0.4 },
              { opacity: 1, scaleX: 1 },
              { duration: 0.65, delay: 0.88 },
            )}
            style={{
            width: "clamp(120px, 30vw, 200px)",
            height: 1,
            background: "linear-gradient(90deg, transparent, #D9AF55 30%, #D9AF55 70%, transparent)",
            marginBottom: "0.6rem",
            transformOrigin: "center",
          }} />
          <p
            style={{
              fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(0.82rem, 2.4vw, 1.1rem)",
              color: "#E8C477",
              letterSpacing: "0.5em",
              fontWeight: 500,
              textTransform: "uppercase",
            }}
          >
            Wedding Reception
          </p>
          <motion.div
            {...entrance(
              reducedMotion,
              { opacity: 0, scaleX: 0.4 },
              { opacity: 1, scaleX: 1 },
              { duration: 0.65, delay: 1.04 },
            )}
            style={{
            width: "clamp(120px, 30vw, 200px)",
            height: 1,
            background: "linear-gradient(90deg, transparent, #D9AF55 30%, #D9AF55 70%, transparent)",
            marginTop: "0.6rem",
            transformOrigin: "center",
          }} />
        </motion.div>

        {/* Date capsule */}
        <motion.div
          {...fadeUp(1.12)}
          className="opening-date-capsule flex justify-center"
          style={{ marginBottom: "0.5rem" }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "clamp(0.75rem, 3vw, 1.5rem)",
              padding: "0.8rem clamp(1.4rem, 4vw, 2.4rem)",
              border: "1px solid rgba(217,175,85,0.45)",
              borderRadius: "9999px",
              background: "rgba(217,175,85,0.08)",
            }}
          >
            <span style={{
              fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(0.72rem, 2vw, 0.95rem)",
              color: "#DCC18F",
              letterSpacing: "0.3em",
              fontWeight: 500,
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}>
              Saturday
            </span>

            <span style={{ width: 3, height: 3, borderRadius: "50%", background: "#D9AF55", opacity: 0.6, flexShrink: 0 }} />

            <span style={{
              fontFamily: "Technic",
              fontSize: "clamp(1.7rem, 5vw, 2.4rem)",
              color: "#D9AF55",
              fontWeight: 400,
              lineHeight: 1,
              whiteSpace: "nowrap",
            }}>
              30
            </span>

            <span style={{ width: 3, height: 3, borderRadius: "50%", background: "#D9AF55", opacity: 0.6, flexShrink: 0 }} />

            <span style={{
              fontFamily: "times new roman",
              fontSize: "clamp(0.72rem, 2vw, 0.95rem)",
              color: "#DCC18F",
              letterSpacing: "0.3em",
              fontWeight: 500,
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}>
              January 2027
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
