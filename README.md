# Sneha Elev8r · Home Page (Next.js)

Elevator-first home page: call panel entry, door-opening reveal, live floor indicator, shaft rail navigation.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Structure

```
app/
  layout.jsx      Fonts (next/font: Archivo, Inter, IBM Plex Mono) + metadata
  page.jsx        Entry flow state + all floor sections (client component)
  globals.css     Full design system
components/
  Lobby.jsx       Call panel entry screen
  Doors.jsx       Elevator door transition
  Nav.jsx         Header with live floor pill
  ShaftRail.jsx   Right-edge scroll rail
  Logo.jsx        Brand mark SVG
```

## Before you ship

- Replace the placeholder phone number in `page.jsx` (search for `9000000000`)
- Swap the sample project names and stats for real ones
- Wire the Enquire Now buttons to your form or WhatsApp link
- Replace the CSS-gradient project facades with real photos when ready
  (keep the `.meta` overlay, just put an `<Image>` behind it)

## Notes

- The entry lobby shows on every load. To show it only once per visitor,
  gate it with a cookie or sessionStorage check inside `page.jsx`.
- The ding is generated with WebAudio, no sound files needed.
- Reduced motion is respected throughout.

> **Heads up:** the "Structure" block above is stale — it still lists `.jsx`
> files and the old font trio. The project is TypeScript throughout and loads
> Geist, Inter, Instrument Sans, Sora and Host Grotesk. Worth a rewrite.

---

# SL Series product page

`/products/sl-series` — built from Figma frame **"SL Series"** (node `267:11596`,
page *prod ready*, 1440 × 7749).

[Open the frame](https://www.figma.com/design/Q1lMDL0RVgWInyIzjCkcay/Sneha-elev8r?node-id=267-11596)
· [Dev Mode](https://www.figma.com/design/Q1lMDL0RVgWInyIzjCkcay/Sneha-elev8r?node-id=267-11596&m=dev)

## Files

```
app/(site)/products/sl-series/page.tsx   composes the sections, metadata, JSON-LD
components/sl-series/
  primitives.tsx      WRAP, EyebrowPill, EyebrowChip, SectionTitle, IconChip
  SnapCarousel.tsx    mobile-only scroll-snap track (client)
  SlHero.tsx          [1] hero + [2] stats bar
  KeyHighlights.tsx   [3]
  Applications.tsx    [4]
  Personalisation.tsx [5]
  HowItWorks.tsx      [6]
  DoorOptions.tsx     [7]
  DesignerSheets.tsx  [8]
  SmartControls.tsx   [9]
  TechnicalSpecs.tsx  [10]
  Safety.tsx          [11]
lib/sl-series-content.ts                 every string + data row on the page
public/figma/sl/                         the 12 exported rasters
```

The page's header, CTA panel and footer are **not** in `components/sl-series` —
they are the site's existing shared chrome, and the frame's own copies of them
were built from the same Figma file:

| Frame section | Ships as |
| --- | --- |
| `[0]` Header / nav | `<Nav>` via `app/(site)/layout.tsx` |
| `[12]` FLOOR 7 · ENQUIRE | `components/home/EnquireCta.tsx` (Figma `193:460`) |
| `[13]` Footer + clipped wordmark | `components/Footer.tsx` (Figma `193:417`) |

## Where the tokens live

There is no `styles/tokens.css` — this project is **Tailwind-utility-only** by
convention, and its design tokens live in `tailwind.config.ts`
(`theme.extend.colors` / `fontFamily` / `fontSize` / `boxShadow` /
`backgroundImage`). Exact Figma values that are single-use appear inline as
arbitrary utilities (`text-[44px]`, `rounded-[26px]`), which is how the existing
home and services pages hold their pixel accuracy.

Font roles are wired in `app/layout.tsx` and mapped in `tailwind.config.ts`:
`font-host` → Host Grotesk (this page's display face), `font-instrument` →
Instrument Sans (headings, eyebrows, card titles), `font-sans` → Inter (body).

### One trap worth knowing

`SectionTitle` orders its classes **size first, leading second**. `cn()` runs
tailwind-merge, which treats `text-[44px]` as Tailwind's size-shorthand — and
that shorthand also carries a line-height, so any `leading-*` placed *before* the
size classes gets silently stripped and every heading falls back to 1.5. That bug
cost ~40px per centred section before it was caught. Same family of problem as
the custom-`fontSize` note in `lib/utils.ts`.

## Swapping images

Drop a replacement into `public/figma/sl/` under the same filename, or point the
`image` / `src` field in `lib/sl-series-content.ts` somewhere else. Every raster
goes through `next/image` with explicit `width`/`height` and a `sizes` hint, so
Next serves AVIF/WebP automatically at request time — the sources stay PNG/JPEG
on purpose rather than being pre-converted. Only the hero carries `priority`.

Natural sizes as exported: hero 1648×954 · application cards 908×503 (hospitals
600×600) · finishes 1024×1024 · doors 1536×1024 · LOP/COP 954×638.

## Where the design was interpreted

Everything below is a deliberate decision, not a slip.

**Flagged, as asked**

1. **The "Installed in days, not weeks." section exists twice** in the frame —
   `267:11670` (vertical timeline, 614px) and `267:11699` (four 272px cards,
   414px), back to back. The **timeline** ships; the card variant is not built.
2. **The hero paragraph ends mid-sentence** — "…As a machine roomless " with a
   trailing space. Kept verbatim with a `TODO(copy)` in
   `lib/sl-series-content.ts`. The sentence continues in the Key Highlights
   paragraph, so it reads like a truncation rather than a deliberate ellipsis.
3. **Figma spells "Villlas"** (three l's) in both the hero lead and the Key
   Highlights paragraph. Corrected to "Villas" in both places.

**Type**

4. The frame carries **eight type families** — Host Grotesk, Instrument Sans,
   Inter, DM Sans, Outfit, Manrope, Open Sans and SF Pro Display — because its
   sections were assembled from separately generated variants. Only **Host
   Grotesk** (700/800) was added; DM Sans, Outfit, Manrope and Open Sans collapse
   onto the site's existing Inter/Instrument Sans roles. **SF Pro Display** (the
   frame's button label) is not licensable for web and becomes Instrument Sans,
   which is what every other button on the site already uses.
5. Figma's `leading: normal` on Instrument Sans resolves to ≈1.22, not the 1.5
   that Tailwind's `leading-normal` produces. Titles that need it say `1.22`.

**Geometry**

6. Several frames have a **fixed height that clips their own auto-layout bottom
   padding**. The rendered value is used, not the declared one: Personalisation
   47 (not 96), Safety 48 (not 96), Technical Specs 57 (not 72).
7. The stats bar is one of those: declared `py-44`, but the card is pinned to
   92px, so the real inset is 16px. Its 50px gap also applies between *every*
   child including the dividers, putting adjacent stats 101px apart.
8. **Door row 1** is drawn 583 + 21 + 580 = 1184. That is 580 + 580 + **24** once
   the 3px of slop is removed, so it ships as equal halves on the page's standard
   24px gap. Text inset normalised to 25px (the frame has 25 on one card, 34 on
   the other).
9. **Applications** cards overhang the right gutter by 3px in the frame
   (1323 vs 1320); they sit flush at 1320 here.

**Normalised outliers**

10. **Designer Sheets:** eleven of twelve tiles are `rounded-18` with a 4px white
    inset and an Inter Medium 15px caption; "Black Hairline" alone is
    `rounded-12` with a 1px hairline and a 13px Instrument Sans caption. The
    majority treatment is applied to all twelve.
11. The Key Highlights **icon tile is filled `rgba(255,255,255,0.06)`** in the
    frame — a leftover from the section's dark-theme origin (its layer is still
    named "Variation 1 — Dark Industrial Editorial"), which renders invisible on
    the white background it now sits on. It uses the same
    `rgba(217,58,43,0.12)` red tint the Safety section applies to the identical
    component.
12. Step 01's description uses a hyphen in the timeline variant and an em dash in
    the card variant. The **em dash** ships.
13. Icons come from **lucide-react** rather than the PNG exports — the frame's
    icon layers are literally named `arrow-up-down`, `wrench`, `dollar-sign`,
    `shield`, `door-open`, `life-buoy` and `bell`, i.e. they were drawn from
    Lucide, and it is already a dependency.

**Data quirks left as-is**

14. Three of the twelve finishes share `#d5d5d5` (Silver Hairline, Silver Leather
    Finish) and two share `#d49e8c` (Rose Gold Hairline, Rose Gold Sand Blast).
    Those are the real fills — the swatches cannot be told apart on screen.
    Contrary to the original spec note, **none of the twelve is a gradient.**
15. The frame's footer reads "© 2026 Sneha **Elevators** LLP" (the shared
    `<Footer>` already matches). The build spec said "Elevations".

## Deviations from the build spec

16. **Swatches are not keyboard-focusable.** The spec asked for a focus ring
    because they "read as selectable finishes", but nothing in the frame selects
    or toggles, and a focusable element with no action is worse for keyboard
    users than a well-labelled static one. If they should become real selectable
    finishes they need a handler and `aria-pressed` — a product decision.
17. **No count-up on the stats.** The values are composite strings ("Up to
    400 kg", "0.15 m/s", "~30% less", "5-yr"), not bare numerals, so animating
    them would mean parsing prose. `components/ui/CountUp.tsx` is still there for
    numeric stat bars.
18. **Door row 1 is a 2-up grid on mobile, not a carousel** — with only two cards
    a scroll track hides half the content behind a gesture for no gain.
    Applications (three cards) does use `SnapCarousel`, with real prev/next
    buttons, arrow-key support and an `aria-live` position readout.

## Verified

- Every section within **±2px** of the frame at 1440 (worst delta 2px); hero and
  stats bar exact. Measured with Playwright against the frame's own node heights.
- No horizontal overflow at 390 / 414 / 768 / 1024 / 1280 / 1440 / 1920.
- `tsc --noEmit` clean, `next build` clean, zero console messages.

## Also changed outside this page

- `tailwind.config.ts` — `require("tailwindcss-animate")` → ESM `import`. Node's
  native TypeScript loader evaluates the config as an ES module, where `require`
  is undefined; the dev server was crashing on every config reload. `next build`
  happened to survive it. Pre-existing, unrelated to this page.
- `app/(site)/layout.tsx` — added a skip-to-content link (first focusable element
  on the page). `app/(site)/services/page.tsx` gained `id="main"` so it works
  there too.
- `app/layout.tsx` — added `metadataBase` so relative OG/Twitter image paths
  resolve, and the Host Grotesk font role.
