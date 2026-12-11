import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  number: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  className?: string;
}

export function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("section-heading", className)} data-reveal>
      <div className="section-heading__meta">
        <span>{number}</span>
        <span>{eyebrow}</span>
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
