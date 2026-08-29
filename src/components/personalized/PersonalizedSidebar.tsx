import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { useLocale } from "@/i18n/LocaleProvider";
import { LocaleSwitch } from "@/components/brand/LocaleSwitch";
import {
  PERSONALIZED_TOOLS,
  type PersonalizedToolId,
  type PersonalizedProject,
} from "@/types/personalized";
import { Plus, X, LogOut, ArrowLeft } from "lucide-react";

interface PersonalizedSidebarProps {
  activeToolId: PersonalizedToolId | null;
  onSelectTool: (toolId: PersonalizedToolId | null) => void;
  activeProjectId: string;
  onSelectProject: (projectId: string) => void;
  projects: PersonalizedProject[];
  onNewChat: () => void;
  onNewProject: (name: string) => void;
  onCloseMobile?: () => void;
  isMobile?: boolean;
}

export function PersonalizedSidebar({
  activeToolId,
  onSelectTool,
  activeProjectId,
  onSelectProject,
  projects,
  onNewChat,
  onNewProject,
  onCloseMobile,
  isMobile = false,
}: PersonalizedSidebarProps) {
  const { t, locale } = useLocale();
  const { user, signOut } = useAuth();
  const [isCreatingProject, setIsCreatingProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");

  const handleCreateProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProjectName.trim()) {
      onNewProject(newProjectName.trim());
      setNewProjectName("");
      setIsCreatingProject(false);
    }
  };

  return (
    <aside
      className={`flex flex-col justify-between h-full bg-background border-r border-border/50 text-foreground select-none ${
        isMobile ? "w-full max-w-xs" : "w-60 xl:w-64"
      }`}
    >
      {/* Top Header & New Chat */}
      <div className="flex flex-col px-5 pt-6 pb-4 space-y-5">
        <div className="flex items-center justify-between">
          <a
            href="/"
            className="font-mono text-xs uppercase tracking-[0.24em] text-foreground hover:opacity-70 transition-opacity"
          >
            {t.personalized.title}
          </a>

          {isMobile && onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              id="close-personalized-sidebar-button"
              className="p-1 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close sidebar"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* New Chat action */}
        <button
          type="button"
          id="new-chat-button"
          onClick={() => {
            onNewChat();
            if (isMobile && onCloseMobile) onCloseMobile();
          }}
          className="group flex items-center justify-between w-full px-3 py-2 border border-border/80 hover:border-foreground bg-background text-foreground text-xs font-mono uppercase tracking-wider transition-all duration-200 cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Plus className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-90" />
            {t.personalized.newChat}
          </span>
        </button>
      </div>

      {/* Navigation: Tools & Projects */}
      <div className="flex-1 overflow-y-auto px-5 py-2 space-y-8 scrollbar-none">
        {/* Tools Section */}
        <div className="space-y-2.5">
          <div className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground/60">
            {t.personalized.toolsSection}
          </div>

          <div className="space-y-0.5">
            {PERSONALIZED_TOOLS.map((tool) => {
              const isSelected = activeToolId === tool.id;

              return (
                <button
                  key={tool.id}
                  type="button"
                  id={`tool-item-${tool.id}`}
                  onClick={() => {
                    onSelectTool(isSelected ? null : tool.id);
                    if (isMobile && onCloseMobile) onCloseMobile();
                  }}
                  className={`flex items-center justify-between w-full py-1.5 text-left text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? "text-foreground font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="font-sans">{tool.label[locale]}</span>
                  {isSelected && <span className="h-1 w-1 rounded-full bg-foreground" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Section */}
        <div className="space-y-2.5">
          <div className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground/60">
            {t.personalized.projectsSection}
          </div>

          <div className="space-y-0.5">
            {projects.map((proj) => {
              const isSelected = activeProjectId === proj.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  id={`project-item-${proj.id}`}
                  onClick={() => {
                    onSelectProject(proj.id);
                    if (isMobile && onCloseMobile) onCloseMobile();
                  }}
                  className={`flex items-center justify-between w-full py-1.5 text-left text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? "text-foreground font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="font-sans truncate">{proj.name}</span>
                  {isSelected && <span className="h-1 w-1 rounded-full bg-foreground" />}
                </button>
              );
            })}

            {isCreatingProject ? (
              <form onSubmit={handleCreateProjectSubmit} className="pt-2 space-y-2">
                <input
                  type="text"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  placeholder={locale === "es" ? "Nombre..." : "Project name..."}
                  autoFocus
                  className="w-full px-2 py-1 border border-border bg-background text-xs text-foreground focus:outline-none focus:border-foreground font-sans"
                />
                <div className="flex items-center justify-end gap-2 text-[0.65rem] font-mono">
                  <button
                    type="button"
                    onClick={() => setIsCreatingProject(false)}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {locale === "es" ? "Cancelar" : "Cancel"}
                  </button>
                  <button type="submit" className="text-foreground hover:underline uppercase">
                    {locale === "es" ? "Crear" : "Create"}
                  </button>
                </div>
              </form>
            ) : (
              <button
                type="button"
                id="new-project-button"
                onClick={() => setIsCreatingProject(true)}
                className="flex items-center gap-1.5 w-full pt-1.5 text-left text-[0.7rem] font-mono uppercase tracking-wider text-muted-foreground/70 hover:text-foreground transition-colors cursor-pointer"
              >
                <Plus className="h-3 w-3" />
                <span>{t.personalized.newProject}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Area: User Account, Locale & Return Home */}
      <div className="px-5 py-4 border-t border-border/40 space-y-3">
        {user && (
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="truncate max-w-[130px] font-mono text-[0.65rem]">
              {user.displayName || user.email?.split("@")[0]}
            </span>
            <button
              type="button"
              onClick={() => signOut()}
              title={locale === "es" ? "Cerrar sesión" : "Sign out"}
              id="personalized-signout-button"
              className="p-1 hover:text-foreground transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        <div className="flex items-center justify-between pt-1">
          <a
            href="/"
            className="flex items-center gap-1 font-mono text-[0.62rem] uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-3 w-3" />
            <span>{t.personalized.backToHome}</span>
          </a>

          <LocaleSwitch />
        </div>
      </div>
    </aside>
  );
}
