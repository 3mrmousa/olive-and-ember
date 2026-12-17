import type { BadgeTone } from "@/types";

const tones: Record<BadgeTone, string> = {
  olive: "bg-olive text-cream",
  ember: "bg-ember text-cream",
  sand: "bg-sand text-olive-deep",
};

type BadgeProps = {
  label: string;
  tone?: BadgeTone;
};

export function Badge({ label, tone = "olive" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] shadow-soft ${tones[tone]}`}
    >
      {label}
    </span>
  );
}
