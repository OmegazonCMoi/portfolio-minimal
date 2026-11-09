"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

const TRIANGLE = "M5 5 21 11.5 11.5 21Z";
// Grace period before the label hides, so moving straight to the next link morphs the label instead.
const HIDE_DELAY = 300;

type Label = { text: string; prev: string; id: number; visible: boolean };

// Figma-style cursor: a rounded triangle plus a label taken from the nearest [data-cursor] element.
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [label, setLabel] = useState<Label>({ text: "", prev: "", id: 0, visible: false });
  const [width, setWidth] = useState<number>();

  useEffect(() => {
    // touch screens keep their native behaviour
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = ref.current!;
    const root = document.documentElement;
    root.classList.add("custom-cursor");
    let current = "";
    let hideTimer: ReturnType<typeof setTimeout> | undefined;

    const move = (e: PointerEvent) => {
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      el.style.opacity = "1";
      const text = (e.target as Element).closest?.("[data-cursor]")?.getAttribute("data-cursor") ?? "";
      if (text) {
        clearTimeout(hideTimer);
        hideTimer = undefined;
        if (text === current) return;
        current = text;
        // morph from the old text only when the label is still on screen
        setLabel((l) => ({ text, prev: l.visible ? l.text : "", id: l.id + 1, visible: true }));
      } else if (current && !hideTimer) {
        hideTimer = setTimeout(() => {
          current = "";
          hideTimer = undefined;
          setLabel((l) => ({ ...l, visible: false }));
        }, HIDE_DELAY);
      }
    };
    const hide = () => (el.style.opacity = "0");
    const down = () => el.setAttribute("data-pressed", "");
    const up = () => el.removeAttribute("data-pressed");

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    root.addEventListener("mouseleave", hide);
    return () => {
      clearTimeout(hideTimer);
      root.classList.remove("custom-cursor");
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

  return (
    <div
      ref={ref}
      aria-hidden
      className="group pointer-events-none fixed top-0 left-0 z-[100] opacity-0 transition-opacity duration-200"
    >
      {/* offset so the visual tip of the triangle sits on the pointer */}
      <svg
        width="26"
        height="26"
        viewBox="0 0 26 26"
        className="-translate-x-[3px] -translate-y-[3px] drop-shadow-sm transition-transform duration-150 group-data-pressed:scale-85"
        style={{ transformOrigin: "3px 3px" }}
      >
        <path d={TRIANGLE} fill="#fff" stroke="#fff" strokeWidth="6" strokeLinejoin="round" />
        <path d={TRIANGLE} fill="#111" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
      <span
        style={{ width }}
        className={`absolute top-[22px] left-[18px] block origin-top-left overflow-hidden rounded-md bg-neutral-900 px-2 py-0.5 text-xs whitespace-nowrap text-white shadow-sm ring-2 ring-white duration-250 ease-[cubic-bezier(.2,.8,.2,1)] ${
          // width only animates during a morph; reopening snaps to the new text instead of growing from the old one
          label.prev ? "transition-[opacity,scale,width]" : "transition-[opacity,scale]"
        } ${label.visible ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}
      >
        {label.prev && (
          <span key={`out-${label.id}`} className="absolute top-0.5 left-2 animate-[cursor-label-out_250ms_cubic-bezier(.2,.8,.2,1)_both]">
            {label.prev}
          </span>
        )}
        <span
          ref={textRef}
          key={`in-${label.id}`}
          className={`inline-block ${label.prev ? "animate-[cursor-label-in_250ms_cubic-bezier(.2,.8,.2,1)_both]" : ""}`}
        >
          {label.text}
        </span>
      </span>
    </div>
  );
}
