import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Cursor } from "./components/cursor";
import { getLang, getTheme } from "./i18n";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const fr = (await getLang()) === "fr";
  return {
    title: "Fabian Menoni",
    description: fr ? "Fabian Menoni, développeur web full-stack à Lyon." : "Fabian Menoni, full-stack web developer in Lyon, France.",
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={await getLang()} className={`${geist.variable}${(await getTheme()) === "dark" ? " dark" : ""}`}>
      <body className="bg-white text-neutral-900 antialiased">
        {children}
        <Cursor />
      </body>
    </html>
  );
}
