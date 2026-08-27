import { brandConfig } from "@/config/brand";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  /** visual size preset */
  size?: "nav" | "intro" | "hero";
  glitch?: boolean;
};

const sizes = {
  nav: "text-[0.62rem] tracking-[0.12em] sm:text-[0.8rem] sm:tracking-[0.42em]",
  intro: "text-[clamp(1.6rem,7vw,3.5rem)] tracking-[0.3em]",
  hero: "text-[clamp(1.6rem,8vw,8rem)] tracking-[-0.01em] leading-[0.85]",
};

export function BrandLogo({ className, size = "nav", glitch = false }: Props) {
  if (brandConfig.logo.src) {
    return (
      <img
        src={brandConfig.logo.src}
        alt={brandConfig.logo.alt}
        className={cn("block h-auto w-auto", className)}
      />
    );
  }

  return (
    <span
      data-text={brandConfig.name}
      className={cn(
        "font-display uppercase select-none",
        sizes[size],
        glitch && "glitch",
        className,
      )}
    >
      {brandConfig.name}
    </span>
  );
}
