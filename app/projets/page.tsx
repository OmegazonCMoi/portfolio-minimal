import type { Metadata } from "next";
import Link from "next/link";
import AnimatedContent from "../components/animated-content";
import { ProjectList, link, projects } from "../shared";

export const metadata: Metadata = { title: "Projets · Fabian Menoni" };

export default function Projets() {
  return (
    <main className="mx-auto max-w-lg px-4 pt-[14vh] pb-[12vh] text-[15px] leading-relaxed">
      <AnimatedContent trigger="mount" distance={24} blur={6} stagger={0.08}>
        <Link href="/" className={`${link} text-sm text-neutral-500`}>
          ← Retour
        </Link>
        <h1 className="mt-6 mb-10 text-lg font-medium">Tous les projets</h1>
      </AnimatedContent>
      <ProjectList items={projects} previews />
    </main>
  );
}
