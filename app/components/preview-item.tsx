"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const WIDTH = 260;
const HEIGHT = (WIDTH * 3) / 4;
const GAP = 22;
// Where the cursor's own label sits (below-right of the pointer): the card goes under it when there is one.
const LABEL = 30;

// A project row that shows its screenshot at the bottom right of the mouse pointer while hovered (mouse only: no hover on touch).
export function PreviewItem({
  id,
  src,
  alt,
  children,
}: {
  id?: string;
  src: string;
  alt: string;
  children: React.ReactNode;
}) {
  const card = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  // Flipped to the pointer's left / above it near the window's right / bottom edge; it grows from the corner next to the pointer.
  const place = (e: React.PointerEvent) => {
    const drop = GAP + ((e.target as Element).closest("[data-cursor]") ? LABEL : 0);
    const left = e.clientX + GAP + WIDTH > innerWidth - 8;
    const up = e.clientY + drop + HEIGHT > innerHeight - 8;
    const el = card.current!;
    el.style.transform = `translate3d(${left ? e.clientX - GAP - WIDTH : e.clientX + GAP}px, ${up ? e.clientY - GAP - HEIGHT : e.clientY + drop}px, 0)`;
    el.style.transformOrigin = `${left ? "right" : "left"} ${up ? "bottom" : "top"}`;
  };

  return (
    <li
      id={id}
      className="relative scroll-mt-24"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        place(e);
        setOpen(true);
      }}
      onPointerMove={(e) => e.pointerType === "mouse" && place(e)}
      onPointerLeave={() => setOpen(false)}
    >
      {children}
      {/* the wrapper follows the pointer; the inner box animates, so the two transforms never fight */}
      <div ref={card} aria-hidden className="pointer-events-none fixed top-0 left-0 z-50 will-change-transform" style={{ width: WIDTH, height: HEIGHT }}>
        <div
          style={{ transformOrigin: "inherit" }}
          className={`relative size-full overflow-hidden rounded-xl bg-white ring-4 ring-white shadow-xl transition-[opacity,scale,filter] ${
            open
              ? "scale-100 opacity-100 blur-0 duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
              : "scale-75 opacity-0 blur-md duration-250 ease-[cubic-bezier(.4,0,1,1)]"
          }`}
        >
          {/* unoptimized: the file itself, no recompression */}
          <Image src={src} alt={alt} fill unoptimized sizes={`${WIDTH}px`} className="object-cover" />
        </div>
      </div>
    </li>
  );
}
