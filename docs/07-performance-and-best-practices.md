# 7. Performance and best practices

## Already applied

| Area | What was done |
|---|---|
| Rendering | Server Components by default; client JavaScript only for the cart, forms, filters, menu and account control |
| Static pages | The home page needs no request data, so it can be prerendered |
| Images | `next/image` with `sizes` on every image, lazy loading by default, `priority` only on the hero, AVIF and WebP output enabled in `next.config.mjs` |
| Fonts | `next/font` self-hosts the fonts, with `display: swap` |
| State | Zustand selectors, so components re-render only when their value changes |
| Hydration | `skipHydration` plus `CartHydrator`, and `useSyncExternalStore` for the session |
| Dependencies | Five runtime packages only (Next, React, React DOM, Zustand, Lucide) |
| CSS | Tailwind compiles only the classes used |
| Type safety | Strict TypeScript; `products.json` is checked against `Product` at build time |
| Accessibility | Skip link, labelled forms, focus ring, reduced-motion support, 44 px targets |
| SEO | Per-page titles, `metadataBase`, Open Graph basics, `robots.txt`, `sitemap.xml`; private pages (cart, checkout, receipt) are disallowed |
| Security headers | `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`; `X-Powered-By` removed |
| Error handling | `not-found.tsx`, `error.tsx`, and a fallback tile when a product photo fails to load |

## Known limitations and recommended next steps

Ordered by value.

1. **Cart stores a price snapshot.** If `products.json` changes, an old cart keeps the old price. The usual fix is to store only `id` and `quantity` and look the price up from the catalogue when rendering, dropping ids that no longer exist. A real backend would also recalculate prices at checkout.
2. **Authentication is client-side only.** Passwords are base64-encoded in localStorage and anyone with DevTools can read or edit them. A real app needs a server, hashed passwords and secure cookies. Do not describe it as secure in the report.
3. **Orders are not trustworthy.** Totals are computed in the browser and stored locally. Acceptable for a demo; a real system recalculates on the server.
4. **No product detail pages.** Real stores have `/products/[id]` with a larger gallery, specifications and structured data (JSON-LD `Product`). It is the most visible missing feature.
5. **No automated tests.** The pure functions (`calculateBill`, `filterProducts`, the validators) are ideal for a small Vitest suite. That adds a dev dependency, so it is a team decision.
6. **Remote photos.** Hotlinking Unsplash depends on its availability and may be slow. For a final submission, download the photos into `public/images/products/` (about 1200 px wide, JPEG or WebP, under 200 KB each).
7. **No Content-Security-Policy.** Next.js inline scripts make a strict CSP non-trivial. Add one with nonces when deploying for real.
8. **`/products` is rendered per request** because it reads `searchParams`. That is fine at this size; with a large catalogue, consider caching.
9. **Single currency and tax rule.** USD and 14% VAT are constants in `lib/calculations.ts`.
10. **Rate limiting, CSRF and input sanitisation** are not needed without a backend but are essential once one exists.

## Checks to run before submitting
1. `npm run typecheck`, `npm run lint`, `npm run build`.
2. Lighthouse on `/` and `/products` (mobile). Typical fixes if scores are low: smaller images, fewer fonts weights, check the hero image `sizes`.
3. Browser console on every page: no errors, no hydration warnings.
4. Manual test table in [06-testing.md](06-testing.md).
