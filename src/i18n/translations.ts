import type { Locale } from "@/config/brand";

export const translations = {
  en: {
    nav: { pricing: "Pricing", signIn: "Sign in", getStarted: "Get started" },
    hero: {
      line: "BUILD YOUR BRAND.",
      sub: "Turn an idea into something real.",
      getStarted: "GET STARTED",
      signIn: "SIGN IN",
    },
    concept: {
      titleA: "FROM IDEA",
      titleB: "TO BRAND.",
      body: "Define your identity. Develop your products. Build your launch.",
    },
    idea: {
      titleA: "YOUR IDEA.",
      titleB: "YOUR BRAND.",
      body: "Guidance when you need direction. AI when you need someone to think with.",
    },
    cta: { title: "BUILD SOMETHING REAL.", action: "GET STARTED" },
    footer: { rights: "© BrandLaunch" },
    meta: {
      title: "BrandLaunch — Build your clothing brand from zero",
      description:
        "BrandLaunch turns a clothing idea into a real brand: identity, product and launch, step by step.",
    },
  },
  es: {
    nav: { pricing: "Precios", signIn: "Iniciar sesión", getStarted: "Empezar" },
    hero: {
      line: "CONSTRUYE TU MARCA.",
      sub: "Convierte una idea en algo real.",
      getStarted: "EMPEZAR",
      signIn: "INICIAR SESIÓN",
    },
    concept: {
      titleA: "DE LA IDEA",
      titleB: "A LA MARCA.",
      body: "Define tu identidad. Desarrolla tus productos. Construye tu lanzamiento.",
    },
    idea: {
      titleA: "TU IDEA.",
      titleB: "TU MARCA.",
      body: "Orientación cuando necesitas dirección. IA cuando necesitas a alguien que te ayude a pensar.",
    },
    cta: { title: "CONSTRUYE ALGO REAL.", action: "EMPEZAR" },
    footer: { rights: "© BrandLaunch" },
    meta: {
      title: "BrandLaunch — Construye tu marca de ropa desde cero",
      description:
        "BrandLaunch convierte una idea de ropa en una marca real: identidad, producto y lanzamiento, paso a paso.",
    },
  },
} satisfies Record<Locale, unknown>;

export type Dictionary = (typeof translations)["en"];
