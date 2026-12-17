"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

type MarqueeProps = {
  items: string[];
};

export function Marquee({ items }: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const tween = gsap.to(track, {
        xPercent: -50,
        duration: 30,
        ease: "none",
        repeat: -1,
      });
      return () => tween.kill();
    });

    return () => media.revert();
  }, []);

  const row = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-olive/15 bg-olive py-4 text-cream">
      <div ref={trackRef} className="flex w-max items-center gap-10 pr-10">
        {row.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-10 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.32em]"
          >
            {item}
            <span className="h-1.5 w-1.5 rounded-full bg-ember-soft" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
