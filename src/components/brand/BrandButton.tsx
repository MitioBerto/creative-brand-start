import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Variant = "solid" | "outline" | "ghost";

const base =
  "inline-flex items-center justify-center font-mono uppercase text-[0.7rem] tracking-[0.28em] " +
  "border px-[var(--space-btn-x)] py-[var(--space-btn-y)] rounded-[var(--radius-brand)] " +
  "transition-colors duration-[var(--dur-fast)] ease-[var(--ease-brand)] " +
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground " +
  "aria-disabled:pointer-events-none aria-disabled:opacity-35 disabled:pointer-events-none disabled:opacity-35";

const variants: Record<Variant, string> = {
  solid:
    "border-foreground bg-foreground text-background hover:bg-transparent hover:text-foreground active:opacity-80",
  outline:
    "border-border text-foreground hover:border-foreground hover:bg-foreground hover:text-background active:opacity-80",
  ghost:
    "border-transparent text-muted-foreground hover:text-foreground active:opacity-80",
};

type Props = {
  to?: string;
  href?: string;
  variant?: Variant;
  className?: string;
  disabled?: boolean;
  children: ReactNode;
};

export function BrandButton({
  to,
  href,
  variant = "outline",
  className,
  disabled,
  children,
}: Props) {
  const classes = cn(base, variants[variant], className);

  if (to && !disabled) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={disabled ? undefined : (href ?? to ?? "#")}
      aria-disabled={disabled || undefined}
      className={classes}
    >
      {children}
    </a>
  );
}
