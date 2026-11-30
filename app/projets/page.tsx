import type { Metadata } from "next";
import Link from "next/link";
import AnimatedContent from "../components/animated-content";
import { ScrollRestore } from "../components/scroll-restore";
import { ProjectList, link, projects } from "../shared";

import { getLang } from "../i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getLang()) === "fr" ? "Projets · Fabian Menoni" : "Projects · Fabian Menoni" };
}

export default async function Projets() {
  const lang = await getLang();
  return (
    <main className="mx-auto max-w-lg px-4 pt-[14vh] pb-[12vh] text-[15px] leading-relaxed">
      <ScrollRestore id="projets" />
      <AnimatedContent trigger="mount" distance={24} blur={6} stagger={0.12}>
        <Link href="/" className={`${link} text-sm text-neutral-500`}>
          ← {lang === "fr" ? "Retour" : "Back"}
        </Link>
        <h1 className="mt-6 mb-10 text-lg font-medium">{lang === "fr" ? "Tous les projets" : "All projects"}</h1>
      </AnimatedContent>
      <ProjectList items={projects} lang={lang} previews />
    </main>
  );
}
