"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { saveScroll } from "./scroll-restore";

// A project's title: its ::after stretches over the whole row, so the row is the link (and the cursor label covers it).
export function ProjectLink({ href, hint, className, children }: { href: string; hint: string; className?: string; children: React.ReactNode }) {
  const page = usePathname() === "/" ? "home" : "projets";
  return (
    <Link
      href={href}
      data-cursor={hint}
      onClick={() => saveScroll(page)}
      className={`${className ?? ""} after:absolute after:inset-0`}
    >
      {children}
    </Link>
  );
}
