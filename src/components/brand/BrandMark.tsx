import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
  compact?: boolean;
}

// Assinatura provisória: o arquivo original substituirá este componente quando fornecido.
export function BrandMark({ className, compact = false }: BrandMarkProps) {
  return (
    <span className={cn("brand-mark", className)} aria-label="Império Digital">
      <svg className="brand-mark__symbol" viewBox="0 0 40 40" aria-hidden="true">
        <path d="M6 29 17 18l6 6L34 12" />
        <path d="M25 11h10v10" />
      </svg>
      {!compact && (
        <span className="brand-mark__type">
          <strong>IMPÉRIO</strong>
          <small>DIGITAL</small>
        </span>
      )}
    </span>
  );
}
