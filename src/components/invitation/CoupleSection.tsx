"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import SectionWrapper from "@/components/layout/SectionWrapper";
import type { InvitationData } from "@/types/invitation";
import { scrollFade, scrollReveal } from "@/lib/motion";
import { roundSvgValue } from "@/lib/svg";

interface CoupleSectionProps {
  data: Pick<InvitationData, "groom" | "bride">;
}

function LotusMedallion() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <circle cx="22" cy="22" r="21" stroke="#C6A46A" strokeWidth="1" />
      <circle cx="22" cy="22" r="17" stroke="#C6A46A" strokeWidth="0.5" strokeOpacity="0.5" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const cx = roundSvgValue(22 + 10 * Math.cos(rad));
        const cy = roundSvgValue(22 + 10 * Math.sin(rad));
        return (
          <ellipse
            key={angle}
            cx={cx} cy={cy}
            rx="3.5" ry="6"
            transform={`rotate(${roundSvgValue(angle)}, ${cx}, ${cy})`}
            fill="#C6A46A" fillOpacity="0.55"
          />
        );
      })}
      <circle cx="22" cy="22" r="4" fill="#642D3D" />
      <circle cx="22" cy="22" r="2" fill="#C6A46A" fillOpacity="0.8" />
    </svg>
  );
}

// Corner ornament SVG for the photo frame
function CornerOrnament({ rotate }: { rotate: number }) {
  return (
    <svg
      width="36" height="36"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <path d="M4 4 L18 4" stroke="#C6A46A" strokeWidth="1.5" strokeOpacity="0.85" />
      <path d="M4 4 L4 18" stroke="#C6A46A" strokeWidth="1.5" strokeOpacity="0.85" />
      <path d="M4 4 Q14 4 14 14" stroke="#C6A46A" strokeWidth="0.8" strokeOpacity="0.5" fill="none" />
      <path d="M4 4 Q9 4 9 9" stroke="#C6A46A" strokeWidth="0.6" strokeOpacity="0.35" fill="none" />
      <circle cx="4" cy="4" r="2.5" fill="#C6A46A" fillOpacity="0.7" />
      <circle cx="18" cy="4" r="1.2" fill="#C6A46A" fillOpacity="0.4" />
      <circle cx="4" cy="18" r="1.2" fill="#C6A46A" fillOpacity="0.4" />
    </svg>
  );
}

function PersonCard({
  person,
  role,
  delay,
  reducedMotion,
}: {
  person: { name: string; parents: { father: string; mother: string } };
  role: "Groom" | "Bride";
  delay: number;
  reducedMotion: boolean;
}) {
  const firstName = person.name.split(" ")[0];
  const label = role === "Groom" ? "THE GROOM" : "THE BRIDE";
  const relation = role === "Groom" ? "Beloved son of" : "Beloved daughter of";
  const parentNames =
    role === "Groom"
      ? ["Smt. Sheetal", "& Shri. Ganesh Pawar"]
      : ["Smt. Chaitali", "& Shri. Pradeep Ahire"];

  return (
    <motion.div
      {...scrollReveal(reducedMotion, { delay, duration: 0.8, distance: 20 })}
      className="flex flex-col items-center flex-1 min-w-0"
      style={{ maxWidth: 300 }}
    >
      <motion.div
        className="couple-person-card w-full flex flex-col items-center text-center"
        style={{
          background: "linear-gradient(160deg, #FBF4EA 0%, #F5EAD8 100%)",
          border: "1px solid rgba(198,164,106,0.55)",
          borderRadius: 16,
          boxShadow: "0 4px 32px rgba(100,45,61,0.07), 0 1px 0 rgba(255,255,255,0.6) inset",
          padding: "2rem 1.75rem 1.75rem",
          position: "relative",
          cursor: "default",
        }}
      >
        {/* Inner border */}
        <div
          style={{
            position: "absolute",
            inset: 6,
            border: "1px solid rgba(198,164,106,0.22)",
            borderRadius: 11,
            pointerEvents: "none",
          }}
        />

        <div style={{ marginBottom: "1rem" }}>
          <LotusMedallion />
        </div>

        {/* Role label */}
        <p
          style={{
            fontFamily: "var(--font-poppins), 'Poppins', sans-serif",
            fontSize: "0.6rem",
            letterSpacing: "0.35em",
            color: "#C6A46A",
            fontWeight: 500,
            marginBottom: "0.5rem",
          }}
        >
          {label}
        </p>

        {/* First name */}
        <h3
          style={{
            fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(2.2rem, 6vw, 3rem)",
            fontStyle: "italic",
            fontWeight: 600,
            color: "#642D3D",
            lineHeight: 1,
            marginBottom: "1.25rem",
          }}
        >
          {firstName}
        </h3>

        {/* Divider */}
        <div style={{
          width: 80,
          height: 1,
          background: "linear-gradient(90deg, transparent, #C6A46A, transparent)",
          marginBottom: "1.25rem",
        }} />

        {/* Family */}
        <p
          style={{
            fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(1rem, 2.4vw, 1.15rem)",
            color: "#8A5A50",
            fontStyle: "italic",
            fontWeight: 500,
            marginBottom: "0.65rem",
            lineHeight: 1.4,
          }}
        >
          {relation}
        </p>
        <p
          style={{
            fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(1rem, 2.8vw, 1.15rem)",
            color: "#642D3D",
            lineHeight: 1.4,
          }}
        >
          <span style={{ display: "block" }}>{parentNames[0]}</span>
          <span style={{ display: "block" }}>{parentNames[1]}</span>
        </p>
      </motion.div>
    </motion.div>
  );
}

export default function CoupleSection({ data }: CoupleSectionProps) {
  const reducedMotion = useReducedMotion() ?? false;

  const fadeUp = (delay: number) =>
    scrollReveal(reducedMotion, { delay, duration: 0.8, distance: 18 });

  const fadeIn = (delay: number) =>
    scrollFade(reducedMotion, { delay, duration: 0.8 });

  return (
    <SectionWrapper
      id="couple"
      className="couple-section text-center"
      style={{
        backgroundImage: "url('/images/backgrounds/Gold.png')",
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Section heading */}
      <motion.div {...fadeUp(0)} className="flex flex-col items-center mb-2 mt-3">
        <h2
          style={{
            fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(2rem, 5vw, 3rem)",
            fontWeight: 600,
            color: "#642D3D",
            letterSpacing: "0.02em",
            lineHeight: 1.1,
            marginBottom: "0.5rem",
          }}
        >
          Meet the Bride &amp; Groom
        </h2>
  
      </motion.div>

      {/* Welcome message */}
      <motion.p
        {...fadeIn(0.2)}
        style={{
          fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
          fontSize: "clamp(0.95rem, 2.2vw, 1.1rem)",
          color: "#7B414B",
          lineHeight: 1.85,
          maxWidth: 700,
          margin: "0 auto 2.5rem",
        }}
      >
        A beautiful journey, a promise of forever, and a celebration of love. 
        
      </motion.p>

      {/* Couple photograph with premium frame */}
      <motion.div
        {...scrollReveal(reducedMotion, {
          delay: 0.08,
          duration: 0.9,
          distance: 12,
          scale: 0.98,
        })}
        className="flex justify-center mb-10"
      >
        {/* Outer glow wrapper */}
        <div
          style={{
            position: "relative",
            borderRadius: 16,
            padding: 3,
            background: "linear-gradient(135deg, rgba(198,164,106,0.9) 0%, rgba(232,210,181,0.6) 40%, rgba(198,164,106,0.9) 100%)",
            boxShadow: "0 0 40px rgba(198,164,106,0.25), 0 12px 56px rgba(100,45,61,0.14), 0 2px 8px rgba(100,45,61,0.06)",
          }}
        >
          {/* Inner champagne glow ring */}
          <div
            style={{
              position: "absolute",
              inset: -6,
              borderRadius: 20,
              background: "radial-gradient(ellipse at center, rgba(232,210,181,0.35) 0%, transparent 70%)",
              pointerEvents: "none",
              zIndex: 0,
            }}
          />

          {/* Frame container */}
          <div
            style={{
              position: "relative",
              width: "clamp(240px, 52vw, 360px)",
              aspectRatio: "3/4",
              borderRadius: 13,
              overflow: "hidden",
              background: "#F0E6D3",
            }}
          >
            {/* Inner border line */}
            <div
              style={{
                position: "absolute",
                inset: 8,
                border: "1px solid rgba(198,164,106,0.4)",
                borderRadius: 7,
                zIndex: 3,
                pointerEvents: "none",
              }}
            />

            {/* Corner ornaments */}
            {([
              { top: 4, left: 4, rotate: 0 },
              { top: 4, right: 4, rotate: 90 },
              { bottom: 4, right: 4, rotate: 180 },
              { bottom: 4, left: 4, rotate: 270 },
            ] as { top?: number; bottom?: number; left?: number; right?: number; rotate: number }[]).map((pos, i) => {
              const { rotate, ...posStyle } = pos;
              return (
                <div
                  key={i}
                  style={{ position: "absolute", zIndex: 4, ...posStyle }}
                >
                  <CornerOrnament rotate={rotate} />
                </div>
              );
            })}

            {/* Actual couple photograph with hover zoom */}
            <motion.div
              className="couple-photo"
              style={{ width: "100%", height: "100%", position: "relative" }}
            >
              <Image
                src="/images/couple/couple.jpeg"
                alt="Milind and Anuja"
                fill
                unoptimized
                style={{ objectFit: "cover", objectPosition: "center top" }}
                priority
              />
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Introduction cards */}
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:justify-center sm:gap-8">
        <PersonCard
          person={data.groom}
          role="Groom"
          delay={0.05}
          reducedMotion={reducedMotion}
        />

        {/* Gold ampersand separator */}
        <motion.div
          {...fadeIn(0.08)}
          className="flex items-center justify-center sm:pt-24"
          style={{ flexShrink: 0 }}
        >
          <span
            style={{
              fontFamily: "Time New Roman, Times, serif",
              fontSize: "clamp(2rem, 5vw, 2.8rem)",
              fontStyle: "italic",
              fontWeight: 300,
              color: "#C6A46A",
              lineHeight: 1,
            }}
          >
            &amp;
          </span>
        </motion.div>

        <PersonCard
          person={data.bride}
          role="Bride"
          delay={0.16}
          reducedMotion={reducedMotion}
        />
      </div>

    </SectionWrapper>
  );
}
