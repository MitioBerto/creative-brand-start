/**
 * BRANDLAUNCH — central visual & content configuration.
 * Change identity here, not in components.
 */

export const brandConfig = {
  name: "BRANDLAUNCH",
  /** Swap the wordmark / mark here. Set `src` to use an image logo instead of text. */
  logo: {
    src: null as string | null,
    alt: "BrandLaunch",
    /** favicon lives in public/favicon.ico — replace the file to change it */
    favicon: "/favicon.ico",
  },
  intro: {
    enabled: true,
    /** ms — total intro duration before transition to the landing */
    duration: 1900,
    /** once per session, or every load */
    oncePerSession: true,
  },
  routes: {
    getStarted: "/get-started",
    guided: "/guided",
    personalized: "/personalized",
    signIn: "/auth?mode=signin",
    auth: "/auth",
    pricing: "/pricing",
  },
} as const;

export type Locale = "es" | "en";
export const defaultLocale: Locale = "en";
