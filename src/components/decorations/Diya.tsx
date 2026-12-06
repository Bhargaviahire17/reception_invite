import { cn } from "@/lib/utils";

interface DiyaProps {
  className?: string;
  size?: number;
}

export default function Diya({ className, size = 48 }: DiyaProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      className={cn(className)}
      fill="none"
    >
      {/* Flame */}
      <path
        d="M24 4 C22 8 20 12 22 16 C23 18 25 18 26 16 C28 12 26 8 24 4 Z"
        fill="#C6A46A"
        opacity="0.9"
      />
      <path
        d="M24 8 C23 10 22 13 23.5 15 C24 16 24.5 15 25 14 C26 12 25 9 24 8 Z"
        fill="#F7EFE4"
        opacity="0.8"
      />
      {/* Diya body */}
      <path
        d="M12 30 Q10 38 24 40 Q38 38 36 30 Q34 24 24 22 Q14 24 12 30 Z"
        fill="#B59A83"
        opacity="0.7"
      />
      <path
        d="M14 30 Q13 36 24 38 Q35 36 34 30 Q32 26 24 24 Q16 26 14 30 Z"
        fill="#C6A46A"
        opacity="0.5"
      />
      {/* Wick */}
      <line x1="24" y1="16" x2="24" y2="22" stroke="#68434D" strokeWidth="1.5" />
    </svg>
  );
}
