import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AuthCard, type AuthMode } from "@/components/auth/AuthCard";
import { SiteNav } from "@/components/brand/SiteNav";
import { SiteFooter } from "@/components/brand/SiteFooter";
import { z } from "zod";

const authSearchSchema = z.object({
  mode: z.enum(["signin", "signup", "forgot"]).optional(),
});

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>) => {
    const result = authSearchSchema.safeParse(search);
    return result.success ? result.data : {};
  },
  head: () => ({
    meta: [
      { title: "BrandLaunch — Authentication" },
      { name: "description", content: "Sign in or create an account for BrandLaunch." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const initialMode: AuthMode =
    search.mode === "signup" ? "signup" : search.mode === "forgot" ? "forgot" : "signin";

  const handleSuccess = () => {
    navigate({ to: "/" });
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-background text-foreground">
      <SiteNav />
      <main className="flex flex-1 items-center justify-center px-[var(--space-page-x)] py-24 md:py-32">
        <AuthCard initialMode={initialMode} onSuccess={handleSuccess} />
      </main>
      <SiteFooter />
    </div>
  );
}
