import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { useMagneticInteraction } from "@/hooks/use-interactions";
import { cn } from "@/lib/utils";

interface ActionLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "text";
  external?: boolean;
  className?: string;
  magnetic?: boolean;
}

export function ActionLink({
  href,
  children,
  variant = "primary",
  external = false,
  className,
  magnetic = true,
}: ActionLinkProps) {
  const magneticProps = useMagneticInteraction();
  return (
    <a
      href={href}
      className={cn("action-link", `action-link--${variant}`, className)}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...(magnetic ? magneticProps : {})}
    >
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" />
    </a>
  );
}
