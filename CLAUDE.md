# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `npm run dev` — start the dev server (http://localhost:3000)
- `npm run build` — production build
- `npm run start` — run the production build
- `npm run lint` — run ESLint (flat config in `eslint.config.mjs`, extends `eslint-config-next` core-web-vitals + typescript rules)

There is no test runner configured yet.

## Architecture

- App Router project (`app/`) using Next.js 16.2.10, React 19, TypeScript (strict), and Tailwind CSS v4 (via `@tailwindcss/postcss`, configured through `app/globals.css` rather than a `tailwind.config.*` file).
- Currently just the `create-next-app` scaffold: `app/layout.tsx` (root layout, Geist fonts) and `app/page.tsx` (home page). No routes, components, or data layer have been built out yet.
- Path alias `@/*` maps to the repo root (see `tsconfig.json`).
- Since this Next.js version has non-standard/breaking API changes versus what you may expect from training data, consult `node_modules/next/dist/docs/` (App Router docs under `01-app/`) before using any Next.js API you're not 100% certain about.
