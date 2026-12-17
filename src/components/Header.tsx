"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/Container";
import { nav, restaurant } from "@/content";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-cream/85 backdrop-blur-md transition-shadow ${
        scrolled ? "shadow-[0_1px_0_rgba(78,93,51,0.14)]" : ""
      }`}
    >
      <Container className="flex h-[68px] items-center justify-between">
        <a href="#top" className="group flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-olive text-[11px] font-semibold text-cream">
            OE
          </span>
          <span className="font-display text-lg tracking-tight text-ink">
            Olive <span className="text-ember">&amp;</span> Ember
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-ink/70 transition hover:text-ember"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`tel:${restaurant.phone.replace(/\s/g, "")}`}
            className="rounded-full bg-olive px-5 py-2.5 text-sm font-semibold text-cream transition hover:bg-olive-deep"
          >
            Call us
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-olive/20 text-olive md:hidden"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          <span className="relative block h-4 w-4">
            <span
              className={`absolute left-0 h-[1.5px] w-4 bg-current transition-transform duration-200 ${
                menuOpen ? "top-1/2 rotate-45" : "top-[5px]"
              }`}
            />
            <span
              className={`absolute left-0 h-[1.5px] w-4 bg-current transition-transform duration-200 ${
                menuOpen ? "top-1/2 -rotate-45" : "top-[10px]"
              }`}
            />
          </span>
        </button>
      </Container>

      {menuOpen ? (
        <div className="border-t border-olive/10 bg-cream md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {nav.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-2 py-3 text-sm text-ink/80 transition hover:bg-white/70"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`tel:${restaurant.phone.replace(/\s/g, "")}`}
              className="mt-2 rounded-full bg-olive px-5 py-3 text-center text-sm font-semibold text-cream"
            >
              Call {restaurant.phone}
            </a>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
