import type { Locale } from "@/config/brand";
import { ArrowRight, Sparkles, FileText } from "lucide-react";

interface CompletionTransitionProps {
  locale: Locale;
  onViewSummary: () => void;
  onContinuePersonalized: () => void;
}

export function CompletionTransition({
  locale,
  onViewSummary,
  onContinuePersonalized,
}: CompletionTransitionProps) {
  const content = {
    tag: locale === "es" ? "ESPECIFICACIONES DEFINIDAS" : "PRODUCT SPECS FORGED",
    title:
      locale === "es" ? "TU IDEA EMPIEZA A TOMAR FORMA." : "YOUR IDEA IS BEGINNING TO TAKE SHAPE.",
    body:
      locale === "es"
        ? "Has definido la pieza inicial, los materiales, la construcción, el formato de lanzamiento y el modelo de fabricación de tu primera propuesta. Tu visión ya tiene especificaciones reales para dar el salto a la producción."
        : "You have defined the initial piece, materials, construction, release format, and manufacturing model for your debut product. Your creative vision now holds real specifications ready for production.",
    viewSummaryBtn: locale === "es" ? "VER RESUMEN DE MI MARCA" : "VIEW BRAND DOSSIER",
    personalizedBtn:
      locale === "es" ? "CONTINUAR MI MARCA CON PERSONALIZED" : "CONTINUE WITH PERSONALIZED",
  };

  return (
    <div className="w-full max-w-2xl mx-auto text-center animate-in fade-in zoom-in-95 duration-500">
      {/* Editorial Marker */}
      <div className="mb-6 inline-flex items-center gap-2 border border-border/80 bg-muted/20 px-3.5 py-1.5 rounded-full">
        <Sparkles className="h-3 w-3 text-foreground" />
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-muted-foreground">
          {content.tag}
        </span>
      </div>

      {/* Main Title */}
      <h1 className="font-sans text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-foreground leading-[1.15] uppercase">
        {content.title}
      </h1>

      {/* Subtext */}
      <p className="mx-auto mt-4 max-w-lg text-xs sm:text-sm leading-relaxed text-muted-foreground">
        {content.body}
      </p>

      {/* Options Stack */}
      <div className="mt-10 sm:mt-12 flex flex-col gap-4">
        {/* OPTION 1: VIEW SUMMARY */}
        <button
          type="button"
          id="view-brand-summary-button"
          onClick={onViewSummary}
          className="group relative flex w-full items-center justify-between rounded-2xl border border-foreground bg-foreground p-5 sm:p-6 text-background transition-all duration-200 hover:bg-transparent hover:text-foreground cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <FileText className="h-4 w-4 shrink-0" />
            <span className="font-mono text-[0.68rem] sm:text-xs uppercase tracking-[0.24em] font-medium text-left">
              {content.viewSummaryBtn}
            </span>
          </div>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>

        {/* OPTION 2: CONTINUAR MI MARCA CON PERSONALIZED (UNLOCKED & ACTIVE) */}
        <button
          type="button"
          id="continue-to-personalized-transition-button"
          onClick={onContinuePersonalized}
          className="group relative flex w-full items-center justify-between rounded-2xl border border-border bg-background p-5 sm:p-6 text-foreground transition-all duration-200 hover:border-foreground cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <Sparkles className="h-4 w-4 shrink-0 text-foreground" />
            <span className="font-mono text-[0.68rem] sm:text-xs uppercase tracking-[0.24em] font-medium text-left">
              {content.personalizedBtn}
            </span>
          </div>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
}
