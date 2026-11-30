import { cookies, headers } from "next/headers";

export type Lang = "fr" | "en";

// The visitor's language: the one they picked with the button (cookie), else the browser's first preferred language
// (French stays the default when it sends none, or something else than French or English leads to English).
export async function getLang(): Promise<Lang> {
  const picked = (await cookies()).get("lang")?.value;
  if (picked === "fr" || picked === "en") return picked;
  const preferred = (await headers()).get("accept-language")?.split(",")[0].trim().toLowerCase();
  return !preferred || preferred.startsWith("fr") ? "fr" : "en";
}

export type Theme = "light" | "dark";

// The visitor's theme, set by the button under the links on the home page (components/preferences.tsx).
export async function getTheme(): Promise<Theme> {
  return (await cookies()).get("theme")?.value === "dark" ? "dark" : "light";
}
