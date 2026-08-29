import { useLocale } from "@/i18n/LocaleProvider";
import {
  PERSONALIZED_TOOLS,
  type PersonalizedToolId,
  type PersonalizedProject,
} from "@/types/personalized";
import { Plus } from "lucide-react";

interface PersonalizedCanvasProps {
  activeToolId: PersonalizedToolId | null;
  activeProject?: PersonalizedProject | null;
  onSelectTool?: (toolId: PersonalizedToolId) => void;
  onRequestCreateProject?: () => void;
}

export function PersonalizedCanvas({
  activeToolId,
  activeProject,
  onRequestCreateProject,
}: PersonalizedCanvasProps) {
  const { t, locale } = useLocale();

  const selectedTool = PERSONALIZED_TOOLS.find((t) => t.id === activeToolId);

  // If no project exists or none is active
  if (!activeProject) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12 overflow-y-auto select-none">
        <div className="w-full max-w-lg mx-auto flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in duration-300">
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-light tracking-tight text-foreground font-sans">
              {t.personalized.emptyState.noProjectTitle}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground font-light max-w-sm mx-auto">
              {t.personalized.emptyState.noProjectSubtitle}
            </p>
          </div>

          {onRequestCreateProject && (
            <button
              type="button"
              onClick={onRequestCreateProject}
              id="canvas-create-project-button"
              className="inline-flex items-center gap-2 px-4 py-2 border border-foreground bg-foreground text-background text-xs font-mono uppercase tracking-wider hover:bg-background hover:text-foreground transition-colors cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{t.personalized.newProject}</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12 overflow-y-auto select-none">
      <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in duration-300">
        {selectedTool ? (
          <div className="space-y-2">
            <div className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground/60">
              {activeProject.name}
            </div>
            <h1 className="text-2xl sm:text-3xl font-light tracking-tight text-foreground font-sans">
              {selectedTool.label[locale]}
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground font-light max-w-md mx-auto">
              {selectedTool.description[locale]}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground/60">
              {activeProject.name}
            </div>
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
