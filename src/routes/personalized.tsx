import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, useMemo } from "react";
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
  type PersonalizedFolder,
  type PersonalizedChat,
  INITIAL_PROJECTS,
  INITIAL_FOLDERS,
  INITIAL_CHATS,
} from "@/types/personalized";
import { Loader2, AlertTriangle } from "lucide-react";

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

  // Storage keys scoped to user
  const projectsStorageKey = user
    ? `brandlaunch.personalized.projects.${user.uid}`
    : "brandlaunch.personalized.projects.guest";
  const foldersStorageKey = user
    ? `brandlaunch.personalized.folders.${user.uid}`
    : "brandlaunch.personalized.folders.guest";
  const chatsStorageKey = user
    ? `brandlaunch.personalized.chats.${user.uid}`
    : "brandlaunch.personalized.chats.guest";

  // Initial state loaded from localStorage or defaults
  const [projects, setProjects] = useState<PersonalizedProject[]>(() => {
    try {
      const saved = localStorage.getItem(projectsStorageKey);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error("Failed to load projects from storage:", e);
    }
    return INITIAL_PROJECTS;
  });

  const [folders, setFolders] = useState<PersonalizedFolder[]>(() => {
    try {
      const saved = localStorage.getItem(foldersStorageKey);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error("Failed to load folders from storage:", e);
    }
    return INITIAL_FOLDERS;
  });

  const [chats, setChats] = useState<PersonalizedChat[]>(() => {
    try {
      const saved = localStorage.getItem(chatsStorageKey);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error("Failed to load chats from storage:", e);
    }
    return INITIAL_CHATS;
  });

  const [activeProjectId, setActiveProjectId] = useState<string | null>(() => {
    return projects.length > 0 ? projects[0].id : null;
  });

  const [activeFolderId, setActiveFolderId] = useState<string | null>(null);

  const [activeChatId, setActiveChatId] = useState<string | null>(() => {
    const firstProject = projects[0]?.id;
    if (!firstProject) return null;
    const firstChat = chats.find((c) => c.projectId === firstProject);
    return firstChat?.id || null;
  });

  const [activeToolId, setActiveToolId] = useState<PersonalizedToolId | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Modals state
  const [isCreateProjectOpen, setIsCreateProjectOpen] = useState(false);
  const [newProjectNameInput, setNewProjectNameInput] = useState("");
  const [isCreateFolderOpen, setIsCreateFolderOpen] = useState(false);
  const [newFolderNameInput, setNewFolderNameInput] = useState("");
  const [projectToDelete, setProjectToDelete] = useState<PersonalizedProject | null>(null);
  const [chatToDelete, setChatToDelete] = useState<PersonalizedChat | null>(null);

  // Save projects to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(projectsStorageKey, JSON.stringify(projects));
    } catch (e) {
      console.error("Failed to save projects to storage:", e);
    }
  }, [projects, projectsStorageKey]);

  // Save folders to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(foldersStorageKey, JSON.stringify(folders));
    } catch (e) {
      console.error("Failed to save folders to storage:", e);
    }
  }, [folders, foldersStorageKey]);

  // Save chats to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(chatsStorageKey, JSON.stringify(chats));
    } catch (e) {
      console.error("Failed to save chats to storage:", e);
    }
  }, [chats, chatsStorageKey]);

  // Authentication check: redirect to auth if not logged in
  useEffect(() => {
    if (!loading && !user) {
      navigate({
        to: "/auth",
        search: { mode: "signup" },
      });
    }
  }, [loading, user, navigate]);

  const activeProject = useMemo(() => {
    return projects.find((p) => p.id === activeProjectId) || null;
  }, [projects, activeProjectId]);

  // Select project handler
  const handleSelectProject = (projectId: string) => {
    setActiveProjectId(projectId);
    setActiveFolderId(null);
    setActiveToolId(null);
    const existingChat = chats.find((c) => c.projectId === projectId);
    if (existingChat) {
      setActiveChatId(existingChat.id);
    } else {
      // Auto-create initial chat for this project
      const initialChat: PersonalizedChat = {
        id: `chat-${Date.now()}`,
        projectId,
        folderId: null,
        title: locale === "es" ? "Primera conversación" : "First ideas",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setChats((prev) => [...prev, initialChat]);
      setActiveChatId(initialChat.id);
    }
  };

  // Create project handler
  const handleCreateProjectSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const name = newProjectNameInput.trim();
    if (!name) return;

    const newProjId = `project-${Date.now()}`;
    const code =
      name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase() + `-0${projects.length + 1}`;

    const newProject: PersonalizedProject = {
      id: newProjId,
      name,
      code,
      createdAt: new Date().toISOString(),
    };

    const initialChat: PersonalizedChat = {
      id: `chat-${Date.now()}`,
      projectId: newProjId,
      folderId: null,
      title: locale === "es" ? "Primera conversación" : "First ideas",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setProjects((prev) => [...prev, newProject]);
    setChats((prev) => [...prev, initialChat]);
    setActiveProjectId(newProjId);
    setActiveFolderId(null);
    setActiveChatId(initialChat.id);
    setActiveToolId(null);
    setNewProjectNameInput("");
    setIsCreateProjectOpen(false);
  };

  // Create folder handler (inside active project)
  const handleCreateFolderSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!activeProjectId) return;
    const name = newFolderNameInput.trim();
    if (!name) return;

    const newFolder: PersonalizedFolder = {
      id: `folder-${Date.now()}`,
      projectId: activeProjectId,
      name,
      createdAt: new Date().toISOString(),
    };

    setFolders((prev) => [...prev, newFolder]);
    setActiveFolderId(newFolder.id);
    setNewFolderNameInput("");
    setIsCreateFolderOpen(false);
  };

  // Move chat handler: updates chat's folderId ensuring it stays in the same project
  const handleMoveChat = (chatId: string, targetFolderId: string | null) => {
    setChats((prev) =>
      prev.map((chat) => {
        if (chat.id !== chatId) return chat;
        // If moving to a folder, verify the folder belongs to the chat's project
        if (targetFolderId !== null) {
          const targetFolder = folders.find((f) => f.id === targetFolderId);
          if (!targetFolder || targetFolder.projectId !== chat.projectId) {
            return chat;
          }
        }
        return {
          ...chat,
          folderId: targetFolderId,
          updatedAt: new Date().toISOString(),
        };
      }),
    );
  };

  // Delete folder handler: does NOT delete chats, moves them to project root
  const handleDeleteFolder = (folderId: string) => {
    setFolders((prev) => prev.filter((f) => f.id !== folderId));
    setChats((prev) =>
      prev.map((chat) => (chat.folderId === folderId ? { ...chat, folderId: null } : chat)),
    );
    if (activeFolderId === folderId) {
      setActiveFolderId(null);
    }
  };

  // Delete project handler: removes project, its folders, and its chats
  const handleConfirmDeleteProject = () => {
    if (!projectToDelete) return;
    const deletedId = projectToDelete.id;

    const remainingProjects = projects.filter((p) => p.id !== deletedId);
    const remainingFolders = folders.filter((f) => f.projectId !== deletedId);
    const remainingChats = chats.filter((c) => c.projectId !== deletedId);

    setProjects(remainingProjects);
    setFolders(remainingFolders);
    setChats(remainingChats);
    setProjectToDelete(null);

    // If active project was deleted, pick the next available project
    if (activeProjectId === deletedId) {
      if (remainingProjects.length > 0) {
        const nextProj = remainingProjects[0];
        setActiveProjectId(nextProj.id);
        const nextChat = remainingChats.find((c) => c.projectId === nextProj.id);
        setActiveChatId(nextChat?.id || null);
      } else {
        setActiveProjectId(null);
        setActiveChatId(null);
      }
      setActiveFolderId(null);
      setActiveToolId(null);
    }
  };

  // Delete chat handler: permanently removes a chat
  const handleConfirmDeleteChat = () => {
    if (!chatToDelete) return;
    const deletedId = chatToDelete.id;
    const remainingChats = chats.filter((c) => c.id !== deletedId);

    setChats(remainingChats);
    setChatToDelete(null);

    // If active chat was deleted, pick the next available chat in the project
    if (activeChatId === deletedId) {
      const remainingProjectChats = remainingChats.filter(
        (c) => c.projectId === chatToDelete.projectId,
      );
      if (remainingProjectChats.length > 0) {
        setActiveChatId(remainingProjectChats[0].id);
      } else {
        setActiveChatId(null);
      }
    }
  };

  // New Chat handler: Must belong to a project, optionally belongs to a folder
  const handleNewChat = (targetFolderId?: string | null) => {
    if (!activeProjectId) {
      // If no project is selected, open create project modal
      setIsCreateProjectOpen(true);
      return;
    }

    const destinationFolderId = targetFolderId !== undefined ? targetFolderId : activeFolderId;

    const projectChats = chats.filter((c) => c.projectId === activeProjectId);
    const chatIndex = projectChats.length + 1;
    const newChat: PersonalizedChat = {
      id: `chat-${Date.now()}`,
      projectId: activeProjectId,
      folderId: destinationFolderId || null,
      title: locale === "es" ? `Conversación ${chatIndex}` : `Chat ${chatIndex}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setChats((prev) => [...prev, newChat]);
    setActiveChatId(newChat.id);
    if (destinationFolderId) {
      setActiveFolderId(destinationFolderId);
    }
    setActiveToolId(null);
  };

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

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background text-foreground">
      {/* DESKTOP LEFT SIDEBAR */}
      <div className="hidden md:flex shrink-0 h-full">
        <PersonalizedSidebar
          activeToolId={activeToolId}
          onSelectTool={setActiveToolId}
          activeProjectId={activeProjectId}
          onSelectProject={handleSelectProject}
          projects={projects}
          folders={folders}
          chats={chats}
          activeFolderId={activeFolderId}
          onSelectFolder={setActiveFolderId}
          activeChatId={activeChatId}
          onSelectChat={(chatId) => {
            setActiveChatId(chatId);
            setActiveToolId(null);
          }}
          onNewChat={handleNewChat}
          onMoveChat={handleMoveChat}
          onRequestCreateProject={() => {
            setNewProjectNameInput("");
            setIsCreateProjectOpen(true);
          }}
          onRequestCreateFolder={() => {
            setNewFolderNameInput("");
            setIsCreateFolderOpen(true);
          }}
          onRequestDeleteProject={(proj) => setProjectToDelete(proj)}
          onRequestDeleteChat={(chat) => setChatToDelete(chat)}
          onDeleteFolder={handleDeleteFolder}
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
              onSelectProject={handleSelectProject}
              projects={projects}
              folders={folders}
              chats={chats}
              activeFolderId={activeFolderId}
              onSelectFolder={setActiveFolderId}
              activeChatId={activeChatId}
              onSelectChat={(chatId) => {
                setActiveChatId(chatId);
                setActiveToolId(null);
              }}
              onNewChat={handleNewChat}
              onMoveChat={handleMoveChat}
              onRequestCreateProject={() => {
                setNewProjectNameInput("");
                setIsCreateProjectOpen(true);
              }}
              onRequestCreateFolder={() => {
                setNewFolderNameInput("");
                setIsCreateFolderOpen(true);
              }}
              onRequestDeleteProject={(proj) => setProjectToDelete(proj)}
              onRequestDeleteChat={(chat) => setChatToDelete(chat)}
              onDeleteFolder={handleDeleteFolder}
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
          activeProject={activeProject || undefined}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          onNewChat={handleNewChat}
          onClearTool={() => setActiveToolId(null)}
        />

        {/* Large Central Working Canvas */}
        <PersonalizedCanvas
          activeToolId={activeToolId}
          activeProject={activeProject}
          onSelectTool={setActiveToolId}
          onRequestCreateProject={() => {
            setNewProjectNameInput("");
            setIsCreateProjectOpen(true);
          }}
        />

        {/* Bottom Chat Composer (Visual Only - No AI Connected) */}
        <PersonalizedComposer
          activeToolId={activeToolId}
          projectName={activeProject?.name}
          onSendMessage={(msg) => {
            // Visual client action only for V1 - no AI generation
            console.log("Workspace message drafted:", msg);
          }}
        />
      </main>

      {/* MODAL: CREATE PROJECT */}
      {isCreateProjectOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-150"
          onClick={() => setIsCreateProjectOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-border bg-background p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-1">
              <h3 className="text-base font-medium text-foreground tracking-tight">
                {t.personalized.newProjectModal.title}
              </h3>
              <p className="text-xs text-muted-foreground">
                {locale === "es"
                  ? "Crea un contenedor para organizar tus chats, colecciones e investigación."
                  : "Create a container to organize your chats, collections, and research."}
              </p>
            </div>

            <form onSubmit={handleCreateProjectSubmit} className="space-y-4 pt-1">
              <input
                type="text"
                id="create-project-name-input"
                value={newProjectNameInput}
                onChange={(e) => setNewProjectNameInput(e.target.value)}
                placeholder={t.personalized.newProjectModal.placeholder}
                autoFocus
                className="w-full px-3 py-2 text-xs rounded-xl border border-border bg-muted/20 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-foreground transition-colors"
              />

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  id="cancel-create-project-button"
                  onClick={() => setIsCreateProjectOpen(false)}
                  className="px-3 py-1.5 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                >
                  {t.personalized.newProjectModal.cancel}
                </button>
                <button
                  type="submit"
                  id="submit-create-project-button"
                  disabled={!newProjectNameInput.trim()}
                  className="px-4 py-1.5 rounded-xl border border-foreground bg-foreground text-background text-xs font-mono uppercase tracking-wider hover:bg-background hover:text-foreground transition-all cursor-pointer font-medium disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {t.personalized.newProjectModal.create}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: CREATE FOLDER */}
      {isCreateFolderOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-150"
          onClick={() => setIsCreateFolderOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-border bg-background p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-1">
              <h3 className="text-base font-medium text-foreground tracking-tight">
                {t.personalized.newFolderModal.title}
              </h3>
              <p className="text-xs text-muted-foreground">
                {t.personalized.newFolderModal.description}
              </p>
            </div>

            <form onSubmit={handleCreateFolderSubmit} className="space-y-4 pt-1">
              <input
                type="text"
                id="create-folder-name-input"
                value={newFolderNameInput}
                onChange={(e) => setNewFolderNameInput(e.target.value)}
                placeholder={t.personalized.newFolderModal.placeholder}
                autoFocus
                className="w-full px-3 py-2 text-xs rounded-xl border border-border bg-muted/20 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-foreground transition-colors"
              />

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  id="cancel-create-folder-button"
                  onClick={() => setIsCreateFolderOpen(false)}
                  className="px-3 py-1.5 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                >
                  {t.personalized.newFolderModal.cancel}
                </button>
                <button
                  type="submit"
                  id="submit-create-folder-button"
                  disabled={!newFolderNameInput.trim()}
                  className="px-4 py-1.5 rounded-xl border border-foreground bg-foreground text-background text-xs font-mono uppercase tracking-wider hover:bg-background hover:text-foreground transition-all cursor-pointer font-medium disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {t.personalized.newFolderModal.create}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: DELETE PROJECT CONFIRMATION */}
      {projectToDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-150"
          onClick={() => setProjectToDelete(null)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-border bg-background p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-destructive/10 text-destructive shrink-0">
                <AlertTriangle className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-medium text-foreground tracking-tight">
                  {t.personalized.deleteProjectModal.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {t.personalized.deleteProjectModal.description}
                </p>
                <p className="text-xs font-mono text-foreground font-medium pt-1">
                  «{projectToDelete.name}»
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-border/40">
              <button
                type="button"
                id="cancel-delete-project-button"
                onClick={() => setProjectToDelete(null)}
                className="px-3 py-1.5 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                {t.personalized.deleteProjectModal.cancel}
              </button>
              <button
                type="button"
                id="confirm-delete-project-button"
                onClick={handleConfirmDeleteProject}
                className="px-4 py-1.5 rounded-xl border border-destructive bg-destructive text-destructive-foreground text-xs font-mono uppercase tracking-wider hover:bg-destructive/90 transition-all cursor-pointer font-medium"
              >
                {t.personalized.deleteProjectModal.delete}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: DELETE CHAT CONFIRMATION */}
      {chatToDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-150"
          onClick={() => setChatToDelete(null)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-border bg-background p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-destructive/10 text-destructive shrink-0">
                <AlertTriangle className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-medium text-foreground tracking-tight">
                  {t.personalized.deleteChatModal.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {t.personalized.deleteChatModal.description}
                </p>
                <p className="text-xs font-mono text-foreground font-medium pt-1">
                  «{chatToDelete.title}»
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-border/40">
              <button
                type="button"
                id="cancel-delete-chat-button"
                onClick={() => setChatToDelete(null)}
                className="px-3 py-1.5 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                {t.personalized.deleteChatModal.cancel}
              </button>
              <button
                type="button"
                id="confirm-delete-chat-button"
                onClick={handleConfirmDeleteChat}
                className="px-4 py-1.5 rounded-xl border border-destructive bg-destructive text-destructive-foreground text-xs font-mono uppercase tracking-wider hover:bg-destructive/90 transition-all cursor-pointer font-medium"
              >
                {t.personalized.deleteChatModal.delete}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
