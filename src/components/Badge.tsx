import type { BadgeTone } from "@/types";

const tones: Record<BadgeTone, string> = {
  olive: "bg-olive/10 text-olive",
  ember: "bg-ember/12 text-ember",
  sand: "bg-sand text-olive-deep",
};

type BadgeProps = {
  label: string;
  tone?: BadgeTone;
};

export function Badge({ label, tone = "olive" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${tones[tone]}`}
    >
      {label}
    </span>
  );
}
