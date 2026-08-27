import { useLocale } from "@/i18n/LocaleProvider";
import { cn } from "@/lib/utils";

export function LocaleSwitch({ className }: { className?: string }) {
  const { locale, setLocale } = useLocale();

  return (
    <div
      className={cn("flex items-center gap-1 font-mono text-[0.65rem] tracking-[0.2em]", className)}
    >
      {(["es", "en"] as const).map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          {i === 1 && <span className="text-border">/</span>}
          <button
            type="button"
            onClick={() => setLocale(l)}
            aria-pressed={locale === l}
            className={cn(
              "uppercase transition-colors duration-[var(--dur-fast)]",
              locale === l ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {l}
          </button>
        </span>
      ))}
    </div>
  );
}
