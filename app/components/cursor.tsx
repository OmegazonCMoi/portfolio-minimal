"use client";

import type { CSSProperties } from "react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

// Grace period before the label hides, so moving straight to the next link morphs the label instead.
const HIDE_DELAY = 120;

// way: unit vector of the pointer's heading, quick: fast pass down a list (see move)
type Label = { text: string; prev: string; id: number; visible: boolean; way: { x: number; y: number }; quick: boolean };

// Figma-style cursor: the rounded triangle is the real system cursor (an image set in globals.css: zero latency, unlike
// a hidden cursor redrawn in the DOM), and this draws the label taken from the nearest [data-cursor] element beside it.
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [label, setLabel] = useState<Label>({ text: "", prev: "", id: 0, visible: false, way: { x: 0, y: 1 }, quick: false });
  const [width, setWidth] = useState<number>();

  useEffect(() => {
    // touch screens keep their native behaviour
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = ref.current!;
    const root = document.documentElement;
    root.classList.add("custom-cursor");
    let current = "";
    // Which way the pointer last went (a unit vector, down at first): the words change along it.
    let heading = { x: 0, y: 1 };
    let px = 0;
    let py = 0;
    let lastMorph = 0;
    // Blended with the last heading so one stray pixel doesn't turn it; opposite headings cancel out, the new one wins.
    const steer = (e: PointerEvent) => {
      const dx = e.clientX - px;
      const dy = e.clientY - py;
      px = e.clientX;
      py = e.clientY;
      const length = Math.hypot(dx, dy);
      if (length < 1) return;
      const mx = heading.x * 0.5 + (dx / length) * 0.5;
      const my = heading.y * 0.5 + (dy / length) * 0.5;
      const size = Math.hypot(mx, my);
      heading = size < 0.2 ? { x: dx / length, y: dy / length } : { x: mx / size, y: my / size };
    };
    let hideTimer: ReturnType<typeof setTimeout> | undefined;

    const place = (e: PointerEvent) => {
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      el.style.opacity = "1";
    };
    const move = (e: PointerEvent) => {
      steer(e);
      const text = (e.target as Element).closest?.("[data-cursor]")?.getAttribute("data-cursor") ?? "";
      if (text) {
        clearTimeout(hideTimer);
        hideTimer = undefined;
        if (text === current) return;
        current = text;
        // morph from the old text only when the label is still on screen
        // vertical heading, label after label within 300ms: a quick change, so each is seen in passing
        const now = performance.now();
        const quick = Math.abs(heading.x) < 0.5 && now - lastMorph < 300;
        lastMorph = now;
        const way = heading;
        setLabel((l) => ({ text, prev: l.visible ? l.text : "", id: l.id + 1, visible: true, way, quick }));
      } else if (current && !hideTimer) {
        hideTimer = setTimeout(() => {
          current = "";
          hideTimer = undefined;
          setLabel((l) => ({ ...l, visible: false }));
        }, HIDE_DELAY);
      }
    };
    const hide = () => (el.style.opacity = "0");
    const down = () => root.classList.add("cursor-pressed");
    const up = () => root.classList.remove("cursor-pressed");

    // shortcut: pointerrawupdate is Chromium-only, other browsers fall back to pointermove for position
    const raw = "onpointerrawupdate" in window;
    window.addEventListener(raw ? "pointerrawupdate" : "pointermove", place as EventListener);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    root.addEventListener("mouseleave", hide);
    return () => {
      clearTimeout(hideTimer);
      root.classList.remove("custom-cursor", "cursor-pressed");
      window.removeEventListener(raw ? "pointerrawupdate" : "pointermove", place as EventListener);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      root.removeEventListener("mouseleave", hide);
    };
  }, []);

  // the pill gets an explicit width so it can animate between texts of different lengths
  useLayoutEffect(() => {
    if (textRef.current) setWidth(textRef.current.offsetWidth + 16);
  }, [label.text]);

  const vars = { "--dx": label.way.x, "--dy": label.way.y, "--out": label.quick ? 12 : 18, "--in": label.quick ? 14 : 20 } as CSSProperties;

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[100] opacity-0 transition-opacity duration-300 will-change-transform"
    >
      <span
        style={{ width }}
        className={`absolute top-[22px] left-[18px] block origin-top-left overflow-hidden rounded-md bg-neutral-900 px-2 py-0.5 text-xs whitespace-nowrap text-white shadow-sm ring-2 ring-white dark:ring-0 duration-400 ease-[cubic-bezier(.22,1,.36,1)] ${
          // width only animates during a morph; reopening snaps to the new text instead of growing from the old one
          label.prev ? "transition-[opacity,scale,width] [transition-duration:520ms] [transition-timing-function:cubic-bezier(.34,1.32,.64,1)]" : "transition-[opacity,scale]"
        } ${label.visible ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}
      >
        {label.prev && (
          <span key={`out-${label.id}`} className="absolute top-0.5 left-2" style={{ ...vars, animation: `cursor-label-out ${label.quick ? 130 : 280}ms cubic-bezier(.4,0,1,1) both` }}>
            {label.prev}
          </span>
        )}
        <span
          ref={textRef}
          key={`in-${label.id}`}
          className="inline-block"
          style={label.prev ? { ...vars, animation: `cursor-label-in ${label.quick ? 180 : 500}ms ${label.quick ? 0 : 80}ms cubic-bezier(0.16,1,0.3,1) backwards` } : undefined}
        >
          {label.text}
        </span>
      </span>
    </div>
  );
}
