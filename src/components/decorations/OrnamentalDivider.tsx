import { cn } from "@/lib/utils";

interface OrnamentalDividerProps {
  className?: string;
  color?: string;
}

export default function OrnamentalDivider({
  className,
  color = "#C6A46A",
}: OrnamentalDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("flex items-center justify-center gap-3 w-full", className)}
    >
      <svg width="80" height="12" viewBox="0 0 80 12" fill="none">
        <line x1="0" y1="6" x2="60" y2="6" stroke={color} strokeWidth="0.8" opacity="0.6" />
        <path d="M60 6 L68 2 L76 6 L68 10 Z" fill={color} opacity="0.5" />
      </svg>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="8" r="3" fill={color} opacity="0.7" />
        <circle cx="8" cy="8" r="6" stroke={color} strokeWidth="0.8" opacity="0.4" />
      </svg>
      <svg width="80" height="12" viewBox="0 0 80 12" fill="none">
        <path d="M20 6 L12 2 L4 6 L12 10 Z" fill={color} opacity="0.5" />
        <line x1="20" y1="6" x2="80" y2="6" stroke={color} strokeWidth="0.8" opacity="0.6" />
      </svg>
    </div>
  );
}
