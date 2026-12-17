"use client";

import { categories } from "@/content";

type CategoryNavProps = {
  active: string;
  onChange: (categoryId: string) => void;
};

const chipBase =
  "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors";

export function CategoryNav({ active, onChange }: CategoryNavProps) {
  const items = [{ id: "all", name: "Everything" }, ...categories];

  return (
    <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
      {items.map((item) => {
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            aria-pressed={isActive}
            className={`${chipBase} ${
              isActive
                ? "border-olive bg-olive text-cream"
                : "border-olive/20 text-olive hover:border-olive/40 hover:bg-white/70"
            }`}
          >
            {item.name}
          </button>
        );
      })}
    </div>
  );
}
