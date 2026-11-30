import Image from "next/image";
import photo from "../public/fabian.jpg";
import { getLang, getTheme } from "./i18n";
import { Preferences } from "./components/preferences";
import { AllProjectsButton } from "./components/all-projects-button";
import AnimatedContent from "./components/animated-content";
import { ScrollRestore } from "./components/scroll-restore";
import { Badges, ProjectList, Reveal, Row, Section, groupEn, link, projects, skills, slug } from "./shared";

export default async function Home() {
  const lang = await getLang();
  const theme = await getTheme();
  const t = (fr: string, en: string) => (lang === "fr" ? fr : en);

  const experiences = [
    {
      role: t("Développeur Full-Stack", "Full-Stack Developer"),
      org: "Lycée Gabriel Fauré",
      date: t("Mars – Mai 2025", "March – May 2025"),
      points: [
        t("Développement de projets scolaires avec des technologies modernes.", "Developing school projects with modern technologies."),
        t("Mise en place de solutions pour des problèmes réels.", "Building solutions to real-world problems."),
      ],
    },
    {
      role: t("Stagiaire en implémentation et personnalisation d'Odoo", "Intern in Odoo implementation and customization"),
      org: "Groupe Mermoz",
      date: t("Janvier – Mars 2025", "January – March 2025"),
      points: [
        t("Accompagnement de l'intégration d'Odoo.", "Supporting the Odoo rollout."),
        t("Amélioration de l'UX/UI du site web.", "Improving the website's UX/UI."),
      ],
    },
    {
      role: t("Stagiaire en refonte digitale et développement web", "Intern in digital redesign and web development"),
      org: "Groupe Mermoz",
      date: t("Juin – Juillet 2024", "June – July 2024"),
      points: [
        t("Refonte du site web du Groupe Mermoz.", "Redesigning the Groupe Mermoz website."),
        t("Gestion de la page LinkedIn de l'entreprise.", "Managing the company's LinkedIn page."),
        t("Réalisation de divers projets internes.", "Delivering various internal projects."),
      ],
    },
    {
      role: t("Stagiaire en développement numérique et gestion administrative", "Intern in digital development and administrative management"),
      org: "Herrmann Ultrasons",
      date: t("Juin – Juillet 2023", "June – July 2023"),
      points: [
        t("Réalisation d'un site web interne.", "Building an internal website."),
        t("Gestion administrative de l'entreprise.", "Handling the company's administrative tasks."),
      ],
    },
  ];

  const otherExperiences = [
    { org: "MK Circuit", date: "2024", role: t("Accueil et entretien", "Reception and maintenance") },
    { org: "Savoie Pièce Auto", date: "2022", role: t("Secrétariat", "Secretarial work") },
    { org: "Mairie de Scientrier", date: "2022", role: t("Photothèque et documents officiels", "Photo library and official documents") },
    { org: "Signoud Ménager", date: "2021", role: t("Stage", "Internship") },
    { org: "Imprimerie Uberti-Jourdan", date: "2021", role: t("Stage administratif", "Administrative internship") },
    { org: "DM Peinture", date: "2020", role: t("Stage administratif", "Administrative internship") },
  ];

  const education = [
    {
      title: t("Master 1 Informatique", "Master's 1 in Computer Science"),
      detail: t("Développement web et applications", "Web and application development"),
      school: "Université Lumière Lyon 2 (ICOM), Lyon",
      date: t("2026 – en cours", "2026 – present"),
    },
    {
      title: t("BUT Informatique", "BUT in Computer Science"),
      detail: t("Parcours Développement d'applications", "Application development track"),
      school: t("IUT d'Annecy", "IUT of Annecy"),
      date: "2025 – 2026",
    },
    {
      title: t("BTS SIO, option SLAM", "BTS SIO, SLAM option"),
      detail: t("Solutions logicielles et applications métiers", "Software solutions and business applications"),
      school: t("Lycée Gabriel Fauré, Annecy", "Lycée Gabriel Fauré, Annecy"),
      date: "2023 – 2025",
    },
    {
      title: t("Bac Pro Gestion et Administration", "Vocational Baccalaureate in Management and Administration"),
      detail: t("Gestion administrative et relation client", "Administrative management and customer relations"),
      school: "Lycée Sainte Famille, La Roche-sur-Foron",
      date: "2020 – 2023",
    },
  ];

  return (
    <>
    {/* outside <main>: its filter, while it fades on a language switch, would stop `fixed` from meaning the window */}
    <Preferences lang={lang} theme={theme} />
    <main className="mx-auto max-w-lg px-4 pt-[14vh] pb-[12vh] text-[15px] leading-relaxed">
      <ScrollRestore id="home" />
      <AnimatedContent trigger="mount" distance={24} blur={6} stagger={0.12}>
        <div className="mb-6">
          <Image
            src={photo}
            alt={t("Portrait de Fabian Menoni", "Portrait of Fabian Menoni")}
            data-cursor={t("Salut 👋", "Hi 👋")}
            priority
            sizes="128px"
            placeholder="blur"
            className="squircle h-40 w-32 object-cover"
          />
        </div>
        <h1 className="text-lg font-medium">Fabian Menoni</h1>
        <p className="text-neutral-500">{t("Développeur web full-stack", "Full-stack web developer")} · Lyon, France</p>
        <p className="mt-3 space-x-4 text-sm">
          <a href="mailto:contact@fmenoni.com" data-cursor={t("M'écrire", "Write to me")} className={link}>Email</a>
          <a href="https://github.com/OmegazonCMoi" data-cursor={t("Découvrir mes projets", "See my projects")} target="_blank" rel="noreferrer" className={link}>GitHub</a>
          <a href="https://www.linkedin.com/in/fab-men/" data-cursor={t("On se connecte ?", "Let's connect?")} target="_blank" rel="noreferrer" className={link}>LinkedIn</a>
          <a href="https://portfolio.fmenoni.com/files/CurriculumVitae.pdf" data-cursor={t("Ouvrir le CV", "Open my résumé")} target="_blank" rel="noreferrer" className={link}>CV</a>
        </p>

        <div className="mt-10 space-y-4 text-neutral-700">
          <p>
            {t(
              "J'ai 20 ans et je suis passionné par l'informatique, en particulier le développement full-stack. Étudiant en Master 1 Informatique à Lyon 2, j'explore depuis plusieurs années comment créer des applications web complètes, du front-end au back-end, en utilisant des technologies modernes.",
              "I'm 20 and passionate about computer science, especially full-stack development. A Master's student in Computer Science at Lyon 2, I've spent several years exploring how to build complete web applications, from front-end to back-end, using modern technologies.",
            )}
          </p>
          <p>
            {t(
              "Ce qui me motive, c'est de résoudre des problèmes complexes et de voir les résultats concrets de mon travail. J'aime particulièrement expérimenter avec des frameworks comme Next.js et Symfony pour créer des projets innovants et fonctionnels.",
              "What drives me is solving complex problems and seeing the concrete results of my work. I particularly enjoy experimenting with frameworks like Next.js and Symfony to build innovative, functional projects.",
            )}
          </p>
          <p>
            {t(
              "Je continue à développer mes compétences et à suivre les dernières tendances, toujours prêt à relever de nouveaux défis.",
              "I keep developing my skills and following the latest trends, always ready to take on new challenges.",
            )}
          </p>
        </div>
      </AnimatedContent>

      <Section title="Technologies">
        <dl className="space-y-4">
          {skills.map((s) => (
            <Reveal key={s.group}>
              <dt className="text-sm text-neutral-500">{t(s.group, groupEn[s.group] ?? s.group)}</dt>
              <dd>
                <Badges items={s.items} />
              </dd>
            </Reveal>
          ))}
        </dl>
      </Section>

      <Section title={t("Projets", "Projects")}>
        <ProjectList items={projects.filter((p) => p.featured && !p.homeHidden)} lang={lang} />
        <Reveal>
          <AllProjectsButton
            label={t("Voir tous les projets", "See all projects")}
            hint={t("Voir le projet", "View project")}
            cards={projects
              .filter((p) => !p.featured && !p.homeHidden && p.image)
              .map((p) => ({ src: p.image!, alt: p.name, href: `/projets#${slug(p.name)}` }))}
          />
        </Reveal>
      </Section>

      <Section title={t("Expériences", "Experience")}>
        <ul className="space-y-8">
          {experiences.map((e, n) => (
            <Row key={n} title={e.role} date={e.date}>
              <p className="text-neutral-500">{e.org}</p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-neutral-600 marker:text-neutral-300">
                {e.points.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </Row>
          ))}
        </ul>
        <Reveal>
          <h3 className="mt-10 mb-3 text-sm text-neutral-500">{t("Autres expériences", "Other experience")}</h3>
        </Reveal>
        <ul className="space-y-1 text-sm">
          {otherExperiences.map((e) => (
            <li key={e.org}>
              <Reveal className="flex justify-between gap-4" distance={12}>
                <span>
                  {e.org} <span className="text-neutral-400">· {e.role}</span>
                </span>
                <span className="text-neutral-400 tabular-nums">{e.date}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t("Formations", "Education")}>
        <ul className="space-y-6">
          {education.map((f, n) => (
            <Row key={n} title={f.title} date={f.date}>
              <p className="text-neutral-600">{f.detail}</p>
              <p className="text-sm text-neutral-400">{f.school}</p>
            </Row>
          ))}
        </ul>
      </Section>

      <Section title={t("En dehors du code", "Beyond code")}>
        <Reveal>
          <p className="text-neutral-700">
            {t(
              "L'automobile, pour l'ingénierie et le design. La photographie, pour capturer des moments et jouer avec les compositions. Les jeux vidéo, source d'inspiration pour les interfaces et l'expérience utilisateur.",
              "Cars, for the engineering and design. Photography, to capture moments and play with composition. Video games, a source of inspiration for interfaces and user experience.",
            )}
          </p>
        </Reveal>
      </Section>

      <Section title="Contact">
        <Reveal stagger={0.08}>
          <p className="text-neutral-700">
            {t("Une question, une proposition, un projet ou envie de collaborer ?", "A question, a proposal, a project or just want to collaborate?")}
          </p>
          <a href="mailto:contact@fmenoni.com" data-cursor="M'écrire" className={`${link} mt-2 inline-block`}>
            contact@fmenoni.com
          </a>
        </Reveal>
      </Section>

      <footer className="mt-16 text-xs text-neutral-400">© {new Date().getFullYear()} Fabian Menoni</footer>
    </main>
    </>
  );
}
