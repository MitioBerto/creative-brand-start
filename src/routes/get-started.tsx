import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { useLocale } from "@/i18n/LocaleProvider";
import { SiteNav } from "@/components/brand/SiteNav";
import { SiteFooter } from "@/components/brand/SiteFooter";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { ArrowUpRight, Loader2 } from "lucide-react";

export const Route = createFileRoute("/get-started")({
  head: () => ({
    meta: [
      { title: "BrandLaunch — Select Path" },
      {
        name: "description",
        content: "Choose how you want to build your brand: Guided or Personalized.",
      },
    ],
  }),
  component: GetStartedPage,
});

function GetStartedPage() {
  const { user, loading } = useAuth();
  const { t } = useLocale();
  const navigate = useNavigate();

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

  const handleSelectGuided = () => {
    navigate({ to: "/guided" });
  };

  const handleSelectPersonalized = () => {
    navigate({ to: "/personalized" });
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-background text-foreground">
      <SiteNav />

      <main className="flex flex-1 items-center justify-center px-[var(--space-page-x)] py-20 sm:py-24 md:py-28">
        <div className="w-full max-w-3xl">
          {/* Subtle Top Indicator */}
          <div className="mb-6 md:mb-8 flex items-center justify-between border-b border-border pb-3">
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-muted-foreground">
              {t.pathSelection.tag}
            </span>
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-muted-foreground">
              {t.pathSelection.title}
            </span>
          </div>

          {/* Two Central Options */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {/* OPTION 1: GUIDED */}
            <button
              type="button"
              id="path-option-guided"
              onClick={handleSelectGuided}
              className="group relative flex min-h-[190px] sm:min-h-[220px] md:min-h-[260px] flex-col justify-between border border-border bg-background p-6 md:p-8 text-left transition-all duration-[var(--dur-fast)] hover:border-foreground hover:bg-muted/10 cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground group-hover:text-foreground transition-colors">
                  [ 01 ]
                </span>
                <div className="flex h-6 w-6 items-center justify-center border border-border text-muted-foreground transition-colors group-hover:border-foreground group-hover:text-foreground">
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>

              <div className="my-auto py-3">
                <h2 className="font-sans text-xl sm:text-2xl md:text-3xl font-light uppercase tracking-tight text-foreground">
                  {t.pathSelection.guided.title}
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {t.pathSelection.guided.description}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-border/60 pt-3">
                <span className="font-mono text-[0.58rem] sm:text-[0.62rem] uppercase tracking-[0.22em] text-muted-foreground group-hover:text-foreground transition-colors">
                  {t.pathSelection.guided.action}
                </span>
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-foreground">
                  ENTER
                </span>
              </div>
            </button>

            {/* OPTION 2: PERSONALIZED (UNLOCKED) */}
            <button
              type="button"
              id="path-option-personalized"
              onClick={handleSelectPersonalized}
              className="group relative flex min-h-[190px] sm:min-h-[220px] md:min-h-[260px] flex-col justify-between border border-border bg-background p-6 md:p-8 text-left transition-all duration-[var(--dur-fast)] hover:border-foreground hover:bg-muted/10 cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground group-hover:text-foreground transition-colors">
                  [ 02 ]
                </span>
                <div className="flex h-6 w-6 items-center justify-center border border-border text-muted-foreground transition-colors group-hover:border-foreground group-hover:text-foreground">
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>

              <div className="my-auto py-3">
                <div className="flex items-center gap-2">
                  <h2 className="font-sans text-xl sm:text-2xl md:text-3xl font-light uppercase tracking-tight text-foreground">
                    {t.pathSelection.personalized.title}
                  </h2>
                </div>
                <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {t.pathSelection.personalized.description}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-border/60 pt-3">
                <span className="font-mono text-[0.58rem] sm:text-[0.62rem] uppercase tracking-[0.22em] text-muted-foreground group-hover:text-foreground transition-colors">
                  {t.pathSelection.personalized.action}
                </span>
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-foreground">
                  ENTER
                </span>
              </div>
            </button>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
