import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface SocialLinkProps {
  href: string;
  label: string;
  icon: ReactNode;
  showLabel?: boolean;
  className?: string;
}

export function SocialLink({
  href,
  label,
  icon,
  showLabel = false,
  className,
}: SocialLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className={cn(
        "group inline-flex items-center gap-2 rounded-full border border-border/80 bg-surface/40 px-3 py-2 text-muted-foreground transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-foreground/30 hover:bg-surface hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        !showLabel && "h-9 w-9 justify-center p-0",
        className,
      )}
    >
      <span className="transition-transform duration-200 group-hover:scale-105">
        {icon}
      </span>
      {showLabel && (
        <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
          {label}
        </span>
      )}
    </a>
  );
}
