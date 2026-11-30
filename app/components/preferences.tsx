"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

const BUTTON = "cursor-pointer text-neutral-500 transition-colors hover:text-neutral-900";
const YEAR = 60 * 60 * 24 * 365;

// Text-only buttons for the language and the theme. Both are cookies read by the server (see i18n.ts), so the page
// renders in the right language and theme from the first byte; the class on <html> is flipped here to switch at once.
export function Preferences({ lang, theme: initial }: { lang: "fr" | "en"; theme: "light" | "dark" }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [theme, setTheme] = useState(initial);
  // html[data-switching] fades the page out (globals.css); the new language is fetched once it is gone, and the page
  // fades back in when it has arrived: the text lengths differ, so the content below jumps, unseen
  useEffect(() => {
    if (!pending) document.documentElement.removeAttribute("data-switching");
  }, [pending]);
  const fr = lang === "fr";
  const dark = theme === "dark";

  return (
    <div className="fixed top-5 right-5 z-40 flex gap-4 text-sm">
      <button
        type="button"
        lang={fr ? "en" : "fr"}
        data-cursor={fr ? "Switch to English" : "Passer en français"}
        className={BUTTON}
        onClick={() => {
          const next = fr ? "en" : "fr";
          document.cookie = `lang=${next}; path=/; max-age=${YEAR}; samesite=lax`;
          document.documentElement.lang = next;
          if (matchMedia("(prefers-reduced-motion: reduce)").matches) return router.refresh();
          document.documentElement.setAttribute("data-switching", "");
          setTimeout(() => start(() => router.refresh()), 220);
        }}
      >
        {fr ? "English" : "Français"}
      </button>
      <button
        type="button"
        data-cursor={dark ? (fr ? "Passer en clair" : "Switch to light") : fr ? "Passer en sombre" : "Switch to dark"}
        className={BUTTON}
        onClick={() => {
          const next = dark ? "light" : "dark";
          document.cookie = `theme=${next}; path=/; max-age=${YEAR}; samesite=lax`;
          document.documentElement.classList.toggle("dark", next === "dark");
          setTheme(next);
        }}
      >
        {dark ? (fr ? "Mode clair" : "Light mode") : fr ? "Mode sombre" : "Dark mode"}
      </button>
    </div>
  );
}
