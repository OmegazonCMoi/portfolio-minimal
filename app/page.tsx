import Image from "next/image";
import photo from "../public/fabian.jpg";
import { AllProjectsButton } from "./components/all-projects-button";
import AnimatedContent from "./components/animated-content";
import { HomeScrollRestore } from "./components/home-scroll";
import { Badges, ProjectList, Reveal, Row, Section, link, projects, skills, slug } from "./shared";

const experiences = [
  {
    role: "Développeur Full-Stack",
    org: "Lycée Gabriel Fauré",
    date: "Mars – Mai 2025",
    points: [
      "Développement de projets scolaires avec des technologies modernes.",
      "Mise en place de solutions pour des problèmes réels.",
    ],
  },
  {
    role: "Stagiaire en implémentation et personnalisation d'Odoo",
    org: "Groupe Mermoz",
    date: "Janvier – Mars 2025",
    points: ["Accompagnement de l'intégration d'Odoo.", "Amélioration de l'UX/UI du site web."],
  },
  {
    role: "Stagiaire en refonte digitale et développement web",
    org: "Groupe Mermoz",
    date: "Juin – Juillet 2024",
    points: [
      "Refonte du site web du Groupe Mermoz.",
      "Gestion de la page LinkedIn de l'entreprise.",
      "Réalisation de divers projets internes.",
    ],
  },
  {
    role: "Stagiaire en développement numérique et gestion administrative",
    org: "Herrmann Ultrasons",
    date: "Juin – Juillet 2023",
    points: ["Réalisation d'un site web interne.", "Gestion administrative de l'entreprise."],
  },
];

const otherExperiences = [
  { org: "MK Circuit", date: "2024", role: "Accueil et entretien" },
  { org: "Savoie Pièce Auto", date: "2022", role: "Secrétariat" },
  { org: "Mairie de Scientrier", date: "2022", role: "Photothèque et documents officiels" },
  { org: "Signoud Ménager", date: "2021", role: "Stage" },
  { org: "Imprimerie Uberti-Jourdan", date: "2021", role: "Stage administratif" },
  { org: "DM Peinture", date: "2020", role: "Stage administratif" },
];

const education = [
  {
    title: "Master 1 Informatique",
    detail: "Développement web et applications",
    school: "Université Lumière Lyon 2 (ICOM), Lyon",
    date: "2026 – en cours",
  },
  {
    title: "BUT Informatique",
    detail: "Parcours Développement d'applications",
    school: "IUT d'Annecy",
    date: "2025 – 2026",
  },
  {
    title: "BTS SIO, option SLAM",
    detail: "Solutions logicielles et applications métiers",
    school: "Lycée Gabriel Fauré, Annecy",
    date: "2023 – 2025",
  },
  {
    title: "Bac Pro Gestion et Administration",
    detail: "Gestion administrative et relation client",
    school: "Lycée Sainte Famille, La Roche-sur-Foron",
    date: "2020 – 2023",
  },
];
export default function Home() {
  return (
    <main className="mx-auto max-w-lg px-4 pt-[14vh] pb-[12vh] text-[15px] leading-relaxed">
      <HomeScrollRestore />
      <AnimatedContent trigger="mount" distance={24} blur={6} stagger={0.08}>
        <Image
          src={photo}
          alt="Portrait de Fabian Menoni"
          data-cursor="Salut 👋"
          priority
          sizes="128px"
          placeholder="blur"
          className="mb-6 squircle h-40 w-32 object-cover"
        />
        <h1 className="text-lg font-medium">Fabian Menoni</h1>
        <p className="text-neutral-500">Développeur web full-stack · Lyon, France</p>
        <p className="mt-3 space-x-4 text-sm">
          <a href="mailto:contact@fmenoni.com" data-cursor="M'écrire" className={link}>Email</a>
          <a href="https://github.com/OmegazonCMoi" data-cursor="Découvrir mes projets" target="_blank" rel="noreferrer" className={link}>GitHub</a>
          <a href="https://www.linkedin.com/in/fab-men/" data-cursor="On se connecte ?" target="_blank" rel="noreferrer" className={link}>LinkedIn</a>
          <a href="https://portfolio.fmenoni.com/files/CurriculumVitae.pdf" data-cursor="Ouvrir le CV" target="_blank" rel="noreferrer" className={link}>CV</a>
        </p>

        <div className="mt-10 space-y-4 text-neutral-700">
          <p>
            J&apos;ai 20 ans et je suis passionné par l&apos;informatique, en particulier le
            développement full-stack. Étudiant en Master 1 Informatique à Lyon 2, j&apos;explore
            depuis plusieurs années comment créer des applications web complètes, du front-end au
            back-end, en utilisant des technologies modernes.
          </p>
          <p>
            Ce qui me motive, c&apos;est de résoudre des problèmes complexes et de voir les résultats
            concrets de mon travail. J&apos;aime particulièrement expérimenter avec des frameworks
            comme Next.js et Symfony pour créer des projets innovants et fonctionnels.
          </p>
          <p>
            Je continue à développer mes compétences et à suivre les dernières tendances, toujours
            prêt à relever de nouveaux défis.
          </p>
        </div>
      </AnimatedContent>

      <Section title="Technologies">
        <dl className="space-y-4">
          {skills.map((s) => (
            <Reveal key={s.group}>
              <dt className="text-sm text-neutral-500">{s.group}</dt>
              <dd>
                <Badges items={s.items} />
              </dd>
            </Reveal>
          ))}
        </dl>
      </Section>

      <Section title="Projets">
        <ProjectList items={projects.filter((p) => p.featured)} />
        <Reveal>
          <AllProjectsButton
            cards={projects
              .filter((p) => !p.featured && p.image)
              .map((p) => ({ src: p.image!, alt: p.name, href: `/projets#${slug(p.name)}` }))}
          />
        </Reveal>
      </Section>

      <Section title="Expériences">
        <ul className="space-y-8">
          {experiences.map((e) => (
            <Row key={e.role + e.date} title={e.role} date={e.date}>
              <p className="text-neutral-500">{e.org}</p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-neutral-600 marker:text-neutral-300">
                {e.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </Row>
          ))}
        </ul>
        <Reveal>
          <h3 className="mt-10 mb-3 text-sm text-neutral-500">Autres expériences</h3>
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

      <Section title="Formations">
        <ul className="space-y-6">
          {education.map((f) => (
            <Row key={f.title} title={f.title} date={f.date}>
              <p className="text-neutral-600">{f.detail}</p>
              <p className="text-sm text-neutral-400">{f.school}</p>
            </Row>
          ))}
        </ul>
      </Section>

      <Section title="En dehors du code">
        <Reveal>
          <p className="text-neutral-700">
            L&apos;automobile, pour l&apos;ingénierie et le design. La photographie, pour capturer
            des moments et jouer avec les compositions. Les jeux vidéo, source d&apos;inspiration pour
            les interfaces et l&apos;expérience utilisateur.
          </p>
        </Reveal>
      </Section>

      <Section title="Contact">
        <Reveal stagger={0.08}>
          <p className="text-neutral-700">
            Une question, une proposition, un projet ou envie de collaborer ?
          </p>
          <a href="mailto:contact@fmenoni.com" data-cursor="M'écrire" className={`${link} mt-2 inline-block`}>
            contact@fmenoni.com
          </a>
        </Reveal>
      </Section>

      <footer className="mt-16 text-xs text-neutral-400">© {new Date().getFullYear()} Fabian Menoni</footer>
    </main>
  );
}
