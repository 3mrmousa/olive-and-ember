"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CategoryNav } from "@/components/CategoryNav";
import { Container } from "@/components/Container";
import { DishCard } from "@/components/DishCard";
import { Reveal } from "@/components/Reveal";
import { categories, dishes, menuNote } from "@/content";
import { gsap } from "@/lib/gsap";

export function MenuSection() {
  const [active, setActive] = useState("all");
  const gridRef = useRef<HTMLDivElement>(null);

  const groups = useMemo(
    () => (active === "all" ? categories : categories.filter((category) => category.id === active)),
    [active],
  );

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll<HTMLElement>("[data-dish]");
    if (!cards || cards.length === 0) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const tween = gsap.fromTo(
        cards,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.04, ease: "power2.out", overwrite: true },
      );
      return () => tween.kill();
    });

    return () => media.revert();
  }, [active]);

  return (
    <section id="menu" className="scroll-mt-24 py-20">
      <Container>
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-ember">The menu</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
              Seventeen plates, cooked over fire
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Everything is made to order, so a few dishes go before the night does. Filter by the
            part of the menu you are after.
          </p>
        </Reveal>

        <div className="sticky top-[68px] z-30 -mx-5 mt-10 bg-cream/90 px-5 py-3 backdrop-blur sm:mx-0 sm:px-0">
          <CategoryNav active={active} onChange={setActive} />
        </div>

        <div ref={gridRef} className="mt-10 space-y-16">
          {groups.map((category) => {
            const categoryDishes = dishes.filter((dish) => dish.category === category.id);
            if (categoryDishes.length === 0) return null;

            return (
              <div key={category.id}>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-display text-2xl text-ink sm:text-3xl">{category.name}</h3>
                  <p className="max-w-md text-sm text-muted">{category.blurb}</p>
                </div>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {categoryDishes.map((dish, index) => (
                    <DishCard
                      key={dish.id}
                      dish={dish}
                      wide={
                        categoryDishes.length > 1 &&
                        categoryDishes.length % 2 === 1 &&
                        index === categoryDishes.length - 1
                      }
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-12 rounded-2xl border border-olive/15 bg-white/50 px-5 py-4 text-sm text-muted">
          {menuNote}
        </p>
      </Container>
    </section>
  );
}
