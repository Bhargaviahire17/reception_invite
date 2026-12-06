import { cn } from "@/lib/utils";

interface FloralCornersProps {
  className?: string;
  color?: string;
}

export default function FloralCorners({ className, color = "#C6A46A" }: FloralCornersProps) {
  const petal = (rotate: number) => (
    <ellipse
      cx="0"
      cy="-12"
      rx="4"
      ry="10"
      fill={color}
      opacity="0.6"
      transform={`rotate(${rotate})`}
    />
  );

  const flower = (x: number, y: number, transform: string) => (
    <g transform={`translate(${x},${y}) ${transform}`}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
        <g key={r}>{petal(r)}</g>
      ))}
      <circle cx="0" cy="0" r="4" fill={color} opacity="0.8" />
    </g>
  );

  return (
    <svg
      viewBox="0 0 300 300"
      aria-hidden="true"
      className={cn("pointer-events-none absolute", className)}
      fill="none"
    >
      {flower(30, 30, "")}
      {flower(60, 20, "")}
      {flower(20, 60, "")}
      <path
        d="M 50 10 Q 80 10 80 40 Q 80 70 50 70"
        stroke={color}
        strokeWidth="1"
        opacity="0.4"
        fill="none"
      />
    </svg>
  );
}
