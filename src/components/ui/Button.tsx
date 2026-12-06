import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
}

export default function Button({
  children,
  className,
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "interactive-hover inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium tracking-widest uppercase transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-gold",
        variant === "primary" &&
          "bg-plum text-warm-ivory border border-plum hover:bg-transparent hover:text-plum",
        variant === "outline" &&
          "bg-transparent text-plum border border-antique-gold hover:bg-antique-gold/10",
        variant === "ghost" &&
          "bg-transparent text-taupe hover:text-plum",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
