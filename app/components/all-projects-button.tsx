"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import BounceCards from "./bounce-cards";
import { saveHomeScroll } from "./home-scroll";

type Card = { src: string; alt: string; href: string };

export function AllProjectsButton({ cards }: { cards: Card[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const show = () => setOpen(true);
  const hide = () => setOpen(false);

  return (
    <div className="relative mt-10 inline-block" onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide}>
      {/* BounceCards' root is `relative`, so it lives in its own absolute layer to keep the button still.
          The layer is a child of the hover wrapper and its pb-3 bridges the gap: moving onto the cards keeps them open.
          It stays mounted so the cards can animate out; `inert` stops the hidden layer from catching hover or focus. */}
      <div inert={!open} data-cursor="Voir le projet" className="absolute bottom-full left-1/2 z-10 -translate-x-1/2 pb-3">
        <BounceCards
          visible={open}
          images={cards}
          containerWidth={440}
          containerHeight={104}
          cardSize={120}
          spread={64}
          rotation={8}
          animationDelay={0}
          animationStagger={0.05}
          pushDistance={48}
          hoverScale={1.12}
          borderWidth={3}
          radius={12}
          onCardClick={(i) => {
            saveHomeScroll();
            router.push(cards[i].href);
          }}
        />
      </div>
      <Link
        href="/projets"
        onClick={saveHomeScroll}
        className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-4 py-1.5 text-sm transition-colors hover:border-neutral-400"
      >
        Voir tous les projets <span aria-hidden>→</span>
      </Link>
    </div>
  );
}
