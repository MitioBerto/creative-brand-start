import { useLocale } from "@/i18n/LocaleProvider";
import {
  PERSONALIZED_TOOLS,
  type PersonalizedToolId,
  type PersonalizedProject,
} from "@/types/personalized";
import { Menu, Plus } from "lucide-react";

interface PersonalizedHeaderProps {
  activeToolId: PersonalizedToolId | null;
  activeProject?: PersonalizedProject;
  onOpenMobileMenu: () => void;
  onNewChat: () => void;
  onClearTool: () => void;
}

export function PersonalizedHeader({
  activeToolId,
  activeProject,
  onOpenMobileMenu,
  onNewChat,
  onClearTool,
}: PersonalizedHeaderProps) {
  const { t, locale } = useLocale();

  const selectedTool = PERSONALIZED_TOOLS.find((tool) => tool.id === activeToolId);

  return (
    <header className="h-12 border-b border-border/40 px-5 sm:px-8 flex items-center justify-between z-20 select-none bg-background">
      {/* Left: Mobile trigger & Subtle Project Context */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          id="mobile-sidebar-toggle-button"
          className="md:hidden p-1 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          aria-label="Open navigation"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 text-xs font-mono tracking-wider text-muted-foreground">
          <span className="text-foreground">{activeProject?.name || "My Brand"}</span>
          {selectedTool && (
            <>
              <span className="text-muted-foreground/40">/</span>
              <span className="text-foreground font-medium">{selectedTool.label[locale]}</span>
              <button
                type="button"
                onClick={onClearTool}
                className="text-muted-foreground hover:text-foreground text-xs ml-0.5"
                title="Clear filter"
              >
                ×
              </button>
            </>
          )}
        </div>
      </div>

      {/* Right: Subtle New Chat trigger */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onNewChat}
          id="header-new-chat-button"
          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        >
          <Plus className="h-3 w-3" />
          <span>{t.personalized.newChat}</span>
        </button>
      </div>
    </header>
  );
}
