# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — dev server (http://localhost:3000)
- `npm run build` / `npm start` — production build / serve
- No lint or test scripts are configured; there is no test runner.

## Stack

Next.js 15 App Router (JavaScript/JSX, no TypeScript), React 19, Tailwind CSS v4 (via `@tailwindcss/postcss`, no tailwind config file), shadcn/ui (new-york style, components in `src/components/ui`), Radix, framer-motion, react-hook-form + zod. Path alias `@/*` → `src/*` (jsconfig.json).

## Architecture

This is the marketing/content frontend for Skyline Hospitals. It has **no database or own API routes**; all content comes from an external headless CMS/backend.

- **Data layer** — `src/lib/api.js`: `fetchFromAPI` (GET; returns `{data, error}` and never throws), `fetchDropdownDataAPI` (`cache: "no-cache"`, throws `APIError`), `postToAPI` (form submissions). Base URL is `${NEXT_PUBLIC_API_BASE_URL}/api/`; the backend wraps responses as `{status, data}`. `MEDIA_URL` is the same host, used for uploaded media.
- **Root layout** (`src/app/layout.js`) is `force-dynamic` and fetches `site-settings` and `get-services` on every request to feed Header/Footer/policies/social links. It also wraps the app in `BookingFormContextProvider` (`src/context`) and a reCAPTCHA v3 provider, and injects organization JSON-LD (`src/lib/schema.js`, `components/common/JsonLd.jsx`).
- **Routes** (`src/app`): `service/[slug]/[innerslug]`, `consultants/[slug]`, `insights/[slug]`, `policies/[slug]`, plus about/career/contact. Dynamic pages are server components that call `fetchFromAPI` in both `generateMetadata` (SEO/OpenGraph from CMS `meta_*` fields, falling back to `src/data/defaultMeta.js`) and the page body, and render `notFound()` / the 404 component when data is missing. `sitemap.js` and `robots.js` are also in `src/app`.
- **Components**: `components/features/<page>/` hold page-specific sections (pages are compositions of these sections); `components/common` is shared across pages; `components/layout` has Header/Footer/Button/Heading/Text primitives; `components/ui` is shadcn.
- **CMS HTML**: rich-text/table content from the CMS is rendered via `src/utils/parseHtml.js` and the table parsers (`tableDataParser.js`, `priceDataTableParser..js` — note the double dot in that filename); sanitization uses `isomorphic-dompurify`.
- **Forms**: schemas in `src/lib/validations` (zod), submitted through `postToAPI`, protected by reCAPTCHA v3.

## Configuration

- Env vars (`.env`): `NEXT_PUBLIC_API_BASE_URL`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`. `.env` has a commented-out alternate API base URL used to switch backends — check which is active before debugging missing data.
- `next.config.mjs`: `next/image` only allows remote images from a whitelist (localhost:5500, the dev and production admin/CMS hosts, YouTube thumbnails). A new media host must be added to `remotePatterns` or images will fail. Also configures a webpack rule for `pdf.worker` and an empty `turbopack` block.
- Fonts: Graphik (local, `public/fonts`) exported as `graphik` from `layout.js`, and Unna (Google).
