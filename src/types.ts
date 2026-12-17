/**
 * The shape of the site's content.
 * Everything a buyer needs to change lives in `src/content.ts` and follows these types.
 */

export type BadgeTone = "olive" | "ember" | "sand";

export type DishBadge = {
  label: string;
  tone: BadgeTone;
};

export type Macros = {
  kcal: number;
  protein: number;
  fat: number;
  carbs: number;
};

export type Dish = {
  id: string;
  name: string;
  description: string;
  /** Price in the restaurant's currency, as a plain number. */
  price: number;
  /** Path to a photo inside /public/images. */
  image: string;
  /** Which menu category the dish belongs to (a Category id). */
  category: string;
  badges: DishBadge[];
  macros: Macros;
};

export type Category = {
  id: string;
  name: string;
  blurb: string;
};

export type NavLink = {
  label: string;
  href: string;
};

export type Hour = {
  days: string;
  time: string;
};

export type Stat = {
  value: string;
  label: string;
};
