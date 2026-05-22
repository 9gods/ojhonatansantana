<p align="center">
  <img src="./public/jsnav.svg" alt="Jhonatan Santana logo" width="72" />
</p>

<h1 align="center">Jhonatan Santana • Mente Ativa [WIP]</h1>

<p align="center">
  Editorial landing page built with Next.js, Tailwind CSS, and Framer Motion.
</p>

## Overview

This project is the foundation for Jhonatan Santana's personal website. The homepage is structured to support an editorial hero section with a strong visual direction, subtle motion, and a data layer ready to evolve from mocks to a real API without refactoring the UI.

The project currently includes:

- A responsive navbar with a mobile menu.
- A componentized hero section with portrait, editorial content, and stats.
- A dedicated loading state for the `app/` router.
- A typed contract for hero data.
- A local `GET /api/hero` endpoint serving mock data until the real API is available.

## Stack

- `Next.js 16`
- `React 19`
- `TypeScript`
- `Tailwind CSS 4`
- `Framer Motion`
- `Phosphor Icons`
- `Biome`
- `Bun`

## Structure

```text
src/
  app/
    api/hero/route.ts
    loading.tsx
    page.tsx
  components/
    hero/
    navbar/
    ui/
  lib/hero/
  types/
public/
  guide.png
  guide-mobile.png
  jhonatan.png
  jsnav.svg
  jsoutline.svg
```

## Development

Install dependencies:

```bash
bun install
```

Start the dev server:

```bash
bun run dev
```

Open `http://localhost:3000`.

## Scripts

```bash
bun run dev
bun run build
bun run start
bun run lint
bun run format
```

## Hero Data

The hero section uses a central contract defined in `src/types/hero.ts`.

- `src/lib/hero/mock-hero-data.ts` contains the current payload.
- `src/lib/hero/get-hero-data.ts` centralizes data access.
- `src/app/api/hero/route.ts` exposes the mock through a local endpoint.

Once the real API is available, the ideal change surface is `get-hero-data.ts` and, if needed, the local route.

## Notes

- The project uses `next/font/google` with `Host Grotesk` and `Geist Mono`.
- In environments without network access, `build` may fail while fetching those fonts.
- Local planning files are kept out of version control through `.git/info/exclude`.
