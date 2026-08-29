import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { useLocale } from "@/i18n/LocaleProvider";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { PersonalizedSidebar } from "@/components/personalized/PersonalizedSidebar";
import { PersonalizedHeader } from "@/components/personalized/PersonalizedHeader";
import { PersonalizedCanvas } from "@/components/personalized/PersonalizedCanvas";
import { PersonalizedComposer } from "@/components/personalized/PersonalizedComposer";
import {
  type PersonalizedToolId,
  type PersonalizedProject,
  INITIAL_PROJECTS,
} from "@/types/personalized";
import { Loader2 } from "lucide-react";

export const Route = createFileRoute("/personalized")({
  head: () => ({
    meta: [
      { title: "BrandLaunch — Personalized" },
      {
        name: "description",
        content: "Personalized fashion brand workspace.",
      },
    ],
  }),
  component: PersonalizedWorkspacePage,
});

function PersonalizedWorkspacePage() {
  const { user, loading } = useAuth();
  const { t, locale } = useLocale();
  const navigate = useNavigate();

  const [activeToolId, setActiveToolId] = useState<PersonalizedToolId | null>(null);
  const [activeProjectId, setActiveProjectId] = useState<string>("my-brand");
  const [projects, setProjects] = useState<PersonalizedProject[]>(INITIAL_PROJECTS);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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

  const activeProject = projects.find((p) => p.id === activeProjectId) || projects[0];

  const handleNewChat = () => {
    setActiveToolId(null);
  };

  const handleNewProject = (name: string) => {
    const code =
      name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase() + `-0${projects.length + 1}`;
    const newProj: PersonalizedProject = {
      id: `project-${Date.now()}`,
      name,
      code,
    };
    setProjects((prev) => [...prev, newProj]);
    setActiveProjectId(newProj.id);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background text-foreground">
      {/* DESKTOP LEFT SIDEBAR */}
      <div className="hidden md:flex shrink-0 h-full">
        <PersonalizedSidebar
          activeToolId={activeToolId}
          onSelectTool={setActiveToolId}
          activeProjectId={activeProjectId}
          onSelectProject={setActiveProjectId}
          projects={projects}
          onNewChat={handleNewChat}
          onNewProject={handleNewProject}
        />
      </div>

      {/* MOBILE DRAWER SIDEBAR */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden animate-in fade-in duration-200">
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="relative z-50 flex w-full max-w-xs flex-1 animate-in slide-in-from-left duration-200">
            <PersonalizedSidebar
              activeToolId={activeToolId}
              onSelectTool={setActiveToolId}
              activeProjectId={activeProjectId}
              onSelectProject={setActiveProjectId}
              projects={projects}
              onNewChat={handleNewChat}
              onNewProject={handleNewProject}
              onCloseMobile={() => setIsMobileMenuOpen(false)}
              isMobile
            />
          </div>
        </div>
      )}

      {/* CENTRAL WORKSPACE AREA */}
      <main className="flex-1 flex flex-col h-full min-w-0 relative overflow-hidden bg-background">
        {/* Top Header Navigation */}
        <PersonalizedHeader
          activeToolId={activeToolId}
          activeProject={activeProject}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          onNewChat={handleNewChat}
          onClearTool={() => setActiveToolId(null)}
        />

        {/* Large Central Working Canvas */}
        <PersonalizedCanvas
          activeToolId={activeToolId}
          activeProject={activeProject}
          onSelectTool={setActiveToolId}
        />

        {/* Bottom Chat Composer */}
        <PersonalizedComposer
          activeToolId={activeToolId}
          projectName={activeProject?.name}
          onSendMessage={(msg) => {
            // Visual client action only for Phase 1 - no AI generation
            console.log("Workspace message drafted:", msg);
          }}
        />
      </main>
    </div>
  );
}
