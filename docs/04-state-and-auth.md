# 4. State, authentication and orders

## Cart store (`src/store/cart-store.ts`)

### State
- `items: CartItem[]`
- `hydrated: boolean` (not persisted): true once the saved cart has been read from localStorage.

### Actions

| Action | Behaviour |
|---|---|
| `addItem(product, qty = 1)` | Adds a new line or increases the existing one |
| `removeItem(id)` | Deletes the line |
| `increaseQuantity(id)` / `decreaseQuantity(id)` | Plus or minus one, clamped |
| `updateQuantity(id, qty)` | Sets a quantity; `NaN` and infinite values are ignored |
| `clearCart()` | Empties the cart |

**Quantity rule:** always an integer from 1 to `MAX_QUANTITY` (10). Decreasing at 1 does nothing; use Remove to delete a line.

### Selectors
`selectItems`, `selectTotalItems`, `selectSubtotal`, `selectFinalTotal`. A component subscribes to one selector and re-renders only when that value changes. Selectors return primitives (numbers) or the stable `items` array, so there are no needless re-renders.

### Persistence and hydration
- `persist` middleware writes `{ items }` to localStorage under `volta-cart`.
- `skipHydration: true` stops Zustand reading localStorage during the first render. Otherwise the server (empty cart) and browser (saved cart) would render different HTML and React would report a hydration error.
- `CartHydrator` (in the root layout) calls `useCartStore.persist.rehydrate()` after mount and then sets `hydrated = true`.
- Until `hydrated` is true, `CartButton` shows 0 and the cart and checkout pages show a loading skeleton. This avoids a flash of the empty-cart message.

## Billing (`src/lib/calculations.ts`)

| Constant | Value | Meaning |
|---|---|---|
| `TAX_RATE` | 0.14 | VAT, 14% of the subtotal |
| `SHIPPING_FEE` | 25 | Delivery charge |
| `FREE_SHIPPING_THRESHOLD` | 1000 | Subtotal at or above this ships free |
| `MAX_QUANTITY` | 100 | Per-line limit |

```text
subtotal = sum(price x quantity)
shipping = 0 if subtotal = 0 or subtotal >= 1000, else 25
tax      = round2(subtotal x 0.14)
total    = round2(subtotal + shipping + tax)
```
All values are rounded to 2 decimals. The same `calculateBill()` is used by the cart, checkout and receipt, so the numbers always agree.

## Demo authentication (`src/lib/auth.ts`)

> **Demonstration only.** Accounts and the session live in the visitor's browser and passwords are only base64-encoded. This is not secure and must not be used for real users.

| Function | Behaviour |
|---|---|
| `registerUser` | Rejects a duplicate email, stores the user in `volta.users` |
| `loginUser` | Matches email and encoded password; on success writes `volta.session` |
| `logoutUser` | Removes the session |
| `subscribeSession`, `getSessionSnapshot`, `parseSession` | Let React subscribe to session changes |

A built-in account always exists: `demo@volta.store` / `Demo1234`.

### Session in React
`useSession()` reads the session with `useSyncExternalStore`, listening to a custom `volta:session` event (same tab) and the browser `storage` event (other tabs). It returns `{ user, ready }`. `ready` is false on the server and during hydration, so pages never redirect before the real session is known.

`useRequireAuth()` wraps it: when `ready` and there is no user, it redirects to `/login?next=<current path>`. The login form only follows `next` when it starts with a single `/` (prevents open redirects).

## Validation (`src/lib/validation.ts`)

| Form | Rules |
|---|---|
| Login | Valid email; password not empty |
| Register | Name 2+ characters; valid email; password 8+ characters with a letter and a number; confirmation matches |
| Checkout | Full name 2+ characters; valid email; phone of 7 to 20 characters made of digits, spaces, `+`, `-`, `(`, `)`; address 8+ characters |

On submit the first invalid field gets focus (checkout), and typing in a field clears its own error.

## Orders (`src/lib/orders.ts`)
- Order id: `VLT-YYYYMMDD-XXXXX` (date plus 5 random characters).
- On "Confirm purchase": validate, build the `Order` (with `userId`, ISO date, customer, items, bill), `saveOrder`, `clearCart`, then go to `/receipt?id=...`.
- The receipt loads the order by id and shows it only when `order.userId` matches the signed-in user.

## localStorage keys

| Key | Written by | Content |
|---|---|---|
| `volta-cart` | Zustand persist | `{ state: { items }, version: 0 }` |
| `volta.users` | `registerUser` | Registered accounts (the demo account is built in, not stored) |
| `volta.session` | `loginUser` | The signed-in user |
| `volta.orders` | `saveOrder` | All orders placed in this browser |

To reset everything during testing: DevTools, Application, Local Storage, Clear.
