import { useLocale } from "@/i18n/LocaleProvider";
import {
  PERSONALIZED_TOOLS,
  type PersonalizedToolId,
  type PersonalizedProject,
} from "@/types/personalized";

interface PersonalizedCanvasProps {
  activeToolId: PersonalizedToolId | null;
  activeProject?: PersonalizedProject;
  onSelectTool: (toolId: PersonalizedToolId) => void;
}

export function PersonalizedCanvas({ activeToolId, activeProject }: PersonalizedCanvasProps) {
  const { t, locale } = useLocale();

  const selectedTool = PERSONALIZED_TOOLS.find((t) => t.id === activeToolId);

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12 overflow-y-auto select-none">
      <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in duration-300">
        {selectedTool ? (
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-light tracking-tight text-foreground font-sans">
              {selectedTool.label[locale]}
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground font-light max-w-md mx-auto">
              {selectedTool.description[locale]}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-foreground font-sans">
              {t.personalized.emptyState.title}
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground font-light max-w-md mx-auto">
              {t.personalized.emptyState.subtitle}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
