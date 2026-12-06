"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { roundSvgValue } from "@/lib/svg";

interface FloralToranProps {
  className?: string;
}

// Single marigold flower SVG group
function Marigold({ x, y, r = 14, color = "#C8762A", innerColor = "#E8A030" }: { x: number; y: number; r?: number; color?: string; innerColor?: string }) {
  const petals = Array.from({ length: 10 });
  return (
    <g>
      {petals.map((_, i) => {
        const angle = roundSvgValue((i * 360) / 10);
        const rad = (angle * Math.PI) / 180;
        const px = roundSvgValue(x + (r * 0.65) * Math.cos(rad));
        const py = roundSvgValue(y + (r * 0.65) * Math.sin(rad));
        return (
          <ellipse
            key={i}
            cx={px} cy={py}
            rx={roundSvgValue(r * 0.38)} ry={roundSvgValue(r * 0.22)}
            transform={`rotate(${angle}, ${px}, ${py})`}
            fill={color} fillOpacity="0.88"
          />
        );
      })}
      <circle cx={roundSvgValue(x)} cy={roundSvgValue(y)} r={roundSvgValue(r * 0.32)} fill={innerColor} fillOpacity="0.95" />
      <circle cx={roundSvgValue(x)} cy={roundSvgValue(y)} r={roundSvgValue(r * 0.16)} fill="#F5C842" fillOpacity="0.9" />
    </g>
  );
}

// Small leaf
function Leaf({ x, y, angle = 0, color = "#5A7A3A" }: { x: number; y: number; angle?: number; color?: string }) {
  const centerX = roundSvgValue(x);
  const centerY = roundSvgValue(y);
  const rotation = roundSvgValue(angle);
  return (
    <ellipse
      cx={centerX} cy={centerY}
      rx="8" ry="4"
      transform={`rotate(${rotation}, ${centerX}, ${centerY})`}
      fill={color} fillOpacity="0.75"
    />
  );
}

// Hanging bell
function Bell({ x, y, color = "#B88A35" }: { x: number; y: number; color?: string }) {
  const bellX = roundSvgValue(x);
  const bellY = roundSvgValue(y);
  return (
    <g>
      {/* String */}
      <line x1={bellX} y1={bellY} x2={bellX} y2={roundSvgValue(bellY + 10)} stroke={color} strokeWidth="0.8" strokeOpacity="0.6" />
      {/* Bell body */}
      <path
        d={`M ${roundSvgValue(bellX - 5)} ${roundSvgValue(bellY + 10)} Q ${roundSvgValue(bellX - 6)} ${roundSvgValue(bellY + 20)} ${bellX} ${roundSvgValue(bellY + 22)} Q ${roundSvgValue(bellX + 6)} ${roundSvgValue(bellY + 20)} ${roundSvgValue(bellX + 5)} ${roundSvgValue(bellY + 10)} Z`}
        fill={color} fillOpacity="0.7"
      />
      {/* Bell rim */}
      <ellipse cx={bellX} cy={roundSvgValue(bellY + 22)} rx="5" ry="2" fill={color} fillOpacity="0.5" />
      {/* Bell clapper */}
      <circle cx={bellX} cy={roundSvgValue(bellY + 24)} r="1.5" fill={color} fillOpacity="0.8" />
    </g>
  );
}

export default function FloralToran({ className = "" }: FloralToranProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const animProps = mounted ? {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] as const },
  } : {};

  // Garland rope path
  const ropeY = 28;
  const width = 1200;

  // Marigold positions along the toran
  const marigolds = [
    { x: 60, y: 22, r: 16 },
    { x: 120, y: 32, r: 14 },
    { x: 180, y: 22, r: 15 },
    { x: 240, y: 34, r: 13 },
    { x: 300, y: 22, r: 16 },
    { x: 360, y: 32, r: 14 },
    { x: 420, y: 22, r: 15 },
    { x: 480, y: 34, r: 13 },
    { x: 540, y: 22, r: 16 },
    { x: 600, y: 30, r: 18 }, // center - larger
    { x: 660, y: 22, r: 16 },
    { x: 720, y: 34, r: 13 },
    { x: 780, y: 22, r: 15 },
    { x: 840, y: 32, r: 14 },
    { x: 900, y: 22, r: 16 },
    { x: 960, y: 34, r: 13 },
    { x: 1020, y: 22, r: 15 },
    { x: 1080, y: 32, r: 14 },
    { x: 1140, y: 22, r: 16 },
  ];

  // Bell positions (hanging down)
  const bells = [90, 210, 330, 450, 570, 600, 630, 750, 870, 990, 1110];

  // Leaf positions
  const leaves = [
    { x: 80, y: 18, angle: -30 }, { x: 100, y: 24, angle: 20 },
    { x: 150, y: 20, angle: -20 }, { x: 200, y: 18, angle: 30 },
    { x: 260, y: 22, angle: -25 }, { x: 320, y: 18, angle: 15 },
    { x: 380, y: 22, angle: -30 }, { x: 440, y: 18, angle: 25 },
    { x: 500, y: 22, angle: -20 }, { x: 560, y: 18, angle: 30 },
    { x: 640, y: 18, angle: -30 }, { x: 700, y: 22, angle: 20 },
    { x: 760, y: 18, angle: -25 }, { x: 820, y: 22, angle: 30 },
    { x: 880, y: 18, angle: -20 }, { x: 940, y: 22, angle: 25 },
    { x: 1000, y: 18, angle: -30 }, { x: 1060, y: 22, angle: 20 },
    { x: 1100, y: 18, angle: -25 }, { x: 1160, y: 22, angle: 30 },
  ];

  return (
    <motion.div
      className={`w-full overflow-hidden ${className}`}
      {...animProps}
      aria-hidden="true"
    >
      <svg
        viewBox={`0 0 ${width} 80`}
        preserveAspectRatio="xMidYMin slice"
        className="w-full"
        style={{ height: "clamp(48px, 8vw, 80px)" }}
      >
        {/* Decorative top border line */}
        <line x1="0" y1="4" x2={width} y2="4" stroke="#B88A35" strokeWidth="1.5" strokeOpacity="0.5" />
        <line x1="0" y1="8" x2={width} y2="8" stroke="#B88A35" strokeWidth="0.6" strokeOpacity="0.3" />

        {/* Garland rope - wavy line */}
        <path
          d={`M 0 ${ropeY} ${marigolds.map((m) => `Q ${m.x - 30} ${m.y - 8} ${m.x} ${m.y} Q ${m.x + 30} ${m.y - 8}`).join(" ")} L ${width} ${ropeY}`}
          stroke="#8B6914" strokeWidth="1.2" fill="none" strokeOpacity="0.5"
        />

        {/* Leaves */}
        {leaves.map((l, i) => (
          <Leaf key={i} x={l.x} y={l.y} angle={l.angle} />
        ))}

        {/* Marigolds */}
        {marigolds.map((m, i) => (
          <Marigold
            key={i}
            x={m.x} y={m.y} r={m.r}
            color={i === 9 ? "#B85A10" : "#C8762A"}
            innerColor={i === 9 ? "#E8901A" : "#E8A030"}
          />
        ))}

        {/* Hanging bells */}
        {bells.map((bx, i) => (
          <Bell key={i} x={bx} y={36} color="#B88A35" />
        ))}

        {/* Bottom decorative line */}
        <line x1="0" y1="76" x2={width} y2="76" stroke="#B88A35" strokeWidth="0.8" strokeOpacity="0.3" />
      </svg>
    </motion.div>
  );
}
