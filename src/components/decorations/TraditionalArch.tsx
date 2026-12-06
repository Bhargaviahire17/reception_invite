import { cn } from "@/lib/utils";

interface TraditionalArchProps {
  className?: string;
  color?: string;
}

export default function TraditionalArch({
  className,
  color = "#C6A46A",
}: TraditionalArchProps) {
  return (
    <svg
      viewBox="0 0 400 300"
      aria-hidden="true"
      className={cn("w-full", className)}
      fill="none"
    >
      <path
        d="M 20 280 L 20 120 Q 20 20 200 20 Q 380 20 380 120 L 380 280"
        stroke={color}
        strokeWidth="2"
        opacity="0.6"
      />
      <path
        d="M 40 280 L 40 125 Q 40 45 200 45 Q 360 45 360 125 L 360 280"
        stroke={color}
        strokeWidth="1"
        opacity="0.3"
      />
      {/* Arch top ornament */}
      <circle cx="200" cy="20" r="8" fill={color} opacity="0.5" />
      <circle cx="200" cy="20" r="4" fill={color} opacity="0.8" />
      {/* Side ornaments */}
      {[80, 120, 160, 200, 240].map((y, i) => (
        <g key={i}>
          <circle cx="20" cy={y} r="2.5" fill={color} opacity="0.4" />
          <circle cx="380" cy={y} r="2.5" fill={color} opacity="0.4" />
        </g>
      ))}
    </svg>
  );
}
