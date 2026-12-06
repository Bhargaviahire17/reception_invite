# Milind & Anuja – Wedding Reception Invitation

A static, visually rich digital wedding reception invitation website built with Next.js, following an **Earthy Romantic Indian Elegance** design theme.

## Technology Stack

- **Next.js 16** – App Router, static export
- **React 19** – Server Components by default
- **TypeScript** – Strict mode
- **Tailwind CSS v4** – Design tokens via `@theme`
- **Framer Motion** – Animations and transitions
- **Lucide React** – Icons
- **Google Fonts** – Cormorant Garamond, Great Vibes, Poppins

## Installation

```bash
npm install
```

## Development Commands

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |

## Folder Structure

```
src/
  app/                    # Next.js App Router root
    layout.tsx            # Root layout with fonts and metadata
    page.tsx              # Main page assembling all sections
    globals.css           # Design tokens, reset, typography utilities

  components/
    layout/
      SiteLayout.tsx      # Root page wrapper
      SectionWrapper.tsx  # Reusable section container with max-width

    invitation/           # One component per invitation section
      OpeningScreen.tsx
      MainInvitation.tsx
      CoupleSection.tsx
      ReceptionDetails.tsx
      VenueSection.tsx
      ClosingSection.tsx

    decorations/          # SVG decorative elements
      Mandala.tsx
      FloralBackground.tsx
      FloralCorners.tsx
      TraditionalArch.tsx
      Diya.tsx
      OrnamentalDivider.tsx

    ui/                   # Generic reusable UI primitives
      Button.tsx
      MusicToggle.tsx
      SectionDivider.tsx

  data/
    invitation.ts         # All invitation content — edit here

  hooks/
    useCountdown.ts       # Countdown timer hook

  lib/
    constants.ts          # Color palette, animation variants
    utils.ts              # cn() helper, formatDate()

  types/
    invitation.ts         # TypeScript interfaces

public/
  images/
    couple/               # Add couple photographs here
    flowers/
    backgrounds/
    venue/
  illustrations/
    mandala/
    floral/
    traditional/
  textures/               # Paper texture images
  fonts/                  # Self-hosted fonts (optional)
  music/                  # Background music file
```

## How to Update Invitation Details

All invitation content is centralized in **`src/data/invitation.ts`**. Edit that single file to update names, dates, venue, or metadata. No other files need to change.

## Adding Couple Photographs

1. Place photos in `public/images/couple/`.
2. In `src/components/invitation/CoupleSection.tsx`, replace the placeholder `<div>` with a Next.js `<Image>` component pointing to the photo path.

## Adding Background Music

1. Place an `.mp3` file in `public/music/` (e.g. `public/music/background.mp3`).
2. Add `<MusicToggle src="/music/background.mp3" />` inside `SiteLayout.tsx` or `page.tsx`.

## Adding Textures and Illustrations

- Drop SVG or PNG textures into `public/textures/` and reference them as CSS `background-image` values in `globals.css` or component styles.
- Drop SVG illustrations into `public/illustrations/` and import them as `<Image>` components or inline SVGs.

## Design System

Colors are defined as Tailwind tokens in `globals.css` under `@theme inline` and as CSS custom properties under `:root`. Font families are registered as CSS variables via `next/font/google` in `layout.tsx`.

| Token | Value | Usage |
|---|---|---|
| `plum` | `#68434D` | Headings, primary text |
| `antique-gold` | `#C6A46A` | Borders, ornaments, highlights |
| `warm-ivory` | `#F7EFE4` | Page background |
| `sand` | `#E5CBB9` | Section backgrounds |
| `taupe` | `#B59A83` | Supporting text |
| `olive` | `#858575` | Labels, botanical elements |
| `rose` | `#B98583` | Decorative accents |
