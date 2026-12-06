"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MapPin } from "lucide-react";
import type { InvitationData } from "@/types/invitation";
import { scrollFade, scrollReveal } from "@/lib/motion";
import { roundSvgValue } from "@/lib/svg";

interface VenueSectionProps {
  data: Pick<InvitationData, "reception">;
}

const burgundy = "#651B2D";
const champagne = "#E8CC87";
const warmIvory = "#FFF3DF";

// Subtle floral/paisley SVG pattern — different from the brocade in CountdownSection
function FloralPattern({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <motion.svg
      aria-hidden="true"
      {...scrollFade(reducedMotion, { duration: 0.9 })}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
    >
      <defs>
        <pattern id="venue-floral" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
          {/* Lotus petals radiating from centre */}
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x2 = roundSvgValue(30 + 18 * Math.cos(rad));
            const y2 = roundSvgValue(30 + 18 * Math.sin(rad));
            const cx = roundSvgValue((30 + x2) / 2);
            const cy = roundSvgValue((30 + y2) / 2);
            return (
              <ellipse
                key={deg}
                cx={cx} cy={cy}
                rx={roundSvgValue(4)} ry={roundSvgValue(9)}
                transform={`rotate(${roundSvgValue(deg)}, ${cx}, ${cy})`}
                fill="none" stroke="#C6A46A" strokeWidth="0.4" opacity="0.14"
              />
            );
          })}
          <circle cx="30" cy="30" r="3.5" fill="none" stroke="#C6A46A" strokeWidth="0.5" opacity="0.16" />
          <circle cx="30" cy="30" r="1.2" fill="#C6A46A" opacity="0.12" />
          {/* Corner micro-dots */}
          <circle cx="0"  cy="0"  r="0.8" fill="#C6A46A" opacity="0.1" />
          <circle cx="60" cy="0"  r="0.8" fill="#C6A46A" opacity="0.1" />
          <circle cx="0"  cy="60" r="0.8" fill="#C6A46A" opacity="0.1" />
          <circle cx="60" cy="60" r="0.8" fill="#C6A46A" opacity="0.1" />
          {/* Diamond accent */}
          <path d="M30 4 L32 8 L30 12 L28 8 Z" fill="none" stroke="#C6A46A" strokeWidth="0.35" opacity="0.1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#venue-floral)" />
    </motion.svg>
  );
}

// Corner ornament for the card
function CardCorner({ rotate }: { rotate: number }) {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true"
      style={{ transform: `rotate(${rotate}deg)` }}>
      <path d="M3 3 L16 3" stroke="#C6A46A" strokeWidth="1.2" opacity="0.75" />
      <path d="M3 3 L3 16" stroke="#C6A46A" strokeWidth="1.2" opacity="0.75" />
      <path d="M3 3 Q12 3 12 12" stroke="#C6A46A" strokeWidth="0.6" opacity="0.45" fill="none" />
      <circle cx="3" cy="3" r="2.2" fill="#C6A46A" opacity="0.65" />
      <circle cx="16" cy="3" r="1" fill="#C6A46A" opacity="0.35" />
      <circle cx="3" cy="16" r="1" fill="#C6A46A" opacity="0.35" />
    </svg>
  );
}

export default function VenueSection({ data }: VenueSectionProps) {
  const reducedMotion = useReducedMotion() ?? false;

  const { reception } = data;

  const fadeUp = (delay: number) =>
    scrollReveal(reducedMotion, { delay, duration: 0.8, distance: 18 });

  const fadeIn = (delay: number) =>
    scrollFade(reducedMotion, { delay, duration: 0.8 });

  return (
    <section
      id="venue"
      className="venue-section"
      style={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
        backgroundImage: "url('/images/backgrounds/Gold.png')",
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
        padding: "5rem 1rem 5.5rem",
      }}
    >
      <FloralPattern reducedMotion={reducedMotion} />

      {/* Radial centre glow */}
      <div aria-hidden="true" style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(198,164,106,0.07) 0%, transparent 70%)",
      }} />

      <div className="venue-content" style={{ position: "relative", zIndex: 2, maxWidth: 640, margin: "0 auto", textAlign: "center" }}>

        {/* Heading */}
        <div className="venue-heading">
          <motion.h2 {...fadeUp(0.05)} style={{
            fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(2rem, 5vw, 3rem)",
            fontWeight: 600,
            color: burgundy,
            letterSpacing: "0.01em",
            lineHeight: 1.1,
            marginBottom: "0.4rem",
          }}>
            The Venue
          </motion.h2>
          <motion.p {...fadeIn(0.14)} style={{
            fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
            fontStyle: "italic",
            color: burgundy,
            marginBottom: "2.5rem",
          }}>
            where we celebrate together
          </motion.p>
        </div>

        {/* Venue card */}
        <motion.div
          className="venue-card-wrap"
          {...scrollReveal(reducedMotion, {
            delay: 0.08,
            duration: 0.9,
            distance: 18,
            scale: 0.985,
          })}
        >
          <motion.div
            className="venue-card"
            style={{
              position: "relative",
              background: burgundy,
              border: "1.5px solid rgba(198,164,106,0.55)",
              borderRadius: 18,
              boxShadow: "0 12px 48px rgba(0,0,0,0.4), 0 2px 8px rgba(0,0,0,0.25)",
              padding: "2.5rem 2rem 2rem",
              backdropFilter: "blur(4px)",
              overflow: "hidden",
            }}
          >
            {/* Inner border */}
            <div style={{
              position: "absolute", inset: 8,
              border: "1px solid rgba(198,164,106,0.2)",
              borderRadius: 12,
              pointerEvents: "none",
            }} />

            {/* Corner ornaments */}
            {([
              { top: 5, left: 5, rotate: 0 },
              { top: 5, right: 5, rotate: 90 },
              { bottom: 5, right: 5, rotate: 180 },
              { bottom: 5, left: 5, rotate: 270 },
            ] as { top?: number; bottom?: number; left?: number; right?: number; rotate: number }[]).map((pos, i) => {
              const { rotate, ...posStyle } = pos;
              return (
                <div key={i} style={{ position: "absolute", zIndex: 2, ...posStyle }}>
                  <CardCorner rotate={rotate} />
                </div>
              );
            })}

            {/* Location pin icon */}
            <motion.div
              className="venue-icon"
              {...scrollReveal(reducedMotion, {
                delay: 0.12,
                duration: 0.7,
                distance: 8,
                scale: 0.96,
              })}
              style={{ marginBottom: "1rem", position: "relative", zIndex: 2 }}
            >
              <div className="venue-icon-circle" style={{
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                width: 52, height: 52, borderRadius: "50%",
                background: "rgba(198,164,106,0.12)",
                border: "1px solid rgba(198,164,106,0.4)",
              }}>
                <MapPin size={24} color="#C6A46A" aria-hidden="true" />
              </div>
            </motion.div>

            {/* Venue name */}
            <motion.h3
              className="venue-name"
              {...fadeUp(0.2)}
              style={{
                fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(1.6rem, 4.5vw, 2.2rem)",
                fontWeight: 600,
                color: champagne,
                letterSpacing: "0.02em",
                lineHeight: 1.15,
                marginBottom: "0.75rem",
                position: "relative", zIndex: 2,
              }}
            >
              {reception.venue}
            </motion.h3>

            {/* Address */}
            <motion.address
              className="venue-address"
              {...fadeUp(0.25)}
              style={{
                fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(0.85rem, 2.2vw, 1rem)",
                fontStyle: "normal",
                color: warmIvory,
                lineHeight: 1.7,
                marginBottom: "1.75rem",
                position: "relative", zIndex: 2,
              }}
            >
              {reception.address}
            </motion.address>

            {/* Gold divider */}
            <motion.div
              className="venue-divider"
              initial={reducedMotion ? false : { opacity: 0, scaleX: 0.4 }}
              animate={reducedMotion ? { opacity: 1, scaleX: 1 } : undefined}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reducedMotion ? 0 : 0.7,
                delay: reducedMotion ? 0 : 0.2,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              style={{
              width: 80, height: 1,
              background: "linear-gradient(90deg, transparent, rgba(198,164,106,0.6), transparent)",
              margin: "0 auto 1.75rem",
            }} />

            {/* Date + Reception info boxes */}
            <div className="venue-info-grid" style={{
              display: "flex",
              flexDirection: "row",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
              marginBottom: "2rem",
              position: "relative", zIndex: 2,
              fontSize: "clamp(0.7rem, 1.8vw, 0.85rem)",
            }}>
              {([
                { label: "DATE", value: `${reception.day}, 30 January 2027`, delay: 0.3 },
                { label: "TIME", value: reception.time, delay: 0.38 },
              ] as { label: string; value: string; delay: number }[]).map((item) => (
                <motion.div
                  className="venue-info-card"
                  key={item.label}
                  {...fadeUp(item.delay)}
                  style={{
                    flex: "1 1 140px",
                    maxWidth: 220,
                    background: "rgba(198,164,106,0.08)",
                    border: "1px solid rgba(198,164,106,0.3)",
                    borderRadius: 10,
                    padding: "1rem 1.25rem",
                    textAlign: "center",
                  }}
                >
                  <p style={{
                    fontFamily: "var(--font-poppins), 'Poppins', sans-serif",
                    fontSize: "0.80rem",
                    letterSpacing: "0.3em",
                    color: champagne,
                    fontWeight: 500,
                    marginBottom: "0.4rem",
                  }}>
                    {item.label}
                  </p>
                  <p style={{
                    fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    fontSize: "clamp(0.9rem, 2.5vw, 1.05rem)",
                    fontWeight: 600,
                    color: warmIvory,
                    lineHeight: 1.4,
                  }}>
                    {item.value}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* View on Map button */}
            <motion.div className="venue-map-wrap" {...fadeUp(0.45)} style={{ position: "relative", zIndex: 2 }}>
              <a
                className="venue-map-button interactive-hover"
                href={reception.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open venue location in Google Maps"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.75rem 2.25rem",
                  background: "linear-gradient(135deg, #B88A35 0%, #C6A46A 100%)",
                  color: "#3D1020",
                  borderRadius: 9999,
                  fontFamily: "var(--font-poppins), 'Poppins', sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  letterSpacing: "0.25em",
                  textDecoration: "none",
                  boxShadow: "0 4px 16px rgba(198,164,106,0.25)",
                  cursor: "pointer",
                }}
              >
                <MapPin size={14} aria-hidden="true" />
                VIEW ON MAP
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

    </section>
  );
}
