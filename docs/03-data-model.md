# 3. Data model

## `src/data/products.json`
An array of products. **Every product has exactly the same fields.** Fields that do not apply use `null` or `false`, never a missing key.

| Field | Type | Required | Rule |
|---|---|---|---|
| `id` | string | yes | Unique, never reused (the cart stores it) |
| `name` | string | yes | Names describe the product type shown in the photo |
| `description` | string | yes | One sentence, shown on cards (clamped to 2 lines) |
| `category` | string | yes | Free text; the filter list and footer are built from the categories found in the file |
| `price` | number | yes | Current price in USD |
| `originalPrice` | number or `null` | yes | Price before discount. `null` means not discounted |
| `image` | string (URL or `/images/...`) | yes | Remote URLs must be on `images.unsplash.com` (see `next.config.mjs`) |
| `imageAlt` | string | yes | Short text describing what the photo shows |
| `featured` | boolean | yes | `false` when not featured (never `null`) |
| `bestseller` | boolean | yes | `false` when not a best seller |

Example:

```json
{
  "id": "5",
  "name": "Volta Vision 27 QHD Gaming Monitor",
  "description": "27-inch fast IPS panel with 165 Hz refresh and 1 ms response for competitive play.",
  "category": "Monitors",
  "price": 329,
  "originalPrice": 379,
  "image": "https://images.unsplash.com/photo-...?auto=format&fit=crop&w=1200&q=80",
  "imageAlt": "Computer monitor on a desk",
  "featured": false,
  "bestseller": true
}
```

## Why `null` and `false` instead of a missing key or `0`
- **Same shape everywhere.** Code never has to ask "does this key exist?", and TypeScript can check the file.
- **`null` for "no value".** `originalPrice: 0` would claim the product used to be free; `null` says there is no previous price.
- **`false` for flags.** A boolean should always be true or false. Three states (true, false, missing) invite bugs.

## Why there is no `discount` field
The discount is derived, not stored: `round((originalPrice - price) / originalPrice * 100)` in `getDiscountPercent()` (`lib/utils.ts`). Storing it as well would create two values that can disagree. A product is discounted when `originalPrice` is not `null` and is greater than `price`.

## How the types protect the data
`lib/products.ts` declares `export const products: Product[] = data;`. If a product is missing a field or has the wrong type, `npm run typecheck` and `npm run build` fail. Duplicate ids are not detected automatically, so check them by hand.

## Adding a product
1. Add an object with all ten fields at the end of the array.
2. Use the next unused `id`.
3. Pick a photo (see below) and write an `imageAlt`.
4. Run `npm run dev`. It appears in the listing, the search and the filters.
5. A new category appears in the filter chips and footer automatically. The five home-page category tiles are fixed in `components/home/Categories.tsx`.

## Using your own photos
1. Put the file in `public/images/products/`, for example `forge-16.jpg` (about 1200 x 900 px).
2. Set `"image": "/images/products/forge-16.jpg"`.
3. No config change is needed for local files.

## Other stored shapes (all in `src/types/index.ts`)

| Type | Fields | Stored where |
|---|---|---|
| `CartItem` | `id, name, price, image, quantity` | localStorage `volta-cart` |
| `StoredUser` | `id, name, email, passwordHash` | localStorage `volta.users` |
| `SessionUser` | `id, name, email` | localStorage `volta.session` |
| `Order` | `id, userId, date, customer, items[], bill` | localStorage `volta.orders` |
| `Bill` | `subtotal, shipping, tax, total` | inside `Order` |

A `CartItem` and an `Order` hold a **snapshot** of the price at the time. See [07](07-performance-and-best-practices.md) for the trade-off.
