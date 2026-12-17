import Image from "next/image";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { about } from "@/content";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20">
      <Container className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.25rem] shadow-lift">
            <Image
              src={about.image}
              alt={about.imageAlt}
              fill
              sizes="(min-width: 1024px) 44vw, 92vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-4 rounded-2xl bg-ember px-5 py-4 text-cream shadow-soft sm:-left-6">
            <p className="font-display text-2xl leading-none">{about.stats[0].value}</p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-cream/80">
              {about.stats[0].label}
            </p>
          </div>
        </Reveal>

        <div>
          <SectionHeading eyebrow={about.eyebrow} title={about.title} />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
            {about.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-olive/15 pt-8 sm:grid-cols-3">
            {about.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  {stat.label}
                </dt>
                <dd className="mt-2 font-display text-3xl text-olive-deep">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
