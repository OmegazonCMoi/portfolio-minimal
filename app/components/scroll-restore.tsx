"use client";

import { useLayoutEffect } from "react";

// One saved position per list page ("home", "projets"), each put back when the visitor returns to that same page.
const keyOf = (id: string) => `${id}-scroll`;

// Scroll position being restored on this page view, read by AnimatedContent to skip what was already seen.
let restoreY: number | null = null;
export const getRestoreY = () => restoreY;

// Top of the screen the visitor is about to see on page entry: the restored position, the #anchor being opened, or the
// top of the page (not window.scrollY: during a client navigation it still holds the previous page's scroll).
export function getEntryViewTop() {
  if (restoreY !== null) return restoreY;
  const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target) return target.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(target).scrollMarginTop) || 0);
  return 0;
}

// Called when leaving a list page (home or /projets) for a project or the list.
export function saveScroll(id: string) {
  try {
    sessionStorage.setItem(keyOf(id), String(window.scrollY));
  } catch {}
}

// Puts the visitor back where they were on this page, whether they come back with the browser or the "Retour" link.
// Must render before the animated content: its layout effect has to set restoreY before theirs run.
export function ScrollRestore({ id }: { id: string }) {
  useLayoutEffect(() => {
    let y: string | null = null;
    try {
      y = sessionStorage.getItem(keyOf(id));
    } catch {}
    if (y === null) return;
    const top = Number(y);
    restoreY = top;
    const restore = () => window.scrollTo({ top, behavior: "instant" });
    // Scroll again on the next frames: Next.js and ScrollTrigger can still move the page right after mount.
    // The key is only removed once done, so React's dev double-mount doesn't consume it on the first pass.
    const frame = requestAnimationFrame(restore);
    const timer = setTimeout(() => {
      restore();
      restoreY = null;
      try {
        sessionStorage.removeItem(keyOf(id));
      } catch {}
    }, 120);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      restoreY = null;
    };
  }, [id]);
  return null;
}
