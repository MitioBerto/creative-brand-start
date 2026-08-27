import { brandConfig } from "@/config/brand";
import { useLocale } from "@/i18n/LocaleProvider";
import { BrandLogo } from "./BrandLogo";

export function SiteFooter() {
  const { t } = useLocale();

  return (
    <footer className="border-t border-border px-[var(--space-page-x)] py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <BrandLogo size="nav" className="text-[0.7rem]" />
        <div className="flex items-center gap-6 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
          <a href={brandConfig.routes.pricing} className="transition-colors hover:text-foreground">
            {t.nav.pricing}
          </a>
          <a href={brandConfig.routes.signIn} className="transition-colors hover:text-foreground">
            {t.nav.signIn}
          </a>
          <span>{t.footer.rights}</span>
        </div>
      </div>
    </footer>
  );
}
