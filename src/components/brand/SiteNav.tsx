import { brandConfig } from "@/config/brand";
import { useLocale } from "@/i18n/LocaleProvider";
import { useAuth } from "@/lib/auth-context";
import { BrandLogo } from "./BrandLogo";
import { LocaleSwitch } from "./LocaleSwitch";

export function SiteNav() {
  const { t } = useLocale();
  const { user, signOut } = useAuth();

  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-border bg-background/90 backdrop-blur-[2px]">
      <nav className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-[var(--space-page-x)] py-4">
        <a href="/" className="min-w-0 truncate">
          <BrandLogo size="nav" />
        </a>
        <div className="flex shrink-0 items-center gap-4 sm:gap-6">
          <a
            href={brandConfig.routes.pricing}
            className="hidden font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground sm:inline"
          >
            {t.nav.pricing}
          </a>

          {user ? (
            <>
              <a
                href={brandConfig.routes.auth}
                className="hidden font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground sm:inline truncate max-w-[140px]"
                title={user.email || ""}
              >
                {user.displayName || t.nav.account}
              </a>
              <button
                type="button"
                onClick={() => signOut()}
                className="border border-border bg-background px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-muted-foreground transition-colors duration-[var(--dur-fast)] hover:border-foreground hover:text-foreground"
              >
                {t.nav.signOut}
              </button>
            </>
          ) : (
            <>
              <a
                href={brandConfig.routes.signIn}
                className="hidden font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground sm:inline"
              >
                {t.nav.signIn}
              </a>
              <a
                href={brandConfig.routes.getStarted}
                className="border border-foreground bg-foreground px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-background transition-colors duration-[var(--dur-fast)] hover:bg-transparent hover:text-foreground"
              >
                {t.nav.getStarted}
              </a>
            </>
          )}

          <LocaleSwitch />
        </div>
      </nav>
    </header>
  );
}
