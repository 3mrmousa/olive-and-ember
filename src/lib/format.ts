import { restaurant } from "@/content";

/** Turns 240 into "EGP 240" using the currency set in content.ts. */
export function formatPrice(price: number) {
  return `${restaurant.currency} ${price}`;
}
