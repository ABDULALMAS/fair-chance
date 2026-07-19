# The Wall of Aspirations — Build Plan

A premium, emotional, single-page experience on TanStack Start. Apple/Linear/Notion polish with subtle Indian identity. No backend — all data is local dummy data.

## Design System

Update `src/styles.css` with semantic tokens (oklch equivalents):
- `--background` warm ivory `#FAF7F2`
- `--foreground` deep navy `#0F172A`
- `--primary` deep navy, `--accent` saffron `#FF9933`, `--success` india green `#138808`
- Card = white, large radii (`--radius: 1rem`), soft layered shadows (`--shadow-elegant`, `--shadow-float`)
- Gradient tokens: `--gradient-hero`, `--gradient-saffron-green` (used sparingly, subtle)

Typography (loaded via `<link>` in `__root.tsx`):
- Display: **Fraunces** (serif, warm, editorial) for headings
- Body: **Inter** (clean sans) for UI/body
- Registered in `@theme` as `--font-display`, `--font-sans`

Dark mode: full token pair (deep navy background, ivory text, muted saffron accent).

## Route & Metadata

- Replace placeholder `src/routes/index.tsx` with the landing page.
- Real `head()` on the index: title "The Wall of Aspirations — Every Dream Deserves a Fair Chance", matching description, og/twitter tags.
- Update `__root.tsx` head defaults (title/description) and add Google Fonts `<link>` tags.

## Page Sections (top → bottom)

1. **Hero** (`components/sections/Hero.tsx`)
   - Parallax layered SVG background: books, graduation caps, pencils, paper airplanes, constitution-inspired geometric line motifs (Ashoka-chakra-style thin concentric arcs, dashed geometry). All muted, ~8% opacity.
   - Large serif heading "Every Dream Deserves / A Fair Chance." with staggered word fade-up.
   - Subheading paragraph as spec.
   - Buttons: **Share Your Story** (saffron→navy gradient, primary) opens modal; **Read Stories** (ghost) scrolls to wall.
   - Small "independent civic initiative — not affiliated with any organization or party" pill under buttons.

2. **Live Counter** (`components/sections/LiveCounter.tsx`)
   - 4 tiles: Stories Shared 12,847 · Supporters 84,392 · Cities Represented 312 · Dreams 27,506.
   - `useCountUp` hook animates from 0 when in view (IntersectionObserver + framer-motion spring).

3. **Featured Quotes Carousel** (`components/sections/QuotesCarousel.tsx`)
   - Auto-advancing carousel with AnimatePresence crossfade; keyboard + dot nav; pause on hover.
   - 6–8 realistic quotes.

4. **Why It Matters** (`components/sections/WhyItMatters.tsx`)
   - 3 elegant cards (Years of Preparation, Trust, Future) with Lucide icons, hover lift.

5. **Timeline** (`components/sections/JourneyTimeline.tsx`)
   - Horizontal 5-step timeline (Dream → Preparation → Examination → Results → Future).
   - Desktop: horizontal with connecting line that fills on scroll (`useScroll` + `useTransform`).
   - Mobile: vertical stack.

6. **Interactive India Map** (`components/sections/IndiaMap.tsx`)
   - Inline SVG of India with 30+ state paths (bundled at `src/assets/india-states.ts` as path data — no external calls).
   - Hover: state fills saffron/10; click: selects state, highlights it green, side panel lists stories filtered by that state with fade-in.
   - "Show all" resets.

7. **Story Wall** (`components/sections/StoryWall.tsx`)
   - CSS `columns` masonry (2 / 3 / 4 responsive).
   - `StoryCard`: avatar circle with initial (color from name hash), city, dream badge (color-coded), story text, heart toggle (local state, count animates), share button (Web Share API + clipboard fallback).
   - Each card gets `Math.random()`-seeded subtle rotation (-1.5°..1.5°) and slight y offset; hover straightens + lifts.
   - Stagger fade-in on scroll via framer-motion `whileInView`.
   - Infinite scroll: sentinel IntersectionObserver appends next batch from a repeating shuffled pool (dummy).

8. **Footer** (`components/sections/Footer.tsx`)
   - The independent-civic-initiative note, small nav (Story Wall, Quotes, Why It Matters), copyright, muted design.

## Share Story Modal

`components/ShareStoryModal.tsx` using shadcn `Dialog`.

Fields (react-hook-form + zod):
- Name (optional, text)
- City (required, text)
- Dream (required, select: Doctor, Engineer, Teacher, Civil Servant, Scientist, Artist, Entrepreneur, Other; "Other" reveals text input)
- Story textarea, required, `maxLength=250` with live counter "N/250"
- Anonymous switch (when on, name hidden and avatar shows "•")
- Submit button (disabled until valid)

On submit:
- Prepend a new `Story` to the in-memory list (Zustand store or `useState` lifted to page).
- Fire confetti (`canvas-confetti`).
- Show a "Thank you" success state inside the modal with spring scale-in, auto-close after 1.8s.
- New card appears at the top of the wall with an entry animation.

## Data

`src/data/stories.ts` — 30 hand-written stories across Indian states (Bihar, UP, Rajasthan, TN, Kerala, WB, Maharashtra, Gujarat, Punjab, Odisha, AP, Telangana, Karnataka, MP, Haryana, Assam, JH, CG, Uttarakhand, HP, J&K, Delhi, Goa, Manipur, Meghalaya, Nagaland, Tripura, Sikkim, Arunachal, Mizoram). Fields: `id`, `name`, `city`, `state`, `dream`, `story`, `anonymous`.

`src/data/quotes.ts` — realistic quotes (studied 14 hours, family sold land, equal opportunity, etc., ~8 total).

`src/data/india-map.ts` — SVG path strings for state polygons keyed by state id.

## Motion System

- Framer Motion `LazyMotion` with `domAnimation` at root of page.
- Section wrapper `<Reveal>` — fade + y-translate on `whileInView`, `once: true`, spring easing.
- Hero parallax: `useScroll` + `useTransform` on background SVG layers (different speeds).
- Buttons: `whileHover={{ scale: 1.03 }}`, `whileTap={{ scale: 0.97 }}`.
- Respect `prefers-reduced-motion` (disable transforms, keep opacity).

## Accessibility

- Semantic landmarks (`header`, `main`, `section` with `aria-labelledby`, `footer`).
- All interactive elements keyboard-reachable, visible focus rings via `--ring`.
- Modal traps focus (shadcn Dialog default), Escape closes.
- Alt text / `aria-label` on icon-only buttons (heart, share, map states).
- Color contrast checked for both themes.

## Files to Add / Change

- `src/routes/index.tsx` — page composition + head metadata.
- `src/routes/__root.tsx` — fonts `<link>` + updated default meta.
- `src/styles.css` — tokens, fonts registered in `@theme`, custom utilities (`.shadow-elegant`, `.text-gradient-saffron`).
- `src/components/sections/*` — Hero, LiveCounter, QuotesCarousel, WhyItMatters, JourneyTimeline, IndiaMap, StoryWall, Footer.
- `src/components/ShareStoryModal.tsx`, `src/components/StoryCard.tsx`, `src/components/Reveal.tsx`, `src/components/HeroBackground.tsx`.
- `src/hooks/useCountUp.ts`, `src/hooks/useReducedMotion.ts`.
- `src/data/stories.ts`, `src/data/quotes.ts`, `src/data/india-map.ts`, `src/data/dreams.ts`.
- `src/store/stories.ts` — small Zustand store (or React context) for stories + likes.

## Dependencies to install

`framer-motion`, `canvas-confetti` (+ `@types/canvas-confetti`), `zustand`, `react-hook-form`, `zod`, `@hookform/resolvers`. shadcn primitives (Dialog, Button, Input, Textarea, Select, Switch, Label) added via existing shadcn setup if not already present.

## Out of scope

- No backend, no persistence beyond page session.
- No auth, no analytics.
- No external map/data APIs.
