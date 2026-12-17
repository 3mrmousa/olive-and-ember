import { Reveal } from "@/components/Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
}: SectionHeadingProps) {
  const titleColor = tone === "dark" ? "text-cream" : "text-ink";
  const eyebrowColor = tone === "dark" ? "text-ember-soft" : "text-ember";
  const descriptionColor = tone === "dark" ? "text-cream/70" : "text-muted";

  return (
    <Reveal className="max-w-2xl">
      <p
        className={`text-[11px] font-semibold uppercase tracking-[0.28em] ${eyebrowColor}`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-4 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl ${titleColor}`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-5 text-base leading-relaxed ${descriptionColor}`}>{description}</p>
      ) : null}
    </Reveal>
  );
}
