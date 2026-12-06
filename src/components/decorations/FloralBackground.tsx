import { cn } from "@/lib/utils";

interface FloralBackgroundProps {
  className?: string;
}

export default function FloralBackground({ className }: FloralBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      <svg
        className="absolute -top-8 -left-8 w-64 h-64 text-antique-gold opacity-10"
        viewBox="0 0 200 200"
        fill="currentColor"
      >
        <path d="M100 10 C60 10 10 60 10 100 C10 140 60 190 100 190 C140 190 190 140 190 100 C190 60 140 10 100 10 Z M100 30 C80 50 30 80 30 100 C30 120 80 150 100 170 C120 150 170 120 170 100 C170 80 120 50 100 30 Z" />
      </svg>
      <svg
        className="absolute -bottom-8 -right-8 w-64 h-64 text-rose opacity-10"
        viewBox="0 0 200 200"
        fill="currentColor"
      >
        <path d="M100 10 C60 10 10 60 10 100 C10 140 60 190 100 190 C140 190 190 140 190 100 C190 60 140 10 100 10 Z M100 30 C80 50 30 80 30 100 C30 120 80 150 100 170 C120 150 170 120 170 100 C170 80 120 50 100 30 Z" />
      </svg>
    </div>
  );
}
