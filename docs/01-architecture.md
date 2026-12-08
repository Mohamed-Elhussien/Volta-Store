# 1. Architecture

## Principles
- **Server Components by default.** A file becomes a Client Component (`"use client"`) only when it needs state, effects, event handlers or browser APIs.
- **Business logic lives in `lib/` and `store/`**, never inside JSX. Components call functions and render the result.
- **One source of truth per concern:** products in `data/products.json`, cart in the Zustand store, accounts and orders in `lib/auth.ts` and `lib/orders.ts`.
- **No backend, no database, no extra state libraries.**

## Routes

| URL | File | Rendering | Notes |
|---|---|---|---|
| `/` | `app/page.tsx` | Static | Home sections read `products.json` at build time |
| `/products` | `app/products/page.tsx` | Dynamic (reads `searchParams`) | `?category=&q=&sort=` filtered on the server |
| `/login` | `app/(auth)/login/page.tsx` | Static shell + client form | Honours `?next=` and `?registered=1` |
| `/register` | `app/(auth)/register/page.tsx` | Static shell + client form | |
| `/cart` | `app/cart/page.tsx` | Static shell + client content | Reads the Zustand cart |
| `/checkout` | `app/checkout/page.tsx` | Static shell + client form | Redirects to login if signed out |
| `/receipt?id=` | `app/receipt/page.tsx` | Static shell + client view | Only the owner of the order can see it |
| `/robots.txt`, `/sitemap.xml` | `app/robots.ts`, `app/sitemap.ts` | Generated | `checkout`, `receipt`, `cart` are disallowed |
| any unknown URL | `app/not-found.tsx` | Static | |
| runtime error | `app/error.tsx` | Client | "Try again" button |

Run `npm run build` and read the route table it prints to confirm which pages are static and which are dynamic.

## Folder structure

```text
src/
├── app/            Routes, layout, global CSS, metadata files
├── components/
│   ├── layout/     Navbar, Footer + small client islands (CartButton, AccountMenu, MobileMenu, CartHydrator)
│   ├── home/       Hero, Categories, FeaturedProducts, BestSellers, PromotionalBanner
│   ├── products/   ProductCard, ProductGrid, ProductFilters, AddToCartButton, PriceTag
│   ├── cart/       CartContent, CartItem, CartSummary (+ BillRows)
│   ├── checkout/   CheckoutForm
│   ├── receipt/    ReceiptView, PrintButton
│   ├── auth/       AuthShell, LoginForm, RegisterForm
│   └── ui/         Field, QuantityControl, SafeImage
├── data/           products.json
├── store/          cart-store.ts
├── hooks/          useIsClient, useSession, useRequireAuth
├── lib/            calculations, auth, orders, storage, validation, products, product-filters, utils
└── types/          index.ts
```

## Server vs client components

| Type | Components | Why |
|---|---|---|
| Server | Navbar, Footer, Hero, Categories, FeaturedProducts, BestSellers, PromotionalBanner, ProductCard, ProductGrid, PriceTag, AuthShell | Pure markup, no interactivity: no JavaScript is shipped for them |
| Client | CartHydrator, CartButton, AccountMenu, MobileMenu, AddToCartButton, ProductFilters, SafeImage, CartContent, CartItem, CheckoutForm, ReceiptView, PrintButton, LoginForm, RegisterForm | Need state, events, localStorage or `window` |
| Shared | Field, QuantityControl, CartSummary | No hooks themselves; they are bundled wherever a client component imports them |

The pattern: a server component (for example `ProductCard`) renders the layout and embeds a small client island (`AddToCartButton`).

## Data flow

```text
products.json ──► lib/products.ts ──► server components (home, listing)
                                           │ Add to cart
                                           ▼
                                  store/cart-store.ts (Zustand + persist) ◄──► localStorage "volta-cart"
                                           │ items
                       ┌───────────────────┼──────────────────┐
                       ▼                   ▼                  ▼
                 CartButton (count)   CartContent      CheckoutForm
                                                              │ validate → saveOrder → clearCart
                                                              ▼
                                                   lib/orders.ts ◄──► localStorage "volta.orders"
                                                              │
                                                              ▼
                                                        ReceiptView
```

## Where does each requirement of the course brief live?

| Requirement | Implementation |
|---|---|
| User login | `LoginForm`, `lib/auth.ts`, `hooks/useSession.ts` |
| User registration | `RegisterForm`, `lib/auth.ts`, `lib/validation.ts` |
| Home page viewing | `app/page.tsx` and `components/home/*` |
| Add to cart | `AddToCartButton`, `store/cart-store.ts`, `/cart` |
| Billing and receipt | `CheckoutForm`, `lib/calculations.ts`, `lib/orders.ts`, `ReceiptView` |
