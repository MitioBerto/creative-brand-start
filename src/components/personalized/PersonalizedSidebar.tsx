import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { useLocale } from "@/i18n/LocaleProvider";
import { LocaleSwitch } from "@/components/brand/LocaleSwitch";
import {
  PERSONALIZED_TOOLS,
  type PersonalizedToolId,
  type PersonalizedProject,
  type PersonalizedFolder,
  type PersonalizedChat,
} from "@/types/personalized";
import { Plus, X, LogOut, ArrowLeft, MessageSquare, Folder, FolderPlus } from "lucide-react";

interface PersonalizedSidebarProps {
  activeToolId: PersonalizedToolId | null;
  onSelectTool: (toolId: PersonalizedToolId | null) => void;
  activeProjectId: string | null;
  onSelectProject: (projectId: string) => void;
  projects: PersonalizedProject[];
  folders: PersonalizedFolder[];
  chats: PersonalizedChat[];
  activeFolderId: string | null;
  onSelectFolder: (folderId: string | null) => void;
  activeChatId: string | null;
  onSelectChat: (chatId: string) => void;
  onNewChat: (folderId?: string | null) => void;
  onMoveChat: (chatId: string, targetFolderId: string | null) => void;
  onRequestCreateProject: () => void;
  onRequestCreateFolder: () => void;
  onRequestDeleteProject: (project: PersonalizedProject) => void;
  onRequestDeleteChat: (chat: PersonalizedChat) => void;
  onDeleteFolder: (folderId: string) => void;
  onCloseMobile?: () => void;
  isMobile?: boolean;
}

export function PersonalizedSidebar({
  activeToolId,
  onSelectTool,
  activeProjectId,
  onSelectProject,
  projects,
  folders,
  chats,
  activeFolderId,
  onSelectFolder,
  activeChatId,
  onSelectChat,
  onNewChat,
  onMoveChat,
  onRequestCreateProject,
  onRequestCreateFolder,
  onRequestDeleteProject,
  onRequestDeleteChat,
  onDeleteFolder,
  onCloseMobile,
  isMobile = false,
}: PersonalizedSidebarProps) {
  const { t, locale } = useLocale();
  const { user, signOut } = useAuth();

  // Drag & drop local state
  const [draggedChatId, setDraggedChatId] = useState<string | null>(null);
  const [dragOverTarget, setDragOverTarget] = useState<string | "root" | null>(null);

  // Folders & chats belonging to the active project
  const activeProjectFolders = activeProjectId
    ? folders.filter((f) => f.projectId === activeProjectId)
    : [];

  const activeProjectChats = activeProjectId
    ? chats.filter((c) => c.projectId === activeProjectId)
    : [];

  // Root / Unorganized chats (no folderId or folder not found in this project)
  const rootChats = activeProjectChats.filter((c) => {
    if (!c.folderId) return true;
    return !activeProjectFolders.some((f) => f.id === c.folderId);
  });

  // Drag Handlers
  const handleDragStart = (e: React.DragEvent, chat: PersonalizedChat) => {
    setDraggedChatId(chat.id);
    e.dataTransfer.setData("text/plain", chat.id);
    e.dataTransfer.setData(
      "application/json",
      JSON.stringify({ chatId: chat.id, projectId: chat.projectId }),
    );
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragEnd = () => {
    setDraggedChatId(null);
    setDragOverTarget(null);
  };

  const handleDragOver = (e: React.DragEvent, targetId: string | "root") => {
    e.preventDefault();
    e.stopPropagation();
    if (dragOverTarget !== targetId) {
      setDragOverTarget(targetId);
    }
    e.dataTransfer.dropEffect = "move";
  };

  const handleDragLeave = (e: React.DragEvent, targetId: string | "root") => {
    e.preventDefault();
    e.stopPropagation();
    if (dragOverTarget === targetId) {
      setDragOverTarget(null);
    }
  };

  const handleDrop = (e: React.DragEvent, targetFolderId: string | null) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOverTarget(null);
    const chatId = e.dataTransfer.getData("text/plain") || draggedChatId;
    if (!chatId) return;

    // Verify chat belongs to this project
    const chat = chats.find((c) => c.id === chatId);
    if (!chat || chat.projectId !== activeProjectId) {
      setDraggedChatId(null);
      return;
    }

    // If already in target folder, do nothing
    if (chat.folderId === targetFolderId) {
      setDraggedChatId(null);
      return;
    }

    onMoveChat(chatId, targetFolderId);
    setDraggedChatId(null);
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
              className="p-1 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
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
      <div className="flex-1 overflow-y-auto px-5 py-2 space-y-7 scrollbar-none">
        {/* Tools Section (4 visible tools in V1) */}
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
                  className={`flex items-center justify-between w-full py-1.5 px-1 text-left text-xs transition-colors cursor-pointer rounded ${
                    isSelected
                      ? "text-foreground font-medium bg-muted/20"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/10"
                  }`}
                >
                  <span className="font-sans flex items-center gap-2">
                    <span className="text-[0.65rem] text-muted-foreground/60">✦</span>
                    {tool.label[locale]}
                  </span>
                  {isSelected && <span className="h-1 w-1 rounded-full bg-foreground mr-1" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Section */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground/60">
            <span>{t.personalized.projectsSection}</span>
            <button
              type="button"
              onClick={onRequestCreateProject}
              id="sidebar-add-project-icon-button"
              title={t.personalized.newProject}
              className="hover:text-foreground transition-colors p-0.5 cursor-pointer"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>

          <div className="space-y-1">
            {projects.length === 0 ? (
              <div className="py-2 text-center text-xs text-muted-foreground/70">
                <p className="text-[0.7rem] font-sans mb-1.5">{t.personalized.noProjects}</p>
                <button
                  type="button"
                  onClick={onRequestCreateProject}
                  className="font-mono text-[0.65rem] uppercase tracking-wider text-foreground hover:underline cursor-pointer"
                >
                  + {t.personalized.createFirstProject}
                </button>
              </div>
            ) : (
              projects.map((proj) => {
                const isSelected = activeProjectId === proj.id;
                return (
                  <div key={proj.id} className="space-y-1">
                    {/* Project Row */}
                    <div
                      className={`group flex items-center justify-between w-full py-1 px-1.5 rounded transition-colors text-xs cursor-pointer ${
                        isSelected
                          ? "bg-muted/30 text-foreground font-medium"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/10"
                      }`}
                      onClick={() => {
                        onSelectProject(proj.id);
                        if (isMobile && onCloseMobile) onCloseMobile();
                      }}
                      id={`project-item-${proj.id}`}
                    >
                      <span className="font-sans truncate flex-1">{proj.name}</span>

                      <div className="flex items-center gap-1.5 ml-2">
                        {isSelected && <span className="h-1 w-1 rounded-full bg-foreground" />}
                        <button
                          type="button"
                          id={`delete-project-${proj.id}-button`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onRequestDeleteProject(proj);
                          }}
                          title={locale === "es" ? "Eliminar proyecto" : "Delete project"}
                          className="opacity-0 group-hover:opacity-100 focus:opacity-100 p-0.5 text-muted-foreground hover:text-destructive transition-all cursor-pointer"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                    {/* Folders & Chats inside this active project */}
                    {isSelected && (
                      <div className="pl-3 pr-1 py-1 space-y-1.5 border-l border-border/60 ml-2">
                        {/* Header for Chats & Folders */}
                        <div className="flex items-center justify-between font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted-foreground/60 py-0.5">
                          <span>{t.personalized.chatsSection}</span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onRequestCreateFolder();
                            }}
                            title={t.personalized.newFolder}
                            id={`sidebar-add-folder-button-${proj.id}`}
                            className="hover:text-foreground transition-colors p-0.5 cursor-pointer flex items-center gap-1 text-[0.55rem] text-muted-foreground/80 hover:text-foreground"
                          >
                            <FolderPlus className="h-2.5 w-2.5" />
                            <span>+ {t.personalized.foldersSection}</span>
                          </button>
                        </div>

                        {/* Folders List */}
                        {activeProjectFolders.map((folder) => {
                          const folderChats = activeProjectChats.filter(
                            (c) => c.folderId === folder.id,
                          );
                          const isFolderActive = activeFolderId === folder.id;
                          const isFolderDropTarget = dragOverTarget === folder.id;

                          return (
                            <div
                              key={folder.id}
                              className={`space-y-0.5 rounded transition-all ${
                                isFolderDropTarget
                                  ? "bg-foreground/10 ring-1 ring-foreground/40"
                                  : ""
                              }`}
                              onDragOver={(e) => handleDragOver(e, folder.id)}
                              onDragLeave={(e) => handleDragLeave(e, folder.id)}
                              onDrop={(e) => handleDrop(e, folder.id)}
                            >
                              {/* Folder Row */}
                              <div
                                className={`group/folder flex items-center justify-between w-full py-0.5 px-1 rounded text-xs cursor-pointer transition-colors ${
                                  isFolderDropTarget
                                    ? "bg-foreground/15 text-foreground font-medium"
                                    : isFolderActive
                                      ? "bg-muted/20 text-foreground font-medium"
                                      : "text-muted-foreground hover:text-foreground hover:bg-muted/10"
                                }`}
                                onClick={() => {
                                  onSelectFolder(isFolderActive ? null : folder.id);
                                }}
                                id={`folder-item-${folder.id}`}
                              >
                                <div className="flex items-center gap-1.5 min-w-0 flex-1">
                                  <Folder
                                    className={`h-3 w-3 shrink-0 transition-colors ${
                                      isFolderDropTarget
                                        ? "text-foreground"
                                        : "text-muted-foreground/70"
                                    }`}
                                  />
                                  <span className="font-sans truncate text-[0.72rem]">
                                    {folder.name}
                                  </span>
                                </div>

                                <div className="flex items-center gap-1 opacity-0 group-hover/folder:opacity-100 focus-within:opacity-100 transition-opacity">
                                  <button
                                    type="button"
                                    id={`add-chat-to-folder-${folder.id}`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onSelectFolder(folder.id);
                                      onNewChat(folder.id);
                                    }}
                                    title={
                                      locale === "es"
                                        ? "Nueva conversación en carpeta"
                                        : "New chat in folder"
                                    }
                                    className="p-0.5 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                                  >
                                    <Plus className="h-2.5 w-2.5" />
                                  </button>
                                  <button
                                    type="button"
                                    id={`delete-folder-${folder.id}`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onDeleteFolder(folder.id);
                                    }}
                                    title={t.personalized.deleteFolder}
                                    className="p-0.5 text-muted-foreground hover:text-destructive transition-colors cursor-pointer"
                                  >
                                    <X className="h-2.5 w-2.5" />
                                  </button>
                                </div>
                              </div>

                              {/* Folder's Chats */}
                              <div className="pl-3.5 space-y-0.5 border-l border-border/30 ml-1.5">
                                {folderChats.length === 0 ? (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      onSelectFolder(folder.id);
                                      onNewChat(folder.id);
                                    }}
                                    className="text-[0.65rem] text-muted-foreground/50 hover:text-muted-foreground font-sans italic py-0.5 block text-left cursor-pointer"
                                  >
                                    + {locale === "es" ? "Nueva conversación" : "New chat"}
                                  </button>
                                ) : (
                                  folderChats.map((chat) => {
                                    const isChatActive =
                                      activeChatId === chat.id && activeToolId === null;
                                    const isBeingDragged = draggedChatId === chat.id;

                                    return (
                                      <div
                                        key={chat.id}
                                        className="group/chat flex items-center justify-between w-full rounded hover:bg-muted/10 transition-colors pr-0.5"
                                      >
                                        <button
                                          type="button"
                                          id={`chat-item-${chat.id}`}
                                          draggable
                                          onDragStart={(e) => handleDragStart(e, chat)}
                                          onDragEnd={handleDragEnd}
                                          onClick={() => {
                                            onSelectChat(chat.id);
                                            onSelectFolder(folder.id);
                                            if (isMobile && onCloseMobile) onCloseMobile();
                                          }}
                                          className={`flex items-center gap-1.5 min-w-0 flex-1 py-0.5 text-left text-xs transition-all cursor-grab active:cursor-grabbing truncate ${
                                            isBeingDragged ? "opacity-40 scale-98" : ""
                                          } ${
                                            isChatActive
                                              ? "text-foreground font-medium"
                                              : "text-muted-foreground hover:text-foreground"
                                          }`}
                                        >
                                          <MessageSquare className="h-2.5 w-2.5 shrink-0 text-muted-foreground/60" />
                                          <span className="font-sans truncate text-[0.72rem]">
                                            {chat.title}
                                          </span>
                                        </button>
                                        <button
                                          type="button"
                                          id={`delete-chat-${chat.id}`}
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            onRequestDeleteChat(chat);
                                          }}
                                          title={t.personalized.deleteChatModal.title}
                                          className="opacity-0 group-hover/chat:opacity-100 focus:opacity-100 p-0.5 text-muted-foreground hover:text-destructive transition-opacity cursor-pointer shrink-0"
                                        >
                                          <X className="h-2.5 w-2.5" />
                                        </button>
                                      </div>
                                    );
                                  })
                                )}
                              </div>
                            </div>
                          );
                        })}

                        {/* Root / Unorganized Chats & Root Drop Target */}
                        <div
                          className={`space-y-0.5 pt-0.5 rounded transition-all ${
                            dragOverTarget === "root"
                              ? "bg-foreground/10 ring-1 ring-foreground/40 p-1"
                              : ""
                          }`}
                          onDragOver={(e) => handleDragOver(e, "root")}
                          onDragLeave={(e) => handleDragLeave(e, "root")}
                          onDrop={(e) => handleDrop(e, null)}
                        >
                          {activeProjectFolders.length > 0 && (
                            <div className="flex items-center justify-between font-mono text-[0.54rem] uppercase tracking-[0.15em] text-muted-foreground/50 pt-1 pb-0.5">
                              <span>{locale === "es" ? "Otros chats" : "Direct chats"}</span>
                              {draggedChatId && (
                                <span className="text-[0.5rem] font-mono text-muted-foreground/70 lowercase">
                                  (
                                  {locale === "es"
                                    ? "soltar aquí para sacar"
                                    : "drop to unorganize"}
                                  )
                                </span>
                              )}
                            </div>
                          )}

                          {rootChats.length === 0 &&
                            activeProjectFolders.length > 0 &&
                            draggedChatId && (
                              <div className="py-1 px-1.5 border border-dashed border-border/60 text-center text-[0.62rem] font-mono text-muted-foreground/70 rounded">
                                {locale === "es"
                                  ? "Soltar a nivel proyecto"
                                  : "Drop at project level"}
                              </div>
                            )}

                          {rootChats.map((chat) => {
                            const isChatActive = activeChatId === chat.id && activeToolId === null;
                            const isBeingDragged = draggedChatId === chat.id;

                            return (
                              <div
                                key={chat.id}
                                className="group/chat flex items-center justify-between w-full rounded hover:bg-muted/10 transition-colors pr-0.5"
                              >
                                <button
                                  type="button"
                                  id={`chat-item-${chat.id}`}
                                  draggable
                                  onDragStart={(e) => handleDragStart(e, chat)}
                                  onDragEnd={handleDragEnd}
                                  onClick={() => {
                                    onSelectChat(chat.id);
                                    onSelectFolder(null);
                                    if (isMobile && onCloseMobile) onCloseMobile();
                                  }}
                                  className={`flex items-center gap-1.5 min-w-0 flex-1 py-0.5 text-left text-xs transition-all cursor-grab active:cursor-grabbing truncate ${
                                    isBeingDragged ? "opacity-40 scale-98" : ""
                                  } ${
                                    isChatActive
                                      ? "text-foreground font-medium"
                                      : "text-muted-foreground hover:text-foreground"
                                  }`}
                                >
                                  <MessageSquare className="h-2.5 w-2.5 shrink-0 text-muted-foreground/60" />
                                  <span className="font-sans truncate text-[0.72rem]">
                                    {chat.title}
                                  </span>
                                </button>
                                <button
                                  type="button"
                                  id={`delete-chat-${chat.id}`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onRequestDeleteChat(chat);
                                  }}
                                  title={t.personalized.deleteChatModal.title}
                                  className="opacity-0 group-hover/chat:opacity-100 focus:opacity-100 p-0.5 text-muted-foreground hover:text-destructive transition-opacity cursor-pointer shrink-0"
                                >
                                  <X className="h-2.5 w-2.5" />
                                </button>
                              </div>
                            );
                          })}
                        </div>

                        {/* Empty state if active project has no chats and no folders */}
                        {activeProjectChats.length === 0 && activeProjectFolders.length === 0 && (
                          <button
                            type="button"
                            onClick={() => onNewChat(null)}
                            className="text-[0.7rem] text-muted-foreground/70 hover:text-foreground font-sans italic py-0.5 block text-left cursor-pointer"
                          >
                            + {locale === "es" ? "Nueva conversación" : "New conversation"}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}

            {projects.length > 0 && (
              <button
                type="button"
                id="new-project-button"
                onClick={onRequestCreateProject}
                className="flex items-center gap-1.5 w-full pt-2 px-1 text-left text-[0.68rem] font-mono uppercase tracking-wider text-muted-foreground/70 hover:text-foreground transition-colors cursor-pointer"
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
