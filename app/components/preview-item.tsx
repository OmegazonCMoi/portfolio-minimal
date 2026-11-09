"use client";

import { useState } from "react";
import BounceCards from "./bounce-cards";

// A project row that pops a screenshot card to the left of the column, centred on the row, on hover.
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
  const [open, setOpen] = useState(false);

  return (
    <li id={id} className="relative scroll-mt-24" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      {children}
      {/* only shown where the margin beside the column can fit the card */}
      <div inert className="pointer-events-none absolute top-1/2 right-full z-10 mr-6 hidden -translate-y-1/2 lg:block">
        <BounceCards
          visible={open}
          images={[{ src, alt }]}
          containerWidth={190}
          containerHeight={150}
          cardSize={180}
          rotation={0}
          animationDelay={0}
          enableHover={false}
          borderWidth={4}
          radius={16}
        />
      </div>
    </li>
  );
}
