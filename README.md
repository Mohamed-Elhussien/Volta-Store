# Volta: Premium Electronics E-Commerce Website

> **Team name:** _[add team name]_
> **Team leader:** _[add team leader]_
> **Team members:** _[add team members]_

## Project description

Volta is a front-end e-commerce website for laptops, monitors, keyboards, accessories, audio, smart devices and home appliances. A visitor can register, sign in, browse and search products, fill a cart, check out and print a receipt. There is no backend: product data comes from a local JSON file, and the cart, accounts and orders live in the browser.

## Project objectives

- Deliver the five core requirements of the course brief: login, registration, home page, add to cart, and billing with receipt.
- Show a clean, maintainable architecture that students can explain.
- Give the store a distinct visual identity instead of a generic template.
- Keep the app fast: server components by default, small client islands, optimised images.

## Project benefits

- **Shoppers** get a quick path from browsing to a printable receipt, with live totals and a cart that survives a refresh.
- **Students** get a small codebase with clear separation of UI, state and business logic.
- **Maintainers** edit one JSON file to change the catalogue.

## Technologies used

| Technology | Purpose |
| --- | --- |
| Next.js 14 (App Router) | Routing, server components, image optimisation |
| TypeScript (strict) | Type safety |
| Tailwind CSS | Styling and design tokens |
| Zustand + persist | Shopping cart state, saved to localStorage |
| Lucide React | Icons |
| Local JSON (`src/data/products.json`) | Demo catalogue |

## Main features

- Asymmetrical homepage: hero, bento category showcase, staff picks, best-seller rail and a promotional offers banner.
- Product listing with category filter, search, and sorting by price and name (state lives in the URL).
- Zustand cart: add, remove, increase, decrease, set quantity, clear. Quantity is clamped to 1 to 10. Totals use selectors. The cart persists after refresh, and the hydration step avoids SSR mismatches.
- Demo registration and login with validation, error and success messages, and logout. Checkout and receipt pages require a signed-in user.
- Checkout with validated customer details and a live order summary. Prices come from the store, never hardcoded.
- Receipt with a unique order ID, customer details, date, items, bill, and a print-friendly layout (browser print).
- Fully responsive, keyboard accessible, reduced-motion aware.

## Folder structure

```text
src/
├── app/
│   ├── (auth)/login, (auth)/register
│   ├── cart/, checkout/, receipt/, products/
│   ├── layout.tsx, page.tsx, globals.css
│   ├── not-found.tsx, error.tsx, robots.ts, sitemap.ts
├── components/
│   ├── layout/    Navbar, Footer, CartButton, AccountMenu, MobileMenu, CartHydrator
│   ├── home/      Hero, Categories, FeaturedProducts, BestSellers, PromotionalBanner
│   ├── products/  ProductCard, ProductGrid, ProductFilters, AddToCartButton, PriceTag
│   ├── cart/      CartContent, CartItem, CartSummary
│   ├── checkout/  CheckoutForm
│   ├── receipt/   ReceiptView, PrintButton
│   ├── auth/      AuthShell, LoginForm, RegisterForm
│   └── ui/        Field, QuantityControl, SafeImage
├── data/products.json
├── store/cart-store.ts
├── hooks/         useIsClient, useSession, useRequireAuth
├── lib/           calculations, auth, orders, storage, validation, products, product-filters, utils
└── types/index.ts
```

| File | Responsibility |
| --- | --- |
| `store/cart-store.ts` | Zustand store, persist middleware, selectors |
| `lib/calculations.ts` | Line totals, subtotal, delivery, VAT, final total |
| `lib/auth.ts` | Demo authentication (localStorage), kept apart from UI |
| `lib/orders.ts` | Order ID generation and local order storage |
| `lib/validation.ts` | Form validation rules |
| `lib/product-filters.ts` | Filtering, searching, sorting |

## Installation

Requires Node.js 18.17 or newer.

```bash
npm install
```

## How to run

```bash
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # TypeScript check
```

An internet connection is needed while developing: fonts load from Google Fonts and product photos from Unsplash.

### Changing product images

Photos are remote Unsplash URLs in `src/data/products.json`, picked by ID and **not visually verified**. Use `docs/image-checklist.md` to check each one. If a photo is missing, the card shows a neutral placeholder. To use your own photos, put files in `public/images/products/` and set `"image": "/images/products/name.jpg"` (and update `imageAlt`).

## Demo authentication

> **Authentication is for demonstration only and is not production-secure.** Accounts and the session are stored in the browser's localStorage, and passwords are only base64-encoded. A real system needs a server, hashed passwords and secure sessions.

- Register a new account on `/register`, then sign in on `/login`.
- Or use the built-in demo account: `demo@volta.store` / `Demo1234`.
- Checkout and receipt pages redirect to login when nobody is signed in.

## Documentation

Detailed documents are in the [`docs/`](docs/README.md) folder: architecture, design system, data model, state and authentication, features and user flows, testing, performance and best practices, deployment, an image checklist, and the academic project documentation.

## Screenshots

_Add screenshots here after running the app._

| Page | Screenshot |
| --- | --- |
| Homepage | _[screenshot]_ |
| Product listing | _[screenshot]_ |
| Cart | _[screenshot]_ |
| Checkout | _[screenshot]_ |
| Receipt | _[screenshot]_ |
| Login / Register | _[screenshot]_ |
