import { useState, useEffect } from "react";
import type { Locale } from "@/config/brand";
import type { GuidedAnswers, GuidedOptionItem, GuidedQuestionConfig } from "@/types/guided";
import {
  Shirt,
  Footprints,
  Scissors,
  Briefcase,
  Gem,
  Crown,
  Flame,
  Cpu,
  Feather,
  Sparkles,
  Layers,
  Sun,
  Maximize2,
  Leaf,
  Shield,
  Box,
  Boxes,
  Coins,
  Package,
  TrendingUp,
  Truck,
  Shuffle,
  PackageCheck,
  Factory,
  MapPin,
  Globe,
  Compass,
  Check,
  ArrowRight,
  HelpCircle,
} from "lucide-react";

interface QuestionCardProps {
  config: GuidedQuestionConfig;
  locale: Locale;
  currentValue?: string;
  answers: GuidedAnswers;
  onSelectOption: (optionId: string, customText?: string) => void;
  onOpenTermModal: (termId?: string) => void;
}

function renderOptionIcon(iconName?: string) {
  const iconProps = {
    className:
      "h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 stroke-[1.4] text-foreground transition-transform duration-200 group-hover:scale-105",
  };

  switch (iconName) {
    case "Shirt":
      return <Shirt {...iconProps} />;
    case "Footprints":
      return <Footprints {...iconProps} />;
    case "Scissors":
      return <Scissors {...iconProps} />;
    case "Briefcase":
      return <Briefcase {...iconProps} />;
    case "Gem":
      return <Gem {...iconProps} />;
    case "Crown":
      return <Crown {...iconProps} />;
    case "Flame":
      return <Flame {...iconProps} />;
    case "Cpu":
      return <Cpu {...iconProps} />;
    case "Feather":
      return <Feather {...iconProps} />;
    case "Sparkles":
      return <Sparkles {...iconProps} />;
    case "Layers":
      return <Layers {...iconProps} />;
    case "Sun":
      return <Sun {...iconProps} />;
    case "Maximize2":
      return <Maximize2 {...iconProps} />;
    case "Leaf":
      return <Leaf {...iconProps} />;
    case "Shield":
      return <Shield {...iconProps} />;
    case "Box":
      return <Box {...iconProps} />;
    case "Boxes":
      return <Boxes {...iconProps} />;
    case "Coins":
      return <Coins {...iconProps} />;
    case "Package":
      return <Package {...iconProps} />;
    case "TrendingUp":
      return <TrendingUp {...iconProps} />;
    case "Truck":
      return <Truck {...iconProps} />;
    case "Shuffle":
      return <Shuffle {...iconProps} />;
    case "PackageCheck":
      return <PackageCheck {...iconProps} />;
    case "Factory":
      return <Factory {...iconProps} />;
    case "MapPin":
      return <MapPin {...iconProps} />;
    case "Globe":
      return <Globe {...iconProps} />;
    case "Compass":
      return <Compass {...iconProps} />;
    case "HelpCircle":
      return <HelpCircle {...iconProps} />;
    default:
      return <Sparkles {...iconProps} />;
  }
}

export function QuestionCard({
  config,
  locale,
  currentValue,
  answers,
  onSelectOption,
  onOpenTermModal,
}: QuestionCardProps) {
  const [selectedId, setSelectedId] = useState<string | undefined>(currentValue);
  const [customInputText, setCustomInputText] = useState<string>("");

  // Sync state if step changes
  useEffect(() => {
    setSelectedId(currentValue);
    // Prefill custom text if already present in answers
    const existingCustom =
      answers.customPieceText ||
      answers.customMaterialText ||
      answers.customDetailText ||
      (answers.customOtherNotes && answers.customOtherNotes[config.stepNumber]) ||
      "";
    setCustomInputText(existingCustom);
  }, [config.stepNumber, currentValue, answers]);

  const selectedOption = config.options.find((opt) => opt.id === selectedId);
  const isCustomActive = selectedOption?.isCustomInput;

  const handleCardClick = (option: GuidedOptionItem) => {
    setSelectedId(option.id);
    if (!option.isCustomInput) {
      onSelectOption(option.id);
    }
  };

  const handleCustomSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (selectedId) {
      onSelectOption(selectedId, customInputText.trim() || undefined);
    }
  };

  const isOddCount = config.options.length % 2 !== 0;

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center animate-in fade-in duration-300">
      {/* Category Indicator */}
      <div className="mb-3 sm:mb-4 flex items-center justify-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-foreground/60" />
        <span className="font-mono text-[0.62rem] sm:text-[0.68rem] uppercase tracking-[0.24em] text-muted-foreground">
          {config.categoryTag[locale]}
        </span>
      </div>

      {/* Main Centered Question Title */}
      <div className="mb-6 sm:mb-8 text-center max-w-xl px-2">
        <h1 className="font-sans text-2xl sm:text-3xl md:text-4xl font-light tracking-tight text-foreground leading-[1.2]">
          {config.title[locale]}
        </h1>

        {/* Optional Subtitle / context */}
        {config.subtitle && (
          <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {config.subtitle[locale]}
          </p>
        )}

        {/* General Term Definition Trigger below question if available */}
        {config.termHelper && (
          <div className="mt-3 flex justify-center">
            <button
              type="button"
              id="open-general-term-modal-button"
              onClick={() => onOpenTermModal(config.termHelper?.id)}
              className="group inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card/60 px-3 py-1 text-xs text-muted-foreground transition-all hover:border-foreground/60 hover:text-foreground hover:bg-card cursor-pointer"
            >
              <HelpCircle className="h-3.5 w-3.5 text-muted-foreground group-hover:text-foreground" />
              <span className="text-[0.72rem] sm:text-xs">
                {locale === "es"
                  ? "¿No estás seguro de qué significa esto?"
                  : "Not sure what this means?"}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* 2-Column Options Grid */}
      <div className="grid w-full grid-cols-2 gap-3 sm:gap-4 md:gap-4">
        {config.options.map((option, idx) => {
          const isSelected = selectedId === option.id;
          const isLastItem = idx === config.options.length - 1;
          const shouldSpanFull = isOddCount && isLastItem;

          return (
            <div
              key={option.id}
              onClick={() => handleCardClick(option)}
              className={`group relative flex min-h-[120px] sm:min-h-[135px] md:min-h-[150px] flex-col items-center justify-center rounded-2xl border p-4 sm:p-5 text-center transition-all duration-200 cursor-pointer ${
                shouldSpanFull ? "col-span-2 sm:col-span-2" : ""
              } ${
                isSelected
                  ? "border-foreground bg-zinc-800/90 text-foreground ring-2 ring-foreground shadow-lg"
                  : option.isNotSure
                    ? "border-border/60 bg-card/40 text-muted-foreground hover:border-border hover:bg-card/80 hover:text-foreground"
                    : "border-border/80 bg-card/70 text-muted-foreground hover:border-foreground/70 hover:bg-card hover:text-foreground"
              }`}
            >
              {/* Selected checkmark */}
              {isSelected && !isCustomActive && (
                <div className="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-foreground text-background">
                  <Check className="h-3 w-3 stroke-[3]" />
                </div>
              )}

              {/* Option Icon */}
              <div className="mb-2.5 sm:mb-3 flex items-center justify-center">
                {renderOptionIcon(option.iconName)}
              </div>

              {/* Title + Individual ⓘ Button */}
              <div className="flex items-center justify-center flex-wrap gap-1 max-w-[95%]">
                <span className="font-sans text-xs sm:text-sm md:text-base font-medium text-foreground tracking-tight leading-snug">
                  {option.title[locale]}
                </span>

                {/* Dedicated individual ⓘ button */}
                {option.termId && (
                  <button
                    type="button"
                    aria-label={`Info about ${option.title[locale]}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenTermModal(option.termId);
                    }}
                    className="inline-flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-full border border-border/80 bg-zinc-800/80 text-[10px] sm:text-[11px] font-serif italic text-muted-foreground transition-all hover:scale-110 hover:border-foreground hover:bg-foreground hover:text-background cursor-pointer"
                  >
                    ⓘ
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Inline Custom Input when "Otro tipo" / "Otra prenda" / "Otro material" is selected */}
      {isCustomActive && (
        <form
          onSubmit={handleCustomSubmit}
          className="mt-5 w-full rounded-2xl border border-foreground/40 bg-zinc-900/90 p-4 sm:p-6 shadow-xl animate-in fade-in zoom-in-95 duration-200"
        >
          <label
            htmlFor="guided-custom-input"
            className="block font-sans text-sm sm:text-base font-medium text-foreground mb-1.5"
          >
            {locale === "es" ? "¿Qué tienes en mente?" : "What do you have in mind?"}
          </label>
          <p className="text-xs text-muted-foreground mb-3">
            {locale === "es"
              ? "Cuéntanos brevemente qué quieres crear para adaptar las siguientes preguntas."
              : "Tell us briefly what you want to create so we can adapt upcoming questions."}
          </p>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              id="guided-custom-input"
              type="text"
              value={customInputText}
              onChange={(e) => setCustomInputText(e.target.value)}
              placeholder={
                locale === "es"
                  ? "Ej: Pantalón de corte ancho con bolsillos ocultos..."
                  : "E.g.: Wide fit pants with hidden pockets..."
              }
              autoFocus
              className="flex-1 rounded-xl border border-border/90 bg-zinc-800/90 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
            />
            <button
              type="submit"
              id="guided-custom-submit-button"
              className="flex items-center justify-center gap-2 rounded-xl border border-foreground bg-foreground px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-background transition-all hover:bg-transparent hover:text-foreground cursor-pointer font-medium"
            >
              <span>{locale === "es" ? "Continuar" : "Continue"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
