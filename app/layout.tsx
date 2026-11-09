import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Cursor } from "./components/cursor";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fabian Menoni",
  description: "Fabian Menoni, développeur web full-stack à Lyon.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={geist.variable}>
      <body className="bg-white text-neutral-900 antialiased">
        {children}
        <Cursor />
      </body>
    </html>
  );
}
