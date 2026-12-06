"use client";

import { motion } from "framer-motion";

interface GaneshaEmblemProps {
  size?: number;
  color?: string;
  className?: string;
}

export default function GaneshaEmblem({
  size = 150,
  color = "#B88A35",
  className = "",
}: GaneshaEmblemProps) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      fill="none"
      aria-label="Lord Ganesha emblem"
      className={className}
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.4, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
    >
      {/* ── CROWN ─────────────────────────────────────────────────────────
          Reference: parasol/umbrella shape — round knob on top, dome body,
          scalloped petal base, wide flat brim                              */}

      {/* Knob finial */}
      <circle cx="120" cy="8" r="5.5" stroke={color} strokeWidth="2.5" fill="none" />
      <circle cx="120" cy="8" r="2"   fill={color} />

      {/* Stem connecting knob to dome */}
      <line x1="120" y1="13" x2="120" y2="18" stroke={color} strokeWidth="2.5" />

      {/* Dome of crown */}
      <path
        d="M96 38 Q96 18 120 18 Q144 18 144 38"
        stroke={color} strokeWidth="2.8" fill={color} fillOpacity="0.12"
      />

      {/* Scalloped petal band at dome base */}
      <path
        d="M96 38 Q100 32 106 38 Q110 32 114 38 Q117 32 120 38 Q123 32 126 38 Q130 32 134 38 Q138 32 144 38"
        stroke={color} strokeWidth="2.2" fill="none"
      />

      {/* Crown brim — flat wide band */}
      <path
        d="M88 42 Q120 38 152 42"
        stroke={color} strokeWidth="3" fill="none" strokeLinecap="round"
      />
      <path
        d="M90 46 Q120 43 150 46"
        stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeOpacity="0.5"
      />

      {/* ── FACE / HEAD ───────────────────────────────────────────────────
          Wide rounded forehead, slightly narrowing sides, small chin area  */}
      <path
        d="M90 46
           Q78 50 74 62
           Q70 76 74 90
           Q78 104 88 112
           Q98 120 120 120
           Q142 120 152 112
           Q162 104 166 90
           Q170 76 166 62
           Q162 50 150 46"
        stroke={color} strokeWidth="3" fill="none"
      />

      {/* ── BINDI / THIRD EYE ─────────────────────────────────────────── */}
      <ellipse cx="120" cy="68" rx="5" ry="4" fill={color} fillOpacity="0.8" />
      {/* Tilak — vertical line below bindi */}
      <line x1="120" y1="73" x2="120" y2="80" stroke={color} strokeWidth="1.8" strokeOpacity="0.55" />

      {/* ── EYES ──────────────────────────────────────────────────────── */}
      {/* Left eye — almond shape */}
      <path d="M100 86 Q106 81 112 86 Q106 91 100 86 Z"
        stroke={color} strokeWidth="1.8" fill={color} fillOpacity="0.15" />
      <circle cx="106" cy="86" r="2.5" fill={color} fillOpacity="0.85" />

      {/* Right eye */}
      <path d="M128 86 Q134 81 140 86 Q134 91 128 86 Z"
        stroke={color} strokeWidth="1.8" fill={color} fillOpacity="0.15" />
      <circle cx="134" cy="86" r="2.5" fill={color} fillOpacity="0.85" />

      {/* ── SNOUT / MUZZLE ────────────────────────────────────────────── */}
      {/* Rounded snout where trunk begins */}
      <path
        d="M106 98 Q120 94 134 98 Q138 106 134 112 Q120 116 106 112 Q102 106 106 98 Z"
        stroke={color} strokeWidth="2.2" fill="none"
      />

      {/* ── TRUNK ─────────────────────────────────────────────────────── */}
      {/* Trunk descends from snout, has horizontal ridge lines,
          then curls to the RIGHT in a tight spiral                        */}

      {/* Left trunk edge */}
      <path
        d="M110 112 Q106 122 106 132 Q106 144 112 152 Q118 158 126 156 Q136 152 138 142 Q140 132 134 126"
        stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round"
      />
      {/* Right trunk edge */}
      <path
        d="M130 112 Q134 122 134 132 Q134 138 132 144"
        stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round"
      />

      {/* Trunk ridge lines (horizontal wrinkles) */}
      <path d="M111 118 Q120 116 130 118" stroke={color} strokeWidth="1.5" strokeOpacity="0.6" fill="none" />
      <path d="M109 125 Q120 123 132 125" stroke={color} strokeWidth="1.5" strokeOpacity="0.6" fill="none" />
      <path d="M108 132 Q120 130 133 132" stroke={color} strokeWidth="1.5" strokeOpacity="0.55" fill="none" />
      <path d="M108 139 Q119 137 132 139" stroke={color} strokeWidth="1.5" strokeOpacity="0.5"  fill="none" />

      {/* Trunk curl — spirals to the right */}
      <path
        d="M134 126 Q144 118 144 108 Q144 100 136 98 Q128 96 124 104 Q122 110 128 114"
        stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round"
      />
      {/* Inner curl loop */}
      <path
        d="M128 114 Q122 116 120 112 Q118 108 122 106"
        stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeOpacity="0.7"
      />

      {/* ── EARS ──────────────────────────────────────────────────────── */}
      {/* Reference: very large rounded fan ears. The outer top corner
          of each ear has a distinctive inward scroll curl.                */}

      {/* LEFT EAR outer silhouette */}
      <path
        d="M74 62
           Q58 54 42 62
           Q26 72 24 90
           Q22 108 36 120
           Q50 132 66 128
           Q76 124 78 114"
        stroke={color} strokeWidth="3" fill="none" strokeLinejoin="round"
      />
      {/* Left ear inner rim */}
      <path
        d="M74 70
           Q62 64 50 70
           Q38 78 38 92
           Q38 106 50 114
           Q60 120 70 116"
        stroke={color} strokeWidth="1.6" fill="none" strokeOpacity="0.45"
      />
      {/* Left ear TOP scroll curl (the distinctive feature in reference) */}
      <path
        d="M42 62 Q30 50 34 38 Q40 28 52 34 Q58 40 52 48 Q46 52 42 48 Q40 44 44 42"
        stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round"
      />

      {/* LEFT EAR bottom scroll flourish */}
      <path
        d="M36 120 Q26 132 30 146 Q36 158 50 156 Q60 152 58 140 Q56 132 48 130"
        stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round"
      />
      <path
        d="M48 130 Q42 128 40 134 Q40 140 46 140"
        stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeOpacity="0.65"
      />

      {/* RIGHT EAR outer silhouette */}
      <path
        d="M166 62
           Q182 54 198 62
           Q214 72 216 90
           Q218 108 204 120
           Q190 132 174 128
           Q164 124 162 114"
        stroke={color} strokeWidth="3" fill="none" strokeLinejoin="round"
      />
      {/* Right ear inner rim */}
      <path
        d="M166 70
           Q178 64 190 70
           Q202 78 202 92
           Q202 106 190 114
           Q180 120 170 116"
        stroke={color} strokeWidth="1.6" fill="none" strokeOpacity="0.45"
      />
      {/* Right ear TOP scroll curl */}
      <path
        d="M198 62 Q210 50 206 38 Q200 28 188 34 Q182 40 188 48 Q194 52 198 48 Q200 44 196 42"
        stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round"
      />

      {/* RIGHT EAR bottom scroll flourish */}
      <path
        d="M204 120 Q214 132 210 146 Q204 158 190 156 Q180 152 182 140 Q184 132 192 130"
        stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round"
      />
      <path
        d="M192 130 Q198 128 200 134 Q200 140 194 140"
        stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeOpacity="0.65"
      />

      {/* ── LOWER SCROLL FLOURISHES ───────────────────────────────────── */}
      {/* These are the large C-shaped decorative scrolls flanking the
          trunk base — the most distinctive feature of the reference.
          Left scroll curves outward-down-inward like a resting arm.       */}

      {/* LEFT large C-scroll */}
      <path
        d="M100 152
           Q84 154 74 164
           Q64 176 68 190
           Q72 202 84 206
           Q96 208 104 200
           Q110 192 106 182
           Q102 174 94 174
           Q88 174 86 180
           Q84 186 88 190"
        stroke={color} strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round"
      />

      {/* RIGHT large C-scroll (mirror) */}
      <path
        d="M140 152
           Q156 154 166 164
           Q176 176 172 190
           Q168 202 156 206
           Q144 208 136 200
           Q130 192 134 182
           Q138 174 146 174
           Q152 174 154 180
           Q156 186 152 190"
        stroke={color} strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round"
      />

      {/* Center bottom ornament — small circle between the two scrolls */}
      <circle cx="120" cy="200" r="4.5" stroke={color} strokeWidth="1.8" fill="none" strokeOpacity="0.7" />
      <circle cx="120" cy="200" r="2"   fill={color} fillOpacity="0.6" />

      {/* Connecting arc at very bottom tying the two scrolls */}
      <path
        d="M88 190 Q104 198 120 196 Q136 198 152 190"
        stroke={color} strokeWidth="1.8" fill="none" strokeOpacity="0.45" strokeLinecap="round"
      />

      {/* ── NECKLACE ──────────────────────────────────────────────────── */}
      <path
        d="M96 118 Q108 122 120 121 Q132 122 144 118"
        stroke={color} strokeWidth="1.6" fill="none" strokeOpacity="0.55"
      />
      <circle cx="120" cy="122" r="2.8" fill={color} fillOpacity="0.55" />
      <circle cx="110" cy="120" r="1.8" fill={color} fillOpacity="0.38" />
      <circle cx="130" cy="120" r="1.8" fill={color} fillOpacity="0.38" />
    </motion.svg>
  );
}
