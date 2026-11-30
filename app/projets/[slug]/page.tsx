import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AnimatedContent from "../../components/animated-content";
import { getLang } from "../../i18n";
import { Badge, link, projects, slug } from "../../shared";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug: key } = await params;
  const p = projects.find((p) => slug(p.name) === key);
  return { title: p ? `${p.name} · Fabian Menoni` : "Fabian Menoni" };
}

export default async function Projet({ params }: Props) {
  const lang = await getLang();
  const t = (fr: string, en: string) => (lang === "fr" ? fr : en);
  const { slug: key } = await params;
  const i = projects.findIndex((p) => slug(p.name) === key);
  if (i < 0) notFound();
  const p = projects[i];
  const host = new URL(p.href).hostname.replace(/^www\./, "");

  // Each part settles in on its own, one after the other: image, then title, then the presentation.
  return (
    <main className="mx-auto max-w-2xl px-4 pt-[10vh] pb-[12vh] text-[15px] leading-relaxed">
      <AnimatedContent trigger="mount" distance={10} blur={4} duration={1.2}>
        <Link href={`/projets#${slug(p.name)}`} data-cursor={t("Retour aux projets", "Back to projects")} className={`${link} text-sm text-neutral-500`}>
          ← {t("Projets", "Projects")}
        </Link>
      </AnimatedContent>

      <AnimatedContent trigger="mount" delay={0.15} distance={0} scale={1.05} blur={12} duration={1.8} ease="power2.out" className="mt-8">
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-neutral-100 ring-1 ring-black/5">
          {p.image && <Image src={p.image} alt={p.name} fill priority unoptimized sizes="672px" className="object-cover object-top" />}
        </div>
      </AnimatedContent>

      <div className="mt-8 grid gap-10 md:grid-cols-[65fr_35fr] md:items-baseline md:gap-12">
        <AnimatedContent trigger="mount" delay={0.6} distance={16} blur={6} duration={1.4} stagger={0.12}>
          <h1 className="text-xl font-medium tracking-tight">{p.name}</h1>
          <p className="mt-2 text-neutral-600">{lang === "fr" ? p.desc : p.en}</p>
        </AnimatedContent>

        <AnimatedContent trigger="mount" delay={0.9} distance={16} blur={6} duration={1.4} stagger={0.12}>
          <div>
            <p className="text-sm text-neutral-500">{t("Site", "Website")}</p>
            <a href={p.href} target="_blank" rel="noreferrer" data-cursor={t("Ouvrir le site", "Open site")} className={`${link} mt-2 inline-block`}>
              {host}
            </a>
          </div>
          <div className="mt-6">
            <p className="text-sm text-neutral-500">{t("Technologies", "Stack")}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {p.stack.map((id) => (
                <Badge key={id} id={id} />
              ))}
            </div>
          </div>
        </AnimatedContent>
      </div>
    </main>
  );
}
