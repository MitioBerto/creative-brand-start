import { createFileRoute } from "@tanstack/react-router";
import { brandConfig } from "@/config/brand";
import { useLocale } from "@/i18n/LocaleProvider";
import { BrandButton } from "@/components/brand/BrandButton";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Intro } from "@/components/brand/Intro";
import { SiteNav } from "@/components/brand/SiteNav";
import { SiteFooter } from "@/components/brand/SiteFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BrandLaunch — Build your clothing brand from zero" },
      {
        name: "description",
        content:
          "BrandLaunch turns a clothing idea into a real brand: identity, product and launch, step by step.",
      },
      { property: "og:title", content: "BrandLaunch — Build your clothing brand from zero" },
      {
        property: "og:description",
        content: "Turn an idea into something real. Identity, product and launch.",
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  const { t } = useLocale();

  return (
    <>
      <Intro />
      <SiteNav />

      <main className="pt-20">
        {/* HERO */}
        <section className="flex min-h-[78vh] flex-col justify-end px-[var(--space-page-x)] pb-10 md:min-h-[88vh] md:pb-16">
          <h1 className="type-display max-w-[16ch]">
            <BrandLogo size="hero" className="block" />
            <span className="mt-2 block text-muted-foreground">{t.hero.line}</span>
          </h1>

          <div className="mt-8 grid gap-6 md:mt-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-8">
            <p className="max-w-[34ch] text-muted-foreground">{t.hero.sub}</p>
            <div className="flex flex-wrap gap-3">
              <BrandButton href={brandConfig.routes.getStarted} variant="solid">
                {t.hero.getStarted}
              </BrandButton>
              <BrandButton href={brandConfig.routes.signIn}>{t.hero.signIn}</BrandButton>
            </div>
          </div>
        </section>

        {/* CONCEPT */}
        <section className="border-t border-border px-[var(--space-page-x)] py-16 md:py-[var(--space-section)]">
          <h2 className="type-section">
            {t.concept.titleA}
            <br />
            <span className="md:ml-[18vw] md:block">{t.concept.titleB}</span>
          </h2>
          <p className="mt-8 max-w-[40ch] text-muted-foreground md:mt-10 md:ml-auto md:text-right">
            {t.concept.body}
          </p>
        </section>

        {/* IDEA — YOUR IDEA, YOUR BRAND */}
        <section className="border-t border-border px-[var(--space-page-x)] py-16 md:py-[var(--space-section)]">
          <h2 className="type-section max-w-[14ch]">
            {t.idea.titleA}
            <br />
            <span className="md:ml-[12vw] md:block">{t.idea.titleB}</span>
          </h2>
          <p className="mt-8 max-w-[42ch] text-muted-foreground md:mt-10 md:ml-auto md:text-right">
            {t.idea.body}
          </p>
        </section>

        {/* FINAL CTA */}
        <section className="px-[var(--space-page-x)] py-16 md:py-[var(--space-section)]">
          <h2 className="type-section max-w-[14ch]">{t.cta.title}</h2>
          <div className="mt-8 md:mt-12">
            <BrandButton href={brandConfig.routes.getStarted} variant="solid">
              {t.cta.action}
            </BrandButton>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
