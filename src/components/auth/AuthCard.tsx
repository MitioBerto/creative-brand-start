import { useState, useEffect, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useLocale } from "@/i18n/LocaleProvider";
import { useAuth } from "@/lib/auth-context";
import { brandConfig } from "@/config/brand";
import { BrandButton } from "@/components/brand/BrandButton";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";

export type AuthMode = "signin" | "signup" | "forgot";

interface AuthCardProps {
  initialMode?: AuthMode;
  onSuccess?: () => void;
}

export function AuthCard({ initialMode = "signin", onSuccess }: AuthCardProps) {
  const navigate = useNavigate();
  const { t } = useLocale();
  const {
    user,
    loading: authLoading,
    signInWithEmail,
    signUpWithEmail,
    signInWithGoogle,
    resetPassword,
    signOut,
  } = useAuth();

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [resetSuccess, setResetSuccess] = useState(false);

  useEffect(() => {
    setMode(initialMode);
    setLocalError(null);
    setResetSuccess(false);
  }, [initialMode]);

  // Translate firebase / validation error code to localized message
  const getErrorMessage = (code: string | null): string => {
    if (!code) return "";
    const errMap = t.auth.errors;
    switch (code) {
      case "missingName":
        return errMap.missingName;
      case "missingEmail":
        return errMap.missingEmail;
      case "missingPassword":
        return errMap.missingPassword;
      case "invalidEmail":
      case "auth/invalid-email":
        return errMap.invalidEmail;
      case "weakPassword":
      case "auth/weak-password":
        return errMap.weakPassword;
      case "auth/email-already-in-use":
        return errMap.emailInUse;
      case "auth/invalid-credential":
      case "auth/wrong-password":
      case "auth/user-not-found":
        return errMap.invalidCredentials;
      case "auth/too-many-requests":
        return errMap.tooManyRequests;
      case "auth/network-request-failed":
        return errMap.networkError;
      case "auth/popup-closed-by-user":
      case "auth/cancelled-popup-request":
        return errMap.popupClosed;
      default:
        return errMap.general;
    }
  };

  const validateEmail = (val: string) => {
    const trimmed = val.trim();
    if (!trimmed) return "missingEmail";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed)) return "invalidEmail";
    return null;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    setResetSuccess(false);

    if (mode === "signup") {
      if (!name.trim()) {
        setLocalError("missingName");
        return;
      }
      const emailErr = validateEmail(email);
      if (emailErr) {
        setLocalError(emailErr);
        return;
      }
      if (!password) {
        setLocalError("missingPassword");
        return;
      }
      if (password.length < 6) {
        setLocalError("weakPassword");
        return;
      }

      setIsSubmitting(true);
      try {
        await signUpWithEmail(email, password, name);
        if (onSuccess) {
          onSuccess();
        } else {
          navigate({ to: "/" });
        }
      } catch (err: unknown) {
        const code = (err as { code?: string })?.code || "general";
        setLocalError(code);
      } finally {
        setIsSubmitting(false);
      }
    } else if (mode === "signin") {
      const emailErr = validateEmail(email);
      if (emailErr) {
        setLocalError(emailErr);
        return;
      }
      if (!password) {
        setLocalError("missingPassword");
        return;
      }

      setIsSubmitting(true);
      try {
        await signInWithEmail(email, password);
        if (onSuccess) {
          onSuccess();
        } else {
          navigate({ to: "/" });
        }
      } catch (err: unknown) {
        const code = (err as { code?: string })?.code || "general";
        setLocalError(code);
      } finally {
        setIsSubmitting(false);
      }
    } else if (mode === "forgot") {
      const emailErr = validateEmail(email);
      if (emailErr) {
        setLocalError(emailErr);
        return;
      }

      setIsSubmitting(true);
      try {
        await resetPassword(email);
        setResetSuccess(true);
      } catch (err: unknown) {
        const code = (err as { code?: string })?.code || "general";
        setLocalError(code);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleGoogleSignIn = async () => {
    setLocalError(null);
    setIsGoogleSubmitting(true);
    try {
      await signInWithGoogle();
      if (onSuccess) {
        onSuccess();
      } else {
        navigate({ to: "/" });
      }
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || "general";
      if (code !== "auth/popup-closed-by-user" && code !== "auth/cancelled-popup-request") {
        setLocalError(code);
      }
    } finally {
      setIsGoogleSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    setIsSubmitting(true);
    try {
      await signOut();
      setMode("signin");
    } catch (err) {
      console.error("Sign out error", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // If already authenticated and not explicitly in forgot mode
  if (user && !authLoading) {
    return (
      <div className="w-full max-w-[480px] border border-border bg-background p-6 md:p-10 shadow-2xl">
        <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
          <BrandLogo size="nav" />
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-accent">
            {t.auth.activeTitle}
          </span>
        </div>

        <div className="space-y-6">
          <div className="border border-border p-4 bg-muted/20">
            <div className="flex items-center gap-2 mb-2 text-foreground">
              <CheckCircle2 className="h-4 w-4 text-foreground" />
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] font-medium">
                {t.auth.sessionActive}
              </span>
            </div>
            <p className="font-mono text-[0.75rem] text-muted-foreground break-all">
              {t.auth.signedInAs}:{" "}
              <span className="text-foreground font-medium">
                {user.displayName ? `${user.displayName} (${user.email})` : user.email}
              </span>
            </p>
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed">
            {t.auth.sessionActiveDesc}
          </p>

          <div className="pt-2 flex flex-col gap-3">
            <a
              href={brandConfig.routes.getStarted}
              className="inline-flex w-full items-center justify-center border border-foreground bg-foreground px-4 py-3 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-background transition-colors duration-[var(--dur-fast)] hover:bg-transparent hover:text-foreground text-center"
            >
              {t.auth.continueToApp}
            </a>

            <div className="grid grid-cols-2 gap-3">
              <a
                href="/"
                className="inline-flex w-full items-center justify-center border border-border px-4 py-3 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground transition-colors duration-[var(--dur-fast)] hover:border-foreground hover:text-foreground text-center"
              >
                {t.auth.backToHome}
              </a>

              <button
                type="button"
                onClick={handleSignOut}
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center border border-border px-4 py-3 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground transition-colors duration-[var(--dur-fast)] hover:border-foreground hover:text-foreground"
              >
                {isSubmitting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : t.auth.signOut}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[480px] border border-border bg-background p-6 md:p-10 shadow-2xl">
      {/* HEADER */}
      <div className="mb-8 flex items-center justify-between border-b border-border pb-4">
        <a href="/" className="transition-opacity hover:opacity-80">
          <BrandLogo size="nav" />
        </a>
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
          {mode === "signup"
            ? t.auth.signUpTitle
            : mode === "forgot"
              ? t.auth.forgotTitle
              : t.auth.signInTitle}
        </span>
      </div>

      {/* ERROR ALERT */}
      {localError && (
        <div className="mb-6 flex items-start gap-2.5 border border-destructive/60 bg-destructive/10 p-3.5 text-xs text-foreground">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
          <span className="leading-relaxed">{getErrorMessage(localError)}</span>
        </div>
      )}

      {/* RESET SUCCESS MESSAGE */}
      {resetSuccess && mode === "forgot" && (
        <div className="mb-6 border border-border bg-muted/30 p-4">
          <div className="flex items-center gap-2 mb-2 text-foreground">
            <CheckCircle2 className="h-4 w-4 text-foreground" />
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] font-medium">
              {t.auth.resetSentTitle}
            </span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">{t.auth.resetSentDesc}</p>
        </div>
      )}

      {/* GOOGLE SSO (Sign in / Sign up modes) */}
      {mode !== "forgot" && (
        <div className="mb-6 space-y-4">
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={isGoogleSubmitting || isSubmitting}
            className="flex w-full items-center justify-center gap-3 border border-border bg-background px-4 py-3 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-foreground transition-colors duration-[var(--dur-fast)] hover:border-foreground hover:bg-muted/30 disabled:opacity-50"
          >
            {isGoogleSubmitting ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
            )}
            <span>{t.auth.continueWithGoogle}</span>
          </button>

          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <span className="relative bg-background px-3 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
              /
            </span>
          </div>
        </div>
      )}

      {/* FORM */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === "signup" && (
          <div>
            <label className="mb-1.5 block font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
              {t.auth.nameLabel}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.auth.namePlaceholder}
              autoComplete="name"
              disabled={isSubmitting || isGoogleSubmitting}
              className="w-full border border-border bg-background px-3.5 py-2.5 font-mono text-[0.8rem] text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-foreground focus:outline-none"
            />
          </div>
        )}

        <div>
          <label className="mb-1.5 block font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
            {t.auth.emailLabel}
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.auth.emailPlaceholder}
            autoComplete="email"
            disabled={isSubmitting || isGoogleSubmitting}
            className="w-full border border-border bg-background px-3.5 py-2.5 font-mono text-[0.8rem] text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-foreground focus:outline-none"
          />
        </div>

        {mode !== "forgot" && (
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="block font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
                {t.auth.passwordLabel}
              </label>
              {mode === "signin" && (
                <button
                  type="button"
                  onClick={() => {
                    setMode("forgot");
                    setLocalError(null);
                  }}
                  className="font-mono text-[0.6rem] tracking-[0.1em] text-muted-foreground transition-colors hover:text-foreground"
                >
                  {t.auth.forgotPasswordPrompt}
                </button>
              )}
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t.auth.passwordPlaceholder}
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
              disabled={isSubmitting || isGoogleSubmitting}
              className="w-full border border-border bg-background px-3.5 py-2.5 font-mono text-[0.8rem] text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-foreground focus:outline-none"
            />
          </div>
        )}

        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting || isGoogleSubmitting}
            className="flex w-full items-center justify-center border border-foreground bg-foreground px-4 py-3 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-background transition-colors duration-[var(--dur-fast)] hover:bg-transparent hover:text-foreground disabled:opacity-50"
          >
            {isSubmitting ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : mode === "signup" ? (
              t.auth.submitSignUp
            ) : mode === "forgot" ? (
              t.auth.submitReset
            ) : (
              t.auth.submitSignIn
            )}
          </button>
        </div>
      </form>

      {/* FOOTER SWITCHERS */}
      <div className="mt-8 border-t border-border pt-4 text-center font-mono text-[0.65rem] tracking-[0.1em] text-muted-foreground">
        {mode === "signup" ? (
          <p>
            {t.auth.haveAccountPrompt}{" "}
            <button
              type="button"
              onClick={() => {
                setMode("signin");
                setLocalError(null);
              }}
              className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-accent"
            >
              {t.auth.signInLink}
            </button>
          </p>
        ) : mode === "signin" ? (
          <p>
            {t.auth.noAccountPrompt}{" "}
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setLocalError(null);
              }}
              className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-accent"
            >
              {t.auth.createAccountLink}
            </button>
          </p>
        ) : (
          <button
            type="button"
            onClick={() => {
              setMode("signin");
              setLocalError(null);
            }}
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            ← {t.auth.backToSignIn}
          </button>
        )}
      </div>
    </div>
  );
}
