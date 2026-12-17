import { Container } from "@/components/Container";
import { footer, nav, restaurant } from "@/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-cream pt-16">
      <Container className="flex flex-col gap-12 md:flex-row md:justify-between">
        <div className="max-w-sm">
          <p className="font-display text-xl tracking-tight text-ink">
            Olive <span className="text-ember">&amp;</span> Ember
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted">{footer.note}</p>
        </div>

        <div className="flex gap-16">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">Explore</p>
            <ul className="mt-4 space-y-2 text-sm text-ink/75">
              {nav.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition hover:text-ember">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">Find us</p>
            <ul className="mt-4 space-y-2 text-sm text-ink/75">
              <li>{restaurant.address.line1}</li>
              <li>{restaurant.address.line2}</li>
              <li>
                <a
                  href={`tel:${restaurant.phone.replace(/\s/g, "")}`}
                  className="transition hover:text-ember"
                >
                  {restaurant.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      <Container className="mt-14 flex flex-col gap-2 border-t border-olive/15 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {restaurant.name}
        </p>
        <p>Built with Next.js, Tailwind CSS and GSAP.</p>
      </Container>
    </footer>
  );
}
