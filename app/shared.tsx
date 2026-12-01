import * as si from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import AnimatedContent from "./components/animated-content";
import { PreviewItem } from "./components/preview-item";
import { ProjectLink } from "./components/project-link";

export const tech = {
  next: { label: "Next.js", icon: si.siNextdotjs },
  react: { label: "React", icon: si.siReact },
  ts: { label: "TypeScript", icon: si.siTypescript },
  js: { label: "JavaScript", icon: si.siJavascript },
  tailwind: { label: "Tailwind CSS", icon: si.siTailwindcss },
  html: { label: "HTML", icon: si.siHtml5 },
  css: { label: "CSS", icon: si.siCss },
  vite: { label: "Vite", icon: si.siVite },
  shadcn: { label: "shadcn/ui", icon: si.siShadcnui },
  radix: { label: "Radix UI", icon: si.siRadixui },
  motion: { label: "Framer Motion", icon: si.siFramer },
  gsap: { label: "GSAP", icon: si.siGreensock },
  three: { label: "Three.js", icon: si.siThreedotjs },
  query: { label: "TanStack Query", icon: si.siReactquery },
  bootstrap: { label: "Bootstrap", icon: si.siBootstrap },
  jquery: { label: "jQuery", icon: si.siJquery },
  lucide: { label: "Lucide", icon: si.siLucide },
  symfony: { label: "Symfony", icon: si.siSymfony },
  php: { label: "PHP", icon: si.siPhp },
  laravel: { label: "Laravel", icon: si.siLaravel },
  doctrine: { label: "Doctrine", icon: si.siDoctrine },
  node: { label: "Node.js", icon: si.siNodedotjs },
  express: { label: "Express", icon: si.siExpress },
  python: { label: "Python", icon: si.siPython },
  // simple-icons only ships OpenJDK now, not the Java cup
  java: { label: "Java", icon: { title: "Java", slug: "java", hex: "E76F00", source: "", path: "M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0-.001-8.216 2.051-4.292 6.573M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.776-.892 3.776-.892M17.116 17.584c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0-.001.07-.062.09-.118M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832-.001 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.19-7.627M9.734 23.924c4.322.277 10.959-.153 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0-.001.553.457 3.393.639" } as SimpleIcon },
  cpp: { label: "C++", icon: si.siCplusplus },
  dotnet: { label: ".NET", icon: si.siDotnet },
  graphql: { label: "GraphQL", icon: si.siGraphql },
  prisma: { label: "Prisma", icon: si.siPrisma },
  betterauth: { label: "Better Auth", icon: si.siBetterauth },
  stripe: { label: "Stripe", icon: si.siStripe },
  resend: { label: "Resend", icon: si.siResend },
  sql: { label: "SQL", icon: si.siSqlite },
  postgres: { label: "PostgreSQL", icon: si.siPostgresql },
  mysql: { label: "MySQL", icon: si.siMysql },
  sqlite: { label: "SQLite", icon: si.siSqlite },
  mongodb: { label: "MongoDB", icon: si.siMongodb },
  supabase: { label: "Supabase", icon: si.siSupabase },
  firebase: { label: "Firebase", icon: si.siFirebase },
  redis: { label: "Redis", icon: si.siRedis },
  neon: { label: "Neon", icon: si.siNeon },
  upstash: { label: "Upstash", icon: si.siUpstash },
  vercel: { label: "Vercel", icon: si.siVercel },
  netlify: { label: "Netlify", icon: si.siNetlify },
  cloudflare: { label: "Cloudflare", icon: si.siCloudflare },
  docker: { label: "Docker", icon: si.siDocker },
  actions: { label: "GitHub Actions", icon: si.siGithubactions },
  sentry: { label: "Sentry", icon: si.siSentry },
  linux: { label: "Linux", icon: si.siLinux },
  ubuntu: { label: "Ubuntu", icon: si.siUbuntu },
  expo: { label: "Expo", icon: si.siExpo },
  swift: { label: "Swift", icon: si.siSwift },
  kotlin: { label: "Kotlin", icon: si.siKotlin },
  git: { label: "Git", icon: si.siGit },
  github: { label: "GitHub", icon: si.siGithub },
  gitlab: { label: "GitLab", icon: si.siGitlab },
  npm: { label: "npm", icon: si.siNpm },
  pnpm: { label: "pnpm", icon: si.siPnpm },
  composer: { label: "Composer", icon: si.siComposer },
  webpack: { label: "Webpack", icon: si.siWebpack },
  eslint: { label: "ESLint", icon: si.siEslint },
  prettier: { label: "Prettier", icon: si.siPrettier },
  postman: { label: "Postman", icon: si.siPostman },
  bash: { label: "Bash", icon: si.siGnubash },
  markdown: { label: "Markdown", icon: si.siMarkdown },
  figma: { label: "Figma", icon: si.siFigma },
  notion: { label: "Notion", icon: si.siNotion },
  linear: { label: "Linear", icon: si.siLinear },
  claude: { label: "Claude", icon: si.siClaude },
  macos: { label: "macOS", icon: si.siMacos },
  // simple-icons no longer ships a Windows logo
  windows: {
    label: "Windows",
    icon: { title: "Windows", slug: "windows", hex: "0078D4", source: "", path: "M0 0h11.4v11.4H0zM12.6 0H24v11.4H12.6zM0 12.6h11.4V24H0zM12.6 12.6H24V24H12.6z" } as SimpleIcon,
  },
  wix: { label: "Wix", icon: si.siWix },
  wordpress: { label: "WordPress", icon: si.siWordpress },
  odoo: { label: "Odoo", icon: si.siOdoo },
} satisfies Record<string, { label: string; icon: SimpleIcon }>;

export type Tech = keyof typeof tech;

export const skills: { group: string; items: Tech[] }[] = [
  {
    group: "Frontend",
    items: ["next", "react", "ts", "js", "tailwind", "html", "css", "vite", "shadcn", "radix", "motion", "gsap", "three", "query", "bootstrap", "jquery", "lucide"],
  },
  {
    group: "Backend",
    items: ["symfony", "php", "laravel", "doctrine", "node", "express", "python", "java", "cpp", "dotnet", "graphql", "prisma", "betterauth", "stripe", "resend"],
  },
  { group: "Bases de données", items: ["postgres", "mysql", "sqlite", "mongodb", "supabase", "firebase", "redis", "neon", "upstash"] },
  { group: "Déploiement", items: ["vercel", "netlify", "cloudflare", "docker", "actions", "sentry", "ubuntu"] },
  { group: "Mobile", items: ["expo", "swift", "kotlin", "java"] },
  {
    group: "Outils",
    items: ["git", "github", "gitlab", "npm", "pnpm", "composer", "webpack", "eslint", "prettier", "postman", "bash", "markdown", "figma", "notion", "linear", "claude", "macos", "windows", "linux"],
  },
  { group: "CMS & ERP", items: ["wix", "wordpress", "odoo"] },
];

export const kindEn: Record<string, string> = { Personnel: "Personal", Professionnel: "Professional", Scolaire: "School" };
export const groupEn: Record<string, string> = { "Bases de données": "Databases", Déploiement: "Deployment", Outils: "Tools" };

export const projects: {
  name: string;
  href: string;
  kind: string;
  desc: string;
  en: string;
  stack: Tech[];
  image?: string;
  featured?: boolean;
  // kept on /projets, left out of the home page
  homeHidden?: boolean;
}[] = [
  {
    name: "Plume",
    image: "/projects/plume.jpg",
    featured: true,
    href: "https://helloplume.app",
    kind: "Personnel",
    desc: "Un client mail à deux interfaces : classique (dossiers, liste, lecture) ou en conversations façon messagerie. Web et mobile.",
    en: "A mail client with two interfaces: classic (folders, list, reading) or messaging-style conversations. Web and mobile.",
    stack: ["next", "react", "ts", "tailwind", "supabase", "upstash", "expo"],
  },
  {
    name: "Mivyn",
    image: "/projects/mivyn.jpg",
    featured: true,
    href: "https://getmivyn.app",
    kind: "Personnel",
    desc: "Rassemble Spotify, Apple Music et Deezer dans un lecteur unique avec une vraie platine vinyle. Playlists, albums et titres likés dans une seule bibliothèque.",
    en: "Brings Spotify, Apple Music and Deezer together in a single player with a real vinyl turntable. Playlists, albums and liked tracks in one library.",
    stack: ["next", "react", "ts", "tailwind", "vercel"],
  },
  {
    name: "Minimalist Projects",
    image: "/projects/minimalist.jpg",
    featured: true,
    href: "https://my-projects-fabmen.vercel.app",
    kind: "Personnel",
    desc: "Un site qui regroupe de petits projets minimalistes.",
    en: "A site gathering small minimalist projects.",
    stack: ["next", "ts", "tailwind", "vercel"],
  },
  {
    name: "FMenoni",
    image: "/projects/fmenoni.jpg",
    href: "https://fmenoni.com",
    kind: "Personnel",
    desc: "Le site de ma société de développement web.",
    en: "The website of my web development company.",
    stack: ["next", "ts", "tailwind", "vercel"],
  },
  {
    name: "Groupe Mermoz",
    homeHidden: true,
    image: "/projects/mermoz.jpg",
    href: "https://www.groupe-mermoz.fr/",
    kind: "Professionnel",
    desc: "Site vitrine réalisé pendant mon stage de 2 mois chez Groupe Mermoz.",
    en: "Showcase website built during my 2-month internship at Groupe Mermoz.",
    stack: ["wix"],
  },
  {
    name: "Excel Formatter",
    image: "/projects/formatter.jpg",
    href: "https://converter-ten-delta.vercel.app/",
    kind: "Professionnel",
    desc: "Un outil pour formater des numéros de téléphone dans Excel.",
    en: "A tool to format phone numbers in Excel.",
    stack: ["next", "ts", "tailwind", "vercel"],
  },
  {
    name: "Excel to JSON",
    image: "/projects/exceljson.jpg",
    href: "https://excel-to-json-pi.vercel.app/",
    kind: "Professionnel",
    desc: "Un outil pour convertir des fichiers Excel en JSON.",
    en: "A tool to convert Excel files to JSON.",
    stack: ["next", "ts", "tailwind", "vercel"],
  },
  {
    name: "Forum Cybersécurité",
    image: "/projects/forum.jpg",
    href: "https://fcb25.vercel.app/",
    kind: "Scolaire",
    desc: "Le site du forum de cybersécurité.",
    en: "The cybersecurity forum website.",
    stack: ["next", "tailwind"],
  },
];

export const link =
  "underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-current";

const isNeutral = (hex: string) => {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return Math.max(r, g, b) - Math.min(r, g, b) < 24 && (r + g + b < 3 * 70 || r + g + b > 3 * 230);
};

export function Badge({ id }: { id: Tech }) {
  const { label, icon } = tech[id];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-neutral-200 px-2 py-0.5 text-xs text-neutral-600">
      {/* black and white brand icons (Next.js, Better Auth) take the text colour, so they show on either theme */}
      <svg viewBox="0 0 24 24" className="size-3" fill={isNeutral(icon.hex) ? "currentColor" : `#${icon.hex}`} aria-hidden>
        <path d={icon.path} />
      </svg>
      {label}
    </span>
  );
}

export function Badges({ items }: { items: Tech[] }) {
  return (
    <Reveal className="mt-2 flex flex-wrap gap-1.5" distance={10} blur={0} stagger={0.03}>
      {items.map((t) => (
        <Badge key={t} id={t} />
      ))}
    </Reveal>
  );
}

// Each element reveals on its own as it scrolls into view, and hides again when scrolled back above it.
export function Reveal(props: React.ComponentProps<typeof AnimatedContent>) {
  return <AnimatedContent distance={24} blur={6} once={false} {...props} />;
}

export function Section({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="mt-16">
      <Reveal>
        <h2 className="mb-6 text-xs tracking-widest text-neutral-400 uppercase">{title}</h2>
      </Reveal>
      {children}
    </section>
  );
}

export function Row({
  id,
  title,
  date,
  children,
  preview,
}: {
  id?: string;
  title: React.ReactNode;
  date: React.ReactNode;
  children?: React.ReactNode;
  preview?: { src: string; alt: string };
}) {
  const content = (
    <Reveal>
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-medium">{title}</span>
        <span className="shrink-0 text-xs text-neutral-400 tabular-nums">{date}</span>
      </div>
      {children}
    </Reveal>
  );
  return preview ? (
    <PreviewItem id={id} {...preview}>
      {content}
    </PreviewItem>
  ) : (
    <li id={id} className="relative scroll-mt-24">
      {content}
    </li>
  );
}


// "Forum Cybersécurité" -> "forum-cybersecurite", used as the project's anchor on /projets
export function slug(name: string) {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function ProjectList({ items, lang, previews = false }: { items: typeof projects; lang: "fr" | "en"; previews?: boolean }) {
  return (
    <ul className="space-y-8">
      {items.map((p) => (
        <Row
          key={p.name}
          id={slug(p.name)}
          title={
            <ProjectLink href={`/projets/${slug(p.name)}`} hint={lang === "fr" ? "Voir le projet" : "View project"} className={link}>
              {p.name}
            </ProjectLink>
          }
          date={lang === "fr" ? p.kind : (kindEn[p.kind] ?? p.kind)}
          preview={previews && p.image ? { src: p.image, alt: p.name } : undefined}
        >
          <p className="text-neutral-600">{lang === "fr" ? p.desc : p.en}</p>
          <Badges items={p.stack} />
        </Row>
      ))}
    </ul>
  );
}
