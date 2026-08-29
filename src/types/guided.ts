import type { Locale } from "@/config/brand";

export type GuidedSector = "apparel" | "footwear" | "couture" | "leather" | "jewelry";

export interface GuidedAnswers {
  sector?: GuidedSector;
  piece?: string;
  customPieceText?: string;
  material?: string;
  customMaterialText?: string;
  specWeightOrStructure?: string;
  specFitOrConstruction?: string;
  specDetailsOrFinishes?: string;
  customDetailText?: string;
  specExtra1?: string;
  specExtra2?: string;
  launchFormat?: string;
  productionModel?: "preorder" | "stock" | "hybrid" | "not_sure" | string;
  quantity?: string;
  origin?: string;
  stepAnswers?: Record<number, string>;
  customOtherNotes?: Record<number, string>;
}

export interface GuidedOptionItem {
  id: string;
  iconName?: string;
  title: Record<Locale, string>;
  termId?: string; // Links to a specific individual technical glossary item with ⓘ
  isCustomInput?: boolean; // If true, triggers inline "¿Qué tienes en mente?" input
  isNotSure?: boolean; // If true, marks the "No estoy seguro" option
}

export interface TechnicalTerm {
  id: string;
  termKey: string;
  title: Record<Locale, string>;
  explanation: Record<Locale, string>;
  action: Record<Locale, string>;
}

export interface GuidedQuestionConfig {
  stepNumber: number;
  categoryTag: Record<Locale, string>;
  title: Record<Locale, string>;
  subtitle?: Record<Locale, string>;
  options: GuidedOptionItem[];
  termHelper?: TechnicalTerm;
  allowCustomInputPrompt?: Record<Locale, string>;
  recommendationNote?: (answers: GuidedAnswers) => Record<Locale, string> | null;
}
