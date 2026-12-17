import Image from "next/image";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { restaurant, visit } from "@/content";

export function Visit() {
  const phoneHref = `tel:${restaurant.phone.replace(/\s/g, "")}`;

  return (
    <section id="visit" className="scroll-mt-24 bg-olive-deep py-20 text-cream">
      <Container className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <SectionHeading
            tone="dark"
            eyebrow={visit.eyebrow}
            title={visit.title}
            description={visit.note}
          />

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cream/50">
                Address
              </p>
              <p className="mt-3 text-sm leading-relaxed text-cream/85">
                {restaurant.address.line1}
                <br />
                {restaurant.address.line2}
              </p>
              <a
                href={restaurant.address.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-ember-soft hover:text-cream"
              >
                Open in maps
              </a>
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cream/50">
                Hours
              </p>
              <ul className="mt-3 space-y-2 text-sm text-cream/85">
                {restaurant.hours.map((hour) => (
                  <li key={hour.days} className="flex flex-col">
                    <span className="text-cream/60">{hour.days}</span>
                    <span>{hour.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={phoneHref}
              className="rounded-full bg-ember px-6 py-3 text-sm font-semibold text-cream transition hover:bg-[#a8461a]"
            >
              Call {restaurant.phone}
            </a>
            <a
              href={`mailto:${restaurant.email}`}
              className="rounded-full border border-cream/25 px-6 py-3 text-sm font-semibold text-cream transition hover:border-cream/60"
            >
              {restaurant.email}
            </a>
          </div>
        </div>

        <Reveal className="relative aspect-[5/4] overflow-hidden rounded-[2.25rem]">
          <Image
            src={visit.image}
            alt={visit.imageAlt}
            fill
            sizes="(min-width: 1024px) 44vw, 92vw"
            className="object-cover"
          />
        </Reveal>
      </Container>
    </section>
  );
}
