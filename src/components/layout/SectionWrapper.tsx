import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
  style?: CSSProperties;
}

export default function SectionWrapper({
  children,
  className,
  id,
  style,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      style={style}
      className={cn(
        "relative w-full px-4 py-16 sm:px-8 sm:py-20 md:py-24",
        className
      )}
    >
      <div className="mx-auto max-w-3xl">{children}</div>
    </section>
  );
}
