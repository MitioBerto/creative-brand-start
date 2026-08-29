import { useEffect } from "react";
import type { Locale } from "@/config/brand";
import type { TechnicalTerm } from "@/types/guided";
import { X, Check } from "lucide-react";

interface TermModalProps {
  term: TechnicalTerm;
  locale: Locale;
  isOpen: boolean;
  onClose: () => void;
}

export function TermModal({ term, locale, isOpen, onClose }: TermModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6 animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-md rounded-2xl border border-border/80 bg-zinc-900/95 p-6 sm:p-7 text-foreground shadow-2xl transition-all duration-200 animate-in zoom-in-95">
        {/* Close Icon in Corner */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-border/80 text-muted-foreground transition-colors hover:border-foreground hover:text-foreground hover:bg-zinc-800 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Small badge */}
        <div className="flex items-center gap-1.5 pb-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-foreground/10 text-xs font-serif font-semibold text-foreground">
            ⓘ
          </span>
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
            {locale === "es" ? "CONCEPTO" : "CONCEPT"}
          </span>
        </div>

        {/* Term Title: "¿Qué significa [Término]?" */}
        <h3 className="font-sans text-xl sm:text-2xl font-normal tracking-tight text-foreground">
          {term.title[locale]}
        </h3>

        {/* Friendly, non-academic explanation */}
        <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-zinc-300">
          {term.explanation[locale]}
        </p>

        {/* Action button: "Entendido" */}
        <div className="mt-6 pt-2">
          <button
            type="button"
            id="dismiss-term-modal-button"
            onClick={onClose}
            className="group flex w-full items-center justify-center gap-2 rounded-xl border border-foreground bg-foreground px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-background transition-all duration-200 hover:bg-transparent hover:text-foreground cursor-pointer font-medium"
          >
            <Check className="h-4 w-4" />
            <span>{term.action[locale] || (locale === "es" ? "Entendido" : "Understood")}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
