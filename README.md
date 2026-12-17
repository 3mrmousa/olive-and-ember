# Olive & Ember

A restaurant menu template: one long, confident page for a fictional wood-fired grill house in Zamalek.
Built with **Next.js (App Router)**, **Tailwind CSS v4**, **TypeScript** and **GSAP**.

It is a menu site, not a shop. There is no cart, no checkout and no ordering flow. The only job of
the page is to make the food look good and tell people where to find the restaurant.

- **Live demo:** https://olive-and-ember-six.vercel.app
- **License:** MIT (see `LICENSE`)

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

Node 20 or newer.

## The one rule: edit `src/content.ts`

Every word, price, dish, photo, badge, opening hour and address lives in **`src/content.ts`**.
You do not need to touch a component to change the menu.

```ts
export const restaurant = {
  name: "Olive & Ember",
  currency: "EGP",          // every price on the site is formatted with this
  phone: "+20 2 2735 0114",
  address: { line1: "12 Corniche El Nil", line2: "Zamalek, Cairo", mapUrl: "..." },
  hours: [{ days: "Sunday – Thursday", time: "12:00 – 23:30" }],
};
```

### Add or change a dish

```ts
{
  id: "short-rib",                     // unique, used as the React key
  name: "12-Hour Short Rib",
  description: "Braised overnight, finished over coals.",
  price: 480,                          // plain number, currency comes from `restaurant.currency`
  image: "/images/hero-steak.jpg",     // any file you drop into /public/images
  category: "grill",                   // must match an id in `categories`
  badges: [{ label: "Chef's pick", tone: "ember" }],
  macros: { kcal: 860, protein: 64, fat: 62, carbs: 14 },
}
```

Badge tones are `olive`, `ember` and `sand`. Macros are shown as four small figures under the
dish description, so the numbers a customer cares about are on the card itself.

### Add a category

Add an object to `categories` in `src/content.ts`. The category chips at the top of the menu,
the "Everything" filter and the section headings are all generated from that array. Nothing else
to wire up.

### Change the look

Colours, fonts and shadows are design tokens at the top of **`src/app/globals.css`**:

```css
@theme {
  --color-cream: #fbf5e9;
  --color-olive: #4e5d33;
  --color-ember: #c2531e;   /* the accent: buttons, badges, prices */
  --font-display: var(--font-fraunces);
}
```

Change `--color-ember` and every accent on the site follows. The two fonts are loaded with
`next/font` in `src/app/layout.tsx`.

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx          fonts, metadata, <body>
│  ├─ page.tsx            the page: which sections appear, in what order
│  └─ globals.css         Tailwind import, design tokens, base styles
├─ components/
│  ├─ Header.tsx          sticky header + mobile menu
│  ├─ Hero.tsx            headline, CTAs, photo, floating callout (GSAP intro)
│  ├─ Marquee.tsx         the scrolling strip of words
│  ├─ MenuSection.tsx     category filter + grouped dish grids (client state)
│  ├─ CategoryNav.tsx     the filter chips
│  ├─ DishCard.tsx        one dish: photo, badges, price, macros
│  ├─ About.tsx           story + stats
│  ├─ Visit.tsx           address, hours, phone, email
│  ├─ Footer.tsx
│  ├─ SectionHeading.tsx  eyebrow + title + description
│  ├─ Badge.tsx           the small pill labels
│  ├─ Reveal.tsx          fade-and-lift wrapper used for scroll animations
│  └─ Container.tsx       the max-width wrapper
├─ lib/
│  ├─ gsap.ts             GSAP + ScrollTrigger registration
│  └─ format.ts           price formatting
├─ content.ts             ← everything editable lives here
└─ types.ts               the shape of the content
```

Components are deliberately small and single-purpose: `DishCard` knows how to draw one dish and
nothing else, `MenuSection` owns the filter state, `Reveal` owns the scroll animation. To restyle a
card, open `DishCard.tsx`; to reorder sections, edit `page.tsx`.

## Motion

GSAP drives four things, all in the components that own them:

- **Hero intro** – a timeline that lifts the headline, paragraph, buttons and photo into place.
- **Scroll reveals** – `Reveal.tsx` fades and lifts each section once, when it enters the viewport.
- **Marquee** – the olive strip scrolls forever with a single looping tween.
- **Filter** – switching a category re-animates the dish cards with a short stagger.

Every animation is wrapped in `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`, so
visitors who ask their system for less motion get a static page that still looks complete.

## Photos

The photos in `/public/images` come from [Unsplash](https://unsplash.com) and are used under the
[Unsplash License](https://unsplash.com/license): free for commercial use, no attribution required.
They are downloaded into the repo rather than hotlinked, so the template keeps working without
Unsplash. Replace any of them by dropping your own file into `/public/images` and pointing the
dish's `image` at it.

Source files (Unsplash photo IDs):

| File | Source |
| --- | --- |
| `hero-steak.jpg` | `images.unsplash.com/photo-1544025162-d76694265947` |
| `mixed-grill.jpg` | `images.unsplash.com/photo-1555939594-58d7cb561ad1` |
| `mezze-platter.jpg` | `images.unsplash.com/photo-1504674900247-0877df9cc836` |
| `salmon-bowl.jpg` | `images.unsplash.com/photo-1546069901-ba9599a7e63c` |
| `salad-summer.jpg` | `images.unsplash.com/photo-1512621776951-a57141f2eefd` |
| `salad-dark.jpg` | `images.unsplash.com/photo-1540189549336-e6e99c3679fe` |
| `grain-bowl.jpg` | `images.unsplash.com/photo-1547592180-85f173990554` |
| `salmon-plate.jpg` | `images.unsplash.com/photo-1519708227418-c8fd9a32b7a2` |
| `risotto.jpg` | `images.unsplash.com/photo-1476224203421-9ac39bcb3327` |
| `pasta-rigatoni.jpg` | `images.unsplash.com/photo-1551183053-bf91a1d81141` |
| `penne.jpg` | `images.unsplash.com/photo-1621996346565-e3dbc646d9a9` |
| `flatbread-margherita.jpg` | `images.unsplash.com/photo-1513104890138-7c749659a591` |
| `flatbread-garden.jpg` | `images.unsplash.com/photo-1565299624946-b28f40a0ae38` |
| `caramel-dessert.jpg` | `images.unsplash.com/photo-1551024506-0bccd828d307` |
| `pancakes.jpg` | `images.unsplash.com/photo-1567620905732-2d1ec7ab7445` |
| `milkshake.jpg` | `images.unsplash.com/photo-1563805042-7684c019e1cb` |
| `spritz.jpg` | `images.unsplash.com/photo-1544145945-f90425340c7e` |
| `interior.jpg` | `images.unsplash.com/photo-1552566626-52f8b828add9` |
| `table-setting.jpg` | `images.unsplash.com/photo-1414235077428-338989a2e8c0` |

## Deploy

Any host that runs Next.js works. On Vercel: import the repo, keep the defaults, deploy. No
environment variables are needed.

## Making it yours

1. Replace `restaurant`, `nav`, `hero`, `about`, `visit` and `footer` in `src/content.ts`.
2. Replace the dishes, categories and photos.
3. Change the tokens in `globals.css` if you want a different palette.
4. Point the demo link at your own deployment and ship it.
