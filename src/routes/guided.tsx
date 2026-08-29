import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { useLocale } from "@/i18n/LocaleProvider";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { SiteNav } from "@/components/brand/SiteNav";
import { SiteFooter } from "@/components/brand/SiteFooter";
import { TermModal } from "@/components/guided/TermModal";
import { QuestionCard } from "@/components/guided/QuestionCard";
import { CompletionTransition } from "@/components/guided/CompletionTransition";
import { BrandDossier } from "@/components/guided/BrandDossier";
import { getGuidedQuestion, GLOSSARY_TERMS } from "@/data/guidedData";
import type { GuidedAnswers, TechnicalTerm } from "@/types/guided";
import { ArrowLeft, Loader2, X } from "lucide-react";

export const Route = createFileRoute("/guided")({
  head: () => ({
    meta: [
      { title: "BrandLaunch — Guided Plan" },
      {
        name: "description",
        content: "Turn your fashion idea into a real, manufacturable product.",
      },
    ],
  }),
  component: GuidedPage,
});

type GuidedPhase = "questions" | "transition" | "dossier";

function GuidedPage() {
  const { user, loading } = useAuth();
  const { locale } = useLocale();
  const navigate = useNavigate();

  const [step, setStep] = useState<number>(0);
  const [answers, setAnswers] = useState<GuidedAnswers>({
    sector: "apparel",
  });
  const [phase, setPhase] = useState<GuidedPhase>("questions");
  const [activeTerm, setActiveTerm] = useState<TechnicalTerm | null>(null);

  // Authentication check: redirect to auth if not logged in
  useEffect(() => {
    if (!loading && !user) {
      navigate({
        to: "/auth",
        search: { mode: "signup" },
      });
    }
  }, [loading, user, navigate]);

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground">
        <div className="flex flex-col items-center gap-4">
          <BrandLogo size="nav" />
          <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const currentQuestion = getGuidedQuestion(step, answers);

  // Retrieve current answer key corresponding to current step (0 through 9)
  const getCurrentAnswerValue = (): string | undefined => {
    switch (step) {
      case 0:
        return answers.sector;
      case 1:
        return answers.piece;
      case 2:
        return answers.specFitOrConstruction;
      case 3:
        return answers.specWeightOrStructure;
      case 4:
        return answers.material;
      case 5:
        return answers.specDetailsOrFinishes;
      case 6:
        return answers.launchFormat;
      case 7:
        return answers.productionModel;
      case 8:
        return answers.quantity;
      case 9:
        return answers.origin;
      default:
        return undefined;
    }
  };

  const handleSelectOption = (optionId: string, customText?: string) => {
    const updatedAnswers = { ...answers };

    switch (step) {
      case 0:
        if (updatedAnswers.sector !== optionId) {
          updatedAnswers.sector = optionId as GuidedAnswers["sector"];
          // Reset subsequent specs if sector changed
          updatedAnswers.piece = undefined;
          updatedAnswers.customPieceText = undefined;
          updatedAnswers.material = undefined;
          updatedAnswers.customMaterialText = undefined;
          updatedAnswers.specWeightOrStructure = undefined;
          updatedAnswers.specFitOrConstruction = undefined;
          updatedAnswers.specDetailsOrFinishes = undefined;
          updatedAnswers.customDetailText = undefined;
          updatedAnswers.launchFormat = undefined;
          updatedAnswers.productionModel = undefined;
          updatedAnswers.quantity = undefined;
          updatedAnswers.origin = undefined;
        }
        break;
      case 1:
        updatedAnswers.piece = optionId;
        updatedAnswers.customPieceText = customText;
        break;
      case 2:
        updatedAnswers.specFitOrConstruction = optionId;
        if (customText) {
          updatedAnswers.customOtherNotes = {
            ...updatedAnswers.customOtherNotes,
            [2]: customText,
          };
        }
        break;
      case 3:
        updatedAnswers.specWeightOrStructure = optionId;
        if (customText) {
          updatedAnswers.customOtherNotes = {
            ...updatedAnswers.customOtherNotes,
            [3]: customText,
          };
        }
        break;
      case 4:
        updatedAnswers.material = optionId;
        updatedAnswers.customMaterialText = customText;
        break;
      case 5:
        updatedAnswers.specDetailsOrFinishes = optionId;
        updatedAnswers.customDetailText = customText;
        break;
      case 6:
        updatedAnswers.launchFormat = optionId;
        if (customText) {
          updatedAnswers.customOtherNotes = {
            ...updatedAnswers.customOtherNotes,
            [6]: customText,
          };
        }
        break;
      case 7:
        updatedAnswers.productionModel = optionId;
        break;
      case 8:
        updatedAnswers.quantity = optionId;
        break;
      case 9:
        updatedAnswers.origin = optionId;
        break;
    }

    setAnswers(updatedAnswers);

    // Smooth transition to next step after brief moment
    setTimeout(() => {
      if (step < 9) {
        setStep((prev) => prev + 1);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setPhase("transition");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 180);
  };

  const handleOpenTermModal = (termId?: string) => {
    if (termId && GLOSSARY_TERMS[termId]) {
      setActiveTerm(GLOSSARY_TERMS[termId]);
    } else if (currentQuestion.termHelper) {
      setActiveTerm(currentQuestion.termHelper);
    }
  };

  const handlePrevStep = () => {
    if (step > 0) {
      setStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleRestart = () => {
    setStep(0);
    setAnswers({
      sector: "apparel",
    });
    setPhase("questions");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleExit = () => {
    navigate({ to: "/get-started" });
  };

  const handleGoHome = () => {
    navigate({ to: "/" });
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-background text-foreground">
      {/* If in Questions phase, show focused Guided navigation & onboarding bar */}
      {phase === "questions" ? (
        <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur-md">
          <div className="mx-auto flex h-14 sm:h-16 max-w-4xl items-center justify-between px-[var(--space-page-x)]">
            {/* Left: Back button or Exit */}
            <div className="flex items-center">
              {step > 0 ? (
                <button
                  type="button"
                  id="guided-prev-step-button"
                  onClick={handlePrevStep}
                  className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:bg-zinc-800 hover:text-foreground cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span className="font-sans text-xs">{locale === "es" ? "Atrás" : "Back"}</span>
                </button>
              ) : (
                <button
                  type="button"
                  id="guided-exit-button"
                  onClick={handleExit}
                  className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:bg-zinc-800 hover:text-foreground cursor-pointer"
                >
                  <X className="h-4 w-4" />
                  <span className="font-sans text-xs">{locale === "es" ? "Salir" : "Exit"}</span>
                </button>
              )}
            </div>

            {/* Center: Brand Logo */}
            <div className="flex items-center justify-center">
              <BrandLogo size="nav" />
            </div>

            {/* Right: Numerical Step Progress */}
            <div className="flex items-center">
              <span className="font-mono text-xs text-muted-foreground">{step + 1} / 10</span>
            </div>
          </div>

          {/* Minimalist Top Progress Line */}
          <div className="h-[2px] w-full bg-border/40">
            <div
              className="h-full bg-foreground transition-all duration-300 ease-out"
              style={{ width: `${((step + 1) / 10) * 100}%` }}
            />
          </div>
        </header>
      ) : (
        <SiteNav />
      )}

      {/* Main Content Area */}
      <main className="flex flex-1 items-center justify-center px-[var(--space-page-x)] py-8 sm:py-12 md:py-16">
        {phase === "questions" && (
          <QuestionCard
            config={currentQuestion}
            locale={locale}
            currentValue={getCurrentAnswerValue()}
            answers={answers}
            onSelectOption={handleSelectOption}
            onOpenTermModal={handleOpenTermModal}
          />
        )}

        {phase === "transition" && (
          <CompletionTransition
            locale={locale}
            onViewSummary={() => setPhase("dossier")}
            onContinuePersonalized={() => navigate({ to: "/personalized" })}
          />
        )}

        {phase === "dossier" && (
          <BrandDossier
            answers={answers}
            locale={locale}
            onRestart={handleRestart}
            onGoHome={handleGoHome}
          />
        )}
      </main>

      {/* If in questions phase, show bottom status/progress footer */}
      {phase === "questions" && (
        <div className="border-t border-border/60 bg-background/90 py-3 sm:py-4 backdrop-blur-md">
          <div className="mx-auto flex max-w-2xl items-center justify-between px-[var(--space-page-x)]">
            <span className="text-xs text-muted-foreground">
              {locale === "es" ? `Paso ${step + 1} de 10` : `Step ${step + 1} of 10`}
            </span>
            <div className="flex items-center gap-1.5">
              {Array.from({ length: 10 }).map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === step
                      ? "w-5 bg-foreground"
                      : idx < step
                        ? "w-1.5 bg-foreground/60"
                        : "w-1.5 bg-border"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Technical Glossary Popup Modal */}
      {activeTerm && (
        <TermModal
          term={activeTerm}
          locale={locale}
          isOpen={Boolean(activeTerm)}
          onClose={() => setActiveTerm(null)}
        />
      )}

      <SiteFooter />
    </div>
  );
}
