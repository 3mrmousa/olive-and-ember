"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Container } from "@/components/Container";
import { hero, restaurant } from "@/content";
import { gsap } from "@/lib/gsap";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const introRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLDivElement>(null);
  const calloutRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lines = titleRef.current?.querySelectorAll("[data-line]") ?? [];

      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline
        .from(eyebrowRef.current, { y: 14, opacity: 0, duration: 0.6 })
        .from(lines, { yPercent: 115, opacity: 0, duration: 0.95, stagger: 0.1 }, "-=0.25")
        .from(introRef.current, { y: 18, opacity: 0, duration: 0.7 }, "-=0.5")
        .from(actionsRef.current, { y: 14, opacity: 0, duration: 0.6 }, "-=0.45")
        .from(figureRef.current, { opacity: 0, scale: 1.04, duration: 1.1 }, 0.1)
        .from(calloutRef.current, { y: 24, opacity: 0, duration: 0.7 }, "-=0.5");

      const parallax = gsap.to(photoRef.current, {
        yPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      return () => {
        timeline.kill();
        parallax.kill();
      };
    });

    return () => media.revert();
  }, []);

  return (
    <section ref={sectionRef} id="top" className="relative overflow-hidden pb-20 pt-10 sm:pt-14">
      <div
        className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-ember/10 blur-3xl"
        aria-hidden="true"
      />
      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
        <div>
          <p
            ref={eyebrowRef}
            className="inline-flex items-center gap-2 rounded-full border border-olive/20 bg-white/50 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-olive"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
            {hero.eyebrow}
          </p>

          <h1
            ref={titleRef}
            className="mt-6 font-display text-[2.6rem] leading-[0.98] tracking-[-0.02em] text-ink sm:text-6xl lg:text-[4.4rem]"
          >
            {hero.title.map((line) => (
              <span key={line} className="block overflow-hidden">
                <span data-line className="block">
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p ref={introRef} className="mt-6 max-w-md text-base leading-relaxed text-muted">
            {hero.intro}
          </p>

          <div ref={actionsRef} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={hero.primaryCta.href}
              className="rounded-full bg-ember px-7 py-3.5 text-sm font-semibold text-cream shadow-soft transition hover:bg-[#a8461a]"
            >
              {hero.primaryCta.label}
            </a>
            <a
              href={hero.secondaryCta.href}
              className="rounded-full border border-olive/25 px-7 py-3.5 text-sm font-semibold text-olive transition hover:border-olive/50 hover:bg-white/60"
            >
              {hero.secondaryCta.label}
            </a>
          </div>

          <p className="mt-8 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-olive" aria-hidden="true" />
            Open today · {restaurant.hours[0].time}
          </p>
        </div>

        <div className="relative">
          <div
            ref={figureRef}
            className="relative aspect-[4/5] overflow-hidden rounded-[2.25rem] shadow-lift"
          >
            <div ref={photoRef} className="absolute inset-0 scale-110">
              <Image
                src={hero.image}
                alt={hero.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 92vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-olive-deep/45 via-transparent to-transparent" />
            <span className="absolute right-5 top-5 rounded-full bg-cream/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-olive">
              Since {restaurant.established}
            </span>
          </div>

          <div
            ref={calloutRef}
            className="relative mt-5 w-full rounded-3xl border border-olive/10 bg-cream p-5 shadow-soft sm:absolute sm:-bottom-8 sm:-left-8 sm:mt-0 sm:w-[230px]"
          >
            <p className="font-display text-lg leading-snug text-ink">{hero.callout.title}</p>
            <p className="mt-2 text-xs leading-relaxed text-muted">{hero.callout.text}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
