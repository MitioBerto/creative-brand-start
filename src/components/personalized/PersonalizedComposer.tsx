import { useState, useRef, useEffect, type KeyboardEvent } from "react";
import { useLocale } from "@/i18n/LocaleProvider";
import { ArrowUp, Plus, X } from "lucide-react";
import type { PersonalizedToolId } from "@/types/personalized";

interface PersonalizedComposerProps {
  activeToolId: PersonalizedToolId | null;
  projectName?: string;
  onSendMessage?: (text: string) => void;
}

export function PersonalizedComposer({ onSendMessage }: PersonalizedComposerProps) {
  const { t, locale } = useLocale();
  const [message, setMessage] = useState("");
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState<string[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const attachMenuRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto resize textarea height
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(
        Math.max(textareaRef.current.scrollHeight, 44),
        160,
      )}px`;
    }
  }, [message]);

  // Close attachment menu on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (attachMenuRef.current && !attachMenuRef.current.contains(event.target as Node)) {
        setShowAttachMenu(false);
      }
    };
    if (showAttachMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showAttachMenu]);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSend = () => {
    const trimmed = message.trim();
    if (!trimmed && attachedFiles.length === 0) return;

    if (onSendMessage) {
      onSendMessage(trimmed);
    }

    setMessage("");
    setAttachedFiles([]);
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const fileName = e.target.files[0].name;
      setAttachedFiles((prev) => [...prev, fileName]);
      setShowAttachMenu(false);
    }
  };

  const handleQuickAttach = (name: string) => {
    setAttachedFiles((prev) => [...prev, name]);
    setShowAttachMenu(false);
  };

  const isActionable = message.trim().length > 0 || attachedFiles.length > 0;

  return (
    <div className="w-full max-w-3xl mx-auto px-4 sm:px-8 pb-8 pt-2 select-none">
      <div className="relative rounded-2xl border border-border/80 bg-background/90 p-3 sm:p-4 shadow-sm transition-all focus-within:border-foreground focus-within:shadow-md">
        {/* Attached files pills */}
        {attachedFiles.length > 0 && (
          <div className="flex flex-wrap gap-2 pb-2 mb-2 border-b border-border/40">
            {attachedFiles.map((file, i) => (
              <div
                key={i}
                className="flex items-center gap-1.5 px-2 py-0.5 rounded border border-border bg-muted/30 text-[0.7rem] text-foreground font-mono"
              >
                <span className="truncate max-w-[180px]">{file}</span>
                <button
                  type="button"
                  onClick={() => setAttachedFiles((prev) => prev.filter((_, idx) => idx !== i))}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Text Input & Controls */}
        <div className="flex items-end gap-2 sm:gap-3">
          {/* Attachment Button */}
          <div className="relative" ref={attachMenuRef}>
            <input type="file" ref={fileInputRef} onChange={handleFileSelect} className="hidden" />
            <button
              type="button"
              id="composer-attach-button"
              onClick={() => setShowAttachMenu(!showAttachMenu)}
              title={t.personalized.attachTooltip}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-colors cursor-pointer"
            >
              <Plus
                className={`h-4 w-4 transition-transform duration-150 ${
                  showAttachMenu ? "rotate-45" : ""
                }`}
              />
            </button>

            {/* Subtle Attachment Menu */}
            {showAttachMenu && (
              <div className="absolute bottom-11 left-0 w-48 rounded-xl border border-border bg-background p-1.5 shadow-lg z-50 animate-in fade-in duration-100 text-xs">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-foreground hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  {locale === "es" ? "Subir archivo..." : "Upload file..."}
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickAttach(locale === "es" ? "Ficha Técnica" : "Tech Pack")}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-foreground hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  {locale === "es" ? "Ficha Técnica" : "Tech Pack"}
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickAttach(locale === "es" ? "Moodboard" : "Moodboard")}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-foreground hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  {locale === "es" ? "Moodboard" : "Moodboard"}
                </button>
              </div>
            )}
          </div>

          {/* Text Area */}
          <textarea
            ref={textareaRef}
            id="personalized-message-input"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t.personalized.composerPlaceholder}
            rows={1}
            className="flex-1 max-h-36 min-h-[40px] py-2 px-1 bg-transparent text-sm sm:text-base text-foreground placeholder:text-muted-foreground/50 resize-none focus:outline-none leading-relaxed font-sans"
          />

          {/* Send Button */}
          <button
            type="button"
            id="composer-send-button"
            onClick={handleSend}
            disabled={!isActionable}
            title={t.personalized.sendTooltip}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all ${
              isActionable
                ? "bg-foreground text-background hover:opacity-90 cursor-pointer"
                : "text-muted-foreground/30 cursor-not-allowed"
            }`}
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
