"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCountdown } from "@/hooks/useCountdown";
import { scrollFade, scrollReveal } from "@/lib/motion";
import { roundSvgValue } from "@/lib/svg";

// IST midnight of the reception date
const TARGET_DATE = "2027-01-30T00:00:00+05:30";

const ease = [0.25, 0.1, 0.25, 1] as const;
const gold = "#D9AF55";
const champagne = "#E8CC87";
const burgundy = "#651B2D";
const mandalaCenter = 110;

const mandalaLines = Array.from({ length: 12 }, (_, index) => {
  const angle = (index * 30 * Math.PI) / 180;
  return {
    x1: roundSvgValue(mandalaCenter),
    y1: roundSvgValue(mandalaCenter),
    x2: roundSvgValue(mandalaCenter + 100 * Math.cos(angle)),
    y2: roundSvgValue(mandalaCenter + 100 * Math.sin(angle)),
  };
});

const mandalaPetals = Array.from({ length: 8 }, (_, index) => {
  const rotation = roundSvgValue(index * 45);
  const angle = (rotation * Math.PI) / 180;
  const cx = roundSvgValue(mandalaCenter + 68 * Math.cos(angle));
  const cy = roundSvgValue(mandalaCenter + 68 * Math.sin(angle));

  return {
    cx,
    cy,
    transform: `rotate(${rotation}, ${cx}, ${cy})`,
  };
});

function BrocadeBackground({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <motion.svg
      aria-hidden="true"
      {...scrollFade(reducedMotion, { duration: 0.9 })}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    >
      <defs>
        <pattern
          id="brocade"
          x="0"
          y="0"
          width="80"
          height="80"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M40 10 C30 10 22 18 22 28 C22 38 30 44 40 50 C50 44 58 38 58 28 C58 18 50 10 40 10Z"
            fill="none"
            stroke="#C6A46A"
            strokeWidth="0.5"
            opacity="0.18"
          />
          <path
            d="M40 16 C33 16 27 22 27 29 C27 36 33 41 40 46 C47 41 53 36 53 29 C53 22 47 16 40 16Z"
            fill="none"
            stroke="#C6A46A"
            strokeWidth="0.3"
            opacity="0.12"
          />
          {[0, 90, 180, 270].map((rotation) => (
            <g key={rotation} transform={`rotate(${rotation}, 40, 40)`}>
              <circle cx="40" cy="4" r="1.5" fill="#C6A46A" opacity="0.15" />
              <path
                d="M40 4 Q44 8 40 12 Q36 8 40 4Z"
                fill="#C6A46A"
                opacity="0.1"
              />
            </g>
          ))}
          <circle cx="40" cy="40" r="2" fill="#C6A46A" opacity="0.12" />
          <circle
            cx="40"
            cy="40"
            r="5"
            fill="none"
            stroke="#C6A46A"
            strokeWidth="0.4"
            opacity="0.1"
          />
          <circle cx="0" cy="0" r="1" fill="#C6A46A" opacity="0.1" />
          <circle cx="80" cy="0" r="1" fill="#C6A46A" opacity="0.1" />
          <circle cx="0" cy="80" r="1" fill="#C6A46A" opacity="0.1" />
          <circle cx="80" cy="80" r="1" fill="#C6A46A" opacity="0.1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#brocade)" />
    </motion.svg>
  );
}

function CardMandala() {
  return (
    <svg
      aria-hidden="true"
      width="220"
      height="220"
      viewBox="0 0 220 220"
      fill="none"
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        opacity: 0.045,
        pointerEvents: "none",
      }}
    >
      {[20, 36, 52, 68, 84, 100].map((radius) => (
        <circle
          key={radius}
          cx={roundSvgValue(mandalaCenter)}
          cy={roundSvgValue(mandalaCenter)}
          r={roundSvgValue(radius)}
          stroke={burgundy}
          strokeWidth="0.8"
        />
      ))}
      {mandalaLines.map((line, index) => (
        <line
          key={index}
          x1={line.x1}
          y1={line.y1}
          x2={line.x2}
          y2={line.y2}
          stroke={burgundy}
          strokeWidth="0.5"
        />
      ))}
      {mandalaPetals.map(({ cx, cy, transform }, index) => (
        <ellipse
          key={index}
          cx={cx}
          cy={cy}
          rx={roundSvgValue(8)}
          ry={roundSvgValue(14)}
          transform={transform}
          stroke={burgundy}
          strokeWidth="0.6"
        />
      ))}
    </svg>
  );
}

function AnimatedNumber({
  value,
  reducedMotion,
}: {
  value: number;
  reducedMotion: boolean;
}) {
  const display = String(value).padStart(2, "0");

  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={display}
        initial={reducedMotion ? false : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reducedMotion ? undefined : { opacity: 0, y: 8 }}
        transition={reducedMotion ? { duration: 0 } : { duration: 0.25, ease }}
        style={{ display: "inline-block", fontVariantNumeric: "tabular-nums" }}
      >
        {display}
      </motion.span>
    </AnimatePresence>
  );
}

function CardCorner({ rotate }: { rotate: number }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      style={{ transform: `rotate(${roundSvgValue(rotate)}deg)` }}
    >
      <path d="M3 3 L14 3" stroke={gold} strokeWidth="1.1" opacity="0.8" />
      <path d="M3 3 L3 14" stroke={gold} strokeWidth="1.1" opacity="0.8" />
      <path
        d="M3 3 Q10 3 10 10"
        stroke={gold}
        strokeWidth="0.6"
        opacity="0.5"
        fill="none"
      />
      <circle cx="3" cy="3" r="1.8" fill={gold} opacity="0.8" />
    </svg>
  );
}

export default function CountdownSection() {
  const reducedMotion = useReducedMotion() ?? false;
  const { days, hours, minutes, seconds } = useCountdown(TARGET_DATE);

  const timerValues = [
    { value: hours, label: "HOURS" },
    { value: minutes, label: "MINUTES" },
    { value: seconds, label: "SECONDS" },
  ];

  return (
    <section
      id="countdown"
      style={{
        position: "relative",
        isolation: "isolate",
        width: "100%",
        overflow: "hidden",
        backgroundImage: "url('/images/backgrounds/Burgundy.png')",
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
        padding: "clamp(3.5rem, 8vw, 5.5rem) 1rem",
      }}
    >
      <BrocadeBackground reducedMotion={reducedMotion} />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "min(100%, 48rem)",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <motion.div {...scrollReveal(reducedMotion, { duration: 0.8, distance: 14 })}>
          <motion.h2
            {...scrollReveal(reducedMotion, { duration: 0.75, distance: 10 })}
            style={{
              fontFamily:
                "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(2rem, 5.5vw, 3.25rem)",
              fontWeight: 600,
              color: champagne,
              letterSpacing: "0.025em",
              lineHeight: 1.1,
              margin: "0 0 0.4rem",
            }}
          >
            Counting Down To
          </motion.h2>
          <motion.p
            {...scrollFade(reducedMotion, { delay: 0.12, duration: 0.8 })}
            style={{
              fontFamily:
                "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(1.1rem, 3vw, 1.45rem)",
              fontStyle: "italic",
              color: "rgba(232, 204, 135, 0.88)",
              margin: "0 0 clamp(1.75rem, 5vw, 2.5rem)",
            }}
          >
            the most special day of our lives
          </motion.p>
        </motion.div>

        <motion.div
          {...scrollReveal(reducedMotion, {
            delay: 0.08,
            duration: 0.9,
            distance: 16,
            scale: 0.985,
          })}
        >
        <motion.article
          className="countdown-card"
          aria-label="Wedding countdown"
          style={{
            width: "min(100%, 34rem)",
            margin: "0 auto",
            padding: 6,
            border: `1px solid ${gold}`,
            borderRadius: 20,
            background: `linear-gradient(135deg, #E9C974, ${gold} 50%, #F0D88F)`,
            boxShadow:
              "0 22px 60px rgba(20, 4, 9, 0.38), 0 0 26px rgba(217, 175, 85, 0.18)",
            textAlign: "center",
          }}
        >
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              border: `3px double ${gold}`,
              borderRadius: 14,
              background: "#FFF3DF",
            }}
          >
            <CardMandala />

            {([
              { top: 5, left: 5, rotate: 0 },
              { top: 5, right: 5, rotate: 90 },
              { bottom: 5, right: 5, rotate: 180 },
              { bottom: 5, left: 5, rotate: 270 },
            ] as {
              top?: number;
              bottom?: number;
              left?: number;
              right?: number;
              rotate: number;
            }[]).map(({ rotate, ...position }, index) => (
              <div
                key={index}
                style={{
                  position: "absolute",
                  zIndex: 3,
                  pointerEvents: "none",
                  ...position,
                }}
              >
                <CardCorner rotate={rotate} />
              </div>
            ))}

            <motion.header
              {...scrollFade(reducedMotion, { delay: 0.12, duration: 0.7 })}
              style={{
                position: "relative",
                zIndex: 2,
                padding: "1rem 1rem 0.9rem",
                borderTop: `1px solid rgba(217, 175, 85, 0.75)`,
                borderBottom: `2px solid ${gold}`,
                background: burgundy,
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontFamily:
                    "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                  fontSize: "clamp(1.1rem, 3vw, 1.35rem)",
                  fontWeight: 600,
                  letterSpacing: "0.22em",
                  color: champagne,
                }}
              >
                JANUARY 2027
              </p>
            </motion.header>

            <motion.div
              {...scrollReveal(reducedMotion, {
                delay: 0.12,
                duration: 0.8,
                distance: 8,
                scale: 0.98,
              })}
              style={{
                position: "relative",
                zIndex: 2,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "clamp(0.8rem, 3vw, 1.15rem)",
                padding: "clamp(1.35rem, 5vw, 2rem) clamp(1rem, 5vw, 2rem)",
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontFamily:
                    "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  letterSpacing: "0.24em",
                  color: burgundy,
                }}
              >
                SATURDAY
              </p>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "clamp(0.15rem, 1vw, 0.35rem)",
                  marginTop: "clamp(-0.9rem, -0.5vw, -0.2rem)",
                }}
              >
                <div
                  aria-live="off"
                  style={{
                    fontFamily:
                      "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    fontSize: "clamp(5rem, 20vw, 7.5rem)",
                    fontWeight: 600,
                    color: burgundy,
                    lineHeight: 0.92,
                    letterSpacing: "-0.025em",
                  }}
                >
                  <AnimatedNumber value={days} reducedMotion={reducedMotion} />
                </div>

                <p
                  style={{
                    marginTop: "1.2rem",
                    fontFamily:
                      "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    fontSize: "clamp(1rem, 3vw, 1.25rem)",
                    fontStyle: "italic",
                    color: burgundy,
                    letterSpacing: "0.06em",
                  }}
                >
                  days to go
                </p>
              </div>

              <motion.div
                {...scrollFade(reducedMotion, { delay: 0.16, duration: 0.75 })}
                role="timer"
                aria-label={`${hours} hours, ${minutes} minutes, and ${seconds} seconds`}
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                  margin: "clamp(0.2rem, 0.5vw, 0.3rem) auto 0",
                  maxWidth: "25rem",
                  borderTop: `1px solid rgba(217, 175, 85, 0.6)`,
                  borderBottom: `1px solid rgba(217, 175, 85, 0.6)`,
                  padding: "1rem 0",
                }}
              >
                {timerValues.map((item, index) => (
                  <div
                    key={item.label}
                    style={{
                      minWidth: 0,
                      padding: "0 clamp(0.25rem, 2vw, 0.75rem)",
                      borderLeft:
                        index === 0
                          ? undefined
                          : `1px solid rgba(217, 175, 85, 0.55)`,
                    }}
                  >
                    <div
                      style={{
                        fontFamily:
                          "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                        fontSize: "clamp(2rem, 8vw, 2.8rem)",
                        fontWeight: 600,
                        color: burgundy,
                        lineHeight: 1,
                      }}
                    >
                      <span className="countdown-number-slot">
                        <AnimatedNumber
                          value={item.value}
                          reducedMotion={reducedMotion}
                        />
                      </span>
                    </div>
                    <p
                      style={{
                        margin: "0.35rem 0 0",
                        fontFamily:
                          "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                        fontSize: "clamp(0.58rem, 2.4vw, 0.72rem)",
                        fontWeight: 600,
                        letterSpacing: "clamp(0.08em, 0.5vw, 0.15em)",
                        color: "#9E7934",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.label}
                    </p>
                  </div>
                ))}
              </motion.div>

              <motion.p
                {...scrollFade(reducedMotion, { delay: 0.22, duration: 0.75 })}
                style={{
                  margin: 0,
                  fontFamily:
                    "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                  fontSize: "clamp(1rem, 3vw, 1.2rem)",
                  fontStyle: "italic",
                  color: burgundy,
                  letterSpacing: "0.025em",
                }}
              >
                Celebrating the beginning of forever
              </motion.p>
            </motion.div>
          </div>
        </motion.article>
        </motion.div>
      </div>
    </section>
  );
}
