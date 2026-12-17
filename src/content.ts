import type { Category, Dish, Hour, NavLink, Stat } from "./types";

/* -------------------------------------------------------------------------- */
/*  This is the only file you need to edit to change the menu, the copy,       */
/*  the prices, the hours or the address. Nothing here touches the design.     */
/* -------------------------------------------------------------------------- */

export const restaurant = {
  name: "Olive & Ember",
  /** Shown in the browser tab and in search results. */
  pageTitle: "Olive & Ember — Wood-fired grill house in Zamalek",
  pageDescription:
    "A neighbourhood grill house in Zamalek. Charcoal, olive wood, seasonal mezze and a menu made to share.",
  /** Used to format every price on the site, e.g. "EGP 240". */
  currency: "EGP",
  established: 2019,
  address: {
    line1: "12 Corniche El Nil",
    line2: "Zamalek, Cairo",
    mapUrl: "https://maps.google.com/?q=Zamalek+Cairo",
  },
  phone: "+20 2 2735 0114",
  email: "hello@oliveandember.com",
  hours: [
    { days: "Sunday – Thursday", time: "12:00 – 23:30" },
    { days: "Friday – Saturday", time: "12:00 – 01:00" },
  ] as Hour[],
};

export const nav: NavLink[] = [
  { label: "Menu", href: "#menu" },
  { label: "Our place", href: "#about" },
  { label: "Visit", href: "#visit" },
];

export const hero = {
  eyebrow: "Zamalek · Cairo · Since 2019",
  title: ["Cooked over fire,", "served without hurry."],
  intro:
    "A neighbourhood grill house built around charcoal, olive wood and a short menu we cook every day. Come hungry, stay late, order one more thing.",
  primaryCta: { label: "See the menu", href: "#menu" },
  secondaryCta: { label: "Find us", href: "#visit" },
  image: "/images/hero-steak.jpg",
  imageAlt: "Charred short rib on a wooden board with grilled tomato and pickles",
  /** The small card that floats over the hero photo. */
  callout: {
    title: "Over embers since 2019",
    text: "Every plate leaves the pass within two minutes of the coals.",
  },
};

export const marquee = [
  "Wood-fired",
  "Seasonal mezze",
  "Made to share",
  "Zamalek",
  "Since 2019",
];

export const categories: Category[] = [
  {
    id: "mezze",
    name: "Mezze & Greens",
    blurb: "Small plates for the middle of the table, all made the same morning.",
  },
  {
    id: "grill",
    name: "From the Grill",
    blurb: "Charcoal, olive wood and a little patience.",
  },
  {
    id: "pasta",
    name: "Pasta & Rice",
    blurb: "Cooked to order, finished with good olive oil and old cheese.",
  },
  {
    id: "flatbreads",
    name: "Wood-Fired Flatbreads",
    blurb: "Ninety seconds in the oven, blistered at the edges.",
  },
  {
    id: "sweets",
    name: "Sweets & Drinks",
    blurb: "The part of the meal nobody plans for and everybody orders.",
  },
];

export const dishes: Dish[] = [
  // Mezze & Greens
  {
    id: "mezze-table",
    name: "Mezze for the Table",
    description:
      "Hummus, baba ghanoush, labneh, olives, pickles and warm baladi bread.",
    price: 240,
    image: "/images/mezze-platter.jpg",
    category: "mezze",
    badges: [{ label: "For sharing", tone: "olive" }],
    macros: { kcal: 620, protein: 18, fat: 38, carbs: 52 },
  },
  {
    id: "sumac-salad",
    name: "Tomato & Sumac Salad",
    description:
      "Vine tomatoes, sumac onions, pomegranate molasses, mint and olive oil.",
    price: 120,
    image: "/images/salad-summer.jpg",
    category: "mezze",
    badges: [{ label: "Vegan", tone: "olive" }],
    macros: { kcal: 180, protein: 4, fat: 9, carbs: 22 },
  },
  {
    id: "freekeh-bowl",
    name: "Freekeh & Roast Vegetable Bowl",
    description:
      "Smoked green wheat, charred carrot, beetroot, herbs and tahini yoghurt.",
    price: 165,
    image: "/images/grain-bowl.jpg",
    category: "mezze",
    badges: [{ label: "Vegetarian", tone: "sand" }],
    macros: { kcal: 430, protein: 14, fat: 16, carbs: 58 },
  },
  {
    id: "charred-aubergine",
    name: "Charred Aubergine",
    description:
      "Whole aubergine cooked over embers, tahini, chilli oil and coriander.",
    price: 140,
    image: "/images/salad-dark.jpg",
    category: "mezze",
    badges: [
      { label: "Vegan", tone: "olive" },
      { label: "Spicy", tone: "ember" },
    ],
    macros: { kcal: 260, protein: 7, fat: 18, carbs: 19 },
  },

  // From the Grill
  {
    id: "mixed-grill",
    name: "Ember Mixed Grill",
    description:
      "Lamb kofta, chicken shish and short rib with grilled tomato and two sauces.",
    price: 520,
    image: "/images/mixed-grill.jpg",
    category: "grill",
    badges: [
      { label: "Chef's pick", tone: "ember" },
      { label: "For sharing", tone: "olive" },
    ],
    macros: { kcal: 980, protein: 72, fat: 58, carbs: 22 },
  },
  {
    id: "short-rib",
    name: "12-Hour Short Rib",
    description:
      "Braised overnight, finished over coals, with smoked bone marrow jus.",
    price: 480,
    image: "/images/hero-steak.jpg",
    category: "grill",
    badges: [{ label: "Chef's pick", tone: "ember" }],
    macros: { kcal: 860, protein: 64, fat: 62, carbs: 14 },
  },
  {
    id: "sea-bass",
    name: "Charcoal Sea Bass",
    description: "Whole sea bass, lemon, wild fennel and green olive oil.",
    price: 420,
    image: "/images/salmon-plate.jpg",
    category: "grill",
    badges: [{ label: "Gluten free", tone: "sand" }],
    macros: { kcal: 520, protein: 48, fat: 28, carbs: 6 },
  },
  {
    id: "salmon-bowl",
    name: "Grilled Salmon Bowl",
    description:
      "Charred salmon, freekeh, soft egg, pickled cucumber and herb oil.",
    price: 390,
    image: "/images/salmon-bowl.jpg",
    category: "grill",
    badges: [{ label: "High protein", tone: "olive" }],
    macros: { kcal: 610, protein: 42, fat: 26, carbs: 44 },
  },

  // Pasta & Rice
  {
    id: "saffron-risotto",
    name: "Saffron Chicken Risotto",
    description:
      "Carnaroli rice, saffron, roast chicken and aged parmesan, finished with butter.",
    price: 320,
    image: "/images/risotto.jpg",
    category: "pasta",
    badges: [],
    macros: { kcal: 590, protein: 38, fat: 22, carbs: 62 },
  },
  {
    id: "beef-rigatoni",
    name: "Smoked Beef Rigatoni",
    description: "Rigatoni, smoked beef ragù, cracked black pepper and pecorino.",
    price: 300,
    image: "/images/pasta-rigatoni.jpg",
    category: "pasta",
    badges: [],
    macros: { kcal: 680, protein: 34, fat: 28, carbs: 72 },
  },
  {
    id: "arrabbiata",
    name: "Arrabbiata Penne",
    description: "Tomato, garlic, chilli, basil and a lot of olive oil.",
    price: 220,
    image: "/images/penne.jpg",
    category: "pasta",
    badges: [
      { label: "Vegan", tone: "olive" },
      { label: "Spicy", tone: "ember" },
    ],
    macros: { kcal: 540, protein: 16, fat: 14, carbs: 86 },
  },

  // Wood-Fired Flatbreads
  {
    id: "burnt-margherita",
    name: "Burnt Margherita",
    description: "San Marzano tomato, fior di latte, basil and a blistered crust.",
    price: 260,
    image: "/images/flatbread-margherita.jpg",
    category: "flatbreads",
    badges: [{ label: "Vegetarian", tone: "sand" }],
    macros: { kcal: 720, protein: 28, fat: 26, carbs: 92 },
  },
  {
    id: "garden-flatbread",
    name: "Garden Flatbread",
    description: "Roast peppers, olives, rocket and smoked labneh.",
    price: 250,
    image: "/images/flatbread-garden.jpg",
    category: "flatbreads",
    badges: [{ label: "Vegetarian", tone: "sand" }],
    macros: { kcal: 640, protein: 24, fat: 22, carbs: 84 },
  },

  // Sweets & Drinks
  {
    id: "basque-cheesecake",
    name: "Salted Caramel Basque Cheesecake",
    description: "Burnt top, soft centre, sea salt and a spoon of caramel.",
    price: 180,
    image: "/images/caramel-dessert.jpg",
    category: "sweets",
    badges: [{ label: "Most loved", tone: "ember" }],
    macros: { kcal: 520, protein: 11, fat: 34, carbs: 42 },
  },
  {
    id: "pancake-stack",
    name: "Pistachio Pancake Stack",
    description: "Buttermilk pancakes, pistachio cream and warm honey.",
    price: 190,
    image: "/images/pancakes.jpg",
    category: "sweets",
    badges: [],
    macros: { kcal: 610, protein: 14, fat: 28, carbs: 76 },
  },
  {
    id: "halva-milkshake",
    name: "Halva Milkshake",
    description: "Tahini, vanilla ice cream and a crumble of sesame halva.",
    price: 150,
    image: "/images/milkshake.jpg",
    category: "sweets",
    badges: [],
    macros: { kcal: 480, protein: 12, fat: 26, carbs: 52 },
  },
  {
    id: "pomegranate-spritz",
    name: "Pomegranate Spritz",
    description: "Pomegranate, orange blossom and soda over a lot of ice.",
    price: 130,
    image: "/images/spritz.jpg",
    category: "sweets",
    badges: [{ label: "Alcohol free", tone: "olive" }],
    macros: { kcal: 150, protein: 1, fat: 0, carbs: 36 },
  },
];

export const menuNote =
  "Prices in EGP, including service. Tell us about any allergy and we will cook around it.";

export const about = {
  eyebrow: "Our place",
  title: "A grill, a long table and not much else.",
  body: [
    "We opened in 2019 with one charcoal grill and twelve seats. The room has grown since, the grill has not moved.",
    "The menu is deliberately short. Everything is bought that morning, cooked to order and finished over olive wood, which is why a few dishes run out before the night does.",
    "Come for a quick plate at the counter or take the long table at the back and stay until the coals go quiet.",
  ],
  image: "/images/interior.jpg",
  imageAlt: "The warm dining room at Olive & Ember with wooden tables and low light",
  stats: [
    { value: "2019", label: "Year we lit the grill" },
    { value: "17", label: "Dishes on the menu" },
    { value: "120", label: "Seats inside and out" },
  ] as Stat[],
};

export const visit = {
  eyebrow: "Visit",
  title: "Find us on the Corniche",
  note: "Walk-ins welcome at the counter. For tables of six or more, call ahead and we will hold the long table.",
  image: "/images/table-setting.jpg",
  imageAlt: "A table set for dinner with wine glasses and linen napkins",
};

export const footer = {
  note: "A fictional restaurant, built as a template. Swap the name, the dishes and the photos in src/content.ts and it is yours.",
};
