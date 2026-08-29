import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import type { Locale } from "@/config/brand";
import type { GuidedAnswers } from "@/types/guided";
import { getGuidedQuestion } from "@/data/guidedData";
import {
  Copy,
  RotateCcw,
  Home,
  Check,
  PackageCheck,
  FileSpreadsheet,
  Sparkles,
  ArrowRight,
} from "lucide-react";

interface BrandDossierProps {
  answers: GuidedAnswers;
  locale: Locale;
  onRestart: () => void;
  onGoHome: () => void;
}

export function BrandDossier({ answers, locale, onRestart, onGoHome }: BrandDossierProps) {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  // Retrieve configs for all 10 steps dynamically based on answers
  const stepConfigs = Array.from({ length: 10 }).map((_, stepIdx) => {
    return getGuidedQuestion(stepIdx, answers);
  });

  // Get human-friendly label for each step
  const getSelectedTitleForStep = (stepIdx: number): string => {
    const config = stepConfigs[stepIdx];
    let selectedId: string | undefined;
    let customText: string | undefined;

    switch (stepIdx) {
      case 0:
        selectedId = answers.sector;
        break;
      case 1:
        selectedId = answers.piece;
        customText = answers.customPieceText;
        break;
      case 2:
        selectedId = answers.specFitOrConstruction;
        break;
      case 3:
        selectedId = answers.material || answers.specWeightOrStructure;
        customText = answers.customMaterialText;
        break;
      case 4:
        selectedId = answers.specWeightOrStructure || answers.material;
        break;
      case 5:
        selectedId = answers.specDetailsOrFinishes;
        customText = answers.customDetailText;
        break;
      case 6:
        selectedId = answers.launchFormat || answers.specExtra1;
        break;
      case 7:
        selectedId = answers.productionModel;
        break;
      case 8:
        selectedId = answers.quantity;
        break;
      case 9:
        selectedId = answers.origin;
        break;
    }

    if (customText) {
      return customText;
    }

    if (selectedId === "not_sure") {
      return locale === "es"
        ? "Por definir / Optimizado con IA en producción"
        : "To be optimized with AI in production phase";
    }

    const foundOption = config.options.find((opt) => opt.id === selectedId);
    return foundOption ? foundOption.title[locale] : config.options[0]?.title[locale] || "—";
  };

  const sectorTitle = getSelectedTitleForStep(0);
  const pieceTitle = getSelectedTitleForStep(1);
  const step2Title = getSelectedTitleForStep(2);
  const step3Title = getSelectedTitleForStep(3);
  const step4Title = getSelectedTitleForStep(4);
  const step5Title = getSelectedTitleForStep(5);
  const step6Title = getSelectedTitleForStep(6);
  const step7Title = getSelectedTitleForStep(7);
  const step8Title = getSelectedTitleForStep(8);
  const step9Title = getSelectedTitleForStep(9);

  // Generate dynamic, readable synthesis
  const generateSynthesis = () => {
    if (locale === "es") {
      return `Tu idea empieza a tomar forma. Has definido una primera propuesta en el sector de ${sectorTitle} centrada en ${pieceTitle}. Especificada con forma ${step2Title}, material ${step3Title} (${step4Title}) y detalles de ${step5Title}. Tu estrategia de venta inicial se basa en ${step7Title} con un formato de ${step6Title}, apuntando a una primera tirada de ${step8Title} piezas confeccionada en ${step9Title}.`;
    }
    return `Your idea is beginning to take shape. You have established a foundation in ${sectorTitle} centered around ${pieceTitle}. Specified with fit ${step2Title}, material ${step3Title} (${step4Title}) and details of ${step5Title}. Your release strategy is structured through ${step7Title} formatted as ${step6Title}, targeting an initial batch of ${step8Title} units crafted in ${step9Title}.`;
  };

  const handleCopy = () => {
    const text = `BRANDLAUNCH // FICHA TÉCNICA DE PRODUCTO
==================================================
01. ${stepConfigs[0].categoryTag[locale]}: ${sectorTitle}
02. ${stepConfigs[1].categoryTag[locale]}: ${pieceTitle}
03. ${stepConfigs[2].categoryTag[locale]}: ${step2Title}
04. ${stepConfigs[3].categoryTag[locale]}: ${step3Title}
05. ${stepConfigs[4].categoryTag[locale]}: ${step4Title}
06. ${stepConfigs[5].categoryTag[locale]}: ${step5Title}
07. ${stepConfigs[6].categoryTag[locale]}: ${step6Title}
08. ${stepConfigs[7].categoryTag[locale]}: ${step7Title}
09. ${stepConfigs[8].categoryTag[locale]}: ${step8Title}
10. ${stepConfigs[9].categoryTag[locale]}: ${step9Title}
==================================================
RESUMEN EJECUTIVO:
${generateSynthesis()}
`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-12">
      {/* Top Header Card */}
      <div className="border border-border/80 bg-card/60 p-6 sm:p-8 rounded-3xl backdrop-blur-sm shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border/60">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-muted/30 font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">
              <FileSpreadsheet className="h-3 w-3" />
              <span>
                {locale === "es" ? "FICHA DE PRODUCTO // GUIDED" : "PRODUCT SPEC SHEET // GUIDED"}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-foreground uppercase pt-2">
              {locale === "es" ? "TU IDEA EMPIEZA A TOMAR FORMA." : "YOUR IDEA IS TAKING SHAPE."}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {locale === "es"
                ? "Tus decisiones transformadas en especificaciones claras para empezar a producir."
                : "Your decisions translated into clear specifications ready for real production."}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            id="copy-dossier-button"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-background hover:bg-muted text-xs font-mono uppercase tracking-wider text-foreground transition-colors cursor-pointer self-start sm:self-center"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-green-500" />
                <span className="text-green-500">{locale === "es" ? "COPIADO" : "COPIED"}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-muted-foreground" />
                <span>{locale === "es" ? "COPIAR FICHA" : "COPY SPECS"}</span>
              </>
            )}
          </button>
        </div>

        {/* Executive Synthesis */}
        <div className="mt-6 p-5 sm:p-6 rounded-2xl bg-muted/20 border border-border/70 space-y-2">
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
            {locale === "es" ? "SÍNTESIS EJECUTIVA" : "EXECUTIVE SYNTHESIS"}
          </span>
          <p className="text-sm sm:text-base leading-relaxed text-foreground font-light">
            {generateSynthesis()}
          </p>
        </div>
      </div>

      {/* 10 Step Breakdown Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
        {stepConfigs.map((cfg, idx) => {
          const title = getSelectedTitleForStep(idx);

          return (
            <div
              key={idx}
              className="p-5 rounded-2xl border border-border/70 bg-card/40 hover:bg-card/70 transition-colors flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase">
                  {stepNumberFormatted(idx + 1)} // {cfg.categoryTag[locale]}
                </span>
                <PackageCheck className="h-3.5 w-3.5 text-muted-foreground/60" />
              </div>
              <div className="text-base sm:text-lg font-medium text-foreground pt-1">{title}</div>
            </div>
          );
        })}
      </div>

      {/* Personalized Workspace Action Card */}
      <div className="rounded-3xl border border-border/80 bg-zinc-900/60 p-6 sm:p-8 backdrop-blur-md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-muted/30 font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">
              <Sparkles className="h-3 w-3 text-muted-foreground" />
              <span>{locale === "es" ? "SIGUIENTE PASO" : "NEXT STEP"}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-medium text-foreground tracking-tight">
              {locale === "es" ? "Continuar con Personalized" : "Continue with Personalized"}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {locale === "es"
                ? "Abre tu espacio de trabajo creativo para estructurar detalles técnicos, costes, proveedores y estrategia de marca."
                : "Open your creative workspace to structure technical specs, costs, suppliers, and brand strategy."}
            </p>
          </div>

          <button
            type="button"
            id="continue-to-personalized-button"
            onClick={() => navigate({ to: "/personalized" })}
            className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl border border-foreground bg-foreground text-background hover:bg-background hover:text-foreground text-xs font-mono uppercase tracking-wider transition-all cursor-pointer font-medium whitespace-nowrap shadow-lg"
          >
            <span>
              {locale === "es" ? "CONTINUAR CON PERSONALIZED" : "CONTINUE WITH PERSONALIZED"}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-border/60">
        <button
          type="button"
          onClick={onRestart}
          id="restart-guided-flow-button"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors cursor-pointer py-2"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{locale === "es" ? "REPETIR CUESTIONARIO" : "RETAKE QUESTIONNAIRE"}</span>
        </button>

        <button
          type="button"
          onClick={onGoHome}
          id="finish-and-go-home-button"
          className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-2xl border border-foreground bg-foreground text-background hover:bg-background hover:text-foreground text-xs font-mono uppercase tracking-wider transition-all cursor-pointer font-medium"
        >
          <Home className="h-4 w-4" />
          <span>{locale === "es" ? "VOLVER AL INICIO" : "RETURN TO HOME"}</span>
        </button>
      </div>
    </div>
  );
}

function stepNumberFormatted(num: number): string {
  return String(num).padStart(2, "0");
}
