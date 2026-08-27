import { useEffect, useState } from "react";
import { brandConfig } from "@/config/brand";
import { BrandLogo } from "./BrandLogo";

const SESSION_KEY = "brandlaunch.intro.seen";

export function Intro() {
  const [phase, setPhase] = useState<"hidden" | "playing" | "leaving">("hidden");

  useEffect(() => {
    if (!brandConfig.intro.enabled) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    if (brandConfig.intro.oncePerSession && sessionStorage.getItem(SESSION_KEY)) return;

    sessionStorage.setItem(SESSION_KEY, "1");
    setPhase("playing");
    document.body.style.overflow = "hidden";

    const leave = window.setTimeout(() => setPhase("leaving"), brandConfig.intro.duration);
    const done = window.setTimeout(() => {
      setPhase("hidden");
      document.body.style.overflow = "";
    }, brandConfig.intro.duration + 900);

    return () => {
      window.clearTimeout(leave);
      window.clearTimeout(done);
      document.body.style.overflow = "";
    };
  }, []);

  if (phase === "hidden") return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-50 grid place-items-center bg-background transition-opacity duration-[900ms] ease-[var(--ease-brand)] ${
        phase === "leaving" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div
        className={`transition-opacity duration-[650ms] ease-[var(--ease-brand)] ${
          phase === "leaving" ? "opacity-0" : "opacity-100"
        }`}
      >
        <BrandLogo size="intro" />
      </div>
    </div>
  );
}
