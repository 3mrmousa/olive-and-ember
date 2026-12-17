import Image from "next/image";
import { Badge } from "@/components/Badge";
import { formatPrice } from "@/lib/format";
import type { Dish } from "@/types";

type DishCardProps = {
  dish: Dish;
};

export function DishCard({ dish }: DishCardProps) {
  const macros = [
    { label: "kcal", value: dish.macros.kcal },
    { label: "protein", value: `${dish.macros.protein} g` },
    { label: "fat", value: `${dish.macros.fat} g` },
    { label: "carbs", value: `${dish.macros.carbs} g` },
  ];

  return (
    <article
      data-dish
      className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-olive/10 bg-white/70 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={dish.image}
          alt={dish.name}
          fill
          sizes="(min-width: 1280px) 360px, (min-width: 640px) 45vw, 92vw"
          className="object-cover transition duration-700 group-hover:scale-[1.06]"
        />
        {dish.badges.length > 0 ? (
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            {dish.badges.map((badge) => (
              <Badge key={badge.label} label={badge.label} tone={badge.tone} />
            ))}
          </div>
        ) : null}
        <span className="absolute bottom-4 right-4 rounded-full bg-cream/95 px-3.5 py-1.5 font-display text-sm text-ink shadow-soft">
          {formatPrice(dish.price)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl leading-snug text-ink">{dish.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{dish.description}</p>

        <dl className="mt-5 grid grid-cols-4 gap-2 border-t border-olive/10 pt-4">
          {macros.map((macro) => (
            <div key={macro.label} className="text-center">
              <dt className="text-[9px] font-semibold uppercase tracking-[0.12em] text-muted">
                {macro.label}
              </dt>
              <dd className="mt-1 text-[13px] font-semibold text-olive-deep">{macro.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
